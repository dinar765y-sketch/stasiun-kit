#!/usr/bin/env python3
"""ENGINE tool: ukur sebuah video (acuan ATAU hasil render kita) dengan kode, bukan dengan mata.

pakai:  python3 analyze_video.py <video.mp4> <outdir> [--qa]
 -> outdir/metrics.json   semua angka
 -> outdir/sheet.png      contact sheet 24 frame (stempel waktu)
 -> layar: ringkasan satu blok.  --qa = tambahkan LULUS/GAGAL terhadap aturan wajib (1080x1920, 9:16, tajam, suara, durasi).

Yang diukur: resolusi/fps/durasi, ritme cut (hard + soft), gerak kamera (push/pull/pan/diam per detik, dari optical flow),
warna (terang, jenuh, % gelap, palet 6 warna, hangat/dingin), ketajaman (Laplacian pada 480x854 + % area lembut/blur),
caption (posisi y, tinggi, laju ganti, kata/detik lewat OCR), suara (LUFS, puncak, jeda, kasar: bed di bawah suara), bobot visual 3x3.
Angka bisa salah: gerak kamera cepat terbaca sebagai cut; OCR salah baca huruf. Cek beberapa dengan mata sebelum percaya."""
import sys, os, json, subprocess, re, math, tempfile
import numpy as np, cv2
from PIL import Image, ImageDraw

src = sys.argv[1]; out = sys.argv[2]; QA = '--qa' in sys.argv
os.makedirs(out, exist_ok=True)

# ---------- probe ----------
pj = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', src]))
vs = next(s for s in pj['streams'] if s['codec_type'] == 'video'); au = next((s for s in pj['streams'] if s['codec_type'] == 'audio'), None)
W, H = int(vs['width']), int(vs['height']); n_, d_ = map(int, vs['r_frame_rate'].split('/')); FPS = n_ / d_ if d_ else 30.0
DUR = float(pj['format']['duration']); M = {'file': os.path.basename(src), 'w': W, 'h': H, 'fps': round(FPS, 2), 'dur': round(DUR, 2), 'audio': bool(au),
                                              'aspect': round(W / H, 4), 'size_mb': round(os.path.getsize(src) / 1e6, 1)}

def read_frames(fps, w, gray=False):
    h = int(round(H * w / W / 2) * 2)
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps={fps},scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'gray' if gray else 'rgb24', '-'], stdout=subprocess.PIPE)
    ch = 1 if gray else 3; sz = w * h * ch
    while True:
        b = p.stdout.read(sz)
        if len(b) < sz: break
        a = np.frombuffer(b, np.uint8); yield a.reshape(h, w) if gray else a.reshape(h, w, 3)

# ---------- cut rhythm (ffmpeg scene score per frame) ----------
tf = tempfile.mktemp(suffix='.txt')
subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f"scale=160:-2,select='gte(scene,0)',metadata=print:key=lavfi.scene_score:file={tf}", '-f', 'null', '-'], check=False)
sc = []
for ln in open(tf):
    m = re.search(r'pts_time:([\d.]+)', ln)
    if m: t = float(m.group(1))
    m2 = re.search(r'scene_score=([\d.]+)', ln)
    if m2: sc.append((t, float(m2.group(1))))
os.remove(tf)
from scipy.ndimage import median_filter
def spikes(gap=0.5):
    if not sc: return [], []
    t = np.array([x[0] for x in sc]); v = np.array([x[1] for x in sc]); base = median_filter(v, size=15, mode='nearest')
    cand = np.where((v >= 0.07) & (v / (base + 0.01) >= 3.0))[0]; out_ = []
    for i in cand:
        if out_ and t[i] - t[out_[-1]] < gap:
            if v[i] > v[out_[-1]]: out_[-1] = i
        else: out_.append(i)
    hard_ = [float(t[i]) for i in out_ if v[i] >= 0.30]; soft_ = [float(t[i]) for i in out_ if v[i] < 0.30]
    return hard_, soft_
hard, soft = spikes()
bounds = [0.0] + hard + [DUR]; shots = [b - a for a, b in zip(bounds[:-1], bounds[1:])]
allc = sorted(hard + soft); b2 = [0.0] + allc + [DUR]; shots2 = [b - a for a, b in zip(b2[:-1], b2[1:])]
M['cuts'] = {'hard': len(hard), 'soft': len(soft), 'hard_t': [round(x, 2) for x in hard], 'soft_t': [round(x, 2) for x in soft],
             'shot_len_hard_avg': round(float(np.mean(shots)), 2), 'shot_len_all_avg': round(float(np.mean(shots2)), 2),
             'shot_len_all_min': round(float(min(shots2)), 2), 'shot_len_all_max': round(float(max(shots2)), 2),
             'cuts_per_min_all': round(len(allc) / DUR * 60, 1)}

# ---------- frames @10fps: colour, sharpness, camera motion, visual weight ----------
GW = 96; flow_fps = 10; prev = None; mov = []; zoom = []; tx = []; ty = []
br = []; sat = []; dark = []; hi = []; warm = []; sharp = []; soft_area = []; weight = np.zeros((3, 3)); nw = 0; samples = []; pal_px = []
SW, SH = 480, 854  # common size to compare sharpness across videos
rng = np.random.default_rng(1)
th = int(round(H * 270 / W / 2) * 2)
sheet_idx = set(int(i) for i in np.linspace(0, max(1, int(DUR * 10) - 1), 24))
sheet_frames = {}; cap_frames = []
for i, fr in enumerate(read_frames(flow_fps, 270)):
    t = i / flow_fps
    g = cv2.cvtColor(fr, cv2.COLOR_RGB2GRAY)
    hsv = cv2.cvtColor(fr, cv2.COLOR_RGB2HSV)
    lum = (0.2126 * fr[..., 0] + 0.7152 * fr[..., 1] + 0.0722 * fr[..., 2]) / 255.0
    br.append(lum.mean() * 100); sat.append(hsv[..., 1].mean() / 255 * 100); dark.append((lum < 0.25).mean() * 100); hi.append((lum > 0.9).mean() * 100)
    hue = hsv[..., 0].astype(np.float32) * 2; wm = ((hue < 70) | (hue > 330)) & (hsv[..., 1] > 60); cm = (hue > 170) & (hue < 270) & (hsv[..., 1] > 60)
    warm.append(wm.mean() * 100 - cm.mean() * 100)
    if i % 5 == 0:
        px = fr.reshape(-1, 3); pal_px.append(px[rng.integers(0, len(px), 400)])
        # sharpness at common size (compare apples to apples)
        gs = cv2.resize(g, (SW // 2, SH // 2), interpolation=cv2.INTER_AREA)
        lap = cv2.Laplacian(gs, cv2.CV_32F); sharp.append(float(lap.var()))
        bs = 16; hh, ww = (gs.shape[0] // bs) * bs, (gs.shape[1] // bs) * bs
        blocks = np.abs(lap[:hh, :ww]).reshape(hh // bs, bs, ww // bs, bs).mean(axis=(1, 3)); soft_area.append(float((blocks < 1.2).mean() * 100))
        e = cv2.Canny(g, 80, 160).astype(np.float32) / 255; gh, gw = e.shape
        for a in range(3):
            for b in range(3): weight[a, b] += e[a * gh // 3:(a + 1) * gh // 3, b * gw // 3:(b + 1) * gw // 3].mean()
        nw += 1
    if i in sheet_idx: sheet_frames[i] = fr
    # global motion with robust translation + zoom fit
    gg = cv2.resize(g, (GW, int(GW * g.shape[0] / g.shape[1])))
    if prev is not None:
        fl = cv2.calcOpticalFlowFarneback(prev, gg, None, 0.5, 3, 15, 3, 5, 1.2, 0)
        h2, w2 = gg.shape; ys, xs = np.mgrid[0:h2, 0:w2]; xs = (xs - w2 / 2) / w2; ys = (ys - h2 / 2) / w2
        A = np.stack([np.ones(xs.size), np.zeros(xs.size), xs.ravel()], 1); A2 = np.stack([np.zeros(xs.size), np.ones(xs.size), ys.ravel()], 1)
        Af = np.vstack([A, A2]); bf = np.concatenate([fl[..., 0].ravel(), fl[..., 1].ravel()]) / w2
        wts = np.ones(len(bf))
        for _ in range(4):  # IRLS, mengurangi pengaruh karakter yang bergerak sendiri
            sol = np.linalg.lstsq(Af * wts[:, None], bf * wts, rcond=None)[0]; r = np.abs(Af @ sol - bf); wts = 1 / (1 + (r / (np.median(r) + 1e-6)) ** 2)
        tx.append(sol[0] * flow_fps * 100); ty.append(sol[1] * flow_fps * 100); zoom.append(sol[2] * flow_fps * 100)  # % lebar per detik
    prev = gg
tx, ty, zoom = map(np.array, (tx, ty, zoom)); pan = np.hypot(tx, ty)
moving = (pan > 2.0) | (np.abs(zoom) > 2.0)
M['camera'] = {'moving_pct': round(float(moving.mean() * 100), 1), 'push_pct': round(float((zoom > 2.0).mean() * 100), 1), 'pull_pct': round(float((zoom < -2.0).mean() * 100), 1),
               'pan_pct': round(float(((pan > 2.0) & (np.abs(zoom) <= 2.0)).mean() * 100), 1), 'static_pct': round(float((~moving).mean() * 100), 1),
               'zoom_med_pct_per_s': round(float(np.median(np.abs(zoom))), 2), 'pan_med_pct_per_s': round(float(np.median(pan)), 2),
               'vert_bias_pct_per_s': round(float(np.median(ty)), 2)}
M['color'] = {'brightness': round(float(np.mean(br)), 1), 'brightness_p10': round(float(np.percentile(br, 10)), 1), 'brightness_p90': round(float(np.percentile(br, 90)), 1),
              'saturation': round(float(np.mean(sat)), 1), 'dark_pct': round(float(np.mean(dark)), 1), 'highlight_pct': round(float(np.mean(hi)), 1), 'warm_minus_cool_pct': round(float(np.mean(warm)), 1)}
px = np.concatenate(pal_px).astype(np.float32)
crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0)
_, lab, cen = cv2.kmeans(px, 6, None, crit, 3, cv2.KMEANS_PP_CENTERS); share = np.bincount(lab.ravel(), minlength=6) / len(lab)
M['palette'] = [{'hex': '#%02x%02x%02x' % tuple(int(v) for v in cen[k]), 'share_pct': round(float(share[k] * 100), 1)} for k in np.argsort(-share)]
M['sharpness'] = {'laplacian_var_480': round(float(np.median(sharp)), 1), 'soft_area_pct': round(float(np.mean(soft_area)), 1)}
wn = weight / max(1, nw); wn = wn / wn.sum() * 100; M['visual_weight_3x3_pct'] = [[round(float(v), 1) for v in r] for r in wn]

# ---------- contact sheet ----------
cw = 180; chh = int(cw * H / W); keys = sorted(sheet_frames); im = Image.new('RGB', (6 * cw, 4 * chh), 'black'); dr = ImageDraw.Draw(im)
for k, ix in enumerate(keys):
    x, y = (k % 6) * cw, (k // 6) * chh; fim = Image.fromarray(sheet_frames[ix]).resize((cw, chh)); im.paste(fim, (x, y)); dr.rectangle([x, y, x + 34, y + 12], fill='black'); dr.text((x + 2, y), f'{ix / flow_fps:.1f}s', fill='yellow')
im.save(f'{out}/sheet.png')

# ---------- caption band + words (OCR) ----------
def clean_words(t):
    ws = [w for w in re.split(r'\s+', t) if re.search(r'[A-Za-z0-9]', w) and (len(re.sub(r'[^A-Za-z0-9]', '', w)) >= 2 or w.lower() in ('a', 'i'))]
    return ws
rows = np.zeros(th); cnt = 0
for fr in read_frames(5, 270):
    w_ = (fr.min(axis=2) > 225).astype(np.uint8); d_ = (fr.max(axis=2) < 70).astype(np.uint8); m_ = w_ & cv2.dilate(d_, np.ones((5, 5), np.uint8)); rows += m_.sum(axis=1); cnt += 1
lo, hi_ = int(th * 0.30), int(th * 0.92); prof = rows[lo:hi_]; band = None
if prof.max() >= cnt * 3:
    idx = np.where(prof > prof.max() * 0.25)[0] + lo; groups = np.split(idx, np.where(np.diff(idx) > 6)[0] + 1); gmax = max(groups, key=lambda g: prof[g - lo].sum()); band = (int(gmax.min()), int(gmax.max()))
if band:
    y0, y1 = max(0, band[0] - 6), min(th, band[1] + 6); mid = (band[0] + band[1]) / 2 / th
    crops = [fr[y0:y1] for fr in read_frames(10, 270)]
    masks = [((c.min(axis=2) > 225).astype(np.uint8) & cv2.dilate((c.max(axis=2) < 70).astype(np.uint8), np.ones((3, 3), np.uint8))) for c in crops]
    area = np.array([m.sum() for m in masks]); chg = [1]
    for a_, b_ in zip(masks[:-1], masks[1:]):
        u = (a_ | b_).sum(); i_ = (a_ & b_).sum(); chg.append(1 if (u > 25 and i_ / u < 0.5) else 0)
    seg = []; cur = None
    for i, c in enumerate(chg):
        if c:
            if cur is not None: seg.append(cur)
            cur = [i, i]
        elif cur is not None: cur[1] = i
    if cur: seg.append(cur)
    seg = [(a_, b_) for a_, b_ in seg if area[a_:b_ + 1].max() > 25]
    import pytesseract
    texts = []; wc = []
    for a_, b_ in seg[:170]:
        mfr = crops[(a_ + b_) // 2]; wm = (mfr.min(axis=2) > 200).astype(np.uint8) * 255; wm = 255 - cv2.resize(wm, None, fx=3, fy=3, interpolation=cv2.INTER_CUBIC)
        t_ = pytesseract.image_to_string(wm, config='--psm 7').strip(); ws = clean_words(t_)
        if ws: texts.append(' '.join(ws)); wc.append(len(ws))
    hs = []
    for c in crops[::6]:
        w_ = (c.min(axis=2) > 225); rr = np.where(w_.sum(axis=1) > 2)[0]
        if len(rr): hs.append((rr.max() - rr.min()) / th)
    nseg = len(seg); wpc = float(np.mean(wc)) if wc else None
    M['caption'] = {'found': True, 'center_y_pct': round(mid * 100, 1), 'text_height_pct': round(float(np.median(hs)) * 100, 1) if hs else None,
                    'changes_per_s': round(nseg / DUR, 2), 'ocr_words_per_caption': round(wpc, 2) if wpc else None,
                    'est_words_per_s': round(nseg / DUR * wpc, 2) if wpc else None, 'text_on_screen_pct': round(float((area > 25).mean() * 100), 1), 'sample_texts': texts[:16]}
else:
    M['caption'] = {'found': False}

# ---------- audio ----------
if au:
    r = subprocess.run(['ffmpeg', '-nostats', '-i', src, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    lufs = re.findall(r'I:\s+(-?[\d.]+) LUFS', r); lra = re.findall(r'LRA:\s+(-?[\d.]+) LU', r); tp = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768; hop = 800; n = len(x) // hop
    rms = np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12); db = 20 * np.log10(rms + 1e-9)
    loud = np.percentile(db, 80); floor = np.percentile(db, 8); dips = db < loud - 9
    runs = []; c = 0
    for v in dips:
        if v: c += 1
        else:
            if c: runs.append(c * 0.05)
            c = 0
    if c: runs.append(c * 0.05)
    pauses = [r_ for r_ in runs if r_ >= 0.25]
    M['audio'] = {'lufs': float(lufs[-1]) if lufs else None, 'lra': float(lra[-1]) if lra else None, 'true_peak_db': float(tp[-1]) if tp else None,
                  'voice_level_db': round(float(loud), 1), 'quiet_floor_db': round(float(floor), 1), 'bed_under_voice_db_est': round(float(loud - np.percentile(db, 30)), 1),
                  'pauses_ge_0.25s': len(pauses), 'longest_pause_s': round(float(max(pauses)), 2) if pauses else 0.0, 'silent_pct': round(float((db < -55).mean() * 100), 1)}
else:
    M['audio'] = None

json.dump(M, open(f'{out}/metrics.json', 'w'), ensure_ascii=False, indent=1)

# ---------- ringkasan ----------
c = M['cuts']; k = M['camera']; co = M['color']; sh = M['sharpness']; cp = M['caption']; ad = M['audio']
print(f"== {M['file']}  {W}x{H} @{M['fps']}  {M['dur']}s  aspek {M['aspect']}  audio={'ya' if au else 'TIDAK'}")
print(f"cut : hard {c['hard']}  soft {c['soft']}  | durasi shot rata-rata {c['shot_len_all_avg']}s (min {c['shot_len_all_min']}, maks {c['shot_len_all_max']})  | {c['cuts_per_min_all']} cut/menit")
print(f"kamera: bergerak {k['moving_pct']}%  (push {k['push_pct']}  pull {k['pull_pct']}  pan {k['pan_pct']}  diam {k['static_pct']})")
print(f"warna: terang {co['brightness']}  jenuh {co['saturation']}  gelap {co['dark_pct']}%  hangat-dingin {co['warm_minus_cool_pct']}  palet {' '.join(p['hex'] for p in M['palette'][:6])}")
print(f"tajam: lap-var {sh['laplacian_var_480']}  area lembut {sh['soft_area_pct']}%")
print('caption:', ('y %s%%  tinggi %s%%  ganti %s/s  ~%s kata/s' % (cp['center_y_pct'], cp['text_height_pct'], cp['changes_per_s'], cp['est_words_per_s'])) if cp.get('found') else 'tidak ditemukan')
if ad: print(f"suara: {ad['lufs']} LUFS  puncak {ad['true_peak_db']} dB  jeda>=0.25s: {ad['pauses_ge_0.25s']} (terpanjang {ad['longest_pause_s']}s)  bed~{ad['bed_under_voice_db_est']} dB di bawah suara")
if QA:
    fails = []
    ok = lambda cond, msg: (print(('  LULUS  ' if cond else '  GAGAL  ') + msg), (None if cond else fails.append(msg)))
    print('-- QA (aturan wajib)')
    ok((W, H) == (1080, 1920), f'resolusi {W}x{H} (wajib 1080x1920)'); ok(abs(W / H - 9 / 16) < 0.002, f'rasio {W / H:.4f} (wajib 0.5625 = 9:16)')
    ok(abs(FPS - 30) < 0.1, f'fps {FPS:.1f} (wajib 30)'); ok(45 <= DUR <= 66, f'durasi {DUR:.1f}s (45-65 s)')
    ok(sh['soft_area_pct'] <= 10, f"area lembut/blur {sh['soft_area_pct']}% (maks 10%; acuan 4-32%, yang terbersih 4-9%)")
    ok(sh['laplacian_var_480'] >= 700, f"ketajaman {sh['laplacian_var_480']} (min 700 pada 480x854)")
    ok(au is not None, 'ada audio'); 
    if ad: ok(ad['lufs'] is not None and -16 <= ad['lufs'] <= -12, f"LUFS {ad['lufs']} (-16..-12, target -14)"); ok(ad['true_peak_db'] is not None and ad['true_peak_db'] <= -1, f"true peak {ad['true_peak_db']} dB (maks -1)")
    ok(cp.get('found', False), 'caption terdeteksi')
    if cp.get('found'): ok(66 <= cp['center_y_pct'] <= 74, f"caption di y {cp['center_y_pct']}% (66-74%)")
    ok(k['moving_pct'] >= 70, f"kamera bergerak {k['moving_pct']}% (min 70%)")
    print('HASIL QA:', 'LULUS' if not fails else f'GAGAL ({len(fails)})'); sys.exit(1 if fails else 0)
