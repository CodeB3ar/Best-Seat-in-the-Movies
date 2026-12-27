import { useEffect, useState } from 'react';
import Next from './Next.jsx';
import Rich from './Rich.jsx';
import { copy } from './copy.js';
import { HALF_W, PALETTE, fill, rowDistance } from './model.js';
import introBase from './assets/art/intro-base.png';
import introBar from './assets/art/intro-bar.png';
import introScreenHi from './assets/art/intro-screen-hi.png';
import wedgeFront from './assets/art/intro-wedge-front.png';
import wedgeFrontOn from './assets/art/intro-wedge-front-on.png';
import wedgeMiddle from './assets/art/intro-wedge-middle.png';
import wedgeMiddleOn from './assets/art/intro-wedge-middle-on.png';
import wedgeBack from './assets/art/intro-wedge-back.png';
import wedgeBackOn from './assets/art/intro-wedge-back-on.png';
import seatsFront from './assets/art/intro-seats-front.png';
import seatsFrontOn from './assets/art/intro-seats-front-on.png';
import seatsMiddle from './assets/art/intro-seats-middle.png';
import seatsMiddleOn from './assets/art/intro-seats-middle-on.png';
import seatsBack from './assets/art/intro-seats-back.png';
import seatsBackOn from './assets/art/intro-seats-back-on.png';

// A cinema from above. Rows appear one at a time: front, then middle, then back.
const CX = 320;
const S = 16.5; // pixels per metre, 16 was too cramped on phones
const TOP = 46; // bottom edge of the screen bar: distances start here
const L = CX - HALF_W * S;
const R = CX + HALF_W * S;

const IMG = {
  front: { wedge: [wedgeFront, wedgeFrontOn], seats: [seatsFront, seatsFrontOn] },
  middle: { wedge: [wedgeMiddle, wedgeMiddleOn], seats: [seatsMiddle, seatsMiddleOn] },
  back: { wedge: [wedgeBack, wedgeBackOn], seats: [seatsBack, seatsBackOn] },
};

const P = copy.intro.parts;
// P.screen.text is a plain string, the row texts are functions of the angle

const ROWS = [
  { id: 'front', row: 1, name: P.front.name, text: P.front.text, hit: { y: 72, h: 114 } },
  { id: 'middle', row: 6, name: P.middle.name, text: P.middle.text, hit: { y: 186, h: 74 } },
  { id: 'back', row: 8, name: P.back.name, text: P.back.text, hit: { y: 260, h: 40 } },
].map((r) => {
  const deg = fill(0, rowDistance(r.row));
  return {
    ...r,
    y: TOP + rowDistance(r.row) * S,
    label: `${deg.toFixed(0)}°`,
    text: r.text(deg.toFixed(0)),
  };
});

const PARTS = [
  {
    id: 'screen',
    name: P.screen.name,
    text: P.screen.text,
    x: L - 14,
    y: 20,
    w: R - L + 28,
    h: 50,
  },
  ...ROWS.map((r) => ({ id: r.id, name: r.name, text: r.text, x: CX - 48, y: r.hit.y, w: 192, h: r.hit.h })),
];

export default function Intro({ onProgress, onNext, nextLabel }) {
  const [active, setActive] = useState(null);
  const [stage, setStage] = useState(0); // how many rows the reader has looked at, in order
  const part = PARTS.find((p) => p.id === active);
  const shown = ROWS.slice(0, stage + 1);
  const done = stage >= ROWS.length;
  const live = PARTS.filter((p) => p.id === 'screen' || shown.some((r) => r.id === p.id));

  // hit boxes are rough on purpose, fingers are bigger than pointers
  const pick = (id) => {
    setActive(id);
    if (!done && ROWS[stage].id === id) setStage(stage + 1);
  };

  // Tell the checklist which rows have been looked at.
  useEffect(() => {
    onProgress([stage >= 1, stage >= 2, stage >= 3]);
  }, [stage, onProgress]);

  return (
    <section id="intro">
      <p>
        <Rich text={copy.intro.text} />
      </p>
      <svg className="dia intro-map" viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice">
        <g filter="url(#wobble)">
          <image href={introBase} x="0" y="0" width="640" height="300" />
          <text x={CX} y="25" textAnchor="middle">
            {copy.plan.screen}
          </text>
          {shown.map((r) => (
            <g key={r.id} className="row-in">
              <image
                href={active === r.id ? IMG[r.id].wedge[1] : IMG[r.id].wedge[0]}
                x="0"
                y="0"
                width="640"
                height="300"
              />
            </g>
          ))}
          <image href={introBar} x="0" y="0" width="640" height="300" />
          {shown.map((r) => (
            <g key={r.id} className="row-in">
              <image
                href={active === r.id ? IMG[r.id].seats[1] : IMG[r.id].seats[0]}
                x="0"
                y="0"
                width="640"
                height="300"
              />
            </g>
          ))}
          {shown.map((r) => (
            <text
              key={r.id}
              className="row-in"
              x={CX + 42}
              y={r.y + 5}
              style={{ fill: active === r.id ? PALETTE.ink : PALETTE.muted }}
            >
              {r.label}
            </text>
          ))}
          {active === 'screen' && <image href={introScreenHi} x="0" y="0" width="640" height="300" />}
        </g>
        {live.map((p) => (
          <g
            key={p.id}
            className="part"
            tabIndex={0}
            role="button"
            aria-label={p.name}
            onMouseEnter={() => pick(p.id)}
            onFocus={() => pick(p.id)}
            onClick={() => pick(p.id)}
          >
            <rect className="hit" x={p.x} y={p.y} width={p.w} height={p.h} rx="8" />
          </g>
        ))}
      </svg>
      <p id="partText" role="status">
        {part ? (
          <>
            <b>{part.name}.</b> {part.text}
          </>
        ) : (
          copy.intro.tap
        )}
      </p>
      {/* all three rows seen, time for the next page */}
      {done ? (
        <Next onClick={onNext}>{nextLabel}</Next>
      ) : (
        <p className="hint guide" role="status">
          {copy.intro.guide[stage]}
        </p>
      )}
    </section>
  );
}
