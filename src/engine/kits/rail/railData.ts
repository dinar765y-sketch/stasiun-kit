// RAIL kit: node-safe data (no three / react): world constants + collision boxes for the checkers (story solids.ts).
// World: the track runs along z (camera on +z looks down the line), centre x = 0, rails at x = +-0.7175 (standard gauge 1.435 m).
export const GAUGE = 1.435;
export const WALL_X = 16;        // canyon wall distance from the track centre
export const WALL_H = 22;
type Box = [number, number, number, number, number, number, string];
/** boxes [x0, x1, y0, y1, z0, z1, name]: canyon walls, optional abyss rim, locomotive */
export function railSolids(o: {z0?: number; z1?: number; abyss?: 'left' | 'right' | 'none'; wallX?: number} = {}): Box[] {
  const z0 = o.z0 ?? -300, z1 = o.z1 ?? 60, wx = o.wallX ?? WALL_X, ab = o.abyss ?? 'none', out: Box[] = [];
  if (ab !== 'left') out.push([-80, -wx, -1, 40, z0, z1, 'cliff L']); else out.push([-80, -40, -80, 40, z0, z1, 'far cliff L']);
  if (ab !== 'right') out.push([wx, 80, -1, 40, z0, z1, 'cliff R']); else out.push([40, 80, -80, 40, z0, z1, 'far cliff R']);
  return out;
}
/** footprint box of a locomotive centred at p (front toward +z when ry = 0); used for solids + camera avoidance */
export const locoBox = (p: [number, number, number], len = 10.4, w = 1.7, h = 3.4): Box => [p[0] - w / 2, p[0] + w / 2, 0, h, p[2] - len + 3.4, p[2] + 3.4, 'loco'];
