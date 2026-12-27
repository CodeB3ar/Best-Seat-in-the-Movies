// The side card that shows the current objectives and ticks them off.
// :D
export default function Checklist({ title, step, items }) {
  // first item that isn't done gets bold; findIndex gives -1 when all are done
  const now = items.findIndex((o) => !o.done);
  return (
    <div className="checklist">
      {step && <p className="step">{step}</p>}
      <h2>{title}</h2>
      <ul>
        {items.map((o, i) => (
          <li key={i} className={`obj${o.done ? ' done' : ''}${i === now ? ' now' : ''}`}>
            <span className="tick" aria-hidden="true">
              {o.done ? '✓' : ''}
            </span>
            <span className="txt">
              {o.text}
              {o.done && <span className="sr-only"> (done)</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
