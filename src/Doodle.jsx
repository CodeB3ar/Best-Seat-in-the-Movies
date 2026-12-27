import book from './assets/art/doodle-book.png';
import distance from './assets/art/doodle-distance.png';
import guess from './assets/art/doodle-guess.png';
import maths from './assets/art/doodle-maths.png';
import rule from './assets/art/doodle-rule.png';
import sides from './assets/art/doodle-sides.png';

// A small doodle above each section title, one PNG each.
const ART = { guess, distance, sides, maths, rule, book };

export default function Doodle({ name }) {
  return <img className="doodle" src={ART[name]} alt="" aria-hidden="true" />;
}
