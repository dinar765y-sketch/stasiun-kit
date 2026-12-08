// Camera for "Pembuat Jam dan Jam Ekstra": 17 shots, every join a ~6-frame cross-dissolve
// (DISSOLVES), camera always moving (push on every key, arc/dolly on the long shots).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  mukajam: [[0, 2.55, -3.3], 1.15],          // the giant tower clock face
  cutaway: [[0, 1.95, -2.2], [1.75, 2.05, 0.7]], // tower cross-section: bell, face, machine room, extra clock
  jamekstra: [[0.55, 1.5, -1.6], 1.0],       // the glowing extra clock inside the secret gear
  bukucatat: [[0.45, 0.95, -0.65], 0.85],    // notebook + pocket clock on the desk
};
export const TAKES: Take[] = [
  {name: 'sembunyi', why: 'hook: old clockmaker hides the pocket clock, wall of clocks behind', keys: [K(R.sembunyi, 'pembuat_jam_tua', 'WS', -16, 7, 42, {push: 1.05, sx: 0.08})]},
  {name: 'dentang', why: 'night square: citizens look up at the ringing tower', keys: [K(R.dentang, ['woman', 'youngman', 'kid'], 'FS', -8, 4, 44, {push: 1.05})]},
  {name: 'tengahmalam', why: 'CU the giant clock face at twelve, tally of 13', keys: [K(R.tengahmalam, 'prop:mukajam', 'MS', -10, 6, 40, {push: 1.07})]},
  {name: 'berhantu', why: 'citizens shrink from the haunted tower door', keys: [K(R.berhantu, ['woman', 'shopper2', 'kid'], 'MS', 10, 5, 42, {push: 1.05})]},
  {name: 'naik', why: 'he climbs the tower stairs alone with the winding key', keys: [K(R.naik, 'pembuat_jam_tua', 'FS', -16, 6, 42, {push: 1.05})]},
  {name: 'putar', why: 'tiny against the giant gear, winding the crank', keys: [K(R.putar, 'pembuat_jam_tua', 'WS', -12, 5, 42, {push: 1.06})]},
  {name: 'catat', why: 'insert: notebook tally + pocket clock on the desk', keys: [
    K(R.catat, 'prop:bukucatat', 'MS', -18, 10, 40, {push: 1.06}),
    K(mid(R.catat, R.perintah, 0.55), 'pembuat_jam_tua', 'MCU', -8, 5, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.04})]},
  {name: 'perintah', why: 'the mayor orders the tower demolished', keys: [K(R.perintah, ['wali_kota', 'pembuat_jam_tua'], 'MS', -8, 5, 42, {push: 1.05})]},
  {name: 'menolak', why: 'arms crossed: he refuses, calm against the mayor', keys: [K(R.menolak, ['pembuat_jam_tua', 'wali_kota'], 'MS', 8, 5, 42, {push: 1.06})]},
  {name: 'menunggu', why: 'the quote: "this tower is waiting"', keys: [
    K(R.menunggu, 'pembuat_jam_tua', 'MCU', -10, 4, 38, {push: 1.05}),
    K(mid(R.menunggu, R.nah, 0.55), ['pembuat_jam_tua', 'wali_kota'], 'MS', 10, 5, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'nah', why: 'cutaway cross-section of the whole tower, extra clock glowing inside', keys: [K(R.nah, 'prop:cutaway', 'FS', 0, 2, 44, {push: 1.05})]},
  {name: 'simpan', why: 'the extra clock stores one lost hour inside the secret gear', keys: [K(R.simpan, 'prop:jamekstra', 'MS', -14, 6, 40, {push: 1.06})]},
  {name: 'geser', why: 'flashback sepia: the town shifts its clock forward', keys: [K(R.geser, ['wali_kota', 'woman', 'youngman'], 'FS', -6, 5, 44, {push: 1.05})]},
  {name: 'rahasia', why: 'he winds the secret gear shut', keys: [K(R.rahasia, 'pembuat_jam_tua', 'MS', -16, 6, 42, {push: 1.06})]},
  {name: 'lepas', why: 'he releases the giant gear, gold light bursts out', keys: [K(R.lepas, 'pembuat_jam_tua', 'WS', -10, 5, 42, {push: 1.07})]},
  {name: 'tambahan', why: 'dawn square: the town cheers its extra hour', keys: [K(R.tambahan, ['woman', 'youngman', 'kid'], 'FS', -6, 4, 44, {push: 1.05})]},
  {name: 'duabelas', why: 'morning: he walks out under the tower, twelve strikes exactly', keys: [K(R.duabelas, 'pembuat_jam_tua', 'WS', -6, 5, 44, {push: 1.06})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.dentang, R.tengahmalam, R.berhantu, R.naik, R.putar, R.catat, R.perintah, R.menolak, R.menunggu, R.nah, R.simpan, R.geser, R.rahasia, R.lepas, R.tambahan, R.duabelas];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
