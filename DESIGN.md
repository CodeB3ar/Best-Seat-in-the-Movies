---
version: alpha
name: Best Seat in the Movies
description: "Hand-drawn explorable: a title screen with a Play button and credits, then a cinema from above and six tasks, one at a time beside an objectives checklist (left on desktop, docked at the bottom on phones). White paper, ink outlines, flat colour, a slight wobble on the drawings, Patrick Hand headings and Lato body text."

colors:
  primary: "#333333"
  ink: "#333333"
  paper: "#FFFFFF"
  cyan: "#22B5C9"
  link: "#0B7D8F"
  win: "#1B7A3D"
  muted: "#666666"
  dark: "#231A2E"
  panel: "#FFF8E1"
  sky: "#BFEAF1"
  yellow: "#FFD34D"
  gold: "#FFC53D"
  red: "#EF6A5A"
  green: "#2E9E55"
  pale: "#A9DCAE"
  taken: "#CCCCCC"
  aisle: "#E0A100"

typography:
  title:
    fontFamily: Patrick Hand
    fontSize: 4rem
    fontWeight: 400
    lineHeight: 1.2
  heading:
    fontFamily: Patrick Hand
    fontSize: 2.375rem
    fontWeight: 400
    lineHeight: 1.2
  subhead:
    fontFamily: Patrick Hand
    fontSize: 1.6875rem
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: Lato
    fontSize: 1.1875rem
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: Lato
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.7
  objective:
    fontFamily: Lato
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.4
  guide:
    fontFamily: Lato
    fontSize: 0.9375rem
    fontWeight: 700
    lineHeight: 1.7
  button:
    fontFamily: Patrick Hand
    fontSize: 1.3125rem
    fontWeight: 400
    lineHeight: 1.2
  label:
    fontFamily: Patrick Hand
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.2
  sum:
    fontFamily: Patrick Hand
    fontSize: 1.5rem
    fontWeight: 400
    lineHeight: 1.5
  legend:
    fontFamily: Lato
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.7
  ticket:
    fontFamily: Patrick Hand
    fontSize: 1.3125rem
    fontWeight: 400
    lineHeight: 1.5
  score:
    fontFamily: Patrick Hand
    fontSize: 3.375rem
    fontWeight: 400
    lineHeight: 1.2

rounded:
  button: 14px
  view: 18px
  plan: 22px
  checklist: 22px
  box: 30px
  ticket: 14px
  seat: 4px
  tick: 7px
  bar: 9px
  pill: 999px

spacing:
  xs: 2px
  sm: 6px
  md: 12px
  lg: 18px
  xl: 28px

motion:
  pop:
    duration: 240ms
    timingFunction: ease-out
  row:
    duration: 260ms
    timingFunction: ease-out
  step:
    duration: 120ms
    timingFunction: ease

components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  title:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  heading:
    textColor: "{colors.primary}"
    typography: "{typography.heading}"
  subhead:
    textColor: "{colors.ink}"
    typography: "{typography.subhead}"
  link:
    textColor: "{colors.link}"
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    typography: "{typography.button}"
    padding: 8px
  button-on:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    typography: "{typography.button}"
    padding: 8px
  hint:
    textColor: "{colors.muted}"
    typography: "{typography.body-sm}"
  guide:
    textColor: "{colors.ink}"
    typography: "{typography.guide}"
  readout-value:
    textColor: "{colors.link}"
    typography: "{typography.body}"
  status-win:
    textColor: "{colors.win}"
    typography: "{typography.body}"
  checklist:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.checklist}"
    typography: "{typography.subhead}"
    padding: 14px
  checklist-title:
    textColor: "{colors.ink}"
    typography: "{typography.subhead}"
  objective:
    textColor: "{colors.ink}"
    typography: "{typography.objective}"
  objective-now:
    textColor: "{colors.ink}"
    typography: "{typography.objective}"
  objective-done:
    textColor: "{colors.muted}"
    typography: "{typography.objective}"
  tick:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tick}"
  tick-done:
    backgroundColor: "{colors.pale}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tick}"
  view:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.view}"
  plan:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plan}"
  box:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: 16px
  sum:
    textColor: "{colors.ink}"
    typography: "{typography.sum}"
  legend:
    textColor: "{colors.ink}"
    typography: "{typography.legend}"
  ticket:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ticket}"
    typography: "{typography.ticket}"
    padding: 8px
  score:
    textColor: "{colors.ink}"
    typography: "{typography.score}"
  seat-free:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.seat}"
  seat-taken:
    backgroundColor: "{colors.taken}"
    textColor: "{colors.ink}"
    rounded: "{rounded.seat}"
  seat-you:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.ink}"
    rounded: "{rounded.seat}"
  chair-head:
    backgroundColor: "{colors.dark}"
  heat-great:
    backgroundColor: "{colors.green}"
    rounded: "{rounded.seat}"
  heat-good:
    backgroundColor: "{colors.pale}"
    textColor: "{colors.ink}"
    rounded: "{rounded.seat}"
  heat-poor:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.seat}"
  heat-bad:
    backgroundColor: "{colors.red}"
    rounded: "{rounded.seat}"
  aisle-line:
    backgroundColor: "{colors.aisle}"
    rounded: "{rounded.pill}"
  screen:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
  gizmo:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
---

# Design notes

<!-- working notes, updated whenever something changed. The maths box heights below are from a 390 x 844 phone; measure again if the CSS moves. -->

## How it works

Two views on one page.

The **title screen** fills the first screen on desktop and phones: big handwritten title, one-line subtitle, the doodle film strip, a large **Play ▶** button, and a closed "Credits and model" block. No checklist and no card frame here.

Pressing Play brings up the **content stage**. One page shows at a time and never moves on by itself. The checklist ticks objectives from the page's own state. A page's **Move down** button appears only when its last objective is done; pressing it swaps in the next page and resets the panel to its top. Page order:

1. **The cinema, from above.** Starts with only the front row visible. Hovering, focusing or tapping the front row fades the middle rows in; tapping the middle fades the back row in. Each row has an angle label (79°, 44°, 37°) and the active row turns gold with a solid wedge. A line under the drawing prints the active part's text, with a bold guide line below saying what to tap next ("Start with the front row ↑", "Now tap the middle row ↑", "Now tap the back row ↑"). The checklist lists the three rows and ticks each one as it is viewed. After the back row the guide is replaced by **Move down: The Screen ↓**. Three objectives.
2. **The Screen.** Guess which screen looks bigger, then drag the small screen until it covers the big one. Two objectives.
3. **Distance.** Aim for 45° along the aisle. One objective.
4. **The Sides.** Find a view where one end looks 1.4 times as big as the other, then level the posts with the screen filling 43° to 47°. Two objectives.
5. **The Maths.** Four click-answer questions that build the sum. A wrong answer gives a hint, the yellow dot can be dragged, and the last answer moves the dot to 11.6 m and shows 45°. Four objectives.
6. **Is 45° a rule?** Its own page. A ruler marks SMPTE 30°, THX 36°, target 45° and UNIC 80°, and a list explains who THX, UNIC and SMPTE are, with a link on each name. One objective ("Read who sets the real cinema rules"); the button is **Pick your seat ↓**.
7. **Your Seat.** Pick a free seat and book it to see the heat colors, the star on the best free seat and the ticket. Two objectives.

Credits and the model note sit in the closed "Credits and model" block on the title screen. No separate footer, and no dividers between sections.

## Colours

The values live in `PALETTE` in `src/model.js`, with the ones the stylesheet needs repeated as CSS variables at the top of `styles.css`.

- **Ink (#333333):** all text, all outlines, the checklist card border and tick boxes, the screen bar in the maths drawing, the ruler, the dock's top border.
- **Paper (#FFFFFF):** the page, buttons, free seats, tick boxes, the eye white, the view background, the halo behind drawing labels.
- **Cyan (#22B5C9):** the chosen answer button, the eye pupil, the sight lines and beams in the floor plans and intro, the big screen in the cover test, the blue outline in the eye strip, the film reel, the maths triangle lines, the selected seat, the focus ring, the screen hit-zone tint.
- **Link (#0B7D8F):** links and the bold values in readouts.
- **Win (#1B7A3D):** the green "done" status lines.
- **Muted (#666666):** hints, the inactive angle labels in the intro, done objectives, credit text.
- **Dark (#231A2E):** the heads of taken seats in the chair artwork, and the tiny person on the floor plan.
- **Panel (#FFF8E1):** the checklist card, the mobile checklist dock, the ticket.
- **Sky (#BFEAF1):** the tiny screen doodle, the screen bars in the floor plans and intro, the film sky.
- **Yellow (#FFD34D):** the sun and lamps in the film, seat heat at 50 and up, the popcorn, the ticket doodle.
- **Gold (#FFC53D):** the draggable dots, the active intro row's seats, the maths triangle highlight.
- **Red (#EF6A5A):** seats and the film's two end posts, seats under 50, pilasters, the draggable red screen in the cover test, the sides doodle, the strip seats, the intro seats, the list markers in the Rule section.
- **Green (#2E9E55) and Pale (#A9DCAE):** the film hills, the best-score seats (90+ and 75+), the ruler band, a ticked box fill (pale).
- **Taken (#CCCCCC):** taken seat chairs. Free seats stay white with no head.
- **Aisle (#E0A100):** the dashed aisle line in the Distance floor plan.

## Type

Two fonts: Patrick Hand for titles, headings, checklist title, buttons, SVG labels, sums and the ticket; Lato for paragraphs, objectives, hints, legends and credits.

- Title: Patrick Hand, clamp 42px to 64px, line-height 1.2, centered, 24px top margin.
- Section heading: Patrick Hand 38px, centered (34px at 560px and below). Sub-heading: Patrick Hand 27px, centered. Checklist title: Patrick Hand 28px on desktop, 21px left-aligned in the mobile dock.
- Body: Lato 19px, line-height 1.7; 17px at 560px and below. Bold words in paragraphs are Lato 700.
- Objectives: Lato 16px, line-height 1.4 on desktop; 14px, line-height 1.35 in the mobile dock. The current objective is bold; done objectives are muted with a line through the text.
- Guide line under the intro drawing: Lato 15px bold ink.
- Buttons: Patrick Hand 21px (19px with tighter padding for the maths answers on phones). Readout values are bold, link-coloured and tabular.
- Drawing labels: Patrick Hand 18px in SVG units (20px for the floor plan's "screen" label). At 560px and below, 27px for `.dia` labels and 24px for `.plan` labels because the drawings shrink. Labels over lines or fills (the cover distance, "half: 4.8 m") get a white 6px halo with `paint-order: stroke`. Ruler text is 14px.
- Sum in the maths box: Patrick Hand, clamp 20px to 25px, line-height 1.5; on phones 20px, line-height 1.35.
- Ticket: Patrick Hand 21px, line-height 1.5, score 54px. Legend and hint: 14px and 15px.

## Layout

- **Title screen:** `.title-screen` is at least `100dvh`, a flex column. `.title-inner` uses `margin: auto 0` so the header, Play button and credits center on the screen without clipping when it is short. `header` shares the 700px max width, centered, 20px side padding. The Play button is a `.btn` with `.play-btn` (34px Patrick Hand, 8px × 42px padding) inside a centered `.start` row. The credits block is 560px max, centered, with centered text.
- **Content stage, desktop (above 1000px):** `.stage` is `100dvh` and a CSS grid: 280px checklist column + up to 960px content column, 32px gap, centered, 24px top and bottom padding. Most pages cap at 700px inside the panel; Distance and Sides use the full 960px. `.side` (the checklist) sits centered vertically, with a max height and its own scroll. `.panel` fills the stage height, scrolls vertically when needed, and is a flex column; its single `section` has `margin: auto`, so the page centers vertically when it fits and starts at the top when it is taller.
- **Content stage, mobile and narrow (1000px or less):** the stage becomes a flex column. `.panel` takes the space above; `.side` is a docked bar at the bottom with a 3px ink top border and the panel colour. The checklist loses its card border and uses the compact type sizes; the current task's items make the bar grow and shrink. It scrolls inside if it ever gets taller than 42% of the screen (for example when the credits block is open).
- **Checklist card (desktop):** panel background, 3px ink border with uneven hand-drawn corners, 14px × 16px padding. Items are flex rows with a 22px tick box (white, 2.5px ink border, hand-drawn corners) and 10px gap; ticked boxes fill pale and show an ink ✓.
- **Credits block:** on the title screen under the Play button. A Patrick Hand summary ("Credits and model"), then the author line and model line in 13px muted text.
- Buttons and button rows: 3px ink borders with uneven hand-drawn corner radii, 12px gaps, centered with an 18px bottom margin. Move down button: 14px top margin.
- Drawings: `.dia` fills the panel width (height auto, 14px bottom margin); `.plan` centers at 340px max; `.view` is a 3px bordered frame with a 16:10 canvas at every width.
- Two-column play area (`.play`, used by Distance and Sides): CSS grid, `minmax(0, 1fr)` + 320px column, 24px column gap. The view and the text block sit in the left column; the floor plan sits in the right column spanning both rows. At 720px and below the play area becomes a flex column ordered view, plan, readout, status, hint, with the plan at 230px max.
- The maths box has a dashed 3px border, uneven radii, 24px vertical margins and 20px side padding. On phones it uses tighter spacing so each question, its diagram, sum, answers and hint fit above the dock (box heights at 390 × 844: 584, 514, 514, 565 and 529px against a 679px panel). No fixed reserved heights.
- Seat booking: the 400px-max view, screen bar, sideways scroller (560px minimum grid) and legend stack above the centered status, buttons and ticket. The seat grid is a 22px row-number column plus 19 equal columns with 5px gaps. The ticket maxes at 560px.
- `.box` and `.check` have 8px scroll margin so a top-aligned scroll leaves a small gap.

## Flat and wobbly

No shadows, no gradients, no blur. Depth comes from flat colour, ink outlines and the wobble filter.

Drawings, the view canvas, the CSS 3D room shell, the seat grid and legend swatches pass through an SVG turbulence filter: `#wobble-soft` (displacement 1.6) for the large drawings and the plan, and `#wobble` (displacement 3) for the canvases, the seat grid, the bar, the strips, doodles and the intro drawing. The checklist, buttons and ticket sit flat on the page. Nothing moves except new intro rows fading in over 260ms and the ticket popping in with a 240ms scale-and-fade.

## Shapes

Every drawing below is a PNG in `src/assets/art/`. The numbers are the drawing coordinates used when each PNG was rendered.

- **Strip:** 660 × 64 PNG, 11 doodles at 60px spacing: seat, seat, popcorn, seat, seat, reel, seat, seat, popcorn, seat, seat, with an ink baseline underneath.
- **Doodles:** 56 × 64 PNG. The screen on a stand, a ruler, two red side panels, a cyan right triangle, a yellow ticket with a star, and a certificate with a seal for the Rule section.
- **Cinema from above:** 640 × 300 PNG layers, 16.5px per metre. Room outline is a 440 × 286 rounded rect at x = 100; screen bar 158 × 12 at y = 34 with the word "screen" above; rows at z = 5.8, 11.8 and 14.2 m (y = 141.7, 240.7, 280.3), five seats per row (offsets −1.1 to 1.1 m, 13 × 7.5 seat icon). Rows mount one at a time (front, middle, back), each wedge and its seats fading in together. Wedges run from the centre seat to the screen ends; the active wedge is solid 3px cyan at 28% fill, inactive ones are dashed 2px at 10%. Degree labels sit 42px right of centre. Hit zones: screen 186 × 50, front 192 × 114, middle 192 × 74, back 192 × 40; only shown rows and the screen get hit zones. On phones the SVG is 220px tall with `preserveAspectRatio="xMidYMid slice"`, which crops the empty side margins and makes the drawing about 40% larger.
- **Cover test:** 640 × 330 PNG layers, 29px per metre. Eye at x = 45, y = 165; big screen 18 × 280 at x = 567; dashed cyan sight lines; draggable red screen 20 × 170 with a white ↔ ring; label at y = 110 below the handle, shifted left near the right edge. Eye strip: 640 × 150 PNG layers, blue outline 300 × 125 centered at y = 75, red screen width 2700 ÷ distance.
- **Floor plan:** 340 × 480 PNG layers, 26px per metre; 152 seat icons; 12px screen bar; cyan beam at 16% and dashed rays made from PNG strips; yellow-ringed 13px PNG dot with a tiny dark person.
- **First-person view:** pinhole camera with a 90°-ish view; room 14 m wide, 7 m high, 22 m deep. The room shell is three PNG textures (back wall, floor, side wall with red pilasters) placed as four planes in a CSS 3D box matched to the canvas camera. A canvas layer above places the PNG film screen (956 × 400, rendered at 2×, sliced into 160 strips) and PNG chair sprites with grey heads for booked seats. The Distance view adds a dashed 45° frame made from PNG ink dashes with a "45°" label.
- **Maths triangle:** 640 × 272 PNG layers, 18px per metre; screen bar 10px; cyan V and dashed line from PNG strips; gold triangle PNG highlight at 55%; 14px right-angle mark PNG; 14px dot PNG with a 26px hit circle. Step 1 shows the whole wedge; from step 2 a dashed centre line, the right-angle mark, "half: 4.8 m" and the distance label appear.
- **Ruler:** 360 × 130 PNG; 324 × 14 bar; green band 36° to 55°; four tick marks with labels baked in with Patrick Hand.
- **Seats:** chair artwork is a 40 × 40 PNG per colour (back, seat, three legs, ink stroke 3) used as a background image. Free seats are white with no head; taken chairs are grey with a dark head circle. The best free seat adds a white star PNG above the chair. The seat-map screen bar is a PNG too.
- **Ticket:** uneven 3px border, cream background, centered heading, two-column definition list.

## Motion

- Intro rows: every newly shown row (wedge, seats and label) fades in over 260ms ease-out.
- Ticket: 240ms ease-out pop (scale 0.96 to 1, fade in) when it first appears.
- Auto-scroll: after a guess in The Screen the check block scrolls to the center of the panel, and again when the screens match (with the Move down button). After a right Maths answer the box scrolls to the center and focus moves to its heading. The Distance and Sides Move down buttons scroll into view when they appear. The first seat pick brings the status and "Book this seat" to the center; booking brings the ticket and buttons to the center. A block taller than its scroll box starts at the top instead. Scrolling is smooth unless the reader prefers reduced motion (or the page is hidden), in which case it jumps.
- Every control updates its drawing and numbers at once: dragging the cover screen moves the red screen, its label and the eye-strip rectangle; dragging the plan dot moves the beam, rays, readout, first-person view and status; answering a Maths question swaps the triangle highlight, labels, sum, question and hint.
- The wobble filter is static. Only the row fade, the ticket pop and the checklist ticks change. The checklist ticks instantly and the box re-centers instead of reserving heights.
- With `prefers-reduced-motion: reduce`, all animation and transitions are off and scrolling is instant.

## Words

Friendly and plain, second person, short sentences. The page lets the reader drag, guess and answer first, then says what happened.

Ask first: the cover test appears only after a guess, the seat colors, star and ticket appear only after booking, and the maths box asks one question at a time. The reader chooses when to move on. Finishing a task ticks the checklist and shows a Move down button; nothing moves by itself.

Numbers in the drawings and readouts come from the model constants, so a change in `model.js` flows through everywhere. The room is "you" in the cover test. The sources get their own section ("Is 45° a rule?"): a short paragraph, the ruler, then a list where each group name is a link and the words after it say who they are and what they set. All page text lives in `src/copy.js`.

## Components

- **Page shell (`App.jsx`):** hidden SVG filter defs (`#wobble`, `#wobble-soft`) and two views. State: `stage` (0 = title screen, 1 to 7 = content page) and `progress` (per page, a list of true/false). A `report(id, flags)` callback stores checklist progress only when a flag changes. On each stage change the panel scrolls to the top and takes focus. The title view holds the header, Play button and closed credits block; Play sets stage 1. The content view holds `.side` (the `Checklist`) and `.panel` with the current page. Page order: intro, guess, distance, sides, maths, rule, book.
- **Checklist:** takes a title and a list of `{ text, done }`. Renders the card with hand-drawn tick boxes, adds `.done` to ticked items and `.now` to the first open one, and a muted "(done)" for screen readers.
- **Next:** the Move down button, a `.btn` inside `.next`. Takes an optional `elRef` so a parent can scroll it into view.
- **Intro:** state is the active part id and `stage` (how many rows have been looked at, 0 to 3). Only `ROWS.slice(0, stage + 1)` rows render, with their hit zones. Picking the next row in order (front, middle, back) bumps `stage`; picking the screen or an earlier row only changes the caption. Reports `[stage >= 1, stage >= 2, stage >= 3]`. The caption reads "Name. Text"; below it the guide line follows `copy.intro.guide[stage]` until the back row is seen, then `Next` appears. No auto-advance.
- **ScreenTest:** state is `bet` (big, small, same), cover distance (starts at 14 m, 4 to 18 m, snapped to 0.1 m) and a `solved` flag. Reports `[bet !== null, solved]`. After a guess the test block mounts and scrolls to the center. The cover screen is a slider-role handle dragged by pointer or arrow keys (0.25 m a step, clamped). The eye strip compares a fixed blue 300 × 125 outline with a red rectangle whose width is 2700 ÷ distance; the labels say which looks bigger. Status is live and turns green on a match; the Move down button sits under it.
- **FloorPlan:** controlled SVG plan with the seat icons, aisle line (Distance only), beam, rays, screen and a draggable "you" group (role button, arrow keys move 0.25 m sideways and 0.1 m along). Clamps x to the aisle or ±5.5 m and z to 4 to 16 m, then passes the new position to the parent. The move arrows start visible when the plan opens. They hide while the dot moves and come back 1.8 s after it stops.
- **ViewCanvas:** CSS 3D room shell using PNG wall, floor and side-wall textures, plus a transparent canvas layer that redraws the screen, seats and 45° frame whenever x, z, frame or the view size changes, on window resize, and when the PNGs finish loading. A ResizeObserver keeps the perspective matched to the canvas size. Sets its own aria-label with the live screen angle and near/far ratio.
- **Distance:** state is `z` (starts at 7 m) and a latched `done` flag. Reports `[done]`. Readout plus a six-message status; green within 1° of 45°. When done, the Move down button appears and scrolls into view.
- **Sides:** state is position (starts at 0 m, 11.6 m) and `stage` (0, 1, 2). Reports `[stage >= 1, stage === 2]`. Stage advances once each condition is met; status text follows the stage, green at stage 2, then the Move down button appears and scrolls into view.
- **Maths:** state is `stage` (0 to 3 = question, 4 = done), triangle distance (starts at 9 m, 5 to 11.8 m, snapped to 0.1 m) and a hint note. Reports `[stage >= 1, stage >= 2, stage >= 3, stage === 4]`. Each step has a name, text (plain or computed from distance and ratio), question and three answer buttons; the correct index differs per step. A wrong tap sets the hint. A right tap clears it, advances, and on the last step sets the dot to 11.6 m. After a right answer the box scrolls to the center and the heading takes focus. The sum grows: "view angle = ?", "half angle = view angle ÷ 2", "tan(half angle) = 4.8 ÷ d = r", both angle lines, then the 45° rule lines. Next appears at stage 4.
- **Rule:** static section with title, intro, ruler PNG and a list of three groups with linked names and descriptions. Ends with the "Pick your seat ↓" button. The shell marks its single objective done when the button is pressed.
- **Booking:** state is `pick` (`{ r, c }` or null) and a `revealed` flag. Reports `[!!pick, revealed]`. Refs for the grid, the action block and a first-pick flag. The grid renders 152 chair buttons (40 × 40 PNG background, disabled when taken, dashed outline when picked, white star PNG when best and revealed), sets aria-labels like "Row 6, 1 seat right of centre, best free seat", and hops between free seats with arrow keys. The view follows the pick (row 6 centre when nothing is picked). The first pick scrolls the action block to the center; booking shows the ticket and "Start over" and scrolls the action block to the center again; picking another seat while revealed updates the ticket without re-booking.
- **Ticket:** computes the score, screen angle, off-centre angle and near/far ratio for the picked seat and takes its words from `copy.js`.
- **`scroll.js`:** `scrollTo(el, block)` finds the nearest scrolling ancestor. With `block: 'center'` it falls back to `'start'` when the target is taller than that box, then calls `scrollIntoView`. Uses `behavior: 'auto'` for reduced motion or a hidden page, `'smooth'` otherwise.

## Rules of thumb

Do:

- Keep the drawing and the numbers in sync. Every drag, answer and pick updates both.
- Keep each activity inside its space while it is being used: auto-center new blocks, keep the Maths box small enough to fit above the mobile dock, and check a 1440 × 900 desktop and a 390 × 844 phone.
- Check the phone layout at 390px wide: no sideways page scroll, the intro map stays easy to tap, the checklist dock stays at the bottom, and the seat map scrolls inside its own frame.
- Keep all copy in `src/copy.js`, colours in the CSS variables at the top of `src/styles.css` and in `PALETTE` in `src/model.js`.
- Keep the booked seats fixed with the seed in `buildBooked()` and keep the ideal centre seat booked, so the best free seat is always row 6, one seat right of centre.
- Keep the three gates: the cover test after a guess, the Maths answers after a click, and the ticket after "Book this seat".
- Keep the gate between tasks: the next task appears only after the Move down button is pressed.
- Keep the wobble on drawings, canvases, the seat grid and the legend swatches. It is what makes the page look hand-drawn. :)
- Check every number with a calculator before changing it (the sums are in README.md).
- Keep text contrast at WCAG AA or better, and keep the "you" handle keyboard accessible and big enough to drag on a phone.

Don't:

- No dark theme, ticket frame or page grain.
- No gradients, shadows, blur or extra fonts.
- Don't show all tasks at once or scroll the reader to the next task without the Move down button.
- Don't show the heat colors, star or ticket before booking.
- Don't bring back the old movie-poster palette, the side-view cinema drawing or the projector.
- No extra sections, forms or links beyond the three sources, and no skip button or "Try it" step. The Maths box is the only maths task.
