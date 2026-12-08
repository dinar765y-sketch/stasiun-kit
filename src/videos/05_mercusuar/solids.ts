// Solids: one shared shell — back wall z=-3.5 (every shot redresses the same space).
// Furniture/props visual-only (Bertani lesson: global solids flag actors in other shots).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-6, 6, 0, 4, -3.7, -3.5, 'back wall']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
