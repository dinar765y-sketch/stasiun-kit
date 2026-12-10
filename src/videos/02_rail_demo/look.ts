// RAIL demo light: canyon midday, then dusk for the bridge. No shop lamps / light shafts in a canyon (LAMPS, SHAFTS, STORE_LIGHT).
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'canyon'], [12, 'dusk']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const LAMPS: [number, number, number][] = [];
export const SHAFTS: [number, number][] = [];
export const STORE_LIGHT = false;
