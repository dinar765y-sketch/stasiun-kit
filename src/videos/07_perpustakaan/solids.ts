// Solids for the checkers: one shared room shell — the back wall at z=-3.5 (every shot redresses the same room).
// Furniture is visual-only (no solid entry): the Bertani lesson — global solids for shot-specific furniture
// spuriously flag actors who stand on that spot in other shots. Every waiver needs a reason the user accepted.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-6, 6, 0, 4.5, -3.7, -3.5, 'back wall']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
