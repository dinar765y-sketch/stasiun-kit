// Solids for the checkers: one shared room shell — the station facade back wall at z=-3.5.
// Train, crates, benches and signals are visual-only (shot-specific furniture as global solids
// spuriously flags actors standing on that spot in other shots — the Bertani/tahanan lesson).
// Every waiver needs a written reason.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-6, 6, 0, 4.2, -3.7, -3.5, 'station facade']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
