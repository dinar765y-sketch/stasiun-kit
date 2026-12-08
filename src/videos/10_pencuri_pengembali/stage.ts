// "Pencuri yang Mengembalikan" (fiction): who / what is where per frame.
// One shared stage redressed per shot (see set.tsx): facade/wall near z=-1.8, subjects near origin, camera on +z.
// Anchors: window sill [0.85,1.18,-1.45] (jendela/kalung), ladder x=0.1 (jendela/pergok), roof platform y=0.95 (atap),
// shop display [-0.9,0.85,-1.3] (jebakan/pagi), grandma table [0,0.55,-0.35] (teh/terakhir).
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
    case 'jendela':
      // HOOK: masked thief on the ladder, both hands placing the necklace + note on the sill.
      P.push({who: 'pencuri_topeng', p: [0.05, 0, -0.85], view: 'side', dir: 1, act: 'present', expr: 'smirk', gaze: [0.85, 1.25, -1.45]});
      break;
    case 'atap': {
      const [cx, cz] = pathAt([[0, -1.7, -0.8], [s.len, 1.5, -0.8]], lf);
      P.push({who: 'pencuri_topeng', p: [cx, 0, cz], act: 'walk', expr: 'smirk', pace: 1.5});
      break; }
    case 'gang':
      P.push({who: 'pencuri_topeng', p: [-1.0, 0, -0.3], ...seq(lf, [[0, 'idle', 'worried'], [18, 'lookSide', 'worried']])});
      break;
    case 'jebakan':
      // Cop waits with flashlight (set prop at his pointing hand); thief crouches behind crates, smirking.
      P.push({who: 'cop', p: [-0.75, 0, -0.15], ...seq(lf, [[0, 'idle', 'angry'], [14, 'point', 'angry']]), gaze: [1.25, 0.7, -1.1]},
        {who: 'pencuri_topeng', p: [0.95, 0, -0.95], act: 'crouch', expr: 'smirk'});
      break;
    case 'pagi':
      P.push({who: 'pemilik_toko_emas', p: [-0.95, 0, -0.35], act: 'present', expr: 'happy'},
        {who: 'cop', p: [0.85, 0, -0.2], ...seq(lf, [[0, 'idle', 'surprised'], [16, 'shrug', 'surprised']])});
      break;
    case 'kalung':
      P.push({who: 'pemilik_toko_emas', p: [-0.45, 0, -0.3], act: 'present', expr: 'surprised', gaze: [0.85, 1.25, -1.45]});
      break;
    case 'catatan':
      // pure insert: note + necklace fill the frame (owner at the edge tripped EDGE warnings)
      break;
    case 'kota': {
      const [cx, cz] = pathAt([[0, -1.4, -2.1], [s.len, 1.2, -2.1]], lf);
      P.push({who: 'woman', p: [-1.7, 0, -0.7], act: 'point', expr: 'surprised'},
        {who: 'youngman', p: [-0.6, 0, -0.45], act: 'talk', expr: 'happy'},
        {who: 'shopper', p: [0.55, 0, -0.6], act: 'present', expr: 'surprised'},
        {who: 'oldman', p: [1.65, 0, -0.75], act: 'cross', expr: 'worried'},
        {who: 'pencuri_topeng', p: [cx, 0, -1.8], act: 'walk', expr: 'smirk', pace: 1.4, bg: true});
      break; }
    case 'pergok':
      P.push({who: 'grandma', p: [0.9, 0.62, -1.35], sit: true, ...seq(lf, [[0, 'idle', 'surprised'], [16, 'present', 'surprised']]), gaze: [-0.25, 1.1, -0.8]},
        {who: 'pencuri_topeng', p: [-0.25, 0, -0.8], act: 'crouch', expr: 'worried', gaze: [0.9, 1.6, -1.35]});
      break;
    case 'teh': {
      const qf = Math.round((T('teh', 'kau') - R.teh) * 30);
      P.push({who: 'grandma', p: [-0.78, 0, -0.95], sit: true, talk: lf >= qf,
        ...seq(lf, [[0, 'idle', 'happy'], [qf, 'talk', 'happy']])},
        {who: 'pencuri_topeng', p: [0.72, 0, -0.95], sit: true, ...seq(lf, [[0, 'cross', 'worried'], [Math.round(s.len * 0.6), 'idle', 'happy']])});
      break; }
    case 'utang':
      P.push({who: 'pencuri_topeng', p: [-0.55, 0, -0.3], act: 'slump', expr: 'tired', sweat: true},
        {who: 'oldman', p: [0.95, 0, -0.55], act: 'point', expr: 'angry', gaze: [-0.55, 0.9, -0.3]});
      break;
    case 'janji':
      P.push({who: 'pencuri_topeng', p: [-0.15, 0, -0.35], act: 'think', expr: 'neutral', gaze: [0.35, 0.75, -0.5]});
      break;
    case 'catat':
      P.push({who: 'pencuri_topeng', p: [1.35, 0, -0.95], act: 'think', expr: 'neutral', gaze: [0, 1.05, -0.6]});
      break;
    case 'kembali':
      // Cutaway house: thief climbs the ladder between floors; grandma waves from the top floor (owner removed: head clipped by floor slab).
      P.push({who: 'pencuri_topeng', p: [0.05, 0, -0.75], act: 'panjat', expr: 'smirk'},
        {who: 'grandma', p: [1.35, 1.78, -0.95], act: 'wave', expr: 'happy', sit: true, bg: true});
      break;
    case 'terakhir':
      P.push({who: 'pencuri_topeng', p: [0.72, 0, -0.95], sit: true, act: 'present', expr: 'happy'},
        {who: 'grandma', p: [-0.78, 0, -0.95], sit: true, act: 'present', expr: 'happy'});
      break;
    case 'penutup': {
      const [bx, bz] = pathAt([[0, -0.35, -2.5], [s.len, -0.35, 0.9]], lf);
      P.push({who: 'pencuri_topeng', p: [bx, 0, bz], act: 'walk', expr: 'happy'},
        {who: 'grandma', p: [1.55, 0.55, -1.9], act: 'wave', expr: 'happy', sit: true, bg: true});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 23 + f / 30 / 120, nStoryCars: K.length};
}
