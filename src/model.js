// The room and the math. Distances are in metres, angles in degrees.
// x = metres from the centre line, z = metres from the screen.

export const SCREEN_W = 9.6; // flat screen width (2.39:1 scope)
export const SCREEN_H = SCREEN_W / 2.39;
export const HALF_W = SCREEN_W / 2;
export const ROWS = 8;
export const HALF_COLS = 9; // 19 seats per row: -9 to 9, 0 is the centre
export const ROW_GAP = 1.2; // distance between rows
export const SEAT_GAP = 0.55; // distance between seats
const FIRST_ROW_D = 5.8; // 0.6 x screen width, UNIC's minimum
export const TARGET_DEG = 45;

const DEG = 180 / Math.PI;

// The palette. Keep in sync with styles.css and DESIGN.md.
export const PALETTE = {
  ink: '#333333',
  white: '#FFFFFF',
  cyan: '#22B5C9',
  muted: '#666666',
  panel: '#FFF8E1',
  sky: '#BFEAF1',
  yellow: '#FFD34D',
  gold: '#FFC53D',
  red: '#EF6A5A',
  green: '#2E9E55',
  paleGreen: '#A9DCAE',
  taken: '#CCCCCC',
  aisle: '#E0A100',
  dark: '#231A2E',
  floor: '#E4DED2', // these three only show up in the canvas view
  wall: '#F3F1EC',
  sideWall: '#FBFAF6',
};

export function rowDistance(row) {
  return FIRST_ROW_D + (row - 1) * ROW_GAP;
}

function seatOffset(col) {
  return col * SEAT_GAP;
}

// Viewing angle of a screen w metres wide from z metres away, x metres off the centre line.
export function fill(x, z, w = SCREEN_W) {
  return (Math.atan((w / 2 + x) / z) + Math.atan((w / 2 - x) / z)) * DEG;
}

// Off-centre angle: between straight ahead and the line to the screen centre.
export function offAngle(x, z) {
  return Math.atan(Math.abs(x) / z) * DEG;
}

// Near end looks this many times as big as the far end.
export function lopsided(x, z) {
  return Math.hypot(HALF_W + Math.abs(x), z) / Math.hypot(HALF_W - Math.abs(x), z);
}

// Seat score, 0 to 100: closeness to 45 degrees times closeness to the centre line.
export function score(x, z) {
  return 100 * Math.max(0, 1 - Math.abs(fill(x, z) - TARGET_DEG) / TARGET_DEG) * Math.max(0, 1 - offAngle(x, z) / TARGET_DEG);
}

export function heatColor(value) {
  if (value >= 90) return PALETTE.green;
  if (value >= 75) return PALETTE.paleGreen;
  if (value >= 50) return PALETTE.yellow; // 90 and 75 cutoffs were tuned by eye
  return PALETTE.red;
}

export function fillWord(v) {
  if (v < 36) return 'small';
  if (v <= 55) return 'great'; // 55 is where 43-47 plus a bit of slack lands
  if (v <= 80) return 'wide';
  return 'tooClose';
}

export function offWord(v) {
  if (v < 0.5) return 'centred';
  if (v <= 35) return 'good';
  if (v <= 45) return 'edge';
  return 'far';
}

// Seats already sold on the seat map. About half the room.
const BOOKED_TOTAL = 76; // half of 152

// Fixed seats: the ideal centre seat and three neighbours are sold,
// so the best free seat is always row 6, one seat right of centre.
const MUST_BOOK = [
  [6, 0],
  [6, -1],
  [5, 0],
  [7, 0],
];
const MUST_FREE = [
  [6, 1],
  [6, 2],
  [6, -2],
  [5, 1],
  [5, -1],
  [7, 1],
  [7, -1],
  [8, 0],
];

function seeded(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 1831565813) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Booked seats, in small groups like real bookings. Seeded, so it never changes.
// Tried a few seeds, 20261227 leaves the gap around row 6 intact.
function buildBooked() {
  const rand = seeded(20261227);
  const grid = Array.from({ length: ROWS }, () => Array(2 * HALF_COLS + 1).fill(false));
  const free = new Set(MUST_FREE.map(([r, c]) => `${r}:${c}`));
  const sell = (r, c) => {
    if (r < 1 || r > ROWS || c < -HALF_COLS || c > HALF_COLS) return false;
    if (grid[r - 1][c + HALF_COLS] || free.has(`${r}:${c}`)) return false;
    grid[r - 1][c + HALF_COLS] = true;
    return true;
  };
  let count = 0;
  for (const [r, c] of MUST_BOOK) if (sell(r, c)) count++;
  let guard = 0; // the loop could spin forever without this
  while (count < BOOKED_TOTAL && guard++ < 4000) {
    const r = 1 + Math.floor(rand() * ROWS);
    const c = -HALF_COLS + Math.floor(rand() * (2 * HALF_COLS + 1));
    const size = 1 + Math.floor(rand() * 3.5);
    const dir = rand() < 0.5 ? -1 : 1;
    for (let i = 0; i < size && count < BOOKED_TOTAL; i++) {
      if (sell(r, c + dir * i)) count++;
    }
  }
  return grid;
}

// The best free seat: the open seat with the highest score.
function bestAvailable(booked) {
  let best = null;
  let top = -1;
  for (let row = 1; row <= ROWS; row++) {
    for (let col = -HALF_COLS; col <= HALF_COLS; col++) {
      if (booked[row - 1][col + HALF_COLS]) continue;
      const value = score(seatOffset(col), rowDistance(row));
      if (value > top + 1e-9) { // 1e-9 because floats
        top = value;
        best = { row, col };
      }
    }
  }
  return best;
}

export const BOOKED = buildBooked();
export const BEST = bestAvailable(BOOKED); // best free seat: row 6, one seat right of centre
