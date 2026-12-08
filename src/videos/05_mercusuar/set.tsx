// Set: one shared space (back wall z=-3.5) redressed per shot — lamp room, storm sea +
// striped tower, dock, spiral-stair cutaway, cliff mirror, beam diagram, ship deck, dawn desk.
// Dense layered sets, saturated night-blue family + warm lamp accent, legible in-scene lettering.
// Kit primitives + canvas textures only. Furniture visual-only (see solids.ts).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_mercusuar/vo_track.mp3', bed: null};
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
const Rock: React.FC<{c: string; p: V; s: number; r?: V}> = ({c, p, s, r}) => <mesh geometry={rockG} material={mat(c)} position={p} scale={[s, s * 0.78, s]} rotation={r} castShadow receiveShadow />;
const Glow: React.FC<{c: string; p: V; s: number}> = ({c, p, s}) => <mesh position={p} scale={[s, s, s]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>;
const Glass: React.FC<{p: V; s: V; r?: V; o?: number; c?: string}> = ({p, s, r, o = 0.16, c = '#bfe4ff'}) => <mesh position={p} scale={s} rotation={r}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color={c} transparent opacity={o} depthWrite={false} /></mesh>;
/** translucent light beam: a stretched, tapered box from p, length len, yaw/pitch in rad */
const Beam: React.FC<{p: V; len: number; yaw: number; pitch?: number; o?: number; w?: number}> = ({p, len, yaw, pitch = 0, o = 0.34, w = 0.5}) =>
  <mesh position={[p[0] + Math.sin(yaw) * len / 2, p[1] + Math.sin(pitch) * len / 2, p[2] + Math.cos(yaw) * len / 2]} rotation={[0, yaw, pitch]} scale={[w * 0.55, w * 0.34, len]}>
    <boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color="#ffe9a8" transparent opacity={o} depthWrite={false} toneMapped={false} /></mesh>;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const R = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#173a5e', fg = '#ffe9a8', r}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(6, 6, c.width - 12, c.height - 12);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('|'); g.font = `bold ${Math.min(c.height / lines.length * 0.6, 860 / Math.max(...lines.map((l) => l.length)))}px Georgia, serif`;
    lines.forEach((l, i) => g.fillText(l, 256, c.height * (i + 0.5) / lines.length, 470));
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
const nightSky = (storm = false) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1e42'); gr.addColorStop(0.6, '#1d3a6e'); gr.addColorStop(1, '#2c5288');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (!storm) for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + R(i) * 0.65})`; const s = 1.5 + R(i + 9) * 3; g.fillRect(R(i + 3) * w, R(i + 21) * h * 0.8, s, s); }
  g.fillStyle = '#f7efce'; g.beginPath(); g.arc(w * 0.8, h * 0.16, w * 0.055, 0, 7); g.fill();
  g.fillStyle = 'rgba(13,30,66,.85)'; g.beginPath(); g.arc(w * 0.825, h * 0.145, w * 0.048, 0, 7); g.fill();
  for (let i = 0; i < (storm ? 14 : 7); i++) { const x = R(i + 40) * w, y = R(i + 60) * h * 0.42, s = 60 + R(i + 7) * 130;
    g.fillStyle = storm ? 'rgba(24,36,64,.92)' : 'rgba(30,48,86,.75)';
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.5, y + R(i + k) * 14, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const dawnSky = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a6ea8'); gr.addColorStop(0.5, '#e8906a'); gr.addColorStop(0.78, '#f7c948'); gr.addColorStop(1, '#fbe3a0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(w * 0.68, h * 0.72, w * 0.09, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,240,214,.9)';
  for (let i = 0; i < 8; i++) { const x = R(i + 3) * w, y = h * (0.12 + R(i + 21) * 0.4), s = 46 + R(i + 7) * 90;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.52, y + R(i + k) * 10, s, s * 0.32, 0, 0, 7); g.fill(); } }
  g.strokeStyle = 'rgba(40,40,60,.8)'; g.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const x = w * (0.12 + R(i + 31) * 0.7), y = h * (0.18 + R(i + 41) * 0.3);
    g.beginPath(); g.moveTo(x - 22, y); g.quadraticCurveTo(x - 8, y - 13, x, y); g.quadraticCurveTo(x + 8, y - 13, x + 22, y); g.stroke(); }
};
const seaTex = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1d4a72'); gr.addColorStop(1, '#12304e');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) { const y = R(i + 5) * h, x = R(i + 15) * w, len = 30 + R(i + 25) * 120;
    g.strokeStyle = `rgba(190,228,255,${0.16 + R(i) * 0.4})`; g.lineWidth = 2 + R(i + 2) * 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + len / 2, y - 8 - R(i + 8) * 10, x + len, y); g.stroke(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.1 + R(i + 50) * 0.3})`;
    g.beginPath(); g.ellipse(R(i + 55) * w, R(i + 65) * h, 8 + R(i + 6) * 26, 3 + R(i + 4) * 6, 0, 0, 7); g.fill(); }
};
const stone = (base: string) => (g: G, w: number, h: number) => {
  g.fillStyle = '#2c3444'; g.fillRect(0, 0, w, h);
  const bh = h / 10, bw = w / 6;
  for (let row = 0; row < 10; row++) for (let i = -1; i < 7; i++) {
    const x = i * bw + (row % 2) * bw / 2, y = row * bh, v = R(row * 31 + i * 7);
    g.fillStyle = base; g.globalAlpha = 0.8 + v * 0.2; g.fillRect(x + 4, y + 4, bw - 8, bh - 8); g.globalAlpha = 1;
    if (v > 0.8) { g.fillStyle = 'rgba(20,26,40,.25)'; g.fillRect(x + bw * 0.15, y + bh * 0.3, bw * 0.5, bh * 0.4); } }
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(16,22,36,${0.06 + R(i) * 0.12})`; g.beginPath(); g.ellipse(R(i + 40) * w, R(i + 80) * h, 24 + R(i + 9) * 80, 10 + R(i + 3) * 30, 0, 0, 7); g.fill(); }
};
const wood = (g: G, w: number, h: number) => {
  g.fillStyle = '#6a4a2c'; g.fillRect(0, 0, w, h);
  const pw = w / 7;
  for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#75522f' : '#5f4026'; g.fillRect(i * pw + 3, 0, pw - 6, h);
    g.strokeStyle = 'rgba(40,26,14,.5)'; g.lineWidth = 2;
    for (let k = 0; k < 5; k++) { g.beginPath(); const x = i * pw + pw * (0.2 + R(i * 9 + k) * 0.6); g.moveTo(x, 0); g.bezierCurveTo(x + 8, h * 0.3, x - 8, h * 0.6, x + 4, h); g.stroke(); }
    g.fillStyle = '#2e2014'; g.beginPath(); g.arc(i * pw + pw / 2, 26, 6, 0, 7); g.arc(i * pw + pw / 2, h - 26, 6, 0, 7); g.fill(); }
};
const chart = (g: G, w: number, h: number) => {
  g.fillStyle = '#e9dcb8'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#b8d4e2'; g.fillRect(0, h * 0.42, w, h * 0.58);
  g.fillStyle = '#d9c48e'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h * 0.3);
  g.bezierCurveTo(w * 0.7, h * 0.52, w * 0.4, h * 0.34, 0, h * 0.5); g.closePath(); g.fill();
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, h * 0.5); g.bezierCurveTo(w * 0.4, h * 0.34, w * 0.7, h * 0.52, w, h * 0.3); g.stroke();
  g.fillStyle = '#b3261e'; g.beginPath(); g.arc(w * 0.3, h * 0.4, 16, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.fillRect(w * 0.3 - 7, h * 0.4 - 34, 14, 30);
  g.strokeStyle = '#b3261e'; g.lineWidth = 7;
  for (const [x, y] of [[0.62, 0.66], [0.76, 0.78], [0.52, 0.82]]) { g.beginPath(); g.moveTo(w * x - 20, h * y - 20); g.lineTo(w * x + 20, h * y + 20); g.moveTo(w * x + 20, h * y - 20); g.lineTo(w * x - 20, h * y + 20); g.stroke(); }
  g.strokeStyle = '#2c5a7a'; g.lineWidth = 5; g.setLineDash([16, 12]);
  g.beginPath(); g.moveTo(w * 0.06, h * 0.9); g.bezierCurveTo(w * 0.35, h * 0.72, w * 0.6, h * 0.94, w * 0.94, h * 0.6); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#3a2c1c'; g.font = `bold ${h * 0.11}px Georgia,serif`; g.textAlign = 'center'; g.fillText('PETA KARANG', w / 2, h * 0.14);
  g.font = `bold ${h * 0.075}px Georgia,serif`; g.fillStyle = '#b3261e'; g.fillText('AWAS KARANG', w * 0.66, h * 0.58);
  g.strokeStyle = '#3a2c1c'; g.lineWidth = 9; g.strokeRect(6, 6, w - 12, h - 12);
};
const logPage = (g: G, w: number, h: number) => {
  g.fillStyle = '#f4ecd4'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#173a5e'; g.fillRect(0, 0, w, h * 0.17);
  g.fillStyle = '#ffe9a8'; g.font = `bold ${h * 0.1}px Georgia,serif`; g.textAlign = 'center'; g.fillText('BUKU CATATAN', w / 2, h * 0.125);
  g.strokeStyle = 'rgba(90,110,140,.55)'; g.lineWidth = 3;
  for (let i = 0; i < 7; i++) { const y = h * (0.3 + i * 0.095); g.beginPath(); g.moveTo(w * 0.08, y); g.lineTo(w * 0.92, y); g.stroke(); }
  g.strokeStyle = '#2c3a56'; g.lineWidth = 5; g.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const y = h * (0.28 + i * 0.095); g.beginPath(); let x = w * 0.12; g.moveTo(x, y);
    while (x < w * (0.55 + R(i + 3) * 0.3)) { x += 26 + R(i * 7 + x) * 30; g.quadraticCurveTo(x - 14, y - 12 - R(x) * 8, x, y); } g.stroke();
    g.fillStyle = '#2c7a4a'; g.font = `bold ${h * 0.07}px Georgia,serif`; g.textAlign = 'right'; g.fillText('SELAMAT', w * 0.94, y + 4); }
  g.strokeStyle = '#7a5a2c'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
};
const compassFace = (g: G, w: number, h: number) => {
  g.fillStyle = '#f4ecd4'; g.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2, rad = Math.min(w, h) * 0.46;
  g.fillStyle = '#173a5e'; g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.fill();
  g.fillStyle = '#fbf4dc'; g.beginPath(); g.arc(cx, cy, rad * 0.9, 0, 7); g.fill();
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, big = i % 4 === 0;
    g.strokeStyle = '#3a2c1c'; g.lineWidth = big ? 8 : 4; g.beginPath();
    g.moveTo(cx + Math.cos(a) * rad * (big ? 0.68 : 0.78), cy + Math.sin(a) * rad * (big ? 0.68 : 0.78));
    g.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88); g.stroke(); }
  g.fillStyle = '#b3261e'; g.beginPath(); g.moveTo(cx, cy - rad * 0.82); g.lineTo(cx - rad * 0.13, cy); g.lineTo(cx + rad * 0.13, cy); g.closePath(); g.fill();
  g.fillStyle = '#2c3a56'; g.beginPath(); g.moveTo(cx, cy + rad * 0.82); g.lineTo(cx - rad * 0.13, cy); g.lineTo(cx + rad * 0.13, cy); g.closePath(); g.fill();
  g.fillStyle = '#d8b040'; g.beginPath(); g.arc(cx, cy, rad * 0.12, 0, 7); g.fill();
  g.fillStyle = '#173a5e'; g.font = `bold ${rad * 0.34}px Georgia,serif`; g.textAlign = 'center'; g.fillText('U', cx, cy - rad * 0.88 + rad * 0.3);
};
// ---------- shared pieces ----------
const Rain: React.FC<{f: number; n?: number}> = ({f, n = 42}) => <>
  {Array.from({length: n}, (_, i) => { const x = -3.4 + R(i + 7) * 6.8, y = 3.6 - ((R(i + 17) * 4 + f * 0.09) % 4), z = -2.6 + R(i + 27) * 2.6;
    return <B key={i} c="#bfe0ff" p={[x, y, z]} s={[0.014, 0.34, 0.014]} r={[0, 0, 0.32]} />; })}
</>;
const Waves: React.FC<{f: number; y?: number}> = ({f, y = 0.12}) => <>
  {Array.from({length: 16}, (_, i) => { const x = -3.6 + i * 0.48 + Math.sin(f / 14 + i * 1.7) * 0.09, s = 0.22 + R(i + 3) * 0.18;
    return <S key={i} c={i % 3 ? '#2c6a9a' : '#a8d4f2'} p={[x, y + Math.sin(f / 11 + i * 2.1) * 0.07, -2.5 + (i % 4) * 0.55]} s={[s, s * 0.42, s * 0.7]} />; })}
</>;
const Tower: React.FC<{p: V; hgt?: number; lit: number; f: number; beamOff?: boolean}> = ({p, hgt = 4.4, lit, f, beamOff}) => {
  const bands = 6, bh = hgt / bands;
  return <group position={p}>
    {Array.from({length: bands}, (_, i) => { const r0 = 0.62 - i * 0.045;
      return <C key={i} c={i % 2 ? '#f2ead8' : '#c8432a'} p={[0, bh * (i + 0.5), 0]} s={[r0, bh + 0.02, r0]} />; })}
    <C c="#2c3444" p={[0, hgt + 0.09, 0]} s={[0.62, 0.18, 0.62]} />
    <C c="#ffe9a8" p={[0, hgt + 0.48, 0]} s={[0.4, 0.6, 0.4]} />
    {lit > 0.03 && <><Glow c="#fff3c4" p={[0, hgt + 0.48, 0]} s={0.34 * lit + 0.08} />
      {!beamOff && <Beam p={[0, hgt + 0.48, 0]} len={5.2} yaw={Math.sin(f / 46) * 0.9 + 0.5} o={0.3 * lit} w={0.62} />}</>}
    <Cone c="#173a5e" p={[0, hgt + 1.05, 0]} s={[0.58, 0.62, 0.58]} />
    <B c="#3a2c1c" p={[0, 0.55, 0.56]} s={[0.44, 1.1, 0.1]} />
    <Glow c="#ffd98a" p={[0.3, hgt * 0.55, 0.42]} s={0.09} />
    <B c="#2c3444" p={[0.3, hgt * 0.55, 0.4]} s={[0.2, 0.3, 0.06]} />
  </group>;
};
const Ship: React.FC<{p: V; tilt?: number; f: number; sail?: boolean}> = ({p, tilt = 0, f, sail = true}) =>
  <group position={[p[0], p[1] + Math.sin(f / 17) * 0.05, p[2]]} rotation={[0, 0, tilt + Math.sin(f / 21) * 0.02]}>
    <B c="#5a3a22" p={[0, 0.32, 0]} s={[2.5, 0.62, 0.72]} />
    <B c="#7a4a2a" p={[0, 0.68, 0]} s={[2.7, 0.14, 0.86]} />
    <B c="#c8432a" p={[0, 0.12, 0.38]} s={[2.5, 0.16, 0.04]} />
    <Cone c="#5a3a22" p={[1.45, 0.42, 0]} s={[0.42, 0.9, 0.36]} r={[0, 0, -Math.PI / 2]} />
    <C c="#3a2c1c" p={[-0.25, 1.65, 0]} s={[0.07, 2.1, 0.07]} />
    {sail && <><B c="#f4ead6" p={[0.28, 1.85, 0.02]} s={[0.95, 1.25, 0.05]} r={[0, 0, 0.06]} />
      <B c="#c8432a" p={[0.28, 2.18, 0.06]} s={[0.95, 0.2, 0.03]} /></>}
    <B c="#8a5a32" p={[-1.05, 0.95, 0]} s={[0.62, 0.5, 0.6]} />
    <Glow c="#ffd98a" p={[-1.05, 1.3, 0.2]} s={0.11} />
    <B c="#2c3444" p={[-1.05, 1.3, 0.16]} s={[0.22, 0.3, 0.06]} />
    {[-0.8, -0.35, 0.1, 0.55].map((x, i) => <Glow key={i} c="#ffd98a" p={[x, 0.38, 0.38]} s={0.07} />)}
  </group>;
const Rocks: React.FC<{p: V; big?: number}> = ({p, big = 1}) => <group position={p}>
  <Rock c="#3d4658" p={[0, 0.3 * big, 0]} s={0.72 * big} r={[0.4, 0.8, 0.2]} />
  <Rock c="#2e3646" p={[0.75 * big, 0.18 * big, 0.25]} s={0.5 * big} r={[1.1, 0.3, 0.6]} />
  <Rock c="#4a5468" p={[-0.7 * big, 0.15 * big, 0.3]} s={0.44 * big} r={[0.2, 1.4, 0.9]} />
  <S c="#eaf6ff" p={[0.2, 0.1, 0.55 * big]} s={[0.85 * big, 0.16, 0.4]} />
</group>;
const Crates: React.FC<{p: V; label?: boolean}> = ({p, label}) => <group position={p}>
  <B c="#a87a44" p={[0, 0.32, 0]} s={[0.68, 0.64, 0.62]} />
  <B c="#8a5f30" p={[0.72, 0.26, 0.1]} s={[0.56, 0.52, 0.54]} r={[0, 0.3, 0]} />
  <B c="#b98c52" p={[0.12, 0.92, 0]} s={[0.56, 0.52, 0.54]} r={[0, -0.18, 0]} />
  {label && <Sign text="MUATAN" p={[0, 0.34, 0.33]} w={0.6} h={0.24} bg="#5a3a1c" fg="#ffe9a8" />}
</group>;
const Barrel: React.FC<{p: V}> = ({p}) => <group position={p}>
  <C c="#7a4a2a" p={[0, 0.36, 0]} s={[0.3, 0.72, 0.3]} />
  <Tor c="#2c3444" p={[0, 0.58, 0]} s={0.3} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#2c3444" p={[0, 0.16, 0]} s={0.3} r={[Math.PI / 2, 0, 0]} />
</group>;
const Lantern: React.FC<{p: V}> = ({p}) => <group position={p}>
  <C c="#2c3444" p={[0, 0.75, 0]} s={[0.045, 1.5, 0.045]} />
  <B c="#2c3444" p={[0, 1.62, 0]} s={[0.3, 0.42, 0.3]} />
  <Glow c="#ffd98a" p={[0, 1.62, 0.1]} s={0.13} />
</group>;
// ---------- locations ----------
const LampRoom: React.FC<{f: number; lit: number; dawn?: boolean; desk?: boolean}> = ({f, lit, dawn, desk}) => <>
  <Tex id={dawn ? 'dawnwall' : 'stonewall'} p={[0, 2.1, -3.48]} s={[13, 5.4]} draw={stone(dawn ? '#7a6a58' : '#4a5a72')} />
  <Tex id="woodfloor" p={[0, -0.02, -0.6]} s={[13, 6]} r={[-Math.PI / 2, 0, 0]} draw={wood} />
  {/* big arched window with storm/dawn outside */}
  <Tex id={dawn ? 'dawnwin' : 'nightwin'} p={[-1.85, 2.35, -3.42]} s={[2.1, 2.9]} draw={dawn ? dawnSky : nightSky(true)} basic />
  <B c="#2c3444" p={[-1.85, 3.86, -3.38]} s={[2.3, 0.16, 0.1]} /><B c="#2c3444" p={[-1.85, 0.86, -3.38]} s={[2.3, 0.16, 0.1]} />
  <B c="#2c3444" p={[-2.94, 2.35, -3.38]} s={[0.14, 3.1, 0.1]} /><B c="#2c3444" p={[-0.76, 2.35, -3.38]} s={[0.14, 3.1, 0.1]} />
  <B c="#2c3444" p={[-1.85, 2.35, -3.38]} s={[0.09, 2.9, 0.08]} /><B c="#2c3444" p={[-1.85, 2.35, -3.38]} s={[2.1, 0.09, 0.08]} />
  {/* the great lens */}
  <group position={[0.95, 0, -1.5]}>
    <C c="#3d4658" p={[0, 0.45, 0]} s={[0.62, 0.9, 0.62]} />
    <C c="#d8b040" p={[0, 0.95, 0]} s={[0.58, 0.14, 0.58]} />
    <C c={lit > 0.05 ? '#ffe9a8' : '#33404f'} p={[0, 1.62, 0]} s={[0.52, 1.2, 0.52]} />
    {[1.18, 1.45, 1.72, 1.99].map((y, i) => <Tor key={i} c="#b8860b" p={[0, y, 0]} s={0.53} r={[Math.PI / 2, 0, 0]} />)}
    {lit > 0.03 && <><Glow c="#fff3c4" p={[0, 1.62, 0.25]} s={0.42 * lit + 0.06} />
      <Beam p={[0, 1.62, 0]} len={4.6} yaw={Math.sin(f / 40) * 0.75 - 0.4} o={0.26 * lit} w={0.7} /></>}
    <Cone c="#173a5e" p={[0, 2.48, 0]} s={[0.66, 0.52, 0.66]} />
  </group>
  {/* lever pedestal the keeper pushes (hidden on desk shots so it never covers the keeper) */}
  {!desk && <group position={[0.0, 0, -0.8]}>
    <B c="#3d4658" p={[0, 0.42, 0]} s={[0.4, 0.84, 0.4]} />
    <C c="#b3261e" p={[0.12, 1.12, 0]} s={[0.045, 0.62, 0.045]} r={[0, 0, lit > 0.5 ? -0.5 : 0.55]} />
    <S c="#e0483a" p={[lit > 0.5 ? 0.28 : -0.05, 1.4, 0]} s={[0.11, 0.11, 0.11]} />
    <Sign text={lit > 0.5 ? 'NYALA' : 'PADAM'} p={[0, 0.45, 0.22]} w={0.38} h={0.2} bg={lit > 0.5 ? '#2c7a4a' : '#7a1e16'} fg="#fff4d6" />
  </group>}
  <Sign text="RUANG LAMPU" p={[0.55, 3.45, -3.4]} w={1.9} h={0.42} />
  <Tex id="chart" p={[2.35, 2.5, -3.42]} s={[1.7, 1.35]} draw={chart} basic />
  {/* clock + gauge + shelf of oil cans */}
  <C c="#f4ecd4" p={[-1.05, 3.35, -3.4]} s={[0.3, 0.08, 0.3]} r={[Math.PI / 2, 0, 0]} />
  <B c="#2c3444" p={[-1.05, 3.47, -3.34]} s={[0.045, 0.24, 0.03]} /><B c="#2c3444" p={[-0.96, 3.35, -3.34]} s={[0.18, 0.045, 0.03]} />
  <B c="#5a3a22" p={[2.5, 1.15, -3.1]} s={[1.5, 0.1, 0.5]} />
  {[2.0, 2.4, 2.8].map((x, i) => <group key={i} position={[x, 1.2, -3.1]}>
    <C c={['#c8432a', '#2f7a7e', '#d8b040'][i]} p={[0, 0.22, 0]} s={[0.15, 0.44, 0.15]} />
    <C c="#2c3444" p={[0, 0.5, 0]} s={[0.07, 0.14, 0.07]} /></group>)}
  <C c="#8a94a6" p={[3.3, 1.9, -3.3]} s={[0.09, 3.8, 0.09]} />
  <Tor c="#b3261e" p={[3.3, 1.5, -3.14]} s={0.2} />
  {desk && <>
    <B c="#5a3a22" p={[-0.35, 0.78, -1.3]} s={[1.9, 0.12, 0.95]} />
    {[-1.15, 0.45].map((x, i) => <B key={i} c="#4a2e1a" p={[x, 0.38, -1.3]} s={[0.14, 0.76, 0.85]} />)}
    <Tex id="logpage" p={[-0.3, 1.06, -1.17]} s={[1.05, 0.78]} r={[-0.5, 0, 0]} draw={logPage} basic />
    <C c="#2c3444" p={[0.42, 0.95, -1.15]} s={[0.05, 0.24, 0.05]} r={[0, 0, 0.7]} />
    <Glow c="#ffd98a" p={[-1.05, 1.12, -1.2]} s={0.12} />
    <B c="#2c3444" p={[-1.05, 1.12, -1.24]} s={[0.24, 0.34, 0.08]} />
    <B c="#f4ead6" p={[0.55, 0.9, -0.7]} s={[0.4, 0.07, 0.3]} r={[0, 0.4, 0]} />
  </>}
</>;
const Exterior: React.FC<{f: number; lit: number; storm?: boolean; dawn?: boolean; wreck?: boolean; sign?: boolean}> = ({f, lit, storm, dawn, wreck, sign}) => <>
  <Tex id={dawn ? 'dawnsky' : storm ? 'stormsky' : 'nightsky'} p={[0, 3.1, -3.48]} s={[14, 6.6]} draw={dawn ? dawnSky : nightSky(storm)} basic />
  <Tex id="sea" p={[0, -0.02, -0.7]} s={[14, 6.4]} r={[-Math.PI / 2, 0, 0]} draw={seaTex} />
  <Tower p={[-1.85, 0, -2.45]} lit={lit} f={f} />
  <Rock c="#3d4658" p={[-1.85, 0.12, -1.9]} s={1.05} r={[0.3, 0.7, 0.1]} />
  <Ship p={[1.15, 0.28, -2.35]} tilt={wreck ? 0.24 : 0} f={f} sail={!wreck} />
  <Rocks p={[2.35, 0, -1.75]} big={wreck ? 1.25 : 0.95} />
  <Rocks p={[-0.35, 0, -2.9]} big={0.6} />
  <Waves f={f} y={storm ? 0.3 : 0.14} />
  {storm && <><Rain f={f} n={52} />
    <S c="#a8d4f2" p={[-1.1, 0.95 + Math.sin(f / 9) * 0.12, -1.85]} s={[0.58, 0.42, 0.4]} />
    <S c="#7ab2dd" p={[-0.45, 0.6 + Math.cos(f / 8) * 0.1, -1.7]} s={[0.44, 0.32, 0.36]} /></>}
  {sign && <Sign text="MERCUSUAR|KARANG" p={[-1.85, 1.35, -1.72]} w={1.25} h={0.72} />}
  <Sign text="AWAS KARANG" p={[1.9, 1.15, -1.35]} w={0.95} h={0.34} bg="#b3261e" fg="#fff4d6" r={[0, -0.15, 0.05]} />
  <C c="#5a3a22" p={[1.9, 0.5, -1.42]} s={[0.06, 1.1, 0.06]} />
</>;
const Dock: React.FC<{f: number}> = ({f}) => <>
  <Tex id="nightsky2" p={[0, 3.1, -3.48]} s={[14, 6.6]} draw={nightSky()} basic />
  <Tex id="dockwood" p={[0, -0.02, -0.5]} s={[13, 6]} r={[-Math.PI / 2, 0, 0]} draw={wood} />
  {/* torn hull behind */}
  <group position={[0.4, 0, -2.7]} rotation={[0, 0, 0.05]}>
    <B c="#5a3a22" p={[0, 1.15, 0]} s={[4.6, 1.7, 0.5]} />
    <B c="#7a4a2a" p={[0, 2.05, 0]} s={[4.8, 0.18, 0.66]} />
    <B c="#c8432a" p={[0, 0.55, 0.27]} s={[4.6, 0.22, 0.05]} />
    <S c="#14100c" p={[0.85, 1.05, 0.28]} s={[0.62, 0.5, 0.1]} />
    {[0, 1, 2, 3].map((i) => <B key={i} c="#a87a44" p={[0.62 + i * 0.22, 0.72 + (i % 2) * 0.5, 0.34]} s={[0.13, 0.75, 0.05]} r={[0, 0, (i - 1.5) * 0.4]} />)}
    {[-1.7, -1.05, -0.4, 0.25].map((x, i) => <Glow key={i} c="#ffd98a" p={[x, 1.5, 0.28]} s={0.1} />)}
    <C c="#3a2c1c" p={[-0.6, 3.1, 0]} s={[0.08, 2.2, 0.08]} />
    <B c="#f4ead6" p={[0.05, 3.25, 0]} s={[1.15, 1.35, 0.05]} r={[0, 0, -0.1]} />
  </group>
  <Sign text="DERMAGA" p={[-1.55, 2.62, -3.35]} w={1.35} h={0.42} />
  <Crates p={[-2.3, 0, -1.15]} label />
  <Crates p={[2.55, 0, -1.3]} />
  <Barrel p={[-1.55, 0, -0.55]} /><Barrel p={[2.15, 0, -0.5]} />
  <Lantern p={[-2.85, 0, -0.7]} /><Lantern p={[3.05, 0, -0.85]} />
  <Tor c="#c8a86a" p={[1.65, 0.09, -0.15]} s={0.34} r={[Math.PI / 2, 0, 0]} />
  <Tor c="#a87a44" p={[-0.9, 0.09, 0.25]} s={0.28} r={[Math.PI / 2, 0, 0]} />
</>;
const Stairs: React.FC<{f: number}> = ({f}) => <>
  <Tex id="stairwall" p={[0, 2.2, -3.48]} s={[13, 5.8]} draw={stone('#54627c')} />
  <Tex id="stairfloor" p={[0, -0.02, -0.6]} s={[13, 6]} r={[-Math.PI / 2, 0, 0]} draw={stone('#3d4658')} />
  {/* spiral steps around a central column (cutaway) */}
  <C c="#3d4658" p={[0.15, 2.0, -1.85]} s={[0.34, 4.0, 0.34]} />
  {Array.from({length: 17}, (_, i) => { const a = i * 0.52, x = 0.15 + Math.cos(a) * 1.05, z = -1.85 + Math.sin(a) * 0.62, y = 0.28 + i * 0.21;
    return <group key={i}>
      <B c={i % 2 ? '#8a94a6' : '#6e7a8e'} p={[x, y, z]} s={[1.05, 0.13, 0.52]} r={[0, -a, 0]} />
      <C c="#2c3444" p={[0.15 + Math.cos(a) * 1.5, y + 0.42, -1.85 + Math.sin(a) * 0.9]} s={[0.035, 0.85, 0.035]} />
    </group>; })}
  {[0.9, 2.2, 3.4].map((y, i) => <group key={i}>
    <Tex id="stairwin" p={[-2.55, y, -3.42]} s={[0.85, 1.15]} draw={nightSky(true)} basic />
    <B c="#2c3444" p={[-2.55, y, -3.38]} s={[0.08, 1.15, 0.07]} /></group>)}
  <Rain f={f} n={20} />
  <Sign text="TANGGA SPIRAL" p={[-1.95, 3.65, -3.4]} w={1.7} h={0.42} />
  <Sign text="RUANG LAMPU ↑" p={[-1.95, 2.95, -3.4]} w={1.45} h={0.38} bg="#2c7a4a" fg="#fff4d6" />
  {/* giant brass key in the foreground */}
  <group position={[1.5, 1.15, -0.35]} rotation={[0, -0.25, 0.5]}>
    <Tor c="#d8b040" p={[0, 0.42, 0]} s={0.3} />
    <C c="#d8b040" p={[0, -0.18, 0]} s={[0.07, 0.85, 0.07]} />
    <B c="#d8b040" p={[0.17, -0.42, 0]} s={[0.28, 0.11, 0.09]} />
    <B c="#d8b040" p={[0.14, -0.62, 0]} s={[0.22, 0.11, 0.09]} />
  </group>
  <Lantern p={[-2.9, 0, -1.0]} />
  <Barrel p={[2.9, 0, -1.5]} />
  <Crates p={[-2.75, 0, -2.1]} />
</>;
const Cliff: React.FC<{f: number; lit: number}> = ({f, lit}) => <>
  <Tex id="cliffsky" p={[0, 3.1, -3.48]} s={[14, 6.6]} draw={nightSky()} basic />
  <Tex id="cliffsea" p={[0, -0.02, -0.7]} s={[14, 6.4]} r={[-Math.PI / 2, 0, 0]} draw={seaTex} />
  <Tower p={[-2.75, 0, -2.9]} hgt={3.1} lit={lit} f={f} beamOff />
  {/* cliff + giant mirror */}
  <Rock c="#3d4658" p={[1.55, 0.55, -2.15]} s={1.5} r={[0.3, 0.6, 0.15]} />
  <Rock c="#2e3646" p={[2.6, 0.35, -1.8]} s={1.0} r={[1.0, 0.2, 0.5]} />
  <Rock c="#4a5468" p={[0.6, 0.25, -1.7]} s={0.75} r={[0.2, 1.2, 0.7]} />
  <group position={[0.85, 1.95, -1.95]} rotation={[0, -0.5, 0.08]}>
    <C c="#8a94a6" p={[0, 0, 0]} s={[0.92, 0.1, 0.92]} r={[Math.PI / 2, 0, 0]} />
    <C c="#d8f2ff" p={[0, 0, 0.07]} s={[0.8, 0.06, 0.8]} r={[Math.PI / 2, 0, 0]} />
    <Tor c="#d8b040" p={[0, 0, 0.09]} s={0.88} />
    <B c="#5a3a22" p={[-0.55, -1.05, -0.15]} s={[0.14, 1.3, 0.14]} r={[0, 0, 0.3]} />
    <B c="#5a3a22" p={[0.55, -1.05, -0.15]} s={[0.14, 1.3, 0.14]} r={[0, 0, -0.3]} />
    {lit > 0.03 && <Glow c="#fff3c4" p={[0, 0, 0.3]} s={0.34 * lit} />}
  </group>
  {lit > 0.03 && <>
    <B c="#ffe9a8" p={[-0.95, 2.95, -2.55]} s={[3.9, 0.12, 0.06]} r={[0, 0, -0.36]} />
    <B c="#ffe9a8" p={[1.75, 1.45, -2.1]} s={[2.3, 0.12, 0.06]} r={[0, 0, -0.5]} /></>}
  <Sign text="TEBING" p={[1.95, 3.05, -3.35]} w={1.0} h={0.4} bg="#3a3444" fg="#ffe9a8" />
  <Crates p={[2.85, 0, -0.95]} label />
  <Barrel p={[-2.2, 0, -1.0]} />
  <Waves f={f} y={0.12} />
</>;
const Cutaway: React.FC<{f: number}> = ({f}) => <>
  <Tex id="cutsky" p={[0, 3.15, -3.48]} s={[14, 6.7]} draw={nightSky()} basic />
  <Tex id="cutsea" p={[0, 0.55, -3.4]} s={[14, 1.5]} draw={seaTex} basic />
  <Tex id="cutfloor" p={[0, -0.02, -0.6]} s={[14, 6.4]} r={[-Math.PI / 2, 0, 0]} draw={seaTex} />
  <Tower p={[-2.45, 0.75, -2.7]} hgt={2.9} lit={1} f={f} beamOff />
  <Rock c="#3d4658" p={[0.55, 1.15, -2.5]} s={1.05} r={[0.3, 0.6, 0.15]} />
  <group position={[0.55, 2.45, -2.35]} rotation={[0, -0.45, 0.06]}>
    <C c="#d8f2ff" p={[0, 0, 0]} s={[0.62, 0.08, 0.62]} r={[Math.PI / 2, 0, 0]} />
    <Tor c="#d8b040" p={[0, 0, 0.06]} s={0.64} />
    <Glow c="#fff3c4" p={[0, 0, 0.22]} s={0.26} />
  </group>
  <Ship p={[2.35, 0.95, -2.6]} tilt={0.16} f={f} sail={false} />
  <Rocks p={[2.7, 0.55, -2.15]} big={0.85} />
  <B c="#ffe9a8" p={[-0.95, 3.3, -2.45]} s={[3.3, 0.13, 0.06]} r={[0, 0, -0.5]} />
  <B c="#fff3c4" p={[-0.95, 3.22, -2.42]} s={[3.3, 0.05, 0.06]} r={[0, 0, -0.5]} />
  <B c="#ffe9a8" p={[1.65, 1.85, -2.3]} s={[2.5, 0.13, 0.06]} r={[0, 0, -0.55]} />
  <B c="#fff3c4" p={[1.65, 1.77, -2.27]} s={[2.5, 0.05, 0.06]} r={[0, 0, -0.55]} />
  <Sign text="MERCUSUAR" p={[-1.85, 0.55, -2.2]} w={1.4} h={0.36} />
  <Sign text="CERMIN" p={[0.55, 3.45, -2.3]} w={1.15} h={0.36} bg="#7a4a12" fg="#fff4d6" />
  <Sign text="KARANG" p={[2.15, 0.5, -2.0]} w={1.05} h={0.36} bg="#b3261e" fg="#fff4d6" />
  <Sign text="ILUSTRASI" p={[0, 4.55, -3.3]} w={1.5} h={0.4} bg="#f4ead6" fg="#173a5e" />
  <Waves f={f} y={0.72} />
</>;
const Deck: React.FC<{f: number}> = ({f}) => <>
  <Tex id="decksky" p={[0, 3.1, -3.48]} s={[14, 6.6]} draw={nightSky()} basic />
  <Tex id="deckwood" p={[0, -0.02, -0.5]} s={[13, 6]} r={[-Math.PI / 2, 0, 0]} draw={wood} />
  <C c="#3a2c1c" p={[-2.3, 2.0, -2.5]} s={[0.09, 4.0, 0.09]} />
  <B c="#f4ead6" p={[-1.55, 2.75, -2.5]} s={[1.35, 1.7, 0.05]} r={[0, 0, 0.07]} />
  <B c="#c8432a" p={[-1.55, 3.3, -2.44]} s={[1.35, 0.26, 0.03]} />
  {/* ship wheel */}
  <group position={[1.95, 1.35, -1.7]}>
    <Tor c="#7a4a2a" p={[0, 0, 0]} s={0.62} />
    {[0, 1, 2, 3].map((i) => <B key={i} c="#7a4a2a" p={[0, 0, 0]} s={[0.09, 1.55, 0.09]} r={[0, 0, i * Math.PI / 4 + f / 240]} />)}
    <S c="#d8b040" p={[0, 0, 0.08]} s={[0.16, 0.16, 0.16]} />
    <B c="#5a3a22" p={[0, -0.95, -0.15]} s={[0.34, 0.85, 0.34]} />
  </group>
  {/* big compass on a pedestal */}
  <group position={[0.5, 0, -0.85]}>
    <C c="#3d4658" p={[0, 0.42, 0]} s={[0.3, 0.84, 0.3]} />
    <C c="#d8b040" p={[0, 0.92, 0]} s={[0.46, 0.16, 0.46]} />
    <Tex id="compass" p={[0, 1.18, 0.16]} s={[0.82, 0.82]} r={[-0.45, 0, 0]} draw={compassFace} basic />
  </group>
  <B c="#5a3a22" p={[0, 0.95, -2.9]} s={[7.5, 0.14, 0.2]} />
  {[-3, -1.8, -0.6, 0.6, 1.8, 3].map((x, i) => <B key={i} c="#5a3a22" p={[x, 0.5, -2.9]} s={[0.12, 1.0, 0.14]} />)}
  <Lantern p={[-3.0, 0, -1.2]} /><Lantern p={[3.1, 0, -1.4]} />
  <Crates p={[-2.85, 0, -0.4]} />
  <Barrel p={[2.9, 0, -0.35]} />
  <Sign text="KOMPAS" p={[0.5, 0.42, -0.5]} w={0.72} h={0.26} />
</>;
export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'padam': return <LampRoom f={f} lit={1 - ss((t - 0.25) / 0.55)} />;
    case 'selamat': return <Exterior f={f} lit={0} sign />;
    case 'tanya': return <LampRoom f={f} lit={1} />;
    case 'lensa': return <LampRoom f={f} lit={1} />;
    case 'catatan': return <LampRoom f={f} lit={0.85} desk />;
    case 'kandas': return <Exterior f={f} lit={1} wreck storm />;
    case 'kutip': return <Dock f={f} />;
    case 'ombak': return <Exterior f={f} lit={1} storm sign />;
    case 'tangga': return <Stairs f={f} />;
    case 'cermin': return <Cliff f={f} lit={1} />;
    case 'pantul': return <Cutaway f={f} />;
    case 'jarah': return <Exterior f={f} lit={0} dawn wreck />;
    case 'padam2': return <LampRoom f={f} lit={1 - ss((t - 0.2) / 0.5)} />;
    case 'kompas': return <Deck f={f} />;
    case 'selamat2': return <Exterior f={f} lit={0} sign />;
    case 'pagi': return <LampRoom f={f} lit={0} dawn desk />;
    default: return <LampRoom f={f} lit={1} />;
  }
};
export const SetAfter: React.FC<P> = () => null;
