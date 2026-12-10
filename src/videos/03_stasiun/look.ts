// VIDEO 03 light: pale open desert at midday ('flat'), amber late afternoon for the third summer and the ending. No shop lamps / shafts.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'flat'], [R.s3, 'amber'], [R.boast, 'flat'], [R.cash, 'amber']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const LAMPS: [number, number, number][] = [];
export const SHAFTS: [number, number][] = [];
export const STORE_LIGHT = false;
