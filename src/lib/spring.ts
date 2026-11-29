// Turns a Figma spring (mass, stiffness, damping) into a CSS linear() easing sampled over a fixed duration,
// so a CSS transition of that duration follows the same curve, overshoot included. Underdamped springs only.
export function springEasing(mass: number, stiffness: number, damping: number, durationMs: number, steps = 40): string {
  const w0 = Math.sqrt(stiffness / mass);
  const z = damping / (2 * Math.sqrt(stiffness * mass));
  const wd = w0 * Math.sqrt(1 - z * z);
  const pts: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * (durationMs / 1000);
    const x = 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
    pts.push(+x.toFixed(4));
  }
  pts[steps] = 1;
  return `linear(${pts.join(', ')})`;
}
