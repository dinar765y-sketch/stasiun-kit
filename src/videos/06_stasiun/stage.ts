// "Stasiun — Kereta yang Tidak Pernah Ada di Jadwal" (FIKSI): who / what is where per frame.
// One shared night-station room redressed per shot (see set.tsx): facade z=-3.5, tracks z=-1.6,
// platform foreground z~-0.2..0.4, camera on +z. Train is set geometry; people stand on the platform.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const PETUGAS = 'petugas_stasiun', MASINIS = 'masinis_stasiun', PENUMPANG = 'penumpang_stasiun';

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'henti':
      // big in the foreground, red flag raised (prop in set.tsx at his right hand), loco stopped behind him
      P.push({who: PETUGAS, p: [-0.55, 0, 0.25], act: 'wave', expr: 'proud', gaze: [1.2, 1.3, -1.6]});
      break;
    case 'papan':
      P.push({who: PETUGAS, p: [-0.95, 0, -0.1], act: 'point', expr: 'worried', gaze: [0.3, 2.1, -2.8]});
      break;
    case 'kabut':
      P.push({who: PETUGAS, p: [-1.35, 0, 0.1], act: 'idle', expr: 'worried', gaze: [3.0, 1.2, -1.6], sweat: true});
      break;
    case 'tidur':
      P.push({who: PETUGAS, p: [-0.45, 0.2, -0.75], act: 'slump', expr: 'tired', sit: true});
      break;
    case 'jalur':
      P.push({who: PETUGAS, p: [-0.7, 0, 0.1], ...seq(lf, [[0, 'idle', 'tired'], [30, 'point', 'surprised']]), gaze: [2.6, 1.4, -1.6]});
      break;
    case 'lari': {
      const [px, pz] = pathAt([[0, -1.9, 0.25], [s.len, 1.5, 0.25]], lf);
      P.push({who: PETUGAS, p: [px, 0, pz], view: 'side', dir: 1, act: 'walk', expr: 'worried', pace: 1.6},
        {who: PENUMPANG, p: [1.35, 0.2, -1.0], act: 'idle', expr: 'surprised', sit: true, gaze: [px, 1.0, 0.25]});
      break; }
    case 'rel':
      // standing on the foreground track strip (set.tsx), flag up, train headlamp looming behind
      P.push({who: PETUGAS, p: [0, 0, 0.35], act: 'wave', expr: 'angry', sweat: true});
      break;
    case 'rem':
      P.push({who: PETUGAS, p: [-1.55, 0, 0.3], act: 'wave', expr: 'shock', sweat: true, gaze: [0.8, 0.7, -1.6]});
      break;
    case 'masinis': {
      const qf = Math.round((T('masinis', 'siapa') - R.masinis) * 30);
      P.push({who: MASINIS, p: [0.95, 0, -0.35], talk: lf >= qf, ...seq(lf, [[0, 'idle', 'angry'], [qf, 'talk', 'rage']]), gaze: [-0.9, 1.0, 0.2]},
        {who: PETUGAS, p: [-0.95, 0, 0.2], act: 'cross', expr: 'proud', gaze: [0.95, 1.1, -0.35]});
      break; }
    case 'penumpang':
      P.push({who: PENUMPANG, p: [-0.35, 0, 0.25], act: 'cross', expr: 'worried', sweat: true, gaze: [1.4, 1.4, -1.6]},
        {who: PETUGAS, p: [1.25, 0, 0.05], act: 'point', expr: 'surprised', gaze: [0.2, 1.5, -1.6]});
      break;
    case 'gelap':
      P.push({who: PETUGAS, p: [-0.75, 0, 0.2], act: 'present', expr: 'surprised', gaze: [0.7, 1.3, -1.6]},
        {who: MASINIS, p: [1.05, 0, -0.2], act: 'shrug', expr: 'worried'});
      break;
    case 'peti':
      P.push({who: PETUGAS, p: [-0.95, 0, 0.15], view: 'side', dir: 1, act: 'crouch', expr: 'worried', gaze: [0.2, 0.6, -0.2]});
      break;
    case 'hapus':
      P.push({who: PETUGAS, p: [-1.2, 0, 0.1], act: 'point', expr: 'angry', gaze: [0.3, 2.1, -2.8]},
        {who: MASINIS, p: [1.6, 0, -0.25], act: 'slump', expr: 'tired'});
      break;
    case 'wesel':
      P.push({who: PETUGAS, p: [0.55, 0, 0.3], view: 'side', dir: -1, act: 'crouch', expr: 'proud', gaze: [-0.2, 0.5, 0.1]},
        {who: 'cop', p: [-1.15, 0, 0.15], act: 'idle', expr: 'neutral', gaze: [0.3, 0.8, 0.2]});
      break;
    case 'buka':
      P.push({who: PETUGAS, p: [-0.9, 0, 0.15], act: 'present', expr: 'happy', gaze: [0, 0.7, -0.2]},
        {who: 'cop', p: [0.95, 0, 0.1], act: 'point', expr: 'surprised', gaze: [0, 0.7, -0.2]},
        {who: PENUMPANG, p: [0.05, 0, -0.95], act: 'idle', expr: 'surprised', gaze: [0, 0.7, -0.2]});
      break;
    case 'akhir':
      P.push({who: PETUGAS, p: [-0.5, 0, 0.2], act: 'proud', expr: 'happy'},
        {who: PENUMPANG, p: [0.75, 0, 0.05], act: 'wave', expr: 'happy'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 23.9 + f / 30 / 3600, nStoryCars: K.length};
}
