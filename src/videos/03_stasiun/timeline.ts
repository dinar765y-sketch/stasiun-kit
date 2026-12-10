// VIDEO 03 "STASIUN ANTAH BERANTAH" - timeline built from the approved script. Narration timing is ESTIMATED (3.5 words/s);
// when the real voice exists run tools/timeline.py on it and replace WORDS (shot markers below stay the same).
export const FPS = 30;
const SCRIPT = `|wide|Dia membangun stasiun di tengah gurun |hammer|yang tak punya kota, jalan, maupun penumpang. |baron|Bos perusahaan kereta tertawa sampai terbungkuk. “Loket tiket ke antah berantah!” |mandor|Mandornya ikut menimpali, “Siapa yang mau turun di sini? Kadal?” |nail|Insinyur muda itu diam saja, lalu memasang papan kecil di atas pintu. |s1|Musim panas pertama, tak satu kereta pun berhenti. |s2|Musim kedua, gajinya dipotong. |s3|Musim ketiga, dia tidur di peron dengan satu ember dan satu sekop. |boast|Sang bos sibuk membanggakan ekspres barunya: tanpa henti, tangki baru, “cukup untuk seluruh gurun”. |rush|Lalu pada suatu Selasa, ekspres itu mati mendadak. Tepat di depan stasiun itu. |hiss|Cerobongnya mendesis, tangkinya kering. |tender|Lokomotif uap itu haus: sekitar seratus galon air setiap mil. Satu tangki penuh cuma cukup kira-kira seratus mil, |map|sedangkan gurun itu seratus enam puluh mil tanpa setetes air. |runner|Bayangkan pelari maraton tanpa satu pos minum pun. |xsec|Satu-satunya mata air ada di bawah peron yang ditertawakan itu. |hat|Sang bos turun, topinya di tangan. |bucket|Si insinyur menyodorkan ember. “Dua puluh lima sen seember.” |field|Tangki ekspres itu butuh dua ribu ember. |cash|Sang bos membayar: lima ratus dolar, tunai. |town|Kini kota tumbuh di sekeliling peron itu. |sign|Papan di atas pintunya masih memakai nama ejekan itu: Antah Berantah.`;

const W: [string, number, number][] = []; const marks: [string, number][] = []; let t = 0.35;
for (const tok0 of SCRIPT.split(/\s+/)) {
  let tok = tok0; const m = tok.match(/^\|(\w+)\|/); if (m) { marks.push([m[1], W.length]); tok = tok.slice(m[0].length); }
  if (!tok) continue; const chars = tok.replace(/[^\p{L}\p{N}]/gu, '').length, d = 0.08 + 0.03 * chars;
  W.push([tok, +t.toFixed(3), +(t + d).toFixed(3)]); t += d + (/[.!?]["”]?$/.test(tok) ? 0.32 : /[,:;]["”]?$/.test(tok) ? 0.12 : 0);
}
export const WORDS = W;
// 1-3 words per caption, break after punctuation, never longer than 20 characters
export const CAPS: [number, number][] = (() => { const o: [number, number][] = []; let a = 0;
  for (let i = 0; i < W.length; i++) { const len = W.slice(a, i + 1).map((w) => w[0]).join(' ').length;
    if (i - a + 1 >= 3 || /[.!?,:;]["”]?$/.test(W[i][0]) || (W[i + 1] && len + W[i + 1][0].length + 1 > 20)) { o.push([a, i]); a = i + 1; } }
  if (a < W.length) o.push([a, W.length - 1]); return o; })();
export const ACCENT_WORDS = ['antah', 'berantah', 'kadal', 'seratus', 'galon', 'ember', 'dolar', 'tunai', 'mata', 'air'];   // caption keywords
export const ACCENT_COLOR = '#4ff0e6';                                                                                       // aqua (this video's accent; next video picks another)
export const VOICE_END = W[W.length - 1][2];
export const END_REAL = +(VOICE_END + 1.0).toFixed(2);
export const OLD_TOTAL = Math.ceil(END_REAL * 30);
export const SHOT_REAL: Record<string, number> = {}; export const SHOT_START: Record<string, number> = {};
marks.forEach(([n, i], k) => { const r = k === 0 ? 0 : +W[i][1].toFixed(2); SHOT_REAL[n] = r; SHOT_START[n] = Math.round(r * 30); });
export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (x: number) => x;
