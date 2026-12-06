/* Parent-side screens: gate, dashboard, weekly report. Parent text is Roman Hindi (Hinglish). */
window.G = window.G || {};
(function (G) {
  const { h, shuffle } = G.ui;
  const A = () => G.audio;
  const S = () => G.store;
  const DAYS = ['Ra', 'So', 'Ma', 'Bu', 'Gu', 'Shu', 'Sha'];

  /* ---------- gate: press and hold for 3 seconds (a 5-year-old won't; a grown-up will) ---------- */
  function parentGate() {
    A().stop();
    const bg = h('div', { class: 'sheet-bg' });
    const close = h('button', { class: 'icon-btn sheet-x', 'aria-label': 'Close' }, '✕');
    close.addEventListener('click', () => G.ui.closeSheet(bg));
    const R = 44, C = 2 * Math.PI * R;
    const ring = h('span', { class: 'hg-ring' });
    ring.innerHTML = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="${R}" class="hg-track"/><circle cx="50" cy="50" r="${R}" class="hg-fill" style="stroke-dasharray:${C};stroke-dashoffset:${C}"/></svg>`;
    const hold = h('button', { class: 'hold-gate', 'aria-label': 'Hold for 3 seconds' }, ring, h('span', { class: 'hg-lock' }, '🔒'));
    const label = h('p', { class: 'hg-label' }, '3 second tak dabaakar rakhiye');
    bg.appendChild(h('div', { class: 'sheet gate gate2' }, close, h('h2', null, 'Mummy-papa ke liye'), hold, label));
    (document.getElementById('screen') || document.getElementById('app')).appendChild(bg);
    const fill = ring.querySelector('.hg-fill');
    let t = null, t0 = 0, raf = 0;
    const tick = () => {
      const k = Math.min(1, (performance.now() - t0) / 3000);
      fill.style.strokeDashoffset = String(C * (1 - k));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    const start = e => { e.preventDefault(); hold.classList.add('holding'); t0 = performance.now(); raf = requestAnimationFrame(tick); t = setTimeout(open, 3000); };
    const stop = () => { if (!t) return; clearTimeout(t); t = null; cancelAnimationFrame(raf); hold.classList.remove('holding'); fill.style.transition = 'stroke-dashoffset 200ms ease-out'; fill.style.strokeDashoffset = String(C); setTimeout(() => fill.style.transition = '', 220); label.textContent = 'Poore 3 second dabaakar rakhiye'; };
    function open() { t = null; hold.classList.add('done'); A().sfx('correct'); setTimeout(() => { bg.remove(); parentHome(); }, 250); }
    hold.addEventListener('pointerdown', start);
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => hold.addEventListener(ev, stop));
    hold.addEventListener('contextmenu', e => e.preventDefault());
  }

  /* ---------- helpers ---------- */
  const nameOf = () => S().state.profile.name || 'Bachcha';
  const mins = s => Math.round(s / 60);
  const lessonEvents = evs => evs.filter(e => e.type === 'lesson');
  function dailyNote(evs) {
    const passed = [...new Set(lessonEvents(evs).filter(e => e.passed).map(e => e.id))];
    if (!passed.length) {
      const tried = lessonEvents(evs);
      return tried.length ? `Aaj ${nameOf()} ne ${tried.length} lesson khele, abhi practice chal rahi hai.` : `Aaj abhi tak koi lesson nahi khela.`;
    }
    const notes = passed.map(id => G.LESSONS[id] && G.LESSONS[id].note).filter(Boolean);
    return `Aaj ${nameOf()} ne ${notes.join('; ')}.`;
  }
  function stuckLessons() {
    return Object.entries(S().state.progress).filter(([id, p]) => p.status !== 'passed' && p.fails >= 2 && G.LESSONS[id]).map(([id]) => id);
  }
  function card(title, ...kids) { return h('section', { class: 'pcard' }, h('h3', null, title), ...kids); }

  /* ---------- grown-ups' area: three tabs ----------
   * Progress  — only what a parent needs: today, this week, where the child is in each subject, and one thing to do at home.
   * Curriculum — the whole year, subject by subject: what each lesson teaches and where the child is.
   * Settings  — name, time limit, sound check and team tools. */
  const TABS = [['progress', 'Progress'], ['curriculum', 'Curriculum'], ['settings', 'Settings']];
  let curSubj = null;
  function parentHome(tab = 'progress') {
    G.session.mode = 'parent';
    G.ui.show(root => {
      const tabs = h('nav', { class: 'p-tabs' }, TABS.map(([id, label]) => {
        const b = h('button', { class: 'p-tab' + (tab === id ? ' on' : '') }, label);
        b.addEventListener('click', () => { if (tab !== id) parentHome(id); });
        return b;
      }));
      const kid = h('button', { class: 'p-kid' }, G.art.el('🦜'), h('span', null, 'Bachche ka app'));
      kid.addEventListener('click', () => G.screens.home());
      const body = tab === 'curriculum' ? curriculumTab() : tab === 'settings' ? settingsTab() : progressTab();
      root.appendChild(h('div', { class: 'parent p2' },
        h('header', { class: 'p-top' }, h('div', { class: 'p-who' }, h('b', null, nameOf()), h('small', null, `${S().state.profile.age || 5} saal`)), tabs, kid),
        h('div', { class: 'p-body' }, body)));
    });
  }

  /* Progress, at one glance: a headline that changes with the day (learned something new / practised / didn't play),
   * then a short list of exactly what the child did today, how far they are in each subject, and one thing to do at home. */
  function progressTab() {
    const today = S().dayKey();
    const evToday = S().eventsOnDay(today);
    const lessonsToday = lessonEvents(evToday);
    const newToday = [...new Set(lessonsToday.filter(e => e.passed).map(e => e.id))].filter(id => G.LESSONS[id]);
    const practised = [...new Set(lessonsToday.filter(e => !e.passed).map(e => e.id))].filter(id => G.LESSONS[id] && !newToday.includes(id));
    const minToday = mins(S().secondsToday());
    const week = S().lastNDays(7);
    const playedDays = week.filter(d => (S().state.time[d] || 0) > 0 || S().eventsOnDay(d).length);
    const kid = nameOf().trim().split(/\s+/)[0];
    const short = id => { const t = G.LESSONS[id].title; return t.split(' · ')[1] || t; };

    // 1. The headline: the one thing a parent should take away.
    let mood, head, sub;
    if (newToday.length) {
      mood = 'new'; head = `Aaj ${kid} ne kuch naya seekha!`;
      sub = newToday.map(id => G.LESSONS[id].cando).filter(Boolean);
    } else if (evToday.length || minToday > 0) {
      mood = 'practice'; head = `Aaj ${kid} ne practice ki, kuch naya poora nahi hua.`;
      sub = practised.length ? [`Practice chal rahi hai: ${practised.map(short).join(', ')}`] : ['Aaj khel ghar mein khela.'];
    } else {
      mood = 'none'; head = `Aaj ${kid} ne abhi tak nahi khela.`;
      sub = ['10–15 minute bhi kaafi hain. Saath baith kar ek lesson kholiye.'];
    }
    const hero = h('section', { class: 'pg-hero ' + mood },
      h('span', { class: 'pg-mit' }, (() => { const m = G.ui.mitthu('sm'); if (mood === 'new') m.classList.add('happy'); return m; })()),
      h('div', { class: 'pg-hero-txt' },
        h('h2', null, head),
        mood === 'new' ? h('ul', { class: 'pg-learned' }, sub.map(t => h('li', null, '✓ ', t))) : h('p', null, sub[0])),
      h('div', { class: 'pg-mini' },
        h('div', null, h('b', null, minToday), h('small', null, 'minute aaj')),
        h('div', null, h('b', null, `${playedDays.length}/7`), h('small', null, 'din is hafte'))));

    // 2. What they did today, in order (each thing once).
    const seen = new Set(), rows = [];
    evToday.forEach(e => {
      const key = e.type + ':' + e.id; if (seen.has(key)) { const r = rows.find(x => x.key === key); if (e.passed) r.passed = true; return; }
      seen.add(key); rows.push({ key, type: e.type, id: e.id, passed: e.passed });
    });
    const KHEL = { rang: 'Rang chhaanto', gino: 'Gino aur chhuo', jhat: 'Jhat se batao', akshar: 'Letter pakdo', pehli: 'Pehli awaaz', chehre: 'Chehre pehchaano' };
    const didList = rows.length ? h('ul', { class: 'pg-did' }, rows.map(r => {
      if (r.type === 'lesson' && G.LESSONS[r.id]) {
        const sb = S().findLesson(r.id).subject;
        return h('li', null, h('span', { class: 'pg-dot', style: { background: sb.color } }), h('b', null, short(r.id)), h('small', null, sb.name),
          h('span', { class: 'pg-tag ' + (r.passed ? 'ok' : 'try') }, r.passed ? 'Seekh liya' : 'Practice'));
      }
      if (r.type === 'recall' && G.LESSONS[r.id]) return h('li', null, h('span', { class: 'pg-dot', style: { background: '#B488DE' } }), h('b', null, short(r.id)), h('small', null, 'Yaad hai? (dohraana)'), h('span', { class: 'pg-tag ' + (r.passed ? 'ok' : 'try') }, r.passed ? 'Yaad tha' : 'Dobara aayega'));
      if (r.type === 'review') return h('li', null, h('span', { class: 'pg-dot' }), h('b', null, 'Doharaya (revision)'), h('small', null, ''), h('span', { class: 'pg-tag ok' }, 'Ho gaya'));
      return h('li', null, h('span', { class: 'pg-dot' }), h('b', null, KHEL[r.id] || 'Khel'), h('small', null, 'Khel ghar'), h('span', { class: 'pg-tag' }, 'Khela'));
    })) : h('p', { class: 'muted' }, 'Aaj abhi kuch nahi khela.');

    // 3. How far in each subject: four small tiles, nothing more. Tap one to see its curriculum.
    const subjTiles = h('div', { class: 'pg-subjs' }, window.GTV_CURRICULUM.subjects.map(sb => {
      const all = S().lessonsOf(sb.id), passed = all.filter(l => S().isPassed(l.id)).length;
      const stuck = stuckLessons().some(id => S().findLesson(id).subject.id === sb.id);
      const t = h('button', { class: 'pg-subj', style: { '--c': sb.color } },
        h('span', { class: 'pg-subj-top' }, G.art.el(sb.emoji), h('b', null, sb.name)),
        h('span', { class: 'pg-bar' }, h('i', { style: { width: Math.max(3, passed / all.length * 100) + '%' } })),
        h('small', null, `${passed} lesson poore`), stuck ? h('em', null, 'Thodi madad chahiye') : null);
      t.addEventListener('click', () => { curSubj = sb.id; parentHome('curriculum'); });
      return t;
    }));

    // 4. One thing to do at home (from the latest lesson) and the routine ticks.
    const recent = lessonsToday.slice(-1)[0] || lessonEvents(S().state.events).slice(-1)[0];
    const r = S().state.routine[today] || {};
    const home = recent && G.LESSONS[recent.id] ? h('section', { class: 'pg-home' }, h('b', null, '🏠 Ghar par saath mein kijiye'), h('p', null, G.LESSONS[recent.id].ghar.text)) : null;
    const routine = h('details', { class: 'pg-routine' }, h('summary', null, `Aaj ki routine · ${Object.values(r).filter(Boolean).length}/${G.ROUTINE.length} (Mitthu ke ped ke liye)`),
      h('div', { class: 'rt-chips' }, G.ROUTINE.map(it => {
        const b = h('button', { class: 'rt-chip' + (r[it.id] ? ' on' : '') }, G.art.el(it.e), h('span', null, it.ro));
        b.addEventListener('click', () => { S().toggleRoutine(it.id); b.classList.toggle('on'); });
        return b;
      })));

    // Memory (spaced repetition): what has stuck, and what slipped and is coming back for practice.
    const mem = Object.entries(S().state.memory || {}).filter(([id]) => G.LESSONS[id]);
    const firm = mem.filter(([, m]) => m.box >= 2).length;
    const slipped = mem.filter(([, m]) => m.box === 0 && m.slips > 0).map(([id]) => short(id));
    const memCard = mem.length ? h('section', { class: 'pg-card pg-mem' }, h('h3', null, 'Yaad'),
      h('p', null, h('b', null, `${firm} lesson pakka yaad`), ` · ${mem.length - firm} abhi pakke ho rahe hain`),
      slipped.length ? h('p', { class: 'pg-slip' }, `Thoda bhool gaye, dobara aayenge: ${slipped.slice(0, 4).join(', ')}`) : null,
      h('small', { class: 'muted' }, 'Har seekha hua lesson 1, 3, 7 aur 21 din baad chhote sawaal ki tarah wapas aata hai, taaki yaad pakka ho.')) : null;
    return h('div', { class: 'pg' },
      hero,
      h('section', { class: 'pg-card' }, h('h3', null, 'Aaj kya kiya'), didList),
      h('section', { class: 'pg-card' }, h('h3', null, 'Kahan tak pahunche'), subjTiles),
      memCard,
      home, routine);
  }

  /* Curriculum, for parents: first the whole year as a path of 9 stops (where the child is, what's done, what's ahead),
   * then ONE stop opened at a time with its lessons in plain words. Opens on the stop the child is on now. */
  let curUnit = null;
  function curriculumTab() {
    const subs = window.GTV_CURRICULUM.subjects;
    const sb = subs.find(x => x.id === curSubj) || subs[0];
    const ABOUT = {
      english: 'Har hisse mein 3–4 letter sounds: pehle awaaz, phir letter ki shakal, phir likhna. Padhna (jodna) 6 saal mein.',
      maths: 'Ek baar mein ek number: pehle dekhte hi pehchaanna, phir ungliyon par, phir likha number, phir likhna.',
      myworld: 'Rozana ki cheezein angrezi naam ke saath: rang, parivaar, sharir, khana, jaanwar, mausam.',
      kahani: 'Chhoti kahaniyan jinse bachcha apni bhavnaayein pehchaanna aur sambhaalna seekhta hai.',
    };
    const split = t => { const m = String(t).match(/^(.*?)\s*\((.*)\)\s*$/); return m ? [m[1], m[2]] : [t, '']; };
    const chips = h('div', { class: 'c-chips' }, subs.map(x => {
      const b = h('button', { class: 'c-chip' + (x.id === sb.id ? ' on' : ''), style: { '--c': x.color } }, G.art.el(x.emoji), h('span', null, x.name));
      b.addEventListener('click', () => { curSubj = x.id; curUnit = null; parentHome('curriculum'); });
      return b;
    }));
    const cur = S().currentLesson(sb.id);
    const unitInfo = sb.units.map((u, i) => {
      const done = u.lessons.filter(l => S().isPassed(l.id)).length;
      const built = u.lessons.some(l => S().isBuilt(l.id));
      const here = cur && u.lessons.some(l => l.id === cur.id);
      return { u, i, done, n: u.lessons.length, built, here, state: done === u.lessons.length ? 'done' : here ? 'here' : built ? 'open' : 'soon' };
    });
    const hereIdx = Math.max(0, unitInfo.findIndex(x => x.here));
    const sel = curUnit != null && unitInfo[curUnit] ? curUnit : hereIdx;
    const total = unitInfo.reduce((n, x) => n + x.n, 0), passed = unitInfo.reduce((n, x) => n + x.done, 0);

    // 1. The year as a path.
    const path = h('div', { class: 'c-path' }, unitInfo.map(x => {
      const [name] = split(x.u.title);
      const b = h('button', { class: 'c-stop ' + x.state + (x.i === sel ? ' sel' : '') },
        h('span', { class: 'cs-dot' }, x.state === 'done' ? '✓' : String(x.i + 1)),
        h('span', { class: 'cs-name' }, name),
        x.state === 'here' ? h('span', { class: 'cs-here' }, 'Abhi yahan') : null);
      b.addEventListener('click', () => { curUnit = x.i; parentHome('curriculum'); });
      return b;
    }));

    // 2. One stop, opened.
    const x = unitInfo[sel];
    const [uname, uen] = split(x.u.title);
    const lessonRow = l => {
      const L = G.LESSONS[l.id], built = S().isBuilt(l.id), done = S().isPassed(l.id), now = cur && cur.id === l.id && built;
      const st = done ? ['done', '✓', 'Seekh liya'] : now ? ['now', '▶', 'Abhi yahan'] : built ? ['open', '', ''] : ['soon', '', 'Jald aa raha'];
      const title = L ? (L.title.split(' · ')[1] || L.title) : split(l.title)[0];
      return h('li', { class: 'c-lesson ' + st[0] },
        h('span', { class: 'cl-dot' }, st[1]),
        h('div', null, h('b', null, title), h('small', null, (L && L.cando) || (G.PARENT_LINES && G.PARENT_LINES[l.id]) || l.objective)),
        st[2] ? h('span', { class: 'cl-tag' }, st[2]) : null);
    };
    const prev = h('button', { class: 'c-nav', 'aria-label': 'Pichhla hissa', disabled: sel === 0 }, '‹');
    const next = h('button', { class: 'c-nav', 'aria-label': 'Agla hissa', disabled: sel === unitInfo.length - 1 }, '›');
    prev.addEventListener('click', () => { curUnit = sel - 1; parentHome('curriculum'); });
    next.addEventListener('click', () => { curUnit = sel + 1; parentHome('curriculum'); });
    const STATE = { done: 'Poora ho gaya', here: 'Abhi yahan', open: 'Khula hai', soon: 'Jald aa raha' };
    const detail = h('section', { class: 'c-detail' },
      h('div', { class: 'cd-head' }, prev,
        h('div', { class: 'cd-title' }, h('small', null, `Hissa ${sel + 1}/${unitInfo.length}`), h('h3', null, uname), uen ? h('p', null, uen) : null),
        h('div', { class: 'cd-meta' }, h('span', { class: 'cd-state ' + x.state }, STATE[x.state]), h('small', null, `${x.done}/${x.n} lesson`)),
        next),
      h('ol', { class: 'cd-lessons' }, x.u.lessons.map(lessonRow)));

    return h('div', { class: 'p-curr c2', style: { '--c': sb.color } },
      chips,
      h('div', { class: 'c-head' },
        h('div', null, h('h2', null, `${sb.name}: saal bhar mein kya seekhega`), h('p', null, ABOUT[sb.id] || '')),
        h('div', { class: 'c-sum' }, h('b', null, `${passed}/${total}`), h('small', null, 'lesson poore'))),
      path, detail,
      h('p', { class: 'muted small' }, 'NCF-FS 2022 aur NCERT ke hisaab se, 5 saal ke bachchon ke liye.'));
  }

  function settingsTab() {
    const nm = h('input', { id: 'set-name', class: 'inp', value: S().state.profile.name, maxlength: 20 });
    nm.addEventListener('change', () => { S().state.profile.name = nm.value.trim() || S().state.profile.name; S().save(); });
    const lim = h('select', { id: 'set-limit', class: 'inp' }, [0, 15, 30, 45, 60].map(m => h('option', { value: m, selected: S().state.settings.limitMin === m }, m ? `${m} minute roz` : 'Koi limit nahi')));
    lim.addEventListener('change', () => { S().state.settings.limitMin = +lim.value; S().save(); });
    const check = (id, key, text) => {
      const cb = h('input', { type: 'checkbox', id, checked: !!S().state.settings[key] });
      cb.addEventListener('change', () => { S().state.settings[key] = cb.checked; S().save(); });
      return h('label', { class: 'rt', for: id }, cb, h('span', null, text));
    };
    const resetB = h('button', { class: 'pill danger' }, 'Progress reset karein');
    const confirmBox = h('div', { class: 'confirm', hidden: true },
      h('p', null, 'Saara progress mit jaayega. Pakka?'),
      h('button', { class: 'pill danger', onclick: () => { S().reset(); parentHome(); } }, 'Haan, reset karein'),
      h('button', { class: 'pill', onclick: () => { confirmBox.hidden = true; } }, 'Nahi'));
    resetB.addEventListener('click', () => { confirmBox.hidden = false; });
    return h('div', { class: 'p-grid' },
      h('div', { class: 'p-col' },
        card('Bachcha', h('label', { for: 'set-name' }, 'Naam'), nm,
          h('label', { for: 'set-limit' }, 'Roz ki time limit'), lim,
          h('p', { class: 'muted small' }, 'Hum 30–45 minute roz suggest karte hain. Har 20 minute par Mitthu ek chhota break leta hai.'),
          check('set-cap', 'captions', 'Awaaz ke saath likha hua bhi dikhayein')),
        audioCheckCard()),
      h('div', { class: 'p-col' },
        card('Team testing',
          check('set-demo', 'demoUnlock', 'Saare lessons kholein'),
          check('set-labels', 'labels', 'Lesson ke ID dikhayein'),
          h('button', { class: 'pill', onclick: () => G.screens.lab() }, '🧪 Activity lab: har khel ka ek sawaal'),
          resetB, confirmBox)));
  }

  /* ---------- audio check ---------- */
  function audioCheckCard() {
    const status = h('ul', { class: 'audio-status' });
    const help = h('div', { class: 'audio-help' });
    const render = () => {
      const d = A().diagnostics();
      const row = (ok, label, val) => h('li', { class: ok ? 'ok' : 'bad' }, h('b', null, ok ? '✓ ' : '✗ '), label + ': ', val);
      status.innerHTML = '';
      const rec = d.voice === 'Neeta (recorded)';
      status.append(
        rec ? row(true, 'Mitthu ki awaaz', `Neeta (recorded, ${d.voiceLines} baatein)`) : null,
        rec ? null : row(d.speechSupported && d.voices > 0, 'Bolne wali awaaz', d.speechSupported ? `${d.voices} awaazein mili` : 'is browser mein nahi hai'),
        rec ? null : row(!!d.hindiVoice, 'Hindi awaaz', d.hindiVoice || 'nahi mili'),
        rec ? null : row(!!d.englishVoice, 'English awaaz', d.englishVoice || 'nahi mili'),
        row(d.soundEngine === 'running', 'Sound effects', d.soundEngine === 'running' ? 'chalu' : d.soundEngine),
        d.muted ? row(false, 'App ki awaaz', 'band hai (lesson ke ⏸ menu se chalu karein)') : null,
        d.started || d.errors.length ? h('li', { class: 'muted small' }, `Bola gaya: ${d.started} · errors: ${d.errors.join(', ') || 'koi nahi'}`) : null);
      help.innerHTML = '';
      if (rec) { /* recordings: no browser voice needed */ } else if (d.blocked) help.appendChild(h('p', null, h('b', null, 'Is browser ne awaaz rok di hai. '), 'Link ko phone par Chrome (Android) ya Safari (iPhone) mein kholiye. Claude app ke andar ya WhatsApp/Instagram ke browser mein awaaz nahi chalti.'));
      if (rec) { /* ok */ } else if (!d.speechSupported || !d.voices) help.appendChild(h('p', null, 'Is browser mein bolne wali awaaz nahi mili. Android par Chrome, iPhone par Safari mein kholiye. In-app browsers (WhatsApp, Instagram) mein awaaz aksar nahi chalti.'));
      else if (!d.hindiVoice) help.appendChild(h('div', null,
        h('p', null, 'Hindi awaaz install nahi hai, isliye Hindi wali baatein sunai nahi dengi.'),
        h('ul', null,
          h('li', null, 'Android: Settings → System → Languages → Text-to-speech output → Google → Install voice data → Hindi.'),
          h('li', null, 'iPhone: Settings → Accessibility → Spoken Content → Voices → Hindi → Lekha download karein.'),
          h('li', null, 'Computer: Chrome mein kholiye ("Google हिन्दी" awaaz apne aap aati hai).'))));
      help.appendChild(h('p', { class: 'muted small' }, 'iPhone ka silent switch on ho to sound effects band ho jaate hain. Phone ka media volume bhi check kijiye.'));
    };
    const test = (label, fn) => { const b = h('button', { class: 'pill' }, label); b.addEventListener('click', () => { A().unlock(); fn(); setTimeout(render, 2500); }); return b; };
    render();
    return card('Awaaz check',
      h('p', { class: 'muted' }, 'Agar awaaz nahi aa rahi, yahan test kijiye.'),
      h('div', { class: 'audio-tests' },
        test('▶ Hindi test', () => A().speak([A().H('नमस्ते! मैं मिट्ठू हूँ।')])),
        test('▶ English test', () => A().speak([A().E('Hello! I am Mitthu.')])),
        test('▶ Sound test', () => A().sfx('cheer'))),
      status, help);
  }

  /* ---------- weekly report ---------- */
  function weeklyReport() {
    G.ui.show(root => {
      const week = S().lastNDays(7);
      const ev = S().eventsInDays(week);
      const passedIds = [...new Set(lessonEvents(ev).filter(e => e.passed).map(e => e.id))];
      const tryingIds = [...new Set(lessonEvents(ev).filter(e => !e.passed).map(e => e.id))].filter(id => !S().isPassed(id));
      const playedDays = week.filter(d => (S().state.time[d] || 0) > 0 || S().eventsOnDay(d).length).length;
      const sec = week.reduce((s, d) => s + (S().state.time[d] || 0), 0);
      const last = lessonEvents(ev).slice(-1)[0];
      const back = h('button', { class: 'pill' }, '← Wapas');
      back.addEventListener('click', () => parentHome());
      const fmt = d => new Date(d + 'T12:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      root.appendChild(h('div', { class: 'parent report' }, back,
        h('h1', null, `Weekly report · ${nameOf()}`), h('p', { class: 'muted' }, `${fmt(week[0])} – ${fmt(week[6])}`),
        card('📊 Is hafte', h('div', { class: 'stats' },
          h('div', null, h('b', null, playedDays + '/7'), h('small', null, 'din khela')),
          h('div', null, h('b', null, mins(sec)), h('small', null, 'minute')),
          h('div', null, h('b', null, passedIds.length), h('small', null, 'naye lesson')))),
        card('🌟 Naya seekha', passedIds.length ? h('ul', { class: 'cando' }, passedIds.map(id => h('li', null, '✓ ' + G.LESSONS[id].cando))) : h('p', { class: 'muted' }, 'Is hafte abhi koi naya lesson poora nahi hua.')),
        card('🌱 Practice chal rahi hai', tryingIds.length ? h('ul', null, tryingIds.map(id => h('li', null, `${id} · ${G.LESSONS[id].title}`))) : h('p', { class: 'muted' }, 'Kuch nahi atka hai. Shabaash!')),
        card('👨‍👩‍👧 Is weekend saath mein kijiye', h('p', null, last ? G.LESSONS[last.id].ghar.text : 'Bachche ke saath ghar mein 5 cheezein giniye aur unke rang angrezi mein boliye.'))));
    });
  }

  G.screens = Object.assign(G.screens || {}, { parentGate, parentHome, weeklyReport });
})(window.G);
