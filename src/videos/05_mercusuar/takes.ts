// Camera: 16 shots, every join a ~6-frame cross-dissolve, camera always moving (push/arc).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
export const PROPS: Props = {
  lens: [[0.75, 1.55, -1.25], 0.95],
  logbook: [[-0.15, 1.0, -0.85], 0.85],
  ship: [[0.1, 1.25, -2.1], [1.9, 1.25, 0.6]],
  tower: [[-0.7, 2.0, -2.3], [1.35, 2.3, 0.7]],
  cutaway: [[0, 1.75, -0.9], [2.0, 2.05, 0.6]],
  mirror: [[0.55, 1.55, -1.6], 1.05],
  compass: [[0.45, 1.05, -0.7], 0.75],
  stairs: [[0, 1.65, -1.1], [1.55, 1.85, 0.6]],
};
export const TAKES: Take[] = [
  {name: 'padam', why: 'hook: keeper pulls the lever, giant lens dims', keys: [K(R.padam, ['penjaga_mercusuar', 'prop:lens'], 'FS', -18, 7, 44, {push: 1.05})]},
  {name: 'selamat', why: 'wide: dark tower, ship safe past the rocks', keys: [K(R.selamat, 'prop:ship', 'WS', -8, 5, 44, {push: 1.05})]},
  {name: 'tanya', why: 'keeper puzzled at the tower window', keys: [K(R.tanya, 'penjaga_mercusuar', 'MCU', 12, 5, 40, {push: 1.06})]},
  {name: 'lensa', why: 'rotating lens + beam, keeper presenting his duty', keys: [K(R.lensa, ['penjaga_mercusuar', 'prop:lens'], 'MS', -14, 6, 42, {push: 1.06})]},
  {name: 'catatan', why: 'logbook desk insert', keys: [K(R.catatan, ['penjaga_mercusuar', 'prop:logbook'], 'MS', 14, 9, 42, {push: 1.06})]},
  {name: 'kandas', why: 'wrecked ship on rocks, captain + fisherman react', keys: [K(R.kandas, ['kapten_kapal', 'nelayan_mercusuar'], 'FS', -10, 6, 44, {push: 1.05})]},
  {name: 'kutip', why: 'captain quote on the dock, torn hull behind', keys: [
    K(R.kutip, 'kapten_kapal', 'MCU', -12, 4, 38, {push: 1.05}),
    K(mid(R.kutip, R.ombak, 0.55), ['kapten_kapal', 'penjaga_mercusuar'], 'FS', 10, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'ombak', why: 'giant tower + crashing wave dwarfs the keeper', keys: [K(R.ombak, 'prop:tower', 'WS', 10, 4, 44, {push: 1.06})]},
  {name: 'tangga', why: 'spiral stair cutaway, keeper climbing', keys: [K(R.tangga, 'prop:stairs', 'FS', -12, 6, 44, {push: 1.05})]},
  {name: 'cermin', why: 'reveal: smuggler + giant mirror on the cliff', keys: [K(R.cermin, ['penjaga_mercusuar', 'penyelundup_mercusuar'], 'FS', 0, 6, 44, {push: 1.06})]},
  {name: 'pantul', why: 'diagram cutaway: beam -> mirror -> rocks', keys: [K(R.pantul, ['penjaga_mercusuar', 'penyelundup_mercusuar'], 'FS', 0, 5, 44, {push: 1.05, sy: 0.12})]},
  {name: 'jarah', why: 'smuggler hauls cargo off the wreck at dawn', keys: [K(R.jarah, ['penyelundup_mercusuar', 'kapten_kapal'], 'FS', -12, 6, 44, {push: 1.05})]},
  {name: 'padam2', why: 'lever again: lens dies, cliff reflection dies with it', keys: [K(R.padam2, ['penjaga_mercusuar', 'prop:lens'], 'FS', 16, 7, 44, {push: 1.05})]},
  {name: 'kompas', why: 'captain + big compass under the stars', keys: [K(R.kompas, ['kapten_kapal', 'prop:compass'], 'MS', -14, 7, 42, {push: 1.06})]},
  {name: 'selamat2', why: 'wide: ship past the rocks, keeper waves from dark tower', keys: [K(R.selamat2, 'prop:ship', 'WS', 8, 5, 44, {push: 1.05})]},
  {name: 'pagi', why: 'dawn logbook: the darkest night, no ship lost', keys: [K(R.pagi, ['penjaga_mercusuar', 'nelayan_mercusuar'], 'MS', -10, 6, 42, {push: 1.06})]},
];
export const DISSOLVES = [R.selamat, R.tanya, R.lensa, R.catatan, R.kandas, R.kutip, R.ombak, R.tangga, R.cermin, R.pantul, R.jarah, R.padam2, R.kompas, R.selamat2, R.pagi];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
