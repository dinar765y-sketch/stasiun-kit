// "Pembuat Jam dan Jam Ekstra": saturated colour family per shot — warm amber workshop,
// deep-blue night tower/square with gold accent, sepia flashback, dawn gold finale.
// MOOD k: 0 = warm day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'workshop'], [5.048, 'golden'], [21.746, 'workshop'], [33.019, 'golden'], [51.921, 'day']];
export const INTERIOR = {
  shots: ['sembunyi', 'naik', 'putar', 'catat', 'perintah', 'menolak', 'menunggu', 'nah', 'simpan', 'rahasia', 'lepas'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// shot starts (frames): sembunyi 0, dentang 151, tengahmalam 238, berhantu 306, naik 465, putar 528,
// catat 581, perintah 652, menolak 762, menunggu 850, nah 991, simpan 1072, geser 1160, rahasia 1305,
// lepas 1458, tambahan 1558, duabelas 1635 (total 1767)
const MOOD_RANGES: [number, number][] = [
  [0, 0.18], [151, 0.88], [238, 0.92], [306, 0.9], [465, 0.72], [528, 0.62], [581, 0.3],
  [652, 0.22], [762, 0.22], [850, 0.18], [991, 0.55], [1072, 0.5], [1160, 0.34], [1305, 0.6],
  [1458, 0.66], [1558, 0.12], [1635, 0],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.6, 2.7, -1.6], [1.7, 2.7, -1.4], [0, 3.1, -2.6]];
export const SHAFTS: [number, number][] = [[1.3, -2.6], [-1.5, -2.7]];
