// "Nelayan dan Kunci": saturated colour family per shot — orange dawn boat/market -> deep-blue night pier ->
// dark green-blue warehouse with brass accent -> teal underwater -> bright dawn finale. MOOD k: 0 = warm day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden'], [9.201, 'day'], [26.982, 'workshop'], [50.768, 'golden']];
export const INTERIOR = {
  shots: ['nah', 'curian', 'buka', 'isi'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// shot starts (frames): belah 0, kunci 55, tanya 139, pasar 276, coba 352, tawa 435, penjaga 466,
// minggu 601, malam 809, nah 958, curian 1061, buang 1121, telan 1248, buka 1375, isi 1445, hormat 1523
const MOOD_RANGES: [number, number][] = [
  [0, 0.18], [55, 0.1], [139, 0.05], [276, 0], [352, 0.08], [435, 0], [466, 0.15],
  [601, 0.25], [809, 0.92], [958, 0.85], [1061, 0.7], [1121, 0.95], [1248, 0.55], [1375, 0.45],
  [1445, 0.2], [1523, 0],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[0.1, 2.8, -1.4], [-2.3, 2.8, -2.4], [2.15, 2.62, 0.7]];
export const SHAFTS: [number, number][] = [[1.15, -2.55], [-1.4, -2.7]];
