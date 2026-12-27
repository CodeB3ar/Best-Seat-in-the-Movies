// Text with **bold** parts. The markers live in src/copy.js.
// only bold for now, don't add links or anything fancier here
export default function Rich({ text }) {
  // split keeps the ** chunks, odd indexes are the bold ones
  // 👈 non-greedy, otherwise two bolds on one line would merge
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}
