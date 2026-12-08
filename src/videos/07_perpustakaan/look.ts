// "Perpustakaan": saturated colour family per shot — warm wood + deep teal-green library by day,
// blue night with one green reading lamp (jumat/malam/tulis), golden morning return (senin).
// MOOD k: 0 = warm day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor'], [17.346, 'workshop'], [20.62, 'golden'], [22.742, 'indoor'], [43.576, 'workshop'], [50.063, 'indoor']];
export const INTERIOR = {
  shots: ['pinjam', 'tanya', 'katalog', 'stempel', 'halaman', 'jumat', 'senin', 'bab', 'bisik', 'antre', 'laci', 'rakatas', 'nah', 'malam', 'tulis', 'tanyaakhir', 'kartukosong', 'penutup'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.8] as [number, number, number],
  lamp: [0, 3.1, -0.6] as [number, number, number], lampPt: [0, 2.6, 0.6] as [number, number, number],
  cool: [2.6, 2.6, 1.6] as [number, number, number], warm: [0, 2.9, 0] as [number, number, number],
};
// shot starts (frames): pinjam 0, tanya 128, katalog 228, stempel 328, halaman 386, jumat 520,
// senin 619, bab 682, bisik 813, antre 886, laci 1017, rakatas 1067, nah 1154, malam 1307,
// tulis 1359, tanyaakhir 1502, kartukosong 1683, penutup 1748
const MOOD_RANGES: [number, number][] = [
  [0, 0.14], [128, 0.2], [228, 0.16], [328, 0.14], [386, 0.22], [520, 0.78],
  [619, 0.08], [682, 0.16], [813, 0.3], [886, 0.18], [1017, 0.34], [1067, 0.3],
  [1154, 0.24], [1307, 0.92], [1359, 0.88], [1502, 0.2], [1683, 0.18], [1748, 0.1],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[-1.9, 3.4, -0.9], [1.9, 3.4, -0.9]];
export const SHAFTS: [number, number][] = [[-1.9, -2.6], [1.9, -2.6]];
