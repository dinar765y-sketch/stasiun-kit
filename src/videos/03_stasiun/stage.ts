// VIDEO 03 staging: people + one DepotThings object per frame. Track along z (x = 0); the depot stands at x 2..5 with its door facing the track.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {DepotThings} from '../../engine/kits/rail/depot';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; world: DepotThings};
const DEPOT: V3 = [2.0, 0, -3], LY = 0.45, cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], Wd: DepotThings = {track: [-300, 40], poles: [[-3.6, 0, -14], [-3.6, 0, -40]]};
  const depot = (sign: 'none' | 'blank' | 'name' | 'price') => { Wd.depot = {at: DEPOT, sign}; };
  switch (s.name) {
    case 'wide':
      depot('none'); Wd.tumble = [[6 - lf * 0.12, 0, 3]];
      P.push({who: 'surveyor', p: [2.7, 0, -2.4], act: 'idle', expr: 'proud', gaze: [3.3, 2.3, -3]}); break;
    case 'hammer':
      depot('none'); P.push({who: 'surveyor', p: [2.7, 0, -2.4], act: 'hammer', expr: 'smug', gaze: [3.3, 1.2, -2.4]}); break;
    case 'baron':
      depot('none');
      P.push({who: 'baron', p: [-2.5, 0, 1.4], ...seq(lf, [[0, 'bounce', 'grin'], [58, 'point', 'smug']]), gaze: [3, 1, -3]},
             {who: 'mandor', p: [-1.0, 0, 2.5], act: 'bounce', expr: 'happy', gaze: [3, 1, -3]}); break;
    case 'mandor':
      depot('none'); Wd.lizard = [-2.0, 0, 2.8];
      P.push({who: 'mandor', p: [-2.5, 0, 1.4], ...seq(lf, [[0, 'talk', 'smirk'], [60, 'point', 'smirk']]), gaze: [-2.0, 0, 2.8]},
             {who: 'baron', p: [-0.9, 0, 0.6], act: 'bounce', expr: 'grin', gaze: 'cam'}); break;
    case 'nail':
      depot(lf < 55 ? 'none' : 'blank');
      P.push({who: 'surveyor', p: [2.6, 0, -2.6], ...seq(lf, [[0, 'idle', 'smug'], [34, 'hammer', 'proud']]), gaze: [3.3, 2.1, -3]}); break;
    case 's1':
      depot('blank'); Wd.loco = {p: [0, LY, -100 + lf * 1.45], roll: (lf * 1.45) / 0.55, smoke: 1, cars: 2}; Wd.tumble = [[7 - lf * 0.1, 0, 2.4]];
      P.push({who: 'surveyor', p: [2.5, 0, -1.6], ...seq(lf, [[0, 'idle', 'happy'], [10, 'wave', 'happy'], [52, 'shrug', 'sad']]), gaze: [0, 1, -3 + lf * 0.0]}); break;
    case 's2':
      depot('blank'); Wd.payslip = {p: [0.2, 1.15, 3.1]};
      P.push({who: 'baron', p: [-1.2, 0, 2.4], act: 'present', expr: 'smug', gaze: 'cam'}); break;
    case 's3':
      depot('blank'); Wd.buckets = [[2.15, 0, -0.9]]; Wd.shovels = [[2.9, 0, -0.7]]; Wd.lizard = [2.15, 0.36, -0.9];
      P.push({who: 'surveyor', p: [2.5, 0, -1.7], act: 'slump', expr: 'closed', gaze: 'cam'}); break;
    case 'boast':
      depot('blank'); Wd.loco = {p: [0, LY, -6], smoke: 1, cars: 2}; Wd.boards = [{p: [-1.9, 0, -4.6], ry: -0.6, lines: ['EKSPRES', 'TANPA HENTI'], w: 1.9, h: 0.8}];
      P.push({who: 'baron', p: [-2.3, 0, -2.6], act: 'present', expr: 'proud', gaze: [0, 1.5, -6]}, {who: 'mandor', p: [-3.5, 0, -4.2], act: 'cheer', expr: 'happy', gaze: [0, 1.5, -6]}); break;
    case 'rush': {
      depot('blank'); const zz = Math.min(-4.2, -140 + lf * 2.6), stopped = zz >= -4.2;
      Wd.loco = {p: [0, LY, zz], roll: (zz + 140) / 0.55, smoke: 1, cars: 2, steam: stopped ? cl((lf - 52) / 10) : 0};
      P.push({who: 'surveyor', p: [2.7, 0, -1.2], ...seq(lf, [[0, 'idle', 'neutral'], [50, 'idle', 'surprised']]), gaze: [0, 1.4, -4]}); break; }
    case 'hiss':
      depot('blank'); Wd.loco = {p: [0, LY, -4.2], smoke: 0.4, steam: 1, cars: 2}; Wd.gauge = {p: [1.45, 1.35, -1.3]};
      P.push({who: 'masinis', p: [1.9, 0, -0.4], act: 'shrug', expr: 'shock', gaze: 'cam'}); break;
    case 'tender':
      depot('blank'); Wd.loco = {p: [0, LY, -4.2], smoke: 0.3, steam: 0.4, cars: 2}; Wd.tender = {p: [-0.3, 2.0, 1.3], level: 1 - 0.8 * cl(lf / 110)};
      P.push({who: 'surveyor', p: [-2.0, 0, 1.8], act: 'present', expr: 'smug', gaze: [-0.3, 2.0, 1.3]}); break;
    case 'map':
      depot('blank'); Wd.loco = {p: [0, LY, -4.2], smoke: 0.3, steam: 0.3, cars: 2}; Wd.route = {p: [-0.3, 2.0, 1.3]};
      P.push({who: 'surveyor', p: [-2.0, 0, 1.8], ...seq(lf, [[0, 'point', 'smug'], [45, 'present', 'proud']]), gaze: [-0.3, 2.0, 1.3]}); break;
    case 'runner':
      depot('blank'); Wd.boards = [{p: [-3.4, 0, -3.0], ry: 0.45, lines: ['POS MINUM:', '0'], w: 1.9, h: 0.9}];
      P.push({who: 'pelari', p: [-0.3, 0, -9 + lf * 0.08], act: 'tiredWalk', expr: 'tired', sweat: true, gaze: 'cam'}); break;
    case 'xsec':
      depot('blank'); Wd.xsec = {p: [1.0, 2.4, 2.6]}; Wd.loco = {p: [0, LY, -4.2], smoke: 0.3, steam: 0.2, cars: 2}; break;
    case 'hat':
      depot('blank'); Wd.loco = {p: [0, LY, -4.2], smoke: 0.3, steam: 0.15, cars: 2}; Wd.hat = {p: [-0.5, 0.58, 0.95], ry: 0.4};
      P.push({who: 'baron', p: [-0.9, 0, 0.7], act: 'slump', expr: 'worried', noHat: true, gaze: 'cam'}, {who: 'surveyor', p: [0.9, 0, 0.6], act: 'idle', expr: 'smug', gaze: [-0.9, 0.8, 0.7]}); break;
    case 'bucket':
      depot('blank'); Wd.buckets = [[0.2, 0.52, 0.95]]; Wd.boards = [{p: [1.9, 0, 0.1], ry: -0.35, lines: ['AIR', '25¢'], w: 1.3, h: 0.7}];
      P.push({who: 'surveyor', p: [0.55, 0, 0.6], act: 'present', expr: 'smug', gaze: [-0.9, 0.8, 0.7]}, {who: 'baron', p: [-0.55, 0, 0.7], act: 'idle', expr: 'surprised', noHat: true, gaze: [0.5, 0.5, 0.9]}); break;
    case 'field':
      depot('blank'); Wd.bucketField = {p: [-15, 0, -2], n: 2000, cols: 40, gap: 0.52}; break;
    case 'cash':
      depot('blank'); Wd.cash = {p: [0.1, 0, 0.9], n: 10};
      P.push({who: 'baron', p: [-0.7, 0, 0.7], ...seq(lf, [[0, 'shrug', 'sad'], [40, 'slump', 'sad']]), gaze: [0.1, 0.3, 0.9]}, {who: 'surveyor', p: [1.1, 0, 0.7], act: 'idle', expr: 'proud', gaze: 'cam'}); break;
    case 'town':
      depot('price'); Wd.town = 1; Wd.loco = {p: [0, LY, -8], smoke: 0.6, cars: 2};
      P.push({who: 'surveyor', p: [2.5, 0, -1.2], act: 'idle', expr: 'proud', gaze: 'cam'}, {who: 'baron', p: [2.9, 0, 0.0], act: 'idle', expr: 'neutral', gaze: 'cam'}); break;
    case 'sign':
      depot('price'); Wd.town = 1;
      P.push({who: 'surveyor', p: [2.6, 0, -1.9], act: 'idle', expr: 'proud', gaze: [3.3, 2.4, -3]}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, world: Wd};
}
