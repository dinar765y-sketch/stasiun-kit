// Camera for "Narapidana Terowongan Bank": 16 shots, every join a ~6-frame cross-dissolve (DISSOLVES),
// camera always moving (push on every key, arc/dolly on the long shots). Rick's Clips V04 profile:
// camera almost never still, forward/expanding motion, 10-22 shots, dissolves as the default join.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  hole: [[0.15, 0.05, -0.3], 0.35],      // the floor hole in the cell
  lunchbox: [[0, 1.3, -0.7], 1.35],      // the staff lunchbox on the scanner belt (belt middle)
  cutaway: [[0, 1.7, -0.6], [1.9, 2.2, 0.6]],  // the whole earth cross-section: street above, strata + tunnel below
};
export const TAKES: Take[] = [
  {name: 'gali', why: 'prisoner digging at the glowing floor hole, wider like reference s01', keys: [K(R.gali, 'tahanan', 'FS', -18, 11, 42, {push: 1.04, sx: -0.06})]},
  {name: 'lubang', why: 'close on the hole he is digging', keys: [K(R.lubang, 'prop:hole', 'CU', -25, 8, 34, {push: 1.08, ecu: true})]},
  {name: 'terowongan', why: 'earth cross-section cutaway (reference s02/s05): street above, strata + tunnel below', keys: [K(R.terowongan, 'prop:cutaway', 'FS', 0, 2, 44, {push: 1.05})]},
  {name: 'brankas', why: 'the giant gold vault door dwarfs him (reference s03/s04)', keys: [K(R.brankas, 'tahanan', 'WS', 10, 6, 42, {push: 1.06})]},
  {name: 'kasur', why: 'hiding the money under the mattress, cellmate above', keys: [K(R.kasur, ['tahanan', 'teman'], 'MS', -8, 7, 44, {push: 1.05})]},
  {name: 'teman', why: 'the cellmate on the top bunk delivers the quote, then the two-shot', keys: [
    K(R.teman, 'teman', 'MCU', -10, 4, 38, {push: 1.05}),
    K(mid(R.teman, R.geledah, 0.55), ['teman', 'tahanan'], 'MS', 10, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'geledah', why: 'the guard walks in to search the cell', keys: [K(R.geledah, ['cop', 'tahanan'], 'MS', -15, 5, 42, {push: 1.05})]},
  {name: 'balik', why: 'the guard flips the mattress — nothing there; the prisoner watches', keys: [K(R.balik, ['cop', 'tahanan'], 'MS', 10, 6, 42, {push: 1.06})]},
  {name: 'sia', why: 'night: digging again, the money useless in prison', keys: [K(R.sia, 'tahanan', 'MS', -20, 5, 42, {push: 1.05})]},
  {name: 'tahu', why: 'the guard points at the digger — he knew all along', keys: [K(R.tahu, ['cop', 'tahanan'], 'MS', 0, 5, 44, {push: 1.05})]},
  {name: 'rekaman', why: 'smug guard presents: they watched him dig', keys: [K(R.rekaman, 'cop', 'MS', -10, 5, 40, {push: 1.06})]},
  {name: 'apel', why: 'roll call: the guard counts one bunk and walks on', keys: [K(R.apel, ['cop', 'tahanan'], 'FS', 0, 6, 46, {push: 1.04})]},
  {name: 'kotak', why: 'the lunchbox rides the scanner belt, then the staff', keys: [
    // MS, not CU: a CU on the moving box was so tight that the box's 0.12 m offset from the prop centre threw it
    // to the frame edge and the X-ray arch post (dead-centre behind it) filled the frame. az -25 moves the camera
    // off the arch's axis so the post no longer sits dead-centre behind the box.
    K(R.kotak, 'prop:lunchbox', 'FS', -22, 10, 42, {push: 1.06}),
    K(mid(R.kotak, R.pindai, 0.6), ['staf', 'cop'], 'FS', -15, 6, 44, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'pindai', why: 'the scanner finds nothing — the guard shrugs', keys: [K(R.pindai, ['cop', 'staf'], 'MS', 10, 5, 42, {push: 1.05})]},
  {name: 'bagi', why: 'splitting the money on the table', keys: [K(R.bagi, ['cop', 'staf'], 'MS', 0, 8, 40, {push: 1.06})]},
  {name: 'bebas', why: 'small figure on the bright street outside (reference s19)', keys: [K(R.bebas, 'tahanan', 'WS', -6, 5, 46, {push: 1.07})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame (Video.tsx freezes the outgoing frame for N=5 frames) */
export const DISSOLVES = [R.lubang, R.terowongan, R.brankas, R.kasur, R.teman, R.geledah, R.balik, R.sia, R.tahu, R.rekaman, R.apel, R.kotak, R.pindai, R.bagi, R.bebas];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
