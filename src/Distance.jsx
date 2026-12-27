import { useEffect, useRef, useState } from 'react';
import Doodle from './Doodle.jsx';
import FloorPlan from './FloorPlan.jsx';
import Next from './Next.jsx';
import Rich from './Rich.jsx';
import ViewCanvas from './ViewCanvas.jsx';
import { scrollTo } from './scroll.js';
import { copy } from './copy.js';
import { TARGET_DEG, fill } from './model.js';

// 36 comes from THX, 80 from UNIC, the nice words in between are mine
function statusFor(angle) {
  const s = copy.distance.say;
  if (Math.abs(angle - TARGET_DEG) <= 1) return s.hit;
  if (angle > 80) return s.beyond;
  if (angle > 55) return s.wide;
  if (angle > 46) return s.almost;
  if (angle >= 36) return s.close;
  return s.small;
}

export default function Distance({ onProgress, onNext, nextLabel }) {
  const [z, setZ] = useState(7); // 68.9° to start, close enough that you have to move
  const [done, setDone] = useState(false);
  const nextRef = useRef(null);
  const angle = fill(0, z);
  const hit = Math.abs(angle - TARGET_DEG) <= 1;

  // Reaching 45° once is enough to tick the objective.
  useEffect(() => {
    if (hit && !done) setDone(true);
  }, [hit, done]);

  // Bring the Move down button into view when it appears.
  useEffect(() => {
    if (done) scrollTo(nextRef.current, 'center');
  }, [done]);

  useEffect(() => {
    onProgress([done]);
  }, [done, onProgress]);

  return (
    <section id="distance">
      <Doodle name="distance" />
      <h2>{copy.distance.title}</h2>
      <p>
        <Rich text={copy.distance.intro} />
      </p>
      <div className="play">
        <div className="view">
          <ViewCanvas x={0} z={z} frame />
        </div>
        <div className="plan-wrap">
          <FloorPlan x={0} z={z} aisle onMove={(fn) => setZ((prev) => fn({ x: 0, z: prev }).z)} />
        </div>
        <div className="say">
          <p className="readout">
            <Rich text={copy.distance.readout(z.toFixed(1), angle.toFixed(1))} />
          </p>
          <p className={`status${hit ? ' win' : ''}`} role="status">
            {statusFor(angle)}
          </p>
        </div>
      </div>
      {done && (
        <Next elRef={nextRef} onClick={onNext}>
          {nextLabel}
        </Next>
      )}
    </section>
  );
}
