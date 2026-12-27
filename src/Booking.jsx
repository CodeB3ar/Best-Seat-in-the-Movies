import { Fragment, useEffect, useRef, useState } from 'react';
import Doodle from './Doodle.jsx';
import ViewCanvas from './ViewCanvas.jsx';
import { scrollTo } from './scroll.js';
import { chair } from './art.js';
import seatBar from './assets/art/seatbar.png';
import { copy } from './copy.js';
import {
  BEST,
  BOOKED,
  HALF_COLS,
  PALETTE,
  ROWS,
  SEAT_GAP,
  fill,
  fillWord,
  heatColor,
  lopsided,
  offAngle,
  offWord,
  rowDistance,
  score,
} from './model.js';

const COLS = HALF_COLS * 2 + 1;

const Swatch = ({ color, head = false, label }) => (
  <em>
    <s className="seat" style={{ backgroundImage: chair(color, head) }} />
    {label}
  </em>
);

function Legend({ revealed }) {
  const L = copy.book.legend;
  return revealed ? (
    <>
      <Swatch color={PALETTE.green} label={L.h3} />
      <Swatch color={PALETTE.paleGreen} label={L.h2} />
      <Swatch color={PALETTE.yellow} label={L.h1} />
      <Swatch color={PALETTE.red} label={L.h0} />
      <Swatch color={PALETTE.taken} head label={L.taken} />
      <em>{L.best}</em>
    </>
  ) : (
    <>
      <Swatch color={PALETTE.white} label={L.free} />
      <Swatch color={PALETTE.taken} head label={L.taken} />
      <Swatch color={PALETTE.cyan} label={L.mine} />
    </>
  );
}

function Ticket({ pick }) {
  const T = copy.book.ticket;
  const x = pick.c * SEAT_GAP;
  const z = rowDistance(pick.r);
  const sc = Math.round(score(x, z));
  const t = fill(x, z);
  const o = offAngle(x, z);
  const e = lopsided(x, z);
  return (
    <div className="ticket" aria-live="polite">
      <h3 className="ticket-title">{T.admit}</h3>
      <p className="ticket-seat">{copy.book.seatLabel(pick.r, pick.c)}</p>
      <div className="ticket-line" aria-hidden="true" />
      <dl>
        <dt>{T.score}</dt>
        <dd className="ticket-score">
          <span className="score">{sc}</span> {T.outOf}
        </dd>
        <dt>{T.fills}</dt>
        <dd>
          {t.toFixed(1)}°, {T.fillsWords[fillWord(t)]}
        </dd>
        <dt>{T.off}</dt>
        <dd>
          {o.toFixed(1)}°, {T.offWords[offWord(o)]}
        </dd>
        <dt>{T.ratio}</dt>
        <dd>
          {e.toFixed(2)}
          {T.ratioEnd}
        </dd>
      </dl>
    </div>
  );
}

export default function Booking({ onProgress }) {
  const [pick, setPick] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const gridRef = useRef(null);
  const actionsRef = useRef(null);
  const firstPick = useRef(true);

  // Tell the checklist what is done.
  useEffect(() => {
    onProgress([!!pick, revealed]);
  }, [pick, revealed, onProgress]);

  // Show the booking buttons after the first pick, and the whole ticket after booking.
  // hmm the ticket pops in below the button, scrolling keeps it in view on phones
  useEffect(() => {
    if (revealed) scrollTo(actionsRef.current, 'center');
  }, [revealed]);

  useEffect(() => {
    if (pick && firstPick.current) {
      firstPick.current = false;
      scrollTo(actionsRef.current, 'center');
    } else if (!pick) {
      firstPick.current = true;
    }
  }, [pick]);

  const reset = () => {
    setPick(null);
    setRevealed(false);
  };

  // Arrow keys hop to the next free seat in that direction.
  const onSeatKey = (e, row, col) => {
    let dr = 0;
    let dc = 0;
    if (e.key === 'ArrowLeft') dc = -1;
    else if (e.key === 'ArrowRight') dc = 1;
    else if (e.key === 'ArrowUp') dr = -1; // 👈 row 1 is by the screen
    else if (e.key === 'ArrowDown') dr = 1;
    else return;
    e.preventDefault();
    let r = row + dr;
    let c = col + dc;
    // don't touch, finally works
    while (r >= 1 && r <= ROWS && c >= -HALF_COLS && c <= HALF_COLS) {
      if (!BOOKED[r - 1][c + HALF_COLS]) {
        gridRef.current?.querySelector(`[data-seat="${r}:${c}"]`)?.focus();
        return;
      }
      r += dr;
      c += dc;
    }
  };

  return (
    <section id="book">
      <Doodle name="book" />
      <h2>{copy.book.title}</h2>
      <p>{copy.book.intro}</p>
      <div>
        <div>
          <div className="view book-view">
            {/* row 6 centre before anything is picked */}
            <ViewCanvas x={pick ? pick.c * SEAT_GAP : 0} z={pick ? rowDistance(pick.r) : rowDistance(6)} />
          </div>
          <img className="bar" src={seatBar} alt="" aria-hidden="true" />
          <div className="seats">
            <div className="grid" ref={gridRef} role="group" aria-label={copy.book.gridLabel}>
              {Array.from({ length: ROWS }, (_, ri) => {
                const r = ri + 1;
                return (
                  <Fragment key={r}>
                    <i aria-hidden="true">{r}</i>
                    {Array.from({ length: COLS }, (_, ci) => {
                      const c = ci - HALF_COLS;
                      const taken = BOOKED[ri][ci];
                      const selected = !!pick && pick.r === r && pick.c === c;
                      const bestHere = revealed && BEST.row === r && BEST.col === c;
                      const bg = taken
                        ? chair(PALETTE.taken, true)
                        : revealed
                          ? chair(heatColor(score(c * SEAT_GAP, rowDistance(r))))
                          : selected
                            ? chair(PALETTE.cyan)
                            : chair(PALETTE.white);
                      const label =
                        copy.book.seatLabel(r, c) +
                        (taken ? copy.book.takenSuffix : '') +
                        (bestHere ? copy.book.bestSuffix : '');
                      return (
                        <button
                          key={c}
                          type="button"
                          data-seat={`${r}:${c}`}
                          className={`seat${bestHere ? ' best' : ''}${Math.abs(c) > 4 ? ' outer' : ''}`}
                          style={{ backgroundImage: bg }}
                          disabled={taken}
                          aria-pressed={selected}
                          aria-label={label}
                          onClick={() => setPick({ r, c })}
                          onKeyDown={(e) => onSeatKey(e, r, c)}
                        />
                      );
                    })}
                  </Fragment>
                );
              })}
            </div>
          </div>
          <div className="legend">
            <Legend revealed={revealed} />
          </div>
        </div>
        <div className="center" ref={actionsRef}>
          <p className="status" role="status">
            {pick ? copy.book.seatLabel(pick.r, pick.c) : copy.book.pick}
          </p>
          {pick && !revealed && (
            <button type="button" className="btn" onClick={() => setRevealed(true)}>
              {copy.book.book}
            </button>
          )}
          {revealed && pick && <Ticket pick={pick} />}
          {pick && (
            <button type="button" className="btn" onClick={reset}>
              {copy.book.again}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
