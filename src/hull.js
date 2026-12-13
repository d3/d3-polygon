import cross from "./cross.js";

// Returns -1, 0 or 1 rather than a difference of coordinates: in V8, a
// non-integer return value is allocated on the heap at each comparison.
function lexicographicOrder(a, b) {
  return (a[0] > b[0]) - (a[0] < b[0]) || (a[1] > b[1]) - (a[1] < b[1]);
}

export default function(points) {
  if ((n = points.length) < 3) return null;

  var i,
      n,
      p,
      sortedPoints = new Array(n),
      upper = [],
      lower = [],
      u = 0,
      l = 0,
      hull = [];

  for (i = 0; i < n; ++i) sortedPoints[i] = [+points[i][0], +points[i][1], i];
  sortedPoints.sort(lexicographicOrder);

  // Compute the upper and lower convex hulls per the monotone chain algorithm,
  // as stacks of sorted points in left-to-right order, of sizes u and l.
  for (i = 0; i < n; ++i) {
    p = sortedPoints[i];
    while (u > 1 && cross(upper[u - 2], upper[u - 1], p) <= 0) --u;
    upper[u++] = p;
    while (l > 1 && cross(lower[l - 2], lower[l - 1], p) >= 0) --l;
    lower[l++] = p;
  }

  // Construct the hull polygon. Both hulls start at the first sorted point and
  // end at the last one: skip these endpoints in the lower hull.
  // Add upper hull in right-to-left order.
  // Then add lower hull in left-to-right order.
  while (u) hull.push(points[upper[--u][2]]);
  for (i = 1; i < l - 1; ++i) hull.push(points[lower[i][2]]);

  return hull;
}
