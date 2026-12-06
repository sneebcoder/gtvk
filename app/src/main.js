/* Entry: session timing (minutes played, 20-min break, daily limit) and start-up. */
window.G = window.G || {};
(function (G) {
  G.session = { mode: 'kid', inLesson: false, continuous: 0, lastActivity: Date.now(), breakDue: false };
  const TICK = 15;

  document.addEventListener('pointerdown', () => { G.session.lastActivity = Date.now(); }, true);

  setInterval(() => {
    const s = G.session;
    if (document.visibilityState !== 'visible' || s.mode !== 'kid' || !G.store.state.onboarded) return;
    if (Date.now() - s.lastActivity > 5 * 60 * 1000) { s.continuous = 0; return; } // idle: not playing
    G.store.addSeconds(TICK);
    s.continuous += TICK;
    if (s.continuous >= 20 * 60) s.breakDue = true;
    const limit = G.store.state.settings.limitMin;
    const over = limit > 0 && G.store.secondsToday() >= limit * 60;
    if (s.inLesson) return; // never interrupt a lesson; checked again after it ends
    if (over) { G.screens.limitScreen(); s.mode = 'limit'; return; }
    if (s.breakDue) { s.breakDue = false; s.continuous = 0; G.screens.breakScreen(); }
  }, TICK * 1000);

  // If speech is being blocked by the browser/viewer, say so once (for the grown-up) instead of staying silent.
  document.addEventListener('gtv-audio-blocked', () => {
    if (document.querySelector('.audio-blocked')) return;
    const b = G.ui.h('div', { class: 'audio-blocked', role: 'status' },
      G.ui.h('b', null, '🔇 Yahan awaaz nahi chal rahi.'),
      G.ui.h('span', null, ' Browser poora band karke dobara kholiye. Tab tak Mitthu ki baat likhi aayegi.'),
      G.ui.h('button', { class: 'pill', onclick: () => b.remove() }, 'Theek hai'));
    (document.getElementById('screen') || document.body).appendChild(b);
  });

  // Status-bar clock in the phone frame.
  const clock = () => { const el = document.getElementById('sb-time'); if (el) { const d = new Date(); el.textContent = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; } };
  clock(); setInterval(clock, 30000);

  // The app is landscape (how children hold a phone to play). Held upright, a phone shows a friendly "turn me" card.
  const turn = G.ui.h('div', { class: 'rotate-hint', 'aria-live': 'polite' }, G.ui.mitthu('lg'), G.ui.h('div', { class: 'rh-phone' }, '📱'), G.ui.h('p', null, 'फ़ोन को घुमाओ!'));
  document.body.appendChild(turn);

  // The activity lab opens straight away in its own build (GTV_LAB), or with ?lab / #lab.
  const start = () => (window.GTV_LAB || /(^|[?#&])lab\b/.test(location.search + location.hash) ? G.screens.lab() : G.screens.splash());
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', start);
  else start();
})(window.G);
