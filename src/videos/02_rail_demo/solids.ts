// RAIL demo solids: canyon walls for the camera checker. Waivers need a reason the user accepted.
import {railSolids} from '../../engine/kits/rail/railData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = railSolids({abyss: 'none'});
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
