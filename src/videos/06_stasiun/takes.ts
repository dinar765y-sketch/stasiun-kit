// Camera for "Stasiun" (FIKSI): 16 shots, every join a ~6-frame cross-dissolve (DISSOLVES),
// camera always moving (push on every key, arc/dolly on the long shots).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
/** props the camera can frame: centre, radius or [half-width, half-height, half-depth] */
export const PROPS: Props = {
  board: [[0.15, 2.0, -2.85], [1.75, 1.1, 0.3]],   // the giant schedule board on the facade
  crate: [[0.15, 0.55, -0.25], 1.0],               // smuggled crates on the platform
  wesel: [[0, 0.55, -0.35], [1.55, 1.05, 0.6]],    // switch cutaway: strata + diverging rails
  train: [[1.1, 1.3, -1.6], [2.7, 1.25, 0.6]],    // locomotive / wagon on the tracks
};
export const TAKES: Take[] = [
  {name: 'henti', why: 'officer big in foreground, red flag up, loco stopped behind him in fog', keys: [K(R.henti, 'petugas_stasiun', 'WS', -14, 8, 42, {push: 1.05})]},
  {name: 'papan', why: 'giant schedule board, one crossed-out empty row; officer points at it', keys: [K(R.papan, 'prop:board', 'FS', -6, 6, 42, {push: 1.06})]},
  {name: 'kabut', why: 'wide empty platform, distant headlamp in blue fog, red signal', keys: [K(R.kabut, 'petugas_stasiun', 'WS', 10, 4, 44, {push: 1.05})]},
  {name: 'tidur', why: 'closed ticket window, dark waiting room, officer dozing on the bench', keys: [K(R.tidur, 'petugas_stasiun', 'MS', -12, 7, 42, {push: 1.05})]},
  {name: 'jalur', why: 'rusty dead track with grass, officer hears the whistle and points', keys: [K(R.jalur, 'petugas_stasiun', 'MS', 14, 6, 42, {push: 1.06})]},
  {name: 'lari', why: 'officer runs along the platform with flag and lantern; passenger wakes', keys: [K(R.lari, 'petugas_stasiun', 'FS', -18, 7, 42, {push: 1.04})]},
  {name: 'rel', why: 'officer stands on the rails, flag up, headlamp looming behind him', keys: [K(R.rel, 'petugas_stasiun', 'WS', 0, 6, 42, {push: 1.07})]},
  {name: 'rem', why: 'braking wheels, orange sparks and steam; officer at the frame edge', keys: [K(R.rem, 'prop:train', 'FS', -16, 9, 42, {push: 1.05})]},
  {name: 'masinis', why: 'driver shouts the quote beside the cab; officer holds his ground', keys: [
    K(R.masinis, 'masinis_stasiun', 'MCU', 10, 5, 40, {push: 1.05}),
    K(mid(R.masinis, R.penumpang, 0.6), ['masinis_stasiun', 'petugas_stasiun'], 'MS', -10, 6, 42, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04})]},
  {name: 'penumpang', why: 'passenger hugs her suitcase; windowless wagon behind', keys: [K(R.penumpang, ['penumpang_stasiun', 'petugas_stasiun'], 'MS', -8, 4, 42, {push: 1.05})]},
  {name: 'gelap', why: 'twist: open freight wagon full of crates; driver shrugs', keys: [K(R.gelap, ['petugas_stasiun', 'masinis_stasiun'], 'MS', 0, 4, 44, {push: 1.05})]},
  {name: 'peti', why: 'insert: smuggled crates labelled TANPA SURAT, officer crouches by them', keys: [K(R.peti, 'prop:crate', 'FS', -20, 10, 42, {push: 1.06})]},
  {name: 'hapus', why: 'erased schedule row + dead signal; dark wagon slides behind', keys: [K(R.hapus, 'prop:board', 'FS', 8, 6, 42, {push: 1.05})]},
  {name: 'wesel', why: 'switch cutaway: strata, diverging rails, officer locks the lever', keys: [K(R.wesel, 'prop:wesel', 'FS', -8, 4, 44, {push: 1.05})]},
  {name: 'buka', why: 'crate opened under the platform lamp; three reactions', keys: [K(R.buka, ['petugas_stasiun', 'cop'], 'MS', 0, 4, 42, {push: 1.06})]},
  {name: 'akhir', why: 'dawn: schedule board with one framed empty row, officer proud, passenger waves, train leaving', keys: [K(R.akhir, ['petugas_stasiun', 'penumpang_stasiun'], 'FS', -6, 4, 44, {push: 1.06})]},
];
/** every join is a cross-dissolve starting at the incoming shot's first frame */
export const DISSOLVES = [R.papan, R.kabut, R.tidur, R.jalur, R.lari, R.rel, R.rem, R.masinis, R.penumpang, R.gelap, R.peti, R.hapus, R.wesel, R.buka, R.akhir];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
