# Best Seat in the Movies

An interactive explainer about where to sit in a cinema. Made for the [Hack Club Explorables Challenge](https://explorables.hackclub.com).

![The Distance page, with the first-person view, floor plan and objectives checklist](docs/screenshot.png)

This copy is a demo that opens at about 50% progress: The Sides page is done and 8 of the 15 objectives are complete (53%).

You walk into a cinema and choose where to sit. The explainer has seven short pages, one at a time. A checklist shows the objectives and ticks them off as you go. You move on with the Move down button.

## What you can do

- **The cinema, from above:** look at the rows one by one and see the viewing angle from each.
- **The Screen:** guess which screen looks bigger, then drag the smaller one until it covers the larger one.
- **Distance:** move along the aisle until the screen fills 45° of your view.
- **The Sides:** find a view where one end of the screen looks 1.4 times bigger than the other, then level it again near the centre.
- **The Maths:** answer four questions to build the calculation behind 45°.
- **Is 45° a rule?:** compare the target with the THX, UNIC and SMPTE recommendations on a ruler.
- **Your Seat:** pick a free seat, book it and read its ticket. The map shows heat colours and marks the best free seat with a star.

## Run it

```bash
npm install
npm run dev
```

Build and preview the production site:

```bash
npm run build
npm run preview
```

Deploy to Vercel as a Vite site, or publish `dist` to GitHub Pages. `vite.config.js` uses `base: './'`, so it works under a project path.

## How the room works

- 8 rows of 19 seats, 152 in total. Rows are 1.2 m apart and seats are 0.55 m apart.
- The screen is 9.6 m wide (2.39:1).
- Row 1 is 5.8 m from the screen. Row 8 is 14.2 m away.
- Target: the screen fills 45° of your view.

The viewing angle from a seat is `atan((4.8 + x) / z) + atan((4.8 − x) / z)`, where `x` is the sideways offset in metres and `z` is the distance from the screen. On the centre line it is `2 × atan(4.8 / z)`.

The seat score goes from 0 to 100. It combines closeness to 45° with closeness to the centre line. Green is 90 or more, pale green 75 or more, yellow 50 or more, and red below that. The score is a custom measure, not an industry standard. In the fixed seating plan, the best free seat is row 6, one seat right of centre: 44.2°, 2.7° off-centre, score 92.

On the centre line, 45° is about 11.6 m back, or roughly 1.2 screen widths. A 12 m screen at 18 m and a 6 m screen at 9 m both fill 36.9°.

## Artwork and text

All drawings, sprites and room textures are PNG files in `src/assets/art/`. The favicon is `public/favicon.png`. The hand-drawn wobble comes from two SVG filters in `src/App.jsx`, applied with CSS to the PNGs.

The first-person view uses three PNG room textures as four planes in a CSS 3D box that follows the camera. A canvas layer on top places the PNG film screen, PNG chair sprites and the dashed 45° frame made from PNG dashes. The other SVG drawings keep only invisible tap areas and text labels in code.

All reader-facing text is in `src/copy.js`. Text between `**` marks shows in bold.

## Project layout

- `src/App.jsx`: page flow, title screen and layout.
- `src/Intro.jsx`, `src/ScreenTest.jsx`, `src/Distance.jsx`, `src/Sides.jsx`, `src/Maths.jsx`, `src/Rule.jsx`, `src/Booking.jsx`: the seven pages.
- `src/Checklist.jsx`, `src/Next.jsx`, `src/Rich.jsx`: checklist card, Move down button and bold-text renderer.
- `src/FloorPlan.jsx`, `src/ViewCanvas.jsx`, `src/art.js`, `src/Sprite.jsx`: top-down room, first-person view and PNG drawing helpers.
- `src/drag.js`, `src/scroll.js`: pointer and keyboard dragging, and panel scrolling.
- `src/model.js`: room dimensions, angle and score maths, sold seats, best free seat and palette.
- `src/copy.js`: all reader-facing text.
- `src/styles.css`: styles and hand-drawn borders.
- `src/assets/art/`, `public/favicon.png`: PNG artwork and favicon.
- `docs/screenshot.png`: the screenshot above.
- `DESIGN.md`: design notes.

## Sources

- THX: screen placement recommends at least a 36° viewing angle from the farthest seat.
- UNIC, How to Design a Cinema Auditorium (2022): first row at least 0.6 × screen width; under 80° comfortable, 90° maximum; off-centre up to 35° good, 45° acceptable; rows 1.2 m apart; seat width 0.5–0.75 m with shared armrests, 0.65–0.9 m with two armrests.
- SMPTE EG 18-1994 (withdrawn in 2003): 30° minimum viewing angle from the farthest seat.
- Filmgrail, Movie Theater Floor Plan and Dimensions (2026): the 150-seat floor plan used as a starting point.
- Fonts: Lato and Patrick Hand from Google Fonts. The ruler labels are rendered into the PNG with Patrick Hand.
