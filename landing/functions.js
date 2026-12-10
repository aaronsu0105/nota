/* SCENE: the roster picture (ROSTER_IMAGE in index.html) and where its parts sit, measured from the picture itself.
   size    the picture's own width and height in pixels (it is 3:2)
   spots   each medallion, in reading order (the top row left to right, then down, which is also the Tab order):
           x and y its centre in percent of the picture's width and height, r its radius in percent of the width,
           tip its one line. The names under the medallions are part of the picture.
   buddy   the buddy as a box (x, y, w, h in percent of width and height): the phone grid shows it at the top
   ring    the thin ring of light round the buddy (centre and radii, in percent): the light sweep follows it
   Add ?hotspots to the address to draw the measured circles and the ring over the picture. */
// this folder: the page's own files are found from here, wherever the page is served from
const HERE = document.currentScript.src;
const SCENE = {
  image: 'assets/roster-full.webp', small: 'assets/roster-full-768.webp',
  size: [1536, 1024],
  spots: {
    settings: { x: 30.01, y: 25.59, r: 4.62, tip: 'Make it yours.' },
    calendar: { x: 49.54, y: 18.75, r: 4.56, tip: 'Your week in one calm view.' },
    flashcards: { x: 69.53, y: 25.59, r: 4.62, tip: 'Decks that organize themselves.' },
    grades: { x: 16.08, y: 40.23, r: 4.62, tip: 'Know where you stand.' },
    island: { x: 83.72, y: 40.82, r: 4.62, tip: 'A study world you can walk through.' },
    plan: { x: 18.03, y: 61.33, r: 4.62, tip: 'Your next steps from your objectives.' },
    search: { x: 82.03, y: 61.33, r: 4.62, tip: 'Find anything in seconds.' },
    library: { x: 30.73, y: 76.37, r: 4.69, tip: 'Every lecture, checked off.' },
    chat: { x: 68.49, y: 76.37, r: 4.69, tip: 'A study partner that knows your courses.' },
  },
  buddy: { x: 40.4, y: 40.6, w: 18.9, h: 31.4 },
  ring: { x: 50, y: 50.3, rx: 34.5, ry: 30.6 },
};

/* The roster at night (ROSTER_IMAGE_NIGHT): the same nine medallions, measured from that picture. It has no names
   under the medallions, so the page writes them (labels: true). */
const NIGHT = {
  image: 'assets/roster-night.webp', small: 'assets/roster-night-768.webp',
  size: [1536, 1024], labels: true,
  // It is framed closer than the day picture, so it is shown a little smaller and moved, to put its medallions where
  // the day ones are: the scene keeps its size when the theme changes. (Fitted to the nine medallions.)
  fit: { s: 0.895, x: 4.81, y: 6.72 },
  spots: {
    settings: { x: 29.72, y: 21.53, r: 5.23 },
    calendar: { x: 50.23, y: 14.01, r: 5.33 },
    flashcards: { x: 70.93, y: 21.53, r: 5.26 },
    grades: { x: 15.72, y: 37.84, r: 5.25 },
    island: { x: 84.86, y: 37.94, r: 5.19 },
    plan: { x: 15.4, y: 60.79, r: 5.18 },
    search: { x: 85.16, y: 61.72, r: 5.4 },
    library: { x: 28.48, y: 76.51, r: 5.18 },
    chat: { x: 71.91, y: 77.0, r: 5.27 },
  },
  buddy: { x: 39.2, y: 34.5, w: 21.8, h: 40 },
  ring: { x: 50, y: 49.8, rx: 36.6, ry: 35 },
};
for (const id in NIGHT.spots) NIGHT.spots[id].tip = SCENE.spots[id].tip;

/* The nine pages. Every one has the same parts: what it is, a large live example, a few things it does (each
   with a small live example), how it works in three steps, and the way on. */
const ARROW = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const tick = (label, on = false) => `<button class="tick" type="button" aria-pressed="${on}" aria-label="${label}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
const sw = (label, on = false, attr = '') => `<button class="switch" type="button" role="switch" aria-checked="${on}" ${attr}><span class="track" aria-hidden="true"><span class="knob"></span></span>${label}</button>`;
const seg = (name, opts, on, attr) => `<div class="seg" role="radiogroup" aria-label="${name}" ${attr}>${opts.map((o) => `<button type="button" role="radio" aria-checked="${o === on}" data-v="${o.toLowerCase()}">${o}</button>`).join('')}</div>`;
const ev = (d, h, len, c, b, s, rest, cls = '') => `<p class="ev${cls}" role="listitem" style="--d:${d};--h:${h};--len:${len};--c:var(--${c})"><b><span class="l">${b}</span><span class="s" aria-hidden="true">${s}</span></b> ${rest}</p>`;
const review = (from, what, done) => `<div class="m-review" data-review><p class="m-from">${from}</p><p class="m-what">${what}</p><div class="m-btns"><button type="button" class="pill black" data-accept>Accept</button><button type="button" class="pill line" data-skip>Skip</button></div><p class="m-done" aria-live="polite" data-done="${done}"></p></div>`;

const MEMBRANE = '<svg viewBox="0 0 240 120" aria-hidden="true"><rect x="0" y="48" width="240" height="24" fill="#efe1d2"/><g fill="#d9cde6">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<circle cx="${10 + i * 20}" cy="52" r="5"/><circle cx="${10 + i * 20}" cy="68" r="5"/>`).join('') + '</g><rect x="104" y="42" width="22" height="36" rx="6" fill="#a6beb2"/><path d="M115 86V30M108 38l7-8 7 8" stroke="#3a2f3a" stroke-width="2" fill="none"/><text x="132" y="26" font-size="12" fill="#3a2f3a">K+ leaks out</text><text x="6" y="22" font-size="11" fill="#6b6068">outside</text><text x="6" y="108" font-size="11" fill="#6b6068">inside: about -70 mV</text></svg>';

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
        m: '<img class="m-shot fit" src="assets/app-set-colour.webp" alt="Nota’s Calendar colour setting: Calm, Glow or Bold" loading="lazy" decoding="async" />' },
      { t: 'Weekends, only if you want them', p: 'Hide weekends and the week shows Monday to Friday. Anything on a weekend still shows as a small note beside Friday or Monday.',
        m: '<img class="m-shot fit" src="assets/app-cal-weekends.webp" alt="Nota’s Hide weekends setting: the week shows Monday to Friday, and weekend items show as a small note" loading="lazy" decoding="async" />' },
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
    // the same flashcards page as on the landing page, which is the app's own: shelf, Study, turn and rate
    demo: '<div class="fx fn-fx" data-fx></div>',
    cards: [
      { t: 'Titles that say what’s inside', p: 'Every deck gets a title from what is in it, with what is due and when you last studied it. Press D to switch decks while you study.',
        m: '<img class="m-shot fit" src="assets/app-fx-titles.webp" alt="Three decks on Nota’s flashcard shelf, each titled after what is in it, with cards due and new" loading="lazy" decoding="async" />' },
      { t: 'One deck per picture review', p: 'The pictures you pick from a lecture become their own deck by default. Merging, moving or splitting decks is there when you want it, and each change undoes with one tap.',
        m: '<div class="m-pics" aria-hidden="true"><span class="p"></span><span class="p"></span><span class="p"></span><span class="arrow">→</span><span class="deck">Its own deck</span><span class="merge">Merge</span></div>' },
      { t: 'The right diagram, found for you', p: 'For each card, Nota looks through the lecture’s slides for the clearest picture of its term, and shows it large. You can always swap it.',
        m: '<div class="m-find" aria-hidden="true"><span></span><span class="hit"><i></i></span><span></span></div>' },
      { t: 'Flip and rate', p: 'Space shows the answer; then rate it Again, Hard, Good or Easy. Hard cards come back sooner, easy ones later.',
        m: '<img class="m-shot fit" src="assets/app-fx-rate.webp" alt="A turned card in Nota with Again, Hard, Good and Easy below it" loading="lazy" decoding="async" />' },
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
      { t: 'A hill for each course', p: 'Every course is a hill with its own landmark. The greener and fuller it is, the more of it you know.', m: '<img class="m-shot" src="assets/island-hill.webp" alt="A close view of one course’s hill on the island, with its houses, trees and windmills" width="720" height="405" loading="lazy" decoding="async" />' },
      { t: 'Windows that light up', p: 'Each lecture is a house. Its windows light up as the material becomes secure.',
        m: '<img class="m-shot" src="assets/island-houses.webp" alt="Houses on the island at dusk, some with lit windows" width="720" height="405" loading="lazy" decoding="async" />' },
      { t: 'The path is your plan', p: 'A dotted path runs from hill to hill along your study plan. Pins mark what’s due, and a flag on a summit is an exam.',
        m: '<img class="m-shot" src="assets/island-flags.webp" alt="Flags on the island for what is due: Exam 2 in 9 days, Weekly quiz in 2 days, Lab report in 5 days" width="720" height="405" loading="lazy" decoding="async" />' },
      { t: 'Mist over what you haven’t opened', p: 'Pages you haven’t read yet sit under mist. Open them and it lifts.',
        m: '<img class="m-shot" src="assets/island-mist.webp" alt="A hill on the island half under mist, where pages have not been opened yet" width="720" height="405" loading="lazy" decoding="async" />' },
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
        m: '<img class="m-shot fit" src="assets/app-se-box.webp" alt="Nota’s Find anything box: typing membrane finds the note Resting membrane potential" loading="lazy" decoding="async" />' },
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
        m: '<img class="m-shot fit" src="assets/app-ch-ask.webp" alt="Nota’s chat listing what is coming up (Pathology quiz tomorrow, lab report Friday) and next steps such as Quiz me on Physiology Lecture 5" loading="lazy" decoding="async" />' },
      { t: 'Docked beside your work', p: 'The chat sits beside the page you’re reading, so the lecture stays in view. Close it or make it compact when you don’t need it.',
        m: '<img class="m-shot" src="assets/app-ch-dock.webp" alt="Nota’s chat docked beside the week calendar" loading="lazy" decoding="async" />' },
      { t: 'Full screen when you need it', p: 'Open it full screen to think something through. Go to another page and it docks itself beside it.',
        m: '<img class="m-shot" src="assets/app-ch-full.webp" alt="Nota’s chat full screen: Good evening, with what is coming up, next steps and what is worth a look today" loading="lazy" decoding="async" />' },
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
        m: '<img class="m-shot fit" src="assets/app-li-courses.webp" alt="Course cards in Nota’s library, each in its colour, with what is next and the grade so far" loading="lazy" decoding="async" />' },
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
    // laid out as the app's Plan (ObjectivePlan.tsx): a status line, then today's objectives under their lectures
    demo: `<div class="pl">
      <div class="pl-head"><p>Tuesday 8 December</p><h3>Today</h3></div>
      <div class="pl-status"><p><i class="pl-dot"></i>On track for your Physiology exam.</p><p class="pl-count"><b>9</b> days to Physiology</p></div>
      ${[['var(--mint)', 'Lecture 3 · Body fluids and transport', ['Compare primary and secondary active transport']],
         ['var(--mint)', 'Lecture 4 · Membrane potential', ['Explain how the resting membrane potential arises']],
         ['var(--rose)', 'Lecture 2 · Acute inflammation', ['Describe the vascular changes in acute inflammation']]].map(([c, lec, objs]) => `
      <div class="pl-lec"><p class="pl-lab"><i style="--c:${c}"></i>${lec}<span>Slides</span><span>Pictures</span></p>
        <ul class="pl-tasks">${objs.map((o) => `<li>${tick(o)}<span>${o}</span></li>`).join('')}</ul></div>`).join('')}
      <p class="pl-done" hidden>All done for today.</p>
      <p class="pl-next">Tomorrow: 2 tasks</p>
      <button class="pill line" type="button" aria-expanded="false" data-whole>See the whole plan</button>
      <div class="pl-whole" hidden>
        <p class="pl-set">Time a day <b>1 h 30 min</b> <span>Days off</span> <span>none</span></p>
        <p><span class="pl-ex"><b style="--c:var(--mint)">Physiology</b> · Physiology midterm, 17 Dec</span><span>2 of 9 done · review from 16 Dec</span><em>on track</em></p>
        <p><span class="pl-ex"><b style="--c:var(--rose)">Pathology</b> · Pathology midterm, 22 Dec</span><span>1 of 6 done · review from 20 Dec</span><em>on track</em></p>
      </div>
    </div>`,
    cards: [
      { t: 'Just today', p: 'The page answers one question: what should I do today? A few tasks, each a plain sentence to tick.',
        m: '<img class="m-shot" src="assets/app-pl-today.webp" alt="Nota’s Plan for today: on track for the Physiology exam in 8 days, with one objective each from Physiology and Pathology" loading="lazy" decoding="async" />' },
      { t: 'Made from your objectives', p: 'Underneath, the plan works from each course’s learning objectives and your exam dates. You never have to manage it.',
        m: '<img class="m-shot fit" src="assets/app-pl-exams.webp" alt="Nota’s whole plan: Physiology midterm, 2 of 9 objectives done, and Pathology midterm, 1 of 6, both on track" loading="lazy" decoding="async" />' },
      { t: 'One list', p: 'Tick a task here and it’s ticked in the tracker too. There’s only ever one list.',
        m: '<img class="m-shot fit" src="assets/app-pl-ticks.webp" alt="Two objectives to tick in Nota’s Plan, each under its lecture with links to the slides and pictures" loading="lazy" decoding="async" />' },
      { t: 'Said once, plainly', p: 'If something won’t fit before an exam, Nota says so once, with the one button that fixes it.',
        m: '<img class="m-shot fit" src="assets/app-pl-fit.webp" alt="Nota’s Plan saying you need about 1 h a day to cover everything before the Physiology exam, with a Study 1 h a day button" loading="lazy" decoding="async" />' },
    ],
    how: [['Add your exams', 'Each exam knows which lectures it covers.'], ['The plan is worked out', 'From each course’s learning objectives, spread over the days before each exam.'], ['Tick today’s few', 'Open the plan, do what it says, tick it. That’s all.']],
  },
  {
    id: 'grades', name: 'Grades', tint: 'rose',
    line: 'Where you stand in each course, and what you need from here.',
    // the app's Grades page: courses down the side, then the answer first (an arc of a hundred ticks), one sentence,
    // a line of a hundred ticks with the target standing in it, and the table to type into
    demo: `<div class="gr">
      <nav class="gr-list" aria-label="Courses"><p class="gr-h">Grades</p><ul></ul></nav>
      <section class="gr-page" aria-live="off">
        <p class="gr-eye" data-k="name"></p>
        <div class="gr-top">
          <div class="gr-arc"><svg viewBox="0 0 320 166" role="img" data-arc></svg><div class="gr-mid"><p class="gr-big"><b data-k="so"></b><span>%</span></p><p class="gr-on" data-k="on"></p></div></div>
          <dl class="gr-nums">
            <div><dd><b data-k="bank"></b><span>%</span></dd><dt>in the bank</dt></div>
            <div><dd><b data-k="best"></b><span>%</span></dd><dt>best possible</dt></div>
            <div><dd><input data-target inputmode="decimal" value="80" aria-label="Aiming for, percent" /><span>%</span></dd><dt><label>aiming for</label></dt></div>
          </dl>
        </div>
        <p class="gr-say" role="status" aria-live="polite"></p>
        <div class="gr-line"><div class="gr-ticks" role="img" data-line></div><div class="gr-scale"><span>0</span><span class="t" data-k="tl"></span><span>100</span></div></div>
        <table class="gr-table">
          <thead><tr><th scope="col">Assessment</th><th scope="col">Worth</th><th scope="col">Your mark</th><th scope="col">Adds</th></tr></thead>
          <tbody></tbody>
          <tfoot><tr><td><button type="button" class="gr-add">+ Add an assessment</button></td><td data-k="listed"></td><td colspan="2" data-k="whole"></td></tr></tfoot>
        </table>
      </section>
    </div>`,
    cards: [
      { t: 'Type what each piece is worth', p: 'List each assessment, what it is worth and the mark that came back. It saves by itself as you type, and the worth is in your course outline if you need to look.',
        m: '<img class="m-shot fit" src="assets/app-gr-worth.webp" alt="Nota’s grades table: each assessment with its worth, your mark and what it adds" loading="lazy" decoding="async" />' },
      { t: 'The answer first', p: 'Your mark so far in an arc of a hundred ticks, then what is already in the bank and the best you can still finish with.',
        m: '<img class="m-shot fit" src="assets/app-gr-answer.webp" alt="Nota’s grade so far, 78.3% on the 40% marked, with what is in the bank, the best possible and the target" loading="lazy" decoding="async" />' },
      { t: 'What you need from here', p: 'Say what you are aiming for and Nota says, in one sentence, what you need on what is left. The target stands as one tall tick among the hundred.',
        m: '<img class="m-shot fit" src="assets/app-gr-need.webp" alt="Nota saying you need 81.2% on the 60% still to come to finish with 80%, above a line to the target" loading="lazy" decoding="async" />' },
      { t: 'Marks from school email, after you look', p: 'With school email connected, a posted mark waits for you to look at it, with its worth found in the course outline. Nothing is added until you accept it.',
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
        m: '<img class="m-shot fit" src="assets/app-set-nav.webp" alt="Nota’s Navigation setting: a bar across the top, or a rail down the left side" loading="lazy" decoding="async" />' },
      { t: 'Your profile card', p: 'A warm card with the buddy as your picture, your name and three quiet numbers. Nota has no accounts: telling it your name is all there is.',
        m: '<img class="m-shot fit" src="assets/app-set-card.webp" alt="Nota’s setting for your profile card in the calendar panel" loading="lazy" decoding="async" />' },
      { t: 'Colour, from glow to bold', p: 'Glow lights each course’s colour softly, calm makes it quieter, and bold makes it solid. Dark mode is the same scene at night.',
        m: '<img class="m-shot fit" src="assets/app-set-colour.webp" alt="Nota’s Calendar colour setting: Calm, Glow or Bold" loading="lazy" decoding="async" />' },
      { t: 'Eco mode', p: 'No blur and nothing moving: lighter on the battery, and still. Reminders can be turned down if they’re too loud.',
        m: '<img class="m-shot fit" src="assets/app-set-eco.webp" alt="Nota’s Eco mode setting: no blur and nothing moving" loading="lazy" decoding="async" />' },
    ],
    how: [['Open settings', 'The sliders button in the top bar opens one calm window.'], ['Everything on one page', 'A sidebar of sections and one scrolling page, so every setting is found by looking.'], ['Set it and leave it', 'Everyday tools stay where you use them; only preferences live here.']],
  },
];

(() => {
  const N = window.NOTA || {};
  const X = window.Nota;
  const calm = () => document.documentElement.classList.contains('still') || X.reduced; // the rail's toggle can change it at any time
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const at = (path) => new URL(path, HERE).href;
  for (const f of FN) { // pictures the demos share with the rest of the site
    const fix = (t) => t.replaceAll('src="../assets/', `src="${at('../assets/')}`).replaceAll('src="assets/', `src="${at('assets/')}`);
    f.demo = fix(f.demo);
    for (const c of f.cards) c.m = fix(c.m);
  }
  const byId = Object.fromEntries(FN.map((f, i) => [f.id, { ...f, i }]));
  const page = $('#fnpage'), roster = $('#roster');
  const EASE = 'cubic-bezier(0.22, 0.8, 0.2, 1)';

  /* the picture, and its parts cut from it: the same pixels, as a background. Day or night, with the theme. */
  let SC, W, H, full, smallPic;
  const pickScene = () => {
    SC = document.documentElement.dataset.theme === 'dark' && N.ROSTER_IMAGE_NIGHT ? { ...NIGHT, image: N.ROSTER_IMAGE_NIGHT } : { ...SCENE, image: N.ROSTER_IMAGE || SCENE.image };
    [W, H] = SC.size;
    full = at(SC.image); smallPic = at(SC.small);
  };
  pickScene();
  // a box of the picture, in its own pixels, shown by an element of the box's shape
  const cut = (left, top, w, h) => `background-image:url('${full}');background-size:${(W / w) * 100}% auto;background-position:${(left / (W - w)) * 100}% ${(top / (H - h)) * 100}%`;
  // a medallion; k shrinks the circle and dy moves it, in radii
  const disc = (id, k = 1, dy = 0) => {
    const p = SC.spots[id], r = (p.r / 100) * W, rr = r * k;
    return cut((p.x / 100) * W - rr, (p.y / 100) * H + dy * r - rr, 2 * rr, 2 * rr);
  };
  const crop = (id) => disc(id);
  // The day picture has the names baked in just under each medallion, and the full circle catches the top of that pill.
  // The phone tiles, the page's big medallion and the flight between them use the medallion without it.
  const TILE = [0.84, -0.12], MEDAL = [0.9, -0.1];
  // where that inner circle sits inside a medallion's box on screen
  const inner = (r, [k, dy]) => {
    const R = r.width / 2, left = r.left + R - k * R, top = r.top + R + dy * R - k * R;
    return { left, top, width: 2 * k * R, height: 2 * k * R, right: left + 2 * k * R, bottom: top + 2 * k * R };
  };
  const narrow = () => matchMedia('(max-width: 767px), (max-aspect-ratio: 5 / 4)').matches; // as in functions.css
  const look = (id) => (narrow() ? disc(id, ...TILE) : disc(id, ...MEDAL));
  const boxOf = (el) => (narrow() ? el.getBoundingClientRect() : inner(el.getBoundingClientRect(), MEDAL)); // its box on screen
  const pic = (attrs) => `<img src="${full}" srcset="${smallPic} 768w, ${full} 1536w" width="${W}" height="${H}" decoding="async" ${attrs} />`;
  const ALT = 'Nota’s buddy under a pastel arch, ringed by nine frosted medallions, one for each function';

  /* the roster: the scene in the "And everything else" section, a button on each medallion */
  const ids = Object.keys(SCENE.spots);
  let around = ids;
  const draw = () => {
    const B = SC.buddy, RG = SC.ring, F = SC.fit || { s: 1, x: 0, y: 0 };
    const box = `left:${F.x}%;top:${F.y}%;width:${F.s * 100}%;height:${F.s * 100}%`;
    const ring = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><filter id="b"><feGaussianBlur stdDeviation="4"/></filter><ellipse cx="${(RG.x / 100) * W}" cy="${(RG.y / 100) * H}" rx="${(RG.rx / 100) * W}" ry="${(RG.ry / 100) * H}" fill="none" stroke="white" stroke-width="12" filter="url(#b)"/></svg>`;
    roster.style.setProperty('--ring', `url("data:image/svg+xml,${encodeURIComponent(ring)}")`);
    roster.style.setProperty('--rx', RG.x + '%');
    roster.style.setProperty('--ry', RG.y + '%');
    roster.classList.toggle('named', !!SC.labels);
    const bw = (B.w / 100) * W, bh = (B.h / 100) * H;
    roster.innerHTML = `<div class="rs-wide"><div class="rs-stage"><div class="rs-move">
      <div class="rs-pic" style="${box}">${pic(`sizes="min(1280px, 100vw)" alt="${ALT}"`)}</div>
      <div class="rs-sweep" aria-hidden="true" style="${box}"><i></i></div>
      ${ids.map((id, n) => {
        const q = SC.spots[id], f = byId[id], p = { x: +(q.x * F.s + F.x).toFixed(2), y: +(q.y * F.s + F.y).toFixed(2), r: +(q.r * F.s).toFixed(2), tip: q.tip };
        return `<button class="rs${p.y > 70 ? ' low' : ''}${p.x > 75 ? ' east' : p.x < 25 ? ' west' : ''}" type="button" data-id="${id}" aria-label="${f.name}" aria-describedby="tip-${id}" style="--x:${p.x};--y:${p.y};--r:${p.r};--t:var(--${f.tint});--fl:${(5.2 + (n % 4) * 0.8).toFixed(1)}s;--fd:${(-n * 1.3).toFixed(1)}s"><span class="rs-glow" aria-hidden="true"></span><span class="rs-m" aria-hidden="true" style="${crop(id)}"></span>${SC.labels ? `<span class="rs-name" aria-hidden="true">${f.name}</span>` : ''}<span class="rs-tip" role="tooltip" id="tip-${id}">${p.tip}</span></button>`;
      }).join('')}
    </div></div></div>
    <div class="rs-small">
      <span class="rs-buddy" aria-hidden="true" style="--ba:${bw.toFixed(1)} / ${bh.toFixed(1)};${cut((B.x / 100) * W, (B.y / 100) * H, bw, bh)}"></span>
      <ul class="rs-grid">${FN.map((f) => `<li><button class="rt" type="button" data-id="${f.id}"><span class="rt-m" aria-hidden="true" style="${disc(f.id, ...TILE)}"></span><b>${f.name}</b><small>${SC.spots[f.id].tip}</small></button></li>`).join('')}</ul>
    </div>`;
    // the rings pop in round the buddy: clockwise from the top
    const bx = B.x + B.w / 2, by = B.y + B.h / 2;
    const angle = (id) => { const p = SC.spots[id]; const a = Math.atan2(p.x - bx, -(p.y - by) * (H / W)); return a < 0 ? a + 2 * Math.PI : a; };
    around = [...ids].sort((a, b) => angle(a) - angle(b));
  };
  draw();
  if (/[?&]hotspots\b/.test(location.search)) roster.classList.add('show-hs');
  const spot = (id) => $(narrow() ? `.rt[data-id="${id}"] .rt-m` : `.rs[data-id="${id}"] .rs-m`, roster);
  // the theme changes: the other picture, in place, keeping focus on the same medallion
  addEventListener('nota:theme', () => {
    const was = SC.image;
    pickScene();
    if (SC.image === was) return;
    const focused = roster.contains(document.activeElement) ? document.activeElement.dataset.id : null;
    draw();
    if (focused) $(`[data-id="${focused}"]`, roster)?.focus({ preventScroll: true });
  });

  function enter() {
    roster.classList.remove('ready');
    const ready = () => roster.classList.add('ready');
    if (calm()) return ready();
    if (narrow()) {
      $$('.rt', roster).forEach((t, n) => t.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], { duration: 420, delay: 80 + n * 45, easing: EASE, fill: 'backwards' }));
      return ready();
    }
    $('.rs-pic', roster).animate([{ opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1 }], { duration: 900, easing: EASE });
    const pops = around.map((id, n) => $(`.rs[data-id="${id}"] .rs-glow`, roster).animate([{ opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1.08, offset: 0.7 }, { opacity: 0.55, scale: 1 }], { duration: 620, delay: 420 + n * 80, easing: 'ease-out', fill: 'backwards' }));
    Promise.all(pops.map((a) => a.finished)).then(ready, ready);
  }
  // a very small parallax: the picture follows the pointer by a few pixels, the glow rings a touch more
  if (!calm() && matchMedia('(pointer: fine)').matches) {
    const mv = $('.rs-move', roster);
    let raf = 0, px = 0, py = 0;
    roster.addEventListener('pointermove', (e) => {
      const r = roster.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * -8;
      py = ((e.clientY - r.top) / r.height - 0.5) * -6;
      raf ||= requestAnimationFrame(() => { raf = 0; mv.style.setProperty('--px', px.toFixed(1) + 'px'); mv.style.setProperty('--py', py.toFixed(1) + 'px'); });
    }, { passive: true });
    roster.addEventListener('pointerleave', () => { mv.style.setProperty('--px', '0px'); mv.style.setProperty('--py', '0px'); });
  }
  // the entrance plays once, when the scene first comes into view
  if ('IntersectionObserver' in window) {
    roster.classList.add('waiting');
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      roster.classList.remove('waiting');
      enter();
    }, { threshold: 0.25 });
    io.observe(roster);
  } else roster.classList.add('ready');

  /* routes: #/calendar and so on are the pages, each pushed on top of the landing page, so the back button (or Back,
     or Escape) returns to it, with the scene where it was. */
  const routeOf = () => { const m = /^#\/([\w-]+)/.exec(location.hash); return m ? m[1] : null; };
  const push = (r) => history.pushState({ nota: 1 }, '', '#/' + r);
  const bare = () => location.pathname + location.search;
  let pendingFrom = null, current = null, opener = null;
  const goBack = () => {
    if (history.state && history.state.nota) history.back();
    else { history.replaceState(null, '', bare()); render(); }
  };
  const unlock = () => { if (!page.open) document.body.classList.remove('locked'); };
  const toScene = () => $('#everything').scrollIntoView({ block: 'start', behavior: 'instant' });

  // A second Escape in a row can close the page without asking first; the address follows when it does.
  page.addEventListener('close', () => {
    if (!current || page.open) return;
    current = null; page.className = 'fnpage'; page.innerHTML = '';
    unlock();
    history.replaceState(history.state, '', bare());
  });
  page.addEventListener('cancel', (e) => { e.preventDefault(); goBack(); });
  roster.addEventListener('click', (e) => {
    const b = e.target.closest('.rs, .rt');
    if (!b) return;
    pendingFrom = { id: b.dataset.id, rect: boxOf($('.rs-m, .rt-m', b)), look: look(b.dataset.id) };
    opener = b;
    push(b.dataset.id);
    render();
  });
  // links to a function, or to all of them, from elsewhere on the page (the Library link in the nav)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#/"]');
    if (!a || e.defaultPrevented || page.contains(a)) return;
    e.preventDefault();
    const r = a.getAttribute('href').slice(2);
    if (!byId[r]) { toScene(); return; }
    opener = a;
    push(r);
    render();
  });

  function render() {
    const r = routeOf();
    if (r && byId[r]) { if (current !== r) openPage(byId[r]); return; }
    if (r) { // #/functions, or the older #/all: the scene, on the page
      history.replaceState(history.state, '', bare());
      if (page.open && current) closePage(); else toScene();
      return;
    }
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
            <div class="fn-medal" aria-hidden="true"><span style="${disc(f.id, ...MEDAL)}"></span></div>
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

  // the flying medallion: a crop of the picture, from the exact spot it leaves
  const fly = (r, style) => {
    const el = document.createElement('div');
    el.className = 'fly';
    el.setAttribute('style', `${style};left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`);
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
    const from = pendingFrom && pendingFrom.id === f.id ? pendingFrom : null;
    pendingFrom = null;
    const swapping = page.open;
    current = f.id;
    page.classList.remove('built', 'leaving', 'wait-medal');
    build(f);
    if (!page.open) { page.showModal(); document.body.classList.add('locked'); }
    page.scrollTop = 0;
    X.ghostsMoved();
    const settle = () => $('#fn-title', page).focus({ preventScroll: true });
    if (calm()) {
      // less motion: a quick fade instead of the flight
      page.classList.add('built');
      if (!swapping) page.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'linear' });
      settle();
      return;
    }
    if (!from) {
      // straight from an address, or the next function: the page fades up and builds in
      page.animate([{ opacity: swapping ? 0.4 : 0 }, { opacity: 1 }], { duration: swapping ? 300 : 420, easing: 'ease-out' });
      requestAnimationFrame(() => requestAnimationFrame(() => page.classList.add('built')));
      settle();
      return;
    }
    // the medallion leaves its exact spot and grows into the page: the page's colour opens out from it, the medallion
    // flies to its place on the page, and the roster fades behind
    page.classList.add('wait-medal');
    const r0 = from.rect, r1 = $('.fn-medal span', page).getBoundingClientRect();
    const bg = $('.fn-bg', page), clone = fly(r0, from.look);
    const grow = bg.animate([{ clipPath: circle(r0, false) }, { clipPath: circle(r0, true) }], { duration: 640, easing: EASE });
    const move = clone.animate([{ transform: 'none' }, { transform: toward(r0, r1) }], { duration: 780, easing: EASE, fill: 'forwards' });
    roster.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out', fill: 'forwards' });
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
    const s = spot(id), r1 = s ? boxOf(s) : null;
    const onScreen = r1 && r1.width > 0 && r1.bottom > 0 && r1.top < innerHeight;
    const done = () => {
      page.close(); page.className = 'fnpage'; page.innerHTML = '';
      page.getAnimations().forEach((a) => a.cancel());
      roster.getAnimations().forEach((a) => a.cancel());
      unlock();
      const to = back && back.isConnected ? back : onScreen ? $(`[data-id="${id}"]`, roster) : null;
      if (to && to.offsetParent) to.focus({ preventScroll: true });
    };
    if (calm()) {
      roster.getAnimations().forEach((a) => a.cancel());
      await page.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'linear', fill: 'forwards' }).finished.catch(() => {});
      if (current) { page.getAnimations().forEach((a) => a.cancel()); return; }
      return done();
    }
    if (!onScreen) {
      // opened from somewhere else on the page: the page just fades away
      roster.getAnimations().forEach((a) => a.cancel());
      await page.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {});
      if (current) { page.getAnimations().forEach((a) => a.cancel()); return; }
      return done();
    }
    // back to the roster: the page folds back into its medallion, which flies home to the same spot
    roster.getAnimations().forEach((a) => a.cancel());
    const medal = $('.fn-medal span', page), r0 = medal.getBoundingClientRect();
    page.classList.add('leaving');
    page.classList.remove('built');
    const bg = $('.fn-bg', page);
    const shrink = bg.animate([{ clipPath: circle(r1, true) }, { clipPath: circle(r1, false), offset: 0.85 }, { clipPath: circle(r1, false), opacity: 0 }], { duration: 560, easing: EASE, fill: 'forwards' });
    if (r0.bottom > 0 && r0.top < innerHeight) {
      const clone = fly(r1, look(id));
      medal.style.visibility = 'hidden';
      clone.animate([{ transform: toward(r1, r0) }, { transform: 'none' }], { duration: 520, easing: EASE, fill: 'forwards' });
    }
    roster.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 120, easing: 'ease-out', fill: 'backwards' });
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
      if (calm()) d.classList.add('go'); else later(() => d.classList.add('go'), 1600);
    },
    flashcards(root) {
      common(root);
      // alive.js runs after this file: on a visit straight to this page, wait for it
      const go = () => X.alive.mountFx($('[data-fx]', root));
      if (X.alive) go(); else addEventListener('DOMContentLoaded', go, { once: true });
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
      if (calm()) { q.value = WORDS; draw(); } else later(() => type(1), 900);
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
        later(() => { dots.remove(); log.insertAdjacentHTML('beforeend', `<div class="bubble them"><p>${them}</p>${src ? `<p class="src">${src}</p>` : ''}</div>`); log.scrollTop = log.scrollHeight; busy = false; }, calm() ? 0 : 1100);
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
      const party = (el, n, spread) => { const r = el.getBoundingClientRect(); window.Nota?.alive?.burst(r.left + r.width / 2, r.top + r.height / 2, n, spread, document.body, true); };
      for (const b of $$('.li-row .tick', root)) b.addEventListener('click', () => {
        if (pressTick(b)) {
          b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
          party(b, 8, 34);
          if ($$('.li-row .tick[aria-pressed="false"]', root).length === 0) setTimeout(() => party($('.li-ring svg', root), 16, 70), 350);
        }
        count();
      });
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
    },
    grades(root) {
      common(root);
      // made-up courses; the sums are the app's (Grades.tsx)
      const COURSES = [
        { name: 'Physiology', c: 'var(--mint)', items: [['Lab reports', 20, 84], ['Quizzes', 10, 91], ['Midterm', 30, null], ['Final exam', 40, null]] },
        { name: 'Pathology', c: 'var(--rose)', items: [['Quizzes', 15, 88], ['Case reports', 25, 79], ['Midterm', 25, 74], ['Final exam', 35, null]] },
        { name: 'Biochemistry', c: 'var(--lav)', items: [['Problem sets', 20, 93], ['Lab', 20, 85], ['Midterm', 25, 81], ['Final exam', 35, null]] },
        { name: 'Anatomy', c: 'var(--sun)', items: [['Lab practicals', 40, null], ['Final exam', 60, null]] },
      ];
      let ci = 0;
      const fmt = (v) => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1));
      const target = $('[data-target]', root), body = $('tbody', root), list = $('.gr-list ul', root), arc = $('[data-arc]', root), line = $('[data-line]', root);
      const kk = (key, v) => ($(`[data-k="${key}"]`, root).textContent = v);
      const standing = (items, t) => {
        const listed = items.reduce((s, x) => s + x[1], 0), back = items.filter((x) => x[2] != null);
        const graded = back.reduce((s, x) => s + x[1], 0), earned = back.reduce((s, x) => s + (x[1] * x[2]) / 100, 0);
        const remaining = Math.max(0, Math.max(100, listed) - graded);
        return { listed, graded, earned, remaining, current: graded > 0 ? (earned / graded) * 100 : null, best: earned + remaining, needed: t != null && remaining > 0 ? ((t - earned) / remaining) * 100 : null };
      };
      const verdict = (s, t, left) => {
        if (s.listed === 0) return ['Add what the course is marked on and this page does the sums.', 'plain'];
        if (t == null) return [s.current == null ? 'Nothing is back yet. Set a target to see what you need.' : 'Set a target to see what you need from what is left.', 'plain'];
        if (s.remaining === 0) return s.earned >= t ? [`Finished at ${fmt(s.earned)}%, above your ${fmt(t)}% target.`, 'good'] : [`Finished at ${fmt(s.earned)}%, ${fmt(t - s.earned)} short of your target.`, 'warn'];
        const on = left.length === 1 && s.listed >= 99.95 ? `on the ${left[0][0]}` : `on the ${fmt(s.remaining)}% still to come`;
        if (s.needed <= 0) return [`You have already secured ${fmt(t)}%. Anything from here is extra.`, 'good'];
        if (s.needed > 100) return [`${fmt(t)}% is out of reach: it would take ${fmt(s.needed)}% ${on}. The most you can finish with is ${fmt(s.best)}%.`, 'warn'];
        return [`You need ${fmt(s.needed)}% ${on} to finish with ${fmt(t)}%.`, s.needed > 85 ? 'warn' : 'good'];
      };
      const orb = (fill, c) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="gr-orb"><circle cx="12" cy="12" r="10.5" class="o-bg"/><clipPath id="o${c.replace(/\W/g, '')}"><circle cx="12" cy="12" r="10.5"/></clipPath><rect x="0" y="${(24 - 1.5 - fill * 21).toFixed(1)}" width="24" height="24" fill="${c}" opacity=".82" clip-path="url(#o${c.replace(/\W/g, '')})"/><circle cx="12" cy="12" r="10.5" class="o-ring"/></svg>`;
      const tgt = () => (target.value.trim() === '' || !Number.isFinite(+target.value) ? null : Math.max(0, Math.min(100, +target.value)));
      const drawList = () => {
        list.innerHTML = COURSES.map((co, i) => {
          const s = standing(co.items, null);
          return `<li><button type="button" data-c="${i}" aria-current="${i === ci}">${orb((s.current ?? 0) / 100, co.c)}<span class="n"><b>${co.name}</b><span>${s.listed === 0 ? 'no marks yet' : s.current == null ? 'nothing back yet' : `${fmt(s.graded)}% of the course marked`}</span></span><span class="v${s.current == null ? ' none' : ''}">${s.current == null ? '–' : fmt(s.current)}</span></button></li>`;
        }).join('');
      };
      const calc = () => {
        const co = COURSES[ci], t = tgt(), s = standing(co.items, t), left = co.items.filter((x) => x[2] == null && x[1] > 0);
        kk('name', co.name);
        kk('so', s.current == null ? '–' : fmt(s.current));
        kk('on', s.current == null ? 'no marks back yet' : `on the ${fmt(s.graded)}% marked so far`);
        kk('bank', fmt(s.earned)); kk('best', fmt(s.best));
        const [text, tone] = verdict(s, t, left);
        const say = $('.gr-say', root); say.textContent = text; say.dataset.tone = tone;
        // the arc: a hundred and one ticks round a half circle, drawn in as far as the mark so far
        const v = (s.current ?? 0) / 100, filled = Math.round(v * 100), R = 156, cx = 160, cy = 160, L = 24;
        arc.setAttribute('aria-label', s.current == null ? 'No marks back yet' : `${fmt(s.current)} percent so far`);
        arc.innerHTML = Array.from({ length: 101 }, (_, i) => {
          const an = Math.PI - (i / 100) * Math.PI, on = i <= filled && v > 0, len = on ? L : L * 0.62;
          return `<line x1="${(cx + Math.cos(an) * R).toFixed(1)}" y1="${(cy - Math.sin(an) * R).toFixed(1)}" x2="${(cx + Math.cos(an) * (R - len)).toFixed(1)}" y2="${(cy - Math.sin(an) * (R - len)).toFixed(1)}" class="${on ? 'on' : ''}" style="--i:${i}"/>`;
        }).join('');
        arc.style.setProperty('--c', co.c);
        // the line: one tick a percent of the final grade, earned, still reachable, or gone; the target stands tall
        line.setAttribute('aria-label', `${fmt(s.earned)} percent earned, up to ${fmt(Math.min(100, s.best))} percent still reachable`);
        line.style.setProperty('--c', co.c);
        line.innerHTML = Array.from({ length: 101 }, (_, i) => {
          const earned = i <= s.earned && s.earned > 0, reach = !earned && i <= s.best, isT = t != null && i === Math.round(t);
          return `<i class="${isT ? 't' : earned ? 'e' : reach ? 'r' : ''}"></i>`;
        }).join('');
        const tl = $('[data-k="tl"]', root); tl.textContent = t == null ? '' : `target ${fmt(t)}`; tl.style.left = `${Math.min(92, Math.max(8, t ?? 50))}%`;
        kk('listed', `${fmt(s.listed)}%`);
        const unlisted = Math.max(0, 100 - s.listed);
        kk('whole', s.listed > 100.05 ? 'adds up to more than the whole course' : unlisted > 0.05 ? `${fmt(unlisted)}% of the course not listed yet` : 'the whole course');
        for (const [r, x] of co.items.entries()) {
          const row = body.rows[r];
          if (!row) continue;
          row.cells[3].textContent = x[2] == null ? '' : `+${fmt((x[1] * x[2]) / 100)}`;
          row.querySelector('.gr-bar').style.setProperty('--f', `${x[2] == null ? 0 : x[2]}%`);
        }
        drawList();
      };
      const cell = (r, k, v, label, ph = '') => `<input data-r="${r}" data-f="${k}" inputmode="${k ? 'decimal' : 'text'}" value="${v ?? ''}" placeholder="${ph}" aria-label="${label}" />`;
      const table = () => {
        const co = COURSES[ci];
        body.innerHTML = co.items.map(([n, w, m], r) => `<tr><td>${cell(r, 0, n, 'Assessment name', 'Midterm, lab reports, final…')}<span class="gr-bar" style="--c:${co.c}"></span></td><td>${cell(r, 1, w || '', `${n || 'Assessment'}: percent of the course`)}<span class="pc">%</span></td><td>${cell(r, 2, m, `${n || 'Assessment'}: your mark, percent`, 'not back')}<span class="pc">%</span></td><td class="adds"></td></tr>`).join('');
        calc();
      };
      body.addEventListener('input', (e) => {
        const i = e.target.closest('input');
        if (!i) return;
        const x = COURSES[ci].items[+i.dataset.r], f = +i.dataset.f;
        if (f === 0) x[0] = i.value;
        else {
          const raw = i.value.replace(/[^0-9.]/g, '');
          if (raw !== i.value) i.value = raw;
          const n = raw.trim() === '' || !Number.isFinite(+raw) ? null : Math.min(f === 1 ? 100 : 200, Math.max(0, +raw));
          x[f] = f === 1 ? n ?? 0 : n;
        }
        calc();
      });
      target.addEventListener('input', calc);
      $('.gr-add', root).addEventListener('click', () => { COURSES[ci].items.push(['', 0, null]); table(); $$('tbody tr:last-child input', root)[0]?.focus(); });
      list.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; ci = +b.dataset.c; table(); });
      table();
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

  /* history: on a direct visit to a function, the roster goes underneath it, so back (and Back) return to it */
  addEventListener('popstate', render);
  addEventListener('hashchange', render);
  const first = routeOf();
  if (first && byId[first]) { history.replaceState({ nota: 0 }, '', bare()); toScene(); push(first); }
  render();
})();
