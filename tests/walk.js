// Bends the legs as the game does and fails if a planted foot slides, floats or sinks.
import './fake-browser.js';
const { foot, pose } = await import('../js/art/gait.js');

const angle = s => (/rotate\((.+?)deg\)/.exec(s)[1] / 180) * Math.PI;
let worst = 0;
for (const far of [20, 80, 120, 160])
  for (let u = 0; u < 0.58; u += 0.01) {
    const p = pose(u, far);
    const y = +/translateY\((.+?)px/.exec(p.up)[1];
    const thigh = angle(p['lg.near']);
    const shin = thigh + angle(p['near .kn']);
    const [footX, footY] = foot(u, far);
    const x = -45 * (Math.sin(thigh) + Math.sin(shin));
    const h = -92 + y + 45 * (Math.cos(thigh) + Math.cos(shin));
    worst = Math.max(worst, Math.hypot(x - footX, h - footY));
  }
if (!(worst < 2)) {
  console.error(`FAIL: a planted foot is off by ${worst.toFixed(1)} px`);
  process.exit(1);
}
console.log(`PASS: planted feet stay within ${worst.toFixed(1)} px`);
