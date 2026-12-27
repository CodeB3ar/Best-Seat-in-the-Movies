import { useEffect, useRef, useState } from 'react';
import Doodle from './Doodle.jsx';
import Next from './Next.jsx';
import { useGrab } from './drag.js';
import { scrollTo } from './scroll.js';
import { copy } from './copy.js';
import { HALF_W, fill } from './model.js';
import { Dashes, Line, Triangle } from './Sprite.jsx';
import mathsBar from './assets/art/maths-bar.png';
import mathsRightAngle from './assets/art/maths-rightangle.png';
import mathsDot from './assets/art/maths-dot.png';
import mathsDotFocus from './assets/art/maths-dot-focus.png';
import solidCyan from './assets/art/solid-cyan.png';
import solidInk from './assets/art/solid-ink.png';
import triangleGold from './assets/art/triangle-gold.png';

// The Maths: answer one question at each step to build the sum.
const K = 18; // pixels per metre, 11.8 m lands 212px down and still fits the 272 viewBox
const CX = 320;
const TOP = 40;
const HALF_PX = HALF_W * K;

const clampD = (v) => Math.round(Math.min(11.8, Math.max(5, v)) * 10) / 10;

export default function Maths({ onProgress, onNext, nextLabel }) {
  const [stage, setStage] = useState(0);
  const [triD, setTriD] = useState(9);
  const [note, setNote] = useState('');
  const [wrong, setWrong] = useState(-1);
  const svgRef = useRef(null);
  const boxRef = useRef(null);
  const titleRef = useRef(null);
  const wantScroll = useRef(false);

  const grab = useGrab(
    svgRef,
    (px, py) => setTriD(clampD((py - TOP) / K)),
    (dx, dy) => setTriD((d) => clampD(d + dy * 0.2)),
  );

  // Center the box after a right answer changes what it shows.
  useEffect(() => {
    if (!wantScroll.current) return;
    wantScroll.current = false;
    scrollTo(boxRef.current, 'center');
    titleRef.current?.focus({ preventScroll: true });
  }, [stage]);

  useEffect(() => {
    onProgress([stage >= 1, stage >= 2, stage >= 3, stage === 4]);
  }, [stage, onProgress]);

  const y = TOP + triD * K;
  const angle = fill(0, triD);
  const half = angle / 2;
  const d = triD.toFixed(1);
  const ratio = (HALF_W / triD).toFixed(2);
  const box = copy.maths.box;
  const steps = copy.maths.steps;
  const step = steps[Math.min(stage, 3)];
  let sum;
  if (stage === 0) sum = box.sum.start;
  else if (stage === 1) sum = box.sum.cut;
  else if (stage === 2) sum = box.sum.tan(d, ratio);
  else if (stage === 3) sum = box.sum.angle(d, half.toFixed(1), angle.toFixed(1));
  else sum = box.sum.rule(half.toFixed(1), angle.toFixed(1));

  const opts = typeof step.options === 'function' ? step.options(ratio) : step.options;
  const text = typeof step.text === 'function' ? step.text(d, ratio) : step.text;

  const answer = (i) => {
    if (i !== step.ok) {
      setNote(step.hint);
      setWrong(i);
      return;
    }
    setNote('');
    setWrong(-1);
    // The last answer lands on the 45° case, so move the dot there.
    // hmm 11.59 rounds to 11.6 anyway, just use 11.6 so the sum reads clean
    if (stage === 3) setTriD(11.6);
    wantScroll.current = true;
    setStage(stage + 1);
  };

  return (
    <section id="maths">
      <Doodle name="maths" />
      <h2>{copy.maths.title}</h2>
      <p>{copy.maths.intro}</p>

      <div className="box" ref={boxRef}>
        <h3 ref={titleRef} tabIndex={-1} aria-live="polite">
          {step.name}
        </h3>
        <p aria-live="polite">{text}</p>
        <svg ref={svgRef} className="dia" viewBox="0 0 640 272">
          {stage > 0 ? (
            <Triangle points={[[CX, y], [CX, TOP], [CX + HALF_PX, TOP]]} href={triangleGold} opacity="0.55" />
          ) : (
            <Triangle points={[[CX, y], [CX - HALF_PX, TOP], [CX + HALF_PX, TOP]]} href={triangleGold} opacity="0.55" />
          )}
          {stage > 0 && <image href={mathsRightAngle} x="0" y="0" width="640" height="272" />}
          {stage > 0 && (
            <Dashes x1={CX} y1={TOP} x2={CX} y2={y} width="2.5" href={solidInk} dash={6} gap={5} />
          )}
          <Line x1={CX - HALF_PX} y1={TOP} x2={CX} y2={y} width="3" href={solidCyan} />
          <Line x1={CX} y1={y} x2={CX + HALF_PX} y2={TOP} width="3" href={solidCyan} />
          <image href={mathsBar} x="0" y="0" width="640" height="272" />
          <text x={CX} y="22" textAnchor="middle">
            {box.screen}
          </text>
          {stage > 0 && (
            <text className="lab" x={CX + HALF_PX / 2} y={TOP + 30} textAnchor="middle">
              {box.half}
            </text>
          )}
          {stage > 0 && (
            <text x={CX - 10} y={(TOP + y) / 2} textAnchor="end">
              {box.dist(d)}
            </text>
          )}
          <g
            className="grab"
            tabIndex={0}
            role="slider"
            aria-label={box.dragAria}
            aria-valuemin="5"
            aria-valuemax="11.8"
            aria-valuenow={d}
            transform={`translate(${CX} ${y})`}
            {...grab}
          >
            <circle r="26" fill="transparent" />
            <image href={mathsDot} x="-18" y="-18" width="36" height="36" />
            <image className="ring-focus" href={mathsDotFocus} x="-18" y="-18" width="36" height="36" />
          </g>
        </svg>
        <p className="sum" aria-live="polite">
          {Array.isArray(sum) ? (
            <>
              {sum[0]}
              <br />
              {sum[1]}
            </>
          ) : (
            sum
          )}
        </p>

        {stage < 4 ? (
          <>
            <p className="center ask">
              <b>{step.ask}</b>
            </p>
            <div className="row opts">
              {opts.map((label, i) => (
                <button
                  key={`${stage}:${i}`}
                  type="button"
                  className={`btn${wrong === i ? ' wrong' : ''}`}
                  onClick={() => answer(i)}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="status" role="status">
              {note}
            </p>
          </>
        ) : (
          <>
            <p className="status win" role="status">
              {copy.maths.done}
            </p>
            <Next onClick={onNext}>{nextLabel}</Next>
          </>
        )}
      </div>
    </section>
  );
}
