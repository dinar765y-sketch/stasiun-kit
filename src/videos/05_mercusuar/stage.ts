// "Penjaga yang Memadamkan Lampunya" (FIKSI): who/where per frame. Back wall z=-3.5, subjects near origin.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const PENJAGA = 'penjaga_mercusuar', KAPTEN = 'kapten_kapal', NELAYAN = 'nelayan_mercusuar', PENYELUNDUP = 'penyelundup_mercusuar';
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'padam':
      P.push({who: PENJAGA, p: [-0.55, 0, -0.3], view: 'side', dir: 1, act: 'push', expr: 'worried', sweat: true});
      break;
    case 'selamat':
      P.push({who: KAPTEN, p: [0.85, 0, -0.7], act: 'wave', expr: 'happy'},
        {who: NELAYAN, p: [-1.05, 0, -0.9], act: 'cheer', expr: 'happy'});
      break;
    case 'tanya':
      P.push({who: PENJAGA, p: [0, 0, -0.4], ...seq(lf, [[0, 'think', 'worried'], [40, 'shrug', 'surprised']])});
      break;
    case 'lensa':
      P.push({who: PENJAGA, p: [-0.75, 0, -0.4], view: 'side', dir: 1, act: 'present', expr: 'proud'});
      break;
    case 'catatan':
      P.push({who: PENJAGA, p: [0.55, 0, 0.05], view: 'side', dir: -1, act: 'crouch', expr: 'neutral'});
      break;
    case 'kandas':
      P.push({who: KAPTEN, p: [-0.95, 0, 0], act: 'slump', expr: 'worried'},
        {who: NELAYAN, p: [0.95, 0, -0.2], act: 'point', expr: 'surprised'});
      break;
    case 'kutip':
      P.push({who: KAPTEN, p: [-0.85, 0, -0.3], talk: true, ...seq(lf, [[0, 'talk', 'angry'], [55, 'point', 'angry']])},
        {who: PENJAGA, p: [0.85, 0, -0.3], act: 'cross', expr: 'worried', gaze: [-0.85, 1.1, -0.3]});
      break;
    case 'ombak': {
      const [x, z] = pathAt([[0, 1.3, 0.3], [s.len, 0.35, 0.1]], lf);
      P.push({who: PENJAGA, p: [x, 0, z], act: 'tiredWalk', expr: 'tired', sweat: true});
      break; }
    case 'tangga': {
      const [x, z] = pathAt([[0, -1.15, -0.1], [s.len, 0.65, -0.1]], lf);
      P.push({who: PENJAGA, p: [x, 0, z], act: 'walk', expr: 'tired', sweat: true});
      break; }
    case 'cermin':
      P.push({who: PENJAGA, p: [-1.1, 0, 0], act: 'point', expr: 'surprised'},
        {who: PENYELUNDUP, p: [1.0, 0, -0.5], act: 'present', expr: 'smug'});
      break;
    case 'pantul':
      P.push({who: PENJAGA, p: [-1.45, 0, -0.55], act: 'point', expr: 'surprised'},
        {who: PENYELUNDUP, p: [1.35, 0, -0.55], act: 'present', expr: 'smug'});
      break;
    case 'jarah': {
      const [x, z] = pathAt([[0, 1.25, -0.3], [s.len, 0.15, -0.1]], lf);
      P.push({who: PENYELUNDUP, p: [x, 0, z], act: 'walk', expr: 'smug'},
        {who: KAPTEN, p: [-1.25, 0, -0.45], act: 'slump', expr: 'sad'});
      break; }
    case 'padam2':
      P.push({who: PENJAGA, p: [-0.55, 0, -0.3], view: 'side', dir: 1, act: 'push', expr: 'proud', sweat: true});
      break;
    case 'kompas':
      P.push({who: KAPTEN, p: [-0.5, 0, -0.3], view: 'side', dir: 1, act: 'present', expr: 'happy'},
        {who: NELAYAN, p: [1.05, 0, -0.65], act: 'point', expr: 'happy'});
      break;
    case 'selamat2':
      P.push({who: PENJAGA, p: [-1.25, 0, -0.9], act: 'wave', expr: 'happy'},
        {who: KAPTEN, p: [1.0, 0, -0.45], act: 'cheer', expr: 'happy'});
      break;
    case 'pagi':
      P.push({who: PENJAGA, p: [0.55, 0, 0.05], view: 'side', dir: -1, act: 'crouch', expr: 'happy'},
        {who: NELAYAN, p: [-1.15, 0, 0.05], act: 'wave', expr: 'happy'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 23 + f / 30 / 120, nStoryCars: K.length};
}
