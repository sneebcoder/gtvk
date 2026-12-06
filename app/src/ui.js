/* UI helpers: element builder, Mitthu, captions, screens, confetti. */
window.G = window.G || {};
(function (G) {
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style' && typeof v === 'object') {
        for (const [sk, sv] of Object.entries(v)) {
          if (sk.startsWith('--')) el.style.setProperty(sk, sv); else el.style[sk] = sv;
        }
      }
      else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'html') el.innerHTML = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(Infinity)) {
      if (c == null || c === false) continue;
      el.appendChild(c instanceof Node ? c : document.createTextNode(G.roman ? G.roman(String(c)) : String(c))); // on-screen text is Roman Hinglish
    }
    return el;
  }

  /* Mitthu v2 (Dec 2026): a flat, round ring-necked parakeet in the Sago Mini style — one pill body, tucked wing nubs,
   * fanned tail, dot eyes. Faces: neutral (dots + small beak); happy (arc eyes + open mouth, no beak); talking
   * (beak and open mouth alternate). Drawn front-on, feet at (0,0), then fitted into a 120x120 box. */
  const MITTHU_INNER = `
<g transform="translate(54 113) scale(.83)">
  <ellipse cx="0" cy="0" rx="34" ry="6" fill="rgba(60,40,20,.12)"/>
  <g class="m-tail"><ellipse cx="44" cy="-30" rx="22" ry="8" fill="#2E8F4E" transform="rotate(-28 20 -30)"/><ellipse cx="46" cy="-30" rx="24" ry="8" fill="#3FA35A" transform="rotate(8 20 -30)"/><ellipse cx="42" cy="-30" rx="20" ry="8" fill="#2E8F4E" transform="rotate(44 20 -30)"/></g>
  <path d="M-11 -18V-3M11 -18V-3M-11 -3h-7M11 -3h7" stroke="#F08A5D" stroke-width="4.5" stroke-linecap="round" fill="none"/>
  <circle cx="-4" cy="-114" r="7" fill="#3FA35A"/><circle cx="7" cy="-118" r="6" fill="#3FA35A"/>
  <rect x="-36" y="-114" width="72" height="100" rx="36" fill="#5CC46A"/>
  <path d="M-36 -56H36V-50A36 36 0 0 1 -36 -50Z" fill="#C9E86B"/>
  <rect x="-36" y="-61" width="72" height="5" fill="#F46A8E"/>
  <ellipse class="m-wing-l" cx="-33" cy="-46" rx="7" ry="13" fill="#3FA35A" transform="rotate(12 -33 -46)"/>
  <ellipse class="m-wing" cx="33" cy="-46" rx="7" ry="13" fill="#3FA35A" transform="rotate(-12 33 -46)"/>
  <ellipse cx="-21" cy="-72" rx="5.5" ry="3.5" fill="#FF9BB0"/><ellipse cx="21" cy="-72" rx="5.5" ry="3.5" fill="#FF9BB0"/>
  <g class="m-eyes"><circle cx="-12" cy="-86" r="6" fill="#4A2A1E"/><circle cx="12" cy="-86" r="6" fill="#4A2A1E"/><circle cx="-14" cy="-88.5" r="1.9" fill="#fff"/><circle cx="10" cy="-88.5" r="1.9" fill="#fff"/></g>
  <path class="m-eyes-happy m-alt" d="M-17 -84q5-8 10 0M7 -84q5-8 10 0" stroke="#4A2A1E" stroke-width="3.8" stroke-linecap="round" fill="none"/>
  <path class="m-beak" d="M-6 -78q6-4.5 12 0q-2 8-6 10q-4-2-6-10z" fill="#EF5B3B"/>
  <g class="m-mouth m-alt"><path d="M-9 -77h18q-2 13-9 13t-9-13z" fill="#4A2A1E"/><ellipse cx="0" cy="-67.5" rx="4.5" ry="3" fill="#F7A1B5"/></g>
  <g class="m-talk m-alt"><path d="M-7 -77h14q-2 9-7 9t-7-9z" fill="#4A2A1E"/></g>
</g>`;
  const MITTHU_SVG = `<svg viewBox="0 0 120 120" class="mitthu-svg" aria-hidden="true">${MITTHU_INNER}</svg>`;

  function mitthu(size = 'md') { const d = h('div', { class: `mitthu mitthu-${size}` }); d.innerHTML = MITTHU_SVG; return d; }

  /* Chunky icons drawn in SVG (text glyphs like ▶ render differently on every phone). */
  const ICONS = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.6v14.8a1.2 1.2 0 0 0 1.8 1l11.6-7.4a1.2 1.2 0 0 0 0-2L8.8 3.6A1.2 1.2 0 0 0 7 4.6z" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4.5 7.5 12l7.5 7.5" stroke="currentColor" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="4.5" width="4.6" height="15" rx="2" fill="currentColor"/><rect x="13.9" y="4.5" width="4.6" height="15" rx="2" fill="currentColor"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.2 11.4 12 3.8l8.8 7.6" stroke="currentColor" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.8 10.6v8.6c0 .9.7 1.6 1.6 1.6h3.1v-5.2h3v5.2h3.1c.9 0 1.6-.7 1.6-1.6v-8.6L12 5.6z" fill="currentColor"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7" stroke="currentColor" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  function icon(name) { const s = h('span', { class: 'ico' }); s.innerHTML = ICONS[name]; return s.firstChild; }

  /* Scenery: sky decoration behind a screen (sun, clouds, optional hills). Never tappable. */
  const CLOUD = cls => `<svg class="cloud ${cls}" viewBox="0 0 120 52" aria-hidden="true"><path d="M22 50a17 17 0 0 1 2-34 23 23 0 0 1 43-7 19 19 0 0 1 31 14 14 14 0 0 1 2 27z" fill="#fff"/></svg>`;
  const SUN = '<svg class="sun" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#FFE58A" opacity=".45"/><circle cx="50" cy="50" r="31" fill="#FFC93C"/><circle cx="41" cy="41" r="9" fill="#FFE07A" opacity=".8"/></svg>';
  const HILLS = '<svg class="hills" viewBox="0 0 400 190" preserveAspectRatio="none" aria-hidden="true"><path d="M0 92 Q90 34 190 82 T400 58 V190 H0Z" fill="#BDEBA9"/><path d="M0 132 Q120 84 240 122 T400 108 V190 H0Z" fill="#8EDC7C"/><path d="M0 162 Q140 132 280 156 T400 148 V190 H0Z" fill="#6CCB64"/></svg>';
  function scenery(opts = {}) {
    const d = h('div', { class: 'scenery' + (opts.short ? ' short' : ''), 'aria-hidden': 'true' });
    d.innerHTML = (opts.sun === false ? '' : SUN) + CLOUD('c1') + CLOUD('c2') + CLOUD('c3') + (opts.hills === false ? '' : HILLS);
    return d;
  }

  let captionEl = null, captionHideT = null;
  function caption(text) {
    if (!captionEl || !G.store.state.settings.captions) return;
    captionEl.textContent = G.roman ? G.roman(text) : text;
    captionEl.classList.add('show');
    clearTimeout(captionHideT);
    captionHideT = setTimeout(() => captionEl && captionEl.classList.remove('show'), 9000); // fallback if no voice
  }
  function setCaptionEl(el) { captionEl = el; }

  /* Mitthu's mouth moves while the voice speaks; his speech bubble stays while he talks and fades shortly after. */
  function mitthuTalk(on) {
    document.querySelectorAll('.mitthu').forEach(m => m.classList.toggle('talking', on));
    if (!captionEl) return;
    clearTimeout(captionHideT);
    if (!on) captionHideT = setTimeout(() => captionEl && captionEl.classList.remove('show'), 2200);
  }
  function mitthuMood(mood) {
    document.querySelectorAll('.mitthu').forEach(m => {
      m.classList.remove('happy', 'think');
      if (mood) { m.classList.add(mood); setTimeout(() => m.classList.remove(mood), 900); }
    });
  }

  let current = null;
  function show(render) {
    const root = document.getElementById('app');
    G.audio.stop();
    document.querySelectorAll('.sheet-bg, .book-open').forEach(x => x.remove()); // a sheet never outlives its screen
    if (captionEl) { captionEl.classList.remove('show'); captionEl.textContent = ''; } clearTimeout(captionHideT); // nor does Mitthu's bubble
    if (current && current.cleanup) current.cleanup();
    root.innerHTML = '';
    current = render(root) || {};
    root.scrollTop = 0; window.scrollTo(0, 0);
    const first = root.firstElementChild; if (first) first.classList.add('screen-in');
  }

  /* Close a sheet with a quick exit (faster than its entrance), then remove it. */
  function closeSheet(bg, then) {
    if (!bg || bg.classList.contains('closing')) return;
    bg.classList.add('closing');
    setTimeout(() => { bg.remove(); if (then) then(); }, 170);
  }
  /* Run fn at most once per tap burst: a double tap on Play must not start the lesson twice. */
  function once(fn, ms = 700) { let busy = false; return (...a) => { if (busy) return; busy = true; setTimeout(() => busy = false, ms); return fn(...a); }; }

  function confetti(target = document.body) {
    const wrap = h('div', { class: 'confetti' });
    const colors = ['#F2994A', '#2F80ED', '#27AE60', '#9B51E0', '#F2C94C', '#EB5757'];
    for (let i = 0; i < 40; i++) {
      wrap.appendChild(h('i', { style: {
        left: Math.random() * 100 + '%', background: colors[i % colors.length],
        animationDelay: Math.random() * 0.4 + 's', transform: `rotate(${Math.random() * 360}deg)` } }));
    }
    target.appendChild(wrap);
    setTimeout(() => wrap.remove(), 2200);
  }

  // Little burst of stars from an element (right answers, rewards).
  // Overlays live inside the phone screen; positions are relative to it.
  const screenEl = () => document.getElementById('screen') || document.body;
  function rel(el) {
    const r = el.getBoundingClientRect(), s = screenEl().getBoundingClientRect();
    return { left: r.left - s.left, top: r.top - s.top, width: r.width, height: r.height };
  }
  function burst(el, emoji = '✨', n = 5) {
    if (!el) return;
    const r = rel(el);
    for (let i = 0; i < n; i++) {
      const s = h('span', { class: 'burst', style: { left: r.left + r.width / 2 + 'px', top: r.top + r.height / 2 + 'px' } }, emoji);
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.4, dist = 44 + Math.random() * 24;
      s.style.setProperty('--dx', Math.cos(ang) * dist + 'px'); s.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
      screenEl().appendChild(s); setTimeout(() => s.remove(), 700);
    }
  }
  // A pointing hand that shows the child what to do (tap an element, or drag from one to another).
  function handHint(fromEl, toEl) {
    if (!fromEl || !document.body.contains(fromEl)) return;
    document.querySelectorAll('.hand-hint').forEach(x => x.remove());
    const a = rel(fromEl); const b = toEl ? rel(toEl) : null;
    const hand = h('div', { class: 'hand-hint' + (b ? ' drag' : ''), style: { left: a.left + a.width / 2 + 'px', top: a.top + a.height / 2 + 'px' } }, '👆');
    if (b) { hand.style.setProperty('--tx', (b.left + b.width / 2 - a.left - a.width / 2) + 'px'); hand.style.setProperty('--ty', (b.top + b.height / 2 - a.top - a.height / 2) + 'px'); }
    screenEl().appendChild(hand); setTimeout(() => hand.remove(), 2600);
  }
  // A right answer sends a star flying to Mitthu on the progress bar (Khan Academy Kids does this with a truck).
  function flyStar(fromEl) {
    const rider = document.querySelector('.progress-rider');
    if (!fromEl || !rider || !rider.offsetParent || !document.body.contains(fromEl)) return;
    const a = rel(fromEl), b = rel(rider);
    const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2;
    const s = h('span', { class: 'fly-star', 'aria-hidden': 'true', style: { left: x0 + 'px', top: y0 + 'px' } }, '⭐');
    screenEl().appendChild(s);
    requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transform = `translate(${b.left + b.width / 2 - x0}px, ${b.top + b.height / 2 - y0}px) scale(.45)`; }));
    setTimeout(() => { s.remove(); rider.classList.remove('hop'); void rider.offsetWidth; rider.classList.add('hop'); }, 760);
  }
  function buzz(ms = 12) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { /* not supported */ } }

  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function pulse(el, cls = 'pulse') { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // Press feedback on anything tappable, app-wide.
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest && e.target.closest('button');
    if (b && !b.disabled) { b.classList.add('pressed'); buzz(8); const up = () => { b.classList.remove('pressed'); window.removeEventListener('pointerup', up); }; window.addEventListener('pointerup', up); }
  }, true);

  G.ui = { h, mitthu, icon, scenery, flyStar, caption, setCaptionEl, mitthuTalk, mitthuMood, show, confetti, shake, pulse, wait, shuffle, pick, burst, handHint, buzz, closeSheet, once, MITTHU_INNER };
})(window.G);
