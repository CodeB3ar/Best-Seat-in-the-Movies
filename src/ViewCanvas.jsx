import { useEffect, useRef, useState } from 'react';
import { drawView, onArtLoad } from './art.js';

// First-person view. The room shell is a CSS 3D box with PNG textures,
// and the canvas above it places the PNG screen, seats and 45° frame.
const U = 100; // CSS pixels per metre inside the room box

export default function ViewCanvas({ x, z, frame = false }) {
  const ref = useRef(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  // Keep the perspective camera matched to the canvas size.
  useEffect(() => {
    const el = ref.current;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      setBox((b) => (b.w === w && b.h === h ? b : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const draw = () => drawView(ref.current, x, z, { frame });
    const stop = onArtLoad(draw);
    draw();
    window.addEventListener('resize', draw);
    return () => {
      stop();
      window.removeEventListener('resize', draw);
    };
  }, [x, z, frame, box.w, box.h]);

  const f = box.w / 2;
  const yaw = Math.atan2(-x, z);
  const cam = {
    transform: `translate3d(0px, 0px, ${f}px) rotateY(${yaw}rad) translate3d(${-x * U}px, 0px, ${-z * U}px)`,
  };

  return (
    <>
      <div
        className="room3d"
        aria-hidden="true"
        style={{ perspective: `${f}px`, perspectiveOrigin: `${f}px ${box.h * 0.56}px` }}
      >
        <div className="room-world" style={cam}>
          <div className="room-plane room-back" />
          <div className="room-plane room-floor" />
          <div className="room-plane room-side room-left" />
          <div className="room-plane room-side room-right" />
        </div>
      </div>
      <canvas ref={ref} role="img" />
    </>
  );
}
