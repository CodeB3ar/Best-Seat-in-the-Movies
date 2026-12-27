// All the words a reader sees are in this file.
// Text between ** marks shows in bold. Keep the tone plain and friendly.

export const copy = {
  title: 'Best Seat in the Movies',
  // play: 'Start ▶', // first version
  play: 'Play ▶',

  header: {
    sub: 'An immersive explorable explanation · ~ 5 minutes',
  },

  next: {
    screen: 'Move down: The Screen ↓',
    distance: 'Move down: Distance ↓',
    sides: 'Move down: The Sides ↓',
    maths: 'Move down: The Maths ↓',
    rule: 'Move down: Is 45° a rule? ↓',
    book: 'Pick your seat ↓',
  },

  objectives: {
    title: 'Objectives',
    step: (n, total) => `Step ${n} of ${total}`,
    progress: (pct) => `${pct}% done`,
    intro: ['Look at the front row', 'Then the middle row', 'Then the back row'],
    guess: [
      'Guess which screen looks bigger',
      'Drag the small screen until it covers the big one',
    ],
    distance: ['Can you get the screen to fill 45° of your view?'],
    sides: [
      'Find a spot where one end looks 1.4 times as big as the other.',
      'Make the posts even again, with the screen filling 43° to 47°?',
    ],
    maths: [
      'Split the view in half',
      'Pick the right sum for tan',
      'Turn the tan into an angle',
      'Find the distance for 45°',
    ],
    rule: ['Read who sets the real cinema rules'],
    book: ['Pick a free seat', 'Book it and read your ticket'],
  },

  intro: {
    text: 'A cinema has one screen and 152 seats. Not all seats are equal. Hover over or tap a row to see why.',
    tap: 'Hover over or tap a row or the screen.',
    guide: ['Start with the front row ↑', 'Now tap the middle row ↑', 'Now tap the back row ↑'],
    parts: {
      screen: {
        name: 'The screen',
        text: 'This one is 9.6 m wide. How big it looks depends on how wide it is and how far away you are.',
      },
      front: {
        name: 'Front row',
        text: (deg) => `5.8 m away. The screen fills ${deg}° of your view, so you have to look around to take it all in.`,
      },
      middle: {
        name: 'Middle rows',
        text: (deg) => `Around row 6, about 11.8 m back, the screen fills ${deg}°.`,
      },
      back: {
        name: 'Back row',
        text: (deg) => `14.2 m away. The screen fills only ${deg}°, still just above the 36° that THX recommends for the farthest seat.`,
      },
    },
  },

  plan: {
    screen: 'screen',
    you: 'You. Move with the arrow keys.',
  },

  view: {
    label: (deg, ratio) =>
      `View from your seat. The screen fills ${deg} degrees of your view; its near end looks ${ratio} times as big as the far end.`,
  },

  screen: {
    title: 'The Screen',
    puzzle:
      "Here's a puzzle:\nIn one cinema the screen is **12 m** wide and you sit **18 m** back.\nIn another it is **6 m** wide and you sit **9 m** back.",
    question: 'Which screen looks bigger?',
    answerLabel: 'Your answer',
    bets: {
      big: 'the 12 m one',
      small: 'the 6 m one',
      same: 'they look the same',
    },
    check:
      "Let's check. Drag the small screen until, from where you are, it exactly covers the big one.",
    coverBig: '12 m screen, 18 m away',
    coverYou: 'you',
    coverLabel: (m) => `6 m screen, ${m} m away`,
    coverAria: 'Distance of the 6 metre screen',
    eyesTitle: 'What your eye sees',
    eyesAlt: {
      match: 'The red screen exactly covers the blue one.',
      big: 'The red screen looks bigger than the blue one.',
      small: 'The red screen looks smaller than the blue one.',
    },
    fits: (right, deg) =>
      `A perfect fit at 9 m. ${right ? 'You were right.' : 'Neither looks bigger.'} Half as wide and half as far look the same: both fill ${deg}°.`,
    again: 'Move it back to 9 m and they match again.',
    bigger: 'Red looks bigger than blue. Push it farther away.',
    smaller: 'Red looks smaller than blue. Pull it closer.',
  },

  distance: {
    title: 'Distance',
    intro:
      "How much of your view the screen takes up is an angle. Let's aim for **45°**. Drag yourself along the aisle until the picture just fills the dashed frame.",
    readout: (dist, deg) => `You are **${dist} m** from the screen, and it fills **${deg}°** of your view.`,
    say: {
      hit: "That's it. The picture fills your 45° frame.",
      beyond: "Much too close: beyond UNIC's comfortable 80°.",
      wide: 'Very wide. Back up a bit.',
      almost: 'Nearly there. A little farther back.',
      close: 'Close. Move a little nearer.',
      small: 'Small. Walk towards the screen.',
    },
  },

  sides: {
    title: 'The Sides',
    intro:
      'Now try moving side to side. Keep an eye on the two red posts at the ends of the screen. They are exactly the same height.',
    readout: (ratio, off, deg) =>
      `The near end looks **${ratio}** as big as the far end. You are **${off}** off-centre, and the screen fills **${deg}**.`,
    win: "That's the sweet spot: near the middle, at the right distance.",
  },

  maths: {
    title: 'The Maths',
    intro:
      'Where the angle comes from. Answer each question to build the sum. A wrong tap gives a hint. Drag the yellow dot to change your distance.',
    done: 'At 11.6 m the screen fills 45°. That is about 1.2 screen widths back. Drag the dot to check.',
    steps: [
      {
        name: '1. Split the view in half',
        text: 'Two cyan lines run from your eye to the ends of the screen. They make the view angle. Split it into two matching right-angled triangles.',
        ask: 'Which line splits the view in half?',
        options: ['Middle of the screen', 'One end of the screen', 'Along the screen'],
        ok: 0,
        hint: 'Not quite. Aim for the middle of the screen.',
      },
      {
        name: '2. Pick the right sum',
        text: (d) =>
          `Look at one half. The half screen is 4.8 m along the top. Your distance is ${d} m along the side. tan = opposite ÷ adjacent.`,
        ask: 'So what is tan of the half angle?',
        options: ['distance ÷ 4.8', '4.8 × distance', '4.8 ÷ distance'],
        ok: 2,
        hint: 'Not quite. tan = opposite ÷ adjacent.',
      },
      {
        name: '3. Turn the tan into an angle',
        text: (r) =>
          `tan of the half angle is ${r}. That is a ratio, not an angle. Use atan (or tan⁻¹) to go back to an angle, then double it.`,
        ask: 'What gives the half angle?',
        options: (r) => [`${r} ÷ 4.8`, `atan(${r})`, `${r} × 2`],
        ok: 1,
        hint: 'Not quite. Use atan on the ratio to get the angle.',
      },
      {
        name: '4. Turn it around for 45°',
        text: 'Now you can find the view angle for any distance. What if you want the view to be exactly 45°? Then the half angle is 22.5°.',
        ask: 'Which sum gives the distance for a 45° view?',
        options: ['tan(22.5°) ÷ 4.8', '4.8 × tan(22.5°)', '4.8 ÷ tan(22.5°)'],
        ok: 2,
        hint: 'Not quite. distance = 4.8 ÷ tan(22.5°).',
      },
    ],
    box: {
      screen: 'screen: 9.6 m',
      half: 'half: 4.8 m',
      dist: (m) => `${m} m`,
      dragAria: 'Your distance from the screen',
      sum: {
        start: 'view angle = ?',
        cut: 'half angle = view angle ÷ 2',
        tan: (d, r) => `tan(half angle) = 4.8 ÷ ${d} = ${r}`,
        angle: (d, h, a) => [`half angle = atan(4.8 ÷ ${d}) = ${h}°`, `view angle = 2 × ${h}° = ${a}°`],
        rule: (h, a) => [
          `view angle = 2 × ${h}° = ${a}°`,
          'for 45°: distance = 4.8 ÷ tan(22.5°) = 11.6 m ≈ 1.2 × width',
        ],
      },
    },
  },

  rule: {
    title: 'Is 45° a rule?',
    intro: '45° is the target for this page, not an official standard. Three cinema groups set real viewing rules:',
    orgs: [
      {
        name: 'THX',
        href: 'https://www.thx.com/questions/thx-certified-screen-placement/',
        text: 'is a company that certifies cinema picture and sound. It recommends a viewing angle of at least 36° from the farthest seat.',
      },
      {
        name: 'UNIC',
        href: 'https://www.unic-cinemas.org/fileadmin/user_upload/Publications/UNIC_handbook_online_02_20__1_.pdf',
        text: 'is the International Union of Cinemas. It speaks for cinema owners in Europe and publishes design guidance. Its guide calls the front row comfortable up to 80°.',
      },
      {
        name: 'SMPTE',
        href: 'https://pub.smpte.org/doc/eg18/19940325-pub/eg0018-1994_withdrawn2003.pdf',
        text: 'is the Society of Motion Picture and Television Engineers, a professional group that writes technical standards for film and TV. Its older guide, withdrawn in 2003, suggested about 30° for the farthest viewer.',
      },
    ],
    ruler: {
      alt: 'Scale of view angles: SMPTE 30, THX 36, target 45, UNIC 80 degrees.',
    },
  },

  book: {
    title: 'Your Seat',
    intro: 'This showing is half full. Pick a free seat, then book it to see how it scores.',
    pick: 'Pick a seat.',
    book: 'Book this seat',
    again: 'Start over',
    gridLabel: 'Seat map. Row 1 is nearest the screen.',
    seatLabel: (row, col) =>
      `Row ${row}, ${
        col === 0
          ? 'centre'
          : `${Math.abs(col)} ${Math.abs(col) > 1 ? 'seats' : 'seat'} ${col < 0 ? 'left' : 'right'} of centre`
      }`,
    takenSuffix: ', taken',
    bestSuffix: ', best free seat',
    legend: {
      free: 'free',
      taken: 'taken',
      mine: 'your pick',
      h3: 'score 90+',
      h2: '75+',
      h1: '50+',
      h0: 'under 50',
      best: '★ best free seat',
    },
    ticket: {
      admit: 'Your Ticket',
      score: 'Seat score',
      outOf: 'out of 100',
      fills: 'Screen fills',
      fillsWords: { small: 'small', great: 'great', wide: 'wide', tooClose: 'too close' },
      off: 'Off-centre',
      offWords: { centred: 'centred', good: 'good', edge: 'on the edge', far: 'too far' },
      ratio: 'Near end looks',
      ratioEnd: '× the far end',
    },
  },

  footer: {
    details: 'Credits and model',
    credit: 'Made for the Hack Club Explorables Challenge, December 2026.',
    model:
      'About the model: a 9.6 m wide screen, 8 rows starting 5.8 m away and 1.2 m apart, seats 0.55 m apart. The seat score multiplies closeness to 45° by closeness to the centre line. That score is my own, not an official measure.',
  },
};
