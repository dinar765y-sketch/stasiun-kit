// Set: one shared stage redressed per shot — deep-blue city night (gang/atap/toko) vs grandma's warm kitchen.
// Dense layered sets, legible in-scene lettering (TOKO EMAS BERKAH, poster DPO, catatan maaf, daftar alamat, TAGIHAN),
// one saturated colour family + one contrast accent per shot. Kit primitives + canvas textures only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '10_pencuri_pengembali/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.09, 10, 32);
const rockG = new THREE.DodecahedronGeometry(1, 0);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const Glass: React.FC<{p: V; s: V; r?: V; o?: number; c?: string}> = ({p, s, r, o = 0.16, c = '#bfe4ff'}) => <mesh position={p} scale={s} rotation={r}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color={c} transparent opacity={o} depthWrite={false} /></mesh>;
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#b3261e', fg = '#fff4d6', r}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('|'); g.font = `bold ${Math.min(c.height / lines.length * 0.62, 880 / Math.max(...lines.map((l) => l.length)))}px Georgia, serif`;
    lines.forEach((l, i) => g.fillText(l, 256, c.height * (i + 0.5) / lines.length, 490));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }, [text, w, h, bg, fg]);
  return <mesh position={p} rotation={r}><planeGeometry args={[w, h]} /><meshBasicMaterial map={map} toneMapped={false} side={THREE.DoubleSide} /></mesh>;
};
const Tex: React.FC<{id: string; p: V; s: [number, number]; r?: V; draw: (g: G, w: number, h: number) => void; basic?: boolean}> = ({id, p, s, r, draw, basic}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 1024; c.height = Math.max(96, Math.round(1024 * s[1] / s[0]));
    draw(c.getContext('2d')!, c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }, [id]); // eslint-disable-line
  return <mesh position={p} rotation={r} receiveShadow><planeGeometry args={s} />{basic ? <meshBasicMaterial map={map} toneMapped={false} /> : <meshToonMaterial map={map} />}</mesh>;
};
// ---------- canvas painters ----------
const brick = (base: string, mortar: string) => (g: G, w: number, h: number) => {
  g.fillStyle = mortar; g.fillRect(0, 0, w, h);
  const bh = h / 14, bw = w / 9;
  for (let row = 0; row < 14; row++) for (let i = -1; i < 10; i++) {
    const x = i * bw + (row % 2) * bw / 2, y = row * bh, v = R(row * 31 + i * 7);
    g.fillStyle = base; g.globalAlpha = 0.82 + v * 0.18; g.fillRect(x + 3, y + 3, bw - 6, bh - 6); g.globalAlpha = 1;
    if (v > 0.86) { g.fillStyle = 'rgba(10,10,30,.25)'; g.fillRect(x + bw * 0.2, y + bh * 0.3, bw * 0.4, bh * 0.35); }
  }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(8,10,28,${0.06 + R(i) * 0.12})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h, 20 + R(i + 9) * 70, 8 + R(i + 3) * 26, 0, 0, 7); g.fill(); }
};
const wallpaper = (g: G, w: number, h: number) => {
  g.fillStyle = '#e8a34c'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 64) { g.fillStyle = x % 128 ? '#dd9438' : '#f0b05a'; g.fillRect(x, 0, 32, h); }
  g.fillStyle = 'rgba(255,244,214,.5)';
  for (let y = 40; y < h; y += 92) for (let x = 32; x < w; x += 64) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.beginPath(); g.arc(x + 14, y + 14, 4, 0, 7); g.fill(); }
  g.fillStyle = '#8a4a22'; g.fillRect(0, h * 0.84, w, h * 0.16);
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, h * 0.84, w, 4);
};
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#101a3e'); gr.addColorStop(0.6, '#1d2c5e'); gr.addColorStop(1, '#2c4076');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + R(i) * 0.65})`; g.beginPath(); g.arc(R(i + 3) * w, R(i + 21) * h * 0.85, 1 + R(i + 7) * 2.4, 0, 7); g.fill(); }
};
const skyDawn = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7fb2e8'); gr.addColorStop(0.55, '#f2c98a'); gr.addColorStop(1, '#f7e3b0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.4, s = 34 + R(i + 7) * 60;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const tiles = (c1: string, c2: string, line: string, n = 10) => (g: G, w: number, h: number) => {
  const tw = w / n, th = h / Math.round(n * h / w);
  for (let y = 0; y * th < h; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.12})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y * th <= h; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
};
const streetTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#2c3350'; g.fillRect(0, 0, w, h);
  const tw = w / 8, th = h / 6;
  for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#323a5c' : '#28304c'; g.fillRect(x * tw + 3, y * th + 3, tw - 6, th - 6); }
  for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(180,200,255,${R(i) * 0.1})`; g.fillRect(R(i + 2) * w, R(i + 70) * h, 3, 3); }
};
const noteTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c8a86a'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#3a2c1c'; g.textAlign = 'center';
  g.font = `bold ${h * 0.13}px Georgia,serif`; g.fillText('MAAF,', w / 2, h * 0.24);
  g.font = `bold ${h * 0.085}px Georgia,serif`; g.fillText('SAYA KEMBALIKAN.', w / 2, h * 0.42, w * 0.86);
  g.font = `${h * 0.07}px Georgia,serif`; g.fillStyle = '#6a5638';
  g.fillText('Barang ini milik Anda.', w / 2, h * 0.58, w * 0.84);
  g.fillText('Saya tidak akan mengambil lagi.', w / 2, h * 0.69, w * 0.84);
  g.font = `italic bold ${h * 0.1}px Georgia,serif`; g.fillStyle = '#b3261e'; g.fillText('— P', w * 0.72, h * 0.87);
  g.strokeStyle = 'rgba(120,90,50,.35)'; g.lineWidth = 3;
  for (const y of [0.5, 0.76]) { g.beginPath(); g.moveTo(w * 0.14, h * y); g.lineTo(w * 0.86, h * y); g.stroke(); }
};
const daftarTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#fdf6e0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#3a2c1c'; g.textAlign = 'center';
  g.font = `bold ${h * 0.085}px Georgia,serif`; g.fillText('DAFTAR KEMBALIKAN', w / 2, h * 0.13);
  const rows = ['Kalung emas — Toko Berkah', 'Cincin — Rumah No. 7', 'Jam saku — Gang Melati', 'Gelang — Pasar Lama', 'Anting — Jl. Kenanga', 'Koin kuno — Warung Bu Sari'];
  g.textAlign = 'left';
  rows.forEach((r, i) => { const y = h * (0.27 + i * 0.115);
    g.font = `${h * 0.052}px Georgia,serif`; g.fillStyle = '#4a3a24'; g.fillText(r, w * 0.12, y, w * 0.74);
    g.strokeStyle = '#b3261e'; g.lineWidth = 7; g.beginPath(); g.moveTo(w * 0.09, y - h * 0.018); g.lineTo(w * 0.9, y - h * 0.03); g.stroke();
    g.font = `bold ${h * 0.06}px Georgia,serif`; g.fillStyle = '#2f7a4a'; g.fillText('✓', w * 0.9, y); });
};
const posterTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#f4ead0'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#3a2c1c'; g.lineWidth = 16; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#b3261e'; g.textAlign = 'center'; g.font = `bold ${h * 0.11}px Georgia,serif`;
  g.fillText('DICARI', w / 2, h * 0.15);
  // masked face drawing
  g.fillStyle = '#fdf9f6'; g.beginPath(); g.arc(w / 2, h * 0.42, w * 0.21, 0, 7); g.fill();
  g.lineWidth = 8; g.strokeStyle = '#241726'; g.stroke();
  g.fillStyle = '#16141a'; g.beginPath(); g.ellipse(w / 2, h * 0.4, w * 0.2, h * 0.055, 0, 0, 7); g.fill();
  g.fillStyle = '#fff'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(w / 2 + s * w * 0.085, h * 0.4, w * 0.045, h * 0.032, 0, 0, 7); g.fill(); }
  g.fillStyle = '#241726'; for (const s of [-1, 1]) { g.beginPath(); g.arc(w / 2 + s * w * 0.085, h * 0.4, 9, 0, 7); g.fill(); }
  g.beginPath(); g.arc(w / 2, h * 0.5, w * 0.07, 0.15 * Math.PI, 0.85 * Math.PI); g.lineWidth = 7; g.stroke();
  g.fillStyle = '#232946'; g.beginPath(); g.ellipse(w / 2, h * 0.72, w * 0.24, h * 0.1, 0, Math.PI, 0); g.fill();
  g.fillStyle = '#3a2c1c'; g.font = `bold ${h * 0.075}px Georgia,serif`;
  g.fillText('PENCURI SOPAN?', w / 2, h * 0.86);
  g.font = `${h * 0.05}px Georgia,serif`; g.fillText('mengembalikan barang curian', w / 2, h * 0.93);
};
const tagihanTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#6a4a2a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#b3261e'; g.textAlign = 'center'; g.font = `bold ${h * 0.12}px Georgia,serif`;
  g.fillStyle = '#fff4d6'; g.fillText('TAGIHAN', w / 2, h * 0.16);
  const rows = ['UTANG KELUARGA', 'Jatuh tempo: SEGERA', 'Bunga berjalan…', 'Harus lunas!'];
  rows.forEach((r, i) => { const x = w * (0.08 + (i % 2) * 0.46), y = h * (0.26 + Math.floor(i / 2) * 0.36);
    g.fillStyle = '#fdf6e0'; g.fillRect(x, y, w * 0.4, h * 0.3);
    g.fillStyle = '#b3261e'; g.font = `bold ${h * 0.055}px Georgia,serif`; g.fillText(r, x + w * 0.2, y + h * 0.13, w * 0.36);
    g.strokeStyle = 'rgba(90,70,40,.5)'; g.lineWidth = 3;
    for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x + 16, y + h * (0.18 + k * 0.045)); g.lineTo(x + w * 0.36, y + h * (0.18 + k * 0.045)); g.stroke(); } });
};
// ---------- shared props ----------
const Sparkles: React.FC<{p: V; f: number; n?: number; s?: number}> = ({p, f, n = 6, s = 0.16}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const a = i * 2.4 + f * 0.06, rr = s * (0.6 + 0.4 * Math.sin(f * 0.14 + i * 1.7));
    return <Glow key={i} c="#ffe9a0" p={[Math.cos(a) * rr, Math.sin(a * 1.3) * rr * 0.8, 0.05]} s={0.018 + 0.012 * Math.abs(Math.sin(f * 0.2 + i))} />; })}
</group>);
const Necklace: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Tor c="#e8bc4a" p={[0, 0, 0]} s={0.17} />
  <Tor c="#f7d774" p={[0, 0.01, 0.015]} s={0.145} />
  <S c="#c8432a" p={[0, -0.19, 0.03]} s={[0.055, 0.075, 0.04]} />
  <Glow c="#ffdf80" p={[0, -0.19, 0.07]} s={0.035} />
  <Sparkles p={[0, -0.05, 0.06]} f={f} />
</group>);
const Ring: React.FC<{p: V; f: number; s?: number}> = ({p, f, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <Tor c="#e8bc4a" p={[0, 0, 0]} s={0.09} />
  <S c="#7fd4ff" p={[0, 0.11, 0.02]} s={[0.045, 0.055, 0.035]} />
  <Glow c="#cfeeff" p={[0, 0.11, 0.06]} s={0.03} />
  <Sparkles p={[0, 0.03, 0.05]} f={f} n={5} s={0.11} />
</group>);
const Sack: React.FC<{p: V; r?: number; s?: number}> = ({p, r = 0, s = 1}) => (<group position={p} rotation={[0, 0, r]} scale={[s, s, s]}>
  <S c="#8a6a48" p={[0, 0, 0]} s={[0.3, 0.36, 0.26]} />
  <S c="#75582e" p={[0.08, -0.12, 0.1]} s={[0.2, 0.22, 0.18]} />
  <C c="#5a4028" p={[0, 0.38, 0]} s={[0.09, 0.14, 0.09]} />
  <Tor c="#c8432a" p={[0, 0.32, 0]} s={0.1} r={[Math.PI / 2, 0, 0]} />
  <Glow c="#ffe9a0" p={[0.16, 0.18, 0.2]} s={0.03} />
</group>);
const Ladder: React.FC<{p: V; h?: number; lean?: number}> = ({p, h = 2.2, lean = -0.16}) => (<group position={p} rotation={[lean, 0, 0]}>
  {[-0.24, 0.24].map((x, i) => <B key={i} c="#a8703a" p={[x, h / 2, 0]} s={[0.07, h, 0.06]} />)}
  {Array.from({length: Math.floor(h / 0.32)}, (_, i) => <C key={i} c="#c8914a" p={[0, 0.28 + i * 0.32, 0]} s={[0.035, 0.5, 0.035]} r={[0, 0, Math.PI / 2]} />)}
</group>);
const LampPost: React.FC<{p: V; lit?: boolean}> = ({p, lit = true}) => (<group position={p}>
  <C c="#1e2438" p={[0, 1.25, 0]} s={[0.05, 2.5, 0.05]} />
  <C c="#1e2438" p={[0, 0.06, 0]} s={[0.16, 0.12, 0.16]} />
  <Cone c="#1e2438" p={[0, 2.72, 0]} s={[0.24, 0.22, 0.24]} />
  {lit && <><Glow c="#ffd98a" p={[0, 2.52, 0]} s={0.14} /><Glow c="#fff3c8" p={[0, 2.52, 0.06]} s={0.07} /></>}
</group>);
const WindowUnit: React.FC<{p: V; w?: number; h?: number; warm?: boolean; curtain?: string}> = ({p, w = 1.15, h = 1.45, warm = true, curtain = '#c8432a'}) => (<group position={p}>
  <B c="#3a2c1c" p={[0, 0, -0.04]} s={[w + 0.16, h + 0.16, 0.1]} />
  <mesh position={[0, 0, 0.02]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={warm ? '#ffca7a' : '#9fc4e8'} toneMapped={false} /></mesh>
  <B c="#3a2c1c" p={[0, 0, 0.05]} s={[0.06, h, 0.05]} />
  <B c="#3a2c1c" p={[0, 0, 0.05]} s={[w, 0.06, 0.05]} />
  {[-1, 1].map((s) => <B key={s} c={curtain} p={[s * (w / 2 - 0.11), 0.08, 0.07]} s={[0.22, h - 0.12, 0.04]} />)}
  <B c="#5a4028" p={[0, -h / 2 - 0.07, 0.1]} s={[w + 0.34, 0.09, 0.3]} />
  {[-0.34, 0.34].map((x, i) => <group key={i} position={[x, -h / 2 + 0.02, 0.14]}>
    <C c="#b85a32" p={[0, 0, 0]} s={[0.09, 0.13, 0.09]} />
    <S c="#2f7a4a" p={[0, 0.13, 0]} s={[0.13, 0.1, 0.13]} />
    <Glow c="#e85a7a" p={[0.07, 0.18, 0.06]} s={0.035} /><Glow c="#f2c230" p={[-0.07, 0.16, 0.06]} s={0.03} />
  </group>)}
</group>);
const Crates: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <B c="#8a6a48" p={[0, 0.3, 0]} s={[0.62, 0.6, 0.55]} r={[0, 0.15, 0]} />
  <B c="#75582e" p={[0.1, 0.85, -0.05]} s={[0.5, 0.48, 0.45]} r={[0, -0.2, 0]} />
  <C c="#3a5a6e" p={[-0.55, 0.36, 0.1]} s={[0.27, 0.72, 0.27]} />
  <C c="#2c4656" p={[-0.55, 0.75, 0.1]} s={[0.29, 0.06, 0.29]} />
</group>);
const Buildings: React.FC<{z?: number; dawn?: boolean}> = ({z = -3.1, dawn = false}) => (<group position={[0, 0, z]}>
  {[[-3.1, 2.6, 1.7], [-1.55, 3.4, 1.5], [0.1, 2.9, 1.7], [1.75, 3.7, 1.5], [3.25, 2.7, 1.6]].map(([x, hgt, w], bi) => <group key={bi} position={[x, 0, 0]}>
    <B c={dawn ? ['#8a6a7a', '#7a7a9a', '#9a7a5e', '#6e7a8a', '#8a5e6e'][bi] : ['#232c4e', '#1c2442', '#28325a', '#1a213e', '#242e52'][bi]} p={[0, hgt / 2, 0]} s={[w, hgt, 0.5]} />
    <B c={dawn ? '#5a4038' : '#141a30'} p={[0, hgt + 0.09, 0]} s={[w + 0.18, 0.18, 0.62]} />
    {Array.from({length: 12}, (_, i) => { const wx = -w / 2 + 0.28 + (i % 3) * (w - 0.56) / 2, wy = 0.55 + Math.floor(i / 3) * (hgt - 0.9) / 3;
      const lit = R(bi * 40 + i) > (dawn ? 0.72 : 0.42);
      return <mesh key={i} position={[wx, wy, 0.27]}><planeGeometry args={[0.24, 0.34]} /><meshBasicMaterial color={lit ? '#ffca7a' : (dawn ? '#bcd4ea' : '#2c3a66')} toneMapped={false} /></mesh>; })}
  </group>)}
</group>);
const MoonStars: React.FC = () => (<group>
  <Glow c="#fdf6d8" p={[2.35, 3.85, -3.3]} s={0.34} />
  <Glow c="#fffbe8" p={[2.28, 3.92, -3.25]} s={0.27} />
  <S c="#e8dfc0" p={[2.42, 3.78, -3.2]} s={[0.07, 0.07, 0.03]} />
</group>);
const StreetFloor: React.FC<{dawn?: boolean}> = ({dawn = false}) => (<group>
  <Tex id={dawn ? 'street-dawn' : 'street-night'} p={[0, 0.01, 0.6]} s={[9, 5.4]} r={[-Math.PI / 2, 0, 0]} draw={dawn ? tiles('#9a8a7a', '#8a7a6a', '#6a5a4a', 9) : streetTex} />
  <B c={dawn ? '#7a6a5a' : '#232c4a'} p={[0, 0.05, -1.55]} s={[9, 0.1, 0.5]} />
</group>);
const TeaTable: React.FC<{f: number; p?: V}> = ({f, p = [0, 0, -0.35]}) => (<group position={p}>
  <C c="#7a4a22" p={[0, 0.56, 0]} s={[0.62, 0.07, 0.62]} />
  <C c="#5a3616" p={[0, 0.27, 0]} s={[0.09, 0.54, 0.09]} />
  <C c="#5a3616" p={[0, 0.03, 0]} s={[0.3, 0.06, 0.3]} />
  <B c="#c8432a" p={[0, 0.605, 0]} s={[0.85, 0.02, 0.5]} r={[0, 0.2, 0]} />
  {/* teapot */}
  <group position={[-0.08, 0.72, 0.05]}>
    <S c="#2f7a7e" p={[0, 0, 0]} s={[0.17, 0.14, 0.15]} />
    <C c="#25666a" p={[0.17, 0.04, 0]} s={[0.035, 0.16, 0.035]} r={[0, 0, -0.9]} />
    <Tor c="#25666a" p={[-0.17, 0.03, 0]} s={0.08} />
    <S c="#f2c230" p={[0, 0.15, 0]} s={[0.045, 0.045, 0.045]} />
    {Array.from({length: 4}, (_, i) => { const u = ((f * 0.012 + i * 0.25) % 1);
      return <Glow key={i} c="#ffffff" p={[0.24 + Math.sin(f * 0.1 + i * 2) * 0.03, 0.14 + u * 0.34, 0.02]} s={0.022 + u * 0.035} />; })}
  </group>
  {[-0.38, 0.34].map((x, i) => <group key={i} position={[x, 0.65, 0.16]}>
    <C c="#fdf6e0" p={[0, 0, 0]} s={[0.075, 0.07, 0.075]} />
    <C c="#b85a32" p={[0, 0.037, 0]} s={[0.065, 0.012, 0.065]} />
  </group>)}
  <group position={[0.28, 0.63, -0.14]}>
    <C c="#e8d9b0" p={[0, 0, 0]} s={[0.16, 0.03, 0.16]} />
    {[[-0.06, 0.05], [0.05, 0.06], [0, -0.06]].map(([x, z], i) => <S key={i} c="#d89a4a" p={[x, 0.04, z]} s={[0.055, 0.03, 0.055]} />)}
  </group>
</group>);
const Chair: React.FC<{p: V; r?: number}> = ({p, r = 0}) => (<group position={p} rotation={[0, r, 0]}>
  <B c="#7a4a22" p={[0, 0.45, 0]} s={[0.52, 0.07, 0.48]} />
  <B c="#8a5a2e" p={[0, 0.82, -0.22]} s={[0.52, 0.72, 0.07]} />
  <B c="#c8432a" p={[0, 0.5, 0.02]} s={[0.46, 0.05, 0.4]} />
  {[[-0.21, -0.18], [0.21, -0.18], [-0.21, 0.18], [0.21, 0.18]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.22, z]} s={[0.06, 0.44, 0.06]} />)}
</group>);
// ---------- sets ----------
const FacadeNight: React.FC<{f: number; sign: string; signBg?: string}> = ({f, sign, signBg = '#232946'}) => (<group>
  <Tex id="sky-night" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyNight} basic />
  <MoonStars />
  <Tex id="brick-night" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={brick('#3a4470', '#232c4e')} />
  <B c="#1a213e" p={[0, 4.22, -1.9]} s={[8.6, 0.26, 0.5]} />
  {[-3.2, -1.9, 2.3, 3.4].map((x, i) => <WindowUnit key={i} p={[x, 2.9, -1.88]} w={0.72} h={0.95} warm={i !== 1} curtain="#2f6f73" />)}
  <WindowUnit p={[0.85, 1.85, -1.82]} w={1.2} h={1.5} warm curtain="#c8432a" />
  <Necklace p={[0.85, 1.28, -1.55]} f={f} s={0.95} />
  <Sign text="MAAF" p={[0.42, 1.16, -1.5]} w={0.42} h={0.3} bg="#fdf6e0" fg="#b3261e" r={[0, 0, -0.08]} />
  <Ladder p={[0.05, 0, -0.95]} h={2.3} />
  <group position={[-2.15, 0, -1.8]}>
    <B c="#4a2c1c" p={[0, 1.05, 0]} s={[0.95, 2.1, 0.12]} />
    <B c="#5f3a24" p={[0, 1.05, 0.07]} s={[0.78, 1.92, 0.04]} />
    <Glow c="#f2c230" p={[0.3, 1.05, 0.12]} s={0.045} />
    <Sign text="No. 7" p={[0, 2.32, 0.08]} w={0.7} h={0.34} bg="#f2c230" fg="#3a2c1c" />
  </group>
  <Sign text={sign} p={[-0.4, 3.62, -1.8]} w={2.5} h={0.52} bg={signBg} fg="#ffe9a0" />
  <LampPost p={[-3.05, 0, -0.7]} />
  <LampPost p={[3.05, 0, -0.7]} />
  <Crates p={[2.35, 0, -1.25]} />
  <Sack p={[-1.15, 0.36, -0.75]} r={0.15} />
  <StreetFloor />
</group>);
const RoofSet: React.FC<{f: number; t: number}> = ({f, t}) => { const tx = -1.7 + 3.2 * t; return (<group>
  <Tex id="sky-night" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyNight} basic />
  <MoonStars />
  <Buildings z={-2.9} />
  <B c="#5a3a4e" p={[0, -0.14, -0.85]} s={[7.6, 0.28, 2.2]} r={[0.1, 0, 0]} />
  {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#6e465e' : '#4e3244'} p={[-3.4 + i * 0.85, 0.01, -0.85]} s={[0.8, 0.05, 2.1]} r={[0.1, 0, 0]} />)}
  <B c="#3a2c44" p={[0, -0.45, -0.2]} s={[7.6, 0.75, 0.4]} />
  {[-2.6, 2.45].map((x, i) => <group key={i} position={[x, 0, -1.35]}>
    <B c="#7a4a3e" p={[0, 0.42, 0]} s={[0.52, 0.85, 0.52]} />
    <B c="#5f3a30" p={[0, 0.9, 0]} s={[0.64, 0.12, 0.64]} />
    {Array.from({length: 3}, (_, k) => { const u = ((f * 0.008 + k * 0.33 + i * 0.2) % 1);
      return <Glow key={k} c="#cfd6ee" p={[Math.sin(f * 0.05 + k * 2) * 0.09, 1.05 + u * 0.55, 0]} s={0.07 + u * 0.1} />; })}
  </group>)}
  <group position={[1.55, 0, -1.5]}>
    <C c="#2c3350" p={[0, 0.55, 0]} s={[0.035, 1.1, 0.035]} />
    {[-0.3, 0, 0.3].map((y, i) => <B key={i} c="#2c3350" p={[0, 0.95 + y, 0]} s={[0.85 - Math.abs(y), 0.04, 0.04]} />)}
  </group>
  <group position={[-1.55, 0, -1.45]}>
    <C c="#6e5636" p={[0, 0.5, 0]} s={[0.42, 0.75, 0.42]} />
    <Cone c="#4e3a24" p={[0, 1.02, 0]} s={[0.52, 0.34, 0.52]} />
  </group>
  {/* clothesline */}
  <B c="#cfd6ee" p={[0, 2.05, -1.75]} s={[5.6, 0.025, 0.025]} />
  {[-2.1, -1.2, 1.9, 2.7].map((x, i) => <B key={i} c={['#e8e2d4', '#c8432a', '#3f9a8c', '#f2c230'][i]} p={[x, 1.73 + Math.sin(f * 0.07 + i * 1.8) * 0.03, -1.75]} s={[0.62, 0.62, 0.03]} r={[0, 0, Math.sin(f * 0.07 + i) * 0.06]} />)}
  <Sack p={[tx - 0.42, 0.72, -1.05]} r={-0.35} />
  <Sign text="KOTA LAMA" p={[-2.9, 1.35, -2.55]} w={1.7} h={0.42} bg="#b3261e" fg="#ffe9a0" />
</group>); };
const GangSet: React.FC<{f: number; debt?: boolean}> = ({f, debt = false}) => (<group>
  <Tex id="sky-night" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyNight} basic />
  <MoonStars />
  <Tex id="brick-gang" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={brick('#37406a', '#20294a')} />
  <B c="#1a213e" p={[-3.55, 2.1, -0.7]} s={[0.7, 4.2, 2.6]} />
  <B c="#1e2748" p={[3.55, 2.1, -0.7]} s={[0.7, 4.2, 2.6]} />
  {debt
    ? <Tex id="tagihan" p={[0.85, 1.95, -1.86]} s={[1.9, 1.85]} draw={tagihanTex} basic />
    : <Tex id="poster-dpo" p={[-0.65, 2.05, -1.86]} s={[1.2, 1.65]} draw={posterTex} basic />}
  <Sign text="GANG|MELATI" p={[-1.95, 2.85, -1.82]} w={1.05} h={0.95} bg="#2f6f73" fg="#fff4d6" />
  <WindowUnit p={[-2.3, 1.35, -1.86]} w={0.8} h={1.05} warm curtain="#f2c230" />
  <LampPost p={[-1.55, 0, -0.65]} />
  <Crates p={[2.5, 0, -1.2]} />
  <Sack p={debt ? [-1.25, 0.36, -0.7] : [0.35, 0.36, -1.15]} r={0.2} />
  {/* cat on crates */}
  <group position={[2.62, 1.28, -1.15]}>
    <S c="#16141a" p={[0, 0, 0]} s={[0.2, 0.15, 0.15]} />
    <S c="#16141a" p={[0.17, 0.13, 0]} s={[0.12, 0.11, 0.11]} />
    <Cone c="#16141a" p={[0.12, 0.26, 0.05]} s={[0.05, 0.1, 0.05]} />
    <Cone c="#16141a" p={[0.22, 0.26, -0.05]} s={[0.05, 0.1, 0.05]} />
    <Glow c="#f2c230" p={[0.27, 0.14, 0.05]} s={0.022} /><Glow c="#f2c230" p={[0.27, 0.14, -0.05]} s={0.022} />
    <C c="#16141a" p={[-0.24, 0.12, 0]} s={[0.03, 0.36, 0.03]} r={[0, 0, 0.7 + Math.sin(f * 0.09) * 0.15]} />
  </group>
  <mesh position={[-0.4, 0.03, 0.35]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.45, 24]} /><meshBasicMaterial color="#4a6aa8" transparent opacity={0.4} toneMapped={false} /></mesh>
  <StreetFloor />
</group>);
const ShopSet: React.FC<{f: number; dawn?: boolean}> = ({f, dawn = false}) => (<group>
  <Tex id={dawn ? 'sky-dawn' : 'sky-night'} p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={dawn ? skyDawn : skyNight} basic />
  {!dawn && <MoonStars />}
  {dawn && <><Glow c="#ffd98a" p={[2.6, 3.6, -3.3]} s={0.42} /><Glow c="#fff3c8" p={[2.6, 3.6, -3.25]} s={0.3} /></>}
  <Tex id="brick-shop" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={brick(dawn ? '#7a5a6e' : '#2e4a5e', dawn ? '#5e4454' : '#1e3444')} />
  <B c="#17303e" p={[0, 4.22, -1.9]} s={[8.6, 0.26, 0.5]} />
  <Sign text="TOKO EMAS BERKAH" p={[0, 3.42, -1.78]} w={2.65} h={0.58} bg="#7a2f3a" fg="#ffe9a0" />
  <Sign text="KALUNG • CINCIN • GELANG" p={[0, 2.95, -1.8]} w={2.35} h={0.36} bg="#f2c230" fg="#5a3616" />
  {/* display window */}
  <group position={[-1.55, 1.45, -1.82]}>
    <B c="#3a2c1c" p={[0, 0, -0.05]} s={[2.15, 1.85, 0.12]} />
    <mesh position={[0, 0, 0.03]}><planeGeometry args={[1.95, 1.65]} /><meshBasicMaterial color={dawn ? '#ffe2a8' : '#ffca7a'} toneMapped={false} /></mesh>
    <B c="#5a4028" p={[0, -0.35, 0.1]} s={[1.85, 0.08, 0.22]} />
    <B c="#5a4028" p={[0, 0.28, 0.1]} s={[1.85, 0.08, 0.22]} />
    <Necklace p={[-0.58, 0.48, 0.16]} f={f} s={0.85} />
    <Necklace p={[0.05, -0.12, 0.16]} f={f + 9} s={0.8} />
    <Ring p={[0.62, 0.42, 0.16]} f={f} s={1.15} />
    <Ring p={[-0.62, -0.18, 0.16]} f={f + 5} />
    <S c="#e8bc4a" p={[0.62, -0.2, 0.14]} s={[0.16, 0.1, 0.1]} />
    <Glass p={[0, 0, 0.2]} s={[1.95, 1.65, 0.03]} o={0.13} />
    <Sign text={dawn ? 'BUKA' : 'TUTUP'} p={[0.68, -0.68, 0.22]} w={0.62} h={0.32} bg={dawn ? '#2f7a4a' : '#b3261e'} fg="#fff4d6" r={[0, 0, -0.06]} />
  </group>
  {/* awning */}
  {Array.from({length: 7}, (_, i) => <B key={i} c={i % 2 ? '#f4ead6' : '#c8432a'} p={[-2.45 + i * 0.42, 2.52, -1.45]} s={[0.42, 0.05, 0.85]} r={[0.42, 0, 0]} />)}
  {/* door */}
  <group position={[1.75, 0, -1.84]}>
    <B c="#3a2c1c" p={[0, 1.15, 0]} s={[1.05, 2.3, 0.12]} />
    <Glass p={[0, 1.55, 0.08]} s={[0.72, 1.15, 0.04]} o={0.35} c={dawn ? '#ffe2a8' : '#ffca7a'} />
    <Glow c="#f2c230" p={[-0.36, 1.05, 0.1]} s={0.045} />
    <Sign text="EMAS|ASLI" p={[-0.28, 2.62, 0.06]} w={0.72} h={0.62} bg="#232946" fg="#ffe9a0" />
  </group>
  {!dawn && <group>
    {/* trap: rope + bell across the doorstep */}
    <B c="#e8d9b0" p={[0.55, 0.32, -1.15]} s={[2.5, 0.03, 0.03]} r={[0, 0.25, 0.04]} />
    <group position={[1.55, 0.52 + Math.sin(f * 0.3) * 0.02, -1.3]} rotation={[0, 0, Math.sin(f * 0.3) * 0.25]}>
      <Cone c="#f2c230" p={[0, 0, 0]} s={[0.13, 0.18, 0.13]} />
      <Glow c="#ffe9a0" p={[0, -0.11, 0.04]} s={0.04} />
    </group>
    <Sign text="JEBAKAN|POLISI" p={[-2.95, 0.72, -1.25]} w={0.85} h={0.72} bg="#26324e" fg="#fff4d6" r={[0, 0.25, 0]} />
    {/* flashlight beam from cop */}
    <mesh position={[0.35, 0.66, -0.65]} rotation={[0, 0, 1.42]}><coneGeometry args={[0.55, 2.3, 24, 1, true]} /><meshBasicMaterial color="#fff3c8" transparent opacity={0.13} depthWrite={false} toneMapped={false} side={THREE.DoubleSide} /></mesh>
    <C c="#16141a" p={[-0.3, 0.78, -0.12]} s={[0.055, 0.2, 0.055]} r={[0, 0, 1.25]} />
    <Glow c="#fffbe8" p={[-0.2, 0.76, -0.1]} s={0.07} />
    <Crates p={[2.55, 0, -1.2]} />
  </group>}
  {dawn && <><Necklace p={[0.55, 1.0, -1.2]} f={f} /><Sign text="KEMBALI!" p={[0.55, 1.55, -1.35]} w={1.05} h={0.42} bg="#2f7a4a" fg="#fff4d6" r={[0, 0, -0.05]} /></>}
  <LampPost p={[-3.2, 0, -0.7]} lit={!dawn} />
  <StreetFloor dawn={dawn} />
</group>);
const NoteInsert: React.FC<{f: number; daftar?: boolean}> = ({f, daftar = false}) => (<group>
  <Tex id="brick-note" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={brick('#3a4470', '#232c4e')} />
  <B c="#5a4028" p={[0, 0.32, -0.75]} s={[3.4, 0.14, 0.8]} />
  <Tex id={daftar ? 'daftar-paper' : 'note-paper'} p={[0, 1.08, -0.72]} s={daftar ? [1.25, 1.45] : [1.2, 1.4]} r={[0, 0, daftar ? 0.03 : -0.03]} draw={daftar ? daftarTex : noteTex} basic />
  {daftar
    ? <><C c="#b3261e" p={[0.72, 0.62, -0.55]} s={[0.035, 0.85, 0.035]} r={[0, 0, 0.8]} /><Ring p={[-0.85, 0.55, -0.6]} f={f} s={1.2} /></>
    : <Necklace p={[-0.42, 0.66, -0.55]} f={f} s={0.95} />}
  <LampPost p={[-2.5, 0, -0.8]} />
  <WindowUnit p={[2.35, 2.35, -1.88]} w={0.85} h={1.1} warm curtain="#2f6f73" />
  <Sign text={daftar ? 'SATU PER SATU' : 'CATATAN MAAF'} p={[-1.95, 2.9, -1.8]} w={1.9} h={0.48} bg="#232946" fg="#ffe9a0" />
  <StreetFloor />
</group>);
const CitySet: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="sky-night" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyNight} basic />
  <MoonStars />
  <Buildings z={-2.75} />
  <B c="#4e3244" p={[0, 1.78, -2.1]} s={[8.2, 0.22, 1.1]} />
  <Tex id="poster-dpo" p={[0, 1.05, -2.15]} s={[1.15, 1.48]} draw={posterTex} basic />
  <Sign text="TOKO EMAS" p={[-2.75, 2.15, -2.3]} w={1.7} h={0.48} bg="#7a2f3a" fg="#ffe9a0" />
  <Sign text="WARUNG KOPI" p={[2.75, 2.15, -2.3]} w={1.85} h={0.48} bg="#2f6f73" fg="#fff4d6" />
  <Sign text="PASAR LAMA" p={[0, 3.15, -2.35]} w={2.1} h={0.52} bg="#b3261e" fg="#ffe9a0" />
  {[-2.75, 2.75].map((x, i) => <WindowUnit key={i} p={[x, 1.05, -2.28]} w={1.05} h={1.3} warm curtain={i ? '#f2c230' : '#c8432a'} />)}
  <LampPost p={[-3.25, 0, -0.75]} />
  <LampPost p={[3.25, 0, -0.75]} />
  <Crates p={[-2.6, 0, -1.35]} />
  <Sack p={[2.55, 0.36, -1.3]} r={-0.15} />
  {/* speech bubbles as signs */}
  <Sign text="SIAPA DIA?" p={[-1.35, 2.15, -1.5]} w={1.05} h={0.42} bg="#fdf6e0" fg="#3a2c1c" r={[0, 0, -0.06]} />
  <Sign text="SOPAN SEKALI!" p={[1.4, 2.3, -1.5]} w={1.35} h={0.42} bg="#fdf6e0" fg="#3a2c1c" r={[0, 0, 0.05]} />
  <StreetFloor />
</group>);
const GrandmaWindow: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="sky-night" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyNight} basic />
  <MoonStars />
  <Tex id="brick-warm" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={brick('#7a4a5e', '#5e3648')} />
  <B c="#4a2c3a" p={[0, 4.22, -1.9]} s={[8.6, 0.26, 0.5]} />
  <WindowUnit p={[0.9, 1.95, -1.8]} w={1.45} h={1.75} warm curtain="#e85a7a" />
  <Ring p={[0.35, 1.18, -1.5]} f={f} s={1.1} />
  <Sign text="RUMAH NENEK" p={[-0.5, 3.55, -1.8]} w={2.3} h={0.52} bg="#7a2f3a" fg="#ffe9a0" />
  <Ladder p={[-0.25, 0, -0.9]} h={2.3} />
  <Sack p={[-1.35, 0.36, -0.8]} r={0.18} />
  <group position={[-2.5, 0, -1.8]}>
    <B c="#4a2c1c" p={[0, 1.05, 0]} s={[0.95, 2.1, 0.12]} />
    <Glow c="#f2c230" p={[0.3, 1.05, 0.1]} s={0.045} />
    <Sign text="No. 7" p={[0, 2.32, 0.08]} w={0.7} h={0.34} bg="#f2c230" fg="#3a2c1c" />
  </group>
  <WindowUnit p={[2.85, 2.9, -1.88]} w={0.75} h={0.95} warm={false} curtain="#2f6f73" />
  <LampPost p={[3.05, 0, -0.7]} />
  <Crates p={[2.45, 0, -1.25]} />
  <StreetFloor />
</group>);
const KitchenSet: React.FC<{f: number; last?: boolean}> = ({f, last = false}) => (<group>
  <Tex id="wallpaper" p={[0, 2.05, -1.95]} s={[8.4, 4.1]} draw={wallpaper} />
  <Tex id="kitchen-floor" p={[0, 0.01, 0.6]} s={[9, 5.4]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#b85a32', '#e8c898', '#8a4a22', 9)} />
  <WindowUnit p={[-2.55, 2.35, -1.86]} w={1.05} h={1.3} warm={false} curtain="#e85a7a" />
  <Sign text="DAPUR NENEK" p={[0.2, 3.6, -1.82]} w={2.3} h={0.52} bg="#7a2f3a" fg="#ffe9a0" />
  {/* shelf with jars/plates */}
  <group position={[2.35, 2.15, -1.78]}>
    <B c="#7a4a22" p={[0, 0, 0]} s={[1.7, 0.07, 0.34]} />
    <B c="#7a4a22" p={[0, 0.62, 0]} s={[1.7, 0.07, 0.34]} />
    {[-0.6, -0.25, 0.12, 0.5].map((x, i) => <group key={i} position={[x, 0.2, 0.05]}>
      <C c={['#c8432a', '#f2c230', '#3f9a8c', '#e85a7a'][i]} p={[0, 0, 0]} s={[0.13, 0.34, 0.13]} />
      <C c="#5a3616" p={[0, 0.2, 0]} s={[0.14, 0.06, 0.14]} />
    </group>)}
    {[-0.55, -0.1, 0.38].map((x, i) => <C key={i} c="#fdf6e0" p={[x, 0.85, 0.02]} s={[0.19, 0.035, 0.19]} r={[Math.PI / 2.4, 0, 0]} />)}
  </group>
  {/* clock + picture */}
  <group position={[-0.95, 3.05, -1.84]}>
    <C c="#fdf6e0" p={[0, 0, 0]} s={[0.34, 0.06, 0.34]} r={[Math.PI / 2, 0, 0]} />
    <Tor c="#7a4a22" p={[0, 0, 0.04]} s={0.34} />
    <B c="#241726" p={[0.05, 0.08, 0.06]} s={[0.035, 0.24, 0.02]} r={[0, 0, -0.5]} />
    <B c="#241726" p={[-0.07, 0.02, 0.06]} s={[0.035, 0.18, 0.02]} r={[0, 0, 1.1]} />
  </group>
  <group position={[1.15, 3.0, -1.86]}>
    <B c="#7a4a22" p={[0, 0, 0]} s={[0.85, 0.65, 0.06]} />
    <mesh position={[0, 0, 0.04]}><planeGeometry args={[0.72, 0.52]} /><meshBasicMaterial color="#bfe3d8" toneMapped={false} /></mesh>
    <Glow c="#f2c230" p={[0.18, 0.12, 0.06]} s={0.09} />
    <Cone c="#2f7a4a" p={[-0.15, -0.08, 0.06]} s={[0.22, 0.34, 0.05]} />
  </group>
  {/* stove + kettle */}
  <group position={[-2.6, 0, -1.35]}>
    <B c="#3a3a44" p={[0, 0.42, 0]} s={[0.95, 0.84, 0.7]} />
    <B c="#16141a" p={[0, 0.55, 0.37]} s={[0.65, 0.42, 0.04]} />
    <Glow c="#ff8a3a" p={[0, 0.55, 0.4]} s={0.13} />
    <C c="#6e7280" p={[0.18, 0.98, 0]} s={[0.2, 0.26, 0.2]} />
    {Array.from({length: 3}, (_, i) => { const u = ((f * 0.01 + i * 0.33) % 1);
      return <Glow key={i} c="#ffffff" p={[0.18 + Math.sin(f * 0.08 + i * 2) * 0.04, 1.2 + u * 0.4, 0.05]} s={0.03 + u * 0.045} />; })}
  </group>
  {/* hanging lamp */}
  <C c="#3a2c1c" p={[0, 3.75, -0.6]} s={[0.03, 0.7, 0.03]} />
  <Cone c="#c8432a" p={[0, 3.32, -0.6]} s={[0.42, 0.3, 0.42]} />
  <Glow c="#ffd98a" p={[0, 3.18, -0.6]} s={0.15} />
  <Chair p={[-0.78, 0, -1.0]} r={0.25} />
  <Chair p={[0.72, 0, -1.0]} r={-0.25} />
  <TeaTable f={f} />
  {last && <><Ring p={[0.05, 0.78, -0.15]} f={f} s={1.35} />
    <Tex id="daftar-paper" p={[1.85, 1.55, -1.7]} s={[0.85, 1.0]} r={[0, -0.15, 0.04]} draw={daftarTex} basic />
    <Sign text="HABIS ✓" p={[1.85, 2.35, -1.68]} w={1.0} h={0.42} bg="#2f7a4a" fg="#fff4d6" r={[0, 0, -0.05]} /></>}
  <B c="#a83a4a" p={[0, 0.025, -0.35]} s={[3.1, 0.04, 1.7]} />
  <group position={[3.05, 0, -1.3]}>
    <C c="#b85a32" p={[0, 0.24, 0]} s={[0.26, 0.48, 0.26]} />
    <S c="#2f7a4a" p={[0, 0.78, 0]} s={[0.42, 0.5, 0.42]} />
    <Glow c="#e85a7a" p={[0.25, 0.95, 0.2]} s={0.06} /><Glow c="#f2c230" p={[-0.22, 0.85, 0.2]} s={0.055} />
  </group>
</group>);
const LampWriteSet: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="sky-night" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyNight} basic />
  <MoonStars />
  <Buildings z={-2.8} />
  <LampPost p={[-1.35, 0, -0.85]} />
  <Glow c="#ffd98a" p={[-1.35, 2.52, -0.6]} s={0.3} />
  <group position={[0.45, 0, -0.65]}>
    <B c="#7a4a22" p={[0, 0.62, 0]} s={[1.25, 0.08, 0.62]} />
    {[[-0.52, -0.22], [0.52, -0.22], [-0.52, 0.22], [0.52, 0.22]].map(([x, z], i) => <B key={i} c="#5a3616" p={[x, 0.3, z]} s={[0.07, 0.6, 0.07]} />)}
    <Tex id="daftar-paper" p={[-0.1, 0.68, 0.05]} s={[0.72, 0.85]} r={[-Math.PI / 2.35, 0, 0.08]} draw={daftarTex} basic />
    <C c="#b3261e" p={[0.42, 0.72, 0.12]} s={[0.03, 0.55, 0.03]} r={[Math.PI / 2, 0, 0.7]} />
    <Necklace p={[0.48, 0.78, -0.12]} f={f} s={0.7} />
  </group>
  <Sign text="JANJI: KEMBALIKAN SEMUA" p={[0.35, 2.85, -1.9]} w={2.9} h={0.52} bg="#232946" fg="#ffe9a0" />
  <Sack p={[-0.85, 0.36, -0.55]} r={0.15} />
  <Crates p={[2.45, 0, -1.25]} />
  <StreetFloor />
</group>);
const CutawaySet: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="sky-night" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyNight} basic />
  <MoonStars />
  {/* house shell: 3 floors */}
  <B c="#3a4470" p={[0, 1.65, -1.95]} s={[5.6, 3.3, 0.25]} />
  {[0.02, 1.12, 2.22, 3.32].map((y, i) => <B key={i} c="#5a4028" p={[0, y, -1.55]} s={[5.7, 0.14, 0.95]} />)}
  {[-2.82, 2.82].map((x, i) => <B key={i} c="#2c3558" p={[x, 1.67, -1.55]} s={[0.18, 3.44, 0.95]} />)}
  <B c="#8a3a4a" p={[-1.45, 3.72, -1.55]} s={[3.3, 0.16, 1.15]} r={[0, 0, 0.42]} />
  <B c="#8a3a4a" p={[1.45, 3.72, -1.55]} s={[3.3, 0.16, 1.15]} r={[0, 0, -0.42]} />
  {/* rooms */}
  <mesh position={[-1.55, 0.57, -1.8]}><planeGeometry args={[2.45, 0.98]} /><meshBasicMaterial color="#ffca7a" toneMapped={false} /></mesh>
  <mesh position={[1.55, 0.57, -1.8]}><planeGeometry args={[2.45, 0.98]} /><meshBasicMaterial color="#9fc4e8" toneMapped={false} /></mesh>
  <mesh position={[-1.55, 1.67, -1.8]}><planeGeometry args={[2.45, 0.98]} /><meshBasicMaterial color="#b8d8c8" toneMapped={false} /></mesh>
  <mesh position={[1.55, 1.67, -1.8]}><planeGeometry args={[2.45, 0.98]} /><meshBasicMaterial color="#f2c98a" toneMapped={false} /></mesh>
  <mesh position={[-1.55, 2.77, -1.8]}><planeGeometry args={[2.45, 0.98]} /><meshBasicMaterial color="#2c4076" toneMapped={false} /></mesh>
  <mesh position={[1.55, 2.77, -1.8]}><planeGeometry args={[2.45, 0.98]} /><meshBasicMaterial color="#ffdfa8" toneMapped={false} /></mesh>
  <B c="#5a4028" p={[0, 1.67, -1.62]} s={[0.14, 3.3, 0.7]} />
  {/* mini furniture */}
  <group position={[-1.9, 0.12, -1.55]}><B c="#7a4a22" p={[0, 0.3, 0]} s={[0.85, 0.08, 0.45]} /><S c="#2f7a7e" p={[0, 0.48, 0]} s={[0.14, 0.11, 0.12]} /></group>
  <group position={[1.8, 0.12, -1.55]}><B c="#5a6e8a" p={[0, 0.32, 0]} s={[0.95, 0.55, 0.4]} /><Necklace p={[0, 0.72, 0.12]} f={f} s={0.62} /></group>
  <group position={[-1.8, 1.22, -1.55]}><B c="#e85a7a" p={[0, 0.22, 0]} s={[1.15, 0.3, 0.5]} /><B c="#fdf6e0" p={[-0.38, 0.42, 0]} s={[0.4, 0.16, 0.42]} /></group>
  <group position={[1.85, 1.22, -1.55]}><B c="#7a4a22" p={[0, 0.35, 0]} s={[0.8, 0.07, 0.42]} /><Ring p={[0, 0.62, 0.1]} f={f} s={0.9} /></group>
  <group position={[-1.8, 2.32, -1.55]}><B c="#4a5a8a" p={[0, 0.22, 0]} s={[1.15, 0.3, 0.5]} /><Glow c="#ffd98a" p={[0.55, 0.55, 0.1]} s={0.09} /></group>
  {[-2.2, -0.85, 0.85, 2.2].map((x, i) => <group key={i} position={[x, [0.62, 1.72, 2.82, 1.72][i], -1.78]}>
    <B c="#3a2c1c" p={[0, 0, 0]} s={[0.52, 0.62, 0.05]} />
    <mesh position={[0, 0, 0.04]}><planeGeometry args={[0.42, 0.52]} /><meshBasicMaterial color={i % 2 ? '#ffca7a' : '#9fc4e8'} toneMapped={false} /></mesh>
    <B c="#3a2c1c" p={[0, 0, 0.06]} s={[0.04, 0.52, 0.03]} />
  </group>)}
  <Ladder p={[0.05, 0, -0.85]} h={3.1} lean={-0.1} />
  <Sack p={[-0.85, 0.26, -1.05]} r={0.15} s={0.72} />
  <LampPost p={[-3.35, 0, -0.75]} />
  <LampPost p={[3.35, 0, -0.75]} />
  <StreetFloor />
</group>);
const DawnStreet: React.FC<{f: number}> = ({f}) => (<group>
  <Tex id="sky-dawn" p={[0, 3.4, -3.45]} s={[11, 4.6]} draw={skyDawn} basic />
  <Glow c="#ffd98a" p={[2.55, 3.65, -3.3]} s={0.45} />
  <Glow c="#fff3c8" p={[2.55, 3.65, -3.25]} s={0.32} />
  <Buildings z={-2.8} dawn />
  <Sign text="TOKO EMAS BERKAH" p={[-2.2, 2.5, -2.35]} w={2.3} h={0.52} bg="#7a2f3a" fg="#ffe9a0" />
  <Sign text="SELAMAT PAGI" p={[0.6, 3.25, -2.4]} w={2.0} h={0.5} bg="#2f7a4a" fg="#fff4d6" />
  <WindowUnit p={[1.55, 1.75, -2.15]} w={1.05} h={1.3} warm curtain="#e85a7a" />
  {[-3.1, 3.15].map((x, i) => <group key={i} position={[x, 0, -1.15]}>
    <C c="#6a4a2a" p={[0, 0.65, 0]} s={[0.11, 1.3, 0.11]} />
    <S c="#3f9a5a" p={[0, 1.65, 0]} s={[0.62, 0.72, 0.62]} />
    <S c="#2f7a4a" p={[0.35, 1.35, 0.15]} s={[0.42, 0.45, 0.42]} />
    <Glow c="#e85a7a" p={[0.3, 1.85, 0.45]} s={0.06} /><Glow c="#f2c230" p={[-0.28, 1.6, 0.45]} s={0.055} />
  </group>)}
  {[-1.6, -0.7, 1.1].map((x, i) => <group key={i} position={[x + Math.sin(f * 0.03 + i * 2) * 0.15, 3.35 + i * 0.22, -2.6]}>
    <B c="#3a3a4a" p={[-0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, 0.45 + Math.sin(f * 0.35 + i) * 0.2]} />
    <B c="#3a3a4a" p={[0.11, 0, 0]} s={[0.24, 0.035, 0.035]} r={[0, 0, -0.45 - Math.sin(f * 0.35 + i) * 0.2]} />
  </group>)}
  <LampPost p={[-2.9, 0, -0.75]} lit={false} />
  <Crates p={[2.6, 0, -1.3]} />
  <StreetFloor dawn />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'jendela': return <FacadeNight f={f} sign="MALAM DI KOTA LAMA" />;
    case 'atap': return <RoofSet f={f} t={t} />;
    case 'gang': return <GangSet f={f} />;
    case 'jebakan': return <ShopSet f={f} />;
    case 'pagi': return <ShopSet f={f} dawn />;
    case 'kalung': return <FacadeNight f={f} sign="TOKO EMAS BERKAH" signBg="#7a2f3a" />;
    case 'catatan': return <NoteInsert f={f} />;
    case 'kota': return <CitySet f={f} />;
    case 'pergok': return <GrandmaWindow f={f} />;
    case 'teh': return <KitchenSet f={f} />;
    case 'utang': return <GangSet f={f} debt />;
    case 'janji': return <LampWriteSet f={f} />;
    case 'catat': return <NoteInsert f={f} daftar />;
    case 'kembali': return <CutawaySet f={f} />;
    case 'terakhir': return <KitchenSet f={f} last />;
    case 'penutup': return <DawnStreet f={f} />;
    default: return <FacadeNight f={f} sign="KOTA LAMA" />;
  }
};
export const SetAfter: React.FC<P> = () => null;
