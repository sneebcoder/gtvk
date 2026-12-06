/* Lesson runner: warm-up → Yeh hai → Dikhao → Yeh kya hai → result (stars + sticker). */
window.G = window.G || {};
(function (G) {
  const { h, wait, shuffle } = G.ui;
  const A = () => G.audio;

  const STICKERS = {
    english: ['🎈', '🐝', '🌈', '🎺', '🦉', '🐢', '🎨', '🪁', '🐬', '🍭'],
    maths: ['🚀', '🎲', '🪐', '🧩', '🐙', '🎯', '🛸', '🦖', '🏆', '🌟'],
    myworld: ['🦋', '🌻', '🐞', '🍉', '🦚', '🐠', '🍄', '🌵', '🐧', '🐿️'],
    kahani: ['🦄', '🐼', '🏰', '🧸', '💖', '🐨', '🦊', '🎠', '🐥', '🌙'],
  };
  function stickerFor(lid) {
    const meta = G.store.findLesson(lid); const list = G.store.lessonsOf(meta.subject.id);
    const set = STICKERS[meta.subject.id]; return set[list.findIndex(l => l.id === lid) % set.length];
  }

  /* Leaving a lesson half-way: Mitthu asks, and the child answers with pictures.
   * Big green ▶ = keep playing (the default, it pulses); white 🏠 = go home. Tapping outside keeps playing. */
  // Flat colour fields that steps rotate through (light enough for dark letters and white panels on top).
  const FIELDS = ['#FBE38E', '#9FE5CD', '#FFCBA6', '#CBB9F2', '#A9DCF4', '#F8C2D8', '#C9E79C'];

  function pauseMenu(title, onExit) {
    A().stop();
    const bg = h('div', { class: 'sheet-bg' });
    const close = () => { G.ui.closeSheet(bg); A().stop(); };
    const stay = h('button', { class: 'choice stay', 'aria-label': 'Keep playing' }, h('span', { class: 'ch-ic' }, G.ui.icon('play')), h('span', { class: 'ch-l' }, 'खेलते रहो'));
    const leave = h('button', { class: 'choice leave', 'aria-label': 'Go home' }, h('span', { class: 'ch-ic' }, G.ui.icon('home')), h('span', { class: 'ch-l' }, 'घर जाओ'));
    stay.addEventListener('click', () => { A().sfx('tap'); close(); });
    leave.addEventListener('click', G.ui.once(() => { bg.remove(); A().stop(); onExit(); }));
    const mute = h('button', { class: 'round-btn sheet-mute', 'aria-label': 'Sound' }, A().isMuted() ? '🔇' : '🔊');
    mute.addEventListener('click', () => { A().setMuted(!A().isMuted()); mute.textContent = A().isMuted() ? '🔇' : '🔊'; });
    bg.addEventListener('click', e => { if (e.target === bg) close(); });
    const m = G.ui.mitthu('lg');
    bg.appendChild(h('div', { class: 'sheet exit' }, mute, m, h('h2', null, 'घर जाना है?'), h('div', { class: 'choices' }, leave, stay)));
    (document.getElementById('screen') || document.getElementById('app')).appendChild(bg);
    A().speak([A().H('रुको! घर जाना है, या और खेलें?')]);
    setTimeout(() => document.body.contains(stay) && G.ui.handHint(stay), 3500);
  }

  function lessonShell(root, title, color, onClose) {
    // Progress: Mitthu rides the tip of the bar towards a gift at the end (it opens when the lesson is done).
    const rider = h('span', { class: 'progress-rider', 'aria-hidden': 'true' }, G.ui.mitthu('xs'));
    const fill = h('i', null, rider);
    const gift = h('span', { class: 'progress-star', 'aria-hidden': 'true' }, '🎁');
    const track = h('div', { class: 'progress' }, fill, gift);
    const pause = h('button', { class: 'round-btn', 'aria-label': 'Home' }, G.ui.icon('home'));
    pause.addEventListener('click', () => pauseMenu(title, onClose));
    const stage = h('main', { class: 'stage' });
    const cap = h('div', { class: 'caption' });
    const mit = G.ui.mitthu('md');
    const repeat = () => { if (G.session.lastPrompt) A().speak(G.session.lastPrompt); };
    mit.addEventListener('click', repeat);
    cap.addEventListener('click', repeat);
    const again = h('button', { class: 'say-again', 'aria-label': 'Hear again' }, '🔊');
    again.addEventListener('click', repeat);
    const screen = h('div', { class: 'lesson', style: { '--subj': color } },
      h('header', { class: 'lesson-top' }, pause, track),
      stage,
      h('footer', { class: 'lesson-foot' }, h('div', { class: 'mit-wrap' }, mit, again), cap));
    root.appendChild(screen);
    G.ui.setCaptionEl(cap);
    const setProgress = p => { fill.style.width = p + '%'; const full = p >= 100; if (full && !track.classList.contains('full')) gift.textContent = '🌟'; track.classList.toggle('full', full); };
    return { stage, setProgress, mit };
  }

  function banner(text, emoji) {
    return { type: 'banner', text, emoji };
  }
  G.activities.banner = (stage, it) => new Promise(async resolve => {
    stage.appendChild(h('div', { class: 'banner' }, G.ui.mitthu('lg'), h('h2', null, it.text)));
    await A().speak([A().H(it.text)]);
    await wait(400);
    resolve({ right: 1, total: 1 });
  });

  /* ---------- spaced repetition: one quick question from a lesson, scored as remembered / forgotten ---------- */
  const QUICK = new Set(['choose', 'flash', 'make', 'raise', 'beats', 'paint', 'balloons', 'place', 'hunt', 'match', 'sort', 'order', 'bubblePop', 'trace', 'countTap']);
  function recallItem(lid) {
    const L = G.LESSONS[lid]; if (!L) return null;
    const pool = (L.check || []).filter(a => QUICK.has(a.type));
    const pick = pool.length ? pool : (L.practice || []).filter(a => QUICK.has(a.type));
    return pick.length ? { type: 'recall', lid, inner: pick[Math.floor(Math.random() * pick.length)] } : null;
  }
  // Runs the lesson's own question; "remembered" = right on the first try (hints still help after that).
  G.activities.recall = async (stage, it, ctx) => {
    const r = await G.activities[it.inner.type](stage, it.inner, ctx);
    const ok = r.total ? r.right >= r.total : true;
    G.store.recordRecall(it.lid, ok);
    if (it.tally) { it.tally.right += ok ? 1 : 0; it.tally.total++; }
    return r;
  };

  /* The daily "Yaad hai?" round: 3–4 quick questions from the lessons due today, weakest first. */
  function playRecall(ids, opts = {}) {
    const items = ids.map(recallItem).filter(Boolean);
    if (!items.length) return G.screens.home();
    const tally = { right: 0, total: 0 };
    items.forEach(x => x.tally = tally);
    G.ui.show(root => {
      let aborted = false;
      const shell = lessonShell(root, 'याद है?', '#B488DE', () => { aborted = true; G.screens.home(); });
      (async () => {
        await wait(200);
        const steps = [{ phase: 'warmup', a: banner('याद है? चलो देखते हैं!', '🧠') }].concat(items.map(a => ({ phase: 'practice', a })));
        const res = await runSteps(steps, shell, () => aborted);
        if (!res || aborted) return;
        G.store.markRecallDone();
        if (opts.round) G.store.advanceRound(opts.round.k);
        G.ui.show(r2 => {
          const all = tally.right === tally.total;
          const home = h('button', { class: 'play-big', style: { '--c': '#B488DE' }, 'aria-label': 'Home', onclick: () => G.screens.home() }, G.ui.icon('play'));
          r2.appendChild(h('div', { class: 'result win', style: { '--subj': '#B488DE' } }, G.ui.mitthu('lg'), h('h1', null, all ? 'सब याद है!' : 'शाबाश!'),
            h('div', { class: 'stars' }, [0, 1, 2].map((_, i) => h('span', { class: 'star-slot' + (i < Math.max(1, Math.round(3 * tally.right / Math.max(1, tally.total))) ? ' on' : '') }, '⭐'))),
            h('p', { class: 'result-sub' }, all ? 'तुम्हें सब याद था!' : 'जो भूल गए, वो कल फिर आएगा।'), h('div', { class: 'big-wrap' }, home, h('small', null, 'आगे खेलो'))));
          A().sfx('cheer'); G.ui.confetti(r2);
          A().speak([A().H(all ? 'वाह {naam}! तुम्हें सब याद था।' : 'शाबाश! जो भूल गए, वो कल फिर खेलेंगे।')]);
        });
      })();
      return { cleanup() { aborted = true; } };
    });
  }

  function buildSteps(L, easier) {
    const v = easier && L.easier ? Object.assign({}, L, L.easier) : L;
    const steps = [];
    (v.warmup || []).forEach(a => steps.push({ phase: 'warmup', a }));
    (v.intro || []).forEach(a => steps.push({ phase: 'intro', a }));
    if ((v.practice || []).length) steps.push({ phase: 'practice', a: banner('अब तुम्हारी बारी!', '👆'), transition: true });
    (v.practice || []).forEach(a => steps.push({ phase: 'practice', a }));
    if ((v.check || []).length) steps.push({ phase: 'check', a: banner('अब तुम खुद करो!', '⭐'), transition: true });
    (v.check || []).forEach(a => steps.push({ phase: 'check', a }));
    return steps;
  }

  async function runSteps(steps, shell, isAborted) {
    let right = 0, total = 0;
    for (const [i, s] of steps.entries()) {
      if (isAborted()) return null;
      shell.stage.innerHTML = '';
      shell.stage.className = 'stage ' + (s.transition ? 'transition' : 'act-' + s.a.type) + ' phase-' + s.phase;
      // Sago Mini School look: every step sits on its own full-bleed flat colour field.
      const lessonEl = shell.stage.closest('.lesson');
      if (lessonEl) lessonEl.style.setProperty('--field', FIELDS[i % FIELDS.length]);
      shell.setProgress(Math.round(i / steps.length * 100));
      const ctx = { phase: s.phase, hints: s.phase !== 'check', say: segs => { G.session.lastPrompt = segs; return A().speak(segs); } };
      G.debug = { phase: s.phase, a: s.a, i, n: steps.length }; // used by the test autoplayer only
      const fn = G.activities[s.a.type];
      if (!fn) { console.warn('Unknown activity', s.a.type); continue; }
      const r = await fn(shell.stage, s.a, ctx);
      if (s.phase === 'check' && !s.transition) { right += r.right; total += r.total; }
      await wait(300);
    }
    shell.setProgress(100);
    return { right, total };
  }

  function playLesson(lid, opts = {}) {
    const L = G.LESSONS[lid]; const meta = G.store.findLesson(lid);
    const easier = G.store.needsEasier(lid);
    G.ui.show(root => {
      let aborted = false;
      const shell = lessonShell(root, (easier ? '🌱 ' : '') + L.title, meta.subject.color, () => { aborted = true; G.screens.home(); });
      G.session.inLesson = true;
      (async () => {
        await wait(200);
        let steps = buildSteps(L, easier);
        const dueAll = G.store.dueRecall().filter(id => id !== lid);
        // Only a lesson from the SAME subject may replace the warm-up (a maths lesson must never open on a letter question).
        const due = dueAll.find(id => id[0] === lid[0]);
        const warm = due && recallItem(due);
        if (warm) steps = [{ phase: 'warmup', a: warm }].concat(steps.filter(s => s.phase !== 'warmup')); // spaced recall as the warm-up
        const res = await runSteps(steps, shell, () => aborted);
        if (!res || aborted) return;
        // Finishing a lesson completes it, whatever the score (user, 3 Dec 2026). The score still shows as stars and
        // in the parent view, and the lesson comes back tomorrow in "Yaad hai?" (spaced repetition), so a weak score gets practice.
        const passed = true;
        const firstPass = passed && !G.store.isPassed(lid);
        G.store.recordLesson(lid, res.right, res.total, passed);
        if (opts.round) G.store.advanceRound(opts.round.k);
        let sticker = null;
        if (firstPass) { sticker = stickerFor(lid); G.store.state.stickers[lid] = sticker; G.store.save(); }
        result(lid, passed, sticker, opts);
      })();
      return { cleanup() { aborted = true; G.session.inLesson = false; } };
    });
  }

  function result(lid, passed, sticker, opts = {}) {
    const L = G.LESSONS[lid]; const meta = G.store.findLesson(lid);
    G.ui.show(root => {
      const list = G.store.lessonsOf(meta.subject.id); const i = list.findIndex(x => x.id === lid);
      const next = list[i + 1];
      // From the home Play: carry on along Mitthu's round (any subject). From inside a book: the next page of THIS book,
      // even when the lesson also counted as the round's stop (inBook) — the child must never jump to another subject.
      const viaRound = opts.round && !opts.inBook;
      const stop = viaRound ? G.store.nextStop() : null;
      const canNext = viaRound ? !!stop : passed && next && G.store.isBuilt(next.id) && G.store.isUnlocked(next.id);
      const goNext = () => {
        if (viaRound) return G.screens.startStop(stop);
        const s2 = G.store.nextStop();
        playLesson(next.id, Object.assign({ inBook: true }, s2 && s2.type === 'lesson' && s2.lid === next.id ? { round: { k: s2.k } } : {}));
      };
      const starsEl = h('div', { class: 'stars' }, [0, 1, 2].map(() => h('span', { class: 'star-slot' }, '⭐')));
      const stickerEl = sticker ? h('div', { class: 'sticker-reveal', hidden: true }, h('div', { class: 'sticker-card' }, G.art.el(sticker)), h('p', null, 'नया स्टिकर!')) : null;
      const big = passed
        ? (canNext ? h('button', { class: 'play-big', style: { '--c': meta.subject.color }, 'aria-label': 'Next lesson', onclick: goNext }, G.ui.icon('play')) : null)
        : (viaRound && canNext ? h('button', { class: 'play-big', style: { '--c': meta.subject.color }, 'aria-label': 'Next', onclick: goNext }, G.ui.icon('play'))
          : h('button', { class: 'play-big', style: { '--c': meta.subject.color }, 'aria-label': 'Try again', onclick: () => playLesson(lid) }, h('span', { class: 'pb-emo' }, '🌱')));
      const small = h('div', { class: 'icon-row' },
        h('button', { class: 'icon-tile', onclick: () => viaRound ? G.screens.home() : G.screens.journey(meta.subject.id) }, h('span', null, viaRound ? '🏠' : '📖'), h('small', null, viaRound ? 'घर' : 'किताब')),
        h('button', { class: 'icon-tile', onclick: () => G.screens.homeTask(lid) }, h('span', null, '👋'), h('small', null, 'बस, आज इतना')));
      root.appendChild(h('div', { class: 'result' + (passed ? ' win' : ''), style: { '--subj': meta.subject.color } },
        G.ui.mitthu('lg'),
        h('h1', null, passed ? 'शाबाश!' : 'अच्छी कोशिश!'),
        starsEl, stickerEl,
        big ? h('div', { class: 'big-wrap' }, big, h('small', null, passed || viaRound ? 'आगे खेलो' : 'एक और कोशिश')) : null,
        small));
      const n = passed ? 3 : 1;
      (async () => {
        if (passed) { G.ui.mitthuMood('happy'); A().sfx('cheer'); G.ui.confetti(root); }
        for (let k = 0; k < n; k++) { await wait(350); starsEl.children[k].classList.add('on'); A().sfx('pop'); }
        if (stickerEl) { await wait(500); stickerEl.hidden = false; A().sfx('correct');  }
        await A().speak(passed ? [A().H('शाबाश {naam}! ')].concat(Array.isArray(L.winText) ? L.winText : [A().H(L.winText || 'तुमने आज कुछ नया सीखा!')]).concat(sticker ? [A().H('और देखो, नया स्टिकर!')] : [])
          : [A().H('अच्छी कोशिश {naam}! अगली बार हम थोड़ा आसान खेलेंगे।')]);
        if (big) G.ui.handHint(big);
      })();
    });
  }

  /* Review ("Phir se"): check items from passed lessons, with hints on. */
  function playReview(rid, lessonIds, subjectId, opts = {}) {
    const subj = G.store.subject(subjectId);
    let pool = [];
    lessonIds.forEach(id => (G.LESSONS[id].check || []).forEach(a => pool.push(a)));
    const items = shuffle(pool).slice(0, 5);
    G.ui.show(root => {
      let aborted = false;
      const shell = lessonShell(root, '♻️ फिर से', subj.color, () => { aborted = true; G.screens.home(); });
      (async () => {
        await wait(200);
        const steps = [{ phase: 'warmup', a: banner('चलो, फिर से खेलें!', '🔁') }].concat(items.map(a => ({ phase: 'practice', a })));
        const res = await runSteps(steps, shell, () => aborted);
        if (!res || aborted) return;
        G.store.recordReview(rid, items.length, items.length);
        if (opts.round) G.store.advanceRound(opts.round.k);
        const stop = opts.round ? G.store.nextStop() : null;
        G.ui.show(r2 => {
          const back = stop
            ? h('button', { class: 'play-big', style: { '--c': subj.color }, 'aria-label': 'Next', onclick: () => G.screens.startStop(stop) }, G.ui.icon('play'))
            : h('button', { class: 'play-big', style: { '--c': subj.color }, 'aria-label': 'Back to path', onclick: () => opts.round ? G.screens.home() : G.screens.journey(subjectId) }, h('span', { class: 'pb-emo' }, opts.round ? '🏠' : '📖'));
          r2.appendChild(h('div', { class: 'result win', style: { '--subj': subj.color } }, G.ui.mitthu('lg'), h('h1', null, 'शाबाश!'),
            h('div', { class: 'stars' }, [0, 1, 2].map(() => h('span', { class: 'star-slot on' }, '⭐'))),
            h('p', { class: 'result-sub' }, 'तुम्हें सब याद है!'), h('div', { class: 'big-wrap' }, back, h('small', null, stop ? 'आगे खेलो' : (opts.round ? 'घर' : 'किताब')))));
          A().sfx('cheer'); G.ui.confetti(r2); A().speak([A().H('शाबाश! तुम्हें सब याद है।')]);
        });
      })();
      return { cleanup() { aborted = true; } };
    });
  }

  G.engine = { playLesson, playReview, playRecall, recallItem, runSteps, lessonShell, stickerFor, STICKERS };
})(window.G);
