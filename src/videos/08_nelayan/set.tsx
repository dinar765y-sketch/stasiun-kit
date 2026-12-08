// Set: one shared stage (backdrop z=-3.5) redressed per shot — dawn boat, fish-belly cutaway, house,
// fish market, pier warehouses, night end-warehouse, dark warehouse interior, underwater cutaway, dawn finale.
// Dense layered sets, saturated colour family per shot (orange dawn / deep-blue night / dark warehouse + brass /
// teal underwater), legible in-scene lettering. Kit primitives + canvas textures only. Furniture visual-only.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '08_nelayan/vo_track.mp3', bed: null};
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
const Tex: React.FC<{id: string; p: V; s: [number, number]; r?: V; draw: (g: G, w: number, h: number) => void; basic?: boolean; alpha?: boolean}> = ({id, p, s, r, draw, basic, alpha}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 1024; c.height = Math.max(96, Math.round(1024 * s[1] / s[0]));
    draw(c.getContext('2d')!, c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }, [id]); // eslint-disable-line
  return <mesh position={p} rotation={r} receiveShadow><planeGeometry args={s} />{basic || alpha ? <meshBasicMaterial map={map} toneMapped={false} transparent={alpha} side={THREE.DoubleSide} /> : <meshToonMaterial map={map} />}</mesh>;
};
// ---------- canvas painters ----------
const dawnSky = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a5a9a'); gr.addColorStop(0.42, '#e87a4a'); gr.addColorStop(0.68, '#f7b267'); gr.addColorStop(1, '#f9d976');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(w * 0.72, h * 0.66, h * 0.13, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,214,170,.9)';
  for (let i = 0; i < 8; i++) { const x = R(i + 3) * w, y = h * (0.12 + R(i + 21) * 0.4), s = 40 + R(i + 7) * 80;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 10, s, s * 0.3, 0, 0, 7); g.fill(); } }
  g.strokeStyle = 'rgba(40,36,60,.85)'; g.lineWidth = 4;
  for (let i = 0; i < 7; i++) { const x = w * (0.08 + R(i + 50) * 0.8), y = h * (0.1 + R(i + 60) * 0.3), s = 14 + R(i) * 12;
    g.beginPath(); g.moveTo(x - s, y); g.quadraticCurveTo(x - s * 0.4, y - s * 0.55, x, y); g.quadraticCurveTo(x + s * 0.4, y - s * 0.55, x + s, y); g.stroke(); }
};
const daySky = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2f7fd0'); gr.addColorStop(0.6, '#8fc8ee'); gr.addColorStop(1, '#e8f4e2');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff8d8'; g.beginPath(); g.arc(w * 0.82, h * 0.16, h * 0.09, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.95)';
  for (let i = 0; i < 9; i++) { const x = R(i + 3) * w, y = R(i + 21) * h * 0.5, s = 36 + R(i + 7) * 76;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * s * 0.55, y + R(i + k) * 12, s, s * 0.34, 0, 0, 7); g.fill(); } }
};
const nightSky = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1836'); gr.addColorStop(0.6, '#1c3060'); gr.addColorStop(1, '#2c4a72');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,250,220,${0.35 + R(i) * 0.65})`; g.beginPath(); g.arc(R(i + 7) * w, R(i + 13) * h * 0.75, 1 + R(i + 3) * 2.4, 0, 7); g.fill(); }
  g.fillStyle = '#f6ecd2'; g.beginPath(); g.arc(w * 0.8, h * 0.2, h * 0.1, 0, 7); g.fill();
  g.fillStyle = '#16264c'; g.beginPath(); g.arc(w * 0.84, h * 0.17, h * 0.09, 0, 7); g.fill();
};
const underTex = (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a9ab8'); gr.addColorStop(0.5, '#14708e'); gr.addColorStop(1, '#0a4260');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(190,240,255,.16)';
  for (let i = 0; i < 6; i++) { g.beginPath(); const x = w * (0.06 + i * 0.16); g.moveTo(x, 0); g.lineTo(x + w * 0.07, 0); g.lineTo(x + w * 0.2, h); g.lineTo(x + w * 0.05, h); g.closePath(); g.fill(); }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(220,250,255,${0.15 + R(i) * 0.4})`; g.beginPath(); g.arc(R(i + 4) * w, R(i + 9) * h, 2 + R(i) * 6, 0, 7); g.fill(); }
};
const planks = (c1: string, c2: string, vertical = false) => (g: G, w: number, h: number) => {
  const n = 9;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c1 : c2;
    if (vertical) g.fillRect(i * w / n, 0, w / n, h); else g.fillRect(0, i * h / n, w, h / n); }
  g.strokeStyle = 'rgba(40,24,12,.55)'; g.lineWidth = 4;
  for (let i = 0; i <= n; i++) { g.beginPath();
    if (vertical) { g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); } else { g.moveTo(0, i * h / n); g.lineTo(w, i * h / n); } g.stroke(); }
  for (let i = 0; i < 120; i++) { g.strokeStyle = `rgba(60,38,18,${0.12 + R(i) * 0.25})`; g.lineWidth = 2;
    const x = R(i + 5) * w, y = R(i + 8) * h; g.beginPath(); g.moveTo(x, y);
    if (vertical) g.lineTo(x + 6 - R(i) * 12, y + 40 + R(i + 2) * 80); else g.lineTo(x + 40 + R(i + 2) * 80, y + 6 - R(i) * 12); g.stroke(); }
};
const corrugated = (base: string, dark: string) => (g: G, w: number, h: number) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 46) { const gr = g.createLinearGradient(x, 0, x + 46, 0);
    gr.addColorStop(0, dark); gr.addColorStop(0.45, base); gr.addColorStop(1, dark); g.fillStyle = gr; g.fillRect(x, 0, 46, h); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(120,64,32,${0.08 + R(i) * 0.22})`;
    g.beginPath(); g.ellipse(R(i + 6) * w, h * (0.55 + R(i + 2) * 0.45), 14 + R(i) * 50, 8 + R(i + 4) * 30, 0, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(20,26,30,.35)'; g.fillRect(0, h * 0.9, w, h * 0.1);
};
const waterTex = (c1: string, c2: string, glint: string) => (g: G, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) { g.strokeStyle = `rgba(255,255,255,${0.1 + R(i) * 0.3})`; g.lineWidth = 2 + R(i + 3) * 3;
    const x = R(i + 5) * w, y = R(i + 8) * h, len = 26 + R(i + 2) * 90;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + len / 2, y - 6, x + len, y); g.stroke(); }
  g.fillStyle = glint;
  for (let i = 0; i < 46; i++) { g.globalAlpha = 0.25 + R(i + 20) * 0.6; g.fillRect(w * 0.6 + (R(i + 30) - 0.5) * w * 0.3, R(i + 40) * h, 18 + R(i) * 60, 4); }
  g.globalAlpha = 1;
};
const calendarTex = (g: G, w: number, h: number) => {
  g.fillStyle = '#f7efda'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#b3261e'; g.fillRect(0, 0, w, h * 0.2);
  g.fillStyle = '#fff4d6'; g.font = `bold ${h * 0.13}px Georgia, serif`; g.textAlign = 'center';
  g.fillText('MINGGU', w / 2, h * 0.15);
  g.strokeStyle = '#8a7a5a'; g.lineWidth = 3;
  for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) {
    const cx = w * (0.08 + x * 0.13), cy = h * (0.3 + y * 0.17);
    g.strokeRect(cx - w * 0.05, cy - h * 0.06, w * 0.1, h * 0.12);
    if (y * 7 + x < 21) { g.strokeStyle = '#b3261e'; g.lineWidth = 6; g.beginPath();
      g.moveTo(cx - w * 0.035, cy - h * 0.04); g.lineTo(cx + w * 0.035, cy + h * 0.04);
      g.moveTo(cx + w * 0.035, cy - h * 0.04); g.lineTo(cx - w * 0.035, cy + h * 0.04); g.stroke(); g.strokeStyle = '#8a7a5a'; g.lineWidth = 3; }
  }
};
const fleshTex = (g: G, w: number, h: number) => {
  const gr = g.createRadialGradient(w / 2, h / 2, 30, w / 2, h / 2, w * 0.55);
  gr.addColorStop(0, '#f9d9c8'); gr.addColorStop(0.55, '#f2a98e'); gr.addColorStop(0.85, '#e87a6a'); gr.addColorStop(1, '#c85a4e');
  g.save(); g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.49, h * 0.49, 0, 0, 7); g.clip();
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,240,225,.75)'; g.lineWidth = 7;
  for (let i = 1; i < 6; i++) { g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.09 * i, h * 0.09 * i, 0, 0, 7); g.stroke(); }
  g.strokeStyle = 'rgba(160,60,50,.5)'; g.lineWidth = 4;
  for (let i = 0; i < 26; i++) { const a = R(i) * 6.28; g.beginPath(); g.moveTo(w / 2, h / 2);
    g.lineTo(w / 2 + Math.cos(a) * w * 0.48, h / 2 + Math.sin(a) * h * 0.48); g.stroke(); }
  g.restore();
  g.strokeStyle = '#8a4a3e'; g.lineWidth = 10; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.485, h * 0.485, 0, 0, 7); g.stroke();
};
// ---------- props ----------
const Fish: React.FC<{p: V; s?: number; r?: V; c?: string; belly?: string; wig?: number}> = ({p, s = 1, r = [0, 0, 0], c = '#4a7a9a', belly = '#cfe4ee', wig = 0}) => (
  <group position={p} rotation={r} scale={[s, s, s]}>
    <S c={c} p={[0, 0, 0]} s={[0.58, 0.3, 0.17]} />
    <S c={belly} p={[0.02, -0.13, 0.02]} s={[0.5, 0.2, 0.15]} />
    <group position={[-0.55, 0, 0]} rotation={[0, wig, 0]}>
      <Cone c={c} p={[-0.22, 0.1, 0]} s={[0.34, 0.42, 0.05]} r={[0, 0, 2.25]} />
      <Cone c={c} p={[-0.22, -0.1, 0]} s={[0.34, 0.42, 0.05]} r={[0, 0, -2.25 + Math.PI]} />
    </group>
    <Cone c="#38607e" p={[-0.05, 0.32, 0]} s={[0.3, 0.24, 0.045]} r={[0, 0, -0.35]} />
    <Cone c="#38607e" p={[0.18, -0.08, 0.16]} s={[0.16, 0.26, 0.04]} r={[0.5, 0, 2.6]} />
    {[-0.28, -0.05, 0.18].map((x) => <group key={x} position={[x, 0, 0]} scale={[1, 1.55, 0.95]}><Tor c="#38607e" p={[0, 0, 0]} s={0.185} r={[0, Math.PI / 2, 0]} /></group>)}
    <Glow c="#ffffff" p={[0.42, 0.09, 0.145]} s={0.055} />
    <Glow c="#1c2430" p={[0.44, 0.09, 0.185]} s={0.03} />
    <Tor c="#2c4a62" p={[0.56, -0.05, 0.06]} s={0.055} r={[0, 0.7, 0]} />
  </group>);
const BrassKey: React.FC<{p: V; s?: number; r?: V; spark?: boolean}> = ({p, s = 1, r = [0, 0, 0], spark}) => (
  <group position={p} rotation={r} scale={[s, s, s]}>
    <Tor c="#d8a832" p={[-0.24, 0, 0]} s={0.13} />
    <Tor c="#f2c94c" p={[-0.24, 0, 0.012]} s={0.095} />
    <C c="#d8a832" p={[0.05, 0, 0]} s={[0.032, 0.42, 0.032]} r={[0, 0, Math.PI / 2]} />
    <C c="#f2c94c" p={[-0.08, 0, 0]} s={[0.055, 0.07, 0.055]} r={[0, 0, Math.PI / 2]} />
    <B c="#d8a832" p={[0.22, -0.075, 0]} s={[0.055, 0.11, 0.045]} />
    <B c="#d8a832" p={[0.13, -0.06, 0]} s={[0.05, 0.085, 0.045]} />
    {spark && [[-0.38, 0.16], [0.3, 0.14], [0.05, -0.2], [-0.15, 0.24]].map(([x, y], i) =>
      <Glow key={i} c="#ffe98a" p={[x, y, 0.06]} s={0.035} />)}
  </group>);
const Crate: React.FC<{p: V; s?: number; r?: number; fish?: boolean; c?: string}> = ({p, s = 1, r = 0, fish, c = '#9a6a3e'}) => (
  <group position={p} rotation={[0, r, 0]} scale={[s, s, s]}>
    <B c={c} p={[0, 0.19, 0]} s={[0.78, 0.38, 0.55]} />
    {[-0.36, 0.36].map((x) => <B key={x} c="#7a5028" p={[x, 0.2, 0.29]} s={[0.07, 0.42, 0.04]} />)}
    {[0.06, 0.34].map((y) => <B key={y} c="#7a5028" p={[0, y, 0.29]} s={[0.8, 0.07, 0.04]} />)}
    <B c="#5e3c1e" p={[0, 0.39, 0]} s={[0.72, 0.03, 0.49]} />
    {fish && <>{[[-0.18, 0.44, 0.05, 0.2], [0.16, 0.45, -0.08, -0.15], [0, 0.5, 0.12, 0.5]].map(([x, y, z, a], i) =>
      <Fish key={i} p={[x, y, z]} s={0.42} r={[0, a, 0.12]} c={i % 2 ? '#5a8aa8' : '#4a7a9a'} />)}</>}
  </group>);
const Barrel: React.FC<{p: V; c?: string}> = ({p, c = '#7a5a36'}) => (
  <group position={p}>
    <C c={c} p={[0, 0.34, 0]} s={[0.27, 0.68, 0.27]} />
    {[0.12, 0.36, 0.6].map((y) => <Tor key={y} c="#4a3a28" p={[0, y, 0]} s={0.275} r={[Math.PI / 2, 0, 0]} />)}
    <C c="#9a7a4e" p={[0, 0.69, 0]} s={[0.25, 0.03, 0.25]} />
  </group>);
const Padlock: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    <Tor c="#8a94a0" p={[0, 0.1, 0]} s={0.11} />
    <B c="#c8922e" p={[0, -0.05, 0.01]} s={[0.26, 0.3, 0.1]} />
    <Glow c="#3a2c14" p={[0, -0.02, 0.07]} s={0.04} />
    <B c="#3a2c14" p={[0, -0.1, 0.07]} s={[0.035, 0.09, 0.02]} />
  </group>);
const MoneyStack: React.FC<{p: V; n?: number; r?: number}> = ({p, n = 3, r = 0}) => (
  <group position={p} rotation={[0, r, 0]}>
    {Array.from({length: n}, (_, i) => <group key={i} position={[(R(i + 3) - 0.5) * 0.05, i * 0.055, (R(i + 8) - 0.5) * 0.04]} rotation={[0, (R(i) - 0.5) * 0.35, 0]}>
      <B c="#7ab86a" p={[0, 0.028, 0]} s={[0.34, 0.055, 0.17]} />
      <B c="#e8d98a" p={[0, 0.028, 0]} s={[0.09, 0.06, 0.175]} />
    </group>)}
  </group>);
const Sack: React.FC<{p: V; c?: string; s?: number}> = ({p, c = '#b89a6a', s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    <S c={c} p={[0, 0.24, 0]} s={[0.3, 0.3, 0.27]} />
    <Cone c={c} p={[0, 0.55, 0]} s={[0.13, 0.2, 0.13]} />
    <Tor c="#7a5a30" p={[0, 0.47, 0]} s={0.1} r={[Math.PI / 2, 0, 0]} />
    <Glow c="#f2c94c" p={[0.08, 0.3, 0.24]} s={0.045} />
  </group>);
const Chest: React.FC<{p: V; open?: number; s?: number; loot?: boolean}> = ({p, open = 0, s = 1, loot}) => (
  <group position={p} scale={[s, s, s]}>
    <B c="#33424e" p={[0, 0.34, 0]} s={[1.25, 0.68, 0.78]} />
    {[-0.45, 0, 0.45].map((x) => <B key={x} c="#22303c" p={[x, 0.34, 0.4]} s={[0.13, 0.7, 0.04]} />)}
    <B c="#c8922e" p={[0, 0.66, 0.4]} s={[1.27, 0.07, 0.04]} />
    <B c="#c8922e" p={[0, 0.05, 0.4]} s={[1.27, 0.07, 0.04]} />
    {[-0.58, 0.58].map((x) => [0.12, 0.58].map((y) => <Glow key={`${x}${y}`} c="#d8a832" p={[x, y, 0.42]} s={0.032} />))}
    <group position={[0, 0.68, -0.39]} rotation={[-open * 1.85, 0, 0]}>
      <B c="#3d5060" p={[0, 0.09, 0.39]} s={[1.25, 0.18, 0.78]} />
      {[-0.45, 0, 0.45].map((x) => <B key={x} c="#22303c" p={[x, 0.09, 0.79]} s={[0.13, 0.2, 0.04]} />)}
      <B c="#c8922e" p={[0, 0.19, 0.39]} s={[1.27, 0.04, 0.8]} />
    </group>
    {open > 0.05 && <group>
      <Glass p={[0, 0.82, 0]} s={[0.95, 0.36, 0.55]} o={0.1 * open} c="#ffe98a" />
      <MoneyStack p={[-0.32, 0.66, 0.05]} n={4} r={0.2} />
      <MoneyStack p={[0.3, 0.66, -0.05]} n={3} r={-0.3} />
      <Sack p={[0.02, 0.6, 0.12]} s={0.75} />
      {Array.from({length: 8}, (_, i) => <Glow key={i} c="#f2c94c" p={[-0.5 + R(i + 4) * 1.0, 0.72 + R(i) * 0.16, 0.3]} s={0.04} />)}
    </group>}
    {loot && open <= 0.05 && <Padlock p={[0, 0.52, 0.46]} s={1.15} />}
    {open <= 0.05 && !loot && <Padlock p={[0, 0.52, 0.46]} s={1.15} />}
  </group>);
const LampPost: React.FC<{p: V; warm?: boolean}> = ({p, warm = true}) => (
  <group position={p}>
    <C c="#2c3a44" p={[0, 1.25, 0]} s={[0.045, 2.5, 0.045]} />
    <C c="#2c3a44" p={[0, 0.06, 0]} s={[0.16, 0.12, 0.16]} />
    <Cone c="#22303c" p={[0, 2.72, 0]} s={[0.3, 0.3, 0.3]} />
    <Glow c={warm ? '#ffdf9a' : '#cfe8ff'} p={[0, 2.52, 0]} s={0.14} />
  </group>);
const HangLamp: React.FC<{p: V}> = ({p}) => (
  <group position={p}>
    <C c="#1c262e" p={[0, 0.55, 0]} s={[0.02, 1.1, 0.02]} />
    <Cone c="#2f6f5e" p={[0, 0.08, 0]} s={[0.34, 0.3, 0.34]} />
    <Glow c="#ffdf9a" p={[0, -0.08, 0]} s={0.13} />
  </group>);
const NetDrape: React.FC<{p: V; w?: number; h?: number; r?: V}> = ({p, w = 1.1, h = 0.9, r}) => (
  <group position={p} rotation={r}>
    {Array.from({length: 7}, (_, i) => <C key={`v${i}`} c="#c8b490" p={[-w / 2 + i * w / 6, 0, 0]} s={[0.012, h, 0.012]} r={[0, 0, (i % 2 ? 1 : -1) * 0.16]} />)}
    {Array.from({length: 6}, (_, i) => <C key={`h${i}`} c="#b8a37e" p={[0, -h / 2 + i * h / 5, 0.005]} s={[0.012, w, 0.012]} r={[0, 0, Math.PI / 2 + (i % 2 ? 1 : -1) * 0.1]} />)}
    {Array.from({length: 6}, (_, i) => <Glow key={`f${i}`} c="#e85a24" p={[-w / 2 + i * w / 5, h / 2 + 0.03, 0.02]} s={0.045} />)}
  </group>);
const RopeCoil: React.FC<{p: V; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={[s, s, s]}>
    {[0.3, 0.24, 0.18].map((r, i) => <Tor key={r} c="#b89a6a" p={[0, 0.05 + i * 0.07, 0]} s={r} r={[Math.PI / 2, 0, 0]} />)}
  </group>);
const ScaleTimbangan: React.FC<{p: V}> = ({p}) => (
  <group position={p}>
    <C c="#5a4632" p={[0, 0.55, 0]} s={[0.035, 1.1, 0.035]} />
    <B c="#5a4632" p={[0, 0.04, 0]} s={[0.5, 0.08, 0.34]} />
    <C c="#c8922e" p={[0, 1.12, 0]} s={[0.025, 1.05, 0.025]} r={[0, 0, Math.PI / 2]} />
    <Glow c="#f2c94c" p={[0, 1.12, 0.04]} s={0.06} />
    {[-0.48, 0.48].map((x) => <group key={x} position={[x, 0, 0]}>
      <C c="#8a94a0" p={[-0.12, 0.92, 0]} s={[0.01, 0.42, 0.01]} r={[0, 0, 0.3]} />
      <C c="#8a94a0" p={[0.12, 0.92, 0]} s={[0.01, 0.42, 0.01]} r={[0, 0, -0.3]} />
      <Cone c="#c8922e" p={[0, 0.72, 0]} s={[0.17, 0.09, 0.17]} r={[Math.PI, 0, 0]} />
    </group>)}
    <Fish p={[-0.48, 0.82, 0]} s={0.34} r={[0, 0.3, 0.1]} />
    {[0.34, 0.46, 0.58].map((x, i) => <C key={x} c="#4a4a52" p={[x, 0.78 + i * 0.02, 0]} s={[0.055 - i * 0.01, 0.09, 0.055 - i * 0.01]} />)}
  </group>);
const Stall: React.FC<{p: V; sign: string; price: string; awn: string; awn2: string}> = ({p, sign, price, awn, awn2}) => (
  <group position={p}>
    <B c="#8a5f36" p={[0, 0.42, 0]} s={[1.9, 0.84, 0.8]} />
    <B c="#a87a48" p={[0, 0.87, 0]} s={[2.0, 0.07, 0.9]} />
    {[-0.88, 0.88].map((x) => <C key={x} c="#6a4a2a" p={[x, 1.35, 0.32]} s={[0.04, 1.85, 0.04]} />)}
    {[-0.88, 0.88].map((x) => <C key={`b${x}`} c="#6a4a2a" p={[x, 1.45, -0.38]} s={[0.04, 2.05, 0.04]} />)}
    <group position={[0, 2.32, 0]} rotation={[0.32, 0, 0]}>
      {Array.from({length: 8}, (_, i) => <B key={i} c={i % 2 ? awn : awn2} p={[-0.98 + i * 0.28, 0, 0]} s={[0.28, 0.05, 1.25]} />)}
    </group>
    <Sign text={sign} p={[0, 1.98, 0.42]} w={1.5} h={0.34} bg="#14665a" fg="#fff4d6" />
    <Sign text={price} p={[-0.55, 1.28, 0.46]} w={0.85} h={0.3} bg="#f7efda" fg="#b3261e" r={[0, 0, -0.05]} />
    <Crate p={[-0.55, 0.9, 0.05]} s={0.85} fish />
    <Crate p={[0.5, 0.9, -0.05]} s={0.8} r={0.25} fish c="#7a9a5a" />
    <ScaleTimbangan p={[0.95, 0.9, 0.28]} />
  </group>);
// ---------- sets ----------
const Backdrop: React.FC<{id: string; draw: (g: G, w: number, h: number) => void}> = ({id, draw}) =>
  <Tex id={id} p={[0, 2.9, -3.5]} s={[15, 7.5]} draw={draw} basic />;
const FloorTex: React.FC<{id: string; draw: (g: G, w: number, h: number) => void; z?: number}> = ({id, draw, z = 0.4}) =>
  <Tex id={id} p={[0, -0.02, z]} s={[15, 9]} r={[-Math.PI / 2, 0, 0]} draw={draw} />;

const BoatSet: React.FC<{f: number}> = ({f}) => {
  const bob = Math.sin(f * 0.06) * 0.035, rock = Math.sin(f * 0.045) * 0.012;
  return <group>
    <Backdrop id="dawn" draw={dawnSky} />
    <FloorTex id="sea-dawn" draw={waterTex('#2a6a8e', '#174a68', '#ffb267')} z={1.2} />
    {/* distant boats + harbour silhouette */}
    {[[-3.4, -3.0, 0.8], [3.2, -3.1, 0.65]].map(([x, z, s], i) => <group key={i} position={[x, 0.55, z]} scale={[s, s, s]}>
      <B c="#3a3a52" p={[0, 0, 0]} s={[1.7, 0.42, 0.5]} />
      <C c="#3a3a52" p={[0, 0.85, 0]} s={[0.04, 1.5, 0.04]} />
      <Cone c="#e8dcc2" p={[0.32, 0.85, 0]} s={[0.55, 1.25, 0.04]} r={[0, 0, -0.12]} />
      <Glow c="#ffdf9a" p={[-0.6, 0.42, 0.28]} s={0.07} />
    </group>)}
    <group position={[0, bob, 0]} rotation={[0, 0, rock]}>
      {/* deck + hull */}
      <Tex id="deck" p={[0, 0.0, -0.3]} s={[5.6, 3.4]} r={[-Math.PI / 2, 0, 0]} draw={planks('#a87a48', '#8a5f36')} />
      <B c="#14665a" p={[0, -0.34, 1.32]} s={[5.4, 0.68, 0.18]} r={[0.18, 0, 0]} />
      <B c="#e85a24" p={[0, -0.1, 1.42]} s={[5.4, 0.16, 0.06]} />
      <Sign text="KM FAJAR" p={[-1.55, -0.36, 1.44]} w={1.25} h={0.3} bg="#0e4a42" fg="#ffe9b0" />
      <Sign text="IKAN SEGAR" p={[1.5, -0.36, 1.44]} w={1.35} h={0.3} bg="#b3261e" fg="#fff4d6" />
      {[-2.55, 2.55].map((x) => <B key={x} c="#0e4a42" p={[x, 0.22, 0.9]} s={[0.16, 0.5, 1.5]} r={[0, x > 0 ? -0.4 : 0.4, 0]} />)}
      {/* mast, sail, rigging, lantern */}
      <C c="#6a4a2a" p={[-1.9, 1.7, -1.5]} s={[0.055, 3.4, 0.055]} />
      <Cone c="#f2e4c4" p={[-1.35, 2.15, -1.52]} s={[0.95, 2.1, 0.045]} r={[0, 0, -0.1]} />
      <B c="#e85a24" p={[-1.9, 3.42, -1.5]} s={[0.5, 0.2, 0.03]} r={[0, 0, 0.08]} />
      <C c="#4a3a28" p={[-0.7, 2.6, -1.45]} s={[0.014, 2.9, 0.014]} r={[0, 0, 0.72]} />
      <C c="#4a3a28" p={[-1.15, 1.1, -0.9]} s={[0.014, 2.2, 0.014]} r={[0.7, 0, -0.5]} />
      <group position={[1.95, 0, -1.35]}>
        <C c="#6a4a2a" p={[0, 1.15, 0]} s={[0.045, 2.3, 0.045]} />
        <Glow c="#ffdf9a" p={[0, 2.32, 0]} s={0.16} />
        <Cone c="#22303c" p={[0, 2.56, 0]} s={[0.3, 0.28, 0.3]} />
        <Glass p={[0, 2.32, 0]} s={[0.34, 0.38, 0.34]} o={0.2} c="#ffe9b0" />
      </group>
      {/* the big fish on the low crate he is cutting */}
      <Crate p={[0.28, 0, -0.3]} s={1.05} />
      <Fish p={[0.4, 0.56, -0.28]} s={0.82} r={[0, -0.12, 0.06]} wig={Math.sin(f * 0.3) * 0.12} />
      <B c="#d8dee6" p={[0.2, 0.66, -0.02]} s={[0.28, 0.045, 0.02]} r={[0, 0.3, -0.45]} />
      <B c="#5a3a22" p={[0.06, 0.72, 0.0]} s={[0.14, 0.04, 0.04]} r={[0, 0.3, -0.45]} />
      {/* dressing: net, crates, barrels, rope, buckets */}
      <NetDrape p={[-2.15, 1.05, -0.7]} w={1.15} h={1.25} r={[0, 0.35, 0]} />
      <Crate p={[-1.55, 0, 0.55]} fish r={0.3} />
      <Crate p={[1.7, 0, 0.45]} fish c="#7a9a5a" r={-0.25} />
      <Crate p={[1.78, 0.42, 0.4]} s={0.85} r={0.15} />
      <Barrel p={[2.35, 0, -0.55]} />
      <Barrel p={[-2.4, 0, -1.7]} c="#5a7a8e" />
      <RopeCoil p={[1.15, 0, 0.85]} />
      <C c="#b3261e" p={[-1.45, 0.14, 0.85]} s={[0.15, 0.28, 0.15]} />
      <Fish p={[-1.45, 0.33, 0.85]} s={0.34} r={[0, 0.8, 0.5]} />
      {Array.from({length: 9}, (_, i) => <Glow key={i} c="#ffe9b0" p={[-2.4 + i * 0.6, 2.95 - Math.sin(i / 8 * Math.PI) * 0.28, -1.9]} s={0.045} />)}
    </group>
  </group>;
};

const FishCutSet: React.FC<{f: number}> = ({f}) => {
  const pulse = 1 + Math.sin(f * 0.22) * 0.07;
  return <group>
    <Backdrop id="dawn" draw={dawnSky} />
    <FloorTex id="deck2" draw={planks('#a87a48', '#8a5f36')} z={0.2} />
    <B c="#14665a" p={[0, 0.32, -2.2]} s={[6.5, 0.65, 0.2]} />
    <Sign text="KM FAJAR" p={[-1.9, 0.34, -2.08]} w={1.25} h={0.3} bg="#0e4a42" fg="#ffe9b0" />
    <C c="#6a4a2a" p={[2.15, 1.6, -2.0]} s={[0.055, 3.2, 0.055]} />
    <Cone c="#f2e4c4" p={[2.65, 2.05, -2.02]} s={[0.9, 2.0, 0.045]} r={[0, 0, 0.1]} />
    <NetDrape p={[-2.3, 1.25, -1.4]} w={1.1} h={1.3} r={[0, 0.3, 0]} />
    {/* giant cutaway fish: outer body + flesh cross-section + key inside */}
    <Crate p={[0.25, 0, -0.35]} s={1.5} />
    <group position={[0.25, 1.02, -0.35]} rotation={[0, -0.1, 0.04]}>
      <S c="#4a7a9a" p={[0, 0, -0.1]} s={[1.18, 0.62, 0.3]} />
      <S c="#cfe4ee" p={[0.03, -0.3, -0.04]} s={[1.02, 0.4, 0.27]} />
      <Cone c="#38607e" p={[-1.32, 0.22, -0.1]} s={[0.55, 0.75, 0.07]} r={[0, 0, 2.25]} />
      <Cone c="#38607e" p={[-1.32, -0.22, -0.1]} s={[0.55, 0.75, 0.07]} r={[0, 0, -2.25 + Math.PI]} />
      <Cone c="#38607e" p={[-0.1, 0.66, -0.1]} s={[0.55, 0.42, 0.06]} r={[0, 0, -0.35]} />
      <Glow c="#ffffff" p={[0.88, 0.18, 0.16]} s={0.1} />
      <Glow c="#1c2430" p={[0.92, 0.18, 0.23]} s={0.055} />
      {/* cut face */}
      <group position={[-0.12, -0.05, 0.2]} scale={[1.25, 0.92, 1]}>
        <mesh><circleGeometry args={[0.52, 36]} /><meshBasicMaterial color="#8a4a3e" toneMapped={false} /></mesh>
      </group>
      <Tex id="flesh" p={[-0.12, -0.05, 0.22]} s={[1.22, 0.9]} draw={fleshTex} alpha />
      
      <group scale={[pulse, pulse, 1]} position={[-0.12, -0.05, 0.34]}>
        <BrassKey p={[0, 0, 0]} s={1.25} r={[0, 0, -0.18]} spark />
      </group>
    </group>
    <Sign text="ILUSTRASI" p={[-0.82, 2.3, -1.2]} w={0.95} h={0.3} bg="#22303c" fg="#ffe9b0" />
    {Array.from({length: 9}, (_, i) => <Glow key={i} c="#ffe9b0" p={[-2.2 + i * 0.55, 2.85 - Math.sin(i / 8 * Math.PI) * 0.3, -1.9]} s={0.05} />)}
    <Crate p={[-1.9, 0, 0.55]} fish r={0.3} />
    <Barrel p={[2.1, 0, 0.35]} />
    <RopeCoil p={[1.55, 0, 0.9]} />
  </group>;
};

const RumahSet: React.FC = () => (
  <group>
    <Backdrop id="day" draw={daySky} />
    <FloorTex id="yard" draw={planks('#b89a6a', '#a07a4e')} z={0.6} />
    {/* house wall, roof, door, window */}
    <Tex id="housewall" p={[0, 1.85, -2.6]} s={[6.4, 3.7]} draw={(g, w, h) => {
      g.fillStyle = '#f2dfba'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#2f8a7a'; g.fillRect(0, h * 0.78, w, h * 0.22);
      for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(140,110,70,${0.05 + R(i) * 0.12})`;
        g.beginPath(); g.ellipse(R(i + 3) * w, R(i + 6) * h, 20 + R(i) * 60, 10 + R(i + 2) * 26, 0, 0, 7); g.fill(); }
    }} />
    <group position={[0, 3.85, -2.45]} rotation={[0.42, 0, 0]}>
      {Array.from({length: 11}, (_, i) => <B key={i} c={i % 2 ? '#b84a32' : '#a03c28'} p={[-3 + i * 0.6, 0, 0]} s={[0.62, 0.09, 1.7]} />)}
    </group>
    <B c="#6a4a2a" p={[1.05, 1.02, -2.52]} s={[0.92, 2.05, 0.1]} />
    <B c="#7a5636" p={[1.05, 1.02, -2.46]} s={[0.74, 1.86, 0.05]} />
    <Glow c="#d8a832" p={[0.72, 1.02, -2.4]} s={0.05} />
    <Padlock p={[1.32, 1.3, -2.4]} s={0.8} />
    <group position={[-1.55, 1.95, -2.5]}>
      <B c="#6a4a2a" p={[0, 0, 0]} s={[1.15, 1.15, 0.09]} />
      <Glass p={[0, 0, 0.06]} s={[0.95, 0.95, 0.04]} o={0.55} c="#ffe9b0" />
      <B c="#6a4a2a" p={[0, 0, 0.09]} s={[0.07, 1.0, 0.04]} />
      <B c="#6a4a2a" p={[0, 0, 0.09]} s={[1.0, 0.07, 0.04]} />
      <B c="#e0507a" p={[-0.38, 0.1, 0.1]} s={[0.28, 0.85, 0.03]} />
      <B c="#e0507a" p={[0.38, 0.1, 0.1]} s={[0.28, 0.85, 0.03]} />
    </group>
    <Sign text="RUMAH" p={[0.05, 2.95, -2.5]} w={1.15} h={0.36} bg="#14665a" fg="#fff4d6" />
    <HangLamp p={[2.15, 2.5, -2.2]} />
    {/* the chest + crate the key will not open, key on top */}
    <Chest p={[0.95, 0, -0.55]} s={0.92} />
    <BrassKey p={[0.95, 0.95, -0.35]} s={0.95} r={[0, 0.2, -0.35]} spark />
    <Crate p={[-1.75, 0, -0.7]} fish r={0.25} />
    <NetDrape p={[-2.35, 1.15, -1.8]} w={1.0} h={1.5} r={[0, 0.25, 0]} />
    <Barrel p={[2.3, 0, -1.15]} />
    <RopeCoil p={[-1.25, 0, 0.75]} />
    {[-2.6, -2.05, 2.05, 2.6].map((x) => <B key={x} c="#8a5f36" p={[x, 0.42, 0.55]} s={[0.09, 0.85, 0.06]} />)}
    <B c="#8a5f36" p={[-2.32, 0.68, 0.55]} s={[0.65, 0.08, 0.05]} />
    <B c="#8a5f36" p={[2.32, 0.68, 0.55]} s={[0.65, 0.08, 0.05]} />
    {[[-2.5, -0.2], [2.55, -0.35]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
      <S c="#4f8a4a" p={[0, 0.35, 0]} s={[0.5, 0.42, 0.45]} />
      {Array.from({length: 6}, (_, k) => <Glow key={k} c={['#e88aa0', '#f2c230', '#e85a24'][k % 3]}
        p={[-0.35 + R(i * 9 + k) * 0.7, 0.35 + R(k + i) * 0.4, 0.32]} s={0.045} />)}
    </group>)}
  </group>);

const PasarSet: React.FC<{tawa?: boolean; t?: number}> = ({tawa, t = 0}) => (
  <group>
    <Backdrop id="day" draw={daySky} />
    <FloorTex id="marketfloor" draw={planks('#c2a06e', '#a87f4e')} z={0.7} />
    {/* harbour buildings behind */}
    {[[-2.9, 2.6, '#e8a06a'], [0.2, 3.1, '#7ab8c8'], [3.0, 2.4, '#e88a7a']].map(([x, hh, c], i) => <group key={i} position={[x as number, 0, -3.15]}>
      <B c={c as string} p={[0, (hh as number) / 2, 0]} s={[2.2, hh as number, 0.4]} />
      <Cone c="#8a3a2e" p={[0, (hh as number) + 0.32, 0]} s={[1.7, 0.65, 0.55]} r={[0, Math.PI / 4, 0]} />
      {[-0.55, 0.55].map((wx) => [0.35, 0.68].map((wy) => <Glass key={`${wx}${wy}`} p={[wx, (hh as number) * wy, 0.22]} s={[0.42, 0.55, 0.04]} o={0.6} c="#dff2ff" />))}
    </group>)}
    <Stall p={[-1.35, 0, -1.75]} sign="PASAR IKAN" price="TONGKOL 25RB" awn="#e85a24" awn2="#fff4d6" />
    <Stall p={[1.65, 0, -1.95]} sign="IKAN SEGAR" price="KAKAP 40RB" awn="#14665a" awn2="#f2c94c" />
    {/* bunting + hanging lamps */}
    {Array.from({length: 13}, (_, i) => <B key={i} c={['#e85a24', '#f2c94c', '#2f8a7a', '#e0507a'][i % 4]}
      p={[-2.9 + i * 0.48, 3.15 - Math.sin(i / 12 * Math.PI) * 0.4, -1.15]} s={[0.24, 0.34, 0.03]} r={[0, 0, (i % 2 ? 1 : -1) * 0.14]} />)}
    {Array.from({length: 7}, (_, i) => <Glow key={`l${i}`} c="#ffdf9a" p={[-2.7 + i * 0.9, 2.78 - Math.sin(i / 6 * Math.PI) * 0.3, -0.85]} s={0.055} />)}
    {/* foreground dressing */}
    <Crate p={[-2.25, 0, 0.65]} fish r={0.35} />
    <Crate p={[2.35, 0, 0.55]} fish c="#7a9a5a" r={-0.3} />
    <Crate p={[2.42, 0.42, 0.5]} s={0.85} r={0.12} />
    <Barrel p={[-2.7, 0, -0.35]} c="#5a7a8e" />
    <ScaleTimbangan p={[-0.35, 0, -1.15]} />
    <Sign text="UDANG 60RB" p={[0.55, 1.05, -1.3]} w={0.95} h={0.32} bg="#f7efda" fg="#14665a" r={[0, -0.15, 0.04]} />
    {tawa ? <BrassKey p={[0.42, 0.72, 0.28]} s={0.9} r={[0, 0.2, -0.5]} spark />
      : <BrassKey p={[-1.35 + t * 2.25, 0.78, 0.55]} s={0.9} r={[0, 0.2, -0.5]} spark />}
    {Array.from({length: 16}, (_, i) => <B key={`s${i}`} c={['#d8c8a8', '#b89a6a', '#e8dcc2'][i % 3]}
      p={[-2.7 + R(i + 17) * 5.4, 0.03, -0.9 + R(i + 47) * 2.6]} s={[0.16, 0.02, 0.11]} r={[0, R(i) * 3, 0]} />)}
  </group>);

const WarehouseDoor: React.FC<{p: V; label: string; c?: string; lockY?: number}> = ({p, label, c = '#3d6a72', lockY = 0.95}) => (
  <group position={p}>
    <Tex id={`corr-${label}`} p={[0, 1.55, 0]} s={[1.85, 3.1]} draw={corrugated(c, '#22383e')} />
    <B c="#22383e" p={[0, 3.16, 0.06]} s={[2.0, 0.14, 0.3]} />
    <B c="#22383e" p={[0, 1.55, 0.05]} s={[0.07, 3.1, 0.06]} />
    {[-0.62, 0.62].map((x) => <B key={x} c="rgba(20,30,36,1)" p={[x, 1.55, 0.04]} s={[0.05, 3.0, 0.04]} />)}
    <Sign text={label} p={[0, 2.72, 0.1]} w={1.3} h={0.38} bg="#f2c94c" fg="#22303c" />
    <Padlock p={[0.14, lockY, 0.14]} s={1.0} />
    <Glow c="#ffdf9a" p={[-0.72, 2.25, 0.14]} s={0.07} />
    <Cone c="#22303c" p={[-0.72, 2.42, 0.14]} s={[0.2, 0.2, 0.2]} />
  </group>);

const DermagaSet: React.FC<{coba?: boolean; penjaga?: boolean}> = ({coba, penjaga}) => (
  <group>
    <Backdrop id="day" draw={daySky} />
    <FloorTex id="pier" draw={planks('#9a7a52', '#7d5f3c')} z={0.8} />
    <Tex id="pierwall" p={[0, 1.9, -2.95]} s={[9.5, 3.8]} draw={corrugated('#5a7a72', '#3a544e')} />
    <WarehouseDoor p={[-2.15, 0, -2.82]} label="GUDANG 1" c="#4a7a8e" />
    <WarehouseDoor p={[0, 0, -2.82]} label="GUDANG 2" c="#3d6a72" />
    <WarehouseDoor p={[2.15, 0, -2.82]} label="GUDANG 3" c="#6a5a7e" />
    <group position={[0, 3.95, -2.7]} rotation={[0.35, 0, 0]}>
      {Array.from({length: 13}, (_, i) => <B key={i} c={i % 2 ? '#8a4a3a' : '#7a3e30'} p={[-3.6 + i * 0.6, 0, 0]} s={[0.62, 0.09, 1.5]} />)}
    </group>
    {/* crate with padlock he tries (coba) / calendar of weeks (minggu) */}
    {coba && <group>
      <Crate p={[0.62, 0, -0.75]} s={1.35} fish />
      <Padlock p={[0.62, 0.62, -0.32]} s={1.25} />
      <BrassKey p={[0.3, 0.52, -0.18]} s={0.85} r={[0, 0.3, -0.25]} spark />
      <Sign text="PETI IKAN" p={[0.62, 1.18, -0.72]} w={0.95} h={0.3} bg="#14665a" fg="#fff4d6" />
    </group>}
    {!coba && !penjaga && <group>
      <Tex id="calendar" p={[-1.55, 1.75, -2.62]} s={[0.95, 1.2]} draw={calendarTex} basic />
      <Crate p={[1.55, 0, -1.15]} fish r={0.2} />
      <Barrel p={[2.35, 0, -1.5]} />
    </group>}
    {penjaga && <group>
      <LampPost p={[1.85, 0, -1.35]} />
      <Crate p={[-1.95, 0, -1.2]} fish r={-0.2} />
      <BrassKey p={[0.28, 0.66, -0.05]} s={0.85} r={[0, 0.2, -0.45]} spark />
    </group>}
    <Crate p={[-2.45, 0, 0.55]} fish r={0.35} />
    <Barrel p={[2.6, 0, 0.35]} c="#5a7a8e" />
    <RopeCoil p={[-1.7, 0, 0.95]} />
    <NetDrape p={[2.75, 1.0, -1.15]} w={0.95} h={1.25} r={[0, -0.35, 0]} />
    {/* pier edge + water strip foreground */}
    <B c="#6a4a2a" p={[0, -0.16, 1.85]} s={[7.5, 0.32, 0.24]} />
    <Tex id="sea-pier" p={[0, -0.3, 3.4]} s={[15, 3.2]} r={[-Math.PI / 2, 0, 0]} draw={waterTex('#2a7a9a', '#1a5a7a', '#ffe9b0')} />
    {[-2.8, 2.8].map((x) => <C key={x} c="#5a3c22" p={[x, 0.3, 1.7]} s={[0.11, 0.85, 0.11]} />)}
  </group>);

const MalamSet: React.FC<{f: number; t: number}> = ({f, t}) => {
  const pulse = 0.75 + ((f % 42) / 42) * 0.85, fade = 1 - ((f % 42) / 42);
  return <group>
    <Backdrop id="night" draw={nightSky} />
    <FloorTex id="pier-night" draw={planks('#5a4a3e', '#463a30')} z={0.8} />
    {/* end warehouse, dark, right side */}
    <Tex id="endwall" p={[1.35, 2.0, -2.95]} s={[4.6, 4.0]} draw={corrugated('#2c4250', '#18262e')} />
    <WarehouseDoor p={[1.35, 0, -2.8]} label="GUDANG UJUNG" c="#2c4a56" lockY={1.05} />
    <group position={[1.35, 4.15, -2.65]} rotation={[0.35, 0, 0]}>
      {Array.from({length: 8}, (_, i) => <B key={i} c="#3a2e3e" p={[-2.1 + i * 0.6, 0, 0]} s={[0.62, 0.09, 1.5]} />)}
    </group>
    {/* iron-clang sound arcs from the door */}
    {[0, 1, 2].map((i) => {
      const k = ((f + i * 14) % 42) / 42;
      return <group key={i} position={[1.35, 1.35, -2.45]} scale={[0.55 + k * 1.5, 0.55 + k * 1.5, 1]}>
        <Tor c="#ffe98a" p={[0, 0, 0]} s={0.5} />
      </group>;
    })}
    <Glow c="#ffe98a" p={[1.35, 1.35, -2.4]} s={0.09 + fade * 0.05} />
    <LampPost p={[-0.15, 0, -1.7]} />
    <LampPost p={[3.15, 0, -1.2]} warm={false} />
    {/* moored boat silhouette left */}
    <group position={[-2.7, 0.35, -2.2]} rotation={[0, 0.25, Math.sin(f * 0.05) * 0.02]}>
      <B c="#1e2c3e" p={[0, 0, 0]} s={[2.0, 0.5, 0.6]} />
      <C c="#1e2c3e" p={[0, 0.95, 0]} s={[0.045, 1.7, 0.045]} />
      <Cone c="#54687e" p={[0.38, 0.95, 0]} s={[0.62, 1.4, 0.045]} r={[0, 0, -0.1]} />
      <Glow c="#ffdf9a" p={[-0.75, 0.5, 0.32]} s={0.08} />
      <Sign text="KM FAJAR" p={[0, 0.02, 0.32]} w={1.05} h={0.26} bg="#14222e" fg="#cfe0ee" />
    </group>
    <Crate p={[-2.3, 0, 0.45]} r={0.3} c="#6a4e30" />
    <Barrel p={[2.75, 0, 0.3]} c="#3e4e5a" />
    <RopeCoil p={[-1.85, 0, 1.0]} />
    <B c="#46342a" p={[0, -0.16, 1.9]} s={[7.5, 0.32, 0.24]} />
    <Tex id="sea-night" p={[0, -0.3, 3.5]} s={[15, 3.4]} r={[-Math.PI / 2, 0, 0]} draw={waterTex('#16324e', '#0c2238', '#f6ecd2')} />
    <BrassKey p={[-0.85, 0.6, 0.4]} s={0.8} r={[0, 0.2, -0.5]} spark />
  </group>;
};

const GudangSet: React.FC<{open?: number; cutaway?: boolean}> = ({open = 0, cutaway}) => (
  <group>
    <Tex id="gudangwall" p={[0, 2.1, -3.1]} s={[10, 4.4]} draw={corrugated('#2e4442', '#1a2c2a')} />
    <FloorTex id="gudangfloor" draw={planks('#5e4a34', '#4a3826')} z={0.7} />
    {[-3.1, 3.1].map((x) => <Tex key={x} id={`gudangside${x}`} p={[x, 2.1, -1.2]} s={[4.2, 4.4]} r={[0, x > 0 ? -Math.PI / 2.6 : Math.PI / 2.6, 0]} draw={corrugated('#28403e', '#162624')} />)}
    <Sign text="GUDANG UJUNG" p={[0, 3.35, -3.02]} w={2.1} h={0.5} bg="#f2c94c" fg="#22303c" />
    <HangLamp p={[-0.9, 2.85, -1.15]} />
    <HangLamp p={[1.7, 2.95, -2.0]} />
    {/* moon shaft window */}
    <group position={[2.45, 2.7, -3.05]}>
      <B c="#16262e" p={[0, 0, 0]} s={[1.0, 1.15, 0.08]} />
      <Glass p={[0, 0, 0.06]} s={[0.82, 0.97, 0.04]} o={0.5} c="#bcd8f2" />
      <B c="#16262e" p={[0, 0, 0.09]} s={[0.06, 1.0, 0.04]} />
      <B c="#16262e" p={[0, 0, 0.09]} s={[0.85, 0.06, 0.04]} />
    </group>
    <Glass p={[1.75, 1.55, -2.2]} s={[1.1, 3.0, 0.05]} r={[0, 0, 0.42]} o={0.1} c="#bcd8f2" />
    {/* shelves of loot / harbour goods */}
    {[-2.55, 2.55].map((x) => <group key={x} position={[x, 0, -2.35]}>
      {[-0.62, 0.62].map((px) => <B key={px} c="#4a3826" p={[px, 1.15, 0]} s={[0.09, 2.3, 0.09]} />)}
      {[0.45, 1.15, 1.85].map((y) => <B key={y} c="#6a4e30" p={[0, y, 0]} s={[1.45, 0.08, 0.62]} />)}
      <Sack p={[-0.38, 0.5, 0]} s={0.85} />
      <Crate p={[0.38, 0.5, 0]} s={0.72} r={0.15} />
      <MoneyStack p={[-0.35, 1.2, 0.05]} n={4} />
      <Sack p={[0.4, 1.2, 0]} s={0.75} c="#9a8a5e" />
      {[[-0.45, '#c85a4e'], [-0.15, '#2f8a7a'], [0.18, '#e8a02a'], [0.48, '#5a7ab8']].map(([jx, c], i) =>
        <group key={i} position={[jx as number, 1.9, 0]}>
          <C c={c as string} p={[0, 0.17, 0]} s={[0.11, 0.34, 0.11]} />
          <C c="#3a2c1c" p={[0, 0.38, 0]} s={[0.07, 0.08, 0.07]} />
        </group>)}
    </group>)}
    {/* the iron chest */}
    {cutaway ? <group position={[0.3, 0, -0.95]}>
      <Chest p={[0, 0, 0]} s={1.35} open={0.55} />
      <Sign text="ILUSTRASI" p={[-1.35, 2.2, -0.6]} w={1.05} h={0.3} bg="#22303c" fg="#ffe9b0" />
      <MoneyStack p={[-0.75, 0, 0.55]} n={5} r={0.3} />
      <Sack p={[0.95, 0, 0.5]} />
      <BrassKey p={[0.15, 1.32, 0.55]} s={1.0} r={[0, 0.15, -0.3]} spark />
    </group> : <group>
      <Chest p={[0.45, 0, -1.05]} s={1.3} open={open} loot />
      <BrassKey p={[-0.35, 0.55, -0.3]} s={0.75} r={[0, 0.25, -0.55]} spark />
      <MoneyStack p={[1.55, 0, -0.35]} n={4} r={-0.25} />
      <Sack p={[-1.95, 0, -1.35]} s={0.85} />
    </group>}
    <Barrel p={[-2.35, 0, 0.35]} c="#4e5e52" />
    <Barrel p={[2.5, 0, 0.25]} c="#5a4a3a" />
    <Crate p={[2.15, 0, -1.05]} r={-0.3} c="#6a4e30" />
    <RopeCoil p={[-1.9, 0, 0.95]} />
    <NetDrape p={[-2.95, 1.35, -1.5]} w={0.95} h={1.5} r={[0, 0.45, 0]} />
  </group>);

const BuangSet: React.FC<{f: number; t: number}> = ({f, t}) => {
  const throwK = ss((t - 0.22) / 0.38);
  const kx = -0.05 + throwK * 2.5, ky = 1.55 + Math.sin(throwK * Math.PI) * 0.95 - throwK * throwK * 1.15;
  return <group>
    <Backdrop id="night" draw={nightSky} />
    <FloorTex id="pier-night" draw={planks('#5a4a3e', '#463a30')} z={0.9} />
    <Tex id="sea-night2" p={[2.6, -0.28, -1.6]} s={[8, 5]} r={[-Math.PI / 2, 0, 0]} draw={waterTex('#16324e', '#0c2238', '#f6ecd2')} />
    {/* warehouse silhouette + lamp */}
    <Tex id="endwall2" p={[-2.9, 1.9, -2.95]} s={[3.6, 3.8]} draw={corrugated('#24383e', '#14222a')} />
    <Sign text="GUDANG UJUNG" p={[-2.9, 3.15, -2.88]} w={1.7} h={0.42} bg="#f2c94c" fg="#22303c" />
    <LampPost p={[-1.55, 0, -1.5]} />
    <LampPost p={[2.9, 0, -2.3]} warm={false} />
    {/* pier posts + moored boat */}
    {[-2.2, -0.6, 1.1, 2.7].map((x) => <C key={x} c="#3e2c1e" p={[x, 0.28, 1.35]} s={[0.11, 0.9, 0.11]} />)}
    <B c="#46342a" p={[0.2, -0.14, 1.5]} s={[7.2, 0.3, 0.24]} />
    <group position={[2.55, 0.3, -2.5]} rotation={[0, -0.3, Math.sin(f * 0.05) * 0.02]}>
      <B c="#1e2c3e" p={[0, 0, 0]} s={[1.9, 0.48, 0.58]} />
      <C c="#1e2c3e" p={[0, 0.9, 0]} s={[0.045, 1.6, 0.045]} />
      <Cone c="#54687e" p={[-0.36, 0.9, 0]} s={[0.58, 1.3, 0.045]} r={[0, 0, 0.1]} />
      <Glow c="#ffdf9a" p={[0.72, 0.46, 0.3]} s={0.075} />
    </group>
    {/* key arc trail + splash */}
    {Array.from({length: 7}, (_, i) => {
      const k = throwK * (i / 6);
      return throwK > 0.04 && <Glow key={i} c="#ffe98a" p={[-0.05 + k * 2.5, 1.55 + Math.sin(k * Math.PI) * 0.95 - k * k * 1.15, -0.15]} s={0.028 + i * 0.006} />;
    })}
    <group position={[kx, ky, -0.15]} rotation={[0, 0, -0.4 - throwK * 2.6]}>
      <BrassKey p={[0, 0, 0]} s={0.95} spark={throwK < 0.9} />
    </group>
    {throwK > 0.82 && <group position={[2.45, -0.12, -0.15]}>
      {[0.22, 0.38, 0.56].map((r) => <Tor key={r} c="#cfe8ff" p={[0, 0, 0]} s={r} r={[Math.PI / 2, 0, 0]} />)}
      {Array.from({length: 8}, (_, i) => <Glow key={i} c="#e8f6ff" p={[(R(i) - 0.5) * 0.55, 0.12 + R(i + 3) * 0.3, (R(i + 6) - 0.5) * 0.4]} s={0.04} />)}
    </group>}
    <Crate p={[-2.35, 0, 0.5]} r={0.3} c="#6a4e30" />
    <Barrel p={[1.95, 0, 0.65]} c="#3e4e5a" />
    <RopeCoil p={[-1.75, 0, 1.0]} />
    <Sack p={[-1.15, 0, -0.75]} s={0.9} c="#8a7a56" />
  </group>;
};

const BawahLautSet: React.FC<{f: number; t: number}> = ({f, t}) => {
  const swim = -0.55 + ss(t / 0.85) * 1.05;
  const keyK = ss((t - 0.08) / 0.5);
  const kx = 1.55 - keyK * 0.85, ky = 2.15 - keyK * 0.85;
  const eaten = t > 0.62;
  return <group>
    <Backdrop id="under" draw={underTex} />
    <Tex id="sand" p={[0, -0.02, 0.9]} s={[15, 7]} r={[-Math.PI / 2, 0, 0]} draw={(g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#c8b078'); gr.addColorStop(1, '#8a7a4e');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(90,74,44,${0.15 + R(i) * 0.35})`;
        g.beginPath(); g.ellipse(R(i + 4) * w, R(i + 7) * h, 3 + R(i) * 12, 2 + R(i + 2) * 5, 0, 0, 7); g.fill(); }
    }} />
    {/* seaweed + coral + rocks */}
    {[-2.6, -1.9, 2.1, 2.75, -3.2, 3.3].map((x, i) => <group key={i} position={[x, 0, -1.3 - (i % 3) * 0.4]}>
      {[0, 1, 2].map((k) => <Cone key={k} c={k % 2 ? '#2f9a6a' : '#1f7a54'}
        p={[(k - 1) * 0.16, 0.55 + k * 0.12, 0]} s={[0.13, 1.15 + k * 0.25, 0.13]}
        r={[0, 0, Math.sin(f * 0.07 + i + k) * 0.14 + (k - 1) * 0.16]} />)}
    </group>)}
    {[[-2.25, 0.55], [2.45, 0.4], [-1.35, -0.9], [1.6, -1.1]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
      <Rock c="#5a6a72" p={[0, 0.16, 0]} s={0.42} r={[0, i, 0]} />
      {Array.from({length: 5}, (_, k) => <S key={k} c={['#e87a9a', '#f28a4a', '#c85a8a'][k % 3]}
        p={[-0.25 + R(i * 7 + k) * 0.5, 0.34 + R(k + i) * 0.22, 0.18]} s={[0.11, 0.14, 0.11]} />)}
    </group>)}
    {/* small fish school */}
    {Array.from({length: 6}, (_, i) => <Fish key={i}
      p={[-2.6 + ((f * 0.012 + i * 0.55) % 5.6), 2.35 - (i % 3) * 0.34, -2.3]}
      s={0.34} c="#7ab8d8" belly="#dff2ff" wig={Math.sin(f * 0.35 + i) * 0.3} />)}
    {/* the big fish + falling key */}
    <Fish p={[swim, 1.28 + Math.sin(f * 0.09) * 0.07, -0.55]} s={1.45} wig={Math.sin(f * 0.28) * 0.22} />
    {!eaten && <group position={[kx, ky, -0.3]} rotation={[0, 0, -0.7 + keyK * 0.5]}>
      <BrassKey p={[0, 0, 0]} s={0.95} spark />
    </group>}
    {eaten && <group>
      <Glass p={[swim + 0.28, 1.12, -0.28]} s={[0.62, 0.45, 0.1]} o={0.25} c="#ffe98a" />
      <BrassKey p={[swim + 0.28, 1.12, -0.2]} s={0.62} r={[0, 0, -0.2]} spark />
    </group>}
    {/* bubbles */}
    {Array.from({length: 14}, (_, i) => {
      const y = ((f * 0.014 * (0.7 + R(i) * 0.7) + R(i + 9) * 3) % 3.1);
      return <Glow key={i} c="#dff6ff" p={[-2.7 + R(i + 4) * 5.4, 0.25 + y, -1.5 + R(i + 6) * 1.6]} s={0.035 + R(i) * 0.045} />;
    })}
    <Sign text="ILUSTRASI" p={[-1.25, 2.95, -1.6]} w={0.95} h={0.3} bg="#0e3a52" fg="#cfeeff" />
  </group>;
};

const HormatSet: React.FC<{f: number}> = ({f}) => (
  <group>
    <Backdrop id="dawn" draw={dawnSky} />
    <FloorTex id="pier-dawn" draw={planks('#b08a58', '#8f6c40')} z={0.9} />
    <Tex id="sea-dawn2" p={[0, -0.3, -3.0]} s={[15, 2.6]} r={[-Math.PI / 2, 0, 0]} draw={waterTex('#2a6a8e', '#174a68', '#ffb267')} />
    {/* harbour arch sign */}
    {[-2.35, 2.35].map((x) => <group key={x} position={[x, 0, -2.45]}>
      <B c="#14665a" p={[0, 1.65, 0]} s={[0.34, 3.3, 0.34]} />
      <Glow c="#ffdf9a" p={[0, 3.05, 0.22]} s={0.11} />
      <Cone c="#0e4a42" p={[0, 3.42, 0]} s={[0.42, 0.4, 0.42]} />
    </group>)}
    <B c="#0e4a42" p={[0, 3.28, -2.45]} s={[5.1, 0.5, 0.24]} />
    <Sign text="PELABUHAN" p={[0, 3.28, -2.3]} w={2.6} h={0.46} bg="#14665a" fg="#ffe9b0" />
    {Array.from({length: 11}, (_, i) => <Glow key={i} c="#ffe9b0" p={[-2.2 + i * 0.44, 2.92 - Math.sin(i / 10 * Math.PI) * 0.22, -2.28]} s={0.05} />)}
    {/* boats both sides */}
    {[[-3.15, -1.9, 0.35], [3.15, -1.9, -0.35]].map(([x, z, a], i) => <group key={i} position={[x, 0.32, z]} rotation={[0, a, Math.sin(f * 0.05 + i * 2) * 0.02]}>
      <B c={i ? '#8a3a2e' : '#14665a'} p={[0, 0, 0]} s={[2.1, 0.55, 0.65]} />
      <B c="#e85a24" p={[0, 0.3, 0.3]} s={[2.1, 0.14, 0.08]} />
      <C c="#6a4a2a" p={[0, 1.05, 0]} s={[0.05, 1.9, 0.05]} />
      <Cone c="#f2e4c4" p={[i ? -0.42 : 0.42, 1.05, 0]} s={[0.68, 1.55, 0.045]} r={[0, 0, i ? 0.1 : -0.1]} />
      <Glow c="#ffdf9a" p={[i ? 0.85 : -0.85, 0.55, 0.34]} s={0.08} />
      <Sign text={i ? 'IKAN SEGAR' : 'KM FAJAR'} p={[0, 0.02, 0.34]} w={1.15} h={0.28} bg="#0e2c38" fg="#ffe9b0" />
    </group>)}
    <Stall p={[-2.9, 0, -0.55]} sign="PASAR IKAN" price="TONGKOL 25RB" awn="#e85a24" awn2="#fff4d6" />
    <WarehouseDoor p={[3.05, 0, -1.15]} label="GUDANG 2" c="#3d6a72" />
    <Crate p={[-2.1, 0, 0.75]} fish r={0.3} />
    <Crate p={[2.15, 0, 0.7]} fish c="#7a9a5a" r={-0.3} />
    <Barrel p={[2.75, 0, 0.15]} />
    <RopeCoil p={[-1.55, 0, 1.1]} />
    <LampPost p={[-2.6, 0, -1.6]} />
    <LampPost p={[2.6, 0, -1.6]} />
    {Array.from({length: 13}, (_, i) => <B key={`b${i}`} c={['#e85a24', '#f2c94c', '#2f8a7a', '#e0507a'][i % 4]}
      p={[-2.9 + i * 0.48, 3.0 - Math.sin(i / 12 * Math.PI) * 0.35, -0.9]} s={[0.24, 0.34, 0.03]} r={[0, 0, (i % 2 ? 1 : -1) * 0.14]} />)}
  </group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  switch (name) {
    case 'belah': return <BoatSet f={f} />;
    case 'kunci': return <FishCutSet f={f} />;
    case 'tanya': return <RumahSet />;
    case 'pasar': return <PasarSet t={t} />;
    case 'coba': return <DermagaSet coba />;
    case 'tawa': return <PasarSet tawa />;
    case 'penjaga': return <DermagaSet penjaga />;
    case 'minggu': return <DermagaSet />;
    case 'malam': return <MalamSet f={f} t={t} />;
    case 'nah': return <GudangSet open={0} />;
    case 'curian': return <GudangSet cutaway />;
    case 'buang': return <BuangSet f={f} t={t} />;
    case 'telan': return <BawahLautSet f={f} t={t} />;
    case 'buka': return <GudangSet open={ss((t - 0.18) / 0.45)} />;
    case 'isi': return <GudangSet open={1} />;
    case 'hormat': return <HormatSet f={f} />;
    default: return <BoatSet f={f} />;
  }
};
export const SetAfter: React.FC<P> = () => null;
