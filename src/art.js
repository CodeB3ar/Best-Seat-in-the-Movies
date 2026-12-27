import { copy } from './copy.js';
import {
  BOOKED,
  HALF_COLS,
  HALF_W,
  PALETTE,
  ROWS,
  ROW_GAP,
  SCREEN_H,
  SCREEN_W,
  SEAT_GAP,
  lopsided,
  fill,
  rowDistance,
} from './model.js';
import filmScreen from './assets/art/view-screen.png';
import viewSeat from './assets/art/view-seat.png';
import viewSeatTaken from './assets/art/view-seat-taken.png';
import seatFree from './assets/art/seat-free.png';
import seatPick from './assets/art/seat-pick.png';
import seatRed from './assets/art/seat-red.png';
import seatYellow from './assets/art/seat-yellow.png';
import seatPale from './assets/art/seat-palegreen.png';
import seatGreen from './assets/art/seat-green.png';
import seatTaken from './assets/art/seat-taken.png';
import solidInk from './assets/art/solid-ink.png';

const INK = PALETTE.ink;

// Every picture is a PNG. These load once and wake the view when they arrive.
const artListeners = new Set();
function load(url) {
  const img = new Image();
  img.addEventListener('load', () => artListeners.forEach((fn) => fn()));
  img.src = url;
  return img;
}
export function onArtLoad(fn) {
  artListeners.add(fn);
  return () => artListeners.delete(fn);
}

const IMG = {
  screen: load(filmScreen),
  seat: load(viewSeat),
  seatTaken: load(viewSeatTaken),
  ink: load(solidInk),
};
const ready = (img) => img.complete && img.naturalWidth > 0;

// First-person canvas layer: places the PNG screen, chair sprites and 45° dashes.
// The room shell sits behind it as CSS 3D PNG planes (see ViewCanvas.jsx).
export function drawView(cv, x, z, { frame = false } = {}) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const cw = cv.clientWidth;
  const ch = cv.clientHeight;
  if (!cw) return;
  if (cv.width !== Math.round(cw * dpr)) {
    cv.width = Math.round(cw * dpr);
    cv.height = Math.round(ch * dpr);
  }
  const g = cv.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, cw, ch);
  const f = cw / 2;
  const cx = cw / 2;
  const cy = ch * 0.56; // eye level sits a little below the middle, 0.5 looked off
  const yaw = Math.atan2(-x, z);
  const s = Math.sin(yaw);
  const c = Math.cos(yaw);
  const lw = Math.max(1.5, cw / 260);
  const cam = (X, Z) => {
    const dx = X - x;
    const dz = z - Z;
    return [dx * c - dz * s, dx * s + dz * c];
  };
  const pt = (X, Y, Z) => {
    const [a, d] = cam(X, Z);
    return [cx + (f * a) / d, cy - (f * Y) / d, d];
  };
  const y0 = -1.4;
  const y1 = y0 + SCREEN_H;
  const N = 160; // 160 strips is plenty, 80 looked steppy up close
  const sheet = IMG.screen;
  if (ready(sheet)) {
    const sw = sheet.naturalWidth;
    const sh = sheet.naturalHeight;
    for (let i = 0; i < N; i++) {
      const Xa = -HALF_W + (SCREEN_W * i) / N;
      const Xb = Xa + SCREEN_W / N;
      const a = pt(Xa, y1, 0);
      const b = pt(Xb, y1, 0);
      const a0 = pt(Xa, y0, 0);
      const b0 = pt(Xb, y0, 0);
      const top = (a[1] + b[1]) / 2;
      const h = (a0[1] + b0[1]) / 2 - top;
      g.drawImage(sheet, (sw * i) / N, 0, sw / N, sh, a[0], top, b[0] - a[0] + 0.8, h);
    }
  }
  // clip seats against the near plane too, otherwise they pop as you walk past
  for (let r = 1; r <= ROWS; r++) {
    const Z = rowDistance(r);
    if (Z >= z) break;
    const k = (z - Z) / ROW_GAP;
    const Y = -0.28 - 0.3 * k;
    for (let col = -HALF_COLS; col <= HALF_COLS; col++) {
      const X = col * SEAT_GAP;
      const dz = z - Z;
      const d = (X - x) * s + dz * c;
      if (d <= 0.2) continue;
      const a = (X - x) * c - dz * s;
      const px = cx + (f * a) / d;
      const top = cy - (f * (Y - 0.29)) / d;
      const wpx = (0.46 * f) / d;
      const hpx = (0.66 * f) / d;
      const sprite = BOOKED[r - 1][col + HALF_COLS] ? IMG.seatTaken : IMG.seat;
      if (!ready(sprite)) continue;
      g.drawImage(sprite, px - wpx / 2, top, wpx, hpx);
    }
  }
  if (frame) {
    const half = f * Math.tan(22.5 / (180 / Math.PI)); // 22.5° is half of 45
    const top = pt(0, y1, 0)[1];
    const bot = pt(0, y0, 0)[1];
    const pad = 11;
    if (ready(IMG.ink)) {
      // Dashed frame: each dash is a slice of the ink PNG.
      const left = cx - half;
      const right = cx + half;
      const topY = top - pad;
      const botY = bot + pad;
      const th = lw * 1.4;
      const dash = (dx, dy, dw, dh) => g.drawImage(IMG.ink, dx, dy, dw, dh);
      for (let dx = left; dx < right; dx += 17) {
        const dw = Math.min(10, right - dx);
        dash(dx, topY - th / 2, dw, th);
        dash(dx, botY - th / 2, dw, th);
      }
      for (let dy = topY; dy < botY; dy += 17) {
        const dh = Math.min(10, botY - dy);
        dash(left - th / 2, dy, th, dh);
        dash(right - th / 2, dy, th, dh);
      }
    }
    g.fillStyle = INK;
    g.font = '20px "Patrick Hand", cursive';
    g.textAlign = 'center';
    g.fillText('45°', cx, top - pad - 7);
  }
  cv.setAttribute('aria-label', copy.view.label(fill(x, z).toFixed(0), lopsided(x, z).toFixed(2)));
}

// Seat artwork for the seat map: one PNG per chair colour.
// Taken seats use the grey chair with a dark head, so it looks like someone is sitting there.
const CHAIRS = new Map([
  [PALETTE.white, seatFree],
  [PALETTE.cyan, seatPick],
  [PALETTE.red, seatRed],
  [PALETTE.yellow, seatYellow],
  [PALETTE.paleGreen, seatPale],
  [PALETTE.green, seatGreen],
]);

export function chair(color, head = false) {
  const url = head ? seatTaken : CHAIRS.get(color) || seatFree;
  return `url("${url}")`;
}
