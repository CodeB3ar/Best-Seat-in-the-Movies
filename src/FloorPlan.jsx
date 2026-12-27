import { useCallback, useEffect, useRef, useState } from 'react';
import { useGrab } from './drag.js';
import { copy } from './copy.js';
import { HALF_W } from './model.js';
import { DashesPath, Triangle } from './Sprite.jsx';
import planSeats from './assets/art/plan-seats.png';
import planAisle from './assets/art/plan-aisle.png';
import planBar from './assets/art/plan-bar.png';
import planYou from './assets/art/plan-you.png';
import planYouFocus from './assets/art/plan-you-focus.png';
import planArrow from './assets/art/plan-arrow.png';
import solidCyan from './assets/art/solid-cyan.png';
import triangleCyan from './assets/art/triangle-cyan.png';

// Top-down room: screen at the top, you below, a wedge to the ends of the screen.
const S = 26; // pixels per metre
const CX = 170;
const TOPY = 44; // 👈 moved up 6px, the screen bar was clipping the room label
const L = CX - HALF_W * S;
const R = CX + HALF_W * S;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const clampX = (v) => clamp(v, 14, 324);
const clampY = (v) => clamp(v, 14, 462);
const IDLE_MS = 1800; // shorter felt jumpy, longer and nobody notices the arrows

// Hand-drawn arrows around the dot. They show at once, then come back after the dot rests.
function Arrow({ x, y, dir }) {
  const rot = { up: -90, down: 90, left: 180, right: 0 }[dir];
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`nudge ${dir}`}>
        <image href={planArrow} x="-12" y="-12" width="24" height="24" transform={`rotate(${rot})`} />
      </g>
    </g>
  );
}

export default function FloorPlan({ x, z, aisle, onMove }) {
  const svgRef = useRef(null);
  const [idle, setIdle] = useState(true); // on from the start, the timer is only for later moves
  const timer = useRef(null);
  const was = useRef(null); // last x,z, so the first render keeps the arrows up
  const restart = useCallback(() => {
    setIdle(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIdle(true), IDLE_MS);
  }, []);
  useEffect(() => {
    const prev = was.current;
    was.current = { x, z };
    if (!prev || (prev.x === x && prev.z === z)) return;
    restart();
    return () => clearTimeout(timer.current);
  }, [x, z, restart]);
  // keep the dot inside the room: 4 to 16 m back, 5.5 m either side
  const apply = (fn) =>
    onMove((prev) => {
      const next = fn(prev);
      return { x: aisle ? 0 : clamp(next.x, -5.5, 5.5), z: clamp(next.z, 4, 16) };
    });
  const grab = useGrab(
    svgRef,
    (px, py) => apply(() => ({ x: (px - CX) / S, z: (py - TOPY) / S })),
    (dx, dy) => apply((p) => ({ x: p.x + dx * 0.25, z: p.z + dy * 0.1 })),
  );
  const gx = CX + x * S;
  const gy = TOPY + z * S;
  return (
    <svg
      ref={svgRef}
      className="plan"
      viewBox="0 0 340 480"
      onPointerDownCapture={() => {
        clearTimeout(timer.current);
        setIdle(false);
      }}
      onPointerUpCapture={restart}
      onPointerCancelCapture={restart}
    >
      <text x={CX} y="20" textAnchor="middle">
        {copy.plan.screen}
      </text>
      <image href={planSeats} x="0" y="0" width="340" height="480" />
      {aisle && <image href={planAisle} x="0" y="0" width="340" height="480" />}
      <Triangle points={[[gx, gy], [L, TOPY], [R, TOPY]]} href={triangleCyan} opacity="0.16" />
      <DashesPath
        x1={L}
        y1={TOPY}
        mx={gx}
        my={gy}
        x2={R}
        y2={TOPY}
        width="2"
        href={solidCyan}
        dash={6}
        gap={5}
      />
      <image href={planBar} x="0" y="0" width="340" height="480" />
      <g
        className="grab"
        tabIndex={0}
        role="button"
        aria-label={copy.plan.you}
        transform={`translate(${gx} ${gy})`}
        {...grab}
      >
        <circle r="24" fill="transparent" />
        <image href={planYou} x="-22" y="-22" width="44" height="44" />
        <image className="ring-focus" href={planYouFocus} x="-22" y="-22" width="44" height="44" />
      </g>
      {/* arrows start on, then hide while the dot moves and come back when it rests */}
      {idle && (
        <g aria-hidden="true">
          {aisle ? (
            <>
              <Arrow x={clampX(gx)} y={clampY(gy - 27)} dir="up" />
              <Arrow x={clampX(gx)} y={clampY(gy + 27)} dir="down" />
            </>
          ) : (
            <>
              <Arrow x={clampX(gx - 27)} y={clampY(gy)} dir="left" />
              <Arrow x={clampX(gx + 27)} y={clampY(gy)} dir="right" />
            </>
          )}
        </g>
      )}
    </svg>
  );
}
