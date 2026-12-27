import { useEffect, useRef, useState } from 'react';
import Doodle from './Doodle.jsx';
import Next from './Next.jsx';
import Rich from './Rich.jsx';
import { useGrab } from './drag.js';
import { scrollTo } from './scroll.js';
import { copy } from './copy.js';
import { fill } from './model.js';
import coverBase from './assets/art/cover-base.png';
import coverHandle from './assets/art/cover-handle.png';
import coverRing from './assets/art/cover-ring.png';
import coverRingFocus from './assets/art/cover-ring-focus.png';
import eyeBlue from './assets/art/eye-blue.png';
import solidInk from './assets/art/solid-ink.png';
import solidRed from './assets/art/solid-red.png';

// The Screen: guess which screen looks bigger, then drag the small screen
// until it covers the big one from your seat.
const K = 29; // pixels per metre
const EX = 45; // the eye
const EY = 165;
const BX = EX + 18 * K; // the 12 m screen sits 18 m away

const clampD = (v) => Math.round(Math.min(18, Math.max(4, v)) * 10) / 10;
// 2.4 is the screen aspect rounded, close enough at this size
const box = (w) => ({ x: 320 - w / 2, y: 75 - w / 4.8, width: w, height: w / 2.4 });

const BETS = [
  ['big', copy.screen.bets.big],
  ['small', copy.screen.bets.small],
  ['same', copy.screen.bets.same],
];

export default function ScreenTest({ onProgress, onNext, nextLabel }) {
  const [bet, setBet] = useState(null);
  const [covD, setCovD] = useState(14);
  const [solved, setSolved] = useState(false);
  const svgRef = useRef(null);
  const testRef = useRef(null);

  const match = Math.abs(covD - 9) <= 0.25; // 0.25 m is close enough, 0.1 was too picky
  // 900 is just a wide scale for the eye strip; 300 was the old fixed outline
  const bw = (6 / 18) * 900;
  const sw = (3 / covD) * 900;
  const red = box(sw);

  useEffect(() => {
    if (match) setSolved(true);
  }, [match]);

  // Bring the test into view as soon as the guess is locked.
  useEffect(() => {
    if (bet !== null) scrollTo(testRef.current, 'center');
  }, [bet]);

  // Keep the test and its Next button centered once the screens match.
  useEffect(() => {
    if (solved) scrollTo(testRef.current, 'center');
  }, [solved]);

  // Tell the checklist what is done.
  useEffect(() => {
    onProgress([bet !== null, solved]);
  }, [bet, solved, onProgress]);

  const grab = useGrab(
    svgRef,
    (px) => setCovD(clampD((px - EX) / K)),
    (dx, dy) => setCovD((d) => clampD(d + (dx - dy) * 0.25)),
  );

  const eyeAlt = match
    ? copy.screen.eyesAlt.match
    : sw > bw
      ? copy.screen.eyesAlt.big
      : copy.screen.eyesAlt.small;

  const say = match
    ? copy.screen.fits(bet === 'same', fill(0, 18, 12).toFixed(1))
    : solved
      ? copy.screen.again
      : sw > bw
        ? copy.screen.bigger
        : copy.screen.smaller;

  return (
    <section id="guess">
      <Doodle name="guess" />
      <h2>{copy.screen.title}</h2>
      <p className="puzzle">
        <Rich text={copy.screen.puzzle} />
      </p>
      <p className="center">
        <b>{copy.screen.question}</b>
      </p>
      <div className="row" role="group" aria-label={copy.screen.answerLabel}>
        {BETS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className="btn"
            aria-pressed={bet === id}
            disabled={bet !== null && bet !== id}
            onClick={() => setBet(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {bet !== null && (
        <div className="check" ref={testRef}>
          <p>
            <Rich text={copy.screen.check} />
          </p>
          <svg ref={svgRef} className="dia" viewBox="0 0 640 330">
            <image href={coverBase} x="0" y="0" width="640" height="330" />
            <text x={BX - 14} y="22" textAnchor="end">
              {copy.screen.coverBig}
            </text>
            <text x={EX} y={EY + 40} textAnchor="middle">
              {copy.screen.coverYou}
            </text>
            <g
              className="grab"
              tabIndex={0}
              role="slider"
              aria-label={copy.screen.coverAria}
              aria-valuemin="4"
              aria-valuemax="18"
              aria-valuenow={covD.toFixed(1)}
              transform={`translate(${EX + covD * K} ${EY})`}
              {...grab}
            >
              <rect x="-28" y="-100" width="56" height="200" fill="transparent" />
              <image href={coverHandle} x="-12" y="-87" width="24" height="174" />
              <image className="ring" href={coverRing} x="-22" y="-22" width="44" height="44" />
              <image className="ring-focus" href={coverRingFocus} x="-22" y="-22" width="44" height="44" />
              <text textAnchor="middle" y="5">
                ↔
              </text>
              {/* 👈 shifts the label left when the handle gets near the right edge */}
              <text
                className="lab"
                textAnchor="middle"
                y="110"
                x={Math.min(0, 450 - (EX + covD * K))}
              >
                {copy.screen.coverLabel(covD.toFixed(1))}
              </text>
            </g>
          </svg>

          {/* eyes strip <-- blue is the real 12 m screen at 18 m, red is the 6 m one */}
          <h3>{copy.screen.eyesTitle}</h3>
          <svg className="dia" viewBox="0 0 640 150" role="img" aria-label={eyeAlt}>
            <g opacity="0.65">
              <image
                href={solidRed}
                x={red.x}
                y={red.y}
                width={red.width}
                height={red.height}
                preserveAspectRatio="none"
              />
              <image href={solidInk} x={red.x} y={red.y} width={red.width} height="3" preserveAspectRatio="none" />
              <image
                href={solidInk}
                x={red.x}
                y={red.y + red.height - 3}
                width={red.width}
                height="3"
                preserveAspectRatio="none"
              />
              <image href={solidInk} x={red.x} y={red.y} width="3" height={red.height} preserveAspectRatio="none" />
              <image
                href={solidInk}
                x={red.x + red.width - 3}
                y={red.y}
                width="3"
                height={red.height}
                preserveAspectRatio="none"
              />
            </g>
            <image href={eyeBlue} x="0" y="0" width="640" height="150" />
          </svg>
          <p className={`status${match ? ' win' : ''}`} role="status">
            {say}
          </p>
          {solved && <Next onClick={onNext}>{nextLabel}</Next>}
        </div>
      )}
    </section>
  );
}
