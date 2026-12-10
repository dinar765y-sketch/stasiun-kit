// ENGINE kit "rail" part 2: Union-station hall (checker floor, wooden platform, brick walls, glass barrel roof, banner) + story props
// (newspaper, thermometer, caliper, money bag, parasol, flag, telegraph pole) + <RailWorld> that draws everything from one RailThings object.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../look/look';
import {drawChecker, drawGlass, drawStripes, drawNewspaper} from '../../look/draw_rail';
import {drawWood, drawBrick, drawSign, drawClock, rep} from '../../look/draw';
import type {V3} from '../../core/clock';
import {M, Tube, Canyon, CanyonSky, Track, Locomotive, TrussBridge, useRailMats, type RM, type LocoP, type Heat} from './rail';
const toon = lookToon;
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), sph = new THREE.SphereGeometry(1, 14, 10), plane = new THREE.PlaneGeometry(1, 1), cone = new THREE.ConeGeometry(1, 1, 16, 1, true);

// ---------- station hall (axis along z, centre at `at`) ----------
export const Station: React.FC<{at: V3; len?: number; banner?: string[]; sign?: string}> = ({at, len = 44, banner = ['FIRST LINE IN', 'GETS IT ALL!'], sign = 'UNION'}) => {
  const T = useMemo(() => {
    const ck = drawChecker('#2d4fa8', '#f4efe2', 4); ck.repeat.set(11, len / 2);
    const wd = drawWood('#a8703e', {planks: 6, seed: 8}); wd.repeat.set(2, len / 4);
    const br = drawBrick('#b0452a', '#cdbb98'); br.repeat.set(len / 3, 2.4);
    const gl = drawGlass(); gl.repeat.set(10, len / 3);
    return {
      floor: toon({map: ck}), plat: toon({map: wd}), wall: toon({map: br, side: THREE.DoubleSide}), iron: toon({color: '#2b2832'}), trim: toon({color: '#f2e3c0'}), dark: toon({color: '#1a2438'}),
      glass: new THREE.MeshBasicMaterial({map: gl, transparent: true, opacity: 0.78, depthWrite: false, side: THREE.DoubleSide, fog: false, color: '#cfe4ff'}),
      banner: toon({map: drawSign(banner, {w: 1024, h: 300, bg: '#f4efe2', fg: '#c8302a', border: '#c8302a'}), emissive: '#2a1a10'}),
      sign: toon({map: drawSign([sign], {w: 1024, h: 200, bg: '#1d3a2a', fg: '#e8d8a0', border: '#e8d8a0'}), emissive: '#10200f'}),
      clock: new THREE.MeshBasicMaterial({map: drawClock()}), red: toon({color: '#b02a22'}),
    };
  }, [len, banner.join('|'), sign]);
  const arches = Array.from({length: Math.floor(len / 6) + 1}, (_, i) => -len / 2 + i * 6);
  const W = 11, WH = 6, RH = 8;
  const archPts = useMemo(() => Array.from({length: 25}, (_, i) => { const a = (i / 24) * Math.PI; return [Math.cos(a) * W, WH + Math.sin(a) * RH] as [number, number]; }), []);
  return (<group position={at}>
    <mesh geometry={plane} material={T.floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={[W * 2, len, 1]} receiveShadow />
    <M g={box} m={T.plat} p={[4.8, 0.2, 0]} s={[5.6, 0.4, len]} />
    {[-1, 1].map((sg) => <group key={sg}>
      <mesh geometry={box} material={T.wall} position={[sg * (W + 0.3), WH / 2, 0]} scale={[0.6, WH, len]} castShadow receiveShadow />
      {Array.from({length: Math.floor(len / 5)}).map((_, i) => <M key={i} g={box} m={T.dark} p={[sg * (W - 0.02), 3.2, -len / 2 + 2.5 + i * 5]} s={[0.1, 3.2, 1.6]} cast={false} />)}
      {[-len / 2, len / 2].map((z, i) => <M key={i} g={box} m={T.iron} p={[sg * 8, 3, z]} s={[0.4, 6, 0.4]} />)}
    </group>)}
    {arches.map((z, i) => <group key={i}>{archPts.slice(0, -1).map((a, k) => <Tube key={k} a={[a[0], a[1], z]} b={[archPts[k + 1][0], archPts[k + 1][1], z]} r={0.13} m={T.iron} />)}</group>)}
    <mesh material={T.glass} position={[0, WH, 0]} scale={[W, RH, 1]} rotation={[Math.PI / 2, 0, 0]} renderOrder={3}><cylinderGeometry args={[1, 1, len, 32, 1, true, Math.PI / 2, Math.PI]} /></mesh>
    <M g={plane} m={T.banner} p={[0, 5.2, -len / 2 + 6]} s={[9, 2.6, 1]} cast={false} />
    <M g={plane} m={T.sign} p={[0, WH + RH + 0.9, -len / 2]} s={[8, 1.6, 1]} cast={false} />
    <M g={cyl} m={T.clock} p={[0, 8.5, -len / 2 + 0.6]} r={[Math.PI / 2, 0, 0]} s={[1.0, 0.1, 1.0]} cast={false} />
  </group>);
};

// ---------- props ----------
export type Paper = {p: V3; title?: string; headline?: string[]; w?: number};
export const Newspaper: React.FC<{c: Paper; cam: THREE.Vector3}> = ({c, cam}) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({map: drawNewspaper(c.title ?? 'THE DAILY GAZETTE', c.headline ?? ['BIG', 'NEWS!']), side: THREE.DoubleSide, toneMapped: false}), [c.title, (c.headline ?? []).join('|')]);
  const w = c.w ?? 0.62, yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]);
  return <mesh geometry={plane} material={mat} position={c.p} rotation={[0, yaw, 0]} scale={[w, w * 1.25, 1]} />;
};
export const Thermometer: React.FC<{p: V3; t: number; m: RM; h?: number}> = ({p, t, m, h = 1.6}) => {
  const fill = useMemo(() => new THREE.MeshBasicMaterial({color: '#e8302a'}), []); const hh = Math.max(0.05, h * 0.78 * Math.min(1, Math.max(0, t)));
  return (<group position={p}>
    <M g={cyl} m={m.cream} p={[0, h / 2, 0]} s={[0.07, h, 0.07]} /><M g={sph} m={m.cream} p={[0, 0.0, 0]} s={0.16} />
    <M g={cyl} m={fill} p={[0, 0.05 + hh / 2, 0.02]} s={[0.032, hh, 0.032]} cast={false} /><M g={sph} m={fill} p={[0, 0, 0.03]} s={0.115} cast={false} />
    {[0.2, 0.4, 0.6, 0.8, 1.0].map((k) => <M key={k} g={box} m={m.iron} p={[0.06, h * 0.78 * k, 0]} s={[0.05, 0.012, 0.02]} cast={false} />)}
  </group>);
};
export const Caliper: React.FC<{p: V3; gap: number; m: RM; ry?: number}> = ({p, gap, m, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.steelHi} p={[0, 0.02, 0]} s={[0.5, 0.025, 0.04]} /><M g={box} m={m.steelHi} p={[-0.25, 0.1, 0]} s={[0.03, 0.2, 0.04]} /><M g={box} m={m.steelHi} p={[-0.25 + 0.04 + gap, 0.1, 0]} s={[0.03, 0.2, 0.04]} />
    <M g={box} m={m.brass} p={[-0.25 + 0.04 + gap, 0.02, 0]} s={[0.07, 0.04, 0.06]} />
  </group>);
export const MoneyBag: React.FC<{p: V3; m: RM; cam: THREE.Vector3}> = ({p, m, cam}) => {
  const tag = useMemo(() => toon({map: drawSign(['$'], {w: 256, h: 256, bg: '#e8d8a0', fg: '#1d3a2a', border: '#1d3a2a'})}), []); const yaw = Math.atan2(cam.x - p[0], cam.z - p[2]);
  return (<group position={p}><M g={sph} m={m.wood} p={[0, 0.22, 0]} s={[0.26, 0.28, 0.26]} /><M g={cyl} m={m.wood} p={[0, 0.47, 0]} s={[0.1, 0.1, 0.1]} /><M g={cyl} m={m.red} p={[0, 0.53, 0]} s={[0.13, 0.03, 0.13]} />
    <group rotation={[0, yaw, 0]}><M g={plane} m={tag} p={[0, 0.24, 0.27]} s={[0.22, 0.22, 1]} cast={false} /></group></group>);
};
export const Parasol: React.FC<{p: V3; m: RM}> = ({p, m}) => {
  const st = useMemo(() => toon({map: drawStripes('#f2992a', '#2a2030', 8), side: THREE.DoubleSide}), []);
  return (<group position={p}><M g={cyl} m={m.iron} p={[0, 1.0, 0]} s={[0.025, 2.0, 0.025]} /><M g={cone} m={st} p={[0, 2.05, 0]} s={[1.5, 0.5, 1.5]} /><M g={sph} m={m.brass} p={[0, 2.32, 0]} s={0.05} /></group>);
};
export const Flag: React.FC<{p: V3; f: number; m: RM; col?: string}> = ({p, f, m, col = '#2a56d8'}) => {
  const mt = useMemo(() => toon({color: col, side: THREE.DoubleSide}), [col]); const w = Math.sin(f * 0.3) * 0.18;
  return (<group position={p}><M g={cyl} m={m.iron} p={[0, 0.7, 0]} s={[0.02, 1.4, 0.02]} /><M g={box} m={mt} p={[0.22, 1.25, 0]} r={[0, w, 0]} s={[0.44, 0.3, 0.01]} /></group>);
};
export const TelegraphPole: React.FC<{p: V3; m: RM}> = ({p, m}) => (
  <group position={p}><M g={cyl} m={m.wood} p={[0, 2.6, 0]} s={[0.1, 5.2, 0.1]} />{[4.9, 4.4].map((y) => <M key={y} g={box} m={m.wood} p={[0, y, 0]} s={[1.5, 0.08, 0.08]} />)}
    {[-0.6, -0.2, 0.2, 0.6].map((x) => <M key={x} g={cyl} m={m.steelHi} p={[x, 5.0, 0]} s={[0.025, 0.1, 0.025]} />)}</group>);

// ---------- everything in one object ----------
export type RailThings = {
  loco?: LocoP; heat?: Heat; gaps?: number[]; gapSize?: number; track?: [number, number];
  thermo?: {p: V3; t: number}; caliper?: {p: V3; gap: number; ry?: number}; paper?: Paper; bags?: V3[]; parasol?: V3; flag?: V3; poles?: V3[];
  station?: {at: V3; banner?: string[]; sign?: string}; bridge?: {z0: number; z1: number}; abyss?: 'left' | 'right' | 'none'; canyon?: boolean;
};
export const RailWorld: React.FC<{t: RailThings; f: number; tod: Tod; cam: THREE.Vector3}> = ({t, f, tod, cam}) => {
  const m = useRailMats(), [tz0, tz1] = t.track ?? [-120, 40], ab = t.abyss ?? 'none', bz = t.bridge;
  return (<group>
    <CanyonSky tod={tod} cam={cam} />
    {t.canyon !== false && <Canyon m={m} abyss={ab} hole={bz ? [bz.z0, bz.z1] : undefined} />}
    {/* near track with 3D stones, far track flat */}
    <Track m={m} z0={Math.max(tz0, -70)} z1={tz1} gaps={t.gaps} gapSize={t.gapSize} heat={t.heat} stones={bz ? 0 : 55} />
    {tz0 < -70 && <Track m={m} z0={tz0} z1={-70} stones={0} plates={false} />}
    {bz && <TrussBridge m={m} z0={bz.z0} z1={bz.z1} y={0.1} />}
    {t.loco && <Locomotive c={t.loco} f={f} m={m} />}
    {t.station && <Station at={t.station.at} banner={t.station.banner} sign={t.station.sign} />}
    {t.thermo && <Thermometer p={t.thermo.p} t={t.thermo.t} m={m} />}
    {t.caliper && <Caliper p={t.caliper.p} gap={t.caliper.gap} m={m} ry={t.caliper.ry} />}
    {t.paper && <Newspaper c={t.paper} cam={cam} />}
    {t.bags?.map((b, i) => <MoneyBag key={i} p={b} m={m} cam={cam} />)}
    {t.parasol && <Parasol p={t.parasol} m={m} />}
    {t.flag && <Flag p={t.flag} f={f} m={m} />}
    {t.poles?.map((p, i) => <TelegraphPole key={i} p={p} m={m} />)}
  </group>);
};
