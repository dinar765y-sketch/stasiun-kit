// "Pencuri yang Mengembalikan": saturated colour family per shot — deep-blue city night + gold accents
// vs grandma's warm orange kitchen; dawn gold for pagi/penutup. MOOD k: 0 = warm, 1 = blue night.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'workshop'], [12.424, 'golden'], [15.085, 'workshop'], [29.31, 'indoor'], [33.864, 'workshop'], [45.631, 'indoor'], [50.074, 'golden']];
export const INTERIOR = {
  shots: ['jendela', 'gang', 'jebakan', 'kalung', 'catatan', 'kota', 'pergok', 'teh', 'utang', 'janji', 'catat', 'kembali', 'terakhir'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// shot starts (frames): jendela 0, atap 83, gang 161, jebakan 269, pagi 373, kalung 453, catatan 556,
// kota 621, pergok 755, teh 879, utang 1016, janji 1128, catat 1191, kembali 1271, terakhir 1369, penutup 1502
const MOOD_RANGES: [number, number][] = [
  [0, 0.88], [83, 0.92], [161, 0.9], [269, 0.85], [373, 0.25], [453, 0.55], [556, 0.5],
  [621, 0.9], [755, 0.45], [879, 0.08], [1016, 0.8], [1128, 0.85], [1191, 0.6],
  [1271, 0.7], [1369, 0.08], [1502, 0.05],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 2.6, -0.9], [1.9, 2.6, -0.9], [0, 2.8, -1.2]];
export const SHAFTS: [number, number][] = [[0.85, -1.6], [-1.6, -1.8]];
