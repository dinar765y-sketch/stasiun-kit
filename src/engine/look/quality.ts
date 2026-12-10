// ENGINE: texture quality for HD output (kit v3). Every painted canvas texture is created at TEXQ x its logical size
// (default 2) with the 2D context pre-scaled, so all existing draw code stays unchanged but close-ups stay crisp at 1080x1920.
// Draft renders can use --props='{"exp":"lowtex"}' to go back to 1x (faster).
import {getInputProps} from 'remotion';
const _exp = (() => { try { return String((getInputProps() as any)?.exp ?? ''); } catch { return ''; } })().split('+');
export const TEXQ = _exp.includes('lowtex') ? 1 : 2;
export const ANISO = 16;
/** canvas of logical size w x h, backed by w*TEXQ x h*TEXQ pixels; getContext('2d') returns a context already scaled by TEXQ */
export function cvQ(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas'); c.width = Math.round(w * TEXQ); c.height = Math.round(h * TEXQ);
  const raw = c.getContext.bind(c) as (t: string, ...a: any[]) => any; let g: any = null;
  (c as any).getContext = (t: string, ...a: any[]) => { if (t !== '2d') return raw(t, ...a); if (!g) { g = raw('2d', ...a); g.scale(TEXQ, TEXQ); } return g; };
  return c;
}
