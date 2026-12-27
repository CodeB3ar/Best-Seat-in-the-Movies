import { useCallback, useEffect, useRef, useState } from 'react';
import Intro from './Intro.jsx';
import ScreenTest from './ScreenTest.jsx';
import Distance from './Distance.jsx';
import Sides from './Sides.jsx';
import Maths from './Maths.jsx';
import Rule from './Rule.jsx';
import Booking from './Booking.jsx';
import Checklist from './Checklist.jsx';
import Strip from './Strip.jsx';
import { copy } from './copy.js';

// The content pages, in order. Stage 0 is the main title screen.
// Don't reorder these, the stage numbers are hardcoded below.
const SECTIONS = ['intro', 'guess', 'distance', 'sides', 'maths', 'rule', 'book'];

// This demo copy starts part-way through, with 8 of the 15 objectives done (53%).
const START_STAGE = 4; // The Sides
const START_PROGRESS = {
  intro: [true, true, true],
  guess: [true, true],
  distance: [true],
  sides: [true, true],
};

export default function App() {
  const [stage, setStage] = useState(START_STAGE);
  const [progress, setProgress] = useState(START_PROGRESS);
  const panelRef = useRef(null);

  // Keep the latest checklist state for the section that is open.
  const report = useCallback((id, flags) => {
    setProgress((p) => {
      const old = p[id] || [];
      if (old.length === flags.length && old.every((v, i) => v === flags[i])) return p;
      return { ...p, [id]: flags };
    });
  }, []);

  // Start each new section at the top of the panel and put focus there.
  useEffect(() => {
    if (!panelRef.current) return;
    panelRef.current.scrollTop = 0;
    // preventScroll or the browser jumps to the panel before we reset it
    panelRef.current.focus({ preventScroll: true });
  }, [stage]);

  const id = stage > 0 ? SECTIONS[stage - 1] : null;
  const items = id
    ? copy.objectives[id].map((text, i) => ({ text, done: !!(progress[id] && progress[id][i]) }))
    : [];
  const totalObjectives = SECTIONS.reduce((n, key) => n + copy.objectives[key].length, 0);
  const doneObjectives = Object.values(progress).reduce(
    (n, flags) => n + flags.filter(Boolean).length,
    0,
  );
  const overall = Math.round((doneObjectives / totalObjectives) * 100);

  const sections = {
    intro: (
      <Intro
        onProgress={(f) => report('intro', f)}
        onNext={() => setStage(2)}
        nextLabel={copy.next.screen}
      />
    ),
    guess: (
      <ScreenTest
        onProgress={(f) => report('guess', f)}
        onNext={() => setStage(3)}
        nextLabel={copy.next.distance}
      />
    ),
    distance: (
      <Distance
        onProgress={(f) => report('distance', f)}
        onNext={() => setStage(4)}
        nextLabel={copy.next.sides}
      />
    ),
    sides: (
      <Sides
        onProgress={(f) => report('sides', f)}
        onNext={() => setStage(5)}
        nextLabel={copy.next.maths}
      />
    ),
    maths: (
      <Maths
        onProgress={(f) => report('maths', f)}
        onNext={() => setStage(6)}
        nextLabel={copy.next.rule}
      />
    ),
    rule: (
      <Rule
        onNext={() => {
          report('rule', [true]);
          setStage(7);
        }}
        nextLabel={copy.next.book}
      />
    ),
    book: <Booking onProgress={(f) => report('book', f)} />,
  };

  return (
    <>
      {/* Wobbly hand-drawn line filters, used by the drawings and the seat map. */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="wobble">
          <feTurbulence baseFrequency=".03" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="3" />
        </filter>
        <filter id="wobble-soft">
          <feTurbulence baseFrequency=".03" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="1.6" />
        </filter>
      </svg>

      {stage === 0 ? (
        <div className="title-screen">
          <div className="title-inner">
            <header>
              <h1>{copy.title}</h1>
              <p className="center">{copy.header.sub}</p>
              <Strip />
            </header>
            <p className="start">
              <button
                type="button"
                className="btn play-btn"
                onClick={() => setStage(1)}
              >
                {copy.play}
              </button>
            </p>
            <details className="credits">
              <summary>{copy.footer.details}</summary>
              <p>{copy.footer.credit}</p>
              <p>{copy.footer.model}</p>
            </details>
          </div>
        </div>
      ) : (
        <div className="stage">
          <aside className="side">
            <Checklist
              title={copy.objectives.title}
              step={copy.objectives.step(stage, SECTIONS.length)}
              progress={overall}
              progressLabel={copy.objectives.progress(overall)}
              items={items}
            />
          </aside>
          <div className="panel" ref={panelRef} tabIndex={-1}>
            {sections[id]}
          </div>
        </div>
      )}
    </>
  );
}
