// Set: one shared room (back wall z=-3.5) redressed per shot — warm clock workshop, blue-night
// tower square, gear machine room, tower cross-section cutaway, sepia flashback, dawn finale.
// Dense layered sets, one saturated colour family + gold accent per shot, legible in-scene
// lettering (TOKO JAM, MENARA JAM, RUANG MESIN, DENTANG KE-13, JAM EKSTRA, 1 JAM).
// Kit primitives + canvas textures only. Furniture is visual-only (see solids.ts).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '09_pembuat_jam/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
type G = CanvasRenderingContext2D;
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 28);
const sph = new THREE.SphereGeometry(1, 20, 14);
const cone = new THREE.ConeGeometry(1, 1, 24);
const tor = new THREE.TorusGeometry(1, 0.09, 10, 36);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cyl} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={sph} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Cone: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={cone} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Tor: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={tor} material={mat(c)} position={p} scale={[s, s, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const Glass: React.FC<{p: V; s: V; r?: V; o?: number; c?: string}> = ({p, s, r, o = 0.16, c = '#bfe4ff'}) => <mesh position={p} scale={s} rotation={r}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color={c} transparent opacity={o} depthWrite={false} /></mesh>;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#7a2f1c', fg = '#fff4d6', r}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = Math.max(64, Math.round(512 * h / w)); const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(8, 8, c.width - 16, c.height - 16);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('|'); g.font = `bold ${Math.min(c.height / lines.length * 0.6, 860 / Math.max(...lines.map((l) => l.length)))}px Georgia, serif`;
    lines.forEach((l, i) => g.fillText(l, 256, c.height * (i + 0.5) / lines.length, 480));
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
const planks = (base: string, dark: string) => (g: G, w: number, h: number) => {
  g.fillStyle = dark; g.fillRect(0, 0, w, h);
  const ph = h / 9;
  for (let i = 0; i < 9; i++) { g.fillStyle = base; g.globalAlpha = 0.85 + R(i * 7) * 0.15; g.fillRect(0, i * ph + 3, w, ph - 6); g.globalAlpha = 1;
    g.strokeStyle = 'rgba(60,36,18,.35)'; g.lineWidth = 2;
    for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(0, i * ph + ph * (0.2 + k * 0.16)); g.bezierCurveTo(w * 0.3, i * ph + ph * (0.16 + k * 0.16), w * 0.7, i * ph + ph * (0.24 + k * 0.16), w, i * ph + ph * (0.2 + k * 0.16)); g.stroke(); } }
};
const stoneWall = (base: string, mortar: string) => (g: G, w: number, h: number) => {
  g.fillStyle = mortar; g.fillRect(0, 0, w, h);
  const bh = h / 10, bw = w / 6;
  for (let row = 0; row < 10; row++) for (let i = -1; i < 7; i++) {
    const x = i * bw + (row % 2) * bw / 2, y = row * bh, v = R(row * 31 + i * 7);
    g.fillStyle = base; g.globalAlpha = 0.8 + v * 0.2; g.fillRect(x + 4, y + 4, bw - 8, bh - 8); g.globalAlpha = 1;
    g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(x + 4, y + 4, bw - 8, 5);
  }
};
const skyNight = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#101c4a'); gr.addColorStop(0.6, '#1d2f6e'); gr.addColorStop(1, '#2c447e');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,246,214,${0.35 + R(i) * 0.65})`; g.beginPath(); g.arc(R(i + 3) * w, R(i + 40) * h * 0.85, 1 + R(i + 9) * 2.4, 0, 7); g.fill(); }
  g.fillStyle = '#f7ecc8'; g.beginPath(); g.arc(w * 0.84, h * 0.16, w * 0.045, 0, 7); g.fill();
  g.fillStyle = '#16235a'; g.beginPath(); g.arc(w * 0.865, h * 0.145, w * 0.04, 0, 7); g.fill();
};
const skyDawn = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a7fd0'); gr.addColorStop(0.55, '#e8a86a'); gr.addColorStop(1, '#f7d98a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w * 0.82, h * 0.34, w * 0.055, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,244,220,.9)';
  for (let i = 0; i < 8; i++) { const x = R(i + 3) * w, y = h * (0.08 + R(i + 21) * 0.3), s = 36 + R(i + 7) * 64;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const cobble = (c1: string, c2: string) => (g: G, w: number, h: number) => {
  g.fillStyle = c2; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 24; x++) {
    g.fillStyle = c1; g.globalAlpha = 0.75 + R(x * 13 + y * 29) * 0.25;
    g.beginPath(); g.ellipse((x + 0.5 + (y % 2) * 0.4) * w / 24, (y + 0.5) * h / 16, w / 52, h / 40, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  }
};
const notebookTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#f7efda'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#7a2f1c'; g.font = `bold ${h * 0.2}px Georgia, serif`; g.textAlign = 'center';
  g.fillText('DENTANG KE-13', w / 2, h * 0.3);
  g.strokeStyle = '#4a3a2c'; g.lineWidth = 5;
  for (let r2 = 0; r2 < 3; r2++) for (let i = 0; i < 4; i++) {
    const x = w * 0.16 + i * w * 0.18, y = h * (0.48 + r2 * 0.17);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y + h * 0.11); g.stroke();
    if (i === 3) { g.beginPath(); g.moveTo(x - w * 0.13, y + h * 0.1); g.lineTo(x + 14, y); g.stroke(); }
  }
};
// ---------- props ----------
const Gear: React.FC<{p: V; r: number; c?: string; c2?: string; rot?: number; teeth?: number}> =
({p, r, c = '#c9973f', c2 = '#8a6420', rot = 0, teeth = 12}) => (
  <group position={p} rotation={[0, 0, rot]}>
    <C c={c} p={[0, 0, 0]} s={[r, 0.14, r]} r={[Math.PI / 2, 0, 0]} />
    <C c={c2} p={[0, 0, 0.05]} s={[r * 0.62, 0.16, r * 0.62]} r={[Math.PI / 2, 0, 0]} />
    {Array.from({length: teeth}, (_, i) => { const a = i / teeth * Math.PI * 2;
      return <B key={i} c={c} p={[Math.cos(a) * r * 1.02, Math.sin(a) * r * 1.02, 0]} s={[r * 0.24, r * 0.3, 0.13]} r={[0, 0, a]} />; })}
    {[0, 1, 2, 3].map((i) => <B key={i} c={c} p={[0, 0, 0.09]} s={[r * 1.7, r * 0.16, 0.06]} r={[0, 0, i * Math.PI / 4]} />)}
    <C c="#3a2c1c" p={[0, 0, 0.1]} s={[r * 0.16, 0.2, r * 0.16]} r={[Math.PI / 2, 0, 0]} />
    <Glow c="#ffe9a8" p={[0, 0, 0.22]} s={r * 0.07} />
  </group>);
const ClockFace: React.FC<{p: V; r: number; hour?: number; min?: number; glow?: boolean; rim?: string}> =
({p, r, hour = 0, min = 0, glow, rim = '#8a6420'}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!;
    g.fillStyle = glow ? '#fff6d8' : '#f7efda'; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill();
    g.strokeStyle = '#3a2c1c'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 242, 0, 7); g.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, big = i % 3 === 0;
      g.strokeStyle = '#3a2c1c'; g.lineWidth = big ? 16 : 8; g.beginPath();
      g.moveTo(256 + Math.sin(a) * 196, 256 - Math.cos(a) * 196); g.lineTo(256 + Math.sin(a) * 228, 256 - Math.cos(a) * 228); g.stroke(); }
    g.fillStyle = '#7a2f1c'; g.font = 'bold 92px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('12', 256, 92); g.fillText('3', 424, 262); g.fillText('6', 256, 428); g.fillText('9', 88, 262);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }, [glow]);
  return <group position={p}>
    <Tor c={rim} p={[0, 0, 0.02]} s={r} />
    <mesh position={[0, 0, 0]}><planeGeometry args={[r * 2.04, r * 2.04]} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh>
    <group rotation={[0, 0, -hour]}><B c="#2a1e14" p={[0, r * 0.3, 0.06]} s={[r * 0.11, r * 0.62, 0.04]} /></group>
    <group rotation={[0, 0, -min]}><B c="#7a2f1c" p={[0, r * 0.42, 0.08]} s={[r * 0.07, r * 0.86, 0.04]} /></group>
    <Glow c="#c8432a" p={[0, 0, 0.1]} s={r * 0.09} />
  </group>;
};
const PocketClock: React.FC<{p: V; s?: number; glow?: boolean}> = ({p, s = 0.3, glow}) => (
  <group position={p}>
    <Tor c="#d8a83a" p={[0, s * 1.18, 0]} s={s * 0.32} />
    <B c="#b8860b" p={[0, s * 0.92, 0]} s={[s * 0.3, s * 0.3, s * 0.18]} />
    <C c="#d8a83a" p={[0, 0, 0]} s={[s, s * 0.34, s]} r={[Math.PI / 2, 0, 0]} />
    <ClockFace p={[0, 0, s * 0.2]} r={s * 0.82} hour={0.1} min={-0.15} glow={glow} rim="#b8860b" />
  </group>);
const Bell: React.FC<{p: V; s?: number; swing?: number}> = ({p, s = 0.5, swing = 0}) => (
  <group position={p} rotation={[0, 0, swing]}>
    <B c="#5a3a22" p={[0, s * 0.62, 0]} s={[s * 1.7, s * 0.22, s * 0.3]} />
    <Cone c="#d8a83a" p={[0, 0, 0]} s={[s, s * 1.15, s]} r={[Math.PI, 0, 0]} />
    <Tor c="#b8860b" p={[0, -s * 0.55, 0]} s={s * 0.92} r={[Math.PI / 2, 0, 0]} />
    <S c="#7a4a12" p={[swing * 2.2 * s, -s * 0.78, 0]} s={[s * 0.2, s * 0.2, s * 0.2]} />
    <Glow c="#ffe9a8" p={[-s * 0.4, s * 0.25, s * 0.55]} s={s * 0.12} />
  </group>);
const LampHang: React.FC<{p: V}> = ({p}) => (
  <group position={p}>
    <C c="#3a2c1c" p={[0, 0.45, 0]} s={[0.02, 0.9, 0.02]} />
    <Cone c="#2f6f73" p={[0, 0.08, 0]} s={[0.3, 0.28, 0.3]} />
    <Glow c="#ffd98a" p={[0, -0.08, 0]} s={0.13} />
  </group>);
const StreetLamp: React.FC<{p: V}> = ({p}) => (
  <group position={p}>
    <C c="#26324e" p={[0, 1.1, 0]} s={[0.045, 2.2, 0.045]} />
    <B c="#26324e" p={[0, 0.06, 0]} s={[0.3, 0.12, 0.3]} />
    <B c="#3a2c1c" p={[0, 2.32, 0]} s={[0.34, 0.44, 0.34]} />
    <Glow c="#ffd98a" p={[0, 2.32, 0]} s={0.15} />
    <Cone c="#26324e" p={[0, 2.66, 0]} s={[0.32, 0.26, 0.32]} />
  </group>);
const WindKey: React.FC<{p: V; s?: number; r?: V}> = ({p, s = 1, r}) => (
  <group position={p} rotation={r} scale={[s, s, s]}>
    <C c="#8a6420" p={[0, 0.35, 0]} s={[0.045, 0.7, 0.045]} />
    <Tor c="#c9973f" p={[0, 0.82, 0]} s={0.17} />
    <B c="#8a6420" p={[0.1, 0.12, 0]} s={[0.2, 0.09, 0.06]} />
    <B c="#8a6420" p={[0.1, 0.3, 0]} s={[0.16, 0.09, 0.06]} />
  </group>);
const WallClocks: React.FC<{f: number}> = ({f}) => (<group>
  {[[-2.5, 2.9, 0.34], [-1.75, 3.15, 0.27], [-1.05, 2.85, 0.38], [-0.3, 3.2, 0.26], [0.45, 2.9, 0.33],
    [1.2, 3.18, 0.27], [1.95, 2.88, 0.36], [2.65, 3.12, 0.28], [-2.35, 2.05, 0.26], [2.45, 2.02, 0.3],
    [-1.55, 1.95, 0.22], [1.65, 1.92, 0.23]].map(([x, y, r], i) =>
    <ClockFace key={i} p={[x, y, -3.38]} r={r} hour={R(i) * 6.28} min={f * 0.004 * (1 + R(i + 9)) + R(i + 3) * 6.28}
      rim={['#8a6420', '#7a2f1c', '#2f6f73', '#5a3a22'][i % 4]} />)}
</group>);
const Shelf: React.FC<{p: V; w?: number}> = ({p, w = 1.7}) => (
  <group position={p}>
    <B c="#5a3a22" p={[0, 0, 0]} s={[w, 0.07, 0.34]} />
    {Array.from({length: 6}, (_, i) => <B key={i} c={['#c8432a', '#2f6f73', '#d8a83a', '#4a3468', '#3f7a5a', '#7a2f3a'][i]}
      p={[-w / 2 + 0.18 + i * (w - 0.36) / 5, 0.22, 0]} s={[0.11, 0.38 + R(i) * 0.12, 0.24]} r={[0, 0, (R(i + 4) - 0.5) * 0.12]} />)}
    <Gear p={[w / 2 - 0.05, 0.3, 0.05]} r={0.16} teeth={9} />
  </group>);
const Desk: React.FC = () => (
  <group position={[0.45, 0, -0.7]}>
    <B c="#6b4a2e" p={[0, 0.78, 0]} s={[1.5, 0.09, 0.72]} />
    {[[-0.66, -0.28], [0.66, -0.28], [-0.66, 0.28], [0.66, 0.28]].map(([x, z], i) =>
      <B key={i} c="#4a3220" p={[x, 0.38, z]} s={[0.1, 0.76, 0.1]} />)}
    <B c="#5a3a22" p={[0, 0.6, 0.3]} s={[1.3, 0.3, 0.06]} />
    <Tex id="notebook" p={[-0.18, 0.86, 0.05]} s={[0.72, 0.45]} r={[-Math.PI / 2.6, 0, 0.12]} draw={notebookTex} basic />
    <PocketClock p={[0.55, 1.08, -0.05]} s={0.22} glow />
    <WindKey p={[-0.58, 0.83, -0.12]} s={0.55} r={[0, 0, 1.25]} />
    <C c="#c8432a" p={[0.62, 0.9, 0.22]} s={[0.07, 0.14, 0.07]} />
    <Glow c="#ffd98a" p={[-0.62, 1.18, 0.18]} s={0.09} />
    <B c="#3a2c1c" p={[-0.62, 0.98, 0.18]} s={[0.05, 0.3, 0.05]} />
  </group>);

// ---------- sets ----------
const WorkshopSet: React.FC<{f: number; order?: boolean}> = ({f, order}) => (
  <group>
    <Tex id="ws-wall" p={[0, 2.1, -3.5]} s={[13, 4.6]} draw={planks('#9a6a42', '#5a3a22')} />
    <Tex id="ws-floor" p={[0, 0, 0.4]} s={[13, 8]} r={[-Math.PI / 2, 0, 0]} draw={planks('#7a5230', '#4a3220')} />
    <B c="#5a3a22" p={[0, 4.05, -3.3]} s={[13, 0.35, 0.5]} />
    <WallClocks f={f} />
    <Sign text="TOKO JAM" p={[-1.85, 3.62, -3.4]} w={1.9} h={0.46} bg="#7a2f1c" />
    <Sign text="BENGKEL|JAM" p={[2.35, 3.55, -3.4]} w={1.15} h={0.72} bg="#2f6f73" />
    {order && <Sign text="PERINTAH:|BONGKAR MENARA!" p={[0.1, 3.62, -3.38]} w={2.3} h={0.66} bg="#f2e3c0" fg="#7a2f1c" />}
    <Shelf p={[-2.3, 1.32, -3.25]} />
    <Shelf p={[2.35, 1.28, -3.25]} w={1.5} />
    {/* tall pendulum clock, left */}
    <group position={[-2.15, 0, -2.5]}>
      <B c="#5a3a22" p={[0, 1.15, 0]} s={[0.62, 2.3, 0.4]} />
      <ClockFace p={[0, 1.95, 0.22]} r={0.26} hour={0.2} min={f * 0.01} />
      <group position={[0, 1.55, 0.22]} rotation={[0, 0, Math.sin(f * 0.09) * 0.32]}>
        <C c="#c9973f" p={[0, -0.42, 0]} s={[0.02, 0.84, 0.02]} />
        <S c="#d8a83a" p={[0, -0.88, 0]} s={[0.13, 0.13, 0.06]} />
      </group>
      <Glass p={[0, 0.95, 0.21]} s={[0.44, 1.15, 0.03]} o={0.13} />
    </group>
    {/* window with night blue, right */}
    <group position={[2.5, 2.15, -3.42]}>
      <B c="#16235a" p={[0, 0, 0]} s={[1.05, 1.5, 0.06]} />
      <Glow c="#f7ecc8" p={[0.28, 0.42, 0.06]} s={0.13} />
      {Array.from({length: 14}, (_, i) => <Glow key={i} c="#fff6d6" p={[-0.45 + R(i) * 0.9, -0.6 + R(i + 8) * 1.25, 0.06]} s={0.018} />)}
      <B c="#4a3220" p={[0, 0.78, 0.05]} s={[1.17, 0.1, 0.1]} /><B c="#4a3220" p={[0, -0.78, 0.05]} s={[1.17, 0.1, 0.1]} />
      <B c="#4a3220" p={[-0.56, 0, 0.05]} s={[0.1, 1.62, 0.1]} /><B c="#4a3220" p={[0.56, 0, 0.05]} s={[0.1, 1.62, 0.1]} />
      <B c="#4a3220" p={[0, 0, 0.05]} s={[0.06, 1.5, 0.08]} /><B c="#4a3220" p={[0, 0, 0.05]} s={[1.05, 0.06, 0.08]} />
    </group>
    <Desk />
    {/* leaning gear + pedestal where the pocket clock gets hidden */}
    <Gear p={[1.55, 0.78, -1.7]} r={0.72} rot={f * 0.006} teeth={14} />
    <Gear p={[-1.5, 0.5, -1.9]} r={0.46} c="#8a6420" c2="#5a4218" rot={-f * 0.009} teeth={11} />
    {/* hero pocket clock on a crate, left foreground: the "jam ekstra" prop */}
    <B c="#6b4a2e" p={[-1.08, 0.32, -0.85]} s={[0.72, 0.64, 0.6]} />
    <B c="#8a6a45" p={[-1.08, 0.66, -0.85]} s={[0.8, 0.07, 0.66]} />
    <PocketClock p={[-1.08, 1.08, -0.8]} s={0.3} glow />
    <LampHang p={[-1.3, 3.3, -1.2]} /><LampHang p={[1.5, 3.3, -1.0]} />
    {[[-2.7, -0.9], [2.85, -0.7], [-2.9, 0.6]].map(([x, z], i) => <group key={i} position={[x, 0, z]} rotation={[0, i * 0.6, 0]}>
      <B c="#8a6a45" p={[0, 0.26, 0]} s={[0.78, 0.52, 0.6]} /><B c="#a8875e" p={[0.05, 0.72, 0]} s={[0.64, 0.42, 0.5]} r={[0, 0.2, 0]} />
      <Gear p={[0, 1.05, 0.1]} r={0.17} teeth={9} rot={i} /></group>)}
    <WindKey p={[2.15, 0.02, -0.4]} s={1.15} r={[0, 0, -0.22]} />
  </group>);

const Tower: React.FC<{f: number; bellSwing?: number; minHand?: number; hourHand?: number; sign?: string; signBg?: string}> =
({f, bellSwing = 0, minHand = 0, hourHand = 0, sign, signBg = '#7a2f1c'}) => (
  <group position={[0, 0, -3.15]}>
    <Tex id="tower-stone" p={[0, 2.0, 0]} s={[2.3, 4.1]} draw={stoneWall('#4a5a8a', '#2c3a5e')} />
    <B c="#2c3a5e" p={[-1.22, 2.0, -0.1]} s={[0.28, 4.1, 0.5]} /><B c="#2c3a5e" p={[1.22, 2.0, -0.1]} s={[0.28, 4.1, 0.5]} />
    <Cone c="#7a2f3a" p={[0, 4.65, -0.1]} s={[1.75, 1.5, 1.1]} r={[0, Math.PI / 4, 0]} />
    <Glow c="#ffd98a" p={[0, 5.48, -0.1]} s={0.12} />
    <C c="#d8a83a" p={[0, 5.3, -0.1]} s={[0.03, 0.4, 0.03]} />
    {/* bell arch */}
    <B c="#16235a" p={[0, 3.72, 0.06]} s={[1.15, 0.85, 0.1]} />
    <Bell p={[0, 3.7, 0.24]} s={0.38} swing={bellSwing} />
    <ClockFace p={[0, 2.55, 0.12]} r={1.02} hour={hourHand} min={minHand} glow />
    <Sign text="MENARA JAM" p={[0, 1.32, 0.1]} w={1.7} h={0.4} bg="#2f6f73" />
    {/* door */}
    <B c="#4a3220" p={[0, 0.62, 0.08]} s={[0.86, 1.24, 0.1]} />
    <B c="#5a3a22" p={[-0.22, 0.62, 0.14]} s={[0.36, 1.1, 0.04]} /><B c="#5a3a22" p={[0.22, 0.62, 0.14]} s={[0.36, 1.1, 0.04]} />
    <Glow c="#d8a83a" p={[0.12, 0.62, 0.2]} s={0.045} />
    {sign && <Sign text={sign} p={[0, 0.95, 0.24]} w={1.35} h={0.42} bg={signBg} />}
    {/* slit windows glowing */}
    {[[-0.75, 3.3], [0.75, 3.3], [-0.8, 1.75], [0.8, 1.75]].map(([x, y], i) =>
      <Glow key={i} c="#ffd98a" p={[x, y, 0.08]} s={0.09} />)}
    <Gear p={[-1.55, 0.55, 0.35]} r={0.5} rot={f * 0.008} teeth={12} />
    <Gear p={[1.6, 0.42, 0.3]} r={0.38} c="#8a6420" c2="#5a4218" rot={-f * 0.011} teeth={10} />
  </group>);

const SideHouse: React.FC<{p: V; c: string; roof: string; sign: string; lit?: boolean}> = ({p, c, roof, sign, lit = true}) => (
  <group position={p}>
    <B c={c} p={[0, 1.05, 0]} s={[1.9, 2.1, 0.7]} />
    <Cone c={roof} p={[0, 2.55, 0]} s={[1.5, 0.95, 0.85]} r={[0, Math.PI / 4, 0]} />
    <Sign text={sign} p={[0, 1.78, 0.42]} w={1.55} h={0.38} bg="#7a2f1c" />
    {[[-0.55, 1.15], [0.55, 1.15], [-0.55, 0.45], [0.55, 0.45]].map(([x, y], i) =>
      <B key={i} c={lit ? '#ffd98a' : '#2c3a5e'} p={[x, y, 0.38]} s={[0.42, 0.52, 0.05]} />)}
    <B c="#4a3220" p={[0, 0.42, 0.38]} s={[0.5, 0.84, 0.06]} />
  </group>);

const SquareSet: React.FC<{f: number; mode: 'night' | 'dawn' | 'sepia'; bell?: boolean; tally?: boolean; doorSign?: string; minHand?: number}> =
({f, mode, bell, tally, doorSign, minHand: minOverride}) => {
  const swing = bell ? Math.sin(f * 0.16) * 0.3 : Math.sin(f * 0.05) * 0.05;
  const minHand = minOverride ?? (mode === 'sepia' ? f * 0.05 : mode === 'dawn' ? f * 0.02 : -0.06 + Math.sin(f * 0.02) * 0.03);
  return <group>
    <Tex id={mode === 'night' ? 'sky-night' : 'sky-dawn'} p={[0, 3.4, -4.6]} s={[17, 8.5]} draw={mode === 'night' ? skyNight : skyDawn} basic />
    <Tex id={mode === 'sepia' ? 'cob-sepia' : 'cob-night'} p={[0, 0, 0.6]} s={[15, 9]} r={[-Math.PI / 2, 0, 0]}
      draw={cobble(mode === 'sepia' ? '#a8875e' : mode === 'dawn' ? '#7a7a8a' : '#3d4a72', mode === 'sepia' ? '#7a5a3a' : '#26324e')} />
    <Tower f={f} bellSwing={swing} minHand={minHand} hourHand={mode === 'sepia' ? 1.2 : 0.05}
      sign={doorSign} signBg="#b3261e" />
    <SideHouse p={[-2.85, 0, -3.0]} c={mode === 'sepia' ? '#b89a6a' : '#5a4a72'} roof="#7a2f3a" sign="TOKO JAM" />
    <SideHouse p={[2.9, 0, -3.0]} c={mode === 'sepia' ? '#a8875e' : '#2f5a66'} roof="#4a3468" sign="ALUN-ALUN" />
    {mode === 'sepia' && <Sign text="GESER JAM!" p={[0, 4.35, -2.9]} w={2.0} h={0.52} bg="#f2e3c0" fg="#7a2f1c" />}
    {tally && <Sign text="DENTANG|KE-13?!" p={[1.75, 2.6, -2.7]} w={1.15} h={0.8} bg="#f2e3c0" fg="#b3261e" r={[0, -0.15, 0.06]} />}
    {mode === 'dawn' && <Sign text="TOKO JAM BUKA" p={[-2.85, 2.35, -2.55]} w={1.8} h={0.44} bg="#2f6f73" />}
    <StreetLamp p={[-2.1, 0, -1.1]} /><StreetLamp p={[2.15, 0, -1.1]} />
    <StreetLamp p={[-3.1, 0, 0.9]} /><StreetLamp p={[3.15, 0, 0.9]} />
    {/* fountain / planter foreground sides, bunting */}
    {[[-2.5, 1.15], [2.55, 1.15]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
      <C c="#4a5a8a" p={[0, 0.3, 0]} s={[0.55, 0.6, 0.55]} />
      <S c="#2f7a5a" p={[0, 0.85, 0]} s={[0.5, 0.42, 0.5]} />
      {Array.from({length: 7}, (_, k) => <Glow key={k} c={['#e88aa0', '#f2c230', '#e0507a'][k % 3]}
        p={[(R(k + i * 9) - 0.5) * 0.8, 0.95 + R(k + 3) * 0.3, 0.35]} s={0.055} />)}
    </group>)}
    {mode !== 'night' && Array.from({length: 11}, (_, i) => { const x = -2.6 + i * 0.52, y = 3.85 - Math.sin(i / 10 * Math.PI) * 0.3;
      return <Cone key={i} c={['#c8432a', '#d8a83a', '#2f6f73', '#e88aa0'][i % 4]} p={[x, y, -2.35]} s={[0.16, 0.34, 0.03]} r={[Math.PI, 0, Math.sin(f * 0.08 + i) * 0.15]} />; })}
    {mode === 'night' && Array.from({length: 16}, (_, i) =>
      <Glow key={i} c="#ffe9a8" p={[-2.8 + R(i + 20) * 5.6, 0.5 + R(i + 40) * 2.2, -1.4 + R(i + 60) * 1.6]} s={0.03} />)}
  </group>;
};

const StairsSet: React.FC<{f: number}> = ({f}) => (
  <group>
    <Tex id="stairs-wall" p={[0, 2.1, -3.5]} s={[13, 4.6]} draw={stoneWall('#3d4a72', '#232f4e')} />
    <Tex id="stairs-floor" p={[0, 0, 0.4]} s={[13, 8]} r={[-Math.PI / 2, 0, 0]} draw={cobble('#33406a', '#1e2a4a')} />
    {/* staircase rising behind him */}
    {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#4a5a8a' : '#42538a'}
      p={[-2.2 + i * 0.52, 0.14 + i * 0.27, -2.35]} s={[0.56, 0.28 + i * 0.27, 1.15]} />)}
    {Array.from({length: 9}, (_, i) => <C key={i} c="#8a6420" p={[-2.2 + i * 0.52, 0.75 + i * 0.27, -1.82]} s={[0.03, 0.85, 0.03]} />)}
    <B c="#c9973f" p={[0.05, 2.15, -1.82]} s={[4.9, 0.07, 0.07]} r={[0, 0, Math.atan2(0.27, 0.52)]} />
    <Sign text="RUANG MESIN →" p={[1.95, 3.35, -3.4]} w={2.1} h={0.5} bg="#2f6f73" />
    <Sign text="DILARANG NAIK" p={[-2.35, 3.3, -3.4]} w={1.9} h={0.46} bg="#b3261e" r={[0, 0, -0.05]} />
    {/* arched moon window */}
    <group position={[-0.4, 3.15, -3.42]}>
      <B c="#16235a" p={[0, 0, 0]} s={[0.95, 1.35, 0.06]} />
      <Glow c="#f7ecc8" p={[0.2, 0.35, 0.06]} s={0.15} />
      <B c="#232f4e" p={[0, 0.7, 0.05]} s={[1.07, 0.1, 0.1]} /><B c="#232f4e" p={[0, -0.7, 0.05]} s={[1.07, 0.1, 0.1]} />
      <B c="#232f4e" p={[-0.5, 0, 0.05]} s={[0.1, 1.45, 0.1]} /><B c="#232f4e" p={[0.5, 0, 0.05]} s={[0.1, 1.45, 0.1]} />
      <Glass p={[0.15, -0.9, 0.5]} s={[0.8, 1.7, 0.02]} r={[0.5, 0, 0.35]} o={0.1} c="#cfe4ff" />
    </group>
    <Gear p={[2.6, 1.5, -3.1]} r={0.62} rot={f * 0.01} teeth={12} />
    <Gear p={[1.75, 2.25, -3.15]} r={0.4} c="#8a6420" c2="#5a4218" rot={-f * 0.016} teeth={10} />
    <Gear p={[-2.85, 1.1, -3.0]} r={0.48} rot={-f * 0.012} teeth={11} />
    <LampHang p={[-1.6, 3.35, -1.3]} /><LampHang p={[1.8, 3.35, -1.2]} />
    <WindKey p={[2.35, 0.02, -0.55]} s={1.3} r={[0, 0, -0.18]} />
    <WindKey p={[-2.5, 0.02, -0.4]} s={0.95} r={[0, 0.4, 0.15]} />
    {/* rope + pulley */}
    <C c="#8a6a45" p={[2.95, 2.6, -2.2]} s={[0.025, 2.6, 0.025]} />
    <Tor c="#c9973f" p={[2.95, 3.95, -2.2]} s={0.22} />
    <B c="#6b4a2e" p={[2.95, 1.15, -2.2]} s={[0.5, 0.42, 0.42]} />
  </group>);

const MachineSet: React.FC<{f: number; extra?: boolean; release?: number}> = ({f, extra, release = 0}) => {
  const burst = release * (0.7 + 0.3 * Math.sin(f * 0.3));
  return <group>
    <Tex id="mach-wall" p={[0, 2.1, -3.5]} s={[13, 4.6]} draw={stoneWall('#33406a', '#1e2a4a')} />
    <Tex id="mach-floor" p={[0, 0, 0.4]} s={[13, 8]} r={[-Math.PI / 2, 0, 0]} draw={cobble('#2c3a5e', '#182238')} />
    <Sign text="RUANG MESIN" p={[-1.95, 3.62, -3.4]} w={2.0} h={0.48} bg="#2f6f73" />
    <Sign text="JANGAN SENTUH|RODA GIGI" p={[2.5, 3.5, -3.4]} w={1.5} h={0.74} bg="#b3261e" />
    {/* giant gear he winds (centre-right) + meshing gears */}
    <Gear p={[0.78, 1.62, -1.95]} r={1.22} rot={f * 0.012 + release * 0.6} teeth={16} />
    <Gear p={[-0.95, 2.55, -2.3]} r={0.72} c="#8a6420" c2="#5a4218" rot={-f * 0.02} teeth={13} />
    <Gear p={[2.45, 2.7, -2.4]} r={0.58} rot={-f * 0.025} teeth={12} />
    <Gear p={[-1.85, 1.05, -2.5]} r={0.55} c="#6e7280" c2="#454a58" rot={f * 0.022} teeth={11} />
    <Gear p={[2.6, 0.72, -2.2]} r={0.66} c="#8a6420" c2="#5a4218" rot={f * 0.018} teeth={12} />
    {/* crank handle at his hands */}
    <group position={[-0.08, 0.92, -0.9]} rotation={[0, 0, (f % 36) / 36 * Math.PI * 2]}>
      <B c="#5a4218" p={[0.14, 0, 0]} s={[0.3, 0.07, 0.07]} />
      <C c="#c9973f" p={[0.28, 0, 0.12]} s={[0.05, 0.3, 0.05]} r={[Math.PI / 2, 0, 0]} />
    </group>
    <C c="#3a2c1c" p={[-0.08, 0.92, -1.4]} s={[0.07, 1.0, 0.07]} r={[Math.PI / 2, 0, 0]} />
    {/* bell + chains above */}
    <Bell p={[-1.7, 3.35, -2.3]} s={0.46} swing={Math.sin(f * 0.13) * (0.08 + release * 0.3)} />
    {[-2.6, -0.4, 1.9].map((x, i) => <group key={i}>
      <C c="#454a58" p={[x, 3.2, -2.6]} s={[0.03, 1.7, 0.03]} />
      <Tor c="#6e7280" p={[x, 2.3, -2.6]} s={0.14} />
    </group>)}
    {/* pipes */}
    <C c="#2f6f73" p={[-3.0, 2.0, -3.0]} s={[0.13, 4.0, 0.13]} />
    <C c="#c9973f" p={[3.05, 2.0, -3.0]} s={[0.11, 4.0, 0.11]} />
    <Tor c="#c8432a" p={[-3.0, 1.25, -2.8]} s={0.2} />
    <LampHang p={[0, 3.45, -1.1]} />
    {extra && <group>
      <PocketClock p={[0.78, 1.62, -1.55]} s={0.42} glow />
      <Sign text="1 JAM" p={[0.78, 2.62, -1.5]} w={0.95} h={0.42} bg="#f2e3c0" fg="#7a2f1c" />
      {Array.from({length: 14}, (_, i) => { const a = i / 14 * Math.PI * 2 + f * 0.02;
        return <Glow key={i} c="#ffdf8a" p={[0.78 + Math.cos(a) * 0.85, 1.62 + Math.sin(a) * 0.85, -1.45]} s={0.045} />; })}
    </group>}
    {release > 0 && <group>
      <Glow c="#ffdf8a" p={[0.78, 1.62, -1.3]} s={0.55 * burst + 0.2} />
      {Array.from({length: 22}, (_, i) => { const a = R(i) * 6.28, d = 0.5 + R(i + 7) * 1.9 * release;
        return <Glow key={i} c="#ffe9a8" p={[0.78 + Math.cos(a) * d, 1.62 + Math.sin(a) * d * 0.8, -1.2]} s={0.05} />; })}
      <Sign text="DENTANG KE-13!" p={[-1.85, 2.5, -2.6]} w={1.7} h={0.48} bg="#f2e3c0" fg="#b3261e" r={[0, 0.12, -0.04]} />
    </group>}
    <WindKey p={[-2.45, 0.02, -0.5]} s={1.2} r={[0, 0, 0.2]} />
    {[[-2.8, 0.7], [2.9, 0.8]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
      <B c="#5a3a22" p={[0, 0.3, 0]} s={[0.85, 0.6, 0.65]} /><Gear p={[0, 0.85, 0.1]} r={0.24} teeth={10} rot={i * 2} /></group>)}
  </group>;
};

const CutawaySet: React.FC<{f: number}> = ({f}) => (
  <group>
    <Tex id="sky-night" p={[0, 3.4, -4.6]} s={[17, 8.5]} draw={skyNight} basic />
    <Tex id="cob-night" p={[0, 0, 0.6]} s={[15, 9]} r={[-Math.PI / 2, 0, 0]} draw={cobble('#3d4a72', '#26324e')} />
    {/* tower shell: two stone pillars + floors, interior exposed */}
    <Tex id="cut-stone-l" p={[-1.55, 2.05, -2.9]} s={[0.75, 4.2]} draw={stoneWall('#4a5a8a', '#2c3a5e')} />
    <Tex id="cut-stone-r" p={[1.55, 2.05, -2.9]} s={[0.75, 4.2]} draw={stoneWall('#4a5a8a', '#2c3a5e')} />
    <B c="#2c3a5e" p={[0, 4.22, -2.9]} s={[3.9, 0.28, 0.7]} />
    <Cone c="#7a2f3a" p={[0, 4.95, -2.9]} s={[2.2, 1.35, 1.1]} r={[0, Math.PI / 4, 0]} />
    <Glow c="#ffd98a" p={[0, 5.72, -2.9]} s={0.12} />
    {[3.18, 2.12, 1.06].map((y, i) => <B key={i} c="#6b4a2e" p={[0, y, -2.85]} s={[2.45, 0.14, 0.75]} />)}
    <B c="#16235a" p={[0, 2.1, -3.35]} s={[2.45, 4.2, 0.1]} />
    {/* top: bell */}
    <Bell p={[0, 3.72, -2.8]} s={0.44} swing={Math.sin(f * 0.16) * 0.28} />
    <Sign text="LONCENG" p={[-1.55, 3.72, -2.45]} w={1.05} h={0.34} bg="#2f6f73" />
    {/* middle: clock face from inside + gears */}
    <ClockFace p={[-0.55, 2.68, -2.95]} r={0.46} hour={0.05} min={-0.05} glow />
    <Gear p={[0.62, 2.68, -3.0]} r={0.42} rot={f * 0.02} teeth={12} />
    <Sign text="MUKA JAM" p={[1.42, 2.68, -2.45]} w={1.05} h={0.34} bg="#2f6f73" />
    {/* machine room: giant gear + glowing extra clock at its heart */}
    <Gear p={[0.35, 1.6, -3.05]} r={0.52} rot={f * 0.014} teeth={14} />
    <Gear p={[-0.72, 1.5, -3.1]} r={0.34} c="#8a6420" c2="#5a4218" rot={-f * 0.024} teeth={11} />
    <PocketClock p={[0.35, 1.6, -2.72]} s={0.3} glow />
    <Sign text="JAM EKSTRA" p={[-1.5, 1.62, -2.45]} w={1.2} h={0.38} bg="#f2e3c0" fg="#b3261e" />
    <Sign text="RUANG MESIN" p={[1.4, 1.35, -2.45]} w={1.25} h={0.36} bg="#2f6f73" />
    {/* stairs zigzag + door */}
    {Array.from({length: 6}, (_, i) => <B key={i} c="#42538a" p={[-0.95 + i * 0.34, 0.18 + i * 0.16, -3.05]} s={[0.36, 0.14, 0.55]} />)}
    <B c="#4a3220" p={[0.95, 0.5, -3.1]} s={[0.62, 1.0, 0.1]} />
    <Sign text="MENARA JAM" p={[0, 0.32, -2.5]} w={1.6} h={0.4} bg="#7a2f1c" />
    <SideHouse p={[-3.0, 0, -3.1]} c="#5a4a72" roof="#7a2f3a" sign="TOKO JAM" />
    <SideHouse p={[3.05, 0, -3.1]} c="#2f5a66" roof="#4a3468" sign="ALUN-ALUN" />
    <StreetLamp p={[-2.2, 0, -1.2]} /><StreetLamp p={[2.25, 0, -1.2]} />
    {Array.from({length: 12}, (_, i) => { const a = i / 12 * Math.PI * 2 + f * 0.025;
      return <Glow key={i} c="#ffdf8a" p={[0.35 + Math.cos(a) * 0.62, 1.6 + Math.sin(a) * 0.62, -2.6]} s={0.04} />; })}
  </group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'sembunyi': case 'catat': case 'menunggu':
      return <WorkshopSet f={f} />;
    case 'perintah': case 'menolak':
      return <WorkshopSet f={f} order />;
    case 'dentang':
      return <SquareSet f={f} mode="night" bell />;
    case 'tengahmalam':
      return <SquareSet f={f} mode="night" bell tally />;
    case 'berhantu':
      return <SquareSet f={f} mode="night" doorSign="DILARANG NAIK" />;
    case 'naik':
      return <StairsSet f={f} />;
    case 'putar': case 'rahasia':
      return <MachineSet f={f} />;
    case 'nah':
      return <CutawaySet f={f} />;
    case 'simpan':
      return <MachineSet f={f} extra />;
    case 'geser':
      return <SquareSet f={f} mode="sepia" />;
    case 'lepas':
      return <MachineSet f={f} extra release={cl((t - 0.35) / 0.4)} />;
    case 'tambahan':
      return <SquareSet f={f} mode="dawn" bell />;
    case 'duabelas':
      return <SquareSet f={f} mode="dawn" minHand={0} />;
    default:
      return <WorkshopSet f={f} />;
  }
};
export const SetAfter: React.FC<P> = () => null;
