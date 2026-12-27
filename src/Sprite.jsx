// PNG drawing helpers. A Line is a flat PNG strip rotated and stretched between two points.
export function Line({ x1, y1, x2, y2, width, href }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <image
      href={href}
      x="0"
      y={-width / 2}
      width={len}
      height={width}
      preserveAspectRatio="none"
      transform={`translate(${x1} ${y1}) rotate(${deg})`}
    />
  );
}

// A straight dashed run: each dash is its own PNG strip.
export function Dashes({ x1, y1, x2, y2, width, dash = 6, gap = 5, href }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const parts = [];
  for (let s = 0; s < len; s += dash + gap) {
    const e = Math.min(len, s + dash);
    const f = s / len;
    const t = e / len;
    parts.push(
      <Line
        key={s}
        x1={x1 + dx * f}
        y1={y1 + dy * f}
        x2={x1 + dx * t}
        y2={y1 + dy * t}
        width={width}
        href={href}
      />,
    );
  }
  return parts;
}

// Dashes along a two-segment path, so the pattern stays even around the bend.
export function DashesPath({ x1, y1, mx, my, x2, y2, width, dash = 6, gap = 5, href }) {
  const l1 = Math.hypot(mx - x1, my - y1);
  const l2 = Math.hypot(x2 - mx, y2 - my);
  const total = l1 + l2;
  const parts = [];
  for (let s = 0; s < total; s += dash + gap) {
    const e = Math.min(total, s + dash);
    if (s < l1) {
      const a = s;
      const b = Math.min(e, l1);
      parts.push(
        <Line
          key={`${s}a`}
          x1={x1 + ((mx - x1) * a) / l1}
          y1={y1 + ((my - y1) * a) / l1}
          x2={x1 + ((mx - x1) * b) / l1}
          y2={y1 + ((my - y1) * b) / l1}
          width={width}
          href={href}
        />,
      );
    }
    if (e > l1) {
      const a = Math.max(s, l1) - l1;
      const b = e - l1;
      parts.push(
        <Line
          key={`${s}b`}
          x1={mx + ((x2 - mx) * a) / l2}
          y1={my + ((y2 - my) * a) / l2}
          x2={mx + ((x2 - mx) * b) / l2}
          y2={my + ((y2 - my) * b) / l2}
          width={width}
          href={href}
        />,
      );
    }
  }
  return parts;
}

// Map a flat triangle PNG (reference corners 0,0 / 100,0 / 0,100) onto three points.
export function Triangle({ points, href, opacity }) {
  const [[ax, ay], [bx, by], [cx, cy]] = points;
  const m = [(bx - ax) / 100, (by - ay) / 100, (cx - ax) / 100, (cy - ay) / 100, ax, ay];
  return (
    <image
      href={href}
      x="0"
      y="0"
      width="100"
      height="100"
      opacity={opacity}
      preserveAspectRatio="none"
      transform={`matrix(${m.join(' ')})`}
    />
  );
}
