// "Perpustakaan" (fiction): who / what is where per frame.
// One shared room redressed per shot (see set.tsx): back wall z=-3.5 with towering shelves,
// loan desk centre [0,0,-0.9] (top y=1.05), librarian behind it, borrower in front.
// Cast (existing kit identities, no engine edits): petugas = grandma (bun + glasses + purple dress),
// peminjam misterius = preacher (black suit + fedora), pembaca = youngwoman / oldman / shopper.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const PETUGAS: V3 = [-0.55, 0, -1.55];   // librarian behind the loan desk
const PEMINJAM: V3 = [0.7, 0, 0.2];      // man in the black suit, in front of the desk
const BUKU: V3 = [0.05, 0.9, -0.85];    // the unwritten book on the desk

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'pinjam':
      // she presents the book across the desk; he watches it, not her
      P.push({who: 'grandma', p: PETUGAS, act: 'present', expr: 'happy', gaze: PEMINJAM},
        {who: 'preacher', p: PEMINJAM, act: 'idle', expr: 'neutral', gaze: BUKU});
      break;
    case 'tanya':
      // he leans over the open blank book; she shrugs
      P.push({who: 'preacher', p: [0.55, 0, -0.05], act: 'crouch', expr: 'surprised', gaze: BUKU},
        {who: 'grandma', p: [-0.75, 0, -1.5], act: 'shrug', expr: 'smirk'});
      break;
    case 'katalog':
      P.push({who: 'grandma', p: [-0.85, 0, -1.15], act: 'point', expr: 'proud', gaze: [-1.7, 1.3, -2.0]});
      break;
    case 'stempel':
      // 'dig' front view = both hands strike down in a cycle: the date-stamp stroke on the card
      P.push({who: 'grandma', p: [-0.3, 0, -1.5], act: 'dig', expr: 'neutral', gaze: [-0.3, 0.78, -0.9]},
        {who: 'preacher', p: [0.95, 0, -0.1], act: 'idle', expr: 'neutral', gaze: BUKU});
      break;
    case 'halaman':
      P.push({who: 'grandma', p: [-1.4, 0, -1.75], act: 'cross', expr: 'worried', gaze: BUKU});
      break;
    case 'jumat': {
      const [bx, bz] = pathAt([[0, -2.3, 0.35], [s.len, 0.45, 0.2]], lf);
      P.push({who: 'preacher', p: [bx, 0, bz], act: 'walk', expr: 'neutral'},
        {who: 'grandma', p: PETUGAS, act: 'idle', expr: 'happy'});
      break; }
    case 'senin':
      // Monday morning: he hands the book back across the desk
      P.push({who: 'preacher', p: PEMINJAM, act: 'present', expr: 'smirk', gaze: PETUGAS},
        {who: 'grandma', p: PETUGAS, act: 'present', expr: 'happy'});
      break;
    case 'bab':
      P.push({who: 'grandma', p: [-1.3, 0, -1.65], ...seq(lf, [[0, 'idle', 'surprised'], [18, 'point', 'surprised']]), gaze: BUKU});
      break;
    case 'bisik': {
      const qf = Math.round((T('bisik', 'Siapa') - R.bisik) * 30);
      P.push({who: 'youngwoman', p: [-1.5, 0, -1.35], sit: true, talk: lf >= qf,
        ...seq(lf, [[0, 'idle', 'worried'], [qf, 'talk', 'surprised']]), gaze: [-0.6, 1.0, -1.35]},
        {who: 'oldman', p: [-0.6, 0, -1.35], sit: true, act: 'idle', expr: 'surprised', gaze: [-1.5, 1.0, -1.35]});
      break; }
    case 'antre':
      P.push({who: 'grandma', p: PETUGAS, act: 'present', expr: 'happy'},
        {who: 'youngwoman', p: [0.85, 0, 0.45], act: 'cross', expr: 'worried'},
        {who: 'oldman', p: [1.55, 0, 1.25], act: 'idle', expr: 'neutral'},
        {who: 'shopper', p: [-1.6, 0, 0.3], act: 'idle', expr: 'neutral'});
      break;
    case 'laci':
      // searching the old catalogue drawers, then thinking
      P.push({who: 'grandma', p: [-1.0, 0, -1.05], ...seq(lf, [[0, 'crouch', 'worried'], [34, 'think', 'worried']]), gaze: [-1.7, 0.9, -2.0]});
      break;
    case 'rakatas':
      // 'panjat' = ladder climb in place at the rolling ladder; reader below points up
      P.push({who: 'grandma', p: [0.95, 0.85, -2.5], sit: true, act: 'panjat', expr: 'tired'},
        {who: 'oldman', p: [-0.7, 0, -1.5], act: 'point', expr: 'surprised', pointUp: true, gaze: [0.95, 2.2, -2.6]});
      break;
    case 'nah':
      // she knew all along: present the book, then proud hands-on-hips
      P.push({who: 'grandma', p: [-0.35, 0, -1.3], ...seq(lf, [[0, 'present', 'smug'], [55, 'proud', 'smug']]), gaze: 'cam'},
        {who: 'preacher', p: [1.35, 0, -0.7], act: 'idle', expr: 'neutral', gaze: BUKU});
      break;
    case 'malam':
      // closed library, one green lamp: she writes alone, small against the shelves
      P.push({who: 'grandma', p: [-0.55, 0, -1.5], sit: true, act: 'crouch', expr: 'closed', gaze: [0.6, 0.85, -0.85]});
      break;
    case 'tulis':
      P.push({who: 'grandma', p: [-0.55, 0, -1.5], sit: true, act: 'crouch', expr: 'happy', gaze: [0.6, 0.85, -0.85]});
      break;
    case 'tanyaakhir': {
      const qf = Math.round((T('tanyaakhir', 'Bab') - R.tanyaakhir) * 30);
      const sf = Math.round((T('tanyaakhir', 'mengecap') - R.tanyaakhir) * 30);
      P.push({who: 'preacher', p: PEMINJAM, talk: lf >= qf && lf < sf,
        ...seq(lf, [[0, 'idle', 'neutral'], [qf, 'talk', 'neutral'], [sf, 'idle', 'smirk']]), gaze: PETUGAS},
        {who: 'grandma', p: PETUGAS, ...seq(lf, [[0, 'idle', 'happy'], [sf, 'dig', 'happy']]), gaze: [-0.3, 0.78, -0.9]});
      break; }
    case 'kartukosong':
      P.push({who: 'grandma', p: [-0.45, 0, -0.75], act: 'point', expr: 'smug', gaze: [-1.7, 1.3, -2.0]});
      break;
    case 'penutup':
      P.push({who: 'grandma', p: PETUGAS, act: 'present', expr: 'proud'},
        {who: 'youngwoman', p: [0.85, 0, 0.45], act: 'idle', expr: 'happy'},
        {who: 'oldman', p: [1.55, 0, 1.25], act: 'idle', expr: 'neutral'},
        {who: 'shopper', p: [-1.6, 0, 0.3], act: 'idle', expr: 'neutral'},
        {who: 'preacher', p: [-1.95, 0, -0.65], act: 'idle', expr: 'smirk', gaze: BUKU});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
