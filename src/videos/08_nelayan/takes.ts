// Camera for "Nelayan dan Kunci": 16 shots, every join a ~6-frame cross-dissolve (DISSOLVES),
// camera always moving (push on every key, arc/dolly on the long shots).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  ikan: [[0.1, 0.95, -0.35], [1.25, 0.95, 0.45]],     // fish-belly cutaway with the brass key inside
  peti: [[0.25, 0.85, -0.85], [1.2, 0.9, 0.5]],       // iron chest cutaway (loot inside)
  ikanlaut: [[0, 1.15, -0.6], [1.5, 1.1, 0.5]],       // underwater fish swallowing the key
};
export const TAKES: Take[] = [
  {name: 'belah', why: 'hook: fisherman in orange raincoat cutting the big fish on his boat at dawn', keys: [K(R.belah, 'nelayan_kunci', 'WS', -20, 8, 42, {push: 1.05, sx: -0.07})]},
  {name: 'kunci', why: 'cutaway insert: brass key glowing inside the fish belly', keys: [K(R.kunci, 'prop:ikan', 'FS', -8, 6, 42, {push: 1.06})]},
  {name: 'tanya', why: 'at home the key opens nothing: think, then shrug', keys: [K(R.tanya, 'nelayan_kunci', 'WS', 12, 7, 42, {push: 1.05})]},
  {name: 'pasar', why: 'walking the key through the dense fish market', keys: [K(R.pasar, 'nelayan_kunci', 'WS', -14, 8, 44, {push: 1.05})]},
  {name: 'coba', why: 'crouching at the crate padlock, trader watching with crossed arms', keys: [K(R.coba, ['nelayan_kunci', 'ratna'], 'MS', 14, 8, 42, {push: 1.06})]},
  {name: 'tawa', why: 'the traders laugh at him', keys: [K(R.tawa, ['nelayan_kunci', 'ratna', 'shopper'], 'FS', 0, 7, 44, {push: 1.06})]},
  {name: 'penjaga', why: 'the old warehouse guard delivers the quote', keys: [
    K(R.penjaga, 'kakek', 'MCU', -10, 5, 40, {push: 1.05}),
    K(mid(R.penjaga, R.minggu, 0.55), ['kakek', 'nelayan_kunci'], 'MS', 10, 3, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'minggu', why: 'weeks of trying every warehouse door on the pier', keys: [K(R.minggu, 'nelayan_kunci', 'WS', -10, 7, 44, {push: 1.02, sx: -0.05})]},
  {name: 'malam', why: 'night: iron sounds from the end warehouse', keys: [
    K(R.malam, 'nelayan_kunci', 'WS', -16, 6, 44, {push: 1.06, sx: -0.08}),
    K(mid(R.malam, R.nah, 0.6), 'nelayan_kunci', 'WS', 6, 5, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05, sx: -0.06})]},
  {name: 'nah', why: 'twist: the iron chest in the dark end warehouse', keys: [K(R.nah, 'nelayan_kunci', 'WS', 12, 7, 44, {push: 1.04, sx: -0.04})]},
  {name: 'curian', why: 'cutaway: stolen goods inside the chest', keys: [K(R.curian, 'prop:peti', 'FS', -8, 7, 42, {push: 1.06})]},
  {name: 'buang', why: 'the thief throws the key into the sea', keys: [K(R.buang, 'pencuri_kunci', 'WS', -16, 8, 42, {push: 1.06})]},
  {name: 'telan', why: 'underwater cutaway: the fish swallows the key', keys: [K(R.telan, 'prop:ikanlaut', 'FS', 0, 4, 44, {push: 1.05})]},
  {name: 'buka', why: 'the chest opens in front of everyone, light spilling out', keys: [K(R.buka, ['nelayan_kunci', 'ratna'], 'FS', -10, 8, 44, {push: 1.05})]},
  {name: 'isi', why: 'their own money and goods back: crowd cheers', keys: [K(R.isi, ['nelayan_kunci', 'ratna'], 'FS', 10, 7, 44, {push: 1.05})]},
  {name: 'hormat', why: 'dawn pier: nobody laughs at the key carrier now', keys: [K(R.hormat, 'nelayan_kunci', 'WS', -6, 6, 46, {push: 1.07})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.kunci, R.tanya, R.pasar, R.coba, R.tawa, R.penjaga, R.minggu, R.malam, R.nah, R.curian, R.buang, R.telan, R.buka, R.isi, R.hormat];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
