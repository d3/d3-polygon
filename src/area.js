// Shoelace formula, relative to the first vertex.
export default function(polygon) {
  if (!polygon.length) return 0;

  const x0 = polygon[0][0];
  const y0 = polygon[0][1];
  let ax = 0;
  let ay = 0;
  let area = 0;

  for (let i = 1; i < polygon.length; ++i) {
    const bx = polygon[i][0] - x0;
    const by = polygon[i][1] - y0;
    area += ay * bx - ax * by;
    ax = bx;
    ay = by;
  }

  return area / 2;
}
