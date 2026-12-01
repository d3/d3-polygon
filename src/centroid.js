// Shoelace formula, relative to the first vertex.
export default function(polygon) {
  if (!polygon.length) return [NaN, NaN];

  const x0 = polygon[0][0];
  const y0 = polygon[0][1];
  let ax = 0;
  let ay = 0;
  let x = 0;
  let y = 0;
  let k = 0;

  for (let i = 1; i < polygon.length; ++i) {
    const bx = polygon[i][0] - x0;
    const by = polygon[i][1] - y0;
    const c = ax * by - bx * ay;
    k += c;
    x += (ax + bx) * c;
    y += (ay + by) * c;
    ax = bx;
    ay = by;
  }

  return k *= 3, [x / k + x0, y / k + y0];
}
