// Set: night station (FIKSI) — one shared room (facade z=-3.5, tracks z=-1.6, platform foreground)
// redressed per shot: schedule board, ticket window, waiting room, dead track, steam loco,
// windowless freight wagon, crates, signal, switch cutaway. Kit primitives + canvas textures only.
// Furniture/train are visual-only (see solids.ts).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '06_stasiun/vo_track.mp3', bed: null};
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

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#12263f', fg = '#ffe9a8', r}) => {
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
const facade = (g: G, w: number, h: number) => {
  g.fillStyle = '#274b63'; g.fillRect(0, 0, w, h);
  const bh = h / 16, bw = w / 11;
  for (let row = 0; row < 16; row++) for (let i = -1; i < 12; i++) {
    const x = i * bw + (row % 2) * bw / 2, y = row * bh, v = R(row * 31 + i * 7);
    g.fillStyle = v > 0.5 ? '#2e5872' : '#23455c'; g.fillRect(x + 3, y + 3, bw - 6, bh - 6);
  }
  g.fillStyle = '#17334a'; g.fillRect(0, h * 0.82, w, h * 0.18);
  g.fillStyle = '#f2c230'; g.fillRect(0, h * 0.82, w, 5);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(8,18,28,${0.06 + R(i) * 0.12})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h, 24 + R(i + 9) * 80, 9 + R(i + 3) * 28, 0, 0, 7); g.fill(); }
};
const platformTiles = (g: G, w: number, h: number) => {
  const n = 12, tw = w / n, th = h / Math.round(n * h / w);
  for (let y = 0; y * th < h; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? '#5a6a72' : '#4d5d66'; g.fillRect(x * tw, y * th, tw, th);
    g.fillStyle = `rgba(0,0,0,${R(x * 13 + y * 29) * 0.16})`; g.fillRect(x * tw, y * th, tw, th); }
  g.strokeStyle = '#33424a'; g.lineWidth = 3;
  for (let x = 0; x <= n; x++) { g.beginPath(); g.moveTo(x * tw, 0); g.lineTo(x * tw, h); g.stroke(); }
  for (let y = 0; y * th <= h; y++) { g.beginPath(); g.moveTo(0, y * th); g.lineTo(w, y * th); g.stroke(); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(10,16,20,${0.1 + R(i) * 0.25})`; g.fillRect(R(i + 5) * w, R(i + 60) * h, 2 + R(i + 2) * 5, 2 + R(i + 8) * 4); }
};
const ballast = (g: G, w: number, h: number) => {
  g.fillStyle = '#3a3f45'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { g.fillStyle = ['#4a5058', '#2e3339', '#5a6068', '#454a42'][i % 4];
    g.beginPath(); g.ellipse(R(i + 2) * w, R(i + 70) * h, 4 + R(i + 3) * 10, 3 + R(i + 6) * 6, R(i) * 3, 0, 7); g.fill(); }
};
const nightSky = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1830'); gr.addColorStop(0.6, '#16304f'); gr.addColorStop(1, '#2a4a66');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + R(i) * 0.65})`; g.beginPath(); g.arc(R(i + 4) * w, R(i + 30) * h * 0.8, 1 + R(i + 8) * 2.2, 0, 7); g.fill(); }
  g.fillStyle = '#f7ecc8'; g.beginPath(); g.arc(w * 0.82, h * 0.2, w * 0.045, 0, 7); g.fill();
  g.fillStyle = '#16304f'; g.beginPath(); g.arc(w * 0.845, h * 0.185, w * 0.04, 0, 7); g.fill();
};
const dawnSky = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a6a9a'); gr.addColorStop(0.55, '#e8a05a'); gr.addColorStop(1, '#f7d98a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff0bc'; g.beginPath(); g.arc(w * 0.78, h * 0.62, w * 0.055, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 7; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.45, s = 30 + R(i + 7) * 60;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
/** schedule board: mode crossed = one row erased/crossed in red; empty = framed blank row (ending) */
const schedule = (mode: 'crossed' | 'empty') => (g: G, w: number, h: number) => {
  g.fillStyle = '#101c2a'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#f2c230'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
  g.fillStyle = '#f2c230'; g.font = `bold ${h * 0.11}px Georgia,serif`; g.textAlign = 'center';
  g.fillText('JADWAL KERETA', w / 2, h * 0.14);
  const rows: [string, string, string][] = [
    ['18.10', 'SENJA', 'PERON 1'], ['19.45', 'MALAM', 'PERON 1'],
    ['21.20', 'TERAKHIR', 'PERON 2'], ['', '', ''], ['05.30', 'PAGI', 'PERON 1'],
  ];
  g.textAlign = 'left';
  rows.forEach((r, i) => {
    const y = h * (0.27 + i * 0.145);
    if (i === 3) {
      if (mode === 'crossed') {
        g.fillStyle = 'rgba(240,230,200,.28)'; g.font = `bold ${h * 0.075}px monospace`;
        g.fillText('23.59   ? ? ? ? ?', w * 0.08, y);
        g.strokeStyle = '#e83a2a'; g.lineWidth = 9; g.beginPath();
        g.moveTo(w * 0.05, y - h * 0.045); g.lineTo(w * 0.95, y + h * 0.02); g.stroke();
        g.fillStyle = '#e83a2a'; g.font = `bold ${h * 0.07}px Georgia,serif`; g.textAlign = 'right';
        g.fillText('TIDAK ADA', w * 0.95, y - h * 0.055); g.textAlign = 'left';
      } else {
        g.strokeStyle = '#f2c230'; g.lineWidth = 6; g.strokeRect(w * 0.06, y - h * 0.075, w * 0.88, h * 0.115);
        g.fillStyle = '#ffe9a8'; g.font = `bold ${h * 0.06}px Georgia,serif`; g.textAlign = 'center';
        g.fillText('— baris kosong —', w / 2, y + h * 0.005); g.textAlign = 'left';
      }
      return;
    }
    g.fillStyle = '#e8f4ff'; g.font = `bold ${h * 0.078}px monospace`;
    g.fillText(r[0], w * 0.07, y); g.fillText(r[1], w * 0.33, y);
    g.fillStyle = '#8fd4a8'; g.textAlign = 'right'; g.fillText(r[2], w * 0.94, y); g.textAlign = 'left';
    g.strokeStyle = 'rgba(160,190,220,.3)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(w * 0.06, y + h * 0.045); g.lineTo(w * 0.94, y + h * 0.045); g.stroke();
  });
};
const strata = (g: G, w: number, h: number) => {
  const bands: [number, string][] = [[0, '#6a6a66'], [0.1, '#c98d4e'], [0.38, '#e0aa62'], [0.58, '#d98a4a'], [0.78, '#a89478'], [1, '#7f7466']];
  for (let i = 0; i < bands.length - 1; i++) { g.fillStyle = bands[i][1]; g.beginPath(); g.moveTo(0, bands[i][0] * h);
    for (let x = 0; x <= w; x += 64) g.lineTo(x, bands[i][0] * h + Math.sin(x / 140 + i * 2) * h * 0.02);
    g.lineTo(w, bands[i + 1][0] * h + 26); g.lineTo(0, bands[i + 1][0] * h + 26); g.closePath(); g.fill(); }
  for (let i = 0; i < 380; i++) { g.fillStyle = `rgba(90,58,30,${0.25 + R(i) * 0.5})`;
    g.beginPath(); g.ellipse(R(i + 31) * w, R(i + 11) * h, 2 + R(i + 4) * 9, 1.5 + R(i + 6) * 5, R(i) * 3, 0, 7); g.fill(); }
};
const planks = (base: string, dark: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const pw = w / 9;
  for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? dark : base; g.fillRect(i * pw, 0, pw, h);
    g.strokeStyle = 'rgba(30,20,12,.55)'; g.lineWidth = 4; g.strokeRect(i * pw, 0, pw, h);
    for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(40,26,14,${0.14 + R(i * 7 + k) * 0.2})`; g.lineWidth = 2;
      g.beginPath(); g.moveTo(i * pw + R(k + i) * pw, 0); g.lineTo(i * pw + R(k + i + 9) * pw, h); g.stroke(); } }
  g.fillStyle = 'rgba(20,14,8,.5)'; g.fillRect(0, h * 0.06, w, h * 0.035); g.fillRect(0, h * 0.9, w, h * 0.035);
};

// ---------- shared props ----------
const Clock: React.FC<{p: V; s?: number}> = ({p, s = 0.32}) => (<group position={p}>
  <C c="#f4f1e6" p={[0, 0, 0]} s={[s, 0.06, s]} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#16222e" p={[0, 0, 0.035]} s={s} />
  {Array.from({length: 12}, (_, i) => <B key={i} c="#16222e"
    p={[Math.sin(i * Math.PI / 6) * s * 0.82, Math.cos(i * Math.PI / 6) * s * 0.82, 0.045]} s={[0.022, 0.055, 0.012]} r={[0, 0, -i * Math.PI / 6]} />)}
  <B c="#16222e" p={[0, s * 0.3, 0.05]} s={[0.03, s * 0.66, 0.014]} r={[0, 0, -0.12]} />
  <B c="#c22a2a" p={[s * 0.34, -s * 0.1, 0.05]} s={[0.022, s * 0.78, 0.014]} r={[0, 0, 1.85]} />
</group>);
const LampPost: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <C c="#1e2c38" p={[0, 1.35, 0]} s={[0.05, 2.7, 0.05]} />
  <C c="#1e2c38" p={[0, 0.12, 0]} s={[0.16, 0.24, 0.16]} />
  <Cone c="#24365e" p={[0, 2.88, 0]} s={[0.34, 0.3, 0.34]} />
  <Glow c="#ffd98a" p={[0, 2.68, 0]} s={0.17} />
</group>);
const Bench: React.FC<{p: V; r?: number}> = ({p, r = 0}) => (<group position={p} rotation={[0, r, 0]}>
  {[0.42, 0.72, 0.98].map((y, i) => <B key={i} c="#7a4a2a" p={[0, y, i === 0 ? 0 : -0.24]} s={[1.7, 0.07, i === 0 ? 0.5 : 0.16]} />)}
  {[-0.72, 0.72].map((x) => <group key={x}>
    <B c="#24303a" p={[x, 0.21, 0.14]} s={[0.08, 0.42, 0.08]} /><B c="#24303a" p={[x, 0.5, -0.24]} s={[0.08, 1.0, 0.08]} />
  </group>)}
</group>);
const Suitcase: React.FC<{p: V; c?: string; r?: number; s?: number}> = ({p, c = '#a8382e', r = 0, s = 1}) => (<group position={p} rotation={[0, r, 0]} scale={[s, s, s]}>
  <B c={c} p={[0, 0.3, 0]} s={[0.62, 0.6, 0.24]} />
  <B c="#5a3420" p={[-0.18, 0.3, 0.13]} s={[0.09, 0.62, 0.03]} /><B c="#5a3420" p={[0.18, 0.3, 0.13]} s={[0.09, 0.62, 0.03]} />
  <Tor c="#3a2c1c" p={[0, 0.66, 0]} s={0.13} />
  <Sign text="PERGI" p={[0, 0.32, 0.145]} w={0.3} h={0.14} bg="#f4ead6" fg="#a8382e" />
</group>);
const Crate: React.FC<{p: V; r?: number; s?: number; open?: boolean; label?: string}> = ({p, r = 0, s = 1, open, label}) => (<group position={p} rotation={[0, r, 0]} scale={[s, s, s]}>
  <Tex id={`crate${label ?? ''}${open ? 'o' : ''}`} p={[0, 0.34, 0.31]} s={[0.84, 0.68]} draw={planks('#a8875e', '#97754e')} />
  <B c="#8a6a45" p={[0, 0.34, 0]} s={[0.84, 0.68, 0.6]} />
  {[-0.4, 0.4].map((x) => <B key={x} c="#6a5138" p={[x, 0.34, 0.32]} s={[0.09, 0.7, 0.04]} />)}
  <B c="#6a5138" p={[0, 0.66, 0.32]} s={[0.86, 0.09, 0.04]} /><B c="#6a5138" p={[0, 0.04, 0.32]} s={[0.86, 0.09, 0.04]} />
  {open ? <group>
    <B c="#97754e" p={[0, 0.86, -0.42]} s={[0.84, 0.07, 0.62]} r={[-1.05, 0, 0]} />
    <Glow c="#ffe9a8" p={[0, 0.74, 0]} s={0.2} />
    {[[-0.2, 0.72, 0.08], [0.16, 0.74, -0.05], [0, 0.8, 0.14]].map(([x, y, z], i) =>
      <B key={i} c={i % 2 ? '#d8a83a' : '#f2c230'} p={[x, y, z]} s={[0.3, 0.09, 0.15]} r={[0, i * 0.5, 0]} />)}
    {Array.from({length: 8}, (_, i) => <Glow key={i} c="#fff3b0" p={[-0.3 + R(i + 3) * 0.6, 0.85 + R(i + 8) * 0.35, 0.15]} s={0.035} />)}
  </group> : <B c="#97754e" p={[0, 0.7, 0]} s={[0.88, 0.07, 0.64]} />}
  {label ? <Sign text={label} p={[0, 0.36, 0.345]} w={0.56} h={0.2} bg="#f4ead6" fg="#7a2018" /> : null}
</group>);
const Flag: React.FC<{p: V; t?: number}> = ({p, t = 0}) => (<group position={p}>
  <C c="#5a4028" p={[0, 0.75, 0]} s={[0.028, 1.5, 0.028]} />
  <B c="#c01a12" p={[0.3, 1.32, 0]} s={[0.58, 0.36, 0.03]} r={[0, Math.sin(t * 9) * 0.22, Math.sin(t * 7) * 0.08]} />
  <B c="#f4ead6" p={[0.3, 1.32, 0.02]} s={[0.58, 0.09, 0.032]} r={[0, Math.sin(t * 9) * 0.22, Math.sin(t * 7) * 0.08]} />
</group>);
const Lantern: React.FC<{p: V}> = ({p}) => (<group position={p}>
  <Tor c="#2a2e34" p={[0, 0.34, 0]} s={0.09} />
  <B c="#2a2e34" p={[0, 0.26, 0]} s={[0.2, 0.05, 0.2]} /><B c="#2a2e34" p={[0, -0.02, 0]} s={[0.22, 0.06, 0.22]} />
  <Glow c="#ffca6a" p={[0, 0.12, 0]} s={0.11} />
</group>);
const Signal: React.FC<{p: V; mode: 'red' | 'off' | 'green'}> = ({p, mode}) => (<group position={p}>
  <C c="#39424a" p={[0, 1.1, 0]} s={[0.055, 2.2, 0.055]} />
  <B c="#16222e" p={[0, 2.35, 0]} s={[0.34, 0.78, 0.22]} />
  <Glow c={mode === 'red' ? '#ff3524' : '#4a2020'} p={[0, 2.55, 0.13]} s={0.095} />
  <Glow c={mode === 'green' ? '#2ee86a' : '#1e3a28'} p={[0, 2.16, 0.13]} s={0.095} />
  <Sign text="SINYAL" p={[0, 1.78, 0.1]} w={0.52} h={0.2} bg="#f4ead6" fg="#16222e" />
  <B c="#f2c230" p={[0, 0.06, 0]} s={[0.4, 0.12, 0.4]} />
</group>);
const Tracks: React.FC<{z?: number; rusty?: boolean; y?: number}> = ({z = -1.6, rusty, y = 0}) => (<group position={[0, y, z]}>
  <Tex id={`ballast${z}`} p={[0, 0.015, 0]} s={[13, 1.7]} r={[-Math.PI / 2, 0, 0]} draw={ballast} />
  {Array.from({length: 21}, (_, i) => <B key={i} c={rusty ? '#5a4632' : '#4a3420'} p={[-5 + i * 0.5, 0.05, 0]} s={[0.3, 0.07, 1.25]} r={[0, rusty ? (R(i) - 0.5) * 0.14 : 0, 0]} />)}
  {[-0.42, 0.42].map((dz) => <B key={dz} c={rusty ? '#8a5a3a' : '#9aa4ae'} p={[0, 0.12, dz]} s={[13, 0.09, 0.09]} />)}
  {rusty ? Array.from({length: 26}, (_, i) => <Cone key={i} c={i % 3 ? '#4a7a42' : '#5f8f4e'}
    p={[-4.6 + R(i + 5) * 9.2, 0.2, (R(i + 9) - 0.5) * 1.3]} s={[0.09, 0.34 + R(i) * 0.25, 0.09]} r={[(R(i + 2) - 0.5) * 0.5, 0, (R(i + 4) - 0.5) * 0.5]} />) : null}
</group>);
const Wheel: React.FC<{p: V; r?: number}> = ({p, r = 0.42}) => (<group position={p}>
  <C c="#22262c" p={[0, 0, 0]} s={[r, 0.14, r]} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#a81f18" p={[0, 0, 0.08]} s={r * 0.92} />
  {[0, 1.05, 2.1].map((a) => <B key={a} c="#707a84" p={[0, 0, 0.09]} s={[r * 1.7, 0.055, 0.04]} r={[0, 0, a]} />)}
  <Glow c="#f2c230" p={[0, 0, 0.1]} s={r * 0.2} />
</group>);
const Steam: React.FC<{p: V; t: number; n?: number}> = ({p, t, n = 7}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => { const u = (t * 0.55 + i / n) % 1;
    return <mesh key={i} position={[u * 0.8 - 0.15, u * 1.0, 0]} scale={[0.13 + u * 0.26, 0.1 + u * 0.2, 0.13 + u * 0.24]}>
      <sphereGeometry args={[1, 16, 12]} />
      <meshBasicMaterial color="#e8eef4" transparent opacity={0.5 - u * 0.28} depthWrite={false} />
    </mesh>; })}
</group>);
const Loco: React.FC<{x?: number; t?: number; lamp?: boolean}> = ({x = 0.7, t = 0, lamp = true}) => (<group position={[x, 0, -1.62]}>
  {/* boiler along x, front (headlamp + chimney) to the LEFT, cab to the right */}
  <C c="#173a32" p={[-0.55, 1.28, 0]} s={[0.62, 2.5, 0.62]} r={[0, 0, Math.PI / 2]} />
  <C c="#2a4a42" p={[-1.82, 1.28, 0]} s={[0.64, 0.18, 0.64]} r={[0, 0, Math.PI / 2]} />
  {[-1.3, -0.55, 0.2].map((bx) => <Tor key={bx} c="#8a6a2a" p={[bx, 1.28, 0]} s={0.63} r={[0, Math.PI / 2, 0]} />)}
  <C c="#22262c" p={[-1.45, 2.12, 0]} s={[0.17, 0.55, 0.17]} />
  <Cone c="#22262c" p={[-1.45, 2.48, 0]} s={[0.3, 0.26, 0.3]} />
  <S c="#c9a84a" p={[-0.55, 1.98, 0]} s={[0.26, 0.22, 0.26]} />
  <C c="#8a94a0" p={[0.05, 2.02, 0]} s={[0.09, 0.4, 0.09]} />
  {/* cab */}
  <B c="#17302a" p={[1.35, 1.5, 0]} s={[1.15, 1.95, 1.15]} />
  <B c="#0f2420" p={[1.35, 2.56, 0]} s={[1.4, 0.16, 1.4]} />
  <B c="#ffd98a" p={[1.22, 1.92, 0.59]} s={[0.62, 0.62, 0.04]} />
  <B c="#24365e" p={[1.22, 1.92, 0.62]} s={[0.07, 0.62, 0.03]} />
  <Sign text="LOKO 7" p={[1.35, 1.05, 0.6]} w={0.85} h={0.3} bg="#c22a2a" fg="#fff4d6" />
  {/* frame, cowcatcher, wheels */}
  <B c="#8a2018" p={[0, 0.62, 0]} s={[4.3, 0.24, 1.05]} />
  <Cone c="#c22a2a" p={[-2.25, 0.42, 0]} s={[0.55, 0.8, 0.5]} r={[0, 0, 1.15]} />
  <Wheel p={[-1.55, 0.42, 0.42]} r={0.42} /><Wheel p={[-0.45, 0.52, 0.42]} r={0.52} />
  <Wheel p={[0.75, 0.52, 0.42]} r={0.52} /><Wheel p={[1.65, 0.42, 0.42]} r={0.42} />
  <B c="#8a94a0" p={[0.15, 0.52, 0.56]} s={[2.3, 0.09, 0.05]} />
  {/* headlamp + beam through fog */}
  <B c="#22262c" p={[-1.98, 1.72, 0]} s={[0.3, 0.42, 0.42]} />
  {lamp ? <group>
    <Glow c="#fff3b0" p={[-2.16, 1.72, 0]} s={0.24} />
    <Glass p={[-2.85, 1.45, 0.25]} s={[1.5, 0.85, 0.85]} o={0.13} c="#ffe9a8" r={[0, 0.25, 0.32]} />
  </group> : null}
  <Steam p={[-1.45, 2.6, 0]} t={t} />
</group>);
const Wagon: React.FC<{x?: number; open?: boolean; t?: number}> = ({x = 0.4, open, t = 0}) => (<group position={[x, 0, -1.62]}>
  <Tex id="wagonSide" p={[0, 1.62, 0.56]} s={[3.9, 1.85]} draw={planks('#3d4a52', '#33404a')} />
  <B c="#2c363e" p={[0, 1.62, 0]} s={[3.9, 1.85, 1.1]} />
  <B c="#22262c" p={[0, 2.66, 0]} s={[4.15, 0.2, 1.35]} />
  <B c="#8a2018" p={[0, 0.62, 0]} s={[4.1, 0.24, 1.05]} />
  <Wheel p={[-1.5, 0.45, 0.42]} r={0.45} /><Wheel p={[1.5, 0.45, 0.42]} r={0.45} />
  {open ? <group>
    <B c="#0d141c" p={[-0.35, 1.58, 0.58]} s={[1.7, 1.6, 0.06]} />
    <Crate p={[-0.75, 0.78, 0.62]} s={0.95} label="TANPA SURAT" />
    <Crate p={[0.12, 0.78, 0.6]} s={0.8} r={0.15} />
    <Crate p={[-0.4, 1.5, 0.58]} s={0.72} r={-0.1} />
    <B c="#4a5a66" p={[1.05, 1.58, 0.62]} s={[1.05, 1.7, 0.09]} r={[0, 0.5, 0]} />
  </group> : <group>
    <B c="#46545e" p={[0, 1.58, 0.58]} s={[1.5, 1.65, 0.07]} />
    <B c="#22262c" p={[0, 1.58, 0.63]} s={[0.08, 1.65, 0.04]} />
    <Sign text="GERBONG BARANG" p={[0, 2.32, 0.6]} w={1.9} h={0.34} bg="#16222e" fg="#ffe9a8" />
    <Sign text="TANPA JENDELA" p={[-1.35, 1.15, 0.6]} w={1.05} h={0.3} bg="#7a2018" fg="#fff4d6" r={[0, 0, -0.06]} />
  </group>}
  <Steam p={[-1.9, 0.5, 0.4]} t={t + 0.4} n={4} />
</group>);
const Fog: React.FC<{t: number; strong?: boolean}> = ({t, strong}) => (<group>
  {Array.from({length: strong ? 10 : 6}, (_, i) =>
    <mesh key={i} position={[-4 + ((R(i + 7) * 8 + t * (0.5 + R(i) * 0.7)) % 8), 0.45 + R(i + 3) * 1.25, -2.35 + R(i + 11) * 1.8]}
      scale={[1.5 + R(i + 5) * 1.4, 0.32 + R(i + 6) * 0.3, 0.55]}>
      <sphereGeometry args={[1, 18, 12]} />
      <meshBasicMaterial color="#cfe0ee" transparent opacity={strong ? 0.1 : 0.065} depthWrite={false} />
    </mesh>)}
</group>);

// ---------- station base (facade + canopy + platform + tracks) ----------
type BaseProps = {board?: 'crossed' | 'empty' | 'none'; dawn?: boolean; dark?: boolean; rusty?: boolean; fgTrack?: boolean};
const StationBase: React.FC<BaseProps> = ({board = 'crossed', dawn, dark, rusty, fgTrack}) => (<group>
  <Tex id={dawn ? 'dawnSky' : 'nightSky'} p={[0, 4.6, -3.62]} s={[15, 3.4]} draw={dawn ? dawnSky : nightSky} basic />
  <Tex id="facade" p={[0, 2.0, -3.45]} s={[12.5, 4.0]} draw={facade} />
  {/* canopy roof on pillars */}
  <B c="#17334a" p={[0, 3.62, -2.35]} s={[11, 0.18, 2.5]} r={[0.1, 0, 0]} />
  <B c="#c22a2a" p={[0, 3.48, -1.18]} s={[11, 0.14, 0.1]} />
  {[-3.4, -2.05, 2.05, 3.4].map((x) => <C key={x} c="#24365e" p={[x, 1.72, -1.25]} s={[0.07, 3.45, 0.07]} />)}
  <Sign text="STASIUN" p={[0, 3.98, -3.38]} w={2.3} h={0.52} bg="#12263f" fg="#ffe9a8" />
  {/* schedule board (giant, story-carrying) */}
  {board !== 'none' ? <group>
    <B c="#5a4028" p={[0.25, 2.0, -3.34]} s={[3.15, 2.25, 0.12]} />
    <Tex id={`sched-${board}`} p={[0.25, 2.0, -3.26]} s={[2.95, 2.05]} draw={schedule(board)} basic />
  </group> : null}
  <Clock p={[-2.35, 2.95, -3.32]} s={0.36} />
  <Sign text="PERON 1" p={[-2.35, 2.28, -3.36]} w={1.05} h={0.36} bg="#1f5f2e" fg="#eaffea" />
  <Sign text="PERON 2 →" p={[2.7, 2.95, -3.36]} w={1.15} h={0.36} bg="#1f5f2e" fg="#eaffea" />
  {/* ticket window + waiting room (left / right of the board) */}
  <group position={[-3.15, 0, -3.3]}>
    <B c="#0f2233" p={[0, 1.55, 0]} s={[1.35, 1.5, 0.1]} />
    <B c={dark ? '#1a2c3a' : '#ffd98a'} p={[0, 1.62, 0.06]} s={[1.1, 1.15, 0.04]} />
    {[-0.36, 0, 0.36].map((x) => <B key={x} c="#39424a" p={[x, 1.62, 0.1]} s={[0.05, 1.15, 0.03]} />)}
    <B c="#5a4028" p={[0, 0.95, 0.22]} s={[1.5, 0.09, 0.45]} />
    <Sign text="LOKET" p={[0, 2.52, 0.08]} w={1.0} h={0.34} />
    {dark ? <Sign text="TUTUP" p={[0, 1.62, 0.14]} w={0.85} h={0.34} bg="#7a2018" fg="#fff4d6" r={[0, 0, -0.08]} /> : null}
  </group>
  <group position={[3.25, 0, -3.3]}>
    <B c="#0f2233" p={[0, 1.45, 0]} s={[1.5, 2.1, 0.1]} />
    <B c={dark ? '#14242f' : '#ffe0a0'} p={[0, 1.55, 0.06]} s={[1.24, 1.8, 0.04]} />
    <B c="#39424a" p={[0, 1.55, 0.1]} s={[0.06, 1.8, 0.03]} /><B c="#39424a" p={[0, 1.55, 0.1]} s={[1.24, 0.06, 0.03]} />
    <Sign text="RUANG TUNGGU" p={[0, 2.72, 0.08]} w={1.55} h={0.34} />
  </group>
  <Sign text="DILARANG|MENYEBERANG REL" p={[-2.5, 1.15, -3.36]} w={1.05} h={0.62} bg="#f4ead6" fg="#7a2018" />
  <Sign text="HATI-HATI|KERETA LEWAT" p={[2.55, 1.2, -3.36]} w={1.05} h={0.62} bg="#f2c230" fg="#3a2c10" />
  {/* platform + yellow safety line + tracks */}
  <Tex id="platform" p={[0, 0.012, 0.9]} s={[12.5, 4.6]} r={[-Math.PI / 2, 0, 0]} draw={platformTiles} />
  <B c="#f2c230" p={[0, 0.03, -0.62]} s={[12.5, 0.025, 0.16]} />
  <B c="#e8e8e8" p={[0, 0.03, -0.38]} s={[12.5, 0.025, 0.07]} />
  <Tracks z={-1.62} rusty={rusty} />
  {fgTrack ? <Tracks z={0.42} /> : null}
  <LampPost p={[-2.15, 0, -0.95]} /><LampPost p={[2.3, 0, -0.95]} />
  <Bench p={[-1.95, 0, -2.75]} /><Bench p={[2.15, 0, -2.75]} />
  <Suitcase p={[-2.85, 0, -2.35]} c="#2e6da8" r={0.3} />
  <Suitcase p={[2.95, 0, -2.3]} c="#7a4a8a" r={-0.25} s={0.85} />
  {Array.from({length: 14}, (_, i) => <Rock key={i} c="#5a6068" p={[-4.4 + R(i + 21) * 8.8, 0.05, -2.5 + R(i + 31) * 0.5]} s={0.06 + R(i) * 0.07} />)}
</group>);

const Sparks: React.FC<{p: V; t: number}> = ({p, t}) => (<group position={p}>
  {Array.from({length: 22}, (_, i) => { const u = (t * 1.6 + R(i + 4)) % 1;
    return <Glow key={i} c={i % 3 ? '#ffb03a' : '#fff3b0'}
      p={[(R(i + 8) - 0.5) * 2.4 * u, 0.12 + Math.sin(u * Math.PI) * (0.25 + R(i + 2) * 0.4), 0.15 + R(i + 6) * 0.3]} s={0.035 + (1 - u) * 0.03} />; })}
  <Glow c="#ff8a2a" p={[0, 0.16, 0.2]} s={0.22} />
</group>);

// switch cutaway: strata block, diverging rails on top, lever + labels
const WeselSet: React.FC<{t: number}> = ({t}) => (<group>
  <Tex id="weselSky" p={[0, 3.4, -3.6]} s={[15, 4.6]} draw={nightSky} basic />
  <Tex id="weselStrata" p={[0, -0.6, -0.75]} s={[9.5, 2.5]} draw={strata} />
  <B c="#4a5058" p={[0, 0.06, -0.75]} s={[9.5, 0.14, 1.5]} />
  <Tex id="weselPlatform" p={[0, 0.012, 1.15]} s={[12.5, 2.6]} r={[-Math.PI / 2, 0, 0]} draw={platformTiles} />
  {/* main line straight, dead line diverging to the right-back */}
  <Tracks z={-0.55} y={0.13} />
  <group position={[1.15, 0.13, -0.55]} rotation={[0, -0.32, 0]}>
    {Array.from({length: 9}, (_, i) => <B key={i} c="#5a4632" p={[0.4 + i * 0.5, 0.05, 0]} s={[0.3, 0.07, 1.25]} />)}
    {[-0.42, 0.42].map((dz) => <B key={dz} c="#8a5a3a" p={[2.4, 0.12, dz]} s={[4.6, 0.09, 0.09]} />)}
    {Array.from({length: 12}, (_, i) => <Cone key={i} c="#4a7a42" p={[0.6 + R(i + 5) * 3.8, 0.22, (R(i + 9) - 0.5) * 1.2]} s={[0.09, 0.36, 0.09]} />)}
  </group>
  <Sign text="JALUR UTAMA" p={[-1.02, 1.62, -1.15]} w={1.1} h={0.36} bg="#1f5f2e" fg="#eaffea" />
  <Sign text="JALUR MATI" p={[1.5, 1.45, -1.5]} w={1.15} h={0.38} bg="#7a2018" fg="#fff4d6" r={[0, -0.3, 0]} />
  <Sign text="ILUSTRASI WESEL" p={[0, 2.55, -1.6]} w={2.1} h={0.46} bg="#12263f" fg="#ffe9a8" />
  {/* lever the officer locks */}
  <group position={[-0.5, 0, 0.35]}>
    <B c="#39424a" p={[0, 0.14, 0]} s={[0.55, 0.28, 0.55]} />
    <C c="#8a94a0" p={[0.12, 0.55, 0]} s={[0.04, 0.85, 0.04]} r={[0, 0, -0.55 - ss(t) * 0.5]} />
    <Glow c="#d8261c" p={[0.34 + ss(t) * 0.26, 0.9 - ss(t) * 0.16, 0]} s={0.09} />
    <Tor c="#f2c230" p={[0.05, 0.32, 0.3]} s={0.13} />
    <Sign text="WESEL" p={[0, 0.62, 0.32]} w={0.62} h={0.24} bg="#f2c230" fg="#3a2c10" />
  </group>
  <Signal p={[-2.9, 0, -0.15]} mode="green" />
  <LampPost p={[2.6, 0, 0.15]} />
  <Crate p={[-1.9, 0, 0.55]} s={0.9} label="TANPA SURAT" />
  <Fog t={t} />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'henti':
      return <group><StationBase /><Loco x={1.05} t={t} /><Flag p={[-0.35, 0, 0.3]} t={t} />
        <Lantern p={[-1.05, 0.05, 0.55]} /><Signal p={[2.75, 0, -0.7]} mode="red" /><Fog t={t} /></group>;
    case 'papan':
      return <group><StationBase /><Flag p={[-0.48, 0, 0.05]} t={t} /><Lantern p={[-1.45, 0.05, 0.35]} /><Fog t={t} /></group>;
    case 'kabut':
      return <group><StationBase board="none" dark /><Loco x={2.3} t={t} /><Signal p={[1.55, 0, -0.55]} mode="red" />
        <Glow c="#fff3b0" p={[1.05, 1.62, -1.55]} s={0.3} />
        <Glass p={[0.35, 1.35, -1.3]} s={[1.7, 0.9, 0.9]} o={0.14} c="#ffe9a8" r={[0, 0.2, 0.3]} />
        <Lantern p={[-2.15, 0.05, 0.4]} /><Fog t={t} strong /></group>;
    case 'tidur':
      return <group><StationBase dark /><Bench p={[-0.45, 0, -0.85]} /><Suitcase p={[0.55, 0, -0.55]} r={0.2} />
        <Lantern p={[-1.35, 0.05, -0.3]} /><Fog t={t} /></group>;
    case 'jalur':
      return <group><StationBase board="none" dark rusty />
        <Sign text="JALUR MATI" p={[1.7, 1.5, -1.15]} w={1.6} h={0.44} bg="#7a2018" fg="#fff4d6" r={[0, -0.15, 0.04]} />
        <C c="#39424a" p={[1.7, 0.65, -1.2]} s={[0.05, 1.3, 0.05]} />
        <Glow c="#fff3b0" p={[3.6, 1.55, -1.62]} s={0.3} /><Steam p={[3.3, 2.1, -1.62]} t={t} />
        <Lantern p={[-1.25, 0.05, 0.4]} /><Fog t={t} strong /></group>;
    case 'lari': {
      const px = -1.9 + 3.4 * ss(t);
      return <group><StationBase dark /><Bench p={[1.35, 0, -1.1]} /><Suitcase p={[2.05, 0, -0.75]} s={0.9} />
        <Flag p={[px + 0.42, 0, 0.3]} t={t} /><Lantern p={[px - 0.45, 0.35, 0.45]} /><Fog t={t} /></group>; }
    case 'rel':
      return <group><StationBase fgTrack /><Loco x={0.55} t={t} /><Flag p={[0.25, 0, 0.42]} t={t} />
        <Lantern p={[-0.55, 0.05, 0.7]} /><Fog t={t} /></group>;
    case 'rem': {
      const lx = 2.0 - 1.25 * ss(t);
      return <group><StationBase /><Loco x={lx} t={t} /><Flag p={[-1.08, 0, 0.35]} t={t} />
        <Sparks p={[lx - 0.6, 0.05, -1.15]} t={t} /><Steam p={[lx - 1.6, 0.35, -1.1]} t={t + 0.3} n={6} /><Fog t={t} /></group>; }
    case 'masinis':
      return <group><StationBase /><Loco x={0.85} t={t} /><Flag p={[-0.48, 0, 0.28]} t={t} />
        <Lantern p={[-1.45, 0.05, 0.5]} /><Fog t={t} /></group>;
    case 'penumpang':
      return <group><StationBase /><Wagon x={0.35} t={t} /><Suitcase p={[-0.35, 0, 0.72]} s={1.25} />
        <Suitcase p={[0.35, 0, 0.55]} c="#2e6da8" s={0.8} r={0.4} /><Lantern p={[1.7, 0.05, 0.4]} /><Fog t={t} /></group>;
    case 'gelap':
      return <group><StationBase /><Wagon x={0.55} open t={t} />
        <Crate p={[-1.85, 0, -0.35]} s={0.9} label="TANPA SURAT" /><Fog t={t} /></group>;
    case 'peti':
      return <group><StationBase board="none" dark />
        <Crate p={[0.15, 0, -0.25]} s={1.3} label="TANPA SURAT" />
        <Crate p={[1.15, 0, -0.55]} s={0.95} r={0.25} /><Crate p={[0.35, 0.92, -0.4]} s={0.85} r={-0.12} />
        <Lantern p={[-0.35, 0.05, 0.55]} /><Flag p={[-1.45, 0, 0.3]} t={t} /><Fog t={t} /></group>;
    case 'hapus': {
      const wx = 2.6 - 3.4 * t;
      return <group><StationBase /><Wagon x={wx} t={t} /><Signal p={[1.95, 0, -0.45]} mode="off" />
        <Flag p={[-0.72, 0, 0.2]} t={t} /><Fog t={t} strong /></group>; }
    case 'wesel':
      return <WeselSet t={t} />;
    case 'buka':
      return <group><StationBase /><Wagon x={1.9} open t={t} />
        <Crate p={[0, 0, -0.2]} s={1.25} open label="TANPA SURAT" />
        <Crate p={[-1.75, 0, -0.5]} s={0.85} r={0.2} /><Lantern p={[0.85, 0.05, 0.55]} />
        <Flag p={[-0.68, 0, 0.25]} t={t} /><Fog t={t} /></group>;
    case 'akhir':
      return <group><StationBase board="empty" dawn /><Loco x={4.3} t={t} /><Signal p={[2.4, 0, -0.6]} mode="green" />
        <Suitcase p={[0.8, 0, 0.55]} s={0.95} /></group>;
    default:
      return <StationBase />;
  }
};
export const SetAfter: React.FC<P> = () => null;
