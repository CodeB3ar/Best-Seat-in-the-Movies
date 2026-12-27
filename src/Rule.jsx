import Doodle from './Doodle.jsx';
import Next from './Next.jsx';
import { copy } from './copy.js';
import ruler from './assets/art/ruler.png';

// Is 45° a rule? A short read: the ruler and who sets real cinema viewing angles.
const R = copy.rule;

export default function Rule({ onNext, nextLabel }) {
  return (
    <section id="rule">
      <Doodle name="rule" />
      <h2>{R.title}</h2>
      <img className="ruler" src={ruler} alt={R.ruler.alt} />
      <p>{R.intro}</p>
      <ul className="orgs">
        {R.orgs.map((o) => (
          <li key={o.name}>
            <a href={o.href} target="_blank" rel="noopener">
              {o.name}
            </a>{' '}
            {o.text}
          </li>
        ))}
      </ul>
      <Next onClick={onNext}>{nextLabel}</Next>
    </section>
  );
}
