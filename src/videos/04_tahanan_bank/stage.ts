// "Narapidana Terowongan Bank" (fiction, Rick's Clips V04 retelling): who / what is where per frame.
// One shared room redressed per shot (see set.tsx): back wall z=-3.5, subjects near origin, camera on +z.
// Layout anchors: floor hole [0.15,0,-0.3] + dirt mound [0.75,0,-0.3]; bunk bed centre [-1.2,0,-2.0]
// (lower mattress y 0.45, upper y 1.15); vault door on the back wall at x -1.0; scanner belt z=-0.5; gate z=-3.3.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const TAHANAN: V3 = [-0.3, 0, -0.3];   // the prisoner, digging at the floor hole

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'gali':
      P.push({who: 'tahanan', p: TAHANAN, view: 'side', dir: 1, act: 'dig', expr: 'tired'});
      break;
    case 'lubang':
      P.push({who: 'tahanan', p: [0.75, 0, -0.2], view: 'side', dir: -1, act: 'crouch', expr: 'worried'});
      break;
    case 'terowongan': {
      const [cx, cz] = pathAt([[0, -1.3, 0], [s.len, 0.5, 0]], lf);
      P.push({who: 'tahanan', p: [cx, 0, cz], act: 'crawl', expr: 'tired', sweat: true});
      break; }
    case 'brankas':
      // No basket: the kit's basket is a FRUIT basket (grocery kit) — it read as grocery shopping in front of the vault.
      // The money piles beside him carry the beat instead. The kit has no money-bag prop.
      P.push({who: 'tahanan', p: [0.3, 0, -0.3], view: 'side', dir: 1,
        ...seq(lf, [[0, 'crouch', 'neutral'], [45, 'present', 'happy']])});
      break;
    case 'kasur':
      P.push({who: 'tahanan', p: [-0.1, 0, -1.5], view: 'side', dir: -1, act: 'crouch', expr: 'worried'},
        {who: 'teman', p: [-1.2, 0.71, -1.55], view: 'side', dir: 1, act: 'idle', expr: 'neutral', sit: true});
      break;
    case 'teman': {
      const qf = Math.round((T('teman', 'selamat') - R.teman) * 30);
      P.push({who: 'teman', p: [-1.2, 0.71, -1.55], view: 'side', dir: 1, sit: true, talk: lf >= qf,
        ...seq(lf, [[0, 'idle', 'neutral'], [qf, 'talk', 'happy']])},
        {who: 'tahanan', p: [0.3, 0, -0.5], act: 'idle', expr: 'surprised', gaze: [-1.2, 1.5, -1.55]});
      break; }
    case 'geledah': {
      const [gx, gz] = pathAt([[0, 2.0, 0.3], [s.len, 0.2, -0.6]], lf);
      P.push({who: 'cop', p: [gx, 0, gz], act: 'walk', expr: 'angry'},
        {who: 'tahanan', p: [-1.8, 0, 0.3], act: 'slump', expr: 'worried'});
      break; }
    case 'balik':
      // 'pull' is a walking cart-pull (legs march in place) — wrong here. The guard crouches at the bunk
      // with both hands down on the mattress edge; the mattress flip itself is animated in set.tsx.
      // He stands close to the bunk (z=-1.2), off the floor hole (z=-0.3), so he does not stand in the hole.
      // The prisoner watches from close by (x=-0.7) so the two-shot MS keeps both at 50%+ frame height.
      P.push({who: 'cop', p: [0.2, 0, -1.2], view: 'side', dir: -1, act: 'crouch', expr: 'angry'},
        {who: 'tahanan', p: [-0.7, 0, -0.6], act: 'cross', expr: 'worried'});
      break;
    case 'sia':
      P.push({who: 'tahanan', p: TAHANAN, view: 'side', dir: 1, act: 'dig', expr: 'tired'},
        {who: 'teman', p: [-1.2, 0.71, -1.55], view: 'side', dir: 1, act: 'slump', expr: 'closed', sit: true});
      break;
    case 'tahu':
      // The point action only raises the RIGHT arm, so the prisoner must stand to the guard's right (+x).
      P.push({who: 'cop', p: [-1.6, 0, 0.2], ...seq(lf, [[0, 'idle', 'smug'], [15, 'point', 'smug']]), gaze: [0.3, 0.6, -0.3]},
        {who: 'tahanan', p: [0.3, 0, -0.3], view: 'side', dir: 1, act: 'dig', expr: 'tired'});
      break;
    case 'rekaman':
      // No monitor prop: the beat is the smug guard presenting ("we let him") + the CCTV camera on the wall + the prisoner digging.
      P.push({who: 'cop', p: [0.9, 0, -0.2], act: 'present', expr: 'smug'},
        {who: 'tahanan', p: [-1.0, 0, -0.3], view: 'side', dir: 1, act: 'dig', expr: 'tired'});
      break;
    case 'apel': {
      const [gx, gz] = pathAt([[0, 2.4, 0.6], [60, 1.0, 0.2], [s.len, 1.0, 0.2]], lf);
      P.push({who: 'cop', p: [gx, 0, gz], ...seq(lf, [[0, 'walk', 'neutral'], [60, 'point', 'proud']])},
        {who: 'tahanan', p: TAHANAN, view: 'side', dir: 1, act: 'dig', expr: 'tired'});
      break; }
    case 'kotak': {
      // The staff walks BEHIND the belt (z=-1.18), phase-shifted right so the X-ray arch post never hides him
      // (v1 z=-1.5 put him dead behind the post in the kotak still); in front he would cross the lunchbox (FGBLOCK).
      const [sx, sz] = pathAt([[0, -0.95, -1.18], [s.len, 2.05, -1.18]], lf);
      P.push({who: 'staf', p: [sx, 0, sz], act: 'walk', expr: 'neutral'},
        {who: 'cop', p: [2.4, 0, 0.3], act: 'idle', expr: 'neutral', gaze: [0, 1, -0.5]});
      break; }
    case 'pindai': {
      // The guard stands clear left (x=-0.8): on the staff's path he was passed within 0.3 m (LOGIC PP) and covered (OCCL).
      const [sx, sz] = pathAt([[0, 0.5, 0.6], [s.len, 1.6, 0.6]], lf);
      P.push({who: 'cop', p: [-0.8, 0, 0.3], ...seq(lf, [[0, 'idle', 'neutral'], [20, 'shrug', 'surprised']])},
        {who: 'staf', p: [sx, 0, sz], act: 'walk', expr: 'neutral'});
      break; }
    case 'bagi':
      P.push({who: 'cop', p: [-0.8, 0, -0.3], act: 'present', expr: 'smug'},
        {who: 'staf', p: [0.8, 0, -0.3], act: 'present', expr: 'happy'});
      break;
    case 'bebas': {
      const [bx, bz] = pathAt([[0, 0, -2.8], [s.len, 0, 1.2]], lf);
      P.push({who: 'tahanan', p: [bx, 0, bz], act: 'walk', expr: 'happy'});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
