// Camera for "Perpustakaan": 18 shots, every join a ~6-frame cross-dissolve (DISSOLVES),
// camera always moving (push on every key, arc/dolly on the long shots). Rick's Clips profile:
// camera almost never still, forward/expanding motion, 10-22 shots, dissolves as the default join.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  buku: [[0.05, 0.88, -0.82], 0.62],        // the open unwritten book on the loan desk (foreground insert)
  kartu: [[-1.62, 1.32, -1.95], 0.8],       // catalogue card in the cabinet drawer front
  rak: [[0.55, 1.95, -2.95], [1.85, 1.95, 0.45]],  // towering shelf wall + rolling ladder (cutaway of stacked shelves)
};
export const TAKES: Take[] = [
  {name: 'pinjam', why: 'hook: librarian presents the unwritten book across the desk, shelves tower behind', keys: [K(R.pinjam, ['grandma', 'preacher'], 'MS', -14, 7, 42, {push: 1.06})]},
  {name: 'tanya', why: 'he leans over the blank pages; she shrugs', keys: [K(R.tanya, ['preacher', 'grandma'], 'MS', 16, 8, 42, {push: 1.06})]},
  {name: 'katalog', why: 'insert: catalogue card, title + shelf number, author blank', keys: [K(R.katalog, 'prop:kartu', 'CU', -18, 6, 38, {push: 1.08})]},
  {name: 'stempel', why: 'date-stamp stroke on the loan card, borrower waiting', keys: [K(R.stempel, ['grandma', 'preacher'], 'MS', -10, 9, 42, {push: 1.07})]},
  {name: 'halaman', why: 'insert: open book, pages blank; reader reacts behind it', keys: [K(R.halaman, 'prop:buku', 'CU', 14, 16, 38, {push: 1.08})]},
  {name: 'jumat', why: 'Friday night: the man in black walks in past the giant shelves', keys: [K(R.jumat, 'preacher', 'FS', -16, 6, 44, {push: 1.05})]},
  {name: 'senin', why: 'Monday morning: he returns the book across the desk', keys: [K(R.senin, ['preacher', 'grandma'], 'MS', 12, 7, 42, {push: 1.06})]},
  {name: 'bab', why: 'insert: a new handwritten chapter, BAB 12; she points at it', keys: [K(R.bab, 'prop:buku', 'CU', -14, 16, 38, {push: 1.08})]},
  {name: 'bisik', why: 'readers whisper at the reading table under green lamps (quote)', keys: [
    K(R.bisik, 'youngwoman', 'MCU', -12, 6, 40, {push: 1.05}),
    K(mid(R.bisik, R.antre, 0.55), ['youngwoman', 'oldman'], 'MS', 10, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'antre', why: 'the queue forms at the desk, DAFTAR TUNGGU sign', keys: [K(R.antre, ['grandma', 'youngwoman', 'oldman'], 'FS', -12, 8, 44, {push: 1.05})]},
  {name: 'laci', why: 'searching the old catalogue drawers', keys: [K(R.laci, 'grandma', 'MS', 18, 8, 42, {push: 1.06})]},
  {name: 'rakatas', why: 'cutaway of stacked shelves: she climbs the rolling ladder to the top shelf', keys: [K(R.rakatas, 'prop:rak', 'FS', -8, 4, 44, {push: 1.05})]},
  {name: 'nah', why: 'twist: she knew all along — proud librarian to camera', keys: [K(R.nah, 'grandma', 'MCU', -8, 5, 40, {push: 1.07})]},
  {name: 'malam', why: 'closed blue library, one green lamp, she is small against the shelves', keys: [K(R.malam, 'grandma', 'FS', 10, 6, 44, {push: 1.06})]},
  {name: 'tulis', why: 'writing the next chapter by hand under the green reading lamp', keys: [K(R.tulis, 'grandma', 'MS', -16, 10, 42, {push: 1.06})]},
  {name: 'tanyaakhir', why: 'he asks about the last chapter (quote); she stamps the card', keys: [
    K(R.tanyaakhir, ['preacher', 'grandma'], 'MS', 14, 7, 42, {push: 1.05}),
    K(mid(R.tanyaakhir, R.kartukosong, 0.62), ['grandma', 'preacher'], 'MS', -14, 8, 42, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.04})]},
  {name: 'kartukosong', why: 'insert: catalogue card, PENULIS still blank', keys: [K(R.kartukosong, 'prop:kartu', 'CU', 16, 6, 38, {push: 1.08})]},
  {name: 'penutup', why: 'wide: the longest queue in the library under the PERPUSTAKAAN sign', keys: [K(R.penutup, ['grandma', 'youngwoman', 'oldman', 'shopper'], 'FS', -6, 7, 46, {push: 1.06})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame (Video.tsx freezes the outgoing frame for N=5 frames) */
export const DISSOLVES = [R.tanya, R.katalog, R.stempel, R.halaman, R.jumat, R.senin, R.bab, R.bisik, R.antre, R.laci, R.rakatas, R.nah, R.malam, R.tulis, R.tanyaakhir, R.kartukosong, R.penutup];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
