/* State: profile, lesson progress, events, time played, routine ticks, settings.
 * Saved in localStorage for the prototype (works without it, just doesn't persist). */
window.G = window.G || {};
(function (G) {
  const KEY = 'gtvk-proto-v1';
  const fresh = () => ({
    profile: { name: '', age: 5, avatar: '🐯' },
    progress: {},          // lessonId -> {status:'passed'|'tried', tries, fails, lastAt}
    stickers: {},          // lessonId -> sticker emoji (earned on first pass)
    reviews: {},           // reviewId -> {done, lastAt}
    memory: {},            // lessonId -> {box 0-4, due (ms), lastAt, slips}: spaced repetition (Leitner boxes)
    recallDay: '',         // the day the last "Yaad hai?" round was played (one a day)
    events: [],            // {t, type:'lesson'|'review'|'khel', id, passed, right, total}
    time: {},              // 'YYYY-MM-DD' -> seconds played
    routine: {},           // 'YYYY-MM-DD' -> {itemId:true}
    settings: { limitMin: 0, captions: true, demoUnlock: false, labels: false },
    onboarded: false,
  });

  let state;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null') || {};
    const f = fresh();
    state = Object.assign(f, saved, { settings: Object.assign(f.settings, saved.settings || {}), profile: Object.assign(f.profile, saved.profile || {}) });
  }
  catch (e) { state = fresh(); }
  state.memory = state.memory || {};

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } }

  function dayKey(d = new Date()) {
    const z = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  }
  function lastNDays(n) {
    const out = [];
    for (let i = n - 1; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); out.push(dayKey(d)); }
    return out;
  }

  /* ---------- Curriculum helpers ---------- */
  function subject(id) { return window.GTV_CURRICULUM.subjects.find(s => s.id === id); }
  function lessonsOf(sid) { return subject(sid).units.flatMap(u => u.lessons.map(l => Object.assign({ unit: u }, l))); }
  function findLesson(lid) {
    for (const s of window.GTV_CURRICULUM.subjects) for (const u of s.units) {
      const l = u.lessons.find(x => x.id === lid); if (l) return Object.assign({ unit: u, subject: s }, l);
    }
    return null;
  }
  const isBuilt = lid => !!(G.LESSONS && G.LESSONS[lid]);
  const isPassed = lid => (state.progress[lid] || {}).status === 'passed';

  function isUnlocked(lid) {
    const l = findLesson(lid); if (!l) return false;
    if (state.settings.demoUnlock || !l.subject.gated) return true;
    const list = lessonsOf(l.subject.id); const i = list.findIndex(x => x.id === lid);
    return i === 0 || isPassed(list[i - 1].id);
  }
  function currentLesson(sid) {
    const list = lessonsOf(sid);
    return list.find(l => !isPassed(l.id)) || list[list.length - 1];
  }
  /* ---------- Mitthu's round (framework 3.1): the one "what next" the home Play button follows ----------
   * A round of 7 stops across strands. Zones 1-2 lead with Pehchaano and Awaaz; from zone 3 numeracy leads.
   * A stop whose strand has nothing open (not built yet, or gated) is skipped, so the child always gets something. */
  const ROUND_EARLY = ['myworld', 'english', 'maths', 'myworld', 'english', 'kahani', 'review'];
  const ROUND_LATER = ['maths', 'english', 'myworld', 'review', 'maths', 'english', 'kahani'];
  function openLesson(sid) {
    const l = lessonsOf(sid).find(x => !isPassed(x.id));
    return l && isBuilt(l.id) && isUnlocked(l.id) ? l : null;
  }
  function dueReview() {
    for (const s of window.GTV_CURRICULUM.subjects) {
      if (!s.gated) continue;
      for (const u of s.units) {
        if (u.lessons.length < 3) continue;
        const ids = u.lessons.slice(0, 3).map(l => l.id), rid = `R-${u.id}-1`;
        if (ids.every(id => isBuilt(id) && isPassed(id)) && !(state.reviews[rid] || {}).done) return { rid, ids, sid: s.id };
      }
    }
    return null;
  }
  function nextStop() {
    const m = openLesson('maths') || currentLesson('maths');
    const round = m && m.unit.zone >= 3 ? ROUND_LATER : ROUND_EARLY;
    const start = state.roundIdx || 0;
    for (let k = 0; k < round.length; k++) {
      const kind = round[(start + k) % round.length];
      if (kind === 'review') { // the round's review slot: today's "Yaad hai?" first, then a unit review
        const ids = recallToday(); if (ids.length) return { type: 'recall', ids, k };
        const r = dueReview(); if (r) return Object.assign({ type: 'review', k }, r); continue;
      }
      const l = openLesson(kind); if (l) return { type: 'lesson', lid: l.id, sid: kind, k };
    }
    return null;
  }
  function advanceRound(k) { state.roundIdx = ((state.roundIdx || 0) + (k || 0) + 1) % 7; save(); }

  /* ---------- Spaced repetition ----------
   * Every lesson a child passes goes into a memory box. Box 0 comes back after 1 day, then 3, 7, 21 and 60 days.
   * Remembered on the first try → next box (longer gap). Forgotten → back to box 0 (tomorrow), and counted as a slip.
   * Due lessons feed the daily "Yaad hai?" round (3–4 quick questions) and each lesson's opening warm-up. */
  const DAY = 864e5, GAPS = [1, 3, 7, 21, 60];
  function remember(lid) { if (!state.memory[lid]) state.memory[lid] = { box: 0, due: Date.now() + DAY, lastAt: Date.now(), slips: 0 }; }
  // Finished = done (whatever the score): lessons finished earlier with a low score were saved as "tried"; they count now.
  Object.values(state.progress).forEach(p => { if (p.status === 'tried' && p.tries > 0) p.status = 'passed'; });
  // Lessons passed before this existed join the schedule now, due today.
  Object.entries(state.progress).forEach(([id, p]) => { if (p.status === 'passed' && !state.memory[id]) state.memory[id] = { box: 0, due: Date.now(), lastAt: p.lastAt || Date.now(), slips: 0 }; });
  function dueRecall(now = Date.now()) {
    return Object.entries(state.memory)
      .filter(([id, m]) => m.due <= now && isBuilt(id))
      .sort((a, b) => a[1].box - b[1].box || a[1].due - b[1].due)   // weakest and most overdue first
      .map(([id]) => id);
  }
  function recordRecall(lid, ok) {
    const m = state.memory[lid] || (state.memory[lid] = { box: 0, due: 0, lastAt: 0, slips: 0 });
    if (ok) m.box = Math.min(m.box + 1, GAPS.length - 1); else { m.box = 0; m.slips = (m.slips || 0) + 1; }
    m.due = Date.now() + GAPS[ok ? m.box : 0] * DAY; m.lastAt = Date.now();
    state.events.push({ t: Date.now(), type: 'recall', id: lid, passed: ok, right: ok ? 1 : 0, total: 1 });
    save();
  }
  function recallToday() {
    const due = dueRecall();
    if (!due.length || state.recallDay === dayKey()) return [];
    // mix subjects: take the weakest due lesson of each subject in turn (maths, English, my world, stories…)
    const by = {}; due.forEach(id => (by[id[0]] = by[id[0]] || []).push(id));
    const out = [], lists = Object.values(by);
    for (let i = 0; out.length < 4 && lists.some(l => l[i]); i++) lists.forEach(l => { if (l[i] && out.length < 4) out.push(l[i]); });
    return out;
  }
  function markRecallDone() { state.recallDay = dayKey(); save(); }

  function needsEasier(lid) { const p = state.progress[lid]; return !!(p && p.status !== 'passed' && p.fails >= 1); }

  function recordLesson(lid, right, total, passed) {
    const p = state.progress[lid] || { status: 'tried', tries: 0, fails: 0 };
    p.tries++; p.lastAt = Date.now();
    if (passed) { p.status = 'passed'; remember(lid); } else p.fails++;
    state.progress[lid] = p;
    state.events.push({ t: Date.now(), type: 'lesson', id: lid, passed, right, total });
    save();
  }
  function recordReview(rid, right, total) {
    state.reviews[rid] = { done: true, lastAt: Date.now() };
    state.events.push({ t: Date.now(), type: 'review', id: rid, passed: true, right, total });
    save();
  }
  function recordKhel(gameId, rounds) {
    state.events.push({ t: Date.now(), type: 'khel', id: gameId, passed: true, right: rounds, total: rounds });
    save();
  }

  function addSeconds(s) { const k = dayKey(); state.time[k] = (state.time[k] || 0) + s; save(); }
  function secondsToday() { return state.time[dayKey()] || 0; }

  function eventsOnDay(k) { return state.events.filter(e => dayKey(new Date(e.t)) === k); }
  function eventsInDays(keys) { const set = new Set(keys); return state.events.filter(e => set.has(dayKey(new Date(e.t)))); }

  function toggleRoutine(itemId, k = dayKey()) {
    state.routine[k] = state.routine[k] || {};
    state.routine[k][itemId] = !state.routine[k][itemId];
    save();
  }

  function reset() { const keep = { profile: state.profile, onboarded: state.onboarded }; state = Object.assign(fresh(), keep); G.store.state = state; save(); }

  G.store = {
    get state() { return state; }, set state(v) { state = v; },
    save, dayKey, lastNDays, subject, lessonsOf, findLesson, isBuilt, isPassed, isUnlocked,
    currentLesson, nextStop, advanceRound, needsEasier, recordLesson, dueRecall, recordRecall, recallToday, markRecallDone, recordReview, recordKhel, addSeconds, secondsToday,
    eventsOnDay, eventsInDays, toggleRoutine, reset,
  };
})(window.G);
