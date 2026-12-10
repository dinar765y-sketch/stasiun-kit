// RAIL demo camera: wide lens (fov 62-78), low and close to the rails; one take per beat, engine solves framing.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {rail3: [[0.9, 0.4, 3.0], 0.9]};
export const TAKES: Take[] = [
  {name: 'canyon', why: 'low wide: engineer beside the rails, loco far down the line', keys: [K(R.canyon, 'engineer', 'MS', 22, 3, 68, {push: 1.1})]},
  {name: 'boss', why: 'cut in: boss goes purple', keys: [K(R.boss, ['tycoon', 'foreman'], 'MCU', -14, 2, 62, {push: 1.07})]},
  {name: 'heat', why: 'rail-level macro of the glowing gap, then the engineer', keys: [
    K(R.heat, 'prop:rail3', 'MS', 62, 16, 70, {push: 1.08, occOK: true}),
    K(R.heat + 2.0, 'engineer', 'MCU', 20, 3, 60, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'station', why: 'cut: station hall, newspaper', keys: [K(R.station, ['foreman', 'conductor'], 'MS', -10, 4, 58, {push: 1.06})]},
  {name: 'bridge', why: 'finale on the bridge, dusk', keys: [K(R.bridge, 'engineer', 'MS', 28, 2, 70, {push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
