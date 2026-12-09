/* WHEEL: where the nine functions sit on the wheel picture (ROSTER_IMAGE in index.html). One layout per picture.
   circle  the wheel's circle inside the picture: centre x, y and radius, in percent of the picture's width.
           Everything outside it is masked away.
   radius  a medallion's radius, in percent of the picture's width.
   spots   the centre of each medallion, in percent of the picture's width and height. Nudge them here.
   names   true when the picture has no names on it, so the page writes them under the medallions.
   Add ?hotspots to the address to see the hotspots drawn over the picture. */
// this folder: the page's own files are found from here, wherever the page is served from
const HERE = document.currentScript.src;
const WHEEL = {
  // the wheel without names, in use now
  'assets/roster.webp': {
    circle: { x: 50, y: 50, r: 50 },
    radius: 7.6,
    names: true,
    spots: {
      calendar: [50, 17.6], flashcards: [73.4, 25.9], island: [85.3, 47.9], search: [80.3, 70.5], chat: [62.1, 84.8],
      library: [37.9, 84.8], plan: [19.5, 70.5], grades: [14.8, 47.9], settings: [26.4, 25.9],
    },
  },
  // the final wheel with its names drawn in: save it as assets/roster-wheel.webp and set ROSTER_IMAGE to that.
  // Check circle.r against the picture so its gray halo and the smudge at the top right stay outside the circle.
  'assets/roster-wheel.webp': {
    circle: { x: 50, y: 50, r: 46 },
    radius: 6.3,
    names: false,
    spots: {
      calendar: [49.5, 19.7], flashcards: [68.9, 27.8], island: [78.6, 48.3], search: [74.6, 69.3], chat: [59.5, 82.7],
      library: [39.4, 82.7], plan: [24.4, 69.3], grades: [20.4, 48.3], settings: [30.0, 27.8],
    },
  },
};

/* The nine pages. Every one has the same parts: what it is, a large live example, a few things it does (each
   with a small live example), how it works in three steps, and the way on. */
const ARROW = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const tick = (label, on = false) => `<button class="tick" type="button" aria-pressed="${on}" aria-label="${label}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
const sw = (label, on = false, attr = '') => `<button class="switch" type="button" role="switch" aria-checked="${on}" ${attr}><span class="track" aria-hidden="true"><span class="knob"></span></span>${label}</button>`;
const seg = (name, opts, on, attr) => `<div class="seg" role="radiogroup" aria-label="${name}" ${attr}>${opts.map((o) => `<button type="button" role="radio" aria-checked="${o === on}" data-v="${o.toLowerCase()}">${o}</button>`).join('')}</div>`;
const ev = (d, h, len, c, b, s, rest, cls = '') => `<p class="ev${cls}" role="listitem" style="--d:${d};--h:${h};--len:${len};--c:var(--${c})"><b><span class="l">${b}</span><span class="s" aria-hidden="true">${s}</span></b> ${rest}</p>`;
const review = (from, what, done) => `<div class="m-review" data-review><p class="m-from">${from}</p><p class="m-what">${what}</p><div class="m-btns"><button type="button" class="pill black" data-accept>Accept</button><button type="button" class="pill line" data-skip>Skip</button></div><p class="m-done" aria-live="polite" data-done="${done}"></p></div>`;

const CELL = '<svg viewBox="0 0 220 142" aria-hidden="true"><ellipse cx="110" cy="65" rx="100" ry="56" fill="#f3e3d6" stroke="#c9a892" stroke-width="2"/><ellipse cx="150" cy="58" rx="28" ry="22" fill="#d9cde6" stroke="#9d93bd" stroke-width="2"/><g fill="#c46a42"><circle cx="62" cy="52" r="4"/><circle cx="80" cy="80" r="4"/><circle cx="98" cy="46" r="4"/><circle cx="70" cy="96" r="3"/><circle cx="112" cy="90" r="3"/></g><text x="110" y="138" font-size="11" text-anchor="middle" fill="#6b6068">cytoplasm: glycolysis happens here</text><text x="128" y="96" font-size="11" fill="#6b6068">nucleus</text></svg>';
const PATH2 = '<svg viewBox="0 0 220 130" aria-hidden="true"><rect x="70" y="10" width="80" height="28" rx="10" fill="#f3e3d6" stroke="#c9a892" stroke-width="2"/><text x="110" y="29" font-size="12" text-anchor="middle" fill="#3a2f3a">glucose</text><path d="M110 40v26M110 66l-40 22M110 66l40 22" stroke="#9d93bd" stroke-width="2.5" fill="none"/><rect x="20" y="88" width="80" height="28" rx="10" fill="#d9cde6"/><rect x="120" y="88" width="80" height="28" rx="10" fill="#d9cde6"/><text x="60" y="107" font-size="12" text-anchor="middle" fill="#3a2f3a">pyruvate</text><text x="160" y="107" font-size="12" text-anchor="middle" fill="#3a2f3a">pyruvate</text><text x="122" y="60" font-size="11" fill="#a9532f">+2 ATP, +2 NADH</text></svg>';
const PATH3 = '<svg viewBox="0 0 220 130" aria-hidden="true"><g font-size="11" fill="#3a2f3a" text-anchor="middle"><rect x="14" y="16" width="60" height="24" rx="8" fill="#f3e3d6"/><text x="44" y="32">G6P</text><rect x="80" y="16" width="60" height="24" rx="8" fill="#f3e3d6"/><text x="110" y="32">F6P</text><rect x="146" y="16" width="60" height="24" rx="8" fill="#f3e3d6"/><text x="176" y="32">F1,6BP</text></g><path d="M74 28h6M140 28h6" stroke="#9d93bd" stroke-width="2.5"/><circle cx="143" cy="28" r="15" fill="none" stroke="#c46a42" stroke-width="2.5"/><text x="143" y="72" font-size="12" text-anchor="middle" fill="#a9532f">PFK-1</text><text x="110" y="104" font-size="11" text-anchor="middle" fill="#6b6068">the step the cell controls most</text></svg>';
const MEMBRANE = '<svg viewBox="0 0 240 120" aria-hidden="true"><rect x="0" y="48" width="240" height="24" fill="#efe1d2"/><g fill="#d9cde6">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<circle cx="${10 + i * 20}" cy="52" r="5"/><circle cx="${10 + i * 20}" cy="68" r="5"/>`).join('') + '</g><rect x="104" y="42" width="22" height="36" rx="6" fill="#a6beb2"/><path d="M115 86V30M108 38l7-8 7 8" stroke="#3a2f3a" stroke-width="2" fill="none"/><text x="132" y="26" font-size="12" fill="#3a2f3a">K+ leaks out</text><text x="6" y="22" font-size="11" fill="#6b6068">outside</text><text x="6" y="108" font-size="11" fill="#6b6068">inside: about -70 mV</text></svg>';
const hills = (lit) => `<svg viewBox="0 0 200 110" aria-hidden="true"><ellipse cx="100" cy="96" rx="96" ry="12" fill="#efe1d2"/><path d="M8 96 Q46 20 88 96Z" fill="#a6beb2" class="${lit ? 'h-grow' : ''}"/><path d="M62 96 Q104 34 146 96Z" fill="#ce8d96"/><path d="M116 96 Q152 46 192 96Z" fill="#8b8bb7"/><text x="46" y="16" font-size="10" text-anchor="middle" fill="#3a2f3a">Physiology</text><text x="104" y="30" font-size="10" text-anchor="middle" fill="#3a2f3a">Pathology</text><text x="160" y="42" font-size="10" text-anchor="middle" fill="#3a2f3a">Biochemistry</text></svg>`;

const FN = [
  {
    id: 'calendar', name: 'Calendar', tint: 'rose',
    line: 'Your week in one calm view: lectures, deadlines and study blocks, each course in its own colour.',
    demo: `<div class="cal">
      <div class="cal-main">
        <div class="demo-head"><p class="demo-title">December 7 to 13</p>${sw('Hide weekends', false, 'data-weekends')}</div>
        <div class="week" data-weekends="shown">
          <div class="days" aria-hidden="true"><span>Mon <b>7</b></span><span class="is-today">Tue <b>8</b></span><span>Wed <b>9</b></span><span>Thu <b>10</b></span><span>Fri <b>11</b></span><span class="we">Sat <b>12</b></span><span class="we">Sun <b>13</b></span></div>
          <div class="hours" aria-hidden="true"><span>9</span><span>11</span><span>13</span><span>15</span></div>
          <div class="grid" role="list" aria-label="This week">
            <span class="today-col" aria-hidden="true"></span>
            ${ev(0, 9, 2, 'mint', 'Physiology', 'Physio', 'lecture')}
            ${ev(1, 10, 2, 'rose', 'Pathology', 'Patho', 'lecture')}
            ${ev(1, 14, 1, 'rose', 'Quiz', 'Quiz', '2 pm', ' due short')}
            ${ev(2, 9, 2, 'lav', 'Biochemistry', 'Biochem', 'lecture')}
            ${ev(2, 13, 2, 'lav', 'Study', 'Study', 'enzymes', ' study')}
            ${ev(3, 11, 2, 'sun', 'Anatomy', 'Anatomy', 'lab')}
            ${ev(4, 10, 1, 'sun', 'Report', 'Report', 'due', ' due short')}
            ${ev(4, 13, 2, 'mint', 'Physiology', 'Physio', 'lecture')}
            ${ev(5, 11, 2, 'mint', 'Study', 'Study', 'membranes', ' study we')}
            <p class="ev study drift" role="listitem" data-drift style="--d:0;--h:15;--len:1.6;--c:var(--terra)"><b><span class="l">Read</span><span class="s" aria-hidden="true">Read</span></b> ch. 4 <span class="moved">from Monday</span></p>
          </div>
        </div>
      </div>
      <aside class="day" aria-label="Today">
        <p class="day-k">Today</p>
        <p class="day-d">Tuesday, December 8</p>
        <div class="day-next"><span>Next</span><b>Pathology quiz</b><em>2 pm, room B204</em></div>
        <p class="day-h">To-do</p>
        <ul class="todo">
          <li>${tick('Outline the lab report')}<span>Outline the lab report</span></li>
          <li class="late">${tick('Email your lab partner')}<span>Email your lab partner <i>from Monday</i></span></li>
          <li>${tick('Print the quiz formula sheet')}<span>Print the quiz formula sheet</span></li>
        </ul>
      </aside>
    </div>`,
    cards: [
      { t: 'Each course, its own colour', p: 'Every course keeps one colour across the calendar, the library and its decks. Choose glow, calm or bold in settings.',
        m: `<div class="m-colour" data-mode="glow"><div class="m-blocks"><i style="--c:var(--mint)"></i><i style="--c:var(--rose)"></i><i style="--c:var(--lav)"></i></div>${seg('Calendar colour', ['Glow', 'Calm', 'Bold'], 'Glow', 'data-colour')}</div>` },
      { t: 'Weekends, only if you want them', p: 'Hide weekends and the week shows Monday to Friday. Anything on a weekend still shows as a small note beside Friday or Monday.',
        m: '<div class="m-weeks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i class="we"></i><i class="we"></i></div>' },
      { t: 'Missed study drifts forward', p: 'A study block you missed moves to the next free time instead of piling up. To-dos stay on your list as overdue until you tick or drop them.',
        m: '<div class="m-drift" aria-hidden="true"><span>Mon</span><span>Tue</span><i></i></div>' },
      { t: 'Deadlines from school email, after you look', p: 'Connect your school Outlook, read only. What it finds waits in a review list, and nothing reaches the calendar until you accept it.',
        m: review('From school email', 'Pathology quiz moved to Thursday, 2 pm', 'Added to your calendar.') },
    ],
    how: [['Add your courses', 'Each course takes a colour that it keeps everywhere in Nota.'], ['Everything lands in the week', 'Lectures, deadlines, to-dos and study blocks share one calm week.'], ['Work from today', 'The day card shows the one thing next and today’s to-do list.']],
  },
  {
    id: 'flashcards', name: 'Flashcards', tint: 'lav',
    line: 'Plain cards written from your lectures, each with the clearest diagram, kept on a tidy shelf.',
    demo: `<div class="fl">
      <ul class="fl-shelf" aria-label="Your decks">
        <li class="on" style="--c:var(--lav)"><b>Glycolysis and where it happens</b><span>Biochemistry · 24 cards · 6 due</span><em>Studied yesterday</em></li>
        <li style="--c:var(--mint)"><b>Membrane potential and ion channels</b><span>Physiology · 31 cards · 4 due</span><em>Studied 3 days ago</em></li>
        <li style="--c:var(--rose)"><b>Acute inflammation, step by step</b><span>Pathology · 18 cards · due tomorrow</span><em>Studied on Monday</em></li>
        <li style="--c:var(--sun)"><b>Bones of the upper limb</b><span>Anatomy · 40 cards · 9 due</span><em>Not studied yet</em></li>
      </ul>
      <div class="fl-study">
        <p class="fl-count">Glycolysis and where it happens · card <span data-n>1</span> of 3</p>
        <div class="fl-card" data-card aria-live="polite"></div>
        <div class="fl-actions">
          <button class="pill black" type="button" data-show>Show answer</button>
          <div class="fl-rate" role="group" aria-label="How well did you know it?" hidden>
            <button type="button" data-r="Again">Again<small>in 1 min</small></button><button type="button" data-r="Hard">Hard<small>in 6 min</small></button><button type="button" data-r="Good">Good<small>in 1 day</small></button><button type="button" data-r="Easy">Easy<small>in 4 days</small></button>
          </div>
        </div>
      </div>
    </div>`,
    cards: [
      { t: 'Titles that say what’s inside', p: 'Every deck gets a title from what is in it, with what is due and when you last studied it. Press D to switch decks while you study.',
        m: '<div class="m-title" aria-hidden="true"><i></i><b>Ion pumps and channels</b><span>Physiology · 18 cards · 4 due</span></div>' },
      { t: 'One deck per picture review', p: 'The pictures you pick from a lecture become their own deck by default. Merging, moving or splitting decks is there when you want it, and each change undoes with one tap.',
        m: '<div class="m-pics" aria-hidden="true"><span class="p"></span><span class="p"></span><span class="p"></span><span class="arrow">→</span><span class="deck">Its own deck</span><span class="merge">Merge</span></div>' },
      { t: 'The right diagram, found for you', p: 'For each card, Nota looks through the lecture’s slides for the clearest picture of its term, and shows it large. You can always swap it.',
        m: '<div class="m-find" aria-hidden="true"><span></span><span class="hit"><i></i></span><span></span></div>' },
      { t: 'Flip and rate', p: 'Space shows the answer; then rate it Again, Hard, Good or Easy. Hard cards come back sooner, easy ones later.',
        m: '<div class="m-flip" aria-hidden="true"><div class="m-card"><span>Q</span><span>A</span></div><div class="m-rates"><i>Again</i><i>Hard</i><i>Good</i><i>Easy</i></div></div>' },
    ],
    how: [['Pick the pictures', 'Go through a lecture’s slides; Nota suggests which pictures make good cards, and you add or skip.'], ['Cards are written', 'A plain front and back from the lecture, with the diagram shown large.'], ['Study a little each day', 'Rate each card; the shelf shows what’s due and when you last studied.']],
  },
  {
    id: 'island', name: 'Island map', tint: 'mint',
    line: 'Your semester as one small island that shows, at a glance, how ready you are.',
    demo: `<div class="island-wrap fn-island">
      <div class="island-view">
        <img class="island-still" src="../assets/island-dawn.webp" alt="Nota’s study island: a floating hill with houses, trees, windmills and flags for upcoming quizzes" width="1360" height="880" loading="lazy" decoding="async" />
        <button class="island-full" type="button" aria-label="Show the island full screen"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <iframe title="The study island from the app, with made-up courses. Drag to turn it." tabindex="0"></iframe>
      </div>
      <p class="island-hint">The real island from the app, with made-up courses. Drag to turn it, and tap anything to ask what it is.</p>
    </div>`,
    cards: [
      { t: 'A hill for each course', p: 'Every course is a hill with its own landmark. The greener and fuller it is, the more of it you know.', m: `<div class="m-hills">${hills(true)}</div>` },
      { t: 'Windows that light up', p: 'Each lecture is a house. Its windows light up as the material becomes secure.',
        m: '<div class="m-house" aria-hidden="true"><svg viewBox="0 0 120 100"><path d="M20 46 60 14l40 32" fill="#ce8d96"/><rect x="28" y="44" width="64" height="48" rx="4" fill="#f4e2d5"/><rect class="w w1" x="38" y="54" width="16" height="14" rx="2"/><rect class="w w2" x="66" y="54" width="16" height="14" rx="2"/><rect class="w w3" x="38" y="74" width="16" height="12" rx="2"/><rect class="w w4" x="66" y="74" width="16" height="12" rx="2"/></svg></div>' },
      { t: 'The path is your plan', p: 'A dotted path runs from hill to hill along your study plan. Pins mark what’s due, and a flag on a summit is an exam.',
        m: '<div class="m-path" aria-hidden="true"><svg viewBox="0 0 200 100"><path d="M6 90 Q40 40 70 88Z" fill="#a6beb2"/><path d="M120 90 Q160 20 196 90Z" fill="#8b8bb7"/><path class="trail" d="M44 66 C80 92 110 82 156 42" pathLength="1"/><path d="M156 42V18" stroke="#3a2f3a" stroke-width="2"/><path d="M156 18h18l-5 6 5 6h-18Z" fill="#c46a42"/></svg></div>' },
      { t: 'Mist over what you haven’t opened', p: 'Pages you haven’t read yet sit under mist. Open them and it lifts.',
        m: '<div class="m-mist" aria-hidden="true"><svg viewBox="0 0 200 100"><path d="M20 92 Q100 6 180 92Z" fill="#a6beb2"/><g class="mist"><ellipse cx="80" cy="52" rx="56" ry="16"/><ellipse cx="124" cy="62" rx="60" ry="15"/><ellipse cx="96" cy="74" rx="70" ry="13"/></g></svg></div>' },
    ],
    how: [['Your courses become hills', 'Add a course and it rises on the island with its own landmark.'], ['Studying lights it up', 'Windows light as lectures become secure, and saplings fill out as objectives do.'], ['Look before an exam', 'One glance shows which hill still needs you, and the flag shows when.']],
  },
  {
    id: 'search', name: 'Search', tint: 'sky',
    line: 'One search for everything you have, on Ctrl+K from anywhere in Nota.',
    demo: `<div class="se">
      <div class="se-box"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m13.5 13.5 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><input type="search" aria-label="Search everything" aria-controls="se-list" placeholder="Search everything" autocomplete="off" spellcheck="false" data-q /><kbd>Ctrl K</kbd></div>
      <div class="se-list" id="se-list" role="listbox" aria-label="Results"></div>
      <p class="se-open" aria-live="polite"></p>
    </div>`,
    cards: [
      { t: 'Everything in one box', p: 'Places in the app, courses, deadlines, documents, notes and topics answer in one list as you type. None of it spends AI credits.',
        m: '<div class="m-keys" aria-hidden="true"><kbd>Ctrl</kbd><span>+</span><kbd class="k">K</kbd><div class="m-pal"><i></i><i></i><i></i></div></div>' },
      { t: 'Straight to the page', p: 'Passages inside your documents show with the matching words marked and the page they’re on. Enter opens it right there.',
        m: '<div class="m-page" aria-hidden="true"><i></i><i></i><i class="hit"></i><i></i><span>page 14</span></div>' },
      { t: 'See how it connects', p: 'Ctrl+Enter opens a result on the map instead, so a search is also a way into how topics connect across your courses.',
        m: '<div class="m-graph" aria-hidden="true"><svg viewBox="0 0 160 90"><path d="M30 60 80 30l50 30M80 30v-0M30 60l50 20 50-20" stroke="#b9c9d6" stroke-width="2" fill="none"/><circle cx="30" cy="60" r="8" fill="#a6beb2"/><circle class="pulse" cx="80" cy="30" r="10" fill="#8b8bb7"/><circle cx="130" cy="60" r="8" fill="#ce8d96"/><circle cx="80" cy="80" r="6" fill="#f7de88"/></svg><kbd>Ctrl Enter</kbd></div>' },
      { t: 'Pick up a picture review', p: 'Type “pictures” to carry on a picture review where you left it, or to start one for a course. The tutor is asked only if you choose the last row.',
        m: '<div class="m-type" aria-hidden="true"><p class="q">pictures</p><p class="r"><b>Picture review</b> Biochemistry, 12 left</p></div>' },
    ],
    how: [['Press Ctrl+K', 'From anywhere in Nota, one box opens.'], ['Type a few words', 'Results answer as you type, from what is already in Nota.'], ['Press Enter', 'It opens where it lives, at the right page. Ctrl+Enter shows it on the map.']],
  },
  {
    id: 'chat', name: 'Chat', tint: 'peach',
    line: 'Ask about your courses and get answers from your own material.',
    demo: `<div class="ch" data-mode="dock">
      <div class="ch-page" aria-label="A lecture open in Nota">
        <p class="ch-crumb">Physiology · Lecture 4</p>
        <p class="ch-title">Membrane potential</p>
        <div class="ch-slide">${MEMBRANE}</div>
        <p class="ch-text">At rest, a neuron’s inside is negative compared with the outside. This difference is the resting membrane potential.</p>
      </div>
      <section class="ch-dock" aria-label="Chat">
        <header><b>Chat</b><span class="scope">Physiology</span><button class="ch-size" type="button" aria-pressed="false">Full screen</button></header>
        <div class="ch-log" aria-live="polite"><p class="bubble them">Ask about Physiology, or about anything that’s due.</p></div>
        <div class="ch-chips"><button type="button" data-ask="due">What’s due this week?</button><button type="button" data-ask="explain">Explain the resting potential simply</button><button type="button" data-ask="quiz">Quiz me on lecture 4</button></div>
        <form class="ch-ask"><input type="text" aria-label="Ask anything" placeholder="Ask anything" /><button type="submit" aria-label="Send">${ARROW}</button></form>
      </section>
    </div>`,
    cards: [
      { t: 'Answers from your own material', p: 'Answers come from your lectures, slides and notes, with where they came from. Open the source in one click.',
        m: '<div class="m-src" aria-hidden="true"><p>It’s mostly potassium leaking out through open channels.</p><span>Lecture 4, slide 12</span></div>' },
      { t: 'Concepts or deadlines', p: 'Ask what something means, or what’s due and when. It knows your courses and your calendar.',
        m: '<div class="m-qa" aria-hidden="true"><p class="a1">What is PFK-1?</p><p class="a2">When is the midterm?</p></div>' },
      { t: 'Docked beside your work', p: 'The chat sits beside the page you’re reading, so the lecture stays in view. Close it or make it compact when you don’t need it.',
        m: '<div class="m-dock" aria-hidden="true"><i class="pg"></i><i class="dk"></i></div>' },
      { t: 'Full screen when you need it', p: 'Open it full screen to think something through. Go to another page and it docks itself beside it.',
        m: '<div class="m-full" aria-hidden="true"><i class="pg"></i><i class="dk"></i></div>' },
    ],
    how: [['Ask in your own words', 'About a concept, a slide, or what’s due.'], ['It reads your material', 'Answers come from your lectures, notes and calendar, each with where it came from.'], ['Every chat is kept', 'A new chat never loses the last one; past chats are under the clock button.']],
  },
  {
    id: 'library', name: 'Library', tint: 'lav',
    line: 'Every course in one place, with its lectures, slides, recordings, pictures and objectives.',
    demo: `<div class="li">
      <ul class="li-courses" aria-label="Courses">
        <li class="on" style="--c:var(--mint)"><b>Physiology</b><span>6 lectures · midterm Dec 17</span></li>
        <li style="--c:var(--rose)"><b>Pathology</b><span>7 lectures · quiz today</span></li>
        <li style="--c:var(--lav)"><b>Biochemistry</b><span>9 lectures</span></li>
        <li style="--c:var(--sun)"><b>Anatomy</b><span>6 labs</span></li>
        <li class="unfiled"><span>Unfiled · 2 new files</span></li>
      </ul>
      <div class="li-course">
        <header><div><p class="li-k">Course</p><p class="li-name">Physiology</p></div>
          <div class="li-ring"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke="rgb(26 23 27 / .08)" stroke-width="4"/><circle class="arc" cx="22" cy="22" r="18" fill="none" stroke-width="4" stroke-linecap="round" pathLength="100" transform="rotate(-90 22 22)"/></svg><p><b data-done>3</b> of 6 lectures ticked</p></div></header>
        <div class="li-tabs" role="tablist" aria-label="Physiology">
          <button type="button" role="tab" aria-selected="false" data-tab="overview">Overview</button><button type="button" role="tab" aria-selected="true" data-tab="lectures">Lectures</button><button type="button" role="tab" aria-selected="false" data-tab="study">Study</button>
        </div>
        <div class="li-panel" role="tabpanel" data-panel="lectures">
          <p class="li-unit">Unit 1 · Cells and membranes</p>
          ${[['Cell structure', true, 6], ['Membrane transport', true, 4], ['Resting membrane potential', true, 5]].map(([t, on, o], i) => `<div class="li-row">${tick(`Lecture ${i + 1} done`, on)}<p><b>Lecture ${i + 1} · ${t}</b><span><i>Slides</i><i>Recording</i><i>${o} pictures</i><i>${o - 1} objectives</i></span></p><button class="pill line" type="button">Study</button></div>`).join('')}
          <p class="li-unit">Unit 2 · Signals</p>
          ${[['Action potentials', 5], ['Synapses', 4], ['Muscle contraction', 6]].map(([t, o], i) => `<div class="li-row">${tick(`Lecture ${i + 4} done`)}<p><b>Lecture ${i + 4} · ${t}</b><span><i>Slides</i><i>Recording</i><i>${o} pictures</i><i>${o - 1} objectives</i></span></p><button class="pill line" type="button">Study</button></div>`).join('')}
        </div>
        <div class="li-panel" role="tabpanel" data-panel="overview" hidden>
          <p class="li-unit">Coming up</p><p class="li-line"><b>Midterm</b> Thursday, December 17, 10 am · lectures 1 to 6</p><p class="li-line"><b>Lab report</b> Friday, December 11, 5 pm</p>
          <p class="li-unit">Notes</p><p class="li-line">Membrane transport, my summary</p>
        </div>
        <div class="li-panel" role="tabpanel" data-panel="study" hidden>
          <div class="li-study"><p><b>Flashcards</b>31 cards · 4 due</p><p><b>Exam pack</b>Midterm, lectures 1 to 6</p><p><b>Ask the tutor</b>About anything in Physiology</p></div>
        </div>
      </div>
    </div>`,
    cards: [
      { t: 'Courses as soft colour cards', p: 'Each course keeps its colour everywhere, as a soft wash rather than a slab. New files wait under Unfiled until you place them.',
        m: '<div class="m-soft" aria-hidden="true"><i style="--c:var(--mint)"></i><i style="--c:var(--rose)"></i><i style="--c:var(--lav)"></i></div>' },
      { t: 'A lecture keeps everything', p: 'Slides, recording, pictures and objectives stay with the lecture they belong to. Each lecture has one Study button.',
        m: '<div class="m-chips" aria-hidden="true"><b>Lecture 4</b><i>Slides</i><i>Recording</i><i>Pictures</i><i>Objectives</i></div>' },
      { t: 'Tick it off', p: 'Tick a lecture when you’re done and the course’s ring fills. It’s the same list the plan reads from.',
        m: '<div class="m-tick" aria-hidden="true"><span class="c"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></span><svg class="r" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" fill="none" stroke="rgb(26 23 27 / .08)" stroke-width="4"/><circle cx="22" cy="22" r="18" fill="none" stroke-width="4" stroke-linecap="round" pathLength="100" transform="rotate(-90 22 22)"/></svg></div>' },
      { t: 'Readiness as a filter', p: 'Filter a course’s lectures by how ready you are, so the gaps stand out. An exam’s pack waits under Study.',
        m: '<div class="m-filter" aria-hidden="true"><p><i>All</i><i class="on">Not ready</i></p><span></span><span class="ok"></span><span></span><span class="ok"></span></div>' },
    ],
    how: [['Add a course', 'It gets its colour and its own page: Overview, Lectures and Study.'], ['Keep things with their lecture', 'Slides, recordings and pictures sit with the lecture they belong to; new files wait under Unfiled.'], ['Tick as you go', 'Each lecture has one Study button, and a tick for when it’s done.']],
  },
  {
    id: 'plan', name: 'Plan', tint: 'sun',
    line: 'One question, answered every day: what should I do today?',
    demo: `<div class="pl">
      <div class="pl-status"><img src="../assets/buddy-planning-sm.webp" alt="" width="300" height="300" /><div><p class="pl-big">You’re on track.</p><p>The Physiology midterm is in 9 days.</p></div><p class="pl-count"><b>9</b><span>days</span></p></div>
      <p class="pl-h">Today</p>
      <ul class="pl-tasks">
        <li>${tick('Read pages 12 to 18 of Physiology lecture 4')}<span>Read pages 12 to 18 of Physiology lecture 4.</span></li>
        <li>${tick('Study 15 Biochemistry flashcards')}<span>Study 15 Biochemistry flashcards.</span></li>
        <li>${tick('Write the methods part of the lab report')}<span>Write the methods part of the lab report.</span></li>
      </ul>
      <p class="pl-done" hidden>All done for today.</p>
      <button class="pill line" type="button" aria-expanded="false" data-whole>See the whole plan</button>
      <div class="pl-whole" hidden>
        <p><b style="--c:var(--mint)">Physiology</b>Four objectives left before the midterm on Thursday, December 17, about 30 minutes a day.</p>
        <p><b style="--c:var(--rose)">Pathology</b>Quiz today at 2 pm. Then two objectives a week until the January exam.</p>
        <p><b style="--c:var(--lav)">Biochemistry</b>Two objectives this week, with flashcards on the days between.</p>
      </div>
    </div>`,
    cards: [
      { t: 'Just today', p: 'The page answers one question: what should I do today? A few tasks, each a plain sentence to tick.',
        m: '<div class="m-today" aria-hidden="true"><p><i></i><span></span></p><p><i></i><span></span></p><p><i></i><span></span></p></div>' },
      { t: 'Made from your objectives', p: 'Underneath, the plan works from each course’s learning objectives and your exam dates. You never have to manage it.',
        m: '<div class="m-obj" aria-hidden="true"><span>Explain the resting potential</span><b>→</b><span class="t">Read pages 12 to 18</span></div>' },
      { t: 'One list', p: 'Tick a task here and it’s ticked in the tracker too. There’s only ever one list.',
        m: '<div class="m-one" aria-hidden="true"><p><b>Plan</b><i></i></p><p><b>Tracker</b><i></i></p></div>' },
      { t: 'Said once, plainly', p: 'If something won’t fit before an exam, Nota says so once, with the one button that fixes it.',
        m: '<div class="m-say"><p>Lecture 6 won’t fit before Thursday.</p><button type="button" class="pill black" data-fix>Add Saturday</button></div>' },
    ],
    how: [['Add your exams', 'Each exam knows which lectures it covers.'], ['The plan is worked out', 'From each course’s learning objectives, spread over the days before each exam.'], ['Tick today’s few', 'Open the plan, do what it says, tick it. That’s all.']],
  },
  {
    id: 'grades', name: 'Grades', tint: 'rose',
    line: 'Where you stand in each course, and what you need from here.',
    demo: `<div class="gr">
      <div class="gr-tabs" role="tablist" aria-label="Courses"><button type="button" role="tab" aria-selected="true" data-c="0">Physiology</button><button type="button" role="tab" aria-selected="false" data-c="1">Pathology</button><button type="button" role="tab" aria-selected="false" data-c="2">Biochemistry</button></div>
      <p class="gr-say" aria-live="polite"></p>
      <div class="gr-bar" aria-hidden="true"></div>
      <div class="gr-cols">
        <table class="gr-table"><thead><tr><th scope="col">Piece</th><th scope="col">Worth</th><th scope="col">Mark</th></tr></thead><tbody></tbody></table>
        <div class="gr-side">
          <label class="gr-target">Your target<input type="number" min="50" max="100" step="1" value="80" data-target /></label>
          <dl class="gr-nums"><div><dt>So far</dt><dd data-k="so"></dd></div><div><dt>Certain</dt><dd data-k="certain"></dd></div><div><dt>Best you can reach</dt><dd data-k="best"></dd></div></dl>
        </div>
      </div>
    </div>`,
    cards: [
      { t: 'Type what each piece is worth', p: 'Enter what each piece of the course is worth and what came back. The table is there to type into, not to read.',
        m: '<div class="m-row" aria-hidden="true"><span>Midterm</span><span>30%</span><span class="typed">76</span></div>' },
      { t: 'Three numbers that matter', p: 'Your grade so far, the grade you’re certain of even if everything left went to zero, and the best you can still reach.',
        m: '<div class="m-three" aria-hidden="true"><p><b>86</b>so far</p><p><b>26</b>certain</p><p><b>96</b>best</p></div>' },
      { t: 'What you need from here', p: 'Set a target and Nota works out the average you need on what’s left, in one sentence.',
        m: '<div class="m-need" data-need><button type="button" aria-label="Lower the target">−</button><p aria-live="polite">To reach <b data-t>80</b>, you need <b data-n>77</b> on what’s left.</p><button type="button" aria-label="Raise the target">+</button></div>' },
      { t: 'Marks from school email, after you look', p: 'With school email connected, posted marks come to you for review first. Nothing is added until you accept it.',
        m: review('From school email', 'Pathology midterm mark posted: 74', 'Added to Pathology.') },
    ],
    how: [['List the pieces', 'Type what each part of the course is worth, once.'], ['Add marks as they come back', 'Type them in, or accept them from school email after a look.'], ['Read one sentence', 'Where you stand, and the average you need on what’s left for your target.']],
  },
  {
    id: 'settings', name: 'Settings', tint: 'sky',
    line: 'Everything you set once and leave, in one calm window.',
    demo: `<div class="set">
      <aside class="set-side">
        <div class="set-profile"><img src="../assets/buddy-waving-sm.webp" alt="" width="300" height="310" /><div><b>Maya</b><span>Biology, second year</span></div></div>
        <dl class="set-stats"><div><dt>day streak</dt><dd>12</dd></div><div><dt>cards reviewed</dt><dd>860</dd></div><div><dt>lectures finished</dt><dd>14</dd></div></dl>
        <ul class="set-nav" aria-label="Sections"><li class="on">Appearance</li><li>Chat</li><li>School email</li><li>Reminders</li><li>AI and updates</li><li>Beta</li><li>Help</li></ul>
      </aside>
      <div class="set-page">
        <p class="set-h">Appearance</p>
        <div class="set-row"><div><b>Navigation</b><span>A bar across the top, or a rail down the left side.</span></div>${seg('Navigation', ['Top', 'Left'], 'Top', 'data-set="nav"')}</div>
        <div class="set-row"><div><b>Hide weekends</b><span>The week shows Monday to Friday.</span></div>${sw('<span class="sr">Hide weekends</span>', false, 'data-set="weekends"')}</div>
        <div class="set-row"><div><b>Calendar colour</b><span>Glow, calm or bold course colours.</span></div>${seg('Calendar colour', ['Glow', 'Calm', 'Bold'], 'Glow', 'data-set="colour"')}</div>
        <div class="set-row"><div><b>Dark mode</b><span>The same scene at night.</span></div>${sw('<span class="sr">Dark mode</span>', false, 'data-set="dark"')}</div>
        <div class="set-row"><div><b>Eco mode</b><span>No blur and nothing moving: lighter on the battery.</span></div>${sw('<span class="sr">Eco mode</span>', false, 'data-set="eco"')}</div>
        <div class="set-preview" aria-hidden="true" data-nav="top" data-colour="glow"><i class="pv-nav"></i><div class="pv-days"><i style="--c:var(--mint)"></i><i style="--c:var(--rose)"></i><i style="--c:var(--lav)"></i><i style="--c:var(--sun)"></i><i style="--c:var(--mint)"></i><i class="we" style="--c:var(--rose)"></i><i class="we" style="--c:var(--lav)"></i></div></div>
      </div>
    </div>`,
    cards: [
      { t: 'Navigation, top or left', p: 'A bar across the top, or a rail down the left side with icons alone or with their names.',
        m: '<div class="m-nav" aria-hidden="true"><i class="bar"></i><i class="pg"></i></div>' },
      { t: 'Your profile card', p: 'A warm card with the buddy as your picture, your name and three quiet numbers. Nota has no accounts: telling it your name is all there is.',
        m: '<div class="m-prof" aria-hidden="true"><img src="../assets/buddy-happy-sm.webp" alt="" width="300" height="300" /><p><b>Maya</b><span>12 · 860 · 14</span></p></div>' },
      { t: 'Colour, from glow to bold', p: 'Glow lights each course’s colour softly, calm makes it quieter, and bold makes it solid. Dark mode is the same scene at night.',
        m: '<div class="m-sw" aria-hidden="true"><i style="--c:var(--mint)"></i><i style="--c:var(--rose)"></i><i style="--c:var(--lav)"></i><i style="--c:var(--sun)"></i></div>' },
      { t: 'Eco mode', p: 'No blur and nothing moving: lighter on the battery, and still. Reminders can be turned down if they’re too loud.',
        m: '<div class="m-eco" aria-hidden="true"><i></i><i></i></div>' },
    ],
    how: [['Open settings', 'The sliders button in the top bar opens one calm window.'], ['Everything on one page', 'A sidebar of sections and one scrolling page, so every setting is found by looking.'], ['Set it and leave it', 'Everyday tools stay where you use them; only preferences live here.']],
  },
];

(() => {
  const N = window.NOTA || {};
  const X = window.Nota;
  const calm = X.calm;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const at = (path) => new URL(path, HERE).href;
  const img = N.ROSTER_IMAGE ? at(N.ROSTER_IMAGE) : '';
  const L = WHEEL[N.ROSTER_IMAGE] || Object.values(WHEEL)[0];
  for (const f of FN) { // pictures the demos share with the rest of the site
    const fix = (s) => s.replaceAll('src="../assets/', `src="${at('../assets/')}`);
    f.demo = fix(f.demo);
    for (const c of f.cards) c.m = fix(c.m);
  }
  const byId = Object.fromEntries(FN.map((f, i) => [f.id, { ...f, i }]));
  const page = $('#fnpage'), wheel = $('#wheel');

  /* the medallion of a function, cut from the wheel picture: the same pixels, as a background */
  const crop = (id) => {
    const [x, y] = L.spots[id], R = L.radius;
    return `background-image:url('${img}');background-size:${(100 / (2 * R)) * 100}% auto;background-position:${((x - R) / (100 - 2 * R)) * 100}% ${((y - R) / (100 - 2 * R)) * 100}%`;
  };

  /* the wheel under "And everything else.": the picture cropped to its circle, and a real button over each medallion */
  const isDefault = N.ROSTER_IMAGE === 'assets/roster.webp';
  const c = L.circle, k = 100 / (2 * c.r);
  const pic = img
    ? `<img src="${img}"${isDefault ? ` srcset="${at('assets/roster-560.webp')} 560w, ${img} 1024w" sizes="(max-width: 699px) min(94vw, 520px), min(600px, 88vw)"` : ''} width="1024" height="1024" alt="Nota’s buddy under the arch, ringed by nine medallions, one for each function" loading="lazy" decoding="async" style="width:${k * 100}%;left:${-(c.x - c.r) * k}%;top:${-(c.y - c.r) * k}%" />`
    : '<span class="ph" aria-hidden="true"></span>';
  wheel.innerHTML = `<div class="crop">${pic}</div>` +
    FN.map((f) => {
      const [x, y] = L.spots[f.id];
      return `<button class="hs" type="button" data-id="${f.id}" aria-label="${f.name}" style="left:${(x - (c.x - c.r)) * k}%;top:${(y - (c.y - c.r)) * k}%;--size:${2 * L.radius * k}%;--t:var(--${f.tint})"><span class="m" style="${crop(f.id)}"></span>${L.names ? `<span class="name" aria-hidden="true">${f.name}</span>` : ''}</button>`;
    }).join('');
  if (/[?&]hotspots\b/.test(location.search)) wheel.classList.add('show-hs');
  const spot = (id) => $(`.hs[data-id="${id}"]`, wheel);

  /* routes: #/calendar and so on are the pages; no route is the landing page itself. A page is pushed on top of
     wherever the visitor was, so the back button (or the Back pill, or Escape) returns there: to the wheel when the
     page was opened from it. */
  const routeOf = () => { const m = /^#\/([\w-]+)/.exec(location.hash); return m ? m[1] : null; };
  const push = (r) => history.pushState({ nota: 1 }, '', '#/' + r);
  const bare = () => location.pathname + location.search;
  let pendingFrom = null, current = null, opener = null;

  const goBack = () => {
    if (history.state && history.state.nota) history.back();
    else { history.replaceState(null, '', bare()); render(); }
  };
  const showWheel = () => wheel.scrollIntoView({ block: 'center', behavior: 'instant' });
  // Arriving at an address: the page above the wheel is still settling (fonts, pictures), so centre the wheel again
  // once it has, unless the visitor has scrolled or clicked meanwhile.
  const showWheelOnArrival = () => {
    showWheel();
    let moved = false;
    const stop = () => { moved = true; };
    for (const t of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(t, stop, { once: true, passive: true, capture: true });
    const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }));
    loaded.then(() => document.fonts.ready).then(() => requestAnimationFrame(() => { if (!moved) showWheel(); }));
  };
  // A second Escape in a row can close the page without asking first; the address follows when it does.
  page.addEventListener('close', () => {
    if (!current || page.open) return;
    current = null; page.className = 'fnpage'; page.innerHTML = '';
    document.body.classList.remove('locked');
    history.replaceState(history.state, '', bare());
  });
  page.addEventListener('cancel', (e) => { e.preventDefault(); goBack(); });
  wheel.addEventListener('click', (e) => {
    const b = e.target.closest('.hs');
    if (!b) return;
    pendingFrom = { id: b.dataset.id, el: b };
    opener = b;
    push(b.dataset.id);
    render();
  });
  // links to a function from elsewhere on the page (the Library link in the nav)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#/"]');
    if (!a || e.defaultPrevented || page.contains(a)) return;
    e.preventDefault();
    const r = a.getAttribute('href').slice(2);
    if (!byId[r]) { showWheel(); return; }
    opener = a;
    push(r);
    render();
  });

  function render() {
    const r = routeOf();
    if (r && byId[r]) { if (current !== r) openPage(byId[r]); return; }
    if (r) { history.replaceState(history.state, '', r === 'all' ? '#everything' : bare()); if (r === 'all') showWheelOnArrival(); }
    if (page.open && current) closePage();
  }

  /* a page */
  const card = (m) => `<article class="fcard glass st"><div class="mini">${m.m}</div><h3>${m.t}</h3><p>${m.p}</p></article>`;
  const build = (f) => {
    const prev = FN[(f.i + FN.length - 1) % FN.length], next = FN[(f.i + 1) % FN.length];
    page.dataset.fn = f.id;
    page.style.setProperty('--t', `var(--${f.tint})`);
    page.innerHTML = `<div class="fn-bg" aria-hidden="true"></div>
      <div class="fn-inner">
        <div data-ghosts="page"></div>
        <header class="fn-top">
          <a class="pill line back st" href="#everything" data-back><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3M7 4 3 8l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Back</a>
          <div class="fn-head">
            <div class="fn-copy">
              <p class="label st"><i></i>${f.i + 1} of ${FN.length}</p>
              <h1 class="st" id="fn-title" tabindex="-1">${f.name}</h1>
              <p class="fn-line st">${f.line}</p>
            </div>
            <div class="fn-medal" aria-hidden="true"><span style="${crop(f.id)}"></span></div>
          </div>
        </header>
        <section class="fn-demo glass st" aria-label="${f.name}, a live example">${f.demo}</section>
        <section class="fn-cards" aria-label="What it does">${f.cards.map(card).join('')}</section>
        <section class="fn-how st" aria-labelledby="fn-how-h"><h2 id="fn-how-h">How it works</h2><ol>${f.how.map(([h, p], n) => `<li><b>${n + 1}</b><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></section>
        <footer class="fn-foot st">
          <nav class="fn-pn" aria-label="Other functions"><a href="#/${prev.id}" data-swap><span>Previous</span>${prev.name}</a><a href="#/${next.id}" data-swap class="next"><span>Next</span>${next.name}</a></nav>
          <div class="fn-cta"><a class="pill black big" href="#" data-link="DOWNLOAD_URL">Get Nota ${ARROW}</a><a class="pill line big" href="#" data-link="WEB_APP_URL">Open web app</a></div>
        </footer>
      </div>`;
    X.makeGhosts($('[data-ghosts]', page), 'page');
    X.link(page);
    for (const a of $$('[data-link]', page)) a.addEventListener('click', (e) => a.getAttribute('href') === '#' && e.preventDefault());
    $$('.st', page).forEach((el, n) => el.style.setProperty('--i', Math.min(n, 9)));
    $('[data-back]', page).addEventListener('click', (e) => { e.preventDefault(); goBack(); });
    for (const a of $$('[data-swap]', page)) a.addEventListener('click', (e) => { e.preventDefault(); history.replaceState(history.state, '', a.getAttribute('href')); render(); });
    INIT[f.id]?.(page);
  };

  const EASE = 'cubic-bezier(0.22, 0.8, 0.2, 1)';
  const fly = (r, id) => {
    const el = document.createElement('div');
    el.className = 'fly';
    el.setAttribute('style', `${crop(id)};left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`);
    page.appendChild(el);
    return el;
  };
  // the page's colour as a circle: from the medallion's size to past the farthest corner of the screen
  const circle = (r, grown) => {
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const far = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + 2;
    return `circle(${grown ? far : r.width / 2}px at ${cx}px ${cy}px)`;
  };
  const toward = (from, to) => `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) scale(${to.width / from.width})`;

  async function openPage(f) {
    const from = pendingFrom && pendingFrom.id === f.id ? pendingFrom.el : null;
    pendingFrom = null;
    const swapping = page.open;
    current = f.id;
    page.classList.remove('built', 'leaving', 'wait-medal');
    build(f);
    if (!page.open) { page.showModal(); document.body.classList.add('locked'); }
    page.scrollTop = 0;
    X.ghostsMoved();
    const settle = () => $('#fn-title', page).focus({ preventScroll: true });
    if (calm) { page.classList.add('built'); settle(); return; }
    if (!from) {
      // straight from an address, or the next function: the page fades up and builds in
      page.animate([{ opacity: swapping ? 0.4 : 0 }, { opacity: 1 }], { duration: swapping ? 300 : 420, easing: 'ease-out' });
      requestAnimationFrame(() => requestAnimationFrame(() => page.classList.add('built')));
      settle();
      return;
    }
    // the medallion grows into the page: its colour opens out from it, the medallion flies to its place, the wheel fades
    page.classList.add('wait-medal');
    const r0 = from.getBoundingClientRect(), r1 = $('.fn-medal span', page).getBoundingClientRect();
    const bg = $('.fn-bg', page), clone = fly(r0, f.id);
    const grow = bg.animate([{ clipPath: circle(r0, false) }, { clipPath: circle(r0, true) }], { duration: 640, easing: EASE });
    const move = clone.animate([{ transform: 'none' }, { transform: toward(r0, r1) }], { duration: 780, easing: EASE, fill: 'forwards' });
    wheel.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: 0.96 }], { duration: 380, easing: 'ease-out', fill: 'forwards' });
    setTimeout(() => page.classList.add('built'), 280);
    settle();
    await Promise.all([grow.finished, move.finished]).catch(() => {});
    if (current !== f.id) return;
    page.classList.remove('wait-medal');
    clone.remove();
  }

  async function closePage() {
    const id = current, back = opener;
    current = null; opener = null;
    const s = spot(id), r1 = s.getBoundingClientRect();
    const onScreen = r1.width > 0 && r1.bottom > 0 && r1.top < innerHeight;
    const done = () => {
      page.close(); page.className = 'fnpage'; page.innerHTML = '';
      page.getAnimations().forEach((a) => a.cancel());
      wheel.getAnimations().forEach((a) => a.cancel());
      document.body.classList.remove('locked');
      const to = back && back.isConnected ? back : onScreen ? s : null;
      if (to) to.focus({ preventScroll: true });
    };
    if (calm) return done();
    if (!onScreen) {
      // opened from somewhere else on the page: the page just fades away
      await page.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {});
      if (current) { page.getAnimations().forEach((a) => a.cancel()); return; }
      return done();
    }
    // back to the wheel: the page folds back into its medallion
    wheel.getAnimations().forEach((a) => a.cancel());
    const medal = $('.fn-medal span', page), r0 = medal.getBoundingClientRect();
    page.classList.add('leaving');
    page.classList.remove('built');
    const bg = $('.fn-bg', page);
    const shrink = bg.animate([{ clipPath: circle(r1, true) }, { clipPath: circle(r1, false), offset: 0.85 }, { clipPath: circle(r1, false), opacity: 0 }], { duration: 560, easing: EASE, fill: 'forwards' });
    if (r0.bottom > 0 && r0.top < innerHeight) {
      const clone = fly(r1, id);
      medal.style.visibility = 'hidden';
      clone.animate([{ transform: toward(r1, r0) }, { transform: 'none' }], { duration: 520, easing: EASE, fill: 'forwards' });
    }
    wheel.animate([{ opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1 }], { duration: 420, delay: 120, easing: 'ease-out', fill: 'backwards' });
    await shrink.finished.catch(() => {});
    if (current) return; // another page opened meanwhile
    done();
  }

  /* the live parts of each page */
  const pressTick = (b) => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); return on; };
  const later = (fn, ms) => setTimeout(() => page.isConnected && page.open && fn(), ms);
  const common = (root) => {
    for (const b of $$('.tick', root)) if (!b.closest('.li-row, .pl-tasks')) b.addEventListener('click', () => { pressTick(b); b.closest('li')?.classList.toggle('done', b.getAttribute('aria-pressed') === 'true'); });
    for (const r of $$('[data-review]', root)) {
      const out = $('.m-done', r);
      $('[data-accept]', r).addEventListener('click', () => { r.classList.add('ok'); out.textContent = out.dataset.done; });
      $('[data-skip]', r).addEventListener('click', () => { r.classList.add('ok'); out.textContent = 'Skipped. Nothing was added.'; });
    }
    for (const g of $$('.seg', root)) g.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      for (const o of $$('button', g)) o.setAttribute('aria-checked', String(o === b));
      g.dispatchEvent(new CustomEvent('pick', { detail: b.dataset.v, bubbles: true }));
    });
    for (const s of $$('.switch', root)) s.addEventListener('click', () => { const on = s.getAttribute('aria-checked') !== 'true'; s.setAttribute('aria-checked', String(on)); s.dispatchEvent(new CustomEvent('flip', { detail: on, bubbles: true })); });
  };

  const INIT = {
    calendar(root) {
      common(root);
      const week = $('.week', root);
      $('[data-weekends]', root).addEventListener('flip', (e) => (week.dataset.weekends = e.detail ? 'hidden' : 'shown'));
      // a narrow week starts Monday to Friday, so every block has room for its name
      if ($('.cal-main', root).clientWidth < 480) { week.dataset.weekends = 'hidden'; $('[data-weekends]', root).setAttribute('aria-checked', 'true'); }
      const d = $('[data-drift]', root);
      if (calm) d.classList.add('go'); else later(() => d.classList.add('go'), 1600);
      $('[data-colour]', root).addEventListener('pick', (e) => ($('.m-colour', root).dataset.mode = e.detail));
    },
    flashcards(root) {
      common(root);
      const CARDS = [
        ['Where in the cell does glycolysis happen?', 'In the cytoplasm. One glucose becomes two pyruvate.', CELL],
        ['How much ATP does glycolysis make, net?', 'Two ATP per glucose, and two NADH.', PATH2],
        ['Which enzyme is the main control point of glycolysis?', 'Phosphofructokinase-1 (PFK-1).', PATH3],
      ];
      let n = 0;
      const cardEl = $('[data-card]', root), show = $('[data-show]', root), rate = $('.fl-rate', root), num = $('[data-n]', root);
      const draw = () => {
        const [q, a, svg] = CARDS[n];
        cardEl.classList.remove('back');
        cardEl.innerHTML = `<div class="face f"><p class="fl-q">${q}</p></div><div class="face b"><div class="fl-dia">${svg}</div><p class="fl-a">${a}</p></div>`;
        num.textContent = n + 1;
        show.hidden = false; rate.hidden = true;
      };
      show.addEventListener('click', () => { cardEl.classList.add('back'); show.hidden = true; rate.hidden = false; $('button', rate).focus(); });
      rate.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; n = (n + 1) % CARDS.length; draw(); show.focus(); });
      draw();
    },
    island(root) { X.wireIsland($('.island-view', root)); },
    search(root) {
      const DATA = [
        ['pictures', 'Picture review', 'Biochemistry · 12 pictures left', 'Carries on the picture review where you left it.', 'pictures images'],
        ['place', 'Calendar', 'Go to'], ['place', 'Library', 'Go to'], ['place', 'Flashcards', 'Go to'], ['place', 'Grades', 'Go to'],
        ['course', 'Physiology', '6 lectures'], ['course', 'Pathology', '7 lectures'], ['course', 'Biochemistry', '9 lectures'], ['course', 'Anatomy', '6 labs'],
        ['due', 'Physiology midterm', 'Thursday, December 17, 10 am'], ['due', 'Pathology quiz', 'Today, 2 pm'], ['due', 'Lab report', 'Friday, December 11, 5 pm'],
        ['doc', 'Physiology lecture 4: Membrane potential', 'Slides, 32 pages'], ['doc', 'Biochemistry lecture 2: Glycolysis', 'Slides, 28 pages'], ['doc', 'Pathology lecture 3: Acute inflammation', 'Slides, 40 pages'],
        ['note', 'Membrane transport, my summary', 'Note in Physiology'],
        ['topic', 'Membrane potential', 'Physiology, 3 lectures'], ['topic', 'Inflammation', 'Pathology and Physiology'], ['topic', 'Enzymes', 'Biochemistry, 4 lectures'],
        ['passage', '…the resting membrane potential depends mostly on potassium leaking out of the cell…', 'Physiology lecture 4 · page 14'],
        ['passage', '…the sodium–potassium pump keeps up the gradients the membrane potential depends on…', 'Physiology lecture 4 · page 16'],
        ['passage', '…glycolysis happens in the cytoplasm and splits one glucose into two pyruvate…', 'Biochemistry lecture 2 · page 6'],
        ['passage', '…acute inflammation begins within minutes: small vessels widen and leak…', 'Pathology lecture 3 · page 3'],
      ];
      const GROUP = { pictures: 'Picture review', place: 'Go to', course: 'Courses', due: 'Deadlines', doc: 'Documents', note: 'Notes', topic: 'Topics', passage: 'Inside your documents', ask: 'Still looking?' };
      const OPEN = { place: (t) => `Goes to ${t}.`, course: (t) => `Opens ${t} in the library.`, due: () => 'Opens it on its day in the calendar.', doc: (t) => `Opens ${t}.`, note: () => 'Opens the note.', topic: (t) => `Shows ${t} on the map.`, passage: (t, s) => `Opens ${s.replace(' · ', ' at ')}, with the words marked.`, ask: () => 'Asks the tutor. This is the only row that uses AI.' };
      const q = $('[data-q]', root), list = $('.se-list', root), out = $('.se-open', root);
      const esc = (t) => t.replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
      let rows = [], active = 0;
      const mark = (t, words) => words.reduce((h, w) => h.replace(new RegExp(`(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig'), '<mark>$1</mark>'), esc(t));
      const draw = () => {
        const text = q.value.trim(), words = text.toLowerCase().split(/\s+/).filter(Boolean);
        rows = words.length ? DATA.filter(([kd, t, s, , extra = '']) => words.every((w) => `${t} ${s} ${extra}`.toLowerCase().includes(w))) : DATA.filter(([kd]) => kd === 'place' || kd === 'due');
        if (words.length) rows = [...rows.slice(0, 9), ['ask', `Ask the tutor about “${esc(text)}”`, 'Only this row uses AI, and only if you choose it']];
        active = 0;
        let last = '';
        list.innerHTML = rows.map(([kd, t, s], n) => {
          const head = kd !== last ? `<p class="se-g" role="presentation">${GROUP[kd]}</p>` : '';
          last = kd;
          return `${head}<div class="se-r k-${kd}${n === 0 ? ' on' : ''}" role="option" aria-selected="${n === 0}" id="se-${n}" data-n="${n}"><b>${kd === 'ask' ? t : mark(t, words)}</b><span>${s}</span></div>`;
        }).join('') || '<p class="se-none">Nothing yet. Try “membrane” or “quiz”.</p>';
        q.setAttribute('aria-activedescendant', rows.length ? 'se-0' : '');
      };
      const pick = (n, map) => { const [kd, t, s, msg] = rows[n]; out.textContent = map ? 'Shows it on the map.' : msg || OPEN[kd](t, s); };
      const setActive = (n) => { active = (n + rows.length) % rows.length; $$('.se-r', list).forEach((r, i) => { r.classList.toggle('on', i === active); r.setAttribute('aria-selected', String(i === active)); }); q.setAttribute('aria-activedescendant', 'se-' + active); $('#se-' + active, list)?.scrollIntoView({ block: 'nearest' }); };
      q.addEventListener('input', () => { out.textContent = ''; draw(); });
      q.addEventListener('keydown', (e) => {
        if (!rows.length) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
        if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
        if (e.key === 'Enter') { e.preventDefault(); pick(active, e.ctrlKey || e.metaKey); }
      });
      list.addEventListener('click', (e) => { const r = e.target.closest('.se-r'); if (r) { setActive(+r.dataset.n); pick(+r.dataset.n); } });
      draw();
      const WORDS = 'membrane potential';
      const type = (i) => { if (q.value !== WORDS.slice(0, i - 1) && i > 0) return; q.value = WORDS.slice(0, i); draw(); if (i < WORDS.length) later(() => type(i + 1), 70); };
      if (calm) { q.value = WORDS; draw(); } else later(() => type(1), 900);
    },
    chat(root) {
      const A = {
        due: ['What’s due this week?', 'This week: the Pathology quiz today at 2 pm, and your lab report on Friday at 5 pm. The Physiology midterm is next Thursday at 10 am.', 'From your calendar'],
        explain: ['Explain the resting potential simply', 'At rest, the inside of a neuron sits about 70 mV below the outside. Potassium leaks out through open channels and leaves negative charge behind; the sodium–potassium pump keeps the gradients going.', 'Physiology lecture 4, slides 12 to 14'],
        quiz: ['Quiz me on lecture 4', 'Here’s one: which ion’s leak sets most of the resting potential? Answer, and I’ll show you the slide.', 'Physiology lecture 4'],
      };
      const log = $('.ch-log', root), box = $('.ch', root), size = $('.ch-size', root);
      let busy = false;
      const say = (me, them, src) => {
        if (busy) return;
        busy = true;
        log.insertAdjacentHTML('beforeend', `<p class="bubble me">${me}</p>`);
        const dots = document.createElement('p');
        dots.className = 'typing'; dots.innerHTML = '<i></i><i></i><i></i>'; dots.setAttribute('aria-label', 'Writing');
        log.appendChild(dots);
        log.scrollTop = log.scrollHeight;
        later(() => { dots.remove(); log.insertAdjacentHTML('beforeend', `<div class="bubble them"><p>${them}</p>${src ? `<p class="src">${src}</p>` : ''}</div>`); log.scrollTop = log.scrollHeight; busy = false; }, calm ? 0 : 1100);
      };
      $('.ch-chips', root).addEventListener('click', (e) => { const b = e.target.closest('[data-ask]'); if (b) say(...A[b.dataset.ask]); });
      $('.ch-ask', root).addEventListener('submit', (e) => {
        e.preventDefault();
        const i = $('input', e.currentTarget), t = i.value.trim();
        if (!t) return;
        i.value = '';
        say(t.replace(/[&<>]/g, ''), 'In the app, I’d answer that from your own lectures and notes. Here, try one of the questions above.', '');
      });
      size.addEventListener('click', () => { const full = box.dataset.mode !== 'full'; box.dataset.mode = full ? 'full' : 'dock'; size.setAttribute('aria-pressed', String(full)); size.textContent = full ? 'Dock it' : 'Full screen'; });
      later(() => say(...A.explain), 1400);
    },
    library(root) {
      const ring = $('.li-ring .arc', root), num = $('[data-done]', root);
      const count = () => { const n = $$('.li-row .tick[aria-pressed="true"]', root).length; num.textContent = n; ring.style.strokeDasharray = `${(n / 6) * 100} 100`; };
      for (const b of $$('.li-row .tick', root)) b.addEventListener('click', () => { if (pressTick(b)) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } count(); });
      const tabs = $$('[role=tab]', root);
      for (const t of tabs) t.addEventListener('click', () => {
        for (const o of tabs) o.setAttribute('aria-selected', String(o === t));
        for (const p of $$('.li-panel', root)) p.hidden = p.dataset.panel !== t.dataset.tab;
      });
      count();
    },
    plan(root) {
      common(root);
      const done = $('.pl-done', root);
      for (const b of $$('.pl-tasks .tick', root)) b.addEventListener('click', () => {
        b.closest('li').classList.toggle('done', pressTick(b));
        done.hidden = $$('.pl-tasks .tick[aria-pressed="false"]', root).length > 0;
      });
      const whole = $('[data-whole]', root);
      whole.addEventListener('click', () => { const open = whole.getAttribute('aria-expanded') !== 'true'; whole.setAttribute('aria-expanded', String(open)); $('.pl-whole', root).hidden = !open; whole.textContent = open ? 'Hide the whole plan' : 'See the whole plan'; });
      const fix = $('[data-fix]', root);
      fix.addEventListener('click', () => { fix.closest('.m-say').classList.add('ok'); fix.textContent = 'Added. It fits now.'; fix.disabled = true; });
    },
    grades(root) {
      common(root);
      const COURSES = [
        [['Lab reports', 20, 84], ['Quizzes', 10, 91], ['Midterm', 30, null], ['Final exam', 40, null]],
        [['Quizzes', 15, 88], ['Case reports', 25, 79], ['Midterm', 25, 74], ['Final exam', 35, null]],
        [['Problem sets', 20, 93], ['Lab', 20, 85], ['Midterm', 25, 81], ['Final exam', 35, null]],
      ];
      const COL = ['var(--mint)', 'var(--rose)', 'var(--lav)'];
      let ci = 0;
      const body = $('tbody', root), say = $('.gr-say', root), bar = $('.gr-bar', root), target = $('[data-target]', root);
      const fmt = (v) => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1));
      const calc = () => {
        const items = COURSES[ci], t = Math.max(0, Math.min(100, +target.value || 0));
        const back = items.filter((x) => x[2] != null), wBack = back.reduce((a, x) => a + x[1], 0), pts = back.reduce((a, x) => a + (x[1] * x[2]) / 100, 0), left = 100 - wBack;
        const so = wBack ? (pts / wBack) * 100 : null, need = left ? ((t - pts) / left) * 100 : null;
        $('[data-k=so]', root).textContent = so == null ? '–' : fmt(so);
        $('[data-k=certain]', root).textContent = fmt(pts);
        $('[data-k=best]', root).textContent = fmt(pts + left);
        const first = so == null ? 'Nothing is back yet.' : `You have ${fmt(so)} on what’s back so far.`;
        const second = need == null ? `Your course grade is ${fmt(pts)}.` : need <= 0 ? `Your target of ${fmt(t)} is already secured.` : need > 100 ? `Your target of ${fmt(t)} is out of reach now; the best you can still reach is ${fmt(pts + left)}.` : `To reach ${fmt(t)} in the course, you need an average of ${fmt(need)} on what’s left.`;
        say.textContent = `${first} ${second}`;
        bar.innerHTML = items.map(([n, w, m]) => `<span style="flex:${w};--f:${m == null ? 0 : m}%;--c:${COL[ci]}" class="${m == null ? 'left' : ''}"><i></i><em>${n}</em></span>`).join('');
      };
      const table = () => {
        body.innerHTML = COURSES[ci].map(([n, w, m], r) => `<tr><th scope="row">${n}</th><td>${w}%</td><td><input type="number" min="0" max="100" inputmode="decimal" aria-label="${n} mark" placeholder="–" value="${m ?? ''}" data-r="${r}" /></td></tr>`).join('');
        calc();
      };
      body.addEventListener('input', (e) => { const i = e.target.closest('input'); if (!i) return; COURSES[ci][+i.dataset.r][2] = i.value === '' ? null : Math.max(0, Math.min(100, +i.value)); calc(); });
      target.addEventListener('input', calc);
      const tabs = $$('[role=tab]', root);
      for (const t of tabs) t.addEventListener('click', () => { ci = +t.dataset.c; for (const o of tabs) o.setAttribute('aria-selected', String(o === t)); table(); });
      table();
      const need = $('[data-need]', root);
      let tg = 80;
      const upd = () => { $('[data-t]', need).textContent = tg; $('[data-n]', need).textContent = Math.round(Math.max(0, ((tg - 25.9) / 70) * 100)); };
      const [lo, hi] = $$('button', need);
      lo.addEventListener('click', () => { tg = Math.max(60, tg - 5); upd(); });
      hi.addEventListener('click', () => { tg = Math.min(95, tg + 5); upd(); });
      upd();
    },
    settings(root) {
      common(root);
      const pv = $('.set-preview', root), setBox = $('.set', root);
      root.addEventListener('pick', (e) => { const k = e.target.closest('[data-set]')?.dataset.set; if (k) pv.dataset[k] = e.detail; });
      root.addEventListener('flip', (e) => {
        const k = e.target.closest('[data-set]')?.dataset.set;
        if (k === 'weekends') pv.dataset.weekends = e.detail ? 'hidden' : 'shown';
        if (k === 'dark') setBox.classList.toggle('dark', e.detail);
        if (k === 'eco') setBox.classList.toggle('eco', e.detail);
      });
    },
  };

  /* history: on a direct visit to a function, the landing page goes underneath it, scrolled to the wheel, so back
     returns to the wheel */
  addEventListener('popstate', render);
  addEventListener('hashchange', render);
  const first = routeOf();
  if (first && byId[first]) { history.replaceState({ nota: 0 }, '', '#everything'); showWheelOnArrival(); push(first); }
  render();
})();
