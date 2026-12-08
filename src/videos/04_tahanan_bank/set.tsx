// Set: one shared room (back wall z=-3.5) redressed per shot — cell, earth cutaway, vault, scanner, gate.
// Visual vocabulary follows the Rick's Clips V04 reference frames: dense sets, saturated colour family
// per shot (red-brown cell floor / deep-blue night / gold vault / strata earth), legible in-scene lettering.
// Built from kit primitives + canvas textures only. Furniture is visual-only (see solids.ts).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '04_tahanan_bank/vo_track.mp3', bed: null};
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
const Rock: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={rockG} material={mat(c)} position={p} scale={[s, s * 0.75, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const Glass: React.FC<{p: V; s: V; r?: V; o?: number; c?: string}> = ({p, s, r, o = 0.16, c = '#bfe4ff'}) => <mesh position={p} scale={s} rotation={r}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color={c} transparent opacity={o} depthWrite={false} /></mesh>;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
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
const brick = (base: string, mortar: string, wains: string) => (g: G, w: number, h: number) => {
  g.fillStyle = mortar; g.fillRect(0, 0, w, h);
  const bh = h / 14, bw = w / 9;
  for (let row = 0; row < 14; row++) for (let i = -1; i < 10; i++) {
    const x = i * bw + (row % 2) * bw / 2, y = row * bh, v = R(row * 31 + i * 7);
    g.fillStyle = base; g.globalAlpha = 0.82 + v * 0.18; g.fillRect(x + 3, y + 3, bw - 6, bh - 6); g.globalAlpha = 1;
    if (v > 0.86) { g.fillStyle = 'rgba(40,36,30,.18)'; g.fillRect(x + bw * 0.2, y + bh * 0.3, bw * 0.4, bh * 0.35); }
  }
  g.fillStyle = wains; g.fillRect(0, h * 0.8, w, h * 0.2);
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, h * 0.8, w, 4);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(30,28,24,${0.05 + R(i) * 0.1})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h, 20 + R(i + 9) * 70, 8 + R(i + 3) * 26, 0, 0, 7); g.fill(); }
};
const tiles = (c1: string, c2: string, line: string, n = 10) => (g: G, w: number, h: number) => {
  const tw = w / n, th = h / Math.round(n * h / w);
  for (let y = 0; y * th < h; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? c1 : c2; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.13})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = line; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y * th <= h; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
  for (let i = 0; i < 240; i++) { g.fillStyle = `rgba(20,14,10,${0.1 + R(i) * 0.25})`; g.fillRect(R(i + 5) * w, R(i + 60) * h, 2 + R(i + 2) * 5, 2 + R(i + 8) * 4); }
};
const strata = (g: G, w: number, h: number) => {
  const bands: [number, string][] = [[0, '#8a8a86'], [0.07, '#c98d4e'], [0.3, '#e0aa62'], [0.48, '#e8d9ae'], [0.62, '#d98a4a'], [0.8, '#b8a894'], [1, '#8f8578']];
  for (let i = 0; i < bands.length - 1; i++) { g.fillStyle = bands[i][1]; g.beginPath(); g.moveTo(0, bands[i][0] * h);
    for (let x = 0; x <= w; x += 64) g.lineTo(x, bands[i][0] * h + Math.sin(x / 130 + i * 2) * h * 0.018);
    g.lineTo(w, bands[i + 1][0] * h + 30); g.lineTo(0, bands[i + 1][0] * h + 30); g.closePath(); g.fill(); }
  for (let i = 0; i < 420; i++) { const y = R(i + 11) * h; g.fillStyle = y < h * 0.07 ? '#666' : `rgba(90,58,30,${0.25 + R(i) * 0.5})`;
    g.beginPath(); g.ellipse(R(i + 31) * w, y, 2 + R(i + 4) * 9, 1.5 + R(i + 6) * 5, R(i) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(70,45,25,.5)'; g.lineWidth = 2; const x = R(i + 90) * w;
    g.beginPath(); g.moveTo(x, h * 0.08); g.quadraticCurveTo(x + 24 - R(i) * 48, h * 0.2, x + 40 - R(i + 2) * 80, h * (0.24 + R(i + 5) * 0.16)); g.stroke(); }
};
const steel = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#39506e'); gr.addColorStop(0.6, '#2c405c'); gr.addColorStop(1, '#22334a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(190,210,235,.28)'; g.lineWidth = 3;
  for (let x = 0; x <= 6; x++) { g.beginPath(); g.moveTo(x * w / 6, 0); g.lineTo(x * w / 6, h); g.stroke(); }
  for (let y = 0; y <= 3; y++) { g.beginPath(); g.moveTo(0, y * h / 3); g.lineTo(w, y * h / 3); g.stroke(); }
  g.fillStyle = '#c8a84a'; for (let x = 0; x <= 6; x++) for (let y = 0; y <= 3; y++) { g.beginPath(); g.arc(x * w / 6 + 14, y * h / 3 + 14, 5, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(232,190,90,.16)'; g.fillRect(0, h * 0.86, w, h * 0.14);
};
const panels = (g: G, w: number, h: number) => {
  g.fillStyle = '#33506e'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < 8; x++) { g.fillStyle = x % 2 ? '#375774' : '#2f4a66'; g.fillRect(x * w / 8, 0, w / 8, h * 0.78); }
  g.fillStyle = '#7fb2c9'; g.fillRect(0, h * 0.78, w, h * 0.05);
  g.fillStyle = '#24405c'; g.fillRect(0, h * 0.83, w, h * 0.17);
  g.strokeStyle = 'rgba(220,238,255,.25)'; g.lineWidth = 3;
  for (let x = 0; x <= 8; x++) { g.beginPath(); g.moveTo(x * w / 8, 0); g.lineTo(x * w / 8, h); g.stroke(); }
};
const sky = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f83d8'); gr.addColorStop(0.55, '#8fc0ee'); gr.addColorStop(1, '#dcecf6');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.92)';
  for (let i = 0; i < 9; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.55, s = 34 + R(i + 7) * 70;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 12, s, s * 0.36, 0, 0, 7); g.fill(); } }
};
const deposit = (g: G, w: number, h: number) => {
  g.fillStyle = '#54626e'; g.fillRect(0, 0, w, h);
  const cols = 5, rows = 7, cw = w / cols, ch = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const gr = g.createLinearGradient(x * cw, y * ch, x * cw + cw, y * ch + ch);
    gr.addColorStop(0, '#9fb2be'); gr.addColorStop(0.5, '#74868f'); gr.addColorStop(1, '#5b6b76');
    g.fillStyle = gr; g.fillRect(x * cw + 4, y * ch + 4, cw - 8, ch - 8);
    g.fillStyle = '#2e3c46'; g.beginPath(); g.arc(x * cw + cw / 2, y * ch + ch / 2, 7, 0, 7); g.fill();
    g.fillStyle = '#e8d9a0'; g.fillRect(x * cw + cw * 0.3, y * ch + 8, cw * 0.4, 10);
  }
};
const poster = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7fc4e8'); gr.addColorStop(0.55, '#cfe8d8'); gr.addColorStop(1, '#f2d98a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f7c948'; g.beginPath(); g.arc(w * 0.72, h * 0.24, w * 0.13, 0, 7); g.fill();
  g.fillStyle = '#3f7a5a'; g.beginPath(); g.moveTo(0, h * 0.72); g.lineTo(w * 0.38, h * 0.4); g.lineTo(w * 0.62, h * 0.72); g.closePath(); g.fill();
  g.fillStyle = '#2f6248'; g.beginPath(); g.moveTo(w * 0.4, h * 0.78); g.lineTo(w * 0.74, h * 0.48); g.lineTo(w, h * 0.78); g.lineTo(w, h); g.lineTo(0, h); g.lineTo(0, h * 0.78); g.closePath(); g.fill();
  g.fillStyle = '#fff'; g.font = `bold ${w * 0.11}px Georgia,serif`; g.textAlign = 'center'; g.fillText('BEBAS', w / 2, h * 0.93);
  g.strokeStyle = '#3a2c1c'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
};
const calendar = (g: G, w: number, h: number) => {
  g.fillStyle = '#f4efe0'; g.fillRect(0, 0, w, h); g.fillStyle = '#b3261e'; g.fillRect(0, 0, w, h * 0.2);
  g.fillStyle = '#fff'; g.font = `bold ${h * 0.13}px Georgia,serif`; g.textAlign = 'center'; g.fillText('2026', w / 2, h * 0.15);
  g.strokeStyle = '#9a9484'; g.lineWidth = 2;
  for (let x = 0; x <= 7; x++) { g.beginPath(); g.moveTo(x * w / 7, h * 0.2); g.lineTo(x * w / 7, h); g.stroke(); }
  for (let y = 0; y <= 5; y++) { g.beginPath(); g.moveTo(0, h * 0.2 + y * h * 0.16); g.lineTo(w, h * 0.2 + y * h * 0.16); g.stroke(); }
  g.strokeStyle = '#b3261e'; g.lineWidth = 5;
  for (let i = 0; i < 17; i++) { const x = (i % 7) * w / 7, y = h * 0.2 + Math.floor(i / 7) * h * 0.16;
    g.beginPath(); g.moveTo(x + 6, y + 6); g.lineTo(x + w / 7 - 6, y + h * 0.16 - 6); g.moveTo(x + w / 7 - 6, y + 6); g.lineTo(x + 6, y + h * 0.16 - 6); g.stroke(); }
};
const tally = (g: G, w: number, h: number) => {
  g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, w, h);
  g.strokeStyle = 'rgba(245,240,220,.9)'; g.lineWidth = 7; g.lineCap = 'round';
  for (let grp = 0; grp < 4; grp++) { const x0 = w * (0.08 + grp * 0.24), y0 = h * 0.18;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x0 + i * w * 0.045, y0); g.lineTo(x0 + i * w * 0.045 - 4, y0 + h * 0.55); g.stroke(); }
    g.beginPath(); g.moveTo(x0 - w * 0.02, y0 + h * 0.5); g.lineTo(x0 + w * 0.17, y0 + h * 0.08); g.stroke(); }
};
const monitorCctv = (g: G, w: number, h: number) => {
  g.fillStyle = '#10161e'; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2c3e50'); gr.addColorStop(1, '#141e2a');
  g.fillStyle = gr; g.fillRect(w * 0.04, h * 0.16, w * 0.92, h * 0.68);
  g.strokeStyle = 'rgba(160,200,230,.5)'; g.lineWidth = 3;
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(w * (0.12 + i * 0.15), h * 0.16); g.lineTo(w * (0.12 + i * 0.15), h * 0.84); g.stroke(); }
  g.fillStyle = '#e8662a'; g.beginPath(); g.ellipse(w * 0.62, h * 0.62, w * 0.09, h * 0.13, 0, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(w * 0.62, h * 0.42, w * 0.075, 0, 7); g.fill();
  g.fillStyle = '#5a4028'; g.beginPath(); g.ellipse(w * 0.4, h * 0.78, w * 0.14, h * 0.07, 0, 0, 7); g.fill();
  g.fillStyle = '#e8f4ff'; g.font = `bold ${h * 0.085}px monospace`; g.textAlign = 'left';
  g.fillText('CAM 24', w * 0.05, h * 0.11); g.fillText('CELL BLOCK C - CELL 24', w * 0.05, h * 0.93);
  g.fillStyle = '#ff4040'; g.beginPath(); g.arc(w * 0.88, h * 0.08, h * 0.035, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.fillText('REC', w * 0.915, h * 0.11);
};
const monitorMoney = (g: G, w: number, h: number) => {
  g.fillStyle = '#14202e'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#c22a2a'; g.fillRect(0, 0, w * 0.42, h * 0.16);
  g.fillStyle = '#fff'; g.font = `bold ${h * 0.11}px Arial`; g.textAlign = 'left'; g.fillText('CURRENCY', w * 0.03, h * 0.125);
  for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#2f8f5a' : '#37a866'; g.fillRect(w * 0.05, h * (0.24 + i * 0.17), w * 0.3, h * 0.13);
    g.fillStyle = '#eaf7ee'; g.font = `bold ${h * 0.1}px Arial`; g.fillText('$', w * 0.17, h * (0.335 + i * 0.17)); }
  g.strokeStyle = '#7fd4ff'; g.lineWidth = 4; g.beginPath();
  for (let i = 0; i <= 8; i++) { const x = w * (0.48 + i * 0.06), y = h * (0.75 - (0.25 + R(i + 4) * 0.45) * (i / 8 + 0.3)); i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
  for (let i = 0; i < 6; i++) { g.fillStyle = ['#f2c230', '#37a866', '#7fd4ff'][i % 3]; g.fillRect(w * (0.5 + i * 0.075), h * (0.88 - R(i + 8) * 0.2), w * 0.05, h * (0.06 + R(i + 8) * 0.2)); }
};
const sunburst = (g: G, w: number, h: number) => {
  g.fillStyle = '#8f9296'; g.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h * 0.12;
  for (let i = 0; i < 24; i++) { const a0 = Math.PI * (0.06 + i * 0.88 / 24), a1 = Math.PI * (0.06 + (i + 0.5) * 0.88 / 24);
    g.fillStyle = i % 2 ? '#c9a84a' : '#e8d9a0'; g.beginPath(); g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a0) * w, cy + Math.sin(a0) * h * 1.6); g.lineTo(cx + Math.cos(a1) * w, cy + Math.sin(a1) * h * 1.6); g.closePath(); g.fill(); }
  g.strokeStyle = 'rgba(60,50,30,.4)'; g.lineWidth = 3;
  for (let i = 1; i < 6; i++) { g.beginPath(); g.ellipse(cx, cy, i * w * 0.11, i * h * 0.17, 0, 0, Math.PI); g.stroke(); }
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(40,32,18,${R(i) * 0.2})`; g.fillRect(R(i + 3) * w, R(i + 50) * h, 3, 3); }
};
const road = (g: G, w: number, h: number) => {
  g.fillStyle = '#4a4d52'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,255,255,${R(i) * 0.09})`; g.fillRect(R(i + 2) * w, R(i + 70) * h, 3, 3); }
  g.fillStyle = '#f2e3a0'; for (let y = 0; y < 6; y++) g.fillRect(w * 0.47, y * h / 6 + h * 0.03, w * 0.06, h * 0.09);
  g.fillStyle = '#e8e8e8'; g.fillRect(w * 0.04, 0, w * 0.025, h); g.fillRect(w * 0.935, 0, w * 0.025, h);
};
const blinds = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#bcd8ee'); gr.addColorStop(1, '#e8f2f8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 12; y++) { g.fillStyle = 'rgba(90,110,130,.55)'; g.fillRect(0, y * h / 12, w, h * 0.028); }
  g.strokeStyle = '#5a4a3a'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
};

// ---------- shared props ----------
const MoneyStack: React.FC<{p: V; n?: number; r?: number}> = ({p, n = 3, r = 0}) => (<group position={p} rotation={[0, r, 0]}>
  {Array.from({length: n}, (_, i) => <group key={i}>
    <B c="#2f8f5a" p={[0, 0.05 + i * 0.1, 0]} s={[0.26, 0.09, 0.17]} />
    <B c="#f2ead6" p={[0, 0.05 + i * 0.1, 0]} s={[0.07, 0.095, 0.175]} />
  </group>)}
</group>);
const GoldBars: React.FC<{p: V}> = ({p}) => (<group position={p}>
  {[[-0.14, 0.05, 0, 0.2], [0.14, 0.05, 0.03, -0.15], [0, 0.05, -0.16, 0.05], [-0.07, 0.15, -0.05, 0.4], [0.1, 0.15, -0.02, -0.3], [0, 0.25, -0.04, 0.1]].map(([x, y, z, r], i) =>
    <B key={i} c={i % 2 ? '#d8a83a' : '#e8bc4a'} p={[x, y, z]} s={[0.3, 0.09, 0.15]} r={[0, r, 0]} />)}
</group>);
const Sack: React.FC<{p: V; c?: string}> = ({p, c = '#b89a6a'}) => (<group position={p}>
  <S c={c} p={[0, 0.2, 0]} s={[0.3, 0.26, 0.28]} /><C c="#8a6f45" p={[0, 0.46, 0]} s={[0.1, 0.1, 0.1]} />
  <B c="#2f8f5a" p={[0.05, 0.52, 0.05]} s={[0.2, 0.05, 0.13]} r={[0.2, 0.4, 0]} />
</group>);
const LampHang: React.FC<{p: V; warm?: boolean}> = ({p, warm = true}) => (<group position={p}>
  <C c="#22262c" p={[0, 0.35, 0]} s={[0.016, 0.7, 0.016]} />
  <Cone c="#2e3c48" p={[0, 0.02, 0]} s={[0.24, 0.2, 0.24]} r={[Math.PI, 0, 0]} />
  <Glow c={warm ? '#ffd98a' : '#cfe6ff'} p={[0, -0.08, 0]} s={0.085} />
</group>);
const Clock: React.FC<{p: V; s?: number}> = ({p, s = 0.3}) => (<group position={p}>
  <C c="#f4f1e6" p={[0, 0, 0]} s={[s, 0.05, s]} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#2a2e34" p={[0, 0, 0.03]} s={s} />
  <B c="#222" p={[0, s * 0.32, 0.045]} s={[0.025, s * 0.68, 0.012]} r={[0, 0, -0.7]} />
  <B c="#222" p={[s * 0.2, s * 0.08, 0.045]} s={[0.02, s * 0.5, 0.012]} r={[0, 0, 1.9]} />
</group>);
const Shovel: React.FC<{p: V; r?: V; label?: boolean}> = ({p, r = [0, 0, 0.25], label}) => (<group position={p} rotation={r}>
  <C c="#8a5f36" p={[0, 0.45, 0]} s={[0.028, 0.9, 0.028]} />
  <Tor c="#c22a2a" p={[0, 0.92, 0]} s={0.09} />
  <B c="#3f4a52" p={[0, -0.08, 0]} s={[0.2, 0.3, 0.035]} />
  <Cone c="#3f4a52" p={[0, -0.3, 0]} s={[0.1, 0.16, 0.02]} r={[Math.PI, 0, 0]} />
  {label && <Sign text="D.O.C.|GROUNDS" p={[0, -0.1, 0.03]} w={0.24} h={0.17} bg="#2e3c48" fg="#f2e3a0" />}
</group>);
const Bucket: React.FC<{p: V; c?: string}> = ({p, c = '#5a6a72'}) => (<group position={p}>
  <C c={c} p={[0, 0.17, 0]} s={[0.2, 0.34, 0.2]} /><Tor c="#39424a" p={[0, 0.35, 0]} s={0.2} r={[Math.PI / 2, 0, 0]} />
  <S c="#6a4c30" p={[0, 0.36, 0]} s={[0.17, 0.07, 0.17]} />
</group>);
const Plant: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#a85a3a" p={[0, 0.16, 0]} s={[0.2, 0.32, 0.2]} /><C c="#5a4028" p={[0, 0.45, 0]} s={[0.035, 0.35, 0.035]} />
  {[[-0.16, 0.72, 0], [0.16, 0.78, 0.05], [0, 0.92, -0.05], [0.05, 0.66, 0.16]].map(([x, y, z], i) =>
    <S key={i} c={i % 2 ? '#3f7a4a' : '#4f945a'} p={[x, y, z]} s={[0.22, 0.17, 0.22]} />)}
</group>);
const Tree: React.FC<{p: V; s?: number; bare?: boolean}> = ({p, s = 1, bare}) => (<group position={p} scale={[s, s, s]}>
  <C c="#5a4230" p={[0, 0.9, 0]} s={[0.11, 1.8, 0.11]} />
  {[[-0.5, 2.1, 0, 0.8], [0.45, 2.3, 0, -0.7], [-0.25, 2.6, 0.1, 0.45], [0.3, 2.75, -0.1, -0.4]].map(([x, y, z, rz], i) =>
    <C key={i} c="#5a4230" p={[x / 2, y - 0.35, z]} s={[0.045, 1.15, 0.045]} r={[0, 0, rz]} />)}
  {!bare && [[-0.55, 2.5, 0], [0.5, 2.7, 0.1], [0, 3.05, -0.1], [0.1, 2.35, 0.35]].map(([x, y, z], i) =>
    <S key={i} c={i % 2 ? '#4f945a' : '#3f7a4a'} p={[x, y, z]} s={[0.55, 0.45, 0.55]} />)}
</group>);

// ---------- cell ----------
const BarredWindow: React.FC<{p: V; night?: boolean}> = ({p, night}) => (<group position={p}>
  <Tex id={night ? 'winNight' : 'winDay'} p={[0, 0, 0]} s={[1.35, 1.05]} draw={(g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    if (night) { gr.addColorStop(0, '#16264e'); gr.addColorStop(1, '#2c4a7e'); } else { gr.addColorStop(0, '#a8d4f2'); gr.addColorStop(1, '#e8f4fc'); }
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = night ? '#f2ecd8' : '#fff3b0'; g.beginPath(); g.arc(w * 0.74, h * 0.26, w * 0.09, 0, 7); g.fill();
    if (night) { g.fillStyle = '#fff'; for (let i = 0; i < 46; i++) g.fillRect(R(i + 3) * w, R(i + 40) * h, 3, 3); }
    g.fillStyle = night ? '#0e1830' : '#7a9ab2'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.3, h * 0.62); g.lineTo(w * 0.55, h); g.closePath(); g.fill();
    g.fillStyle = night ? '#122040' : '#5f849e'; g.beginPath(); g.moveTo(w * 0.45, h); g.lineTo(w * 0.78, h * 0.55); g.lineTo(w, h); g.closePath(); g.fill();
  }} />
  <B c="#39424a" p={[0, 0.56, 0.04]} s={[1.5, 0.1, 0.1]} /><B c="#39424a" p={[0, -0.56, 0.04]} s={[1.5, 0.1, 0.1]} />
  <B c="#39424a" p={[-0.72, 0, 0.04]} s={[0.1, 1.2, 0.1]} /><B c="#39424a" p={[0.72, 0, 0.04]} s={[0.1, 1.2, 0.1]} />
  {[-0.45, -0.15, 0.15, 0.45].map((x) => <C key={x} c="#2c343c" p={[x, 0, 0.07]} s={[0.028, 1.1, 0.028]} />)}
  <B c="#2c343c" p={[0, 0, 0.07]} s={[1.35, 0.05, 0.05]} />
  <B c="#6a7a84" p={[0, -0.64, 0.1]} s={[1.6, 0.07, 0.22]} />
</group>);
const BunkBed: React.FC<{lift?: number; cx?: number; cz?: number; blanket?: string; money?: boolean}> =
  ({lift = 0, cx = -1.2, cz = -2.0, blanket = '#7a8a9a', money = true}) => (<group>
    {[-0.95, 0.95].map((dx) => [-0.4, 0.4].map((dz) => <C key={`${dx}${dz}`} c="#7d8b96" p={[cx + dx, 0.9, cz + dz]} s={[0.04, 1.8, 0.04]} />))}
    {[-0.4, 0.4].map((dz) => <group key={dz}>
      <B c="#7d8b96" p={[cx, 0.38, cz + dz]} s={[1.95, 0.07, 0.06]} />
      <B c="#7d8b96" p={[cx, 1.08, cz + dz]} s={[1.95, 0.07, 0.06]} />
      <B c="#7d8b96" p={[cx, 1.62, cz + dz]} s={[1.95, 0.05, 0.05]} />
    </group>)}
    {[-0.6, -0.2, 0.2, 0.6].map((dx) => <C key={dx} c="#7d8b96" p={[cx + dx, 1.35, cz + 0.4]} s={[0.022, 0.55, 0.022]} />)}
    {[0.45, 0.75, 1.05, 1.35].map((y) => <B key={y} c="#7d8b96" p={[cx + 1.02, y, cz]} s={[0.05, 0.05, 0.8]} />)}
    <B c="#e8e2d2" p={[cx, 1.15, cz]} s={[1.9, 0.12, 0.8]} />
    <B c="#f4efe2" p={[cx - 0.7, 1.25, cz]} s={[0.32, 0.09, 0.55]} />
    <B c={blanket} p={[cx + 0.32, 1.23, cz]} s={[1.05, 0.06, 0.84]} />
    <group position={[cx, 0.45, cz - 0.4]} rotation={[-lift, 0, 0]}>
      <B c="#e8e2d2" p={[0, 0, 0.4]} s={[1.9, 0.12, 0.8]} />
      <B c="#f4efe2" p={[-0.7, 0.09, 0.4]} s={[0.32, 0.09, 0.55]} />
      <B c={blanket} p={[0.35, 0.07, 0.4]} s={[0.95, 0.05, 0.82]} />
    </group>
    {money && <MoneyStack p={[cx + 0.45, 0.33, cz]} n={2} />}
    {/* towel over the rail + shoes and a book box underneath */}
    <B c="#c9d6de" p={[cx - 0.55, 0.92, cz + 0.44]} s={[0.3, 0.42, 0.03]} />
    <B c="#3a2c22" p={[cx - 0.6, 0.05, cz + 0.55]} s={[0.3, 0.09, 0.13]} r={[0, 0.3, 0]} />
    <B c="#3a2c22" p={[cx - 0.28, 0.05, cz + 0.58]} s={[0.3, 0.09, 0.13]} r={[0, -0.15, 0]} />
    <B c="#8a6a45" p={[cx + 0.62, 0.14, cz + 0.15]} s={[0.5, 0.28, 0.38]} />
    <B c="#b3261e" p={[cx + 0.62, 0.31, cz + 0.15]} s={[0.34, 0.06, 0.25]} r={[0, 0.25, 0]} />
  </group>);
const Hole: React.FC<{glow?: boolean}> = ({glow}) => (<group>
  <C c={glow ? '#e8a83a' : '#140f0a'} p={[0.18, 0.012, -0.05]} s={[0.46, 0.024, 0.46]} />
  {glow && <Glow c="#ffcf7a" p={[0.18, 0.1, -0.05]} s={0.16} />}
  <Tor c="#4a3420" p={[0.18, 0.03, -0.05]} s={0.47} r={[Math.PI / 2, 0, 0]} />
  <B c="#5a4028" p={[0.72, 0.07, -0.28]} s={[0.55, 0.14, 0.55]} />
  <B c="#64462c" p={[0.72, 0.19, -0.28]} s={[0.4, 0.12, 0.4]} />
  <B c="#6f4f30" p={[0.72, 0.29, -0.28]} s={[0.24, 0.1, 0.24]} />
  {[[-0.35, 0.25, 0.09], [0.62, 0.32, 0.11], [1.05, -0.02, 0.08], [-0.15, -0.55, 0.07], [0.45, 0.62, 0.06], [-0.55, -0.3, 0.08]].map(([x, z, s], i) =>
    <Rock key={i} c={i % 2 ? '#5a4028' : '#77552f'} p={[x, s * 0.5, z]} s={s} r={[R(i) * 2, R(i + 3) * 2, 0]} />)}
  {/* debris + sparkle flecks around the hole (reference s01) */}
  {Array.from({length: 16}, (_, i) => <Glow key={i} c="#fff2cf" p={[-0.5 + R(i + 20) * 1.7, 0.05 + R(i + 40) * 0.5, -0.65 + R(i + 60) * 1.1]} s={0.014 + R(i) * 0.016} />)}
  <Shovel p={[1.12, 0.32, -0.5]} r={[0.15, 0, 0.42]} label />
  <Bucket p={[1.3, 0, 0.3]} />
</group>);
const CellSet: React.FC<{night?: boolean; door?: boolean; glowHole?: boolean; lift?: number; corridor?: boolean}> =
  ({night, door, glowHole, lift = 0, corridor}) => (<group>
    <Tex id={night ? 'cellWallNight' : 'cellWall'} p={[0, 2, -3.38]} s={[12, 4]}
      draw={brick(night ? '#5d7194' : '#dfe6ea', night ? '#3c4c68' : '#aebbc2', night ? '#2c3e5e' : '#4a6a8a')} />
    <Tex id="cellFloor" p={[0, 0.012, -0.3]} s={[12, 8]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#7e3b34', '#6e332c', '#4a2420', 12)} />
    <Tex id={night ? 'cellSideNight' : 'cellSide'} p={[-3.6, 2, -0.4]} s={[7, 4]} r={[0, Math.PI / 2, 0]}
      draw={brick(night ? '#54688c' : '#d2dce2', night ? '#36465e' : '#a2b0b8', night ? '#283a56' : '#42607e')} />
    <Tex id={night ? 'cellSideNight2' : 'cellSide2'} p={[3.6, 2, -0.4]} s={[7, 4]} r={[0, -Math.PI / 2, 0]}
      draw={brick(night ? '#54688c' : '#d2dce2', night ? '#36465e' : '#a2b0b8', night ? '#283a56' : '#42607e')} />
    <B c={night ? '#22314e' : '#8fa2ae'} p={[0, 3.62, -0.4]} s={[7.4, 0.16, 7]} />
    {[-2.6, -1.2, 0.2].map((z) => <B key={z} c="#39424a" p={[0, 3.42, z]} s={[7.2, 0.18, 0.22]} />)}
    <LampHang p={[0.1, 2.95, -1.4]} warm />
    <LampHang p={[-2.3, 2.95, -2.4]} warm />
    {/* pipes + valve along the back wall */}
    <C c="#6a7a84" p={[0, 3.18, -3.28]} s={[0.055, 7, 0.055]} r={[0, 0, Math.PI / 2]} />
    <C c="#54626c" p={[2.95, 1.7, -3.28]} s={[0.05, 3, 0.05]} />
    <Tor c="#b3261e" p={[2.95, 1.25, -3.18]} s={0.13} />
    <BarredWindow p={[1.9, 2.42, -3.36]} night={night} />
    {/* diagonal window light shaft (reference s01) */}
    <mesh position={[1.15, 1.55, -2.5]} rotation={[0.2, 0.25, 0.62]}><planeGeometry args={[0.85, 3.1]} />
      <meshBasicMaterial color={night ? '#8fb4e8' : '#fff0bc'} transparent opacity={night ? 0.1 : 0.17} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>
    <BunkBed lift={lift} />
    <BunkBed cx={2.05} cz={-2.85} blanket="#8a4a6a" money={false} />
    <Hole glow={glowHole} />
    {/* wall dressing: poster, calendar, tally marks, signs, clock, photos */}
    <Tex id="posterBebas" p={[0.42, 2.28, -3.34]} s={[0.66, 0.92]} draw={poster} basic />
    <Tex id="calendar" p={[-2.62, 2.3, -3.34]} s={[0.62, 0.78]} draw={calendar} basic />
    <Tex id="tally" p={[1.08, 1.62, -3.33]} s={[0.85, 0.5]} draw={tally} basic />
    <Sign text="SEL 47" p={[-1.2, 3.12, -3.34]} w={0.85} h={0.3} bg="#22303c" fg="#f2e3a0" />
    <Sign text="ATURAN|DILARANG MENGGALI" p={[2.95, 2.0, -3.34]} w={0.95} h={0.55} bg="#e8e2d2" fg="#7a2018" />
    <Clock p={[-0.35, 3.05, -3.32]} s={0.24} />
    {[[-2.05, 1.82, '#c9d6de'], [-1.78, 1.7, '#e8c9a8'], [-2.02, 1.45, '#a8c9d6']].map(([x, y, c], i) =>
      <B key={i} c={c as string} p={[x as number, y as number, -3.34]} s={[0.2, 0.26, 0.02]} r={[0, 0, (R(i + 7) - 0.5) * 0.16]} />)}
    {/* shelf with books + mug, sink + toilet corner */}
    <B c="#5a4632" p={[-2.62, 1.52, -3.2]} s={[0.95, 0.06, 0.3]} />
    {['#b3261e', '#2e5a8a', '#2f7a4a', '#c9a84a', '#6a4a8a', '#8a4a2a'].map((c, i) =>
      <B key={i} c={c} p={[-2.95 + i * 0.11, 1.68, -3.2]} s={[0.085, 0.27, 0.2]} r={[0, 0, i === 5 ? 0.18 : 0]} />)}
    <C c="#c22a2a" p={[-2.25, 1.62, -3.18]} s={[0.07, 0.13, 0.07]} />
    <group position={[-3.0, 0, -2.55]}>
      <C c="#dfe6ea" p={[0, 0.42, 0]} s={[0.13, 0.84, 0.13]} />
      <C c="#eef3f6" p={[0, 0.88, 0]} s={[0.3, 0.12, 0.3]} />
      <C c="#9fb2be" p={[0, 1.02, -0.22]} s={[0.03, 0.22, 0.03]} />
      <B c="#9fb2be" p={[0, 1.12, -0.1]} s={[0.05, 0.04, 0.26]} />
      <B c="#b9cdd8" p={[0, 1.55, -0.42]} s={[0.52, 0.72, 0.04]} />
      <B c="#eef3f6" p={[0.62, 0.32, 0.1]} s={[0.46, 0.5, 0.55]} />
      <C c="#dfe6ea" p={[0.62, 0.6, 0.14]} s={[0.24, 0.09, 0.27]} />
      <B c="#eef3f6" p={[0.62, 0.85, -0.18]} s={[0.48, 0.55, 0.16]} />
    </group>
    {/* foreground floor dressing: striped mat, slippers, book, drain, dirt trail */}
    {[0, 1, 2, 3].map((i) => <B key={i} c={['#8a4a3a', '#c9a84a', '#4a6a7a', '#8a4a3a'][i]} p={[-1.35 + i * 0.32, 0.02, 0.95]} s={[0.32, 0.035, 0.85]} />)}
    <B c="#2e5a8a" p={[0.95, 0.035, 1.15]} s={[0.32, 0.06, 0.14]} r={[0, 0.5, 0]} />
    <B c="#2e5a8a" p={[1.25, 0.035, 1.3]} s={[0.32, 0.06, 0.14]} r={[0, 0.2, 0]} />
    <B c="#2f6248" p={[-0.25, 0.04, 1.35]} s={[0.36, 0.07, 0.27]} r={[0, -0.4, 0]} />
    <C c="#2c2622" p={[1.85, 0.015, 0.75]} s={[0.19, 0.03, 0.19]} />
    {Array.from({length: 10}, (_, i) => <Rock key={i} c="#5a4028" p={[0.1 + R(i + 30) * 0.9, 0.03, 0.35 + i * 0.14]} s={0.04 + R(i) * 0.045} />)}
    {door && <group position={[-2.05, 0, 0.85]} rotation={[0, 0.5, 0]}>
      {/* teal barred cell door in the foreground (reference s13) */}
      <B c="#2f8f86" p={[0, 1.35, 0]} s={[0.12, 2.7, 0.1]} /><B c="#2f8f86" p={[1.15, 1.35, 0]} s={[0.12, 2.7, 0.1]} />
      <B c="#2f8f86" p={[0.57, 2.68, 0]} s={[1.27, 0.14, 0.1]} /><B c="#2f8f86" p={[0.57, 0.1, 0]} s={[1.27, 0.2, 0.08]} />
      <B c="#2f8f86" p={[0.57, 1.35, 0]} s={[1.27, 0.09, 0.07]} />
      {[0.18, 0.38, 0.58, 0.78, 0.98].map((x) => <C key={x} c="#35a89c" p={[x, 1.35, 0]} s={[0.032, 2.55, 0.032]} />)}
      <B c="#1f5f58" p={[1.02, 1.05, 0.09]} s={[0.2, 0.28, 0.07]} />
      <Glow c="#ff5040" p={[1.02, 1.32, 0.1]} s={0.035} />
    </group>}
    {corridor && <group>
      {/* receding cell doors + lamps down the block (reference s07/s16) */}
      {[0, 1, 2].map((i) => <group key={i} position={[3.45, 0, -1.6 + i * 1.7]} rotation={[0, -Math.PI / 2, 0]}>
        <B c="#2c3e50" p={[0, 1.3, 0]} s={[1.15, 2.6, 0.08]} />
        {[-0.4, -0.2, 0, 0.2, 0.4].map((x) => <C key={x} c="#7d8b96" p={[x, 1.75, 0.07]} s={[0.025, 1.1, 0.025]} />)}
        <Sign text={`SEL ${48 + i}`} p={[0, 2.42, 0.07]} w={0.55} h={0.2} bg="#22303c" fg="#f2e3a0" />
      </group>)}
      <Sign text="CELL BLOCK C" p={[0.6, 3.15, -3.34]} w={1.7} h={0.36} bg="#22303c" fg="#e8f4ff" />
      <LampHang p={[2.4, 2.95, 0.4]} /><LampHang p={[2.4, 2.95, -2.2]} />
    </group>}
  </group>);

// ---------- earth cutaway (reference s02/s05/s17) ----------
const CutawaySet: React.FC = () => (<group>
  <Tex id="cutSky" p={[0, 5.4, -3.45]} s={[14, 7.5]} draw={sky} basic />
  {/* surface: street, buildings, bare trees, lamps, guards' silhouettes as set dressing */}
  <B c="#9aa0a4" p={[0, 2.32, -1.6]} s={[14, 0.14, 3.6]} />
  <Tex id="cutRoad" p={[0.6, 2.4, -1.15]} s={[9, 1.5]} r={[-Math.PI / 2, 0, 0]} draw={road} />
  {[[-2.0, 1.9, '#c9b8a8', 1.15], [-1.05, 2.45, '#b8c4cc', 0.9], [1.25, 2.15, '#d8b8a0', 1.05], [2.2, 2.7, '#a8b8c4', 0.85]].map(([x, hh, c, ww], i) => <group key={i} position={[x as number, 2.39, -3.0]}>
    <B c={c as string} p={[0, (hh as number) / 2, 0]} s={[ww as number, hh as number, 0.5]} />
    <Cone c="#6a4a3a" p={[0, (hh as number) + 0.22, 0]} s={[(ww as number) * 0.72, 0.45, 0.42]} r={[0, Math.PI / 4, 0]} />
    {[-0.3, 0.05, 0.4].map((dx) => [0.45, 0.95, 1.45].filter((y) => y < (hh as number) - 0.15).map((y) =>
      <B key={`${dx}${y}`} c="#f2d98a" p={[dx * (ww as number), y, 0.27]} s={[0.17, 0.24, 0.03]} />))}
  </group>)}
  <B c="#e8e2d2" p={[0.35, 3.35, -3.1]} s={[0.16, 1.1, 0.16]} /><Cone c="#8a94a0" p={[0.35, 4.1, -3.1]} s={[0.2, 0.5, 0.2]} />
  <Tree p={[-1.55, 2.39, -2.2]} s={0.85} bare /><Tree p={[1.9, 2.39, -2.3]} s={0.75} bare /><Tree p={[0.5, 2.39, -2.5]} s={0.6} />
  {[-0.65, 1.05].map((x) => <group key={x} position={[x, 2.39, -1.9]}>
    <C c="#39424a" p={[0, 0.75, 0]} s={[0.035, 1.5, 0.035]} /><Glow c="#fff0bc" p={[0.16, 1.52, 0]} s={0.09} />
    <C c="#39424a" p={[0.08, 1.55, 0]} s={[0.025, 0.3, 0.025]} r={[0, 0, Math.PI / 2]} />
  </group>)}
  <Sign text="BANK" p={[1.45, 3.95, -2.6]} w={1.0} h={0.34} bg="#2b1a18" fg="#f2c230" />
  <Sign text="LAPAS" p={[-1.68, 3.8, -2.72]} w={1.0} h={0.34} bg="#22303c" fg="#e8f4ff" />
  {/* strata earth block + tunnel path */}
  <Tex id="strata" p={[0, -0.1, -0.85]} s={[11, 5.2]} draw={strata} />
  <B c="#6e332c" p={[-1.95, 1.45, -0.7]} s={[0.85, 1.9, 0.35]} />
  <Tex id="foundation" p={[-1.95, 1.45, -0.5]} s={[0.85, 1.9]} draw={brick('#9a4a3a', '#6e332c', '#5a2a22')} />
  <B c="#54626c" p={[1.95, 1.3, -0.7]} s={[0.8, 2.2, 0.35]} />
  {/* tunnel bore: dark channel the crawler travels, with timber sets + hanging lamps */}
  <B c="#2a1c10" p={[-0.35, 0.34, -0.62]} s={[4.6, 0.68, 0.3]} />
  <B c="#3a2818" p={[-0.35, 0.03, -0.3]} s={[4.6, 0.06, 0.95]} />
  {[-2.2, -1.1, 0.1, 1.3].map((x) => <group key={x}>
    <B c="#5a4028" p={[x, 0.36, -0.52]} s={[0.11, 0.72, 0.11]} />
    <B c="#5a4028" p={[x, 0.74, -0.3]} s={[0.11, 0.11, 0.62]} />
    <B c="#4a3420" p={[x + 0.18, 0.55, -0.52]} s={[0.07, 0.55, 0.07]} r={[0, 0, 0.6]} />
  </group>)}
  {[-1.65, -0.45, 0.75].map((x) => <group key={x} position={[x, 0.68, -0.3]}>
    <C c="#222" p={[0, 0.05, 0]} s={[0.012, 0.12, 0.012]} /><Glow c="#ffd98a" p={[0, -0.05, 0]} s={0.055} />
  </group>)}
  {Array.from({length: 14}, (_, i) => <Rock key={i} c={i % 2 ? '#8a6a48' : '#6e5136'}
    p={[-2.6 + R(i + 14) * 5.2, 0.06 + R(i + 44) * 0.1, 0.25 + R(i + 64) * 0.7]} s={0.05 + R(i) * 0.09} r={[R(i) * 2, R(i + 3) * 2, 0]} />)}
  <Bucket p={[1.75, 0, 0.35]} /><Shovel p={[-2.15, 0.3, 0.3]} r={[0.1, 0, 0.5]} label />
  <S c="#7a5a38" p={[2.15, 0.12, 0.1]} s={[0.55, 0.2, 0.45]} />
  {/* foreground earth lip so the bottom of frame is soil, not void */}
  <Tex id="strataFg" p={[0, -2.0, 1.15]} s={[11, 2.4]} draw={strata} />
</group>);

// ---------- vault ----------
const VaultDoor: React.FC = () => (<group position={[-0.95, 1.62, -3.3]}>
  <C c="#8a6f2e" p={[0, 0, -0.1]} s={[1.42, 0.22, 1.42]} r={[Math.PI / 2, 0, 0]} />
  {Array.from({length: 20}, (_, i) => { const a = i / 20 * Math.PI * 2;
    return <B key={i} c="#a8873a" p={[Math.cos(a) * 1.42, Math.sin(a) * 1.42, -0.02]} s={[0.17, 0.24, 0.2]} r={[0, 0, a]} />; })}
  <C c="#d8b45e" p={[0, 0, 0.04]} s={[1.24, 0.2, 1.24]} r={[Math.PI / 2, 0, 0]} />
  <C c="#c9a84a" p={[0, 0, 0.16]} s={[0.98, 0.1, 0.98]} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#8a6f2e" p={[0, 0, 0.24]} s={0.72} />
  {[0, 60, 120].map((a) => <B key={a} c="#8a6f2e" p={[0, 0, 0.24]} s={[0.09, 1.5, 0.06]} r={[0, 0, a * Math.PI / 180]} />)}
  <C c="#6e5622" p={[0, 0, 0.28]} s={[0.2, 0.16, 0.2]} r={[Math.PI / 2, 0, 0]} />
  {[-0.34, -0.12, 0.12, 0.34].map((x) => <group key={x}>
    <C c="#f2e3a0" p={[x, 0.88, 0.22]} s={[0.09, 0.05, 0.09]} r={[Math.PI / 2, 0, 0]} />
    <B c="#7a2018" p={[x, 0.9, 0.26]} s={[0.02, 0.07, 0.02]} r={[0, 0, x * 2]} />
  </group>)}
  <Sign text="BRANKAS" p={[0, 1.62, 0.1]} w={1.35} h={0.36} bg="#2b1a18" fg="#f2c230" />
</group>);
const VaultSet: React.FC = () => (<group>
  <Tex id="vaultWall" p={[0, 2, -3.42]} s={[12, 4]} draw={steel} />
  <Tex id="vaultFloor" p={[0, 0.012, -0.2]} s={[11, 7.5]} r={[-Math.PI / 2, 0, 0]} draw={sunburst} />
  <Tex id="vaultSide" p={[-3.7, 2, -0.4]} s={[7, 4]} r={[0, Math.PI / 2, 0]} draw={steel} />
  <Tex id="vaultSide2" p={[3.7, 2, -0.4]} s={[7, 4]} r={[0, -Math.PI / 2, 0]} draw={steel} />
  <B c="#22334a" p={[0, 3.66, -0.4]} s={[7.6, 0.16, 7]} />
  {/* coffered gold ceiling + chandelier */}
  {[-2.4, -0.8, 0.8, 2.4].map((x) => [-2.6, -1.2, 0.2].map((z) =>
    <B key={`${x}${z}`} c="#8a6f2e" p={[x, 3.56, z]} s={[1.3, 0.07, 1.1]} />))}
  <group position={[0.3, 3.0, -1.5]}>
    <C c="#6e5622" p={[0, 0.32, 0]} s={[0.025, 0.65, 0.025]} />
    <Tor c="#c9a84a" p={[0, 0, 0]} s={0.42} r={[Math.PI / 2, 0, 0]} />
    {Array.from({length: 8}, (_, i) => { const a = i / 8 * Math.PI * 2;
      return <Glow key={i} c="#ffe2a0" p={[Math.cos(a) * 0.42, 0.1, Math.sin(a) * 0.42]} s={0.055} />; })}
    <Cone c="#c9a84a" p={[0, -0.16, 0]} s={[0.16, 0.24, 0.16]} r={[Math.PI, 0, 0]} />
  </group>
  <VaultDoor />
  {/* deposit-box wall left, money shelves right, balcony rails */}
  <Tex id="deposit" p={[-2.85, 1.55, -3.36]} s={[1.35, 2.5]} draw={deposit} />
  <B c="#39424a" p={[-2.85, 2.86, -3.34]} s={[1.45, 0.1, 0.08]} />
  <group position={[2.15, 0, -3.05]}>
    {[-0.75, 0.75].map((x) => <B key={x} c="#54626c" p={[x, 1.25, 0]} s={[0.09, 2.5, 0.5]} />)}
    {[0.35, 1.05, 1.75, 2.45].map((y) => <B key={y} c="#6a7a84" p={[0, y, 0]} s={[1.6, 0.07, 0.55]} />)}
    <MoneyStack p={[-0.45, 0.39, 0]} n={4} /><GoldBars p={[0.35, 0.39, 0]} />
    <MoneyStack p={[0.45, 1.09, 0]} n={5} /><Sack p={[-0.42, 1.09, 0]} />
    <GoldBars p={[-0.35, 1.79, 0]} /><MoneyStack p={[0.48, 1.79, 0]} n={3} />
    <MoneyStack p={[-0.4, 2.49, 0]} n={2} /><Sack p={[0.42, 2.49, 0]} c="#a88a5e" />
  </group>
  {[-3.35, 3.35].map((x) => <group key={x} position={[x, 0, -1.6]}>
    <B c="#8a6f2e" p={[0, 2.5, 0]} s={[0.55, 0.08, 3.2]} />
    {[-1.4, -0.7, 0, 0.7, 1.4].map((z) => <C key={z} c="#c9a84a" p={[x > 0 ? -0.22 : 0.22, 2.85, z]} s={[0.025, 0.65, 0.025]} />)}
    <B c="#c9a84a" p={[x > 0 ? -0.22 : 0.22, 3.18, 0]} s={[0.06, 0.06, 3.1]} />
  </group>)}
  <Sign text="BANK" p={[1.05, 3.18, -3.36]} w={1.15} h={0.38} bg="#2b1a18" fg="#f2c230" />
  <Clock p={[2.95, 3.05, -3.34]} s={0.26} />
  <group position={[0.72, 1.78, -3.34]}>
    <B c="#1c262e" p={[0, 0, 0]} s={[0.34, 0.46, 0.07]} />
    <Glow c="#ff4040" p={[0, 0.14, 0.06]} s={0.045} />
    {[-0.08, 0, 0.08].map((x) => [-0.02, -0.12].map((y) => <B key={`${x}${y}`} c="#7fd4ff" p={[x, y, 0.045]} s={[0.045, 0.045, 0.02]} />))}
  </group>
  <group position={[3.05, 2.72, -3.3]}>
    <B c="#2a2a2a" p={[0, 0, 0]} s={[0.34, 0.2, 0.28]} />
    <C c="#111" p={[0, -0.05, 0.16]} s={[0.07, 0.09, 0.07]} r={[Math.PI / 2.4, 0, 0]} />
    <Glow c="#ff4040" p={[0.13, -0.11, 0.06]} s={0.03} />
  </group>
  {/* floor wealth: stacks, gold, sacks, cart, coins */}
  <MoneyStack p={[0.85, 0, -0.75]} n={5} r={0.3} /><MoneyStack p={[-0.35, 0, -1.35]} n={4} r={-0.2} />
  <MoneyStack p={[1.45, 0, 0.35]} n={3} r={0.7} /><GoldBars p={[-1.75, 0, -0.5]} />
  <Sack p={[-2.15, 0, 0.25]} /><Sack p={[2.0, 0, -1.5]} c="#a88a5e" />
  <group position={[1.75, 0, 0.95]} rotation={[0, -0.35, 0]}>
    <B c="#54626c" p={[0, 0.42, 0]} s={[0.95, 0.07, 0.62]} />
    {[[-0.4, -0.24], [0.4, -0.24], [-0.4, 0.24], [0.4, 0.24]].map(([x, z], i) =>
      <C key={i} c="#22262c" p={[x, 0.14, z]} s={[0.14, 0.07, 0.14]} r={[0, 0, Math.PI / 2]} />)}
    <MoneyStack p={[-0.22, 0.46, 0]} n={3} /><GoldBars p={[0.28, 0.46, 0]} />
    <C c="#54626c" p={[-0.58, 0.62, 0]} s={[0.03, 0.55, 0.03]} r={[0, 0, 0.5]} />
  </group>
  {Array.from({length: 18}, (_, i) => <C key={i} c="#e8bc4a" p={[-1.4 + R(i + 15) * 3.2, 0.03, 0.55 + R(i + 45) * 1.1]} s={[0.055, 0.025, 0.055]} />)}
  <B c="#7a2018" p={[0.1, 0.02, 0.85]} s={[2.6, 0.035, 1.15]} />
  <B c="#c9a84a" p={[0.1, 0.045, 0.85]} s={[2.35, 0.015, 0.92]} />
</group>);

// ---------- scanner ----------
const Lunchbox: React.FC<{p: V; c?: string}> = ({p, c = '#c22a2a'}) => (<group position={p}>
  <B c={c} p={[0, 0, 0]} s={[0.38, 0.2, 0.27]} />
  <B c="#8a1a1a" p={[0, 0.12, 0]} s={[0.4, 0.045, 0.29]} />
  <Tor c="#5a1212" p={[0, 0.2, 0]} s={0.11} r={[0, Math.PI / 2, 0]} />
  <B c="#f2e3a0" p={[0, 0.01, 0.145]} s={[0.16, 0.09, 0.015]} />
</group>);
const ScannerSet: React.FC<{boxX: number}> = ({boxX}) => (<group>
  <Tex id="scanWall" p={[0, 2, -3.42]} s={[12, 4]} draw={panels} />
  <Tex id="scanFloor" p={[0, 0.012, -0.2]} s={[11, 7.5]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#b9c2c8', '#a7b2ba', '#7d8b96', 12)} />
  <B c="#f2c230" p={[0, 0.03, 1.15]} s={[7, 0.035, 0.14]} />
  <B c="#2c405c" p={[0, 3.66, -0.4]} s={[7.6, 0.16, 7]} />
  {[-2.2, 0, 2.2].map((x) => <group key={x} position={[x, 3.5, -1.4]}>
    <B c="#dfeaf2" p={[0, 0, 0]} s={[1.5, 0.07, 0.5]} /><Glow c="#eaf6ff" p={[0, -0.08, 0]} s={0.12} />
  </group>)}
  <Sign text="LANE 2|STAFF SCREENING" p={[-1.55, 3.02, -3.36]} w={1.9} h={0.62} bg="#16222e" fg="#e8f4ff" />
  <Sign text="STAFF EXIT →" p={[1.95, 3.05, -3.36]} w={1.45} h={0.4} bg="#e8f2e8" fg="#1f5f2e" />
  <Sign text="EXIT" p={[1.95, 2.58, -3.36]} w={0.62} h={0.3} bg="#e8f2e8" fg="#b3261e" />
  <Clock p={[0.55, 2.95, -3.34]} s={0.27} />
  <Tex id="moneyMonitor" p={[-2.35, 2.05, -3.36]} s={[1.55, 1.05]} draw={monitorMoney} basic />
  <B c="#10161e" p={[-2.35, 2.05, -3.42]} s={[1.66, 1.16, 0.07]} />
  <Tex id="scanPoster" p={[3.05, 1.95, -3.36]} s={[0.85, 1.15]} draw={(g, w, h) => {
    g.fillStyle = '#eef3f6'; g.fillRect(0, 0, w, h); g.fillStyle = '#b3261e'; g.fillRect(0, 0, w, h * 0.18);
    g.fillStyle = '#fff'; g.font = `bold ${h * 0.1}px Arial`; g.textAlign = 'center'; g.fillText('PERIKSA', w / 2, h * 0.13);
    g.fillStyle = '#33506e'; for (let i = 0; i < 6; i++) g.fillRect(w * 0.14, h * (0.3 + i * 0.11), w * (0.72 - R(i) * 0.25), h * 0.045);
    g.fillStyle = '#c22a2a'; g.fillRect(w * 0.3, h * 0.82, w * 0.4, h * 0.11);
  }} basic />
  {/* belt with rollers + rails */}
  <B c="#39424a" p={[0, 0.78, -0.5]} s={[4.6, 0.14, 0.95]} />
  {Array.from({length: 13}, (_, i) => <C key={i} c="#9fb2be" p={[-2.05 + i * 0.34, 0.87, -0.5]} s={[0.055, 0.85, 0.055]} r={[Math.PI / 2, 0, 0]} />)}
  <B c="#7d8b96" p={[0, 0.95, -1.0]} s={[4.6, 0.05, 0.05]} /><B c="#7d8b96" p={[0, 0.95, 0.0]} s={[4.6, 0.05, 0.05]} />
  {[-2.1, -0.7, 0.7, 2.1].map((x) => [-0.88, -0.12].map((z) => <B key={`${x}${z}`} c="#2c343c" p={[x, 0.38, z]} s={[0.09, 0.76, 0.09]} />))}
  {/* X-ray arch: glass sides, warning stripes, control panel */}
  <B c="#aebfca" p={[0, 1.32, -1.08]} s={[0.22, 1.05, 0.14]} />
  <B c="#aebfca" p={[0, 1.32, 0.08]} s={[0.22, 1.05, 0.14]} />
  <Glass p={[0, 1.32, -0.5]} s={[0.3, 0.95, 1.05]} o={0.13} />
  <B c="#eef3f6" p={[0, 1.92, -0.5]} s={[0.42, 0.2, 1.35]} />
  <Tex id="hazard" p={[0, 1.92, 0.19]} s={[0.42, 0.2]} draw={(g, w, h) => {
    g.fillStyle = '#f2c230'; g.fillRect(0, 0, w, h); g.fillStyle = '#222';
    for (let i = -2; i < 9; i++) { g.beginPath(); g.moveTo(i * w / 7, h); g.lineTo(i * w / 7 + w / 14, 0); g.lineTo(i * w / 7 + w / 7, 0); g.lineTo(i * w / 7 + w / 14, h); g.closePath(); g.fill(); }
  }} basic />
  <Sign text="X-RAY" p={[0, 2.16, -0.5]} w={0.66} h={0.22} bg="#101418" fg="#7fd4ff" />
  <group position={[-0.45, 1.25, 0.08]} rotation={[0, 0.35, 0]}>
    <B c="#1c262e" p={[0, 0, 0]} s={[0.3, 0.42, 0.07]} />
    <Glow c="#37d67a" p={[-0.07, 0.1, 0.05]} s={0.035} /><Glow c="#ff5040" p={[0.07, 0.1, 0.05]} s={0.035} />
    <B c="#7fd4ff" p={[0, -0.08, 0.045]} s={[0.2, 0.12, 0.02]} />
  </group>
  <Lunchbox p={[boxX, 0.99, -0.5]} />
  <Lunchbox p={[boxX - 0.85, 0.99, -0.5]} c="#2e6da8" />
  <B c="#5a4632" p={[boxX + 0.8, 0.95, -0.5]} s={[0.42, 0.16, 0.32]} />
  {/* monitor on stand, desk, bins, queue barriers */}
  <group position={[2.15, 0, -1.85]} rotation={[0, -0.3, 0]}>
    <C c="#39424a" p={[0, 0.65, 0]} s={[0.05, 1.3, 0.05]} />
    <B c="#10161e" p={[0, 1.62, -0.04]} s={[1.05, 0.72, 0.07]} />
    <Tex id="xrayMonitor" p={[0, 1.62, 0.01]} s={[0.95, 0.62]} draw={(g, w, h) => {
      g.fillStyle = '#0e1a26'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#7fd4ff'; g.lineWidth = 5; g.strokeRect(w * 0.28, h * 0.3, w * 0.44, h * 0.42);
      g.fillStyle = '#f2c230'; for (let i = 0; i < 4; i++) g.fillRect(w * (0.34 + i * 0.09), h * 0.44, w * 0.06, h * 0.16);
      g.fillStyle = '#e8f4ff'; g.font = `bold ${h * 0.11}px monospace`; g.textAlign = 'left'; g.fillText('SCAN OK', w * 0.05, h * 0.16);
    }} basic />
  </group>
  <group position={[-2.5, 0, -1.7]}>
    <B c="#5a4632" p={[0, 0.74, 0]} s={[1.5, 0.08, 0.7]} />
    {[[-0.65, -0.28], [0.65, -0.28], [-0.65, 0.28], [0.65, 0.28]].map(([x, z], i) =>
      <B key={i} c="#4a3826" p={[x, 0.37, z]} s={[0.08, 0.74, 0.08]} />)}
    <B c="#f4efe0" p={[-0.3, 0.81, 0.05]} s={[0.42, 0.03, 0.3]} r={[0, 0.3, 0]} />
    <Lunchbox p={[0.42, 0.9, -0.08]} c="#37a866" />
    <C c="#2c343c" p={[-0.62, 0.95, -0.18]} s={[0.03, 0.4, 0.03]} r={[0, 0, 0.35]} />
    <Glow c="#ffd98a" p={[-0.48, 1.16, -0.18]} s={0.07} />
  </group>
  {[[-1.85, 0.85, '#2e6da8'], [1.95, 0.95, '#c9a84a'], [2.55, 0.55, '#37a866']].map(([x, z, c], i) => <group key={i} position={[x as number, 0, z as number]}>
    <C c={c as string} p={[0, 0.3, 0]} s={[0.3, 0.6, 0.3]} />
    <Tor c="#39424a" p={[0, 0.61, 0]} s={0.3} r={[Math.PI / 2, 0, 0]} />
    <B c="#f4efe0" p={[0.08, 0.66, 0.05]} s={[0.24, 0.1, 0.18]} r={[0.2, 0.4, 0]} />
  </group>)}
  {[-1.55, 1.55].map((x) => <group key={x} position={[x, 0, 0.55]}>
    <C c="#39424a" p={[0, 0.45, 0]} s={[0.04, 0.9, 0.04]} /><S c="#c9a84a" p={[0, 0.93, 0]} s={[0.07, 0.07, 0.07]} />
    <C c="#39424a" p={[0, 0.03, 0]} s={[0.2, 0.06, 0.2]} />
  </group>)}
  <C c="#7a2018" p={[0, 0.82, 0.55]} s={[0.035, 3.1, 0.035]} r={[0, 0, Math.PI / 2]} />
  <Plant p={[-3.15, 0, -2.6]} /><Plant p={[3.2, 0, -2.7]} s={0.85} />
</group>);

// ---------- control room (rekaman) + office (bagi) ----------
const ControlSet: React.FC = () => (<group>
  <Tex id="ctrlWall" p={[0, 2, -3.42]} s={[12, 4]} draw={brick('#cfe0da', '#9fb8ae', '#2f6f5e')} />
  <Tex id="ctrlFloor" p={[0, 0.012, -0.2]} s={[11, 7.5]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#5e4a42', '#52403a', '#382a26', 12)} />
  <B c="#22303c" p={[0.55, 2.15, -3.4]} s={[2.5, 1.6, 0.1]} />
  <Tex id="cctvScreen" p={[0.55, 2.15, -3.33]} s={[2.34, 1.44]} draw={monitorCctv} basic />
  <Sign text="RUANG KONTROL" p={[0.55, 3.18, -3.36]} w={1.8} h={0.36} bg="#16222e" fg="#e8f4ff" />
  <Clock p={[-1.85, 2.95, -3.34]} s={0.26} />
  <group position={[0.55, 0, -2.35]}>
    <B c="#39424a" p={[0, 0.74, 0]} s={[2.4, 0.09, 0.75]} />
    {[[-1.05, -0.3], [1.05, -0.3], [-1.05, 0.3], [1.05, 0.3]].map(([x, z], i) =>
      <B key={i} c="#2c343c" p={[x, 0.37, z]} s={[0.09, 0.74, 0.09]} />)}
    {[-0.75, 0, 0.75].map((x, i) => <group key={x} position={[x, 0.79, -0.12]} rotation={[-0.18, (i - 1) * 0.22, 0]}>
      <B c="#10161e" p={[0, 0.3, 0]} s={[0.62, 0.44, 0.05]} />
      <Tex id={`ctrlMon${i}`} p={[0, 0.3, 0.035]} s={[0.54, 0.36]} draw={i === 1 ? monitorCctv : monitorMoney} basic />
    </group>)}
    <B c="#22262c" p={[0, 0.81, 0.22]} s={[0.85, 0.04, 0.3]} />
    {/* donut + coffee on the desk (reference s14) */}
    <Tor c="#e8a0b8" p={[0.95, 0.84, 0.18]} s={0.11} r={[Math.PI / 2, 0, 0]} />
    <C c="#c22a2a" p={[-1.0, 0.87, 0.15]} s={[0.07, 0.14, 0.07]} />
  </group>
  {[-0.1, 1.25].map((x) => <group key={x} position={[x, 0, -1.55]}>
    <C c="#39424a" p={[0, 0.28, 0]} s={[0.05, 0.56, 0.05]} />
    <B c="#2c3e50" p={[0, 0.58, 0]} s={[0.52, 0.09, 0.5]} />
    <B c="#2c3e50" p={[0, 1.0, 0.26]} s={[0.52, 0.75, 0.09]} />
  </group>)}
  <Hole />
  <BunkBed cx={-2.5} cz={-2.85} blanket="#4a6a7a" money={false} />
  <LampHang p={[0.55, 3.05, -1.6]} /><Plant p={[3.1, 0, -2.7]} />
</group>);
const OfficeSet: React.FC = () => (<group>
  <Tex id="officeWall" p={[0, 2, -3.42]} s={[12, 4]} draw={brick('#c9b294', '#a8906e', '#6a5138')} />
  <Tex id="officeFloor" p={[0, 0.012, -0.2]} s={[11, 7.5]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#8a6f4e', '#7c6244', '#5a4630', 12)} />
  <Tex id="officeBlinds" p={[-2.3, 2.35, -3.36]} s={[1.7, 1.5]} draw={blinds} basic />
  <Tex id="officeBlinds2" p={[2.45, 2.35, -3.36]} s={[1.5, 1.5]} draw={blinds} basic />
  <Sign text="BAGI RATA" p={[0.15, 3.15, -3.36]} w={1.5} h={0.42} bg="#2b1a18" fg="#f2c230" />
  <Clock p={[1.35, 2.9, -3.34]} s={0.25} />
  <group position={[-3.0, 0, -2.7]}>
    <B c="#39424a" p={[0, 0.75, 0]} s={[0.95, 1.5, 0.8]} />
    <C c="#54626c" p={[0, 0.85, 0.43]} s={[0.3, 0.1, 0.3]} r={[Math.PI / 2, 0, 0]} />
    <Tor c="#c9a84a" p={[0, 0.85, 0.5]} s={0.17} />
    <Sign text="BRANKAS" p={[0, 1.68, 0.2]} w={0.8} h={0.24} bg="#16222e" fg="#f2c230" />
  </group>
  <group position={[3.05, 0, -2.85]}>
    {[-0.55, 0.55].map((x) => <B key={x} c="#5a4632" p={[x, 1.15, 0]} s={[0.08, 2.3, 0.45]} />)}
    {[0.25, 0.85, 1.45, 2.05].map((y) => <B key={y} c="#6a5138" p={[0, y, 0]} s={[1.2, 0.06, 0.48]} />)}
    {[0.55, 1.15, 1.75].map((y, r) => ['#b3261e', '#2e5a8a', '#2f7a4a', '#c9a84a'].map((c, i) =>
      <B key={`${r}${i}`} c={c} p={[-0.42 + i * 0.27, y, 0]} s={[0.2, 0.42, 0.34]} />))}
  </group>
  <B c="#5a4028" p={[0, 0.72, -1.5]} s={[1.9, 0.09, 0.9]} />
  {[[-0.85, -1.88], [0.85, -1.88], [-0.85, -1.12], [0.85, -1.12]].map(([x, z], i) =>
    <B key={i} c="#4a3420" p={[x, 0.36, z]} s={[0.09, 0.72, 0.09]} />)}
  <MoneyStack p={[-0.45, 0.77, -1.5]} n={4} /><MoneyStack p={[0.45, 0.77, -1.5]} n={4} />
  <GoldBars p={[0, 0.77, -1.72]} />
  <group position={[0.82, 0.77, -1.28]}>
    <B c="#39424a" p={[0, 0.14, 0]} s={[0.42, 0.28, 0.36]} />
    <B c="#7fd4ff" p={[0, 0.3, 0.1]} s={[0.3, 0.1, 0.03]} r={[-0.4, 0, 0]} />
    <B c="#2f8f5a" p={[0, 0.05, 0.24]} s={[0.3, 0.04, 0.16]} />
  </group>
  {[-0.85, 0.85].map((x) => <group key={x} position={[x, 0, -0.55]}>
    <B c="#6a5138" p={[0, 0.48, 0]} s={[0.55, 0.08, 0.52]} />
    <B c="#6a5138" p={[0, 0.92, 0.26]} s={[0.55, 0.8, 0.08]} />
    {[[-0.22, -0.2], [0.22, -0.2], [-0.22, 0.2], [0.22, 0.2]].map(([dx, dz], i) =>
      <B key={i} c="#4a3420" p={[dx, 0.24, dz]} s={[0.07, 0.48, 0.07]} />)}
  </group>)}
  <B c="#7a2018" p={[0, 0.025, -0.35]} s={[3.0, 0.04, 1.9]} />
  <B c="#c9a84a" p={[0, 0.05, -0.35]} s={[2.7, 0.015, 1.62]} />
  <LampHang p={[0, 2.95, -1.5]} /><Plant p={[-3.3, 0, -1.2]} s={1.15} />
  <Sack p={[1.85, 0, -0.7]} /><MoneyStack p={[-1.8, 0, -0.55]} n={5} r={0.4} />
</group>);

// ---------- gate / street (bebas) ----------
const GateSet: React.FC = () => (<group>
  <Tex id="gateSky" p={[0, 4.3, -3.6]} s={[15, 4.2]} draw={sky} basic />
  <Glow c="#fff3b0" p={[3.1, 4.6, -3.4]} s={0.34} />
  <Tex id="gateGrass" p={[0, 0.01, 0.4]} s={[13, 8.5]} r={[-Math.PI / 2, 0, 0]} draw={tiles('#6f9a52', '#64904a', '#4f7a3e', 14)} />
  <Tex id="gateRoad" p={[0, 0.03, 0.6]} s={[2.7, 8.5]} r={[-Math.PI / 2, 0, 0]} draw={road} />
  <B c="#c9c2b2" p={[-1.75, 0.035, 0.6]} s={[0.85, 0.07, 8.5]} />
  <B c="#c9c2b2" p={[1.75, 0.035, 0.6]} s={[0.85, 0.07, 8.5]} />
  {/* prison wall segments + pillars + barred gate */}
  {[-2.85, 2.85].map((x) => <group key={x}>
    <Tex id={`gateWall${x}`} p={[x, 1.35, -3.35]} s={[3.6, 2.7]} draw={brick('#b8a894', '#8f8070', '#6e5f4e')} />
    <B c="#8f8070" p={[x, 2.78, -3.35]} s={[3.7, 0.16, 0.3]} />
  </group>)}
  {[-1.05, 1.05].map((x) => <group key={x} position={[x, 0, -3.3]}>
    <B c="#9a8a76" p={[0, 1.55, 0]} s={[0.42, 3.1, 0.42]} />
    <Cone c="#6e5f4e" p={[0, 3.28, 0]} s={[0.38, 0.36, 0.38]} r={[0, Math.PI / 4, 0]} />
    <Glow c="#ffd98a" p={[0, 2.85, 0.26]} s={0.09} />
  </group>)}
  {[-0.78, -0.52, -0.26, 0.26, 0.52, 0.78].map((x) => <C key={x} c="#39424a" p={[x, 1.3, -3.3]} s={[0.032, 2.6, 0.032]} />)}
  <B c="#39424a" p={[0, 2.62, -3.3]} s={[2.1, 0.12, 0.1]} />
  <B c="#39424a" p={[0, 0.14, -3.3]} s={[2.1, 0.14, 0.08]} />
  <Sign text="BEBAS" p={[0, 2.98, -3.28]} w={1.5} h={0.44} bg="#2b1a18" fg="#f2c230" />
  <Sign text="LAPAS" p={[-2.85, 2.25, -3.3]} w={1.25} h={0.4} bg="#22303c" fg="#e8f4ff" />
  <Sign text="SELAMAT JALAN" p={[2.85, 2.25, -3.3]} w={1.6} h={0.4} bg="#1f5f2e" fg="#eaffea" />
  {/* barbed wire along the wall */}
  {Array.from({length: 13}, (_, i) => <Tor key={i} c="#6a7278" p={[-3.6 + i * 0.6, 3.02, -3.32]} s={0.17} />)}
  <C c="#6a7278" p={[0, 3.02, -3.32]} s={[0.014, 7.6, 0.014]} r={[0, 0, Math.PI / 2]} />
  {/* watchtower */}
  <group position={[-3.35, 0, -2.75]}>
    {[[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]].map(([x, z], i) =>
      <B key={i} c="#5a4632" p={[x * 0.8, 1.5, z * 0.8]} s={[0.13, 3.0, 0.13]} r={[z * 0.14, 0, -x * 0.14]} />)}
    <B c="#7a6248" p={[0, 3.15, 0]} s={[1.25, 0.95, 1.25]} />
    <B c="#bfe0f2" p={[0, 3.28, 0.64]} s={[1.0, 0.55, 0.04]} />
    {[-0.33, 0, 0.33].map((x) => <B key={x} c="#39424a" p={[x, 3.28, 0.67]} s={[0.05, 0.55, 0.03]} />)}
    <Cone c="#8a3a2e" p={[0, 3.95, 0]} s={[1.05, 0.65, 1.05]} r={[0, Math.PI / 4, 0]} />
    <Glow c="#fff0bc" p={[0.45, 3.05, 0.7]} s={0.11} />
    <Sign text="POS JAGA" p={[0, 2.55, 0.55]} w={0.85} h={0.28} bg="#22303c" fg="#e8f4ff" />
  </group>
  {/* street dressing: bare tree, lamp, bushes, money boxes, leaves */}
  <Tree p={[2.55, 0, -1.7]} s={1.05} bare />
  <Tree p={[-2.45, 0, 0.9]} s={0.8} />
  <group position={[2.15, 0, 0.7]}>
    <C c="#39424a" p={[0, 1.35, 0]} s={[0.045, 2.7, 0.045]} />
    <C c="#39424a" p={[-0.22, 2.72, 0]} s={[0.03, 0.55, 0.03]} r={[0, 0, Math.PI / 2]} />
    <Glow c="#fff0bc" p={[-0.48, 2.66, 0]} s={0.11} />
  </group>
  {[[-2.1, -2.6], [2.2, -2.75], [-1.7, -0.9], [2.75, 0.15]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
    <S c="#4f7a42" p={[0, 0.32, 0]} s={[0.55, 0.38, 0.5]} /><S c="#5f8f4e" p={[0.35, 0.24, 0.15]} s={[0.4, 0.3, 0.38]} />
    {Array.from({length: 6}, (_, k) => <Glow key={k} c={['#e88aa0', '#f2c230', '#e8662a'][k % 3]}
      p={[-0.4 + R(i * 9 + k) * 0.85, 0.35 + R(k + i) * 0.35, 0.3]} s={0.04} />)}
  </group>)}
  {/* stacks of money boxes waiting outside (reference s19) */}
  {[[-1.55, 1.55], [1.6, 1.35], [-1.85, 0.35]].map(([x, z], i) => <group key={i} position={[x, 0, z]} rotation={[0, i * 0.5, 0]}>
    <B c="#8a6a45" p={[0, 0.24, 0]} s={[0.72, 0.48, 0.55]} />
    <B c="#a8875e" p={[0.06, 0.68, 0]} s={[0.62, 0.42, 0.48]} r={[0, 0.18, 0]} />
    <MoneyStack p={[0, 0.9, 0]} n={3} />
    <Lunchbox p={[0.48, 0.12, 0.32]} c={i % 2 ? '#2e6da8' : '#c22a2a'} />
  </group>)}
  {Array.from({length: 26}, (_, i) => <B key={i} c={['#d98a3a', '#b85a2a', '#c9a84a', '#7a9a4a'][i % 4]}
    p={[-2.6 + R(i + 17) * 5.2, 0.055, -2.2 + R(i + 47) * 4.6]} s={[0.13, 0.015, 0.09]} r={[0, R(i) * 3, 0]} />)}
  {[[-2.9, 3.9, -3.2], [1.9, 4.25, -3.25], [3.4, 3.7, -3.2]].map(([x, y, z], i) => <group key={i} position={[x, y, z]}>
    <S c="#ffffff" p={[0, 0, 0]} s={[0.62, 0.24, 0.3]} /><S c="#ffffff" p={[0.5, 0.08, 0]} s={[0.48, 0.2, 0.28]} />
  </group>)}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'gali': case 'lubang':
      return <CellSet glowHole={name === 'lubang'} />;
    case 'terowongan':
      return <CutawaySet />;
    case 'brankas':
      return <VaultSet />;
    case 'kasur': {
      const lift = 0.8 * Math.sin(Math.PI * cl((t - 0.2) / 0.5));
      return <CellSet night lift={lift} />; }
    case 'teman':
      return <CellSet night />;
    case 'geledah':
      return <CellSet door />;
    case 'balik': {
      const flip = 1.4 * ss((t - 0.05) / 0.3);
      return <CellSet door lift={flip} />; }
    case 'sia':
      return <CellSet night glowHole />;
    case 'tahu':
      return <CellSet night corridor />;
    case 'rekaman':
      return <ControlSet />;
    case 'apel':
      return <CellSet night corridor />;
    case 'kotak':
      return <ScannerSet boxX={-1.8 + 3.6 * t} />;
    case 'pindai':
      return <ScannerSet boxX={1.8} />;
    case 'bagi':
      return <OfficeSet />;
    case 'bebas':
      return <GateSet />;
    default:
      return <CellSet />;
  }
};
export const SetAfter: React.FC<P> = () => null;
