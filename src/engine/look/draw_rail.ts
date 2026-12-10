// RAIL kit: painted textures for the desert-canyon railroad look (strata cliffs, sand, ballast, checker floor, glass roof, newspaper...).
// Same conventions as draw.ts: canvas -> sRGB CanvasTexture, 1 repeat = a fixed number of metres (noted per function).
import * as THREE from 'three';
const INK = '#241726';
import {cvQ, ANISO} from './quality';
const cv = cvQ;
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO; return t; };
const rep = (t: THREE.Texture, x = 1, y = 1) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
const R = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const mk = (w: number, h: number) => { const c = cv(w, h); return [c, c.getContext('2d')!] as const; };

/** layered sandstone: wavy horizontal bands (red / orange / salmon / ochre / pink / violet) + dark vertical erosion streaks. 1 repeat = 16 m tall x 24 m long */
export function drawStrata(seed = 5) {
  const [c, g] = mk(512, 512), rnd = R(seed);
  const pal = ['#a52e2a', '#e2702a', '#e8604a', '#f0a030', '#d85a86', '#7a2f6a', '#f2c27a', '#c8452c', '#e98a38', '#b8404a'];
  const wt = [4, 6, 3, 4, 1, 1, 2, 4, 5, 1]; const bag: string[] = []; pal.forEach((p, i) => { for (let k = 0; k < wt[i]; k++) bag.push(p); });
  g.fillStyle = '#e2702a'; g.fillRect(0, 0, 512, 512);
  let y = -10;
  while (y < 520) {
    const h = 8 + rnd() * 34, col = bag[Math.floor(rnd() * bag.length)], ph = rnd() * 6.28, am = 1.5 + rnd() * 4;
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + Math.sin(x * 0.019 + ph) * am);
    for (let x = 512; x >= 0; x -= 16) g.lineTo(x, y + h + Math.sin(x * 0.019 + ph + 0.4) * am);
    g.closePath(); g.fillStyle = col; g.fill();
    g.beginPath(); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y + h + Math.sin(x * 0.019 + ph + 0.4) * am);
    g.lineWidth = 3; g.strokeStyle = 'rgba(70,12,40,.30)'; g.stroke();
    y += h;
  }
  for (let k = 0; k < 170; k++) { const x = rnd() * 512, y0 = rnd() * 512, len = 24 + rnd() * 130, w = 2 + rnd() * 6, gr = g.createLinearGradient(0, y0, 0, y0 + len);
    gr.addColorStop(0, `rgba(48,10,44,${0.1 + rnd() * 0.2})`); gr.addColorStop(1, 'rgba(48,10,44,0)'); g.fillStyle = gr; g.fillRect(x, y0, w, len); }
  for (let k = 0; k < 90; k++) { g.fillStyle = `rgba(255,236,190,${rnd() * 0.12})`; g.fillRect(rnd() * 512, rnd() * 512, 14 + rnd() * 40, 2); }
  return rep(tex(c));
}
/** warm desert sand with speckle + small stones. 1 repeat = 8 m */
export function drawSand(seed = 11) {
  const [c, g] = mk(256, 256), rnd = R(seed);
  g.fillStyle = '#e48a44'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 900; k++) { g.fillStyle = rnd() < 0.5 ? `rgba(120,40,20,${rnd() * 0.22})` : `rgba(255,214,150,${rnd() * 0.2})`; g.fillRect(rnd() * 256, rnd() * 256, 2 + rnd() * 5, 2 + rnd() * 3); }
  for (let k = 0; k < 14; k++) { g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 3 + rnd() * 5, 2 + rnd() * 3, 0, 0, 7); g.fillStyle = '#c2704a'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(36,23,38,.6)'; g.stroke(); }
  return rep(tex(c));
}
/** ballast bed under the 3D stones: dark warm gravel with outlined pebbles. 1 repeat = 2 m */
export function drawBallast(seed = 3) {
  const [c, g] = mk(256, 256), rnd = R(seed);
  g.fillStyle = '#7c5a54'; g.fillRect(0, 0, 256, 256);
  const cols = ['#b86a58', '#d89a7a', '#8a6a78', '#c8836a', '#a8584c', '#e0b090', '#7a5a6a'];
  for (let k = 0; k < 150; k++) { const x = rnd() * 256, y = rnd() * 256, rx = 7 + rnd() * 12, ry = rx * (0.6 + rnd() * 0.3);
    g.beginPath(); g.ellipse(x, y, rx, ry, rnd() * 3, 0, 7); g.fillStyle = cols[Math.floor(rnd() * cols.length)]; g.fill(); g.lineWidth = 2.5; g.strokeStyle = 'rgba(36,23,38,.75)'; g.stroke(); }
  return rep(tex(c));
}
/** 2-colour checker, n x n checks per repeat (use repeat to size: 1 repeat = n*check m) */
export function drawChecker(a = '#2d4fa8', b = '#f4efe2', n = 4) {
  const [c, g] = mk(256, 256), s = 256 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * s, j * s, s, s); }
  g.fillStyle = 'rgba(30,20,40,.12)'; for (let k = 0; k < 160; k++) g.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
  return rep(tex(c));
}
/** glass roof: pale blue tint with a white muntin grid (alpha texture) */
export function drawGlass() {
  const [c, g] = mk(256, 256);
  g.fillStyle = 'rgba(150,200,255,.45)'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(30,24,40,.9)'; g.lineWidth = 7; g.strokeRect(0, 0, 256, 256);
  g.lineWidth = 3; g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
  const gr = g.createLinearGradient(0, 0, 256, 256); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  return rep(tex(c));
}
/** striped canvas (umbrella / awning): n stripes around u */
export function drawStripes(a = '#f2992a', b = '#2a2030', n = 8) {
  const [c, g] = mk(256, 32), s = 256 / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * s, 0, s + 1, 32); }
  return tex(c);
}
/** printed newspaper page held in front of a character: masthead, headline, picture box, text blocks */
export function drawNewspaper(title: string, headline: string[], date = 'MAY 12') {
  const w = 512, h = 640, [c, g] = mk(w, h), rnd = R(7);
  g.fillStyle = '#f4ecd0'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(120,90,50,.10)'; for (let k = 0; k < 600; k++) g.fillRect(rnd() * w, rnd() * h, 3, 3);
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
  let fs = 46; g.font = `900 ${fs}px "Times New Roman", Georgia, serif`; while (g.measureText(title).width > w - 60) { fs *= 0.94; g.font = `900 ${fs}px "Times New Roman", Georgia, serif`; }
  g.fillText(title, w / 2, 50); g.lineWidth = 3; g.beginPath(); g.moveTo(24, 84); g.lineTo(w - 24, 84); g.moveTo(24, 90); g.lineTo(w - 24, 90); g.stroke();
  g.font = '700 16px Georgia, serif'; g.fillText(date + '   ·   ONE CENT', w / 2, 106);
  headline.forEach((t, i) => { let f2 = 54; g.font = `900 ${f2}px "Archivo Black", Impact, sans-serif`; while (g.measureText(t).width > w - 60) { f2 *= 0.94; g.font = `900 ${f2}px "Archivo Black", Impact, sans-serif`; } g.fillText(t, w / 2, 160 + i * 58); });
  const y0 = 160 + headline.length * 58 + 14; g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(40, y0, w - 80, 150);
  g.fillStyle = '#d9c9a0'; g.fillRect(43, y0 + 3, w - 86, 144);
  g.fillStyle = INK; g.fillRect(120, y0 + 90, 270, 26); g.fillRect(160, y0 + 60, 90, 32); g.beginPath(); g.arc(150, y0 + 124, 14, 0, 7); g.arc(230, y0 + 124, 14, 0, 7); g.arc(330, y0 + 124, 14, 0, 7); g.fill();
  g.fillRect(250, y0 + 40, 14, 52);
  for (let r = 0; r < 9; r++) { g.fillStyle = 'rgba(36,23,38,.55)'; g.fillRect(40, y0 + 172 + r * 16, (w - 80) * (0.5 + rnd() * 0.5), 6); }
  return tex(c);
}
/** cliff-face fade: soft vertical gradient used by the chasm walls (white at top -> deep blue at the bottom) */
export function drawSkyGradient(stops: [number, string][]) {
  const [c, g] = mk(8, 512), gr = g.createLinearGradient(0, 0, 0, 512); stops.forEach(([p, col]) => gr.addColorStop(p, col)); g.fillStyle = gr; g.fillRect(0, 0, 8, 512);
  return tex(c);
}
/** sky dome: gradient + soft layered cloud puffs (top of canvas = zenith) */
export function drawSkyDome(stops: [number, string][], cloud = 'rgba(255,255,255,.95)', shade = 'rgba(160,180,230,.5)', seed = 9) {
  const w = 1024, h = 512, [c, g] = mk(w, h), rnd = R(seed), gr = g.createLinearGradient(0, 0, 0, h); stops.forEach(([p, col]) => gr.addColorStop(p, col)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let k = 0; k < 12; k++) { const cx = rnd() * w, cy = h * (0.27 + rnd() * 0.17), sc = 0.45 + rnd() * 0.7;
    for (let j = 0; j < 9; j++) { const px = cx + (rnd() - 0.5) * 150 * sc, py = cy + (rnd() - 0.5) * 20 * sc, r = (9 + rnd() * 18) * sc;
      g.beginPath(); g.ellipse(px, py + r * 0.3, r * 1.3, r * 0.62, 0, 0, 7); g.fillStyle = shade; g.fill();
      g.beginPath(); g.ellipse(px, py, r * 1.25, r * 0.7, 0, 0, 7); g.fillStyle = cloud; g.fill(); } }
  const t = tex(c); t.wrapS = THREE.RepeatWrapping; return t;
}

// ====================== STATION story (video 03): blueprint-paper infographics + props ======================
const FONT = '"Archivo Black", Impact, sans-serif';
const txt = (g: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, col = '#fff', stroke?: string) => {
  g.font = `900 ${px}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (stroke) { g.lineWidth = px * 0.16; g.strokeStyle = stroke; g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillStyle = col; g.fillText(s, x, y);
};
/** blue survey paper with a white grid (1024 x 1280). kind 'route': 160-mile map with the 100-mile tank bracket and the station X.
 *  kind 'tender': tank card "1 MIL = 100 GALON", water level 0..1 (5 steps). */
export function drawBlueprint(kind: 'route' | 'tender', level = 1) {
  const w = 1024, h = 1280, [c, g] = mk(w, h), lv = Math.round(Math.max(0, Math.min(1, level)) * 5) / 5;
  g.fillStyle = '#1b4c98'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 2; for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
  if (kind === 'route') {
    txt(g, 'PETA JALUR', w / 2, 120, 104); txt(g, '160 MIL TANPA AIR', w / 2, 225, 66, '#ffd23c');
    const y = 700, x0 = 150, x1 = 874; g.lineWidth = 12; g.setLineDash([34, 22]); g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.setLineDash([]);
    for (const [x, lab] of [[x0, 'KOTA A'], [x1, 'KOTA B']] as [number, string][]) { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - 50, y - 8); g.lineTo(x, y - 66); g.lineTo(x + 50, y - 8); g.closePath(); g.fill(); g.fillRect(x - 36, y - 8, 72, 60); txt(g, lab, x, y + 110, 46); }
    const xb = x0 + (x1 - x0) * 100 / 160; g.strokeStyle = '#ffd23c'; g.lineWidth = 10; g.beginPath(); g.moveTo(x0, y - 150); g.lineTo(x0, y - 120); g.lineTo(xb, y - 120); g.lineTo(xb, y - 150); g.stroke(); txt(g, '1 TANGKI = ±100 MIL', (x0 + xb) / 2, y - 210, 48, '#ffd23c');
    const xs = x0 + (x1 - x0) * 91 / 160; g.strokeStyle = '#ff5a4a'; g.lineWidth = 18; g.beginPath(); g.moveTo(xs - 40, y + 170); g.lineTo(xs + 40, y + 250); g.moveTo(xs + 40, y + 170); g.lineTo(xs - 40, y + 250); g.stroke(); txt(g, 'STASIUN', xs, y + 320, 54, '#ff9a8a');
    txt(g, 'AIR DI JALUR: 0 GALON', w / 2, 1130, 60, '#ff9a8a');
  } else {
    txt(g, 'LOKOMOTIF UAP', w / 2, 120, 96); txt(g, 'HAUS!', w / 2, 220, 90, '#ffd23c');
    const x0 = 200, x1 = 824, y0 = 330, y1 = 790; g.lineWidth = 12; g.strokeStyle = '#fff'; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
    const wy = y1 - (y1 - y0 - 12) * lv; g.fillStyle = '#4ac0ff'; g.fillRect(x0 + 8, wy, x1 - x0 - 16, y1 - wy - 6);
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 6; g.beginPath(); for (let x = x0 + 8; x <= x1 - 8; x += 12) g.lineTo(x, wy + Math.sin(x * 0.05) * 7); g.stroke();
    txt(g, 'SATU TANGKI', w / 2, 905, 56); txt(g, '≈ 100 MIL', w / 2, 985, 72, '#ffd23c');
    g.strokeStyle = '#ffd23c'; g.lineWidth = 14; g.beginPath(); g.moveTo(w / 2, 1040); g.lineTo(w / 2, 1100); g.moveTo(w / 2 - 30, 1070); g.lineTo(w / 2, 1105); g.lineTo(w / 2 + 30, 1070); g.stroke();
    txt(g, '1 MIL = 100 GALON', w / 2, 1180, 64, '#fff');
  }
  return tex(c);
}
/** cut-away card: dry sand + clay + rock, the little depot on top and a bright blue spring pocket right under the platform (1024 x 1024) */
export function drawCrossSection() {
  const w = 1024, h = 1024, [c, g] = mk(w, h), rnd = R(21);
  g.fillStyle = '#8fd0ff'; g.fillRect(0, 0, w, 330);
  const layer = (yTop: number, yBot: number, col: string, ph: number) => { g.beginPath(); g.moveTo(0, yTop); for (let x = 0; x <= w; x += 16) g.lineTo(x, yTop + Math.sin(x * 0.012 + ph) * 12); g.lineTo(w, yBot); g.lineTo(0, yBot); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); };
  layer(330, 1024, '#e9b869', 0.3); layer(540, 1024, '#c9794a', 1.1); layer(760, 1024, '#7a5a74', 2.0);
  for (let k = 0; k < 70; k++) { g.fillStyle = `rgba(60,30,40,${0.15 + rnd() * 0.2})`; g.beginPath(); g.ellipse(rnd() * w, 360 + rnd() * 640, 4 + rnd() * 8, 3 + rnd() * 5, 0, 0, 7); g.fill(); }
  // depot silhouette on the surface
  g.fillStyle = '#8a5230'; g.fillRect(330, 310, 380, 24); g.fillRect(420, 190, 200, 124); g.beginPath(); g.moveTo(400, 192); g.lineTo(520, 120); g.lineTo(640, 192); g.closePath(); g.fillStyle = '#5a3a2a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(330, 310, 380, 24); g.strokeRect(420, 190, 200, 124); g.stroke();
  g.fillStyle = '#e8d8a0'; g.fillRect(455, 225, 130, 34); g.lineWidth = 4; g.strokeRect(455, 225, 130, 34);
  // spring vein + pocket
  g.beginPath(); g.moveTo(-20, 900); g.bezierCurveTo(200, 930, 330, 760, 470, 640); g.lineWidth = 46; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); g.lineWidth = 32; g.strokeStyle = '#3aa6ff'; g.stroke();
  g.beginPath(); g.ellipse(520, 600, 120, 72, 0, 0, 7); g.fillStyle = '#3aa6ff'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.ellipse(490, 580, 50, 22, -0.2, 0, 7); g.fillStyle = 'rgba(255,255,255,.55)'; g.fill();
  g.strokeStyle = '#7fd2ff'; g.lineWidth = 16; for (const x of [480, 520, 560]) { g.beginPath(); g.moveTo(x, 520); g.lineTo(x, 400); g.moveTo(x - 20, 430); g.lineTo(x, 396); g.lineTo(x + 20, 430); g.stroke(); }
  txt(g, 'PERON', 860, 250, 62, '#fff', INK); txt(g, 'TANAH KERING', 215, 450, 52, '#fff', INK); txt(g, 'MATA AIR', 790, 690, 66, '#7fd2ff', INK);
  g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  return tex(c);
}
/** pay slip with a red stamp (800 x 540) */
export function drawPaySlip() {
  const w = 800, h = 540, [c, g] = mk(w, h);
  g.fillStyle = '#f2ead0'; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20);
  txt(g, 'SLIP GAJI', w / 2, 70, 66, INK); g.lineWidth = 4; g.beginPath(); g.moveTo(40, 120); g.lineTo(w - 40, 120); g.stroke();
  g.textAlign = 'left'; g.font = `900 44px ${FONT}`; g.fillStyle = INK; g.fillText('GAJI POKOK', 50, 195); g.textAlign = 'right'; g.fillText('$12', w - 50, 195);
  g.textAlign = 'left'; g.fillText('DITERIMA', 50, 320); g.textAlign = 'right'; g.fillStyle = '#b32a22'; g.fillText('$6', w - 50, 320);
  g.save(); g.translate(w * 0.58, h * 0.8); g.rotate(-0.2); g.strokeStyle = '#d23a2a'; g.lineWidth = 12; g.strokeRect(-215, -52, 430, 104); txt(g, 'DIPOTONG 50%', 0, 0, 52, '#d23a2a'); g.restore();
  return tex(c);
}
/** steam pressure dial, needle at zero in the red (512 x 512) */
export function drawGauge() {
  const s = 512, [c, g] = mk(s, s), cx = s / 2, cy = s / 2;
  g.beginPath(); g.arc(cx, cy, 240, 0, 7); g.fillStyle = '#3a3036'; g.fill(); g.beginPath(); g.arc(cx, cy, 214, 0, 7); g.fillStyle = '#f6f0dc'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(cx, cy, 170, Math.PI * 0.75, Math.PI * 0.95); g.lineWidth = 26; g.strokeStyle = '#d23a2a'; g.stroke();
  for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.75 + (Math.PI * 1.5 * i) / 10; g.beginPath(); g.moveTo(cx + Math.cos(a) * 185, cy + Math.sin(a) * 185); g.lineTo(cx + Math.cos(a) * 208, cy + Math.sin(a) * 208); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  txt(g, 'PSI', cx, cy + 105, 48, INK); const a0 = Math.PI * 0.75; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * 175, cy + Math.sin(a0) * 175); g.lineWidth = 12; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(cx, cy, 20, 0, 7); g.fillStyle = INK; g.fill();
  return tex(c);
}
/** dollar bill (256 x 128) */
export function drawBills() {
  const [c, g] = mk(256, 128); g.fillStyle = '#5a9f62'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#2d5a38'; g.lineWidth = 6; g.strokeRect(6, 6, 244, 116);
  g.beginPath(); g.ellipse(128, 64, 40, 34, 0, 0, 7); g.fillStyle = '#cfe8c8'; g.fill(); txt(g, '$', 128, 66, 44, '#2d5a38'); txt(g, '100', 32, 26, 20, '#1f4a2c'); txt(g, '100', 224, 102, 20, '#1f4a2c');
  return tex(c);
}
