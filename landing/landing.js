(() => {
  const N = window.NOTA || {};
  // this folder, so the page finds its files wherever it is served from (/landing/ or the site's front page)
  const HERE = document.currentScript.src;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const still = root.classList.contains('still');
  const calm = reduced || still;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* links that wait for their address */
  for (const a of $$('[data-link]')) {
    const url = N[a.dataset.link];
    if (url && url !== '#') a.href = new URL(url, HERE).href;
  }

  /* one reference pixel, kept in step with the page width */
  const setU = () => root.style.setProperty('--u', root.clientWidth / 1344 + 'px');
  setU();
  addEventListener('resize', setU, { passive: true });

  /* pointer parallax on the hero cards */
  const hero = $('#home');
  if (!calm && matchMedia('(pointer: fine)').matches) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const step = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      hero.style.setProperty('--px', x.toFixed(4));
      hero.style.setProperty('--py', y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(step) : 0;
    };
    addEventListener('pointermove', (e) => {
      if (scrollY > hero.offsetHeight) return;
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
  }

  /* the rail follows the scroll */
  const spyLinks = $$('#rail a[data-spy]');
  const spySections = spyLinks.map((a) => document.getElementById(a.dataset.spy));
  let spyRaf = 0;
  const spy = () => {
    spyRaf = 0;
    const line = innerHeight * 0.42;
    let current = 0;
    spySections.forEach((sec, i) => { if (sec.getBoundingClientRect().top <= line) current = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = spySections.length - 1;
    spyLinks.forEach((a, i) => {
      a.classList.toggle('on', i === current);
      if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', () => { if (!spyRaf) spyRaf = requestAnimationFrame(spy); }, { passive: true });
  addEventListener('resize', spy, { passive: true });
  spy();

  /* reveals, and the demos start when they come into view */
  const once = new Map();
  const onView = (el, fn, { repeat = false, threshold = 0.35 } = {}) => { once.set(el, { fn, repeat, threshold }); if (typeof io !== 'undefined') io.observe(el); };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.target.classList.contains('reveal') && e.isIntersecting) e.target.classList.add('in');
      const job = once.get(e.target);
      if (!job) continue;
      if (e.isIntersecting && e.intersectionRatio >= job.threshold) {
        job.fn(true);
        if (!job.repeat) once.delete(e.target);
      } else if (!e.isIntersecting && job.repeat) job.fn(false);
    }
  }, { threshold: [0, 0.15, 0.35, 0.5] });

  /* calendar: hide weekends, and the missed study block drifts to today */
  const week = $('.week');
  const sw = $('#hide-weekends');
  sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(on));
    week.dataset.weekends = on ? 'hidden' : 'shown';
  });
  const drift = $('#drift');
  onView($('#week'), () => setTimeout(() => drift.classList.add('go'), calm ? 0 : 900));

  /* flashcards: the card turns over on its own until someone turns it */
  const fc = $('.fc');
  const flipBtn = $('#flip-btn');
  const front = $('.face.front'), back = $('.face.back');
  const setFlip = (on) => {
    fc.classList.toggle('flipped', on);
    flipBtn.setAttribute('aria-pressed', String(on));
    flipBtn.textContent = on ? 'Show question' : 'Show answer';
    front.setAttribute('aria-hidden', String(on));
    back.setAttribute('aria-hidden', String(!on));
  };
  let auto = 0, touched = false;
  flipBtn.addEventListener('click', () => { touched = true; clearInterval(auto); setFlip(!fc.classList.contains('flipped')); });
  if (!calm) {
    onView($('#flipper'), (inView) => {
      clearInterval(auto);
      if (inView && !touched) auto = setInterval(() => setFlip(!fc.classList.contains('flipped')), 4200);
    }, { repeat: true, threshold: 0.5 });
  }

  /* island: the real island from the app, live in the page. It loads as it comes near, and the page keeps
     scrolling over it until the visitor clicks into it. Used here and on the Island map page. */
  const fine = matchMedia('(pointer: fine)').matches;
  // Inside the page the island needs no close button, and vertical swipes on a phone scroll the page.
  // Flag labels sit above the legend card, so one that lands behind it still reads instead of showing as a blank pill.
  // Under 700px wide the app shows its still picture with tappable dots: the picture fills the top of the frame and
  // the tip and explanations sit below it, instead of the legend and time-of-day bar (so the tip only points at the
  // dots). In a frame narrower than the app's window, an open explainer card sits above the time-of-day bar.
  const ISLAND_CSS = '[aria-label="Close the island"]{display:none!important}canvas{touch-action:pan-y!important}' +
    'div.overflow-hidden.absolute.inset-0>span.pointer-events-none.rounded-xl{z-index:1}' +
    '@media (max-width:699px){div[class*="left-3"][class*="top-3"][class*="rounded-[24px]"],div[class*="bottom-3"][class*="right-3"][class*="rounded-[22px]"]{display:none!important}' +
    'div[class*="place-items-center"][class*="pb-44"]{padding:0!important;place-items:start stretch!important}div[class*="max-w-[1100px]"]{border-radius:0!important}' +
    'div[class*="bottom-24"][class*="right-5"][class*="rounded-[22px]"]{left:12px!important;right:12px!important;bottom:12px!important;max-width:none!important}' +
    'div[class*="bottom-24"][class*="right-5"][class*="rounded-[22px]"] p{display:none}' +
    'div[class*="bottom-24"][class*="right-5"][class*="rounded-[22px]"]::after{content:"Tap a white dot to see what it means.";font-size:13.5px;line-height:1.35}' +
    'section[aria-live="polite"]{left:12px!important;bottom:12px!important;width:auto!important;right:12px!important}}' +
    '@media (min-width:700px) and (max-width:980px){[class*="w-[min(360px"]{bottom:76px!important}}';
  const wireIsland = (view) => {
    const live = view.querySelector('iframe'), hint = view.parentElement.querySelector('.island-hint'), full = view.querySelector('.island-full');
    let HINT = hint.textContent, engaged = false, asked = false;
    live.addEventListener('load', () => {
      if (!asked) return;
      // The app draws the island in 3D only in a frame 700px or wider; narrower, it is a still picture with dots.
      if (reduced || live.clientWidth < 700) hint.textContent = HINT = 'The real island from the app, with made-up courses.';
      try {
        const win = live.contentWindow, doc = live.contentDocument;
        const style = doc.createElement('style');
        style.textContent = ISLAND_CSS;
        doc.head.appendChild(style);
        // Until the visitor clicks in, the wheel scrolls the page instead of zooming the island.
        win.addEventListener('wheel', (e) => engaged || document.fullscreenElement || e.stopImmediatePropagation(), { capture: true, passive: true });
        win.addEventListener('pointerdown', () => {
          if (!engaged && fine) hint.textContent = 'Now the scroll wheel zooms. Move the pointer away to scroll the page again.';
          engaged = true;
        }, { capture: true });
        win.addEventListener('keydown', (e) => e.key === 'Escape' && document.fullscreenElement && document.exitFullscreen(), { capture: true });
      } catch {}
      // Let the scene draw its first frames, then let it take over from the picture.
      setTimeout(() => view.classList.add('live'), 700);
    });
    view.addEventListener('pointerleave', () => { engaged = false; hint.textContent = HINT; });
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      // replace, not src: a frame's own navigation would otherwise take a step of the visitor's Back button
      asked = true;
      live.contentWindow.location.replace(new URL(`../world/island.html${reduced ? '?still' : ''}`, HERE).href);
    }, { rootMargin: '600px 0px' }).observe(view);
    // Off screen the scene is hidden, so it costs nothing while the visitor reads elsewhere.
    new IntersectionObserver(([e]) => (live.style.visibility = e.isIntersecting || document.fullscreenElement ? '' : 'hidden')).observe(view);
    if (!view.requestFullscreen) full.hidden = true;
    full.addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : view.requestFullscreen().catch(() => {})));
    document.addEventListener('fullscreenchange', () => {
      const on = document.fullscreenElement === view;
      full.setAttribute('aria-label', on ? 'Leave full screen' : 'Show the island full screen');
      if (on) live.focus();
    });
  };
  addEventListener('message', (e) => e.data === 'nota-island-close' && document.fullscreenElement && document.exitFullscreen());
  wireIsland($('#island-view'));

  /* chat: question, typing, answer (again each time it comes back into view) */
  const chat = $('#chat-demo');
  let timers = [];
  onView(chat, (inView) => {
    timers.forEach(clearTimeout); timers = [];
    if (!inView) { chat.className = chat.className.replace(/\s?s\d/g, ''); return; }
    if (calm) { chat.classList.add('s1', 's3'); return; }
    chat.classList.add('s1');
    timers.push(setTimeout(() => chat.classList.add('s2'), 650));
    timers.push(setTimeout(() => { chat.classList.remove('s2'); chat.classList.add('s3'); }, 2300));
  }, { repeat: !calm, threshold: 0.5 });

  for (const el of $$('.reveal')) io.observe(el);
  for (const el of once.keys()) io.observe(el);
  if (calm) for (const el of $$('.reveal')) el.classList.add('in');

  /* Ghosted pieces of the app behind the content: low, tinted, a little tilted, each layer drifting at its own speed.
     A shape is [type, x %, y %, width px, height px, tilt deg, tint, opacity, layer 0-2, flags]. Flags: d = not on
     phones, b = soft blur. Layers move with the scroll at different speeds; nothing moves with reduced motion. */
  const GHOSTS = {
    hero: [
      ['grid', 2, 15, 330, 230, -5, 'lav', 0.1, 0], ['blob', 6, 34, 340, 340, 0, 'rose', 0.08, 0, 'b'],
      ['win', 19, 5, 220, 150, 4, 'rose', 0.09, 1, 'd'], ['card', -3, 63, 230, 150, 6, 'mint', 0.11, 1],
      ['ring', 31, 63, 92, 92, 0, 'terra', 0.1, 2, 'd'], ['speech', 15, 80, 170, 84, -4, 'peach', 0.1, 2, 'd'],
    ],
    calendar: [
      ['grid', 60, 6, 540, 380, 3, 'rose', 0.08, 0, 'b'], ['rect', -5, 8, 260, 380, -6, 'peach', 0.09, 0],
      ['ring', 3, 74, 110, 110, 0, 'lav', 0.11, 2], ['card', 87, 72, 200, 130, -8, 'mint', 0.11, 1],
      ['win', 30, 84, 240, 150, 5, 'lav', 0.08, 1, 'd'], ['stack', 92, 12, 140, 100, 8, 'rose', 0.1, 2, 'd'],
    ],
    flashcards: [
      ['stack', 3, 8, 220, 150, -8, 'lav', 0.11, 1], ['card', 80, 6, 240, 160, 7, 'rose', 0.1, 0],
      ['card', 90, 64, 180, 120, -5, 'mint', 0.11, 2, 'd'], ['rect', 38, 80, 340, 180, 3, 'peach', 0.08, 0, 'b'],
      ['ring', 64, 86, 84, 84, 0, 'terra', 0.1, 2], ['blob', -8, 58, 380, 380, 0, 'lav', 0.08, 0],
    ],
    island: [
      ['blob', 68, -2, 440, 440, 0, 'mint', 0.1, 0], ['win', 80, 16, 260, 170, -4, 'mint', 0.09, 1, 'd'],
      ['rect', -5, 38, 200, 420, 4, 'lav', 0.08, 0], ['ring', 90, 74, 120, 120, 0, 'mint', 0.11, 2],
      ['speech', 56, 4, 180, 90, 5, 'peach', 0.1, 2, 'd'],
    ],
    chat: [
      ['speech', 1, 10, 260, 120, -4, 'peach', 0.11, 1], ['speech', 74, 72, 220, 100, 5, 'lav', 0.1, 2],
      ['speech', 86, 12, 160, 76, -6, 'rose', 0.1, 2, 'd'], ['win', 30, 78, 300, 190, 3, 'mint', 0.08, 0],
      ['grid', -6, 58, 260, 200, -3, 'lav', 0.07, 0, 'd'],
    ],
    everything: [
      ['ring', 7, 18, 140, 140, 0, 'rose', 0.1, 1], ['ring', 83, 62, 110, 110, 0, 'mint', 0.11, 2],
      ['card', 76, 8, 230, 150, 6, 'lav', 0.1, 0], ['stack', 5, 66, 180, 120, -6, 'peach', 0.11, 1],
      ['blob', 28, 28, 560, 560, 0, 'rose', 0.06, 0, 'b'], ['win', 86, 84, 200, 130, -3, 'sun', 0.12, 2, 'd'],
    ],
    // a function's page, all in that function's colour (set as --t on the page)
    page: [
      ['grid', 66, 2, 420, 300, 4, '', 0.09, 0], ['ring', 4, 4, 120, 120, 0, '', 0.11, 2],
      ['blob', -6, 14, 420, 420, 0, '', 0.1, 0, 'b'], ['card', 86, 24, 220, 150, -7, '', 0.11, 1, 'd'],
      ['stack', 2, 40, 180, 120, 6, '', 0.1, 1], ['win', 82, 50, 260, 170, 3, '', 0.09, 0, 'd'],
      ['speech', 6, 66, 220, 100, -4, '', 0.1, 2, 'd'], ['ring', 88, 74, 140, 140, 0, '', 0.1, 2],
      ['rect', 30, 86, 360, 200, -3, '', 0.08, 0, 'b'], ['card', 74, 92, 200, 130, 6, '', 0.1, 1, 'd'],
    ],
  };
  const SPEED = [0.04, 0.09, 0.15];
  const ghostSets = new Set();
  const visible = new Set();
  const gio = new IntersectionObserver((entries) => { for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); }, { rootMargin: '200px 0px' });
  const makeGhosts = (box, recipe) => {
    box.classList.add('ghosts');
    box.setAttribute('aria-hidden', 'true');
    const layers = [0, 1, 2].map((n) => `<div class="gl${calm ? '' : ' mv'}" data-l="${n}" style="--fd:${17 + n * 5}s;--fa:${-3 - n * 2}px">` +
      GHOSTS[recipe].filter((g) => g[8] === n).map(([t, x, y, w, h, r, c, o, , f = '']) =>
        `<i class="g k-${t}${f.includes('d') ? ' d' : ''}${f.includes('b') ? ' b' : ''}" style="--x:${x};--y:${y};--w:${w};--h:${h};--r:${r};--o:${o}${c ? `;--t:var(--${c})` : ''}"></i>`).join('') + '</div>').join('');
    box.innerHTML = layers;
    if (calm) return;
    ghostSets.add(box);
    gio.observe(box);
  };
  let gRaf = 0;
  const moveGhosts = () => {
    gRaf = 0;
    const mid = innerHeight / 2;
    for (const box of visible) {
      const r = box.getBoundingClientRect();
      const off = r.top + Math.min(r.height, innerHeight * 1.5) / 2 - mid;
      for (const l of box.children) l.style.transform = `translate3d(0, ${(-off * SPEED[l.dataset.l]).toFixed(1)}px, 0)`;
    }
  };
  // scroll anywhere: the page, or the overlay and function pages, which scroll on their own
  document.addEventListener('scroll', () => { if (!gRaf) gRaf = requestAnimationFrame(moveGhosts); }, { capture: true, passive: true });
  for (const box of $$('[data-ghosts]')) makeGhosts(box, box.dataset.ghosts);
  requestAnimationFrame(moveGhosts);

  window.Nota = { calm, reduced, onView, wireIsland, makeGhosts, ghostsMoved: () => requestAnimationFrame(moveGhosts), link: (el) => { for (const a of $$('[data-link]', el)) { const url = N[a.dataset.link]; if (url && url !== '#') a.href = new URL(url, HERE).href; } } };
})();
