/**
 * Plane geometry, shared by the plot engine and the economic models.
 *
 * It lives here rather than in either of them because both need it and neither should
 * depend on the other: the plot engine knows no economics, and the models know no DOM.
 */

/**
 * Area of a simple polygon by the shoelace formula, in whatever units the points are in.
 *
 * Every shaded region on a diagram reports its value through this, from its own vertices,
 * so the picture and the printed figure cannot disagree. That matters most where the shape
 * is not what students expect — consumer surplus under a binding price ceiling is a
 * trapezoid, not a triangle, and half the base times the height gives the wrong answer.
 */
export function areaOf(points) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
}
