// ENGINE kit "rail" part 3 (video 03, station story): flat desert plain, little wooden depot, well, buckets, survey-paper graphics.
// <StationWorld> draws everything from one DepotThings object. World: track along z (x = 0), platform deck flush with the sand (top y = 0).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../look/look';
import {drawStrata, drawSand, drawBlueprint, drawCrossSection, drawPaySlip, drawGauge, drawBills} from '../../look/draw_rail';
import {drawWood, drawSign} from '../../look/draw';
import type {V3} from '../../core/clock';
import {M, Track, Locomotive, CanyonSky, useRailMats, type RM, type LocoP} from './rail';
import {TelegraphPole} from './station';
const toon = lookToon;
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), sph = new THREE.SphereGeometry(1, 14, 10), plane = new THREE.PlaneGeometry(1, 1),
  bucketG = new THREE.CylinderGeometry(1, 0.78, 1, 12, 1, true), ico = new THREE.IcosahedronGeometry(1, 1);
const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const yawTo = (p: V3, cam: THREE.Vector3) => Math.atan2(cam.x - p[0], cam.z - p[2]);

// ---------- terrain: flat pale desert with far mesas ----------
export const Plain: React.FC<{m: RM; z0?: number; z1?: number}> = ({m, z0 = -420, z1 = 80}) => {
  const T = useMemo(() => { const sand = drawSand(3); sand.repeat.set(150, 62); const st = drawStrata(9); st.repeat.set(3, 1.2);
    return {sand: toon({map: sand}), mesa: toon({map: st}), dune: toon({color: '#efc88a'}), weed: new THREE.MeshToonMaterial({color: '#a8803c', wireframe: true})}; }, []);
  const mesas = useMemo(() => { const r = rng(5); return Array.from({length: 9}, (_, i) => ({p: [(i - 4) * 110 + (r() - 0.5) * 50, 0, z0 + 130 - r() * 70] as V3, s: [60 + r() * 70, 12 + r() * 20, 30 + r() * 30] as V3})); }, [z0]);
  const dunes = useMemo(() => { const r = rng(8); return Array.from({length: 26}, () => ({p: [(r() - 0.5) * 300, 0, z0 + 60 + r() * 380] as V3, s: [14 + r() * 30, 1.2 + r() * 2.4, 10 + r() * 24] as V3})); }, [z0]);
  const sag = useMemo(() => { const r = rng(31); return Array.from({length: 16}, () => { const sd = r() < 0.5 ? -1 : 1; return {p: [sd * (4 + r() * 22), 0, z0 + 120 + r() * 340] as V3, h: 1.2 + r() * 1.8, arms: Math.floor(r() * 3)}; }); }, [z0]);
  return (<group>
    <mesh geometry={plane} material={T.sand} position={[0, -0.02, (z0 + z1) / 2]} rotation={[-Math.PI / 2, 0, 0]} scale={[1200, z1 - z0, 1]} receiveShadow />
    {mesas.map((q, i) => <M key={i} g={box} m={T.mesa} p={[q.p[0], q.s[1] / 2, q.p[2]]} s={q.s} />)}
    {dunes.map((q, i) => <M key={i} g={sph} m={T.dune} p={[q.p[0], -0.2, q.p[2]]} s={q.s} />)}
    {sag.map((c, i) => <group key={i} position={c.p}><M g={cyl} m={m.cactus} p={[0, c.h / 2, 0]} s={[0.16, c.h, 0.16]} />
      {Array.from({length: c.arms}).map((_, k) => <group key={k}><M g={cyl} m={m.cactus} p={[(k % 2 ? -1 : 1) * 0.3, c.h * 0.5, 0]} r={[0, 0, Math.PI / 2]} s={[0.1, 0.46, 0.1]} /><M g={cyl} m={m.cactus} p={[(k % 2 ? -1 : 1) * 0.5, c.h * 0.5 + 0.24, 0]} s={[0.1, 0.5, 0.1]} /></group>)}</group>)}
  </group>);
};

// ---------- the depot: deck, shack, gable roof, door, window, lantern, bench, sign ----------
export type SignState = 'none' | 'blank' | 'name' | 'price';
export const Depot: React.FC<{at: V3; sign?: SignState; m: RM}> = ({at, sign = 'name', m}) => {
  const T = useMemo(() => {
    const deck = drawWood('#a8703e', {planks: 6, seed: 8}); deck.repeat.set(2, 2); const wall = drawWood('#8a5a38', {planks: 8, seed: 12}); wall.repeat.set(1, 1);
    return {deck: toon({map: deck}), wall: toon({map: wall}), roof: toon({color: '#6a3a2a'}), door: toon({color: '#3a2a22'}), glass: toon({color: '#2a3a5a'}), frame: toon({color: '#efe0c0'}),
      lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(2.4, 1.8, 0.9)}), board: toon({color: '#9a6a3c'}),
      name: new THREE.MeshBasicMaterial({map: drawSign(['ANTAH BERANTAH'], {w: 2048, h: 420, bg: '#f1e6c4', fg: '#7a2a1e', border: '#7a2a1e'}), toneMapped: false}),
      price: new THREE.MeshBasicMaterial({map: drawSign(['ANTAH BERANTAH', 'AIR 25¢'], {w: 2048, h: 760, bg: '#f1e6c4', fg: '#7a2a1e', border: '#7a2a1e'}), toneMapped: false})};
  }, []);
  return (<group position={at}>
    <mesh geometry={box} material={T.deck} position={[1.6, -0.25, 0]} scale={[3.2, 0.5, 7.2]} castShadow receiveShadow />
    <M g={box} m={T.wall} p={[2.5, 1.2, 0]} s={[2.4, 2.4, 3.4]} />
    <M g={box} m={T.door} p={[1.29, 0.85, 0.2]} s={[0.06, 1.7, 0.95]} /><M g={box} m={T.frame} p={[1.285, 0.85, 0.2]} s={[0.05, 1.82, 1.1]} cast={false} />
    <M g={box} m={T.glass} p={[1.29, 1.3, -1.1]} s={[0.06, 0.7, 0.7]} /><M g={box} m={T.frame} p={[1.285, 1.3, -1.1]} s={[0.05, 0.84, 0.84]} cast={false} />
    {[-1, 1].map((sg) => <M key={sg} g={box} m={T.roof} p={[2.5 - sg * 0.95 - 0.1, 3.0, 0]} r={[0, 0, sg * 0.5]} s={[2.0, 0.14, 3.9]} />)}
    <M g={box} m={T.roof} p={[0.9, 2.98, 0]} s={[1.0, 0.1, 3.9]} />{[-1.8, 1.8].map((z) => <M key={z} g={cyl} m={T.board} p={[0.5, 1.25, z]} s={[0.07, 2.5, 0.07]} />)}
    <M g={cyl} m={T.board} p={[1.0, 2.1, 1.55]} s={[0.04, 0.3, 0.04]} /><M g={sph} m={T.lamp} p={[1.0, 1.9, 1.55]} s={0.13} cast={false} />
    <M g={box} m={T.board} p={[1.0, 0.45, -2.7]} s={[0.5, 0.08, 1.3]} /><M g={box} m={T.board} p={[1.0, 0.22, -2.7]} s={[0.4, 0.44, 0.1]} />
    {sign === 'blank' && <M g={box} m={T.board} p={[1.25, 2.15, 0]} s={[0.05, 0.4, 1.1]} />}
    {sign === 'name' && <mesh geometry={plane} material={T.name} position={[1.25, 2.2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[2.3, 0.47, 1]} />}
    {sign === 'price' && <mesh geometry={plane} material={T.price} position={[1.25, 2.2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[2.3, 0.85, 1]} />}
  </group>);
};

// ---------- water: well, bucket, shovel, bucket field ----------
export const Bucket: React.FC<{p: V3; m: RM; s?: number}> = ({p, m, s = 1}) => { const bm = useMemo(() => toon({color: '#3f86d6', side: THREE.DoubleSide}), []);
  return (<group position={p} scale={s}>
    <M g={bucketG} m={bm} p={[0, 0.17, 0]} s={[0.17, 0.34, 0.17]} /><M g={cyl} m={m.steelD} p={[0, 0.004, 0]} s={[0.13, 0.01, 0.13]} /><M g={cyl} m={m.steelHi} p={[0, 0.335, 0]} s={[0.175, 0.025, 0.175]} />
    <mesh position={[0, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.17, 0.17, 0.17]}><torusGeometry args={[1, 0.035, 6, 20, Math.PI]} /><meshToonMaterial color="#4b4658" /></mesh></group>); };
export const Shovel: React.FC<{p: V3; m: RM; r?: number}> = ({p, m, r = 0.2}) => (<group position={p} rotation={[r, 0, 0.1]}>
  <M g={cyl} m={m.wood} p={[0, 0.55, 0]} s={[0.025, 1.1, 0.025]} /><M g={box} m={m.steel} p={[0, 0.02, 0.02]} s={[0.2, 0.3, 0.025]} /></group>);
export const Well: React.FC<{p: V3; m: RM; f: number}> = ({p, m, f}) => {
  const stone = useMemo(() => toon({color: '#c8b49a'}), []); const water = useMemo(() => new THREE.MeshBasicMaterial({color: '#3aa6ff'}), []);
  return (<group position={p}>
    <M g={cyl} m={stone} p={[0, 0.3, 0]} s={[0.6, 0.6, 0.6]} /><mesh geometry={cyl} material={water} position={[0, 0.58, 0]} scale={[0.5, 0.02, 0.5]} />
    {[-1, 1].map((sg) => <M key={sg} g={box} m={m.wood} p={[sg * 0.55, 0.95, 0]} s={[0.08, 1.3, 0.08]} />)}<M g={box} m={m.wood} p={[0, 1.6, 0]} s={[1.3, 0.08, 0.08]} />
    <M g={cyl} m={m.rust} p={[0, 1.45, 0]} r={[0, 0, Math.PI / 2]} s={[0.07, 0.9, 0.07]} /><M g={cyl} m={m.iron} p={[0, 1.15 - 0.1 * Math.sin(f * 0.05), 0]} s={[0.012, 0.5, 0.012]} />
    <Bucket p={[0, 0.78 - 0.1 * Math.sin(f * 0.05), 0]} m={m} s={0.9} /></group>);
};
/** a field of identical buckets on a grid (top-down gag: "2.000 ember") */
export const BucketField: React.FC<{p: V3; n: number; cols: number; gap?: number; m: RM}> = ({p, n, cols, gap = 0.55, m}) => {
  const im = useMemo(() => { const o = new THREE.Object3D(), mesh = new THREE.InstancedMesh(bucketG, toon({color: '#3f86d6', side: THREE.DoubleSide}), n), rows = Math.ceil(n / cols);
    for (let i = 0; i < n; i++) { o.position.set(p[0] + ((i % cols) - cols / 2) * gap, 0.21, p[2] + (Math.floor(i / cols) - rows / 2) * gap); o.scale.set(0.22, 0.42, 0.22); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); }
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.instanceMatrix.needsUpdate = true; return mesh; }, [p[0], p[2], n, cols, gap, m]);
  return <primitive object={im} />;
};

// ---------- small critters and gags ----------
export const Lizard: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => { const g = useMemo(() => toon({color: '#6a9a3c'}), []);
  return (<group position={p} rotation={[0, ry, 0]}><M g={sph} m={g} p={[0, 0.04, 0]} s={[0.05, 0.035, 0.12]} /><M g={sph} m={g} p={[0, 0.04, 0.13]} s={[0.04, 0.03, 0.05]} /><M g={cyl} m={g} p={[0, 0.03, -0.24]} r={[Math.PI / 2, 0, 0]} s={[0.018, 0.26, 0.018]} />
    {[-1, 1].map((sg) => [0.05, -0.05].map((z) => <M key={`${sg}${z}`} g={cyl} m={g} p={[sg * 0.07, 0.02, z]} r={[0, 0, Math.PI / 2]} s={[0.012, 0.07, 0.012]} />))}</group>); };
export const Tumbleweed: React.FC<{p: V3; f: number; m?: RM}> = ({p, f}) => { const mt = useMemo(() => new THREE.MeshToonMaterial({color: '#a8803c', wireframe: true}), []);
  return <mesh geometry={ico} material={mt} position={[p[0], 0.4, p[2]]} rotation={[f * 0.12, 0, f * 0.07]} scale={0.4} castShadow />; };
export const HatProp: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => { const a = useMemo(() => toon({color: '#f1e2bc'}), []), b = useMemo(() => toon({color: '#2fa8a0'}), []);
  return (<group position={p} rotation={[0.5, ry, 0.2]} scale={1.7}><M g={cyl} m={a} p={[0, 0.07, 0]} s={[0.1, 0.14, 0.1]} /><M g={cyl} m={b} p={[0, 0.03, 0]} s={[0.103, 0.04, 0.103]} /><M g={cyl} m={a} p={[0, 0, 0]} s={[0.24, 0.015, 0.24]} /></group>); };
export const Cash: React.FC<{p: V3; n: number; ry?: number}> = ({p, n, ry = 0}) => { const mt = useMemo(() => new THREE.MeshBasicMaterial({map: drawBills(), toneMapped: false}), []), band = useMemo(() => toon({color: '#e8d8a0'}), []);
  return (<group position={p} rotation={[0, ry, 0]}>{Array.from({length: n}).map((_, i) => <mesh key={i} geometry={box} material={mt} position={[(i % 2) * 0.01, 0.03 + i * 0.045, (i % 3) * 0.008]} scale={[0.34, 0.04, 0.17]} castShadow />)}
    <mesh geometry={box} material={band} position={[0, 0.03 + (n - 1) * 0.0225, 0]} scale={[0.07, 0.045 * n + 0.01, 0.18]} /></group>); };

// ---------- floating cards (blueprint paper): map, tender, cross-section, pay slip, gauge, boards ----------
const Card: React.FC<{p: V3; ry?: number; w: number; h: number; map: THREE.Texture; cam?: THREE.Vector3}> = ({p, ry = 0, w, h, map, cam}) => {
  const mt = useMemo(() => new THREE.MeshBasicMaterial({map, side: THREE.DoubleSide, toneMapped: false}), [map]); const yaw = cam ? yawTo(p, cam) : ry;
  return <mesh geometry={plane} material={mt} position={p} rotation={[0, yaw, 0]} scale={[w, h, 1]} />; };
export type Board = {p: V3; ry?: number; lines: string[]; w: number; h: number; bg?: string; fg?: string};
const BoardM: React.FC<{b: Board; m: RM}> = ({b, m}) => { const mt = useMemo(() => new THREE.MeshBasicMaterial({map: drawSign(b.lines, {w: 1536, h: Math.round(1536 * b.h / b.w), bg: b.bg ?? '#f1e6c4', fg: b.fg ?? '#7a2a1e', border: b.fg ?? '#7a2a1e'}), toneMapped: false}), [b.lines.join('|'), b.w, b.h, b.bg, b.fg]);
  return (<group position={b.p} rotation={[0, b.ry ?? 0, 0]}><mesh geometry={plane} material={mt} position={[0, b.h / 2 + 0.55, 0]} scale={[b.w, b.h, 1]} />{[-1, 1].map((sg) => <M key={sg} g={cyl} m={m.wood} p={[sg * (b.w / 2 - 0.08), 0.5, -0.03]} s={[0.04, 1.0, 0.04]} />)}</group>); };

// ---------- the whole scene ----------
export type DepotThings = {
  track?: [number, number]; loco?: LocoP; depot?: {at: V3; sign?: SignState}; well?: V3; buckets?: V3[]; bucketField?: {p: V3; n: number; cols: number; gap?: number}; shovels?: V3[]; lizard?: V3;
  tumble?: V3[]; poles?: V3[]; boards?: Board[]; hat?: {p: V3; ry?: number}; cash?: {p: V3; n: number; ry?: number};
  xsec?: {p: V3; ry?: number}; route?: {p: V3; ry?: number}; tender?: {p: V3; ry?: number; level: number}; payslip?: {p: V3; ry?: number}; gauge?: {p: V3; ry?: number};
  town?: number;   // 0..1: houses + water tower grow around the depot
};
export const StationWorld: React.FC<{t: DepotThings; f: number; tod: Tod; cam: THREE.Vector3}> = ({t, f, tod, cam}) => {
  const m = useRailMats(), [tz0, tz1] = t.track ?? [-300, 40];
  const tex = useMemo(() => ({xsec: drawCrossSection(), route: drawBlueprint('route'), pay: drawPaySlip(), gauge: drawGauge()}), []);
  const tenders = useMemo(() => [0, 0.2, 0.4, 0.6, 0.8, 1].map((l) => drawBlueprint('tender', l)), []);
  const house = useMemo(() => [toon({color: '#d8a870'}), toon({color: '#c87a5a'}), toon({color: '#a8b8a0'})], []); const tw = t.town ?? 0;
  return (<group>
    <CanyonSky tod={tod} cam={cam} />
    <Plain m={m} />
    <Track m={m} z0={Math.max(tz0, -70)} z1={tz1} stones={45} />{tz0 < -70 && <Track m={m} z0={tz0} z1={-70} stones={0} plates={false} />}
    {t.loco && <Locomotive c={t.loco} f={f} m={m} />}
    {t.depot && <Depot at={t.depot.at} sign={t.depot.sign} m={m} />}
    {t.well && <Well p={t.well} m={m} f={f} />}
    {t.buckets?.map((b, i) => <Bucket key={i} p={b} m={m} />)}{t.shovels?.map((b, i) => <Shovel key={i} p={b} m={m} />)}
    {t.bucketField && <BucketField p={t.bucketField.p} n={t.bucketField.n} cols={t.bucketField.cols} gap={t.bucketField.gap} m={m} />}
    {t.lizard && <Lizard p={t.lizard} ry={0.6} />}{t.tumble?.map((b, i) => <Tumbleweed key={i} p={b} f={f + i * 17} />)}
    {t.poles?.map((p, i) => <TelegraphPole key={i} p={p} m={m} />)}{t.boards?.map((b, i) => <BoardM key={i} b={b} m={m} />)}
    {t.hat && <HatProp p={t.hat.p} ry={t.hat.ry} />}{t.cash && <Cash p={t.cash.p} n={t.cash.n} ry={t.cash.ry} />}
    {t.xsec && <Card p={t.xsec.p} ry={t.xsec.ry} w={4.2} h={4.2} map={tex.xsec} cam={cam} />}
    {t.route && <Card p={t.route.p} ry={t.route.ry} w={3.6} h={4.5} map={tex.route} cam={cam} />}
    {t.tender && <Card p={t.tender.p} ry={t.tender.ry} w={3.6} h={4.5} map={tenders[Math.round(Math.max(0, Math.min(1, t.tender.level)) * 5)]} cam={cam} />}
    {t.payslip && <Card p={t.payslip.p} ry={t.payslip.ry} w={1.5} h={1.0} map={tex.pay} cam={cam} />}
    {t.gauge && <Card p={t.gauge.p} ry={t.gauge.ry} w={0.7} h={0.7} map={tex.gauge} cam={cam} />}
    {tw > 0 && <group>{[[-6.5, -9], [-9, -3], [-5, 5], [-8.5, 8], [9, -8], [10, 3], [8, 9]].map(([x, z], i) => i / 7 < tw && <group key={i} position={[x, 0, z]}>
      <M g={box} m={house[i % 3]} p={[0, 0.9, 0]} s={[2.4, 1.8, 2.2]} /><M g={box} m={m.redD} p={[0, 2.05, 0]} r={[0, 0, 0]} s={[2.7, 0.5, 2.5]} /><M g={box} m={m.glassD} p={[0, 1.0, 1.12]} s={[0.6, 0.6, 0.04]} /></group>)}
      <group position={[-12, 0, -2]}><M g={cyl} m={m.wood} p={[0, 3.2, 0]} s={[0.12, 6.4, 0.12]} /><M g={cyl} m={m.wood} p={[0, 6.8, 0]} s={[1.5, 1.4, 1.5]} /><M g={cyl} m={m.black} p={[0, 7.7, 0]} s={[1.55, 0.2, 1.55]} /></group></group>}
  </group>);
};
