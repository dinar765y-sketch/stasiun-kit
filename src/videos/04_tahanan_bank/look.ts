// "Narapidana Terowongan Bank": saturated colour family per shot (Rick's Clips V04 reference):
// daylight cell with window shaft -> earth cutaway -> golden vault -> deep-blue night cell ->
// control room -> blue scanner hall -> bright street. MOOD k: 0 = warm day, 1 = blue night.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [10.962, 'golden'], [13.691, 'workshop'], [55.011, 'day']];
export const INTERIOR = {
  shots: ['gali', 'lubang', 'brankas', 'kasur', 'teman', 'geledah', 'balik', 'sia', 'tahu', 'rekaman', 'apel', 'kotak', 'pindai', 'bagi'],
  centre: [0, -1] as [number, number], pool: [0, 0, -0.5] as [number, number, number],
  lamp: [0, 2.85, -0.6] as [number, number, number], lampPt: [0, 2.5, 0.6] as [number, number, number],
  cool: [2.6, 2.4, 1.6] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
// shot starts (frames): gali 0, lubang 137, terowongan 227, brankas 329, kasur 411, teman 520,
// geledah 713, balik 758, sia 878, tahu 1026, rekaman 1083, apel 1227, kotak 1375, pindai 1493, bagi 1559, bebas 1650
const MOOD_RANGES: [number, number][] = [
  [0, 0.16], [137, 0.34], [227, 0.04], [329, 0.1], [411, 0.82], [520, 0.82], [713, 0.42],
  [758, 0.3], [878, 0.92], [1026, 0.62], [1083, 0.5], [1227, 0.85], [1375, 0.26], [1493, 0.26],
  [1559, 0.38], [1650, 0],
];
export const MOOD = (f: number) => { let k = 0; for (const [a, v] of MOOD_RANGES) if (f >= a) k = v; return k; };
export const LAMPS: [number, number, number][] = [[0.1, 2.8, -1.4], [-2.3, 2.8, -2.4], [2.15, 2.62, 0.7]];
export const SHAFTS: [number, number][] = [[1.15, -2.55], [-1.4, -2.7]];
