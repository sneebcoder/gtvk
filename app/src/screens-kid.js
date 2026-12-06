/* Kid-side screens: splash, onboarding (+ buddy), home, journey map, lesson start, home task, Khel ghar, tree, sticker book. */
window.G = window.G || {};
(function (G) {
  const { h, wait, shake } = G.ui;
  const A = () => G.audio;
  const S = () => G.store;

  const ROUTINE = [
    { id: 'brush', e: '🪥', hi: 'दाँत ब्रश', ro: 'Daant brush kiye' },
    { id: 'bath', e: '🛁', hi: 'नहाना', ro: 'Nahaaye' },
    { id: 'eat', e: '🍽️', hi: 'खुद खाना', ro: 'Khud khaana khaaya' },
    { id: 'toys', e: '🧸', hi: 'खिलौने वापस', ro: 'Khilone wapas rakhe' },
    { id: 'namaste', e: '🙏', hi: 'नमस्ते', ro: 'Badon ko namaste kiya' },
  ];
  G.ROUTINE = ROUTINE;
  const BUDDIES = [['🐯', 'शेर का बच्चा'], ['🐰', 'खरगोश'], ['🐘', 'हाथी'], ['🐼', 'पांडा'], ['🐸', 'मेंढक'], ['🐵', 'बंदर']];
  const ZONE_HI = { 1: 'मेरा घर', 2: 'खाना', 3: 'जानवर', 4: 'बाज़ार', 5: 'गाड़ी', 6: 'खेत और पेड़', 7: 'मौसम', 8: 'त्योहार और मेला', 9: 'स्कूल' };
  const ZONE_DECOR = { 1: ['🪴', '🛋️', '🏠'], 2: ['🫖', '🍲', '🥘'], 3: ['🐄', '🐐', '🐓'], 4: ['🛒', '🍎', '🧺'], 5: ['🚌', '🛺', '🚲'], 6: ['🌳', '🌾', '🌻'], 7: ['🌈', '☁️', '☂️'], 8: ['🪔', '🎡', '🎈'], 9: ['✏️', '📚', '🎒'] };

  function topToggle(active) {
    const kid = h('button', { class: 'tg' + (active === 'kid' ? ' on' : ''), 'aria-label': 'Kid mode' }, '🧒');
    const par = h('button', { class: 'tg' + (active === 'parent' ? ' on' : ''), 'aria-label': 'Parent mode' }, '🔒 Parent');
    kid.addEventListener('click', () => { if (active !== 'kid') home(); });
    par.addEventListener('click', () => { if (active !== 'parent') G.screens.parentGate(); });
    return h('div', { class: 'toggle' }, kid, par);
  }
  function clouds(o) { return G.ui.scenery(o); }
  const SUBJ_TXT = { english: 'Aa', maths: '123' };
  function subjIcon(s, cls) { return SUBJ_TXT[s.id] ? h('span', { class: (cls || '') + ' txt-icon' }, SUBJ_TXT[s.id]) : h('span', { class: cls || '' }, G.art.el(s.emoji)); }
  function backBtn(fn) { const b = h('button', { class: 'round-btn', 'aria-label': 'Home' }, G.ui.icon('home')); b.addEventListener('click', fn); return b; }
  function lessonIcon(L) {
    const pickE = s => (typeof s === 'string' ? s : s && (s.e || (s.group && s.group.e)));
    for (const a of (L.intro || []).concat(L.practice || [])) {
      for (const b of (a.beats || [])) for (const s of [].concat(b.show || [])) { const e = pickE(s); if (e && e !== '🦜' && e.length <= 4) return e; }
      if (a.prompt && pickE(a.prompt)) return pickE(a.prompt);
      if (a.e) return a.e;
    }
    return null;
  }

  /* ---------- splash ---------- */
  function splash() {
    G.ui.show(root => {
      const go = h('button', { class: 'play-big', 'aria-label': 'Start' }, G.ui.icon('play'));
      go.addEventListener('click', async () => {
        // Speak a real word inside the tap: this is what unlocks speech on iPhone and some Chrome builds.
        A().unlock(); go.disabled = true;
        await Promise.race([A().speak([A().H('चलो खेलें!')]), wait(1600)]);
        S().state.onboarded ? home(true) : onboarding();
      });
      // The very first thing a child sees, so it's a party: a turning sunburst, a logo that pops in letter by letter,
      // Mitthu hopping and waving on his stage, and things from the lessons floating around him to pop.
      const m = G.ui.mitthu('xl'); m.classList.add('sp-cheer');
      m.addEventListener('click', () => { A().unlock(); A().sfx('pop'); m.classList.remove('sp-hop'); void m.offsetWidth; m.classList.add('sp-hop'); A().speak([A().H('नमस्ते! मैं मिट्ठू!')]); });
      const COLORS = ['#EF5B5B', '#F59A3A', '#F2C230', '#4DBF78', '#3E9BE0', '#9B6BDB'];
      const logo = h('h1', { class: 'sp-logo', 'aria-label': 'GyanTV Kids' },
        h('span', { class: 'sp-word' }, [...'GyanTV'].map((c, i) => h('b', { style: { color: COLORS[i % COLORS.length], animationDelay: (120 + i * 70) + 'ms' } }, c))),
        h('span', { class: 'sp-kids' }, 'Kids'));
      const FLOAT = [['A', 8, 18, '#3E9BE0'], ['🥭', 30, 8, null], ['3', 66, 10, '#F59A3A'], ['⭐', 86, 24, null], ['🎈', 4, 62, null], ['🍎', 84, 62, null], ['b', 80, 38, '#4DBF78'], ['🦋', 20, 40, null]];
      const floats = FLOAT.map(([c, x, y, col], i) => {
        const f = h('button', { class: 'sp-float', 'aria-label': c, style: { left: x + '%', top: y + '%', '--d': (4 + (i % 4) * 0.9) + 's', '--dl': (i * -0.7) + 's' } },
          col ? h('span', { class: 'sp-glyph', style: { color: col } }, c) : G.art.el(c));
        f.addEventListener('pointerdown', () => {
          A().unlock(); A().sfx('pop'); G.ui.burst(f, '✨', 6); f.classList.add('popped');
          setTimeout(() => { f.classList.remove('popped'); }, 2200);
        });
        return f;
      });
      const stage = h('div', { class: 'sp-stage' }, h('div', { class: 'sp-floats' }, floats), h('div', { class: 'sp-pad' }), m);
      root.appendChild(h('div', { class: 'splash party' },
        h('div', { class: 'sp-rays', 'aria-hidden': 'true' }),
        stage,
        h('div', { class: 'sp-side' }, logo, h('p', { class: 'tagline' }, 'मिट्ठू के साथ सीखो!'), go)));
      // The sunburst turns around Mitthu: centre the rays (and their glow) on him once he's laid out.
      requestAnimationFrame(() => { const sp = root.querySelector('.splash.party'); if (!sp) return; const a = sp.getBoundingClientRect(), b = m.getBoundingClientRect();
        sp.style.setProperty('--cx', (b.left + b.width / 2 - a.left) + 'px'); sp.style.setProperty('--cy', (b.top + b.height * .55 - a.top) + 'px'); });
      setTimeout(() => G.ui.handHint(go), 2500);
    });
  }

  /* ---------- onboarding: parent card, then the child picks a buddy ---------- */
  function onboarding() {
    G.ui.show(root => {
      const name = h('input', { id: 'ob-name', class: 'inp', placeholder: 'Jaise: Pari', maxlength: 20, autocomplete: 'off' });
      // Age as three big chips (one tap), not a dropdown.
      let ageVal = 5;
      const ages = [4, 5, 6].map(a => {
        const b = h('button', { type: 'button', class: 'ob-age' + (a === ageVal ? ' on' : ''), 'aria-pressed': String(a === ageVal) }, `${a} saal`);
        b.addEventListener('click', () => { ageVal = a; ages.forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); }); });
        return b;
      });
      const err = h('p', { class: 'err', hidden: true }, 'Bachche ka naam likhiye.');
      const btn = h('button', { class: 'big-btn green' }, 'Aage ▶');
      const go = () => {
        const n = name.value.trim(); if (!n) { err.hidden = false; name.focus(); return; }
        S().state.profile.name = n; S().state.profile.age = ageVal; S().save();
        A().unlock(); pickBuddy();
      };
      btn.addEventListener('click', go);
      name.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
      // Landscape, one view, no scrolling: Mitthu says hello on the left, the two questions and the button on the right.
      root.appendChild(h('div', { class: 'onboard sky ob-one' }, clouds({ hills: false }),
        h('div', { class: 'ob-card ob-split' },
          h('div', { class: 'ob-hello' },
            G.ui.mitthu('lg'),
            h('h1', null, 'Namaste! Main Mitthu hoon.'),
            h('p', { class: 'muted' }, 'Mummy-papa, pehle bachche ke baare mein bataiye.')),
          h('div', { class: 'ob-form' },
            h('label', { for: 'ob-name' }, 'Bachche ka naam'), name, err,
            h('label', null, 'Umar'), h('div', { class: 'ob-ages', role: 'group', 'aria-label': 'Umar' }, ages),
            btn))));
      setTimeout(() => name.focus(), 50);
    });
  }
  function pickBuddy() {
    G.ui.show(root => {
      let chosen = null;
      const go = h('button', { class: 'play-big', disabled: true, 'aria-label': 'Start playing' }, G.ui.icon('play'));
      const grid = h('div', { class: 'buddies' }, BUDDIES.map(([e, hi]) => {
        const b = h('button', { class: 'buddy', 'aria-label': hi }, h('span', null, e));
        b.addEventListener('click', () => {
          grid.querySelectorAll('.buddy').forEach(x => x.classList.remove('on')); b.classList.add('on'); chosen = e;
          go.disabled = false; A().sfx('pop'); G.ui.burst(b, '✨', 6); A().speak([A().H(`${hi}! बहुत बढ़िया दोस्त!`)]);
          setTimeout(() => G.ui.handHint(go), 1800);
        });
        return b;
      }));
      go.addEventListener('click', () => { S().state.profile.avatar = chosen || '🐯'; S().state.onboarded = true; S().save(); home(true); });
      root.appendChild(h('div', { class: 'onboard sky buddy-pick' }, clouds({ hills: false }), G.ui.mitthu('lg'), h('h1', { class: 'bubble up' }, 'अपना दोस्त चुनो!'), grid, go));
      A().speak([A().H(`नमस्ते {naam}! अपना एक दोस्त चुनो। जो सबसे अच्छा लगे, उसे छुओ!`)]);
    });
  }

  /* ---------- kid home ---------- */
  function subjectStats(sid) {
    const all = S().lessonsOf(sid); const built = all.filter(l => S().isBuilt(l.id));
    return { built: built.length, passed: built.filter(l => S().isPassed(l.id)).length };
  }
  /* ---------- bottom tab bar: the app's real navigation (home, games, stickers, tree) ---------- */
  const TABS = [['home', '🏠', 'घर'], ['khel', '🎮', 'खेल'], ['stickers', '📒', 'स्टिकर'], ['tree', '🌳', 'पेड़']];
  function tabBar(active) {
    const go = { home: () => home(), khel: () => khelGhar(), stickers: () => stickerBook(), tree: () => treeScreen() };
    const n = Object.keys(S().state.stickers).length;
    return h('nav', { class: 'tabbar', 'aria-label': 'Menu' }, TABS.map(([id, e, label]) => {
      const b = h('button', { class: 'tab' + (id === active ? ' on' : ''), 'aria-label': label, 'aria-current': id === active ? 'page' : null },
        h('span', { class: 't-ic' }, G.art.el(e), id === 'stickers' && n ? h('b', { class: 't-n' }, n) : null), h('span', { class: 't-label' }, label));
      b.addEventListener('click', () => { if (id === active) return; A().sfx('tap'); A().speak([A().H(label)]); go[id](); });
      return b;
    }));
  }
  // A tabbed screen: content on top (scrolls inside if it must), tab bar at the bottom.
  const tabbed = (cls, active, ...content) => h('div', { class: 'tabbed ' + cls }, h('div', { class: 'tab-body' }, content), tabBar(active));

  /* A flat, Sago-style scene behind the home hero: sky, two hills, a little house with a tree. Decoration only. */
  /* ---------- kid home: the four subjects are four books on a table ----------
   * Mitthu stands by the table; the book he suggests next (Mitthu's round, framework 3.1) bounces with a ▶. */
  const COVER = { english: 'Aa', maths: '123' };
  function home(greet) {
    G.session.mode = 'kid';
    G.ui.show(root => {
      const p = S().state.profile;
      const stop = S().nextStop();
      const mit = G.ui.mitthu('lg'); mit.classList.add('idle-bob');
      const hello = () => S().recallToday().length
        ? A().speak([A().H('नमस्ते {naam}! याद है? मुझे छुओ, दो मिनट का खेल!')])
        : A().speak([A().H('नमस्ते {naam}! कौन-सी किताब खोलें? उछलने वाली छुओ!')]);
      mit.addEventListener('click', hello);
      // Books lie on a wooden table. One book is in focus in the middle; the next ones peek in from the sides,
      // so a child can see there are more and swipe. Tap the middle book to open it; tap a side book to bring it in.
      const subs = window.GTV_CURRICULUM.subjects;
      let focus = Math.max(0, stop ? subs.findIndex(x => x.id === stop.sid) : 0);
      const track = h('div', { class: 'bc-track' });
      const dots = h('div', { class: 'bc-dots' }, subs.map(() => h('i')));
      const books = subs.map((sb, i) => {
        const st = subjectStats(sb.id);
        const isNext = stop && stop.sid === sb.id;
        // Soft, hand-coloured cover art (tools/build_covers.py); the drawn book falls back if the image is missing.
        const coverImg = h('img', { class: 'bc-cover', src: G.IMG_BASE + 'cover-' + sb.id + '.png', alt: '', draggable: 'false' });
        const b = h('button', { class: 'bc-book soft' + (isNext ? ' next' : ''), style: { '--c': sb.color }, 'aria-label': sb.name },
          coverImg,
          st.passed ? h('span', { class: 'bc-stars' }, '⭐ ', st.passed) : null);
        b.addEventListener('click', G.ui.once(async () => {
          if (i !== focus) { goTo(i); return; }
          A().sfx('tap'); A().speak([A().H(sb.nameHi)]); await wait(200); journey(sb.id);
        }, 500));
        track.appendChild(b);
        return b;
      });
      let slideRun = 0;
      const center = el => el.offsetLeft + el.offsetWidth / 2 - track.clientWidth / 2;
      function goTo(i, instant) {
        focus = i;
        const to = Math.max(0, Math.min(center(books[i]), track.scrollWidth - track.clientWidth));
        if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) { track.scrollLeft = to; }
        else { // our own ease-out slide (native smooth scroll is unreliable with scroll-snap)
          const from = track.scrollLeft, t0 = performance.now(), D = 320, run = ++slideRun;
          track.style.scrollSnapType = 'none';
          const step = () => {
            if (run !== slideRun) return;
            const k = Math.max(0, Math.min(1, (performance.now() - t0) / D)), e = 1 - Math.pow(1 - k, 3);
            track.scrollLeft = from + (to - from) * e;
            if (k < 1) requestAnimationFrame(step); else track.style.scrollSnapType = '';
          };
          requestAnimationFrame(step);
          // Backstop for slow devices: always land exactly on the book.
          setTimeout(() => { if (run === slideRun) { track.scrollLeft = to; track.style.scrollSnapType = ''; } }, D + 80);
        }
        if (!instant) { A().sfx('whoosh'); A().speak([A().H(subs[i].nameHi)]); }
      }
      // The book nearest the middle is "in focus": full size; the others shrink a little with distance.
      // Transforms are written straight onto each book (no CSS variable on the parent), so scrolling stays smooth.
      let raf = 0;
      function settle() {
        raf = 0;
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0, bestD = Infinity;
        books.forEach((b, i) => {
          const d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid), k = Math.min(1, d / b.offsetWidth);
          b.style.transform = `scale(${(1 - k * 0.14).toFixed(3)}) rotate(${(i % 2 ? 1.5 : -1.5) * k}deg)`;
          if (d < bestD) { bestD = d; best = i; }
        });
        focus = best;
        [...dots.children].forEach((d, i) => d.classList.toggle('on', i === best));
      }
      track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(settle); }, { passive: true });
      const suggested = stop ? books[subs.findIndex(x => x.id === stop.sid)] : null;
      const lock = h('button', { class: 'parent-lock', 'aria-label': 'Parent' }, '🔒');
      lock.addEventListener('click', () => G.screens.parentGate());
      const tableBg = G.IMG_BASE + 'backdrop-table.jpg';
      root.appendChild(tabbed('kid-home books-home', 'home',
        h('header', { class: 'home-top' }, h('div', { class: 'me' }, h('span', { class: 'avatar' }, p.avatar || '🐯'), h('b', { class: 'me-name' }, p.name)), lock),
        h('div', { class: 'bc-wrap' }, track, dots),
        (() => { const due = S().recallToday(); const first = (p.name || '').trim().split(/\s+/)[0];
          if (!due.length) return h('div', { class: 'ts-mit' }, h('div', { class: 'bubble' }, `नमस्ते ${first}!`), mit);
          const go = h('button', { class: 'ts-mit recall-invite', 'aria-label': 'Yaad hai?' }, h('div', { class: 'bubble' }, 'याद है? 2 मिनट का खेल!', h('span', { class: 'ri-go' }, G.ui.icon('play'))), mit);
          go.addEventListener('click', G.ui.once(() => { A().sfx('tap'); G.engine.playRecall(due); }));
          return go; })()));
      const body = root.querySelector('.books-home .tab-body'); if (body) body.style.backgroundImage = `url("${tableBg}")`;
      requestAnimationFrame(() => { goTo(focus, true); settle(); });
      if (greet) setTimeout(hello, 300);
      if (suggested) setTimeout(() => document.body.contains(suggested) && G.ui.handHint(suggested), greet ? 4200 : 1500);
      setTimeout(() => {
        const d = A().diagnostics();
        if (!root.firstChild || d.hindiVoice || d.voice !== 'recordings not found') return; // recorded voice needs no browser voice
        const msg = !d.speechSupported || !d.voices ? '🔇 Is browser mein awaaz nahi mili. Mummy-papa: yahan chhooiye.' : '🔇 Hindi awaaz install nahi hai. Mummy-papa: yahan chhooiye.';
        const n = h('button', { class: 'no-voice floating' }, msg);
        n.addEventListener('click', () => G.screens.parentGate());
        root.firstChild.appendChild(n);
      }, 2600);
    });
  }

  function stopIcon(stop) {
    if (stop.type === 'review') return '🔁';
    return lessonIcon(G.LESSONS[stop.lid]) || S().subject(stop.sid).emoji;
  }
  function startStop(stop) {
    if (!stop) return home();
    const round = { k: stop.k };
    if (stop.type === 'recall') return G.engine.playRecall(stop.ids, { round });
    if (stop.type === 'review') return G.engine.playReview(stop.rid, stop.ids, stop.sid, { round });
    G.engine.playLesson(stop.lid, { round });
  }

  /* ---------- a subject = one book; every lesson is a page ----------
   * Left page: blank paper. Right page: the lesson's picture, one line on what the child learns, and a Play button.
   * Only Play starts the lesson; ◀ ▶ arrows beside the book turn the pages. The book opens on the child's current page. */
  function lessonState(l) {
    const built = S().isBuilt(l.id), passed = S().isPassed(l.id), open = S().isUnlocked(l.id);
    return !built ? 'soon' : passed ? 'done' : open ? 'current' : 'locked';
  }
  function bookPages(sid) {
    const pages = [];
    S().subject(sid).units.forEach((u, ui) => u.lessons.forEach((l, li) => {
      pages.push({ type: 'lesson', l, u, ui, li, last: li === u.lessons.length - 1 });
      if (li === 2 && u.lessons.length >= 3) pages.push({ type: 'review', u, ui, ids: u.lessons.slice(0, 3).map(x => x.id), rid: `R-${u.id}-1` });
    }));
    return pages;
  }
  function pageState(pg) {
    if (pg.type === 'lesson') return lessonState(pg.l);
    const built = pg.ids.every(id => S().isBuilt(id)), open = built && pg.ids.every(id => S().isPassed(id));
    return !built ? 'soon' : (S().state.reviews[pg.rid] || {}).done ? 'done' : open ? 'current' : 'locked';
  }
  /* The open book is drawn, not boxed: soft pages that curve up at the top, a coloured cover peeking out behind,
   * a dip at the spine, a few page edges and a ribbon bookmark (after the user's reference illustration). */
  function bookArt(sid) {
    const d = h('div', { class: 'bk-art', 'aria-hidden': 'true' });
    d.appendChild(h('img', { src: G.IMG_BASE + 'book-open-' + sid + '.png', alt: '', draggable: 'false' }));
    return d;
  }
  /* Turning a page: a real page lifts off and swings over the spine (rotateY), showing its back as it goes.
   * Next: the right page turns to the left (its front shows what was there, its back is a blank page).
   * Back: the left page turns to the right and lands showing the earlier lesson. Interruptible: a new turn finishes the old one. */
  function flipPage(book, fromEl, front, back, dir, done) {
    book.querySelectorAll('.bk-flip').forEach(f => f._finish && f._finish());
    const box = { left: fromEl.offsetLeft, top: fromEl.offsetTop, width: fromEl.offsetWidth, height: fromEl.offsetHeight };
    const face = (cls, content) => { const f = h('div', { class: 'bk-face ' + cls }); if (content) f.append(...content); return f; };
    const shade = h('div', { class: 'bk-shade' });
    const flip = h('div', { class: 'bk-flip ' + (dir > 0 ? 'to-left' : 'to-right'),
      style: { left: box.left + 'px', top: box.top + 'px', width: box.width + 'px', height: box.height + 'px' } },
      face('front', front), face('back', back), shade);
    book.appendChild(flip);
    let ended = false;
    const finish = () => { if (ended) return; ended = true; flip.remove(); done && done(); };
    flip._finish = finish;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches || !flip.animate) return finish();
    const turn = dir > 0 ? -180 : 180, ease = 'cubic-bezier(.45,.05,.25,1)', dur = 680;
    flip.animate([{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${turn / 2}deg) translateZ(30px)`, offset: .5 }, { transform: `rotateY(${turn}deg)` }], { duration: dur, easing: ease })
      .finished.then(finish, finish);
    shade.animate([{ opacity: 0 }, { opacity: .28, offset: .5 }, { opacity: 0 }], { duration: dur, easing: ease });
  }
  function journey(sid, at) {
    G.session.mode = 'kid';
    const subj = S().subject(sid);
    const pages = bookPages(sid);
    let i = at != null ? pages.findIndex(p => p.l && p.l.id === at) : -1;
    if (i < 0) i = pages.findIndex(p => pageState(p) === 'current');
    if (i < 0) { const lastDone = pages.map(pageState).lastIndexOf('done'); i = Math.max(0, lastDone); }
    G.ui.show(root => {
      const left = h('div', { class: 'bk-left' }), right = h('div', { class: 'bk-right' });
      const prev = h('button', { class: 'bk-arrow prev', 'aria-label': 'Previous page' }, G.ui.icon('back'));
      const next = h('button', { class: 'bk-arrow next', 'aria-label': 'Next page' }, G.ui.icon('back'));
      const meter = h('i');
      const book = h('div', { class: 'open-book2 soft' }, bookArt(sid), left, right);
      function render(dir) {
        const pg = pages[i], state = pageState(pg);
        const L = pg.l && G.LESSONS[pg.l.id];
        const pic = state === 'locked' ? '🔒' : pg.type === 'review' ? '🔁' : pg.last ? (state === 'done' ? '🏆' : '🎁') : (L && lessonIcon(L)) || subj.emoji;
        const title = pg.type === 'review' ? 'फिर से खेलो' : L ? L.title.split(' · ')[0] : pg.l.title;
        const line = pg.type === 'review' ? 'पिछले तीन खेल याद करो' : state === 'soon' ? 'यह खेल जल्दी आ रहा है' : (L && L.cando) || pg.l.objective;
        const play = h('button', { class: 'bk-play bk-' + state, 'aria-label': 'Play' },
          state === 'locked' || state === 'soon' ? G.art.el('🔒') : G.ui.icon('play'));
        play.addEventListener('click', G.ui.once(() => {
          if (state === 'current' || state === 'done') {
            A().sfx('tap');
            if (pg.type === 'review') return G.engine.playReview(pg.rid, pg.ids, sid);
            const stop = S().nextStop();
            // inBook: still counts as the round's stop, but "next" afterwards stays inside this book.
            return G.engine.playLesson(pg.l.id, Object.assign({ inBook: true }, stop && stop.type === 'lesson' && stop.lid === pg.l.id ? { round: { k: stop.k } } : {}));
          }
          shake(play); A().sfx('soft');
          A().speak([A().H(state === 'locked' ? 'पहले पिछला खेल खेलो!' : 'यह खेल जल्दी आ रहा है!')]);
        }));
        const before = dir ? [...right.cloneNode(true).childNodes] : null;   // what the turning page shows
        left.innerHTML = '';
        left.append(h('span', { class: 'bk-pno' }, i + 1));
        right.innerHTML = '';
        right.append(
          h('span', { class: 'bk-pno' }, ''),
          h('div', { class: 'bk-pic' + (state === 'locked' || state === 'soon' ? ' dim' : '') }, G.art.el(pic)),
          h('h2', { class: 'bk-title' }, title),
          h('p', { class: 'bk-line' }, line),
          h('div', { class: 'bk-playrow' }, play, state === 'done' ? h('span', { class: 'bk-tick' }, '✓') : null));
        if (dir > 0) flipPage(book, right, before, null, 1);
        else if (dir < 0) {
          // the old page stays put underneath while the earlier one swings over from the left
          const under = h('div', { class: 'bk-under' }, ...before);
          Object.assign(under.style, { left: right.offsetLeft + 'px', top: right.offsetTop + 'px', width: right.offsetWidth + 'px', height: right.offsetHeight + 'px' });
          book.appendChild(under); right.style.visibility = 'hidden';
          flipPage(book, left, null, [...right.cloneNode(true).childNodes], -1, () => { under.remove(); right.style.visibility = ''; });
        }
        prev.disabled = i === 0; next.disabled = i === pages.length - 1;
        meter.style.width = ((i + 1) / pages.length * 100) + '%';
        if (state === 'current') setTimeout(() => document.body.contains(play) && G.ui.handHint(play), 2500);
        A().speak([A().H(title)]);
      }
      prev.addEventListener('click', () => { if (i > 0) { i--; A().sfx('whoosh'); render(-1); } });
      next.addEventListener('click', () => { if (i < pages.length - 1) { i++; A().sfx('whoosh'); render(1); } });
      root.appendChild(h('div', { class: 'journey subject-book', style: { '--subj': subj.color } },
        h('header', { class: 'bk-top' }, backBtn(() => home()), h('div', { class: 'j-title' }, subjIcon(subj, 'j-emo'), h('b', null, subj.nameHi))),
        h('div', { class: 'bk-stage' }, prev, book, next),
        h('div', { class: 'bk-meter' }, meter)));
      render(0);
    });
  }

  /* ---------- lesson start sheet ---------- */
  function lessonIntro(lid) {
    const L = G.LESSONS[lid]; const meta = S().findLesson(lid);
    const easier = S().needsEasier(lid);
    const sheet = h('div', { class: 'sheet-bg' });
    const play = h('button', { class: 'play-big', style: { '--c': meta.subject.color }, 'aria-label': 'Play' }, G.ui.icon('play'));
    play.addEventListener('click', G.ui.once(() => { sheet.remove(); G.engine.playLesson(lid); }));
    const close = h('button', { class: 'round-btn sheet-x', 'aria-label': 'Close' }, G.ui.icon('close'));
    close.addEventListener('click', () => { G.ui.closeSheet(sheet); A().stop(); });
    const icon = lessonIcon(L) || meta.subject.emoji;
    sheet.appendChild(h('div', { class: 'sheet start' }, close,
      h('div', { class: 'start-icon', style: { '--c': meta.subject.color } }, h('span', null, easier ? '🌱' : icon)),
      h('h2', null, L.title.split(' · ')[0].trim()),
      S().state.settings.labels ? h('div', { class: 'sheet-id' }, `${lid} · ${L.title.split(' · ')[1] || ''}`) : null,
      L.draft ? h('p', { class: 'warn' }, 'Draft lesson: needs child-safety expert review before release.') : null,
      play));
    (document.getElementById('screen') || document.getElementById('app')).appendChild(sheet);
    A().speak([A().H('चलो खेलें! ')].concat(L.sayTitle || [A().H(L.title.split(' · ')[0])]));
    setTimeout(() => document.body.contains(play) && G.ui.handHint(play), 3000);
  }

  /* ---------- "Bas, aaj itna": home task ---------- */
  function homeTask(lid) {
    G.ui.show(root => {
      const L = G.LESSONS[lid];
      const bye = h('button', { class: 'big-btn green' }, '👋 बाय-बाय');
      bye.addEventListener('click', () => home());
      root.appendChild(h('div', { class: 'hometask sky' }, clouds(),
        G.ui.mitthu('lg'), h('h1', null, 'घर का काम'),
        h('div', { class: 'card ht-card' }, h('div', { class: 'ht-for' }, '👨‍👩‍👧 Mummy-papa ke liye'), h('p', null, L.ghar.text)),
        bye));
      A().speak([A().H('आज बहुत अच्छा खेला {naam}! अब फ़ोन मम्मी-पापा को दो।')].concat(L.ghar.say));
    });
  }

  /* ---------- Khel ghar ---------- */
  function khelGhar() {
    G.session.mode = 'kid';
    G.ui.show(root => {
      const grid = h('div', { class: 'khel-grid' }, G.KHEL.games.map(g => {
        const open = S().state.settings.demoUnlock || S().isPassed(g.after);
        const b = h('button', { class: 'khel-card' + (open ? '' : ' locked'), style: { '--c': g.color }, 'aria-label': g.en },
          h('span', { class: 'khel-emo' }, G.art.el(open ? g.e : '🔒')), h('b', null, g.hi));
        b.addEventListener('click', () => {
          if (!open) { shake(b); A().speak([A().H('यह खेल खोलने के लिए पहले उसका वाला खेल खेलो!')]); return; }
          A().speak([A().H(g.hi)]); G.KHEL.play(g.id);
        });
        return b;
      }));
      root.appendChild(tabbed('khel', 'khel', h('header', { class: 'tab-title' }, h('h1', null, 'खेल घर')), grid));
      A().speak([A().H('वेलकम! यह है खेल घर। जितना मन, उतना खेलो।')]);
    });
  }

  /* ---------- Mitthu ka ped ---------- */
  function treeScreen() {
    G.session.mode = 'kid';
    G.ui.show(root => {
      const days = S().lastNDays(7);
      const total = days.map(d => Object.values(S().state.routine[d] || {}).filter(Boolean).length).reduce((a, b) => a + b, 0);
      const fruits = h('div', { class: 'tree-fruits' });
      const spots = [[30, 22], [50, 14], [70, 22], [22, 38], [42, 32], [60, 34], [78, 40], [34, 50], [55, 48], [70, 54], [45, 62], [28, 60]];
      for (let i = 0; i < Math.min(total, 35); i++) {
        const [x, y] = spots[i % spots.length];
        fruits.appendChild(h('span', { class: 'fruit', style: { left: (x + (i >= 12 ? (i % 3) * 3 : 0)) + '%', top: (y + (i >= 12 ? 4 : 0)) + '%', animationDelay: i * 0.08 + 's' } }, G.art.el(['🍎', '🥭', '🍊', '🍋'][i % 4])));
      }
      const today = S().state.routine[S().dayKey()] || {};
      root.appendChild(tabbed('tree-screen', 'tree', h('header', { class: 'tab-title' }, h('h1', null, 'मिट्ठू का पेड़')),
        h('div', { class: 'tree' }, h('div', { class: 'tree-big' }, G.art.el('🌳')), fruits, h('div', { class: 'tree-mitthu' }, G.ui.mitthu('md'))),
        h('div', { class: 'tree-count' }, h('span', null, `🍎 × ${total}`)),
        h('div', { class: 'routine-kid' }, ROUTINE.map(r => h('div', { class: 'rk' + (today[r.id] ? ' on' : '') }, h('span', { class: 'emo' }, G.art.el(r.e)), h('b', null, today[r.id] ? '✓' : ''))))));
      A().speak([A().H(`देखो {naam}! इस हफ़्ते तुमने ${total} अच्छे काम किए। हर अच्छे काम पर पेड़ पर एक फल लगता है!`)]);
    });
  }

  /* ---------- sticker book ---------- */
  function stickerBook() {
    G.session.mode = 'kid';
    G.ui.show(root => {
      const got = S().state.stickers;
      const sections = window.GTV_CURRICULUM.subjects.map(s => {
        const built = S().lessonsOf(s.id).filter(l => S().isBuilt(l.id));
        return h('section', { class: 'sb-sec', style: { '--c': s.color } }, h('h3', null, subjIcon(s), ' ', s.nameHi),
          h('div', { class: 'sb-grid' }, built.map(l => {
            const e = got[l.id];
            const b = h('button', { class: 'sb-cell' + (e ? ' got' : ''), 'aria-label': e ? 'Sticker' : 'Not yet' }, e ? G.art.el(e) : '?');
            b.addEventListener('click', () => { if (e) { A().sfx('pop'); G.ui.burst(b, '✨', 5); } else { shake(b); A().speak([A().H('यह वाला खेल खेलो, और स्टिकर पाओ!')]); } });
            return b;
          })));
      });
      root.appendChild(tabbed('stickers', 'stickers', h('header', { class: 'tab-title' }, h('h1', null, 'मेरे स्टिकर'), h('span', { class: 'j-stars' }, '📒 ', Object.keys(got).length)), sections));
      A().speak([A().H(Object.keys(got).length ? 'यह रहे तुम्हारे स्टिकर! हर नए खेल पर नया स्टिकर।' : 'खेल खेलो, और स्टिकर इकट्ठा करो!')]);
    });
  }

  /* ---------- break and limit ---------- */
  function breakScreen() {
    G.ui.show(root => {
      const go = h('button', { class: 'big-btn green', hidden: true }, 'वापस खेलो');
      go.addEventListener('click', () => home());
      root.appendChild(h('div', { class: 'break sky' }, clouds(), G.ui.mitthu('lg'), h('h1', null, 'मिट्ठू थक गया!'), h('div', { class: 'break-moves' }, h('span', { class: 'emo' }, '🤸')), go));
      A().speak([A().H('मिट्ठू थक गया! चलो, खिड़की से दूर तक देखो। अब दस बार कूदो! और हाथ ऊपर करके स्ट्रेच करो।')]);
      setTimeout(() => { go.hidden = false; }, 45000);
    });
  }
  function limitScreen() {
    G.ui.show(root => {
      const lastLesson = [...S().state.events].reverse().find(e => e.type === 'lesson');
      const L = lastLesson && G.LESSONS[lastLesson.id];
      root.appendChild(h('div', { class: 'break sky' }, clouds(), topToggle('kid'), G.ui.mitthu('lg'), h('h1', null, 'आज का खेल पूरा!'), h('div', { class: 'break-moves' }, h('span', { class: 'emo' }, '🌙')),
        L ? h('div', { class: 'card ht-card' }, h('div', { class: 'ht-for' }, '👨‍👩‍👧 Mummy-papa ke liye'), h('p', null, L.ghar.text)) : null));
      A().speak([A().H('आज का खेल पूरा हुआ {naam}! कल फिर मिलेंगे।')]);
    });
  }

  G.screens = Object.assign(G.screens || {}, { startStop, splash, onboarding, pickBuddy, home, journey, lessonIntro, homeTask, khelGhar, treeScreen, stickerBook, breakScreen, limitScreen, topToggle, lessonIcon });
})(window.G);
