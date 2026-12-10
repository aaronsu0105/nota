/* The landing page, alive: the flashcard, calendar and chat demos, "What are you studying?", the hero's buddy and
   props, the cursor touches, and the rail's quick toggles (dark mode, less motion, weekends).
   Motion is transform and opacity only. One requestAnimationFrame loop serves everything that follows the pointer,
   and it sleeps when nothing moves. Less motion (the rail toggle, ?still, or the system setting)
   leaves simple fades. */
(() => {
  const HERE = document.currentScript.src;
  const N = window.NOTA || {};
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const at = (p) => new URL(p, HERE).href;
  const sysReduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => root.classList.contains('still') || sysReduced.matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const SPRING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';
  const EASE = 'cubic-bezier(0.22, 0.8, 0.2, 1)';
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return store.mem[k] ?? null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { store.mem[k] = v; } },
    mem: {},
  };
  const onView = (el, fn, threshold = 0.35) => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { threshold });
    io.observe(el);
  };
  // an animation's end, or its planned end if the browser never plays it (a page in the background)
  const done = (a) => new Promise((res) => {
    const t = a.effect ? a.effect.getComputedTiming().endTime : 0;
    const timer = setTimeout(() => { try { a.finish(); } catch {} res(); }, (Number.isFinite(t) ? t : 0) + 80);
    a.finished.then(() => { clearTimeout(timer); res(); }, () => { clearTimeout(timer); res(); });
  });
  const later = (fn, ms) => setTimeout(fn, still() ? 0 : ms);
  // a tiny burst of light: soft dots that pop out and fade (no icons)
  const CONF = ['var(--terra)', 'var(--lav)', 'var(--mint)', 'var(--sun)', 'var(--rose)'];
  const burst = (x, y, n = 7, spread = 40, host = document.body, confetti = false) => {
    if (still()) return;
    const box = host === document.body ? { left: 0, top: 0 } : host.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      s.className = confetti ? 'spark conf' : 'spark';
      if (confetti) { s.style.setProperty('--c', CONF[i % CONF.length]); s.style.rotate = Math.round(Math.random() * 180) + 'deg'; }
      s.style.left = x - box.left + 'px';
      s.style.top = y - box.top + 'px';
      host.appendChild(s);
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.6, d = spread * (0.6 + Math.random() * 0.6);
      done(s.animate([{ transform: 'translate(-50%, -50%) scale(0.2)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(1)`, opacity: 0 }], { duration: 620 + Math.random() * 200, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' })).then(() => s.remove(), () => s.remove());
    }
  };
  // FLIP: let a layout change happen, then glide each element from where it was, with transforms only
  const flip = (els, change, { duration = 520, easing = SPRING, scale = false } = {}) => {
    const before = new Map(els.map((e) => [e, e.getBoundingClientRect()]));
    change();
    if (still()) return;
    for (const e of els) {
      const a = before.get(e), b = e.getBoundingClientRect();
      if (!b.width || !a.width) continue;
      const dx = a.left - b.left, dy = a.top - b.top, sx = scale ? a.width / b.width : 1;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(sx - 1) < 0.01) continue;
      e.animate([{ transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scaleX(${sx})` }, { transformOrigin: '0 0', transform: 'none' }], { duration, easing });
    }
  };
  const swap = (el, html) => {
    if (el.innerHTML === html) return;
    if (still()) { el.innerHTML = html; return; }
    done(el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'ease-in' })).then(() => {
      el.innerHTML = html;
      el.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: EASE });
    });
  };

  /* ---------- what the visitor studies: it shapes the examples across the page ---------- */
  const SHORT = { Physiology: 'Physio', Pathology: 'Patho', Pharmacology: 'Pharm', Biochemistry: 'Biochem', Anatomy: 'Anatomy', Histology: 'Histo', Microbiology: 'Micro', Genetics: 'Genetics', Embryology: 'Embryo' };
  const PROFILES = {
    other: { slots: ['Physiology', 'Pathology', 'Biochemistry', 'Anatomy'], acc: '', decks: ['physio', 'patho', 'biochem', 'anat'], flash: 'What does the resting<br />membrane potential<br />depend on?', study: 'enzymes', concept: 'physio' },
    pathology: { slots: ['Pathology', 'Physiology', 'Pharmacology', 'Histology'], acc: 'rose', decks: ['patho', 'physio', 'pharm', 'anat'], flash: 'What happens first<br />in acute<br />inflammation?', study: 'inflammation', concept: 'patho' },
    pharmacology: { slots: ['Pharmacology', 'Physiology', 'Pathology', 'Microbiology'], acc: 'lav', decks: ['pharm', 'physio', 'patho', 'biochem'], flash: 'What does a lower<br />EC50 tell you<br />about a drug?', study: 'receptors', concept: 'pharm' },
    biochemistry: { slots: ['Biochemistry', 'Physiology', 'Genetics', 'Anatomy'], acc: 'sun', decks: ['biochem', 'physio', 'patho', 'anat'], flash: 'Where in the cell<br />does glycolysis<br />happen?', study: 'glycolysis', concept: 'biochem' },
    anatomy: { slots: ['Anatomy', 'Physiology', 'Histology', 'Embryology'], acc: 'mint', decks: ['anat', 'physio', 'patho', 'biochem'], flash: 'Which nerve<br />supplies the<br />deltoid?', study: 'the shoulder', concept: 'anat' },
  };
  let profile = PROFILES.other;
  const listeners = [];
  const applyProfile = (key, first = false) => {
    profile = PROFILES[key] || PROFILES.other;
    const s = profile.slots;
    // the accent leans a little toward their course colour: no new colours, only a mix of the palette
    root.style.setProperty('--acc', profile.acc ? `color-mix(in srgb, var(--terra) 70%, var(--${profile.acc}))` : '');
    root.style.setProperty('--acc-ink', profile.acc ? `color-mix(in srgb, var(--terra-ink) 78%, var(--${profile.acc}))` : '');
    if (!profile.acc) { root.style.removeProperty('--acc'); root.style.removeProperty('--acc-ink'); }
    // hero
    const t2 = $('.t-item.two');
    if (t2) swap(t2, `<i style="--c:var(--rose)"></i>${s[1]} quiz at 2 pm`);
    const fl = $('.flash p');
    if (fl) swap(fl, profile.flash);
    // calendar blocks
    for (const ev of $$('#week .ev[data-c]')) {
      const name = s[+ev.dataset.c], l = $('.l', ev), sh = $('.s', ev);
      if (l && !ev.classList.contains('move')) swap(l, name);
      if (sh && !ev.classList.contains('move')) swap(sh, SHORT[name] || name);
    }
    const st = $('#week .ev.move:not(.drift) .what');
    if (st) swap(st, profile.study);
    for (const fn of listeners) fn(profile, first);
  };
  const chips = $$('.chip');
  for (const c of chips) c.addEventListener('click', () => {
    const on = c.getAttribute('aria-pressed') !== 'true';
    for (const o of chips) o.setAttribute('aria-pressed', String(o === c && on));
    applyProfile(on ? c.dataset.study : 'other');
    $('#pick-note').textContent = on ? (c.dataset.study === 'other' ? 'Here are a few science courses as examples.' : `The examples below now follow ${c.textContent}.`) : 'Pick one and the examples below follow your course.';
    if (on) { const r = c.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 6, 26); }
  });

  /* ---------- the greeting ---------- */
  const hello = $('#hello');
  if (hello) {
    const h = new Date().getHours(), day = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    hello.textContent = `${h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'}. Happy ${day}.`;
  }

  /* ---------- flashcards: as in the app ---------- */
  const D = {
    membrane: `<svg viewBox="0 0 240 150" class="dia" role="img" aria-label="A cell membrane with potassium leaking out through a channel; the inside is negative"><rect x="0" y="62" width="240" height="26" rx="4" class="d-mem"/><g class="d-lipid">${Array.from({ length: 16 }, (_, i) => `<circle cx="${8 + i * 15}" cy="66" r="4"/><circle cx="${8 + i * 15}" cy="84" r="4"/>`).join('')}</g><rect x="104" y="56" width="32" height="38" rx="8" class="d-chan"/><path d="M120 108V36" class="d-arrow"/><path d="m113 44 7-9 7 9" class="d-arrow"/><circle cx="120" cy="116" r="8" class="d-k"/><text x="120" y="120" class="d-t">K⁺</text><text x="16" y="130" class="d-lab">inside, −70 mV</text><text x="16" y="24" class="d-lab">outside</text><g class="d-na"><circle cx="190" cy="26" r="7"/><circle cx="210" cy="38" r="7"/></g><text x="200" y="58" class="d-small">Na⁺</text></svg>`,
    pump: `<svg viewBox="0 0 240 150" class="dia" role="img" aria-label="The sodium potassium pump moving three sodium out and two potassium in"><rect x="0" y="62" width="240" height="26" rx="4" class="d-mem"/><rect x="92" y="44" width="56" height="62" rx="18" class="d-pump"/><text x="120" y="80" class="d-t">ATP</text><g class="d-na"><circle cx="60" cy="24" r="8"/><circle cx="80" cy="16" r="8"/><circle cx="100" cy="26" r="8"/></g><text x="80" y="48" class="d-small">3 Na⁺ out</text><g class="d-kk"><circle cx="150" cy="126" r="8"/><circle cx="172" cy="132" r="8"/></g><text x="186" y="112" class="d-small">2 K⁺ in</text><path d="M78 56C70 44 76 34 84 30" class="d-arrow"/><path d="M160 96c6 10 4 18-2 22" class="d-arrow"/></svg>`,
    vessel: `<svg viewBox="0 0 240 150" class="dia" role="img" aria-label="A small vessel widening and leaking, with white cells moving out into the tissue"><path d="M10 40C80 28 160 28 230 40V110C160 122 80 122 10 110Z" class="d-vessel"/><path d="M10 40C80 28 160 28 230 40M10 110C80 122 160 122 230 110" class="d-wall"/><g class="d-rbc">${[[40, 70], [70, 86], [104, 66], [150, 82], [190, 68]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7"/>`).join('')}</g><g class="d-wbc"><circle cx="128" cy="96" r="9"/><circle cx="122" cy="132" r="9"/></g><path d="M128 108v12" class="d-arrow"/><g class="d-fluid"><circle cx="70" cy="128" r="3"/><circle cx="84" cy="136" r="3"/><circle cx="176" cy="130" r="3"/></g><text x="168" y="22" class="d-small">widens, leaks</text></svg>`,
    cell: `<svg viewBox="0 0 240 150" class="dia" role="img" aria-label="A cell with its cytoplasm highlighted, outside the nucleus and mitochondria"><ellipse cx="120" cy="75" rx="112" ry="66" class="d-cyto"/><circle cx="80" cy="72" r="24" class="d-nuc"/><ellipse cx="164" cy="52" rx="24" ry="12" class="d-mito" transform="rotate(-16 164 52)"/><path d="M146 52c5-6 10 6 16 0s10 6 16 0" class="d-cris" transform="rotate(-16 164 52)"/><ellipse cx="158" cy="104" rx="20" ry="10" class="d-mito" transform="rotate(12 158 104)"/><text x="120" y="136" class="d-lab">cytoplasm</text><text x="80" y="76" class="d-small">nucleus</text></svg>`,
    atp: `<svg viewBox="0 0 240 150" class="dia" role="img" aria-label="Glucose split into two pyruvate: four ATP made, two used, net two"><rect x="14" y="56" width="58" height="36" rx="12" class="d-glu"/><text x="43" y="79" class="d-t">glucose</text><path d="M78 74h50" class="d-arrow"/><path d="m120 67 9 7-9 7" class="d-arrow"/><rect x="138" y="34" width="86" height="30" rx="12" class="d-pyr"/><text x="181" y="54" class="d-t">pyruvate</text><rect x="138" y="84" width="86" height="30" rx="12" class="d-pyr"/><text x="181" y="104" class="d-t">pyruvate</text><text x="103" y="58" class="d-small">−2 ATP</text><text x="103" y="100" class="d-small">+4 ATP</text><text x="120" y="140" class="d-lab">net: 2 ATP, 2 NADH</text></svg>`,
    shoulder: `<svg viewBox="0 0 240 150" class="dia" role="img" aria-label="The humerus with the axillary nerve wrapping around its surgical neck to reach the deltoid"><path d="M110 18c26-6 46 8 44 30-1 12-8 20-16 24v70h-28V72c-10-5-16-14-16-26 0-14 6-24 16-28z" class="d-bone"/><path d="M60 44c30-16 82-30 132-14 10 4 14 14 10 24-14 34-40 50-60 58" class="d-delt"/><path d="M40 90c26 2 44-4 60-14 14-8 30-10 44-4 12 6 16 16 8 24" class="d-nerve"/><text x="16" y="104" class="d-small">axillary n.</text><text x="176" y="24" class="d-small">deltoid</text><text x="120" y="144" class="d-lab">surgical neck</text></svg>`,
    ec50: `<svg viewBox="0 0 240 150" class="dia" role="img" aria-label="Two dose response curves; the one further left has the lower EC50 and is more potent"><path d="M24 128h204M24 128V18" class="d-axis"/><path d="M28 124C70 122 76 30 120 26s60-2 104-2" class="d-curve a"/><path d="M28 125C104 124 112 34 160 28s40-2 64-2" class="d-curve b"/><path d="M24 76h70M94 76v52M24 76h112M136 76v52" class="d-guide"/><text x="94" y="142" class="d-small">EC50</text><text x="136" y="142" class="d-small">EC50</text><text x="28" y="14" class="d-small">effect</text><text x="198" y="120" class="d-small">dose</text></svg>`,
  };
  const DECKS = {
    physio: { course: 'Physiology', hue: 'mint', name: 'Membrane potential and transport', total: 48, due: 12, new: 9, learn: 3, rev: 9, start: 12,
      cards: [
        ['What sets the resting membrane potential?', 'Mostly potassium leaking out through open K⁺ channels, which leaves the inside about 70 mV negative.', D.membrane, 'from Lecture 4, slide 12', 'new'],
        ['What does the Na⁺/K⁺ pump move each cycle?', 'Three sodium out and two potassium in, for one ATP. It keeps the gradients the potential depends on.', D.pump, 'from Lecture 4, slide 16', 'rev'],
      ] },
    patho: { course: 'Pathology', hue: 'rose', name: 'Acute inflammation', total: 36, due: 8, new: 4, learn: 2, rev: 6, start: 7,
      cards: [['What do small vessels do first in acute inflammation?', 'They widen and grow leaky, so fluid and white cells move out into the tissue.', D.vessel, 'from Lecture 3, slide 5', 'new']] },
    biochem: { course: 'Biochemistry', hue: 'lav', name: 'Glycolysis and where it happens', total: 52, due: 14, new: 10, learn: 2, rev: 12, start: 20,
      cards: [
        ['Where in the cell does glycolysis happen?', 'In the cytoplasm. One glucose becomes two pyruvate.', D.cell, 'from Lecture 2, slide 6', 'new'],
        ['How much ATP does glycolysis make, net?', 'Two ATP per glucose: four are made and two are used. It also makes two NADH.', D.atp, 'from Lecture 2, slide 9', 'rev'],
      ] },
    anat: { course: 'Anatomy', hue: 'sun', name: 'Shoulder and brachial plexus', total: 29, due: 6, new: 3, learn: 1, rev: 5, start: 4,
      cards: [['Which nerve supplies the deltoid?', 'The axillary nerve (C5, C6), which wraps around the surgical neck of the humerus.', D.shoulder, 'from Lab 2, slide 14', 'rev']] },
    pharm: { course: 'Pharmacology', hue: 'lav', name: 'Drug receptors and dose response', total: 41, due: 10, new: 6, learn: 2, rev: 8, start: 9,
      cards: [['What does a lower EC50 tell you about a drug?', 'It is more potent: less of it gives half of its maximal effect.', D.ec50, 'from Lecture 5, slide 21', 'new']] },
  };
  // Nota's flashcards, as in the app: the deck shelf, then the deck open on Study. Mounted on the page and on the
  // Flashcards page of All functions, so each copy gets its own ids.
  const fxMarkup = (u) => `
  <div class="fx-shelf" role="tablist" aria-label="Decks"></div>
  <div class="fx-app" id="fx-app${u}" role="tabpanel">
    <div class="fx-top">
      <span class="fx-crumb"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="5" height="5" rx="1.2"/><rect x="9" y="2" width="5" height="5" rx="1.2"/><rect x="2" y="9" width="5" height="5" rx="1.2"/><rect x="9" y="9" width="5" height="5" rx="1.2"/></svg>Decks</span>
      <span class="fx-slash" aria-hidden="true">/</span>
      <b class="fx-title" id="fx-title${u}"></b>
      <span class="fx-switch">Switch <kbd>D</kbd></span>
      <span class="fx-right"><span class="fx-find">Find pictures</span><span class="fx-anki"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.6 7.4 8 10.8l3.4-3.4M2.8 13.5h10.4"/></svg>Anki</span></span>
    </div>
    <div class="fx-tabs" aria-hidden="true"><span class="on">Study</span><span>Cards (<i data-k="total"></i>)</span></div>
    <div class="fx-edge">
      <span class="fx-counts" title="New, learning, to review"><i class="n" data-k="new"></i><span>+</span><i class="l" data-k="learn"></i><span>+</span><i class="r" data-k="rev"></i></span>
      <span class="fx-sec"><span>All sections (<i data-k="total"></i>)</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.6 3 3 3-3"/></svg></span>
      <span class="fx-prog" data-k="prog"></span>
      <span class="fx-tools" aria-hidden="true">
        <svg viewBox="0 0 16 16"><rect x="2.2" y="2.6" width="11.6" height="10.8" rx="2"/><circle cx="6" cy="6.4" r="1.2"/><path d="m2.6 12 3.6-3.4 2.6 2.4 2-1.8 2.8 2.6"/></svg>
        <svg viewBox="0 0 16 16"><path d="M8 4.2c-1.4-1-3.4-1.4-5.6-1.2v9.6c2.2-.2 4.2.2 5.6 1.2 1.4-1 3.4-1.4 5.6-1.2V3c-2.2-.2-4.2.2-5.6 1.2zM8 4.2v9.4"/></svg>
        <svg viewBox="0 0 16 16"><rect x="2.2" y="2.6" width="11.6" height="10.8" rx="2"/><path d="M2.2 6h11.6M6.2 6v7.4"/></svg>
      </span>
    </div>
    <div class="fx-stage" id="fx-stage${u}"></div>
    <div class="fx-row">
      <button type="button" class="fx-show" id="fx-show${u}">Show answer <span>Space</span></button>
      <div class="fx-rate" id="fx-rate${u}" hidden role="group" aria-label="How well did you know it?">
        <button type="button" data-r="1"><b class="again">Again</b><span>&lt;1m <i>· 1</i></span></button>
        <button type="button" data-r="2"><b class="hard">Hard</b><span>6m <i>· 2</i></span></button>
        <button type="button" data-r="3"><b class="good">Good</b><span>10m <i>· 3</i></span></button>
        <button type="button" data-r="4"><b class="easy">Easy</b><span>4d <i>· 4</i></span></button>
      </div>
    </div>
    <div class="fx-foot" aria-hidden="true">
      <span><svg viewBox="0 0 16 16"><path d="M8 2.6c3.2 0 5.6 2 5.6 4.8S11.2 12 8 12c-.7 0-1.3-.1-1.9-.3L3.3 13l.6-2.6C3 9.5 2.4 8.5 2.4 7.4 2.4 4.6 4.8 2.6 8 2.6z"/></svg>Ask about this card <i>A</i></span>
      <span class="fx-keys">Space turn · 1–4 rate · Z undo · V source · P picture · D decks</span>
    </div>
  </div>`;
  let fxCopies = 0;
  const mountFx = (fx) => {
    const u = fxCopies++ ? `-${fxCopies}` : '';
    fx.innerHTML = fxMarkup(u);
    const shelf = $('.fx-shelf', fx), stage = $('.fx-stage', fx), show = $('.fx-show', fx), rate = $('.fx-rate', fx);
    let deckId = null, n = 0, turned = false, counts = null, busy = false;
    const k = (key, v) => { for (const el of $$(`[data-k="${key}"]`, fx)) el.textContent = v; };
    const drawShelf = (first) => {
      const ids = profile.decks;
      shelf.innerHTML = ids.map((id, i) => {
        const d = DECKS[id];
        return `<button type="button" role="tab" class="fx-deck" data-id="${id}" aria-selected="${id === deckId}" aria-controls="fx-app${u}" style="--hue:var(--${d.hue});--i:${i}"><span class="ic" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M8 2.4 14 5.6 8 8.8 2 5.6z"/><path d="m2 8.4 6 3.2 6-3.2M2 11l6 3.2 6-3.2"/></svg></span><span class="tx"><b>${d.name}</b><span><em>${d.due} due</em> · ${d.new} new · ${d.total} cards</span></span></button>`;
      }).join('');
      if (!first && !still()) $$('.fx-deck', shelf).forEach((b, i) => b.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 50, easing: EASE, fill: 'backwards' }));
    };
    const card = () => DECKS[deckId].cards[n];
    const drawCard = () => {
      const d = DECKS[deckId];
      if (n >= d.cards.length) {
        stage.innerHTML = `<div class="fx-done"><p class="t">Finished for now</p><p class="s">Next card is due tomorrow, 9:00 AM.</p><button type="button" class="fx-ahead">Study ahead (${d.total - d.start - d.cards.length})</button></div>`;
        show.hidden = true; rate.hidden = true;
        k('prog', `${d.start + d.cards.length} of ${d.total}`);
        return;
      }
      const [q, a, dia, src] = card();
      stage.innerHTML = `<button type="button" class="fx-card" aria-label="${q} Press to turn the card." aria-describedby="fx-hint${u}"><span class="fx-in"><span class="fx-face front"><span class="fx-q">${q}</span><span class="fx-hint" id="fx-hint${u}">Space to turn</span></span><span class="fx-face back" aria-hidden="true"><span class="fx-txt"><span class="fx-q2">${q}</span><span class="fx-rule"></span><span class="fx-a">${a}</span><span class="fx-src">${src}</span></span><span class="fx-dia">${dia}</span></span></span></button>`;
      turned = false;
      show.hidden = false; rate.hidden = true;
      k('prog', `${d.start + n + 1} of ${d.total}`);
      k('new', counts.new); k('learn', counts.learn); k('rev', counts.rev);
      $('.fx-counts', fx).dataset.now = card()[4];
    };
    const open = (id, first) => {
      if (id === deckId && !first) return;
      deckId = id; n = 0;
      const d = DECKS[id];
      counts = { new: d.new, learn: d.learn, rev: d.rev };
      $('.fx-title', fx).textContent = d.name;
      k('total', d.total);
      for (const b of $$('.fx-deck', shelf)) b.setAttribute('aria-selected', String(b.dataset.id === id));
      if (first || still()) { drawCard(); return; }
      const app = $('.fx-stage', fx);
      done(app.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140 })).then(() => { drawCard(); app.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: EASE }); });
    };
    const turn = () => {
      const c = $('.fx-card', stage);
      if (!c || turned) return;
      turned = true;
      c.classList.add('turned');
      $('.front', c).setAttribute('aria-hidden', 'true');
      $('.back', c).setAttribute('aria-hidden', 'false');
      c.setAttribute('aria-label', `${card()[1]} ${card()[3]}.`);
      show.hidden = true; rate.hidden = false;
      $('[data-r="3"]', rate).focus({ preventScroll: true });
    };
    const answer = async (r) => {
      if (!turned || busy) return;
      busy = true;
      const state = card()[4], key = state === 'rev' ? 'rev' : 'new';
      counts[key] = Math.max(0, counts[key] - 1);
      if (r === 1) counts.learn += 1;
      const c = $('.fx-card', stage), last = n === DECKS[deckId].cards.length - 1;
      if (!still()) await done(c.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${r === 1 ? 28 : -36}px) rotate(${r === 1 ? 1.5 : -2}deg)` }], { duration: 300, easing: 'cubic-bezier(0.4, 0, 0.6, 1)', fill: 'forwards' }));
      n += 1;
      drawCard();
      const next = $('.fx-card, .fx-done', stage);
      if (!still()) next.animate([{ opacity: 0, transform: 'translateX(30px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: EASE });
      if (last) { const s = stage.getBoundingClientRect(); burst(s.left + s.width / 2, s.top + s.height * 0.36, 9, 54); }
      const f = $('.fx-card', stage) || $('.fx-ahead', stage);
      if (f) f.focus({ preventScroll: true }); else show.focus({ preventScroll: true });
      busy = false;
    };
    shelf.addEventListener('click', (e) => { const b = e.target.closest('.fx-deck'); if (b) open(b.dataset.id); });
    shelf.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const tabs = $$('.fx-deck', shelf), i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      const t = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      t.focus(); open(t.dataset.id);
    });
    stage.addEventListener('click', (e) => {
      if (e.target.closest('.fx-card')) turn();
      if (e.target.closest('.fx-ahead')) { n = 0; drawCard(); $('.fx-card', stage)?.focus({ preventScroll: true }); }
    });
    show.addEventListener('click', turn);
    rate.addEventListener('click', (e) => { const b = e.target.closest('[data-r]'); if (b) answer(+b.dataset.r); });
    // the app's keys, while the demo has focus: Space turns, 1 to 4 rate, Space again is Good
    fx.addEventListener('keydown', (e) => {
      if (e.target.closest('.fx-shelf')) return;
      if (turned && e.code === 'Space' && !e.target.closest('[data-r]')) { e.preventDefault(); answer(3); }
    });
    // 1 to 4 rate a turned card from anywhere while it is on screen, as in the app (not while typing)
    // the copy on the page stands aside while a functions page is open over it
    const fxSeen = () => { const r = stage.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && (Boolean(fx.closest('.fnpage')) || !document.body.classList.contains('locked')); };
    document.addEventListener('keydown', (e) => {
      if (!turned || !fxSeen() || e.ctrlKey || e.metaKey || e.altKey || !['1', '2', '3', '4'].includes(e.key)) return;
      if (e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
      e.preventDefault();
      answer(+e.key);
    });
    // a course picked: its decks on the shelf, and its first deck open
    listeners.push((p, first) => { if (first) return; drawShelf(false); if (p.decks[0] !== deckId) open(p.decks[0]); else for (const b of $$('.fx-deck', shelf)) b.setAttribute('aria-selected', String(b.dataset.id === deckId)); });
    deckId = null;
    drawShelf(true);
    open(profile.decks[0], true);
    onView(fx, () => {
      if (still()) return;
      $$('.fx-deck', shelf).forEach((b, i) => b.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: 200 + i * 70, easing: EASE, fill: 'backwards' }));
    });
  };
  if ($('#fx')) mountFx($('#fx'));

  /* ---------- calendar: blocks drop in, study blocks move, a missed one drifts on, weekends fold away ---------- */
  const weekDemo = $('#week');
  const setWeekends = (() => {
    if (!weekDemo) return () => {};
    const week = $('.week', weekDemo), grid = $('.grid', weekDemo), sw = $('#hide-weekends'), say = $('#week-say');
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const days = () => (week.dataset.weekends === 'hidden' ? 5 : 7);
    const set = (hide) => {
      if ((week.dataset.weekends === 'hidden') === hide) return;
      const we = $$('.we', weekDemo), moving = [...$$('.ev:not(.we)', grid), ...$$('.days span:not(.we)', weekDemo), $('.today-col', grid)];
      for (const m of $$('.ev.move', grid)) if (hide && +getComputedStyle(m).getPropertyValue('--d') > 4) m.style.setProperty('--d', 4);
      const go = () => flip(moving, () => { week.dataset.weekends = hide ? 'hidden' : 'shown'; }, { duration: 620, easing: SPRING, scale: true });
      sw.setAttribute('aria-checked', String(hide));
      for (const b of $$('[data-qt="weekends"]')) b.setAttribute('aria-pressed', String(hide));
      if (hide && !still()) Promise.all(we.map((e) => done(e.animate([{ opacity: 1 }, { opacity: 0, transform: 'scaleX(0.6)' }], { duration: 200, easing: 'ease-in' })))).then(go);
      else { go(); if (!hide && !still()) we.forEach((e) => e.animate([{ opacity: 0, transform: 'scaleX(0.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 160, easing: EASE, fill: 'backwards' })); }
    };
    sw.addEventListener('click', () => set(week.dataset.weekends !== 'hidden'));
    // the drop: each block falls into its slot, in reading order
    const evs = $$('.ev', grid);
    onView(weekDemo, () => {
      if (!still()) evs.forEach((e, i) => e.animate([{ opacity: 0, transform: 'translateY(-26px)' }, { opacity: 1, transform: 'translateY(3px)', offset: 0.7 }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 160 + i * 55, easing: 'cubic-bezier(0.3, 0.8, 0.3, 1)', fill: 'backwards' }));
      later(() => drift(), 900 + evs.length * 55);
    });
    // the missed block drifts forward to tomorrow, with a soft trail behind it
    const dr = $('#drift');
    const drift = () => {
      if (dr.classList.contains('go')) return;
      const a = dr.getBoundingClientRect();
      flip([dr], () => dr.classList.add('go'), { duration: 900, easing: EASE });
      if (still()) return;
      const b = dr.getBoundingClientRect(), g = grid.getBoundingClientRect();
      for (let i = 1; i <= 4; i++) {
        const t = document.createElement('i');
        t.className = 'trail';
        Object.assign(t.style, { left: a.left - g.left + ((b.left - a.left) * i) / 5 + 'px', top: a.top - g.top + ((b.top - a.top) * i) / 5 + 'px', width: a.width + 'px', height: a.height + 'px' });
        grid.appendChild(t);
        done(t.animate([{ opacity: 0 }, { opacity: 0.35, offset: 0.25 }, { opacity: 0 }], { duration: 900, delay: i * 110, easing: 'ease-out', fill: 'backwards' })).then(() => t.remove());
      }
    };
    // moving a study block: drag it, or Tab to it and use the arrow keys
    const place = (el, d, how) => {
      d = Math.max(0, Math.min(days() - 1, d));
      const was = +getComputedStyle(el).getPropertyValue('--d');
      if (el.classList.contains('drift')) { el.classList.add('go'); el.style.setProperty('--h', 15); }
      if (d === was && how !== 'drop') return;
      el.style.setProperty('--d', d);
      say.textContent = `${$('b', el).textContent} ${($('.what', el) || { textContent: '' }).textContent} moved to ${DAYS[d]}.`.replace(/\s+/g, ' ');
    };
    for (const el of $$('.ev.move', grid)) {
      el.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        const d = +getComputedStyle(el).getPropertyValue('--d') + (e.key === 'ArrowRight' ? 1 : -1);
        flip([el], () => place(el, d), { duration: 480 });
      });
      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        try { el.setPointerCapture(e.pointerId); } catch {}
        el.classList.add('held');
        const x0 = e.clientX, y0 = e.clientY;
        const move = (m) => { el.style.transform = `translate(${m.clientX - x0}px, ${(m.clientY - y0) * 0.25}px) rotate(${Math.max(-3, Math.min(3, (m.clientX - x0) / 40))}deg)`; };
        const up = (u) => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
          el.classList.remove('held');
          const g = grid.getBoundingClientRect(), r = el.getBoundingClientRect();
          const d = Math.floor(((r.left + r.width / 2 - g.left) / g.width) * days());
          el.style.transform = '';
          flip([el], () => {}, { duration: 0 });
          const before = r;
          place(el, d, 'drop');
          const after = el.getBoundingClientRect();
          if (!still()) el.animate([{ transform: `translate(${before.left - after.left}px, ${before.top - after.top}px)` }, { transform: 'none' }], { duration: 560, easing: SPRING });
          el.focus({ preventScroll: true });
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
      });
    }
    return set;
  })();

  /* ---------- chat: ask your own, or tap one; the answer types itself in ---------- */
  const chat = $('#chat-demo');
  if (chat) {
    const log = $('#chat-log'), tryBox = $('.chat-try', chat), form = $('#chat-ask'), input = $('#chat-in');
    const CONCEPT = {
      physio: ['Explain the resting potential simply', 'At rest, the inside of a neuron sits about 70 mV below the outside. Potassium leaks out through open channels and leaves negative charge behind, and the sodium–potassium pump keeps the gradients going.', 'Physiology lecture 4, slides 12 to 14'],
      patho: ['What happens first in acute inflammation?', 'Within minutes, small vessels widen and grow leaky. Fluid and then neutrophils move into the tissue, which gives the redness, heat and swelling.', 'Pathology lecture 3, slides 4 to 6'],
      pharm: ['What does EC50 tell me?', 'It is the dose that gives half of a drug’s maximal effect. A lower EC50 means a more potent drug; it says nothing about how big the effect can get.', 'Pharmacology lecture 5, slide 21'],
      biochem: ['Why does glycolysis spend ATP first?', 'Two ATP go in early to trap and prime glucose, so it can be split. The payoff steps make four ATP, so the net is two.', 'Biochemistry lecture 2, slides 7 to 9'],
      anat: ['Which nerve wraps round the humerus neck?', 'The axillary nerve (C5, C6). It runs around the surgical neck with the posterior circumflex humeral artery, and supplies the deltoid and teres minor.', 'Anatomy lab 2, slide 14'],
    };
    const ASK = () => {
      const c0 = profile.slots[0];
      return {
        due: [`When is my ${c0.toLowerCase()} midterm?`, `Thursday the 17th at 10 am. It covers lectures 1 to 6, and you have three study blocks before it.`, 'From your course outline, page 2'],
        concept: CONCEPT[profile.concept],
        week: ['What’s due this week?', `This week: the ${profile.slots[1]} quiz today at 2 pm, and your lab report on Friday at 5 pm. Your ${c0} midterm is next Thursday.`, 'From your calendar'],
        quiz: ['Quiz me on lecture 4', 'Here’s one to start: which ion’s leak sets most of the resting potential? Answer, and I’ll show you the slide.', `${c0} lecture 4`],
      };
    };
    const drawTry = () => { const a = ASK(); tryBox.innerHTML = Object.entries(a).map(([k, [q]]) => `<button type="button" class="try" data-ask="${k}">${q}</button>`).join(''); };
    const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let busy = false;
    const say = async (me, them, src) => {
      if (busy) return;
      busy = true;
      log.insertAdjacentHTML('beforeend', `<p class="bubble me">${esc(me)}</p>`);
      const mine = log.lastElementChild;
      if (!still()) mine.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: EASE });
      const dots = document.createElement('p');
      dots.className = 'typing'; dots.innerHTML = '<i></i><i></i><i></i>';
      dots.setAttribute('aria-label', 'Nota is writing');
      log.appendChild(dots);
      log.scrollTop = log.scrollHeight;
      await new Promise((r) => later(r, 900));
      dots.remove();
      const b = document.createElement('div');
      b.className = 'bubble them';
      b.innerHTML = `<p></p>${src ? `<p class="src">${src}</p>` : ''}`;
      log.appendChild(b);
      const p = $('p', b), words = them.split(' ');
      if (still()) p.textContent = them;
      else {
        b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
        const s = $('.src', b);
        if (s) s.style.opacity = 0;
        for (let i = 0; i < words.length; i++) { p.textContent = words.slice(0, i + 1).join(' '); log.scrollTop = log.scrollHeight; await new Promise((r) => setTimeout(r, 32)); }
        if (s) s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'forwards' });
      }
      log.scrollTop = log.scrollHeight;
      while (log.children.length > 6) log.firstElementChild.remove();
      busy = false;
    };
    tryBox.addEventListener('click', (e) => { const b = e.target.closest('[data-ask]'); if (b) say(...ASK()[b.dataset.ask]); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = input.value.trim();
      if (!t || busy) return;
      input.value = '';
      const w = t.toLowerCase(), a = ASK();
      const hit = /midterm|exam|when/.test(w) ? a.due : /due|week|deadline/.test(w) ? a.week : /quiz|test me/.test(w) ? a.quiz : /explain|what|why|how/.test(w) ? null : null;
      if (hit) say(t, hit[1], hit[2]);
      else say(t, 'In the app, I’d answer that from your own lectures and notes, and show you where it came from. Here, try one of the questions above.', '');
    });
    drawTry();
    listeners.push(() => drawTry());
    onView(chat, () => later(() => say(...ASK().concept), 500), 0.5);
  }

  /* ---------- the hero: props shy away from the pointer, and the buddy hops ---------- */
  const buddy = $('#buddy');
  if (buddy) {
    const body = $('.b-body', buddy), shadow = $('.b-shadow', buddy);
    let hopping = false;
    buddy.addEventListener('click', async () => {
      if (hopping) return;
      hopping = true;
      const r = buddy.getBoundingClientRect();
      if (still()) { body.animate([{ opacity: 1 }, { opacity: 0.6 }, { opacity: 1 }], { duration: 400 }); hopping = false; return; }
      const H = r.height;
      const k = [
        { transform: 'none', offset: 0 },
        { transform: 'scale(1.06, 0.9)', offset: 0.16 },
        { transform: `translateY(${-H * 0.16}px) scale(0.95, 1.07)`, offset: 0.42 },
        { transform: `translateY(${-H * 0.19}px) scale(1, 1)`, offset: 0.55 },
        { transform: 'scale(1.05, 0.92)', offset: 0.8 },
        { transform: 'scale(0.99, 1.02)', offset: 0.9 },
        { transform: 'none', offset: 1 },
      ];
      shadow.animate([{ transform: 'translateX(-50%) scale(1)', opacity: 1 }, { transform: 'translateX(-50%) scale(1.08)', opacity: 1, offset: 0.16 }, { transform: 'translateX(-50%) scale(0.62)', opacity: 0.45, offset: 0.55 }, { transform: 'translateX(-50%) scale(1.1)', opacity: 1, offset: 0.8 }, { transform: 'translateX(-50%) scale(1)', opacity: 1 }], { duration: 820, easing: 'ease-in-out' });
      setTimeout(() => burst(r.left + r.width / 2, r.top + r.height * 0.12, 7, 48), 330);
      buddy.classList.add('up'); // above the floating cards while in the air, so its leaf never goes behind one
      await done(body.animate(k, { duration: 820, easing: 'cubic-bezier(0.3, 0.6, 0.3, 1)' }));
      buddy.classList.remove('up');
      hopping = false;
    });
  }

  /* ---------- the one loop: everything that follows the pointer ---------- */
  const hero = $('#home');
  const floats = $$('.hero .float');
  const mags = $$('.pill.black');
  const ptr = { x: -1e4, y: -1e4, moved: 0, last: 0 };
  const state = new Map(floats.map((f) => [f, { x: 0, y: 0 }]));
  const magState = new Map(mags.map((m) => [m, { x: 0, y: 0 }]));
  const trailBox = document.createElement('div');
  trailBox.className = 'trail-box';
  trailBox.setAttribute('aria-hidden', 'true');
  document.body.appendChild(trailBox);
  let raf = 0, lastSpark = 0;
  const loop = (t) => {
    raf = 0;
    let again = false;
    const calm = still();
    // the hero: a touch of parallax, and each prop eases away from a pointer that comes close
    if (hero && fine && !calm && scrollY < hero.offsetHeight) {
      const hx = ptr.x / innerWidth - 0.5, hy = ptr.y / innerHeight - 0.5, on = ptr.x > -1e3;
      for (const f of floats) {
        const s = state.get(f), r = f.getBoundingClientRect(), d = +getComputedStyle(f).getPropertyValue('--d') || 6;
        let tx = on ? hx * -d * 2 : 0, ty = on ? hy * -d * 2 : 0;
        const cx = r.left + r.width / 2 - s.x, cy = r.top + r.height / 2 - s.y, dx = cx - ptr.x, dy = cy - ptr.y, dist = Math.hypot(dx, dy), R = 220;
        if (on && dist < R) { const push = ((R - dist) / R) ** 2 * 26; tx += (dx / (dist || 1)) * push; ty += (dy / (dist || 1)) * push; }
        s.x += (tx - s.x) * 0.09; s.y += (ty - s.y) * 0.09;
        f.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
        if (Math.abs(tx - s.x) + Math.abs(ty - s.y) > 0.1) again = true;
      }
    }
    // the black pills lean toward the pointer
    if (fine && !calm) {
      for (const m of mags) {
        const s = magState.get(m), r = m.getBoundingClientRect();
        const cx = r.left + r.width / 2 - s.x, cy = r.top + r.height / 2 - s.y, dx = ptr.x - cx, dy = ptr.y - cy;
        const near = Math.abs(dx) < r.width / 2 + 24 && Math.abs(dy) < r.height / 2 + 20;
        const tx = near ? Math.max(-6, Math.min(6, dx * 0.18)) : 0, ty = near ? Math.max(-4, Math.min(4, dy * 0.25)) : 0;
        s.x += (tx - s.x) * 0.2; s.y += (ty - s.y) * 0.2;
        if (Math.abs(s.x) + Math.abs(s.y) > 0.05 || near) m.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
        else if (m.style.translate) m.style.translate = '';
        if (Math.abs(tx - s.x) + Math.abs(ty - s.y) > 0.05) again = true;
      }
    }
    // a faint trail of light behind the pointer, desktop only
    if (fine && !calm && t - ptr.moved < 40 && t - lastSpark > 46) {
      lastSpark = t;
      const s = document.createElement('i');
      s.className = 'tr';
      s.style.transform = `translate(${ptr.x}px, ${ptr.y}px)`;
      trailBox.appendChild(s);
      done(s.animate([{ opacity: 0.55, transform: `translate(${ptr.x}px, ${ptr.y}px) scale(1)` }, { opacity: 0, transform: `translate(${ptr.x}px, ${ptr.y + 6}px) scale(0.3)` }], { duration: 420, easing: 'ease-out' })).then(() => s.remove());
    }
    if (t - ptr.moved < 60) again = true;
    if (again) raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.moved = performance.now();
    wake();
  }, { passive: true });
  document.addEventListener('pointerleave', () => { ptr.x = ptr.y = -1e4; wake(); });
  wake();

  /* ---------- headlines rise in word by word ---------- */
  for (const h of $$('.feat h2, .everything h2')) {
    let i = 0;
    const walk = (node) => {
      for (const c of [...node.childNodes]) {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const part of c.textContent.split(/(\s+)/)) {
            if (!part) continue;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); continue; }
            const w = document.createElement('span');
            w.className = 'w';
            w.style.setProperty('--i', i++);
            w.textContent = part;
            frag.appendChild(w);
          }
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      }
    };
    walk(h);
  }

  /* ---------- the rail's quick toggles ---------- */
  const meta = $('meta[name="theme-color"]');
  const nightReady = () => {
    for (const img of $$('[data-night]')) {
      const src = N[img.dataset.night];
      if (src && !img.getAttribute('src')) img.src = at(src);
    }
    root.classList.toggle('dusk-code', !N.HERO_PLATE_NIGHT);
    root.classList.toggle('no-night-buddy', !N.HERO_BUDDY_NIGHT);
  };
  const paintTheme = (t) => {
    root.dataset.theme = t;
    if (t === 'dark') nightReady();
    if (meta) meta.content = t === 'dark' ? '#1f1a1e' : '#cee5f2';
    for (const b of $$('[data-qt="dark"]')) { b.setAttribute('aria-pressed', String(t === 'dark')); b.setAttribute('aria-label', 'Dark mode'); }
    dispatchEvent(new CustomEvent('nota:theme', { detail: t }));
  };
  // the pictures the other theme shows, decoded before the blend starts (at most a moment), so it never fades into a gap
  const ready = (t) => {
    if (t === 'dark') nightReady();
    const srcs = [...$$(`[data-night]`)].map((i) => i.src).filter(Boolean);
    const roster = t === 'dark' ? N.ROSTER_IMAGE_NIGHT : N.ROSTER_IMAGE;
    if (roster) srcs.push(at(roster));
    const waits = (t === 'dark' ? srcs : [at(roster || '')]).filter(Boolean).map((s) => { const i = new Image(); i.src = s; return i.decode().catch(() => {}); });
    return Promise.race([Promise.all(waits), new Promise((r) => setTimeout(r, 700))]);
  };
  const setTheme = async (t) => {
    store.set('nota-theme', t);
    await ready(t);
    if (still() || !document.startViewTransition || document.hidden) {
      root.classList.add('theming');
      paintTheme(t);
      setTimeout(() => root.classList.remove('theming'), 650);
      return;
    }
    document.startViewTransition(() => paintTheme(t));
    // a transition the browser never runs (a page in the background) must not keep the old theme
    setTimeout(() => { if (root.dataset.theme !== t) paintTheme(t); }, 800);
  };
  const setMotion = (less) => {
    root.classList.toggle('still', less);
    store.set('nota-motion', less ? 'less' : 'full');
    for (const b of $$('[data-qt="motion"]')) b.setAttribute('aria-pressed', String(less));
    if (less) {
      for (const f of floats) f.style.transform = '';
      for (const m of mags) m.style.translate = '';
      document.getAnimations().forEach((a) => { if (a.effect && a.effect.getComputedTiming().endTime !== Infinity) a.finish(); });
    }
    dispatchEvent(new CustomEvent('nota:motion', { detail: less }));
    wake();
  };
  for (const b of $$('.qt')) {
    b.addEventListener('click', () => {
      const k = b.dataset.qt, on = b.getAttribute('aria-pressed') !== 'true';
      if (!still()) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.86)' }, { transform: 'scale(1)' }], { duration: 260, easing: SPRING });
      if (k === 'dark') setTheme(on ? 'dark' : 'light', b);
      if (k === 'motion') setMotion(on);
      if (k === 'weekends') {
        setWeekends(on);
        b.setAttribute('aria-pressed', String(on));
        if (on || !$('#calendar').contains(document.activeElement)) { const c = $('#week'); if (c && c.getBoundingClientRect().top > innerHeight) c.scrollIntoView({ block: 'center', behavior: still() ? 'instant' : 'smooth' }); }
      }
    });
  }
  // first visit: follow the system, until the visitor chooses
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => { if (!store.get('nota-theme')) paintTheme(e.matches ? 'dark' : 'light'); });
  paintTheme(root.dataset.theme || 'light');
  for (const b of $$('[data-qt="motion"]')) b.setAttribute('aria-pressed', String(root.classList.contains('still')));

  applyProfile('other', true);
  window.Nota && (window.Nota.alive = { applyProfile, setTheme, setMotion, setWeekends, burst, mountFx });
})();
