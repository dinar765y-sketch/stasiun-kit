// "Stasiun" (FIKSI): deep-blue night station, warm platform lamps + headlamp accent,
// one saturated family per shot (navy/teal night -> orange sparks -> dawn gold at the end).
// MOOD k: 0 = warm day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor'], [51.639, 'golden']];
export const INTERIOR = {
  shots: ['henti', 'papan', 'tidur', 'lari', 'masinis', 'penumpang', 'gelap', 'peti', 'hapus', 'buka'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.9, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// shot starts (frames): henti 0, papan 74, kabut 134, tidur 252, jalur 404, lari 547, rel 616,
// rem 683, masinis 767, penumpang 858, gelap 1006, peti 1090, hapus 1171, wesel 1362, buka 1432, akhir 1549
const MOOD_RANGES: [number, number][] = [
  [0, 0.78], [74, 0.72], [134, 0.92], [252, 0.85], [404, 0.88], [547, 0.8], [616, 0.75],
  [683, 0.68], [767, 0.7], [858, 0.8], [1006, 0.72], [1090, 0.66], [1171, 0.8], [1362, 0.55],
  [1432, 0.5], [1549, 0.18],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.75, -0.9], [1.9, 2.75, -0.9], [0, 2.95, -2.2]];
export const SHAFTS: [number, number][] = [[1.2, -2.4], [-1.6, -2.5]];
