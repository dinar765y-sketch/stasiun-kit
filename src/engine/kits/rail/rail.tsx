// ENGINE kit "rail": desert-canyon railroad world (kit v3, built from the "Perfect Railroads" reference analysis).
// Canyon walls (stepped, banded sandstone) + optional bottomless chasm, sky dome, track (3D ballast stones, sleepers, rails with
// expansion gaps and a thermal HEAT glow), steam locomotive with smoke, deck-arch truss bridge. Station + props: ./station.tsx.
// World: track along z (camera on +z looks down the line), centre x = 0, y = 0 = desert floor. Units = metres.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, LOOK_SKY, type Tod} from '../../look/look';
import {drawStrata, drawSand, drawBallast, drawSkyDome} from '../../look/draw_rail';
import {drawWood} from '../../look/draw';
import type {V3} from '../../core/clock';
import {WALL_X, WALL_H, GAUGE} from './railData';
export {WALL_X, WALL_H, GAUGE};
const toon = lookToon;

// ---------- helpers ----------
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), cyl8 = new THREE.CylinderGeometry(1, 1, 1, 8), sph = new THREE.SphereGeometry(1, 14, 10), ico = new THREE.IcosahedronGeometry(1, 1), plane = new THREE.PlaneGeometry(1, 1);
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
type MP = {g: THREE.BufferGeometry; m: THREE.Material; p?: V3; r?: V3; s?: V3 | number; cast?: boolean; recv?: boolean; ro?: number};
export const M: React.FC<MP> = ({g, m, p = [0, 0, 0], r = [0, 0, 0], s = 1, cast = true, recv = true, ro}) =>
  <mesh geometry={g} material={m} position={p} rotation={r} scale={typeof s === 'number' ? [s, s, s] : s} castShadow={cast} receiveShadow={recv} renderOrder={ro} />;
/** tube between two points (round or square section) as a mesh */
export const Tube: React.FC<{a: V3; b: V3; r: number; m: THREE.Material; sq?: boolean}> = ({a, b, r, m, sq}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  return <M g={sq ? box : cyl8} m={m} p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} r={[e.x, e.y, e.z]} s={sq ? [r * 2, len, r * 2] : [r, len, r]} />;
};

// ---------- materials ----------
export const useRailMats = () => useMemo(() => {
  const sand = drawSand(); sand.repeat.set(24, 60);
  const ballast = drawBallast();
  const sleeper = drawWood('#7d4a2c', {planks: 1, seed: 4, knots: false});
  const cliff = toon({map: drawStrata(5), side: THREE.DoubleSide});
  const glow = (r: number, g: number, b: number) => new THREE.MeshBasicMaterial({color: new THREE.Color(r, g, b), toneMapped: true});
  return {
    cliff, sand: toon({map: sand}), ballast: toon({map: ballast}), sleeper: toon({map: sleeper}),
    stone: toon({color: '#ffffff'}), rock: toon({color: '#ffffff'}),
    steel: toon({color: '#8f8ca6'}), steelHi: toon({color: '#cfcde0'}), steelD: toon({color: '#4b4658'}), rust: toon({color: '#8a4a30'}), iron: toon({color: '#2e2a33'}),
    black: toon({color: '#2a2430'}), smokebox: toon({color: '#1d1922'}), red: toon({color: '#c0301f'}), redD: toon({color: '#7a2a22'}), brass: toon({color: '#d8a840'}), cream: toon({color: '#f4ead6'}),
    wood: toon({color: '#8a5230'}), cactus: toon({color: '#3f9a6a'}), glassD: toon({color: '#1a2438'}), coal: toon({color: '#1c1820'}),
    lamp: glow(2.4, 1.8, 0.9), chasm: new THREE.MeshBasicMaterial({color: '#1c26c8', fog: false}), blueFade: new THREE.MeshBasicMaterial({vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2}),
  };
}, []);
export type RM = ReturnType<typeof useRailMats>;

// ---------- heat colour (0 steel .. 0.2 pink .. 0.45 orange .. 0.7 yellow .. 1 white-hot) ----------
const HEAT: [number, string][] = [[0, '#9c98b4'], [0.2, '#d4508e'], [0.45, '#f2602e'], [0.7, '#ffd23c'], [1, '#fffbe0']];
const _hc = new THREE.Color(), _hd = new THREE.Color();
export function heatColor(t: number, out = new THREE.Color()) {
  t = Math.min(1, Math.max(0, t)); let i = 0; while (i < HEAT.length - 2 && HEAT[i + 1][0] < t) i++;
  const [a, ca] = HEAT[i], [b, cb] = HEAT[i + 1]; return out.set(ca).lerp(_hd.set(cb), (t - a) / (b - a));
}
export type Heat = {z0: number; z1: number; from: number; to: number; glow?: number};

// ---------- canyon ----------
/** stepped, wavy cliff face. rock mass lies on the `side` (-1 = -x) of x; the face bulges toward `side` with height (terraces every 6 m).
 *  Vertex colour = blue fade overlay (alpha grows below y = -5: the bottomless-chasm look). */
function cliffGeo(o: {side: 1 | -1; x: number; z0: number; z1: number; y0: number; y1: number; amp?: number; terr?: number; seed?: number}) {
  const nz = Math.min(150, Math.ceil((o.z1 - o.z0) / 3)), ny = Math.min(56, Math.max(4, Math.ceil((o.y1 - o.y0) / 1.4))), amp = o.amp ?? 1.1, terr = o.terr ?? 1.1, sd = o.seed ?? 1;
  const pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nz; i++) {
    const z = o.z0 + (o.z1 - o.z0) * i / nz, y = o.y0 + (o.y1 - o.y0) * j / ny;
    const ty = Math.max(0, y) / 6, fl = Math.floor(ty), terrace = fl + sm(0.78, 1, ty - fl);
    const bulge = amp * (2 + Math.sin(z * 0.21 + y * 0.13 + sd) + 0.6 * Math.sin(z * 0.47 - y * 0.31 + sd * 2)) + terr * terrace;
    pos.push(o.x + o.side * bulge, y, z); uv.push(z / 24, y / 16);
    col.push(0.1, 0.12, 0.82, 0.96 * sm(-4, -60, y));
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nz; i++) { const a = j * (nz + 1) + i, b = a + 1, c = a + nz + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
export type CanyonP = {m: RM; z0?: number; z1?: number; abyss?: 'left' | 'right' | 'none'; wallX?: number; rocks?: number; hole?: [number, number]};
export const Canyon: React.FC<CanyonP> = ({m, z0 = -300, z1 = 60, abyss = 'none', wallX = WALL_X, rocks = 140, hole}) => {
  const geo = useMemo(() => {
    const out: {g: THREE.BufferGeometry; fade: boolean; k: string}[] = [];
    const wall = (side: 1 | -1, x: number, y0: number, y1: number, seed: number, amp = 1.1, terr = 1.1) => out.push({g: cliffGeo({side, x, z0, z1, y0, y1, seed, amp, terr}), fade: y0 < -5, k: `w${side}${x}`});
    if (abyss === 'left') { wall(-1, -6, -78, 0, 3, 0.35, 0); wall(-1, -46, -78, 34, 7); } else wall(-1, -wallX, -2, WALL_H, 1);
    if (abyss === 'right') { wall(1, 6, -78, 0, 5, 0.35, 0); wall(1, 46, -78, 34, 9); } else wall(1, wallX, -2, WALL_H, 2);
    if (hole) for (const sd of [-1, 1] as const) out.push({g: cliffGeo({side: sd, x: sd * wallX, z0: hole[0], z1: hole[1], y0: -78, y1: 0, seed: 4 + sd, amp: 0.35, terr: 0}), fade: true, k: `h${sd}`});
    return out;
  }, [z0, z1, abyss, wallX, hole?.[0], hole?.[1]]);
  const stones = useMemo(() => {
    const r = rng(41), n = rocks, im = new THREE.InstancedMesh(ico, m.rock, n), o = new THREE.Object3D(), c = new THREE.Color(), pal = ['#d8683a', '#b8452c', '#e89050', '#a85468', '#c8784c', '#e4a060'];
    for (let i = 0; i < n; i++) {
      const side = r() < 0.5 ? -1 : 1; if ((side < 0 && abyss === 'left') || (side > 0 && abyss === 'right')) { o.position.set(0, -50, 0); o.scale.set(0.001, 0.001, 0.001); o.updateMatrix(); im.setMatrixAt(i, o.matrix); continue; }
      const s = 0.18 + Math.pow(r(), 3) * 1.4;
      o.position.set(side * (3.2 + r() * (wallX - 4.5)), s * 0.35, z0 + 40 + r() * (z1 - z0 - 40)); o.rotation.set(r() * 3, r() * 3, r() * 3); o.scale.set(s * (0.8 + r() * 0.6), s * (0.55 + r() * 0.4), s * (0.8 + r() * 0.6)); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
      im.setColorAt(i, c.set(pal[Math.floor(r() * pal.length)]));
    }
    im.castShadow = true; im.receiveShadow = true; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; return im;
  }, [m, z0, z1, abyss, wallX, rocks]);
  const cacti = useMemo(() => { const r = rng(77), a: {p: V3; h: number; arms: number}[] = [];
    for (let i = 0; i < 22; i++) { const side = r() < 0.5 ? -1 : 1; if ((side < 0 && abyss === 'left') || (side > 0 && abyss === 'right')) continue; a.push({p: [side * (2.6 + r() * 7), 0, z0 + 50 + r() * (z1 - z0 - 50)], h: 0.7 + r() * 1.4, arms: Math.floor(r() * 3)}); } return a; }, [z0, z1, abyss]);
  const gL = abyss === 'left' ? 6 : wallX + 2, gR = abyss === 'right' ? 6 : wallX + 2, len = z1 - z0;
  return (<group>
    {(hole ? [[z0, hole[0]], [hole[1], z1]] : [[z0, z1]]).map(([a, b], i) => <mesh key={i} position={[(gR - gL) / 2, -0.02, (a + b) / 2]} rotation={[-Math.PI / 2, 0, 0]} scale={[gL + gR, b - a, 1]} geometry={plane} material={m.sand} receiveShadow />)}
    {hole && <><mesh geometry={plane} material={m.chasm} position={[0, -78, (hole[0] + hole[1]) / 2]} rotation={[-Math.PI / 2, 0, 0]} scale={[wallX * 2, hole[1] - hole[0], 1]} />
      {hole.map((z, i) => <mesh key={i} geometry={plane} material={m.chasm} position={[0, -39, z]} scale={[wallX * 2, 78, 1]} />)}</>}
    {geo.map((q) => <React.Fragment key={q.k}><mesh geometry={q.g} material={m.cliff} castShadow receiveShadow />{q.fade && <mesh geometry={q.g} material={m.blueFade} renderOrder={2} />}</React.Fragment>)}
    {(abyss !== 'none') && <mesh geometry={plane} material={m.chasm} position={[abyss === 'left' ? -26 : 26, -78, (z0 + z1) / 2]} rotation={[-Math.PI / 2, 0, 0]} scale={[48, len, 1]} />}
    <mesh geometry={plane} material={m.cliff} position={[0, 20, z0]} scale={[260, 80, 1]} />
    <primitive object={stones} />
    {cacti.map((c, i) => <group key={i} position={c.p}>
      <M g={cyl8} m={m.cactus} p={[0, c.h / 2, 0]} s={[0.13, c.h, 0.13]} />
      {Array.from({length: c.arms}).map((_, k) => <group key={k}><M g={cyl8} m={m.cactus} p={[(k % 2 ? -1 : 1) * 0.26, c.h * (0.45 + 0.12 * k), 0]} r={[0, 0, Math.PI / 2]} s={[0.09, 0.4, 0.09]} /><M g={cyl8} m={m.cactus} p={[(k % 2 ? -1 : 1) * 0.44, c.h * (0.45 + 0.12 * k) + 0.2, 0]} s={[0.09, 0.42, 0.09]} /></group>)}
    </group>)}
  </group>);
};

// ---------- sky dome (follows the camera) ----------
export const CanyonSky: React.FC<{tod: Tod; cam: THREE.Vector3; sun?: V3}> = ({tod, cam, sun = [-9, 7.5, 6]}) => {
  const S = LOOK_SKY[tod] ?? LOOK_SKY.canyon;
  const t = useMemo(() => { const st: [number, string][] = S.stops.map(([p, c]) => [p * 0.5, c] as [number, string]); st.push([0.52, S.stops[S.stops.length - 1][1]], [1, S.stops[S.stops.length - 1][1]]); return drawSkyDome(st, S.cloud, S.cloudShade); }, [S]);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({map: t, side: THREE.BackSide, fog: false, depthWrite: false}), [t]);
  const glow = useMemo(() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!, r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,250,225,1)'); r.addColorStop(0.2, 'rgba(255,236,190,.55)'); r.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({map: tx, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, opacity: 0.9}); }, []);
  const d = new THREE.Vector3(...sun).normalize();
  return (<group position={cam}>
    <mesh renderOrder={-10} material={mat} scale={320}><sphereGeometry args={[1, 32, 20]} /></mesh>
    <mesh renderOrder={-9} material={glow} position={[d.x * 300, d.y * 300, d.z * 300]} scale={90} onUpdate={(o) => o.lookAt(cam)} geometry={plane} />
  </group>);
};

// ---------- track ----------
export type TrackP = {m: RM; x?: number; z0: number; z1: number; gaps?: number[]; gapSize?: number; heat?: Heat; stones?: number; plates?: boolean};
const HEAT_N = 28;
export const Track: React.FC<TrackP> = ({m, x = 0, z0, z1, gaps = [], gapSize = 0.04, heat, stones = 70, plates = true}) => {
  const len = z1 - z0, zc = (z0 + z1) / 2;
  const sleepers = useMemo(() => { const n = Math.max(1, Math.floor(len / 0.62)), im = new THREE.InstancedMesh(box, m.sleeper, n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) { o.position.set(x, 0.2, z0 + 0.31 + i * 0.62); o.scale.set(2.7, 0.16, 0.26); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
    im.castShadow = true; im.receiveShadow = true; return im; }, [m, x, z0, z1]);
  const pebbles = useMemo(() => { const n = Math.floor(len * stones), im = new THREE.InstancedMesh(ico, m.stone, Math.max(1, n)), o = new THREE.Object3D(), c = new THREE.Color(), r = rng(13), pal = ['#c8684e', '#e2a07c', '#9a7088', '#d8805c', '#b4524a', '#eab894', '#8a6a7a', '#f0c8a0'];
    for (let i = 0; i < n; i++) { const s = 0.05 + r() * 0.085; o.position.set(x + (r() - 0.5) * 3.1, 0.1 + s * 0.35, z0 + r() * len); o.rotation.set(r() * 3, r() * 3, r() * 3); o.scale.set(s * (1 + r() * 0.5), s * (0.55 + r() * 0.3), s * (0.9 + r() * 0.5)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(pal[Math.floor(r() * pal.length)])); }
    im.count = Math.max(0, n); im.castShadow = true; im.receiveShadow = true; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; return im; }, [m, x, z0, z1, stones]);
  const hm = useMemo(() => Array.from({length: HEAT_N}, () => new THREE.MeshBasicMaterial({toneMapped: true})), []);
  // rail segments: cut at every gap
  const cuts = [z0, ...gaps.filter((g) => g > z0 && g < z1).sort((a, b) => a - b), z1], segs: [number, number][] = [];
  for (let i = 0; i < cuts.length - 1; i++) segs.push([cuts[i] + (i > 0 ? gapSize / 2 : 0), cuts[i + 1] - (i < cuts.length - 2 ? gapSize / 2 : 0)]);
  const rx = GAUGE / 2;
  return (<group>
    <mesh geometry={box} material={m.ballast} position={[x, 0.07, zc]} scale={[3.5, 0.14, len]} receiveShadow onUpdate={(o) => { const mt = (o.material as THREE.MeshToonMaterial); if (mt.map) mt.map.repeat.set(1.75, len / 2); }} />
    <primitive object={sleepers} /><primitive object={pebbles} />
    {[-1, 1].map((sg) => <group key={sg}>{segs.map(([a, b], i) => { const l = b - a, c = (a + b) / 2, px = x + sg * rx; return (<group key={i}>
      <M g={box} m={m.steelD} p={[px, 0.3, c]} s={[0.14, 0.04, l]} /><M g={box} m={m.steel} p={[px, 0.355, c]} s={[0.04, 0.1, l]} /><M g={box} m={m.steelHi} p={[px, 0.425, c]} s={[0.085, 0.07, l]} />
    </group>); })}</group>)}
    {plates && gaps.filter((g) => g > z0 && g < z1).map((g, i) => [-1, 1].map((sg) => <group key={`${i}${sg}`}>
      {[-1, 1].map((sd) => <M key={sd} g={box} m={m.rust} p={[x + sg * rx + sd * 0.032, 0.36, g]} s={[0.018, 0.1, 0.62]} />)}
      {[-0.22, -0.07, 0.07, 0.22].map((dz) => <M key={dz} g={cyl8} m={m.steelD} p={[x + sg * rx + 0.05, 0.36, g + dz]} r={[0, 0, Math.PI / 2]} s={[0.02, 0.02, 0.02]} />)}
    </group>))}
    {heat && (() => { const hl = heat.z1 - heat.z0, sl = hl / HEAT_N, gl = heat.glow ?? 0.6;
      return [-1, 1].map((sg) => Array.from({length: HEAT_N}).map((_, k) => { const u = (k + 0.5) / HEAT_N, col = heatColor(heat.from + (heat.to - heat.from) * u, _hc); const mt = hm[k]; mt.color.copy(col).multiplyScalar(1 + gl * 0.6 * u);
        return <group key={`${sg}${k}`}><M g={box} m={mt} p={[x + sg * rx, 0.428, heat.z0 + (k + 0.5) * sl]} s={[0.1, 0.082, sl + 0.004]} cast={false} /><M g={box} m={mt} p={[x + sg * rx, 0.352, heat.z0 + (k + 0.5) * sl]} s={[0.05, 0.11, sl + 0.004]} cast={false} /></group>; }));
    })()}
  </group>);
};

// ---------- steam locomotive ----------
export type LocoP = {p: V3; ry?: number; roll?: number; smoke?: number; lampOn?: boolean; /** hissing white steam jets at the cylinders 0..1 */ steam?: number; /** passenger coaches behind the tender */ cars?: number};
export const Locomotive: React.FC<{c: LocoP; f: number; m: RM}> = ({c, f, m}) => {
  const roll = c.roll ?? 0, sm0 = c.smoke ?? 1;
  const smokeM = useMemo(() => Array.from({length: 9}, () => new THREE.MeshToonMaterial({color: '#5a4a48', transparent: true, opacity: 0.9, depthWrite: false})), []);
  const steamM = useMemo(() => Array.from({length: 12}, () => new THREE.MeshToonMaterial({color: '#ffffff', transparent: true, opacity: 0.9, depthWrite: false})), []);
  const wheel = (z: number, r: number, sgx: number) => (<group key={`${z}${sgx}`} position={[sgx * 0.77, r, z]} rotation={[roll * 0.55 / r, 0, 0]}>
    <M g={cyl} m={m.red} r={[0, 0, Math.PI / 2]} s={[r, 0.09, r]} />
    {[0, 1, 2, 3, 4, 5].map((k) => <M key={k} g={box} m={m.redD} r={[(k * Math.PI) / 3, 0, 0]} s={[0.11, r * 1.9, 0.07]} />)}
    <M g={cyl} m={m.brass} p={[sgx * 0.06, 0, 0]} r={[0, 0, Math.PI / 2]} s={[r * 0.22, 0.05, r * 0.22]} />
  </group>);
  const drivers = [-0.6, 0.55, 1.7];
  return (<group position={c.p} rotation={[0, c.ry ?? 0, 0]}>
    {/* frame + footplate */}
    <M g={box} m={m.iron} p={[0, 0.62, -0.5]} s={[1.5, 0.18, 6.8]} />
    <M g={box} m={m.redD} p={[0, 0.5, 3.0]} s={[1.7, 0.1, 0.2]} />
    {/* boiler, smokebox, bands */}
    <M g={cyl} m={m.black} p={[0, 1.3, 0.55]} r={[Math.PI / 2, 0, 0]} s={[0.64, 4.1, 0.64]} />
    <M g={cyl} m={m.smokebox} p={[0, 1.3, 2.75]} r={[Math.PI / 2, 0, 0]} s={[0.68, 0.7, 0.68]} />
    {[-0.9, 0.3, 1.5].map((z) => <M key={z} g={cyl} m={m.brass} p={[0, 1.3, z]} r={[Math.PI / 2, 0, 0]} s={[0.655, 0.07, 0.655]} />)}
    <M g={cyl} m={m.brass} p={[0, 1.3, 3.12]} r={[Math.PI / 2, 0, 0]} s={[0.5, 0.04, 0.5]} />
    {/* chimney, domes */}
    <M g={cyl} m={m.black} p={[0, 2.0, 2.45]} s={[0.17, 0.85, 0.17]} /><M g={cyl} m={m.black} p={[0, 2.5, 2.45]} s={[0.3, 0.22, 0.3]} />
    <M g={sph} m={m.brass} p={[0, 1.9, 0.9]} s={[0.3, 0.3, 0.3]} /><M g={sph} m={m.black} p={[0, 1.88, -0.2]} s={[0.22, 0.22, 0.22]} />
    {/* headlamp */}
    <M g={cyl} m={m.brass} p={[0, 1.78, 3.04]} r={[Math.PI / 2, 0, 0]} s={[0.26, 0.22, 0.26]} /><M g={cyl} m={m.lamp} p={[0, 1.78, 3.17]} r={[Math.PI / 2, 0, 0]} s={[0.2, 0.03, 0.2]} cast={false} />
    {/* cowcatcher */}
    <M g={new THREE.CylinderGeometry(0.06, 0.95, 0.95, 4)} m={m.redD} p={[0, 0.42, 3.55]} r={[Math.PI / 2, Math.PI / 4, 0]} s={[1, 1, 0.5]} />
    {/* cab */}
    <M g={box} m={m.redD} p={[0, 1.55, -2.4]} s={[1.7, 1.9, 2.2]} /><M g={box} m={m.black} p={[0, 2.6, -2.4]} s={[2.0, 0.12, 2.5]} />
    {[-1, 1].map((sg) => <M key={sg} g={box} m={m.glassD} p={[sg * 0.86, 1.8, -2.4]} s={[0.04, 0.6, 1.0]} />)}
    {/* tender */}
    <M g={box} m={m.black} p={[0, 1.15, -5.2]} s={[1.6, 1.1, 3.3]} /><M g={sph} m={m.coal} p={[0, 1.8, -5.2]} s={[0.78, 0.45, 1.5]} />
    <M g={box} m={m.brass} p={[0, 1.55, -5.2]} s={[1.62, 0.05, 3.32]} />
    {/* wheels + rods */}
    {[-1, 1].map((sg) => <group key={sg}>{drivers.map((z) => wheel(z, 0.55, sg))}{wheel(2.55, 0.32, sg)}{[-4.4, -5.9].map((z) => wheel(z, 0.4, sg))}
      <M g={box} m={m.steelHi} p={[sg * 0.86, 0.55 + 0.12 * Math.sin(roll), 0.55 + 0.28 * Math.cos(roll)]} s={[0.05, 0.07, 2.4]} /></group>)}
    {/* passenger coaches */}
    {Array.from({length: c.cars ?? 0}).map((_, k) => { const z = -9.4 - k * 5.6; return (<group key={k} position={[0, 0, z]}>
      <M g={box} m={m.redD} p={[0, 1.45, 0]} s={[1.9, 1.7, 5.0]} /><M g={box} m={m.black} p={[0, 2.38, 0]} s={[2.1, 0.14, 5.3]} />
      {[-1, 1].map((sg) => <M key={sg} g={box} m={m.glassD} p={[sg * 0.96, 1.7, 0]} s={[0.04, 0.6, 4.2]} />)}
      <M g={box} m={m.iron} p={[0, 0.62, 0]} s={[1.5, 0.18, 5.2]} />
      {[-1.7, 1.7].map((zz) => [-1, 1].map((sg) => <M key={`${zz}${sg}`} g={cyl} m={m.iron} p={[sg * 0.77, 0.4, zz]} r={[0, 0, Math.PI / 2]} s={[0.4, 0.09, 0.4]} />))}
    </group>); })}
    {/* steam jets */}
    {steamM.map((mt, i) => { const u = (((f * 0.045 + i / steamM.length) % 1) + 1) % 1, st = c.steam ?? 0, sg = i % 2 ? 1 : -1; mt.opacity = 0.9 * (1 - u) * st;
      return <mesh key={`st${i}`} geometry={sph} material={mt} position={[sg * (0.95 + 0.9 * u), 0.55 + 0.7 * u, 1.7 + (i % 3) * 0.25]} scale={st > 0 ? 0.14 + 0.5 * u : 0.0001} />; })}
    {/* smoke column */}
    {smokeM.map((mt, i) => { const u = (((f * 0.012 + i / smokeM.length) % 1) + 1) % 1, sc = (0.32 + 1.5 * u) * (0.35 + 0.65 * sm0); mt.opacity = 0.92 * (1 - u * u) * sm0; mt.color.set(u < 0.3 ? '#3a2f34' : u < 0.65 ? '#6a5a58' : '#a89690');
      return <mesh key={i} geometry={sph} material={mt} position={[0.25 * u + 0.1 * Math.sin(i * 2.1), 2.9 + 4.2 * u, 2.45 - 2.6 * u]} scale={sc} />; })}
  </group>);
};

// ---------- deck-arch truss bridge over the chasm (track on top) ----------
export const TrussBridge: React.FC<{m: RM; z0: number; z1: number; y?: number; width?: number; rise?: number}> = ({m, z0, z1, y = 0, width = 4.6, rise = 18}) => {
  const zc = (z0 + z1) / 2, half = (z1 - z0) / 2, N = Math.max(4, Math.round((z1 - z0) / 4)), ay = (z: number) => y - 1.6 - rise * Math.pow((z - zc) / half, 2) * 1.0;
  const posts = Array.from({length: N + 1}, (_, i) => z0 + ((z1 - z0) * i) / N);
  return (<group>
    <M g={box} m={m.steelD} p={[0, y - 0.35, zc]} s={[width, 0.5, z1 - z0]} />
    {[-1, 1].map((sg) => <group key={sg}>
      <M g={box} m={m.iron} p={[sg * width / 2, y + 1.9, zc]} s={[0.22, 0.22, z1 - z0]} /><M g={box} m={m.iron} p={[sg * width / 2, y - 0.1, zc]} s={[0.22, 0.28, z1 - z0]} />
      {posts.map((z, i) => <React.Fragment key={i}><Tube a={[sg * width / 2, y - 0.1, z]} b={[sg * width / 2, y + 1.9, z]} r={0.09} m={m.iron} sq />
        {i < N && <Tube a={[sg * width / 2, i % 2 ? y + 1.9 : y - 0.1, z]} b={[sg * width / 2, i % 2 ? y - 0.1 : y + 1.9, posts[i + 1]]} r={0.07} m={m.rust} sq />}</React.Fragment>)}
      {/* arch below the deck + hangers */}
      {Array.from({length: 30}).map((_, k) => { const z = z0 + ((z1 - z0) * k) / 30, z2 = z0 + ((z1 - z0) * (k + 1)) / 30; return <Tube key={k} a={[sg * width / 2, ay(z), z]} b={[sg * width / 2, ay(z2), z2]} r={0.34} m={m.iron} />; })}
      {posts.map((z, i) => (i % 2 === 0 && i > 0 && i < N) ? <Tube key={i} a={[sg * width / 2, ay(z), z]} b={[sg * width / 2, y - 0.2, z]} r={0.08} m={m.steelD} sq /> : null)}
    </group>)}
  </group>);
};
