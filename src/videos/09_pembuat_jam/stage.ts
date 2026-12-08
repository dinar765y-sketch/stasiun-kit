// "Pembuat Jam dan Jam Ekstra" (fiction): who / what is where per frame.
// One shared room redressed per shot (see set.tsx): back wall z=-3.5, subjects near origin, camera on +z.
// Anchors: giant gear centre [0.75,1.55,-1.9] r~1.25; tower clock face [0,2.55,-3.3] r~1.05;
// pocket clock pedestal [0.45,0.95,-0.6]; desk [0.45,0.8,-0.7]; tower door [0,0,-3.3].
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
    case 'sembunyi':
      // presents the pocket clock, then crouches to hide it behind the gear
      P.push({who: 'pembuat_jam_tua', p: [-0.4, 0, -0.4], view: 'side', dir: 1,
        ...seq(lf, [[0, 'present', 'smug'], [55, 'crouch', 'worried']])});
      break;
    case 'dentang':
      P.push({who: 'woman', p: [-0.95, 0, 0.2], act: 'idle', expr: 'surprised', gaze: [0, 3.2, -3.3]},
        {who: 'youngman', p: [0.05, 0, 0.55], act: 'bounce', expr: 'surprised', gaze: [0, 3.2, -3.3]},
        {who: 'kid', p: [0.95, 0, 0.2], act: 'point', expr: 'surprised', pointUp: true, gaze: [0, 3.2, -3.3]});
      break;
    case 'tengahmalam':
      P.push({who: 'woman', p: [-1.12, 0, 0.3], act: 'idle', expr: 'worried', gaze: [0, 2.55, -3.3]});
      break;
    case 'berhantu':
      P.push({who: 'woman', p: [-0.85, 0, 0.2], act: 'slump', expr: 'worried', gaze: [0, 2.2, -3.3]},
        {who: 'shopper2', p: [0.15, 0, 0.45], act: 'cross', expr: 'worried', gaze: [0, 2.2, -3.3]},
        {who: 'kid', p: [1.0, 0, 0.15], act: 'slump', expr: 'sad', gaze: [0, 2.2, -3.3]});
      break;
    case 'naik': {
      const [cx, cz] = pathAt([[0, -1.5, -0.5], [s.len, 0.35, -0.7]], lf);
      P.push({who: 'pembuat_jam_tua', p: [cx, 0, cz], act: 'walk', expr: 'tired', sweat: true});
      break; }
    case 'putar':
      P.push({who: 'pembuat_jam_tua', p: [-0.62, 0, -0.55], view: 'side', dir: 1, act: 'putar_jam', expr: 'tired', sweat: true});
      break;
    case 'catat':
      P.push({who: 'pembuat_jam_tua', p: [-0.55, 0, -0.45], view: 'side', dir: 1,
        ...seq(lf, [[0, 'crouch', 'neutral'], [34, 'present', 'smug']])});
      break;
    case 'perintah':
      // point raises the RIGHT arm: mayor stands left, clockmaker to his right
      P.push({who: 'wali_kota', p: [-0.9, 0, -0.2], ...seq(lf, [[0, 'idle', 'angry'], [14, 'point', 'angry']]), gaze: [0.8, 1, -0.5]},
        {who: 'pembuat_jam_tua', p: [0.8, 0, -0.55], act: 'cross', expr: 'worried'});
      break;
    case 'menolak':
      P.push({who: 'pembuat_jam_tua', p: [-0.65, 0, -0.45], act: 'cross', expr: 'proud'},
        {who: 'wali_kota', p: [0.85, 0, -0.3], ...seq(lf, [[0, 'point', 'angry'], [42, 'cross', 'angry']]), gaze: [-0.65, 1, -0.45]});
      break;
    case 'menunggu': {
      const qf = Math.round((T('menunggu', 'menara') - R.menunggu) * 30);
      P.push({who: 'pembuat_jam_tua', p: [-0.35, 0, -0.4], talk: lf >= qf,
        ...seq(lf, [[0, 'idle', 'neutral'], [Math.max(1, qf), 'talk', 'smug']])},
        {who: 'wali_kota', p: [0.95, 0, -0.1], act: 'idle', expr: 'surprised', gaze: [-0.35, 1, -0.4]});
      break; }
    case 'nah':
      P.push({who: 'pembuat_jam_tua', p: [-0.55, 0, -1.75], act: 'present', expr: 'proud'});
      break;
    case 'simpan':
      P.push({who: 'pembuat_jam_tua', p: [-0.78, 0, -0.4], act: 'present', expr: 'happy', gaze: [0.55, 1.5, -1.6]});
      break;
    case 'geser':
      P.push({who: 'wali_kota', p: [-0.95, 0, -0.2], act: 'point', expr: 'proud', pointUp: true, gaze: [0, 2.55, -3.3]},
        {who: 'woman', p: [0.25, 0, 0.35], act: 'cheer', expr: 'happy'},
        {who: 'youngman', p: [1.1, 0, 0.05], act: 'bounce', expr: 'happy'});
      break;
    case 'rahasia':
      P.push({who: 'pembuat_jam_tua', p: [-0.55, 0, -0.55], view: 'side', dir: 1, act: 'putar_jam', expr: 'smug'});
      break;
    case 'lepas':
      P.push({who: 'pembuat_jam_tua', p: [-0.62, 0, -0.55], view: 'side', dir: 1,
        ...seq(lf, [[0, 'putar_jam', 'tired'], [58, 'cheer', 'happy']])});
      break;
    case 'tambahan':
      P.push({who: 'woman', p: [-1.05, 0, 0.25], act: 'cheer', expr: 'happy'},
        {who: 'youngman', p: [-0.15, 0, 0.55], act: 'bounce', expr: 'happy'},
        {who: 'kid', p: [0.75, 0, 0.25], act: 'cheer', expr: 'grin'},
        {who: 'pembuat_jam_tua', p: [1.38, 0, -0.35], act: 'wave', expr: 'happy'});
      break;
    case 'duabelas': {
      const [bx, bz] = pathAt([[0, 0, -2.2], [s.len, 0, 0.9]], lf);
      P.push({who: 'pembuat_jam_tua', p: [bx, 0, bz], act: 'walk', expr: 'happy'});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 23.9 + f / 30 / 240, nStoryCars: K.length};
}
