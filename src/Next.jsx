// The button that takes the reader on once a task is done.
// used to be an <a href="#">, button is better for the keyboard
export default function Next({ onClick, children, elRef }) {
  return (
    <p className="next" ref={elRef}>
      <button type="button" className="btn" onClick={onClick}>
        {children}
      </button>
    </p>
  );
}
