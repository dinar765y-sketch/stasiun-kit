// Camera for "Pencuri yang Mengembalikan": 16 shots, every join a ~6-frame cross-dissolve (DISSOLVES),
// camera always moving (push on every key, arc/dolly on the long shots).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  catatan: [[0, 1.08, -0.65], 0.62],     // apology note + necklace insert
  daftar: [[0, 1.05, -0.65], 0.66],      // address list insert
  cutaway: [[0, 1.65, -1.0], [1.95, 1.95, 0.6]],  // multi-storey house cross-section
};
export const TAKES: Take[] = [
  {name: 'jendela', why: 'HOOK: masked thief on ladder placing necklace on sill', keys: [K(R.jendela, 'pencuri_topeng', 'WS', -16, 8, 42, {push: 1.07})]},
  {name: 'atap', why: 'thief runs the rooftops with his sack, city night', keys: [K(R.atap, 'pencuri_topeng', 'WS', -12, 6, 44, {push: 1.05, track: 4})]},
  {name: 'gang', why: 'alley + DPO poster, the question', keys: [K(R.gang, 'pencuri_topeng', 'WS', -8, 6, 42, {push: 1.06})]},
  {name: 'jebakan', why: 'cop flashlight trap at the gold shop, thief hiding', keys: [K(R.jebakan, ['cop', 'pencuri_topeng'], 'FS', -10, 2, 44, {push: 1.05})]},
  {name: 'pagi', why: 'dawn: goods back, owner happy, cop shrugs', keys: [K(R.pagi, ['pemilik_toko_emas', 'cop'], 'MS', 8, 6, 42, {push: 1.06})]},
  {name: 'kalung', why: 'owner finds the gold necklace on his sill', keys: [K(R.kalung, 'pemilik_toko_emas', 'FS', -14, 7, 42, {push: 1.07})]},
  {name: 'catatan', why: 'INSERT apology note + sparkling necklace', keys: [K(R.catatan, 'prop:catatan', 'MCU', -18, 10, 40, {push: 1.08})]},
  {name: 'kota', why: 'whole city talks: crowd + poster, thief small on roof', keys: [K(R.kota, ['woman', 'youngman', 'shopper', 'oldman'], 'FS', 0, 8, 46, {push: 1.05})]},
  {name: 'pergok', why: 'grandma catches him at her window', keys: [K(R.pergok, ['grandma', 'pencuri_topeng'], 'MS', -8, 6, 42, {push: 1.06})]},
  {name: 'teh', why: 'warm kitchen two-shot, grandma quote, then tighter on her', keys: [
    K(R.teh, ['grandma', 'pencuri_topeng'], 'MS', 10, 6, 42, {push: 1.05}),
    K(mid(R.teh, R.utang, 0.55), 'grandma', 'MCU', -12, 5, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'utang', why: 'flashback: debt collector points, thief slumps with sack', keys: [K(R.utang, ['pencuri_topeng', 'oldman'], 'MS', -10, 6, 42, {push: 1.06})]},
  {name: 'janji', why: 'thief writes the address list under the street lamp', keys: [K(R.janji, 'pencuri_topeng', 'FS', 16, 8, 42, {push: 1.07})]},
  {name: 'catat', why: 'INSERT address list crossed off line by line', keys: [K(R.catat, 'prop:daftar', 'MCU', 14, 10, 40, {push: 1.08})]},
  {name: 'kembali', why: 'house cutaway: returning goods floor by floor', keys: [K(R.kembali, 'prop:cutaway', 'FS', 0, 3, 46, {push: 1.05})]},
  {name: 'terakhir', why: 'last ring handed back over tea', keys: [K(R.terakhir, ['pencuri_topeng', 'grandma'], 'MS', -8, 6, 42, {push: 1.06})]},
  {name: 'penutup', why: 'dawn street: thief walks off sackless, grandma waves', keys: [K(R.penutup, 'pencuri_topeng', 'WS', -6, 6, 46, {push: 1.06})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.atap, R.gang, R.jebakan, R.pagi, R.kalung, R.catatan, R.kota, R.pergok, R.teh, R.utang, R.janji, R.catat, R.kembali, R.terakhir, R.penutup];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
