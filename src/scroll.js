// The nearest box that scrolls up and down, or null for the whole page.
function scroller(el) {
  let n = el.parentElement;
  while (n) {
    const s = getComputedStyle(n);
    if (/(auto|scroll)/.test(s.overflowY)) return n;
    n = n.parentElement;
  }
  return null;
}

// Scroll a block into view. Center it when it fits the scroll box; otherwise line its top up.
// Jump at once when the reader prefers less motion or the page is hidden.
// 24px is the breathing room, 0 felt cramped against the border
export function scrollTo(el, block = 'center') {
  if (!el) return;
  let where = block;
  if (block === 'center') {
    const box = scroller(el);
    const room = box ? box.clientHeight : window.innerHeight;
    if (el.getBoundingClientRect().height > room - 24) where = 'start';
  }
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.hidden;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: where });
}
