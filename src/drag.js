import { useRef } from 'react';

// Pointer and arrow-key drag for an SVG handle.
// onPoint(x, y) gets the pointer in SVG viewBox units.
// onArrow(dx, dy) gets one arrow-key step.
// don't touch, finally works (pointer capture was the tricky part)
export function useGrab(svgRef, onPoint, onArrow) {
  const active = useRef(null);
  const end = (e) => {
    if (active.current === e.pointerId) active.current = null;
  };
  return {
    onPointerDown(e) {
      e.preventDefault();
      e.currentTarget.focus({ preventScroll: true });
      e.currentTarget.setPointerCapture(e.pointerId);
      active.current = e.pointerId;
    },
    onPointerMove(e) {
      if (active.current !== e.pointerId) return;
      // 👈 viewBox coords, not screen pixels
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svgRef.current.getScreenCTM().inverse());
      onPoint(p.x, p.y);
    },
    onPointerUp: end,
    onPointerCancel: end,
    onKeyDown(e) {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d) return;
      e.preventDefault();
      onArrow(d[0], d[1]);
    },
  };
}
