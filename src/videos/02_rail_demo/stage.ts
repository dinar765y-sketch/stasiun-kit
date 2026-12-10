// RAIL demo staging: people + a RailThings object per frame (loco, heat, gap, props). Track along z, camera on +z.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RailThings} from '../../engine/kits/rail/station';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; rail: RailThings};
const LY = 0.45;   // wheels sit on the rail head
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], R: RailThings = {track: [-120, 40]};
  switch (s.name) {
    case 'canyon':
      P.push({who: 'engineer', p: [1.6, 0, 5.0], ...seq(lf, [[0, 'idle', 'smug'], [40, 'point', 'proud']]), gaze: 'cam'}, {who: 'oldhand', p: [-2.3, 0, 3.6], act: 'idle', expr: 'neutral'});
      R.loco = {p: [0, LY, -70 + lf * 0.42], roll: lf * 0.9, smoke: 1}; R.poles = [[3.4, 0, -4], [3.4, 0, -22]]; break;
    case 'boss':
      P.push({who: 'tycoon', p: [0.9, 0, 6.0], act: 'rage', expr: 'rage', flush: Math.min(1, lf / 55), sweat: false}, {who: 'foreman', p: [-1.2, 0, 6.3], act: 'idle', expr: 'worried', sweat: true});
      R.bags = [[2.3, 0, 5.2], [2.7, 0, 6.1]]; R.parasol = [-3.2, 0, 4.0]; R.flag = [3.4, 0, 3.0]; break;
    case 'heat':
      P.push({who: 'engineer', p: [1.7, 0, 4.2], ...seq(lf, [[0, 'inspect', 'worried'], [50, 'shrug', 'shock']]), gaze: [0.72, 0.4, 3.0]});
      R.heat = {z0: -4, z1: 12, from: 0.05 + lf * 0.004, to: 0.35 + lf * 0.0075, glow: 0.8}; R.gaps = [3.0]; R.gapSize = Math.max(0.03, 0.2 - lf * 0.0018);
      R.caliper = {p: [0.72, 0.47, 3.0], gap: R.gapSize, ry: Math.PI / 2}; R.thermo = {p: [2.9, 0, 2.2], t: Math.min(1, 0.2 + lf * 0.009)}; break;
    case 'station':
      R.canyon = false; R.station = {at: [0, 0, 0]};
      P.push({who: 'foreman', p: [0.4, 0, 6.0], act: 'hold', expr: 'surprised'}, {who: 'conductor', p: [-2.2, 0, 4.6], ...seq(lf, [[0, 'idle', 'neutral'], [30, 'wave', 'happy']])}, {who: 'mogul', p: [2.4, 0, 3.4], act: 'sip', expr: 'smug'});
      R.paper = {p: [0.4, 0.66, 6.38], title: 'THE DAILY GAZETTE', headline: ['RAILS', 'ARE BENDING!']}; break;
    case 'bridge':
      R.abyss = 'none'; R.bridge = {z0: -40, z1: 12}; R.loco = {p: [0, LY, -80 + lf * 0.55], roll: lf * 1.1, smoke: 1};
      P.push({who: 'engineer', p: [1.75, 0, 6.5], ...seq(lf, [[0, 'idle', 'proud'], [30, 'cheer', 'grin']]), gaze: 'cam'}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, rail: R};
}
