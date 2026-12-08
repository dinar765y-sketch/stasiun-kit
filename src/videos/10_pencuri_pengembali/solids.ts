// Solids for the checkers: one shared stage shell — back wall at z=-3.5 (every shot redresses the same stage).
// Furniture/facades are visual-only (no solid entry): global solids for shot-specific furniture
// spuriously flag actors who stand on that spot in other shots. Every waiver needs a written reason.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-6, 6, 0, 4.5, -3.7, -3.5, 'back wall']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
