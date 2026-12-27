import { useEffect, useRef, useState } from 'react';
import Doodle from './Doodle.jsx';
import FloorPlan from './FloorPlan.jsx';
import Next from './Next.jsx';
import Rich from './Rich.jsx';
import ViewCanvas from './ViewCanvas.jsx';
import { scrollTo } from './scroll.js';
import { copy } from './copy.js';
import { TARGET_DEG, fill, lopsided, offAngle } from './model.js';

// The Sides: go anywhere, watch the two red posts at the ends of the screen.
const START = { x: 0, z: 11.6 }; // 45° on the centre line

export default function Sides({ onProgress, onNext, nextLabel }) {
  const [pos, setPos] = useState(START);
  const [stage, setStage] = useState(2); // demo copy: both Sides goals already done
  const nextRef = useRef(null);

  const ratio = lopsided(pos.x, pos.z);
  const off = offAngle(pos.x, pos.z);
  const angle = fill(pos.x, pos.z);

  // The two challenges advance in order: first find a very slanted view,
  // then find the sweet spot. 1.03 took a few tries, 1.05 was too easy.
  useEffect(() => {
    if (stage === 0 && ratio >= 1.4) setStage(1);
    else if (stage === 1 && ratio <= 1.03 && Math.abs(angle - TARGET_DEG) <= 2) setStage(2);
  }, [ratio, angle, stage]);

  // Bring the Move down button into view when it appears.
  useEffect(() => {
    if (stage === 2) scrollTo(nextRef.current, 'center');
  }, [stage]);

  useEffect(() => {
    onProgress([stage >= 1, stage === 2]);
  }, [stage, onProgress]);

  return (
    <section id="sides">
      <Doodle name="sides" />
      <h2>{copy.sides.title}</h2>
      <p>{copy.sides.intro}</p>
      <div className="play">
        <div className="view">
          <ViewCanvas x={pos.x} z={pos.z} />
        </div>
        <div className="plan-wrap">
          <FloorPlan x={pos.x} z={pos.z} aisle={false} onMove={setPos} />
        </div>
        <div className="say">
          <p className="readout">
            <Rich text={copy.sides.readout(`${ratio.toFixed(2)}×`, `${off.toFixed(0)}°`, `${angle.toFixed(0)}°`)} />
          </p>
          <p className="status win" role="status">
            {stage === 2 ? copy.sides.win : ''}
          </p>
        </div>
      </div>
      {stage === 2 && (
        <Next elRef={nextRef} onClick={onNext}>
          {nextLabel}
        </Next>
      )}
    </section>
  );
}
