// DEMO timeline for the RAIL kit (placeholder narration, identity clock: 15 s). A real video generates this file from the voice (see 01_WORKFLOW).
export const FPS = 30;
const SENT = 'Out here the rails look perfect until the sun comes up and the boss loses it then the heat bends the iron and the news spreads and the train rolls on across the gap'.split(' ');
export const WORDS: [string, number, number][] = SENT.map((w, i) => [w, 0.25 + i * 0.46, 0.25 + i * 0.46 + 0.4]);
export const CAPS: [number, number][] = (() => { const o: [number, number][] = []; for (let i = 0; i < SENT.length; i += 3) o.push([i, Math.min(i + 2, SENT.length - 1)]); return o; })();
export const OLD_TOTAL = 450;
export const SHOT_START: Record<string, number> = {canyon: 0, boss: 90, heat: 180, station: 270, bridge: 360};
export const SHOT_REAL: Record<string, number> = {canyon: 0, boss: 3, heat: 6, station: 9, bridge: 12};
export const WORDS_REAL = WORDS;
export const END_REAL = 15.0;
export const VOICE_END = 15.0;
export const WARP: [number, number][] = [[0, 0], [15, 15]];
export const warp = (t: number) => t;
