// VIDEO 03 solids: the depot shack (camera must stay out of it). Waivers need a reason the user accepted.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[3.3, 5.7, 0, 3.5, -4.7, -1.3, 'depot shack']];
export const LOGIC_SOLIDS: Box[] = [[3.3, 5.7, 0, 2.4, -4.7, -1.3, 'depot shack']];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
