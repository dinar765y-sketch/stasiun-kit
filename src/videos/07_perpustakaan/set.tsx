// Set: one shared room (back wall z=-3.5) redressed per shot — grand library: towering shelves,
// tall windows + light shafts, rolling ladder, loan desk, catalogue cabinet, green reading lamps.
// Dense sets, one saturated colour family per shot (warm wood + deep teal day / blue night + green lamp),
// legible in-scene lettering. Kit primitives + canvas textures only. Furniture is visual-only (see solids.ts).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '07_perpustakaan/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.09, 10, 32);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const BOOK_COLS = ['#b3261e', '#1f5a52', '#c9a84a', '#2e5a8a', '#6a3a7a', '#a85a2a', '#2f7a4a', '#8a2a4a', '#d8c9a0', '#3a6a7a'];

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#17453f', fg = '#f2e3a0', r}) => {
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
const spines = (seed: number, night = false) => (g: G, w: number, h: number) => {
  g.fillStyle = night ? '#2a2118' : '#4a2f1c'; g.fillRect(0, 0, w, h);
  const rows = 7, rh = h / rows;
  for (let row = 0; row < rows; row++) {
    let x = 6; const y0 = row * rh;
    while (x < w - 20) {
      const bw = 26 + R(seed + row * 91 + x) * 34, bh = rh * (0.78 + R(seed + x * 3 + row) * 0.16);
      const col = BOOK_COLS[Math.floor(R(seed + x * 7 + row * 13) * BOOK_COLS.length)];
      g.fillStyle = col; g.globalAlpha = night ? 0.55 : 0.92;
      g.fillRect(x, y0 + rh - bh - 8, bw, bh); g.globalAlpha = 1;
      g.fillStyle = 'rgba(242,227,160,.85)';
      g.fillRect(x + 3, y0 + rh - bh + 6, bw - 6, 5); g.fillRect(x + 3, y0 + rh - 26, bw - 6, 4);
      g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + bw - 4, y0 + rh - bh - 8, 4, bh);
      x += bw + 3 + (R(seed + x + row * 7) > 0.93 ? 26 : 0);
    }
    g.fillStyle = night ? '#3a2a1a' : '#6a4526'; g.fillRect(0, y0 + rh - 9, w, 9);
    g.fillStyle = 'rgba(255,230,180,.35)'; g.fillRect(0, y0 + rh - 9, w, 2);
  }
};
const woodFloor = (night = false) => (g: G, w: number, h: number) => {
  const rows = 9, rh = h / rows;
  for (let row = 0; row < rows; row++) {
    g.fillStyle = night ? (row % 2 ? '#3d2c20' : '#463322') : (row % 2 ? '#8a5f36' : '#96693c');
    g.fillRect(0, row * rh, w, rh);
    for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(60,36,18,${0.12 + R(row * 40 + i) * 0.2})`; g.lineWidth = 2;
      g.beginPath(); const y = row * rh + R(i + row * 9) * rh; g.moveTo(0, y);
      g.bezierCurveTo(w * 0.3, y + 6 - R(i) * 12, w * 0.7, y - 6 + R(i + 3) * 12, w, y); g.stroke(); }
    g.fillStyle = 'rgba(40,24,12,.8)'; g.fillRect(0, row * rh, w, 3);
    const jx = R(row * 17) * w; g.fillRect(jx, row * rh, 4, rh);
  }
};
const wallPanel = (night = false) => (g: G, w: number, h: number) => {
  g.fillStyle = night ? '#1d2c4a' : '#1f5a52'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < 8; x++) { g.strokeStyle = night ? 'rgba(140,170,220,.25)' : 'rgba(242,227,160,.35)'; g.lineWidth = 4;
    g.strokeRect(x * w / 8 + 14, 18, w / 8 - 28, h * 0.62); }
  g.fillStyle = night ? '#2a2118' : '#5a3a22'; g.fillRect(0, h * 0.72, w, h * 0.28);
  g.fillStyle = '#c9a84a'; g.fillRect(0, h * 0.72, w, 6);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${R(i) * 0.14})`; g.beginPath();
    g.ellipse(R(i + 9) * w, R(i + 30) * h, 30 + R(i) * 80, 10 + R(i + 4) * 30, 0, 0, 7); g.fill(); }
};
const rugTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#7a2430'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c9a84a'; g.lineWidth = 10; g.strokeRect(26, 26, w - 52, h - 52);
  g.strokeStyle = '#2f6a62'; g.lineWidth = 6; g.strokeRect(58, 58, w - 116, h - 116);
  g.fillStyle = 'rgba(201,168,74,.8)';
  for (let x = 0; x < 7; x++) for (let y = 0; y < 5; y++) {
    g.save(); g.translate(w * (0.14 + x * 0.12), h * (0.16 + y * 0.17)); g.rotate(Math.PI / 4);
    g.fillRect(-16, -16, 32, 32); g.restore(); }
};
const windowTex = (night = false) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h);
  if (night) { gr.addColorStop(0, '#12244a'); gr.addColorStop(1, '#2c4a7e'); }
  else { gr.addColorStop(0, '#a8d4f2'); gr.addColorStop(0.6, '#dceef8'); gr.addColorStop(1, '#fff0bc'); }
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = night ? '#f2ecd8' : '#fff3b0'; g.beginPath(); g.arc(w * 0.7, h * 0.2, w * 0.11, 0, 7); g.fill();
  if (night) { g.fillStyle = '#fff'; for (let i = 0; i < 70; i++) g.fillRect(R(i + 3) * w, R(i + 40) * h * 0.8, 3, 3); }
  g.fillStyle = night ? '#0e1830' : '#5f849e';
  g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.35, h * 0.66); g.lineTo(w * 0.6, h); g.closePath(); g.fill();
  g.fillStyle = night ? '#122040' : '#7a9ab2';
  g.beginPath(); g.moveTo(w * 0.4, h); g.lineTo(w * 0.8, h * 0.6); g.lineTo(w, h); g.closePath(); g.fill();
};
const catalogCard = (g: G, w: number, h: number) => {
  g.fillStyle = '#f4ead2'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#8a6a45'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#b3261e'; g.fillRect(0, 0, w, h * 0.16);
  g.fillStyle = '#fff4d6'; g.font = `bold ${h * 0.105}px Georgia,serif`; g.textAlign = 'center';
  g.fillText('KARTU KATALOG', w / 2, h * 0.115);
  g.fillStyle = '#2a2118'; g.textAlign = 'left';
  g.font = `bold ${h * 0.09}px Georgia,serif`;
  g.fillText('JUDUL : KOTA YANG HILANG', w * 0.07, h * 0.36);
  g.font = `bold ${h * 0.115}px Georgia,serif`;
  g.fillText('RAK   : 7', w * 0.07, h * 0.55);
  g.fillStyle = '#b3261e';
  g.fillText('PENULIS : —', w * 0.07, h * 0.74);
  g.strokeStyle = 'rgba(90,70,45,.5)'; g.lineWidth = 3;
  [0.44, 0.63, 0.82].forEach((y) => { g.beginPath(); g.moveTo(w * 0.06, h * y); g.lineTo(w * 0.94, h * y); g.stroke(); });
  g.save(); g.translate(w * 0.8, h * 0.86); g.rotate(-0.18);
  g.strokeStyle = '#2e5a8a'; g.lineWidth = 5; g.strokeRect(-w * 0.13, -h * 0.055, w * 0.26, h * 0.11);
  g.fillStyle = '#2e5a8a'; g.font = `bold ${h * 0.07}px Arial`; g.textAlign = 'center'; g.fillText('DIPINJAM', 0, h * 0.025); g.restore();
};
const openBook = (written: boolean) => (g: G, w: number, h: number) => {
  g.fillStyle = '#5a2a3a'; g.fillRect(0, 0, w, h);
  const page = (x0: number) => { const gr = g.createLinearGradient(x0, 0, x0 + w * 0.46, 0);
    gr.addColorStop(0, '#e8dcc0'); gr.addColorStop(0.5, '#fbf4e0'); gr.addColorStop(1, '#e2d4b4');
    g.fillStyle = gr; g.fillRect(x0, h * 0.05, w * 0.46, h * 0.9); };
  page(w * 0.03); page(w * 0.51);
  g.fillStyle = 'rgba(90,60,30,.55)'; g.fillRect(w * 0.495, h * 0.05, w * 0.01, h * 0.9);
  if (written) {
    g.fillStyle = '#2a2118'; g.textAlign = 'center'; g.font = `bold ${h * 0.13}px Georgia,serif`;
    g.fillText('BAB 12', w * 0.74, h * 0.24);
    g.strokeStyle = 'rgba(30,30,60,.85)'; g.lineWidth = 4; g.lineCap = 'round';
    for (let side = 0; side < 2; side++) for (let ln = 0; ln < 9; ln++) {
      const y = h * (side ? 0.38 : 0.18) + ln * h * 0.068, x0 = w * (side ? 0.56 : 0.08);
      g.beginPath(); g.moveTo(x0, y);
      for (let x = 0; x <= w * 0.36; x += 18) g.lineTo(x0 + x, y + Math.sin(x * 0.22 + ln * 2 + side) * 4);
      g.stroke(); }
  } else {
    g.fillStyle = 'rgba(120,95,60,.5)'; g.textAlign = 'center'; g.font = `italic ${h * 0.07}px Georgia,serif`;
    g.fillText('— kosong —', w * 0.74, h * 0.52);
  }
};
const bookCover = (g: G, w: number, h: number) => {
  g.fillStyle = '#5a2a3a'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c9a84a'; g.lineWidth = 8; g.strokeRect(24, 24, w - 48, h - 48);
  g.fillStyle = '#f2e3a0'; g.textAlign = 'center';
  g.font = `bold ${h * 0.16}px Georgia,serif`;
  g.fillText('KOTA', w / 2, h * 0.34); g.fillText('YANG', w / 2, h * 0.52); g.fillText('HILANG', w / 2, h * 0.7);
  g.font = `${h * 0.07}px Georgia,serif`; g.fillText('— — —', w / 2, h * 0.86);
};
const drawerTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#5a3a22'; g.fillRect(0, 0, w, h);
  const cols = 4, rows = 5, cw = w / cols, ch = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    g.fillStyle = (x + y) % 2 ? '#6e482a' : '#654026'; g.fillRect(x * cw + 6, y * ch + 6, cw - 12, ch - 12);
    g.fillStyle = '#f4ead2'; g.fillRect(x * cw + cw * 0.24, y * ch + ch * 0.18, cw * 0.52, ch * 0.3);
    g.fillStyle = '#2a2118'; g.font = `bold ${ch * 0.2}px Arial`; g.textAlign = 'center';
    g.fillText('A–Z'[0] + String.fromCharCode(65 + ((x + y * 4) % 26)), x * cw + cw / 2, y * ch + ch * 0.4);
    g.strokeStyle = '#c9a84a'; g.lineWidth = 6; g.beginPath();
    g.arc(x * cw + cw / 2, y * ch + ch * 0.72, cw * 0.11, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  }
};
const posterBaca = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f2c230'); gr.addColorStop(1, '#e88a3a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#5a2a3a'; g.fillRect(w * 0.22, h * 0.42, w * 0.56, h * 0.4);
  g.fillStyle = '#fbf4e0'; g.fillRect(w * 0.26, h * 0.46, w * 0.22, h * 0.32); g.fillRect(w * 0.52, h * 0.46, w * 0.22, h * 0.32);
  g.fillStyle = '#17453f'; g.textAlign = 'center'; g.font = `bold ${h * 0.17}px Georgia,serif`;
  g.fillText('BACA', w / 2, h * 0.26);
  g.font = `bold ${h * 0.09}px Georgia,serif`; g.fillText('SATU BAB SEHARI', w / 2, h * 0.94);
  g.strokeStyle = '#3a2c1c'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
};

// ---------- shared props ----------
const GreenLamp: React.FC<{p: V; on?: boolean; s?: number}> = ({p, on = true, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#2a2e34" p={[0, 0.03, 0]} s={[0.13, 0.05, 0.13]} />
  <C c="#c9a84a" p={[0, 0.24, 0]} s={[0.022, 0.42, 0.022]} />
  <S c="#1f7a4a" p={[0, 0.48, 0]} s={[0.21, 0.11, 0.15]} />
  {on && <Glow c="#a8ffc9" p={[0, 0.42, 0.03]} s={0.075} />}
</group>);
const BookStack: React.FC<{p: V; n?: number; seed?: number}> = ({p, n = 3, seed = 0}) => (<group position={p}>
  {Array.from({length: n}, (_, i) => <group key={i} position={[0, 0.035 + i * 0.075, 0]} rotation={[0, (R(seed + i) - 0.5) * 0.5, 0]}>
    <B c={BOOK_COLS[(seed + i * 3) % BOOK_COLS.length]} p={[0, 0, 0]} s={[0.34, 0.07, 0.25]} />
    <B c="#f4ead2" p={[0.02, 0, 0]} s={[0.31, 0.055, 0.23]} />
  </group>)}
</group>);
const Clock: React.FC<{p: V; s?: number}> = ({p, s = 0.3}) => (<group position={p}>
  <C c="#f4f1e6" p={[0, 0, 0]} s={[s, 0.05, s]} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#5a3a22" p={[0, 0, 0.03]} s={s} />
  <B c="#222" p={[0, s * 0.32, 0.045]} s={[0.025, s * 0.68, 0.012]} r={[0, 0, -0.7]} />
  <B c="#222" p={[s * 0.2, s * 0.08, 0.045]} s={[0.02, s * 0.5, 0.012]} r={[0, 0, 1.9]} />
</group>);
const Plant: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (<group position={p} scale={[s, s, s]}>
  <C c="#a85a3a" p={[0, 0.16, 0]} s={[0.2, 0.32, 0.2]} /><C c="#5a4028" p={[0, 0.45, 0]} s={[0.035, 0.35, 0.035]} />
  {[[-0.16, 0.72, 0], [0.16, 0.78, 0.05], [0, 0.92, -0.05], [0.05, 0.66, 0.16]].map(([x, y, z], i) =>
    <S key={i} c={i % 2 ? '#2f7a4a' : '#3f945a'} p={[x, y, z]} s={[0.22, 0.17, 0.22]} />)}
</group>);
const Chair: React.FC<{p: V; r?: number}> = ({p, r = 0}) => (<group position={p} rotation={[0, r, 0]}>
  <B c="#6e482a" p={[0, 0.46, 0]} s={[0.46, 0.06, 0.44]} />
  {[-0.19, 0.19].map((dx) => [-0.18, 0.18].map((dz) => <C key={`${dx}${dz}`} c="#5a3a22" p={[dx, 0.23, dz]} s={[0.03, 0.46, 0.03]} />))}
  <B c="#6e482a" p={[0, 0.82, -0.21]} s={[0.46, 0.5, 0.05]} />
  <B c="#8a5f36" p={[0, 0.86, -0.18]} s={[0.38, 0.34, 0.03]} />
</group>);
const OpenBookProp: React.FC<{p: V; written?: boolean; flutter?: number}> = ({p, written, flutter = 0}) => (<group position={p} rotation={[-0.62, 0, 0]}>
  <B c="#5a2a3a" p={[0, -0.025, -0.02]} s={[1.0, 0.62, 0.045]} />
  <Tex id={written ? 'bookWritten' : 'bookBlank'} p={[0, 0.02, 0.012]} s={[0.96, 0.6]} r={[0, 0, flutter]} draw={openBook(!!written)} basic />
</group>);
const ClosedBookProp: React.FC<{p: V}> = ({p}) => (<group position={p} rotation={[-0.5, 0.15, 0]}>
  <B c="#5a2a3a" p={[0, 0, -0.03]} s={[0.62, 0.82, 0.09]} />
  <Tex id="bookCover" p={[0, 0, 0.02]} s={[0.58, 0.78]} draw={bookCover} basic />
</group>);

// ---------- room shell ----------
const ShelfBay: React.FC<{x: number; seed: number; night?: boolean; label: string}> = ({x, seed, night, label}) => (<group position={[x, 0, -3.32]}>
  <Tex id={`spines${seed}${night ? 'n' : ''}`} p={[0, 1.78, 0]} s={[1.62, 3.5]} draw={spines(seed, night)} />
  <B c={night ? '#33241a' : '#5a3a22'} p={[-0.85, 1.78, 0.06]} s={[0.09, 3.62, 0.3]} />
  <B c={night ? '#33241a' : '#5a3a22'} p={[0.85, 1.78, 0.06]} s={[0.09, 3.62, 0.3]} />
  <B c={night ? '#3d2b1e' : '#6e482a'} p={[0, 3.62, 0.06]} s={[1.82, 0.14, 0.34]} />
  <B c={night ? '#3d2b1e' : '#6e482a'} p={[0, 0.09, 0.06]} s={[1.82, 0.18, 0.34]} />
  <Sign text={label} p={[0, 3.38, 0.14]} w={0.78} h={0.24} bg="#17453f" fg="#f2e3a0" />
</group>);
const TallWindow: React.FC<{x: number; night?: boolean}> = ({x, night}) => (<group position={[x, 0, -3.4]}>
  <Tex id={night ? 'winNight' : 'winDay'} p={[0, 2.0, 0]} s={[0.95, 3.3]} draw={windowTex(night)} basic />
  <B c="#3a2c1c" p={[0, 3.7, 0.05]} s={[1.1, 0.12, 0.12]} /><B c="#3a2c1c" p={[0, 0.32, 0.05]} s={[1.1, 0.12, 0.12]} />
  <B c="#3a2c1c" p={[-0.52, 2.0, 0.05]} s={[0.1, 3.45, 0.12]} /><B c="#3a2c1c" p={[0.52, 2.0, 0.05]} s={[0.1, 3.45, 0.12]} />
  <B c="#3a2c1c" p={[0, 2.0, 0.06]} s={[0.06, 3.3, 0.06]} />
  {[1.15, 2.0, 2.85].map((y) => <B key={y} c="#3a2c1c" p={[0, y, 0.06]} s={[0.95, 0.06, 0.06]} />)}
  <S c="#3a2c1c" p={[0, 3.72, 0.05]} s={[0.55, 0.28, 0.08]} />
</group>);
const Room: React.FC<{night?: boolean; f: number}> = ({night, f}) => (<group>
  <Tex id={night ? 'wallNight' : 'wallDay'} p={[0, 2.25, -3.48]} s={[12, 4.5]} draw={wallPanel(night)} />
  <Tex id={night ? 'floorNight' : 'floorDay'} p={[0, 0.012, -0.3]} s={[12, 8]} r={[-Math.PI / 2, 0, 0]} draw={woodFloor(night)} />
  <Tex id="rug" p={[0, 0.025, 0.35]} s={[3.6, 2.6]} r={[-Math.PI / 2, 0, 0]} draw={rugTex} />
  <Tex id={night ? 'sideNight' : 'sideDay'} p={[-3.75, 2.25, -0.4]} s={[7, 4.5]} r={[0, Math.PI / 2, 0]} draw={wallPanel(night)} />
  <Tex id={night ? 'sideNight2' : 'sideDay2'} p={[3.75, 2.25, -0.4]} s={[7, 4.5]} r={[0, -Math.PI / 2, 0]} draw={wallPanel(night)} />
  <B c={night ? '#1a2742' : '#17453f'} p={[0, 4.42, -0.4]} s={[7.6, 0.16, 7]} />
  {[-2.6, -1.2, 0.2, 1.6].map((z) => <B key={z} c="#4a2f1c" p={[0, 4.22, z]} s={[7.5, 0.2, 0.24]} />)}
  <ShelfBay x={-1.78} seed={11} night={night} label="SEJARAH" />
  <ShelfBay x={0} seed={47} night={night} label="RAK 7" />
  <ShelfBay x={1.78} seed={83} night={night} label="FIKSI" />
  <TallWindow x={-3.05} night={night} /><TallWindow x={3.05} night={night} />
  <Sign text="PERPUSTAKAAN" p={[0, 4.02, -3.36]} w={2.7} h={0.46} bg="#17453f" fg="#f2e3a0" />
  <Clock p={[-2.95, 4.0, -3.36]} s={0.26} />
  <Sign text="HARAP|TENANG" p={[2.95, 4.0, -3.36]} w={0.72} h={0.5} bg="#f4ead2" fg="#7a2018" />
  {/* ladder rail across the shelves */}
  <C c="#c9a84a" p={[0, 3.18, -3.02]} s={[0.035, 5.4, 0.035]} r={[0, 0, Math.PI / 2]} />
  {/* hanging lamps */}
  {[-1.9, 1.9].map((x) => <group key={x} position={[x, 3.62, -0.9]}>
    <C c="#22262c" p={[0, 0.3, 0]} s={[0.016, 0.6, 0.016]} />
    <Cone c="#1f5a52" p={[0, 0, 0]} s={[0.3, 0.24, 0.3]} r={[Math.PI, 0, 0]} />
    <Glow c={night ? '#8fb4e8' : '#ffd98a'} p={[0, -0.1, 0]} s={night ? 0.05 : 0.09} />
  </group>)}
  {/* window light shafts + dust motes */}
  {!night && [-2.6, 2.6].map((x) => <mesh key={x} position={[x * 0.72, 1.9, -2.3]} rotation={[0.15, x > 0 ? -0.3 : 0.3, x > 0 ? -0.55 : 0.55]}>
    <planeGeometry args={[0.95, 3.6]} />
    <meshBasicMaterial color="#fff0bc" transparent opacity={0.13} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} /></mesh>)}
  {Array.from({length: 22}, (_, i) => <Glow key={i} c="#fff2cf"
    p={[-2.4 + R(i + 20) * 4.8, 0.6 + R(i + 40) * 2.6 + Math.sin(f * 0.02 + i) * 0.05, -2.6 + R(i + 60) * 2.6]} s={0.007 + R(i) * 0.009} />)}
  <Plant p={[-3.25, 0, -2.7]} s={1.15} /><Plant p={[3.25, 0, -2.7]} s={1.0} />
</group>);

// ---------- loan desk ----------
const LoanDesk: React.FC<{book?: 'closed' | 'blank' | 'written' | 'none'; daftar?: boolean; tutup?: boolean;
  stamp?: number; pen?: number; night?: boolean; bookX?: number; lampX?: number}> =
  ({book = 'closed', daftar, tutup, stamp, pen, night, bookX = 0.05, lampX = 1.3}) => (<group>
    <B c={night ? '#3d2b1e' : '#6e482a'} p={[0, 0.36, -0.9]} s={[2.7, 0.72, 0.72]} />
    <B c={night ? '#4a3423' : '#8a5f36'} p={[0, 0.75, -0.9]} s={[2.9, 0.07, 0.88]} />
    {[-0.85, 0, 0.85].map((x) => <B key={x} c={night ? '#33241a' : '#5a3a22'} p={[x, 0.36, -0.52]} s={[0.72, 0.54, 0.04]} />)}
    <Sign text="PEMINJAMAN" p={[-0.38, 0.52, -0.5]} w={1.5} h={0.3} bg="#17453f" fg="#f2e3a0" />
    {daftar && <Sign text="DAFTAR TUNGGU" p={[0.95, 1.12, -0.78]} w={1.05} h={0.34} bg="#b3261e" fg="#fff4d6" r={[0, -0.12, 0]} />}
    {tutup && <Sign text="TUTUP" p={[0.85, 1.1, -0.72]} w={0.85} h={0.4} bg="#22303c" fg="#f2e3a0" r={[0, -0.1, 0]} />}
    {book === 'closed' && <ClosedBookProp p={[bookX, 1.02, -0.82]} />}
    {(book === 'blank' || book === 'written') && <OpenBookProp p={[bookX, 0.9, -0.82]} written={book === 'written'} />}
    {/* date stamp + ink pad + loan cards */}
    <group position={[-1.02, 0.79 + (stamp !== undefined ? Math.abs(Math.sin(stamp * Math.PI * 2)) * 0.16 : 0), -0.78]}>
      <C c="#b3261e" p={[0, 0.1, 0]} s={[0.045, 0.14, 0.045]} />
      <S c="#7a2018" p={[0, 0.19, 0]} s={[0.06, 0.05, 0.06]} />
      <B c="#2a2e34" p={[0, 0.02, 0]} s={[0.17, 0.045, 0.12]} />
    </group>
    <B c="#2e5a8a" p={[-1.02, 0.795, -0.6]} s={[0.24, 0.025, 0.17]} />
    <B c="#f4ead2" p={[-0.3, 0.795, -0.66]} s={[0.3, 0.02, 0.2]} r={[0, 0.2, 0]} />
    {[-0.32, -0.3, -0.28].map((x, i) => <B key={i} c="#b3261e" p={[x, 0.81, -0.66]} s={[0.09, 0.012, 0.05]} r={[0, 0.2, 0]} />)}
    <GreenLamp p={[lampX, 0.79, -1.05]} on />
    <BookStack p={[-1.15, 0.79, -0.95]} n={4} seed={5} />
    <BookStack p={[0.72, 0.79, -1.12]} n={3} seed={9} />
    <C c="#c9a84a" p={[-0.95, 0.85, -0.68]} s={[0.055, 0.13, 0.055]} />
    {[-0.98, -0.94, -0.9].map((x, i) => <C key={i} c={BOOK_COLS[i * 3]} p={[x, 0.98, -0.68]} s={[0.012, 0.2, 0.012]} r={[0.15 * (i - 1), 0, 0.12 * (i - 1)]} />)}
    <S c="#c9a84a" p={[0.48, 0.84, -0.62]} s={[0.07, 0.05, 0.07]} />
    {pen !== undefined && <group position={[bookX - 0.17 + Math.sin(pen * Math.PI * 6) * 0.14, 1.0, -0.8]} rotation={[0.5, 0, 0.7]}>
      <C c="#1a1a2e" p={[0, 0, 0]} s={[0.018, 0.34, 0.018]} />
      <Cone c="#c9a84a" p={[0, -0.2, 0]} s={[0.02, 0.07, 0.02]} r={[Math.PI, 0, 0]} />
    </group>}
  </group>);
const CatalogCabinet: React.FC<{night?: boolean}> = ({night}) => (<group position={[-2.0, 0, -2.05]} rotation={[0, 0.32, 0]}>
  <B c={night ? '#33241a' : '#5a3a22'} p={[0, 0.85, 0]} s={[1.25, 1.7, 0.5]} />
  <Tex id="drawers" p={[0, 0.85, 0.26]} s={[1.16, 1.6]} draw={drawerTex} />
  <Sign text="KATALOG" p={[0.12, 1.88, 0.1]} w={0.8} h={0.28} bg="#17453f" fg="#f2e3a0" />
  {/* open drawer with the big catalogue card sticking up (prop:kartu) */}
  <B c="#6e482a" p={[0.38, 0.98, 0.42]} s={[0.52, 0.16, 0.5]} />
  <Tex id="catalogCard" p={[0.38, 1.32, 0.3]} s={[0.88, 0.62]} r={[-0.12, 0, 0]} draw={catalogCard} basic />
  <BookStack p={[-0.42, 1.72, 0]} n={3} seed={14} />
</group>);
const ReadingTable: React.FC<{p: V; r?: number; lampOn?: boolean}> = ({p, r = 0, lampOn = true}) => (<group position={p} rotation={[0, r, 0]}>
  <B c="#6e482a" p={[0, 0.76, 0]} s={[1.9, 0.07, 0.85]} />
  {[-0.85, 0.85].map((dx) => [-0.32, 0.32].map((dz) => <C key={`${dx}${dz}`} c="#5a3a22" p={[dx, 0.38, dz]} s={[0.045, 0.76, 0.045]} />))}
  <GreenLamp p={[-0.55, 0.8, -0.1]} on={lampOn} /><GreenLamp p={[0.55, 0.8, -0.1]} on={lampOn} />
  <OpenBookProp p={[-0.45, 0.92, 0.18]} written />
  <OpenBookProp p={[0.5, 0.92, 0.18]} />
  <BookStack p={[0.02, 0.8, -0.22]} n={3} seed={21} />
  <C c="#c22a2a" p={[-0.88, 0.86, 0.25]} s={[0.055, 0.11, 0.055]} />
</group>);
const Ladder: React.FC<{x?: number; roll?: number}> = ({x = 0.95, roll = 0}) => (<group position={[x + roll, 0, -2.72]} rotation={[-0.1, 0, 0]}>
  {[-0.3, 0.3].map((dx) => <B key={dx} c="#8a5f36" p={[dx, 1.62, 0]} s={[0.07, 3.3, 0.06]} />)}
  {Array.from({length: 10}, (_, i) => <C key={i} c="#a87444" p={[0, 0.32 + i * 0.32, 0.01]} s={[0.028, 0.56, 0.028]} r={[0, 0, Math.PI / 2]} />)}
  {[-0.3, 0.3].map((dx) => <Tor key={dx} c="#2a2e34" p={[dx, 0.09, 0.06]} s={0.09} r={[0, Math.PI / 2, 0]} />)}
  <B c="#b3261e" p={[0, 3.32, 0]} s={[0.72, 0.1, 0.08]} />
</group>);
const QueueRope: React.FC = () => (<group>
  {[[1.75, 0.15], [1.95, 1.35], [0.75, 1.85]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
    <C c="#c9a84a" p={[0, 0.45, 0]} s={[0.035, 0.9, 0.035]} />
    <S c="#e8c96a" p={[0, 0.94, 0]} s={[0.07, 0.07, 0.07]} />
    <C c="#8a6f2e" p={[0, 0.03, 0]} s={[0.17, 0.05, 0.17]} />
  </group>)}
  <C c="#b3261e" p={[1.85, 0.78, 0.75]} s={[0.032, 1.28, 0.032]} r={[Math.PI / 2 - 0.12, 0, 0]} />
  <C c="#b3261e" p={[1.35, 0.78, 1.6]} s={[0.032, 1.32, 0.032]} r={[Math.PI / 2 - 0.1, 0, 1.05]} />
</group>);
const BookCart: React.FC<{p: V; r?: number}> = ({p, r = 0}) => (<group position={p} rotation={[0, r, 0]}>
  {[0.35, 0.85].map((y) => <B key={y} c="#2f6a62" p={[0, y, 0]} s={[0.95, 0.05, 0.5]} />)}
  {[-0.45, 0.45].map((dx) => [-0.22, 0.22].map((dz) => <C key={`${dx}${dz}`} c="#2a2e34" p={[dx, 0.5, dz]} s={[0.03, 1.0, 0.03]} />))}
  {[-0.4, 0.4].map((dx) => [-0.18, 0.18].map((dz) => <Tor key={`${dx}${dz}`} c="#2a2e34" p={[dx, 0.08, dz]} s={0.08} r={[0, Math.PI / 2, 0]} />))}
  {Array.from({length: 7}, (_, i) => <B key={i} c={BOOK_COLS[i % BOOK_COLS.length]} p={[-0.36 + i * 0.12, 1.03, 0]} s={[0.09, 0.32, 0.24]} r={[0, 0, i === 6 ? 0.22 : 0]} />)}
  <BookStack p={[-0.2, 0.38, 0]} n={3} seed={31} />
</group>);
const SideDressing: React.FC<{night?: boolean}> = ({night}) => (<group>
  <CatalogCabinet night={night} />
  <ReadingTable p={[2.15, 0, -1.35]} r={-0.18} lampOn={!night} />
  <Chair p={[1.75, 0, -1.95]} /><Chair p={[2.6, 0, -1.9]} />
  <BookCart p={[2.05, 0, 0.75]} r={-0.4} />
  <BookStack p={[-2.5, 0, -0.6]} n={5} seed={41} />
  <BookStack p={[-2.15, 0, 0.15]} n={4} seed={43} />
  <BookStack p={[2.75, 0, -0.35]} n={4} seed={47} />
  <Tex id="posterBaca" p={[3.68, 2.3, -1.2]} s={[0.85, 1.2]} r={[0, -Math.PI / 2, 0]} draw={posterBaca} basic />
  <Sign text="RAK 1–6 →" p={[-3.68, 2.6, -1.4]} w={1.0} h={0.34} bg="#17453f" fg="#f2e3a0" r={[0, Math.PI / 2, 0]} />
</group>);

// ---------- per-shot sets ----------
const DeskSet: React.FC<{f: number; night?: boolean; book?: 'closed' | 'blank' | 'written' | 'none';
  daftar?: boolean; tutup?: boolean; stamp?: boolean; pen?: boolean; queue?: boolean; t: number; bookX?: number; lampX?: number}> =
  ({f, night, book, daftar, tutup, stamp, pen, queue, t, bookX, lampX}) => (<group>
    <Room night={night} f={f} />
    <SideDressing night={night} />
    <Ladder x={2.35} />
    <LoanDesk book={book} daftar={daftar} tutup={tutup} night={night} bookX={bookX} lampX={lampX}
      stamp={stamp ? t : undefined} pen={pen ? t : undefined} />
    {queue && <QueueRope />}
    <Chair p={[-0.25, 0, -1.62]} />
  </group>);
const CatalogSet: React.FC<{f: number}> = ({f}) => (<group>
  <Room f={f} />
  <CatalogCabinet />
  <ReadingTable p={[2.15, 0, -1.35]} r={-0.18} />
  <BookCart p={[1.9, 0, 0.6]} r={-0.4} />
  <BookStack p={[-2.7, 0, -0.7]} n={5} seed={53} />
  <LoanDesk book="closed" />
</group>);
const ReadingSet: React.FC<{f: number}> = ({f}) => (<group>
  <Room f={f} />
  <ReadingTable p={[-1.05, 0, -0.95]} />
  <Chair p={[-1.5, 0, -1.42]} /><Chair p={[-0.6, 0, -1.42]} />
  <ReadingTable p={[1.65, 0, -1.15]} r={-0.15} />
  <Chair p={[1.3, 0, -1.7]} /><Chair p={[2.05, 0, -1.65]} />
  <CatalogCabinet />
  <BookStack p={[0.35, 0, 0.5]} n={4} seed={59} />
  <Sign text="RUANG BACA" p={[1.65, 2.9, -3.36]} w={1.5} h={0.38} bg="#17453f" fg="#f2e3a0" />
</group>);
const LadderSet: React.FC<{f: number; t: number}> = ({f, t}) => (<group>
  <Room f={f} />
  {/* cutaway of the stacked shelves: level labels down the right bay */}
  {['RAK 9', 'RAK 8', 'RAK 7', 'RAK 6', 'RAK 5'].map((l, i) =>
    <Sign key={l} text={l} p={[2.12, 3.05 - i * 0.62, -3.05]} w={0.62} h={0.26} bg="#b3261e" fg="#fff4d6" />)}
  <Ladder x={0.95} roll={Math.sin(t * Math.PI * 2) * 0.14} />
  <BookStack p={[0.25, 0, -2.15]} n={5} seed={61} />
  <BookStack p={[1.75, 0, -2.0]} n={4} seed={67} />
  <CatalogCabinet />
  <ReadingTable p={[-2.1, 0, -0.7]} r={0.25} />
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'pinjam': return <DeskSet f={f} t={t} book="closed" />;
    case 'tanya': return <DeskSet f={f} t={t} book="blank" />;
    case 'katalog': return <CatalogSet f={f} />;
    case 'stempel': return <DeskSet f={f} t={t} book="closed" stamp />;
    case 'halaman': return <DeskSet f={f} t={t} book="blank" />;
    case 'jumat': return <DeskSet f={f} t={t} book="closed" night />;
    case 'senin': return <DeskSet f={f} t={t} book="closed" />;
    case 'bab': return <DeskSet f={f} t={t} book="written" />;
    case 'bisik': return <ReadingSet f={f} />;
    case 'antre': return <DeskSet f={f} t={t} book="closed" daftar queue />;
    case 'laci': return <CatalogSet f={f} />;
    case 'rakatas': return <LadderSet f={f} t={t} />;
    case 'nah': return <DeskSet f={f} t={t} book="written" />;
    case 'malam': return <DeskSet f={f} t={t} book="written" night tutup pen bookX={0.28} lampX={0.58} />;
    case 'tulis': return <DeskSet f={f} t={t} book="written" night pen bookX={0.28} lampX={0.58} />;
    case 'tanyaakhir': return <DeskSet f={f} t={t} book="closed" stamp />;
    case 'kartukosong': return <CatalogSet f={f} />;
    case 'penutup': return <DeskSet f={f} t={t} book="closed" daftar queue />;
    default: return <DeskSet f={f} t={t} book="closed" />;
  }
};
export const SetAfter: React.FC<P> = () => null;
