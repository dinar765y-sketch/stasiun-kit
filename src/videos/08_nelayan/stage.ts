// "Nelayan dan Kunci" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx): back wall/sky z=-3.5, subjects near origin, camera on +z.
// Anchors: fish crate [0.4,0.4,-0.3]; market stall z=-1.6; warehouse doors z=-2.6; iron chest [0.45,0,-1.1].
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'belah':
      // side-on digging stroke = cutting into the big fish on the low crate (hands meet the fish)
      P.push({who: 'nelayan_kunci', p: [-0.35, 0, -0.3], view: 'side', dir: 1, act: 'dig', expr: 'tired', sweat: true});
      break;
    case 'kunci':
      P.push({who: 'nelayan_kunci', p: [-0.95, 0, -0.25], view: 'side', dir: 1, act: 'crouch', expr: 'surprised', gaze: [0.35, 0.85, -0.3]});
      break;
    case 'tanya':
      P.push({who: 'nelayan_kunci', p: [-0.25, 0, -0.3], ...seq(lf, [[0, 'think', 'worried'], [70, 'shrug', 'surprised']])});
      break;
    case 'pasar': {
      const [nx, nz] = pathAt([[0, -1.7, 0.25], [s.len, 0.55, 0.25]], lf);
      P.push({who: 'nelayan_kunci', p: [nx, 0, nz], act: 'walk', expr: 'neutral'},
        {who: 'ratna', p: [-0.95, 0, -1.55], act: 'present', expr: 'happy'},
        {who: 'shopper', p: [1.55, 0, -1.25], act: 'idle', expr: 'neutral', bg: true},
        {who: 'youngman', p: [2.15, 0, -0.55], act: 'walk', expr: 'neutral', bg: true});
      break; }
    case 'coba':
      P.push({who: 'nelayan_kunci', p: [-0.3, 0, -0.45], view: 'side', dir: 1, act: 'crouch', expr: 'worried'},
        {who: 'ratna', p: [1.35, 0, -0.95], act: 'cross', expr: 'smirk'});
      break;
    case 'tawa':
      P.push({who: 'nelayan_kunci', p: [0, 0, -0.15], act: 'slump', expr: 'worried'},
        {who: 'ratna', p: [-1.05, 0, -0.55], act: 'bounce', expr: 'happy'},
        {who: 'shopper', p: [1.05, 0, -0.55], act: 'cheer', expr: 'happy'},
        {who: 'youngman', p: [1.62, 0, -1.15], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'penjaga': {
      const qf = Math.round((T('penjaga', 'kunci') - R.penjaga) * 30);
      P.push({who: 'kakek', p: [-0.62, 0, -0.45], talk: lf >= qf, ...seq(lf, [[0, 'idle', 'neutral'], [qf, 'talk', 'smirk']])},
        {who: 'nelayan_kunci', p: [0.55, 0, -0.3], act: 'idle', expr: 'surprised', gaze: [-0.62, 1.05, -0.45]});
      break; }
    case 'minggu': {
      const [nx, nz] = pathAt([[0, -1.75, -0.55], [s.len - 45, 0.75, -0.55], [s.len, 0.75, -0.55]], lf);
      P.push({who: 'nelayan_kunci', p: [nx, 0, nz], ...seq(lf, [[0, 'walk', 'tired'], [s.len - 45, 'crouch', 'worried']])},
        {who: 'shopper', p: [1.8, 0, -1.3], act: 'point', expr: 'happy', bg: true});
      break; }
    case 'malam':
      P.push({who: 'nelayan_kunci', p: [-1.2, 0, 0.1], act: 'lookSide', expr: 'worried', dir: 1, gaze: [1.3, 1.3, -2.4]});
      break;
    case 'nah': {
      const [nx, nz] = pathAt([[0, -1.5, 0.05], [55, -0.6, -0.35], [s.len, -0.6, -0.35]], lf);
      P.push({who: 'nelayan_kunci', p: [nx, 0, nz], ...seq(lf, [[0, 'walk', 'worried'], [55, 'crouch', 'surprised']])});
      break; }
    case 'curian':
      P.push({who: 'nelayan_kunci', p: [-1.0, 0, -0.3], view: 'side', dir: 1, act: 'crouch', expr: 'surprised', gaze: [0.3, 0.8, -0.8]});
      break;
    case 'buang':
      P.push({who: 'pencuri_kunci', p: [-0.35, 0, -0.2], view: 'side', dir: 1,
        ...seq(lf, [[0, 'eureka', 'smug'], [38, 'present', 'smug'], [80, 'cross', 'smug']])});
      break;
    case 'telan':
      // pure underwater cutaway insert: the fish + key are animated in set.tsx, no people
      break;
    case 'buka':
      P.push({who: 'nelayan_kunci', p: [-0.9, 0, -0.45], view: 'side', dir: 1, act: 'crouch', expr: 'surprised'},
        {who: 'ratna', p: [1.6, 0, -0.3], act: 'idle', expr: 'surprised'},
        {who: 'kakek', p: [-1.38, 0, -0.55], act: 'present', expr: 'proud'},
        {who: 'shopper', p: [2.05, 0, -1.55], act: 'idle', expr: 'surprised', bg: true});
      break;
    case 'isi':
      P.push({who: 'nelayan_kunci', p: [-0.75, 0, -0.35], act: 'present', expr: 'happy'},
        {who: 'ratna', p: [0.8, 0, -0.55], act: 'cheer', expr: 'happy'},
        {who: 'kakek', p: [-1.45, 0, -0.95], act: 'cheer', expr: 'happy'},
        {who: 'shopper', p: [1.65, 0, -1.1], act: 'bounce', expr: 'happy', bg: true});
      break;
    case 'hormat': {
      const [nx, nz] = pathAt([[0, 0, -1.7], [s.len - 38, 0, 0.55], [s.len, 0, 0.55]], lf);
      P.push({who: 'nelayan_kunci', p: [nx, 0, nz], ...seq(lf, [[0, 'walk', 'happy'], [s.len - 38, 'eureka', 'proud']])},
        {who: 'ratna', p: [-1.38, 0, -0.85], act: 'cheer', expr: 'happy'},
        {who: 'kakek', p: [1.38, 0, -0.85], act: 'cheer', expr: 'happy'},
        {who: 'shopper', p: [-2.2, 0, -1.7], act: 'bounce', expr: 'happy', bg: true},
        {who: 'youngman', p: [2.2, 0, -1.7], act: 'bounce', expr: 'happy', bg: true});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 5 + f / 30 / 120, nStoryCars: K.length};
}
