// "Penjaga yang Memadamkan Lampunya": deep-blue storm night + warm lamp accent,
// dawn gold for the last shot. MOOD k: 0 = warm day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'workshop'], [R.selamat, 'workshop'], [R.pagi, 'golden']];
export const INTERIOR = {
  shots: ['padam', 'tanya', 'lensa', 'catatan', 'tangga', 'padam2', 'pagi'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0.9, 2.2, -1.2] as [number, number, number], lampPt: [0.4, 1.8, 0.4] as [number, number, number],
  cool: [-2.6, 2.4, 1.6] as [number, number, number], warm: [0.6, 2.2, -0.4] as [number, number, number],
};
const MOOD_RANGES: [number, number][] = [
  [0, 0.78], [102, 0.92], [160, 0.85], [289, 0.7], [394, 0.62], [496, 0.88], [675, 0.72],
  [823, 0.95], [917, 0.8], [1019, 0.9], [1107, 0.55], [1225, 0.45], [1380, 0.9], [1533, 0.85],
  [1622, 0.8], [1699, 0.08],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[0.9, 2.2, -1.2], [-2.0, 2.4, -2.2], [2.0, 2.2, -1.6]];
export const SHAFTS: [number, number][] = [[0.9, -2.4], [-1.6, -2.6]];
