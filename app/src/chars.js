/* Illustrated cast (Pari, Golu, Dadi, Moti) with moods, and scene backgrounds. Flat style matching Mitthu. */
window.G = window.G || {};
(function (G) {
  const SKIN = '#E3A77E', SKIN_SH = '#CF8E66', HAIR = '#2B1C18', INK = '#2A2233';

  function face(mood, cx, cy, s = 1) {
    const ex = 11 * s, ey = cy - 2 * s;
    const eye = x => mood === 'happy'
      ? `<path d="M${x - 5 * s} ${ey + 1} Q${x} ${ey - 5 * s} ${x + 5 * s} ${ey + 1}" stroke="${INK}" stroke-width="${3 * s}" fill="none" stroke-linecap="round"/>`
      : `<ellipse cx="${x}" cy="${ey}" rx="${3.6 * s}" ry="${(mood === 'surprised' ? 5 : 4.4) * s}" fill="${INK}"/><circle cx="${x + 1.2 * s}" cy="${ey - 1.5 * s}" r="${1.2 * s}" fill="#fff"/>`;
    let brows = '', mouth = '', extra = '';
    const my = cy + 12 * s;
    if (mood === 'happy') mouth = `<path d="M${cx - 9 * s} ${my - 3 * s} Q${cx} ${my + 9 * s} ${cx + 9 * s} ${my - 3 * s} Z" fill="#8E2B2B"/><path d="M${cx - 5 * s} ${my + 2 * s} Q${cx} ${my + 5 * s} ${cx + 5 * s} ${my + 2 * s}" fill="#FF8A8A"/>`;
    else if (mood === 'sad') {
      mouth = `<path d="M${cx - 7 * s} ${my + 4 * s} Q${cx} ${my - 4 * s} ${cx + 7 * s} ${my + 4 * s}" stroke="${INK}" stroke-width="${3 * s}" fill="none" stroke-linecap="round"/>`;
      brows = `<path d="M${cx - ex - 5 * s} ${ey - 8 * s} L${cx - ex + 4 * s} ${ey - 11 * s}" stroke="${INK}" stroke-width="${2.5 * s}" stroke-linecap="round"/><path d="M${cx + ex + 5 * s} ${ey - 8 * s} L${cx + ex - 4 * s} ${ey - 11 * s}" stroke="${INK}" stroke-width="${2.5 * s}" stroke-linecap="round"/>`;
      extra = `<path d="M${cx + ex + 2 * s} ${ey + 5 * s} q${-3 * s} ${6 * s} 0 ${9 * s} q${3 * s} ${-3 * s} 0 ${-9 * s}Z" fill="#6EC6FF"/>`;
    } else if (mood === 'angry') {
      mouth = `<path d="M${cx - 7 * s} ${my + 2 * s} L${cx + 7 * s} ${my + 2 * s}" stroke="${INK}" stroke-width="${3.2 * s}" stroke-linecap="round"/>`;
      brows = `<path d="M${cx - ex - 6 * s} ${ey - 11 * s} L${cx - ex + 5 * s} ${ey - 6 * s}" stroke="${INK}" stroke-width="${3 * s}" stroke-linecap="round"/><path d="M${cx + ex + 6 * s} ${ey - 11 * s} L${cx + ex - 5 * s} ${ey - 6 * s}" stroke="${INK}" stroke-width="${3 * s}" stroke-linecap="round"/>`;
      extra = `<ellipse cx="${cx - 17 * s}" cy="${cy + 6 * s}" rx="${6 * s}" ry="${4 * s}" fill="#FF6B6B" opacity=".55"/><ellipse cx="${cx + 17 * s}" cy="${cy + 6 * s}" rx="${6 * s}" ry="${4 * s}" fill="#FF6B6B" opacity=".55"/>`;
    } else if (mood === 'surprised') mouth = `<ellipse cx="${cx}" cy="${my + 1 * s}" rx="${4.5 * s}" ry="${6 * s}" fill="#8E2B2B"/>`;
    else mouth = `<path d="M${cx - 6 * s} ${my} Q${cx} ${my + 6 * s} ${cx + 6 * s} ${my}" stroke="${INK}" stroke-width="${3 * s}" fill="none" stroke-linecap="round"/>`;
    const cheeks = mood === 'angry' ? '' : `<ellipse cx="${cx - 17 * s}" cy="${cy + 7 * s}" rx="${5 * s}" ry="${3.2 * s}" fill="#FF8A8A" opacity=".45"/><ellipse cx="${cx + 17 * s}" cy="${cy + 7 * s}" rx="${5 * s}" ry="${3.2 * s}" fill="#FF8A8A" opacity=".45"/>`;
    return cheeks + extra + brows + eye(cx - ex) + eye(cx + ex) + mouth;
  }

  const shadow = `<ellipse cx="60" cy="134" rx="34" ry="5" fill="rgba(0,0,0,.12)"/>`;
  const C = {
    pari: mood => `${shadow}
      <path d="M30 132 Q28 92 60 88 Q92 92 90 132Z" fill="#FF7A59"/><path d="M38 104 H82" stroke="#FFD166" stroke-width="5"/>
      <rect x="50" y="78" width="20" height="14" rx="6" fill="${SKIN_SH}"/>
      <path d="M26 50 Q20 92 30 98 Q34 80 34 60Z M94 50 Q100 92 90 98 Q86 80 86 60Z" fill="${HAIR}"/>
      <circle cx="30" cy="99" r="5" fill="#FF4F8B"/><circle cx="90" cy="99" r="5" fill="#FF4F8B"/>
      <circle cx="60" cy="52" r="32" fill="${SKIN}"/>
      <path d="M28 50 Q30 18 60 18 Q90 18 92 50 Q80 34 60 32 Q44 32 28 50Z" fill="${HAIR}"/>
      <circle cx="60" cy="45" r="2.6" fill="#E63946"/>${face(mood, 60, 56)}`,
    golu: mood => `${shadow}
      <path d="M28 132 Q26 90 60 87 Q94 90 92 132Z" fill="#3D8BFF"/><circle cx="60" cy="108" r="8" fill="#FFD166"/>
      <rect x="50" y="78" width="20" height="14" rx="6" fill="${SKIN_SH}"/>
      <circle cx="60" cy="52" r="33" fill="${SKIN}"/>
      <path d="M27 48 Q28 16 62 17 Q92 18 93 46 Q84 30 70 33 Q66 24 56 30 Q44 26 27 48Z" fill="${HAIR}"/>
      <ellipse cx="27" cy="56" rx="5" ry="7" fill="${SKIN_SH}"/><ellipse cx="93" cy="56" rx="5" ry="7" fill="${SKIN_SH}"/>${face(mood, 60, 56)}`,
    dadi: mood => `${shadow}
      <path d="M24 132 Q24 88 60 86 Q96 88 96 132Z" fill="#B5375B"/><path d="M24 132 Q40 100 96 96" stroke="#FFD166" stroke-width="7" fill="none"/>
      <rect x="50" y="76" width="20" height="14" rx="6" fill="${SKIN_SH}"/>
      <circle cx="60" cy="50" r="31" fill="${SKIN}"/>
      <circle cx="60" cy="18" r="12" fill="#E8E4EE"/>
      <path d="M29 50 Q30 20 60 21 Q90 20 91 50 Q84 30 60 30 Q36 30 29 50Z" fill="#E8E4EE"/>
      <circle cx="60" cy="40" r="2.8" fill="#E63946"/>
      ${face(mood, 60, 54)}
      <circle cx="49" cy="52" r="8" fill="none" stroke="#7A5C3E" stroke-width="2.2"/><circle cx="71" cy="52" r="8" fill="none" stroke="#7A5C3E" stroke-width="2.2"/><path d="M57 52 H63" stroke="#7A5C3E" stroke-width="2.2"/>`,
    moti: mood => `${shadow}
      <ellipse cx="62" cy="104" rx="30" ry="24" fill="#D9A066"/><ellipse cx="62" cy="110" rx="17" ry="14" fill="#F6E1C3"/>
      <path d="M88 96 Q104 84 100 72" stroke="#D9A066" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="56" r="30" fill="#D9A066"/>
      <ellipse cx="32" cy="58" rx="11" ry="20" fill="#8B5A2B" transform="rotate(14 32 58)"/><ellipse cx="88" cy="58" rx="11" ry="20" fill="#8B5A2B" transform="rotate(-14 88 58)"/>
      <ellipse cx="60" cy="70" rx="16" ry="12" fill="#F6E1C3"/><ellipse cx="60" cy="64" rx="6" ry="4.5" fill="${INK}"/>
      ${face(mood, 60, 50, 0.85)}`,
    chintu: mood => `${shadow}
      <path d="M86 112 Q112 110 108 88 Q104 74 94 80" stroke="#8B5A2B" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="106" rx="26" ry="24" fill="#A86B3C"/><ellipse cx="60" cy="110" rx="15" ry="15" fill="#F2D3A6"/>
      <ellipse cx="30" cy="52" rx="11" ry="11" fill="#A86B3C"/><ellipse cx="30" cy="52" rx="6" ry="6" fill="#F2D3A6"/>
      <ellipse cx="90" cy="52" rx="11" ry="11" fill="#A86B3C"/><ellipse cx="90" cy="52" rx="6" ry="6" fill="#F2D3A6"/>
      <circle cx="60" cy="52" r="30" fill="#A86B3C"/>
      <path d="M40 54 Q40 36 60 38 Q80 36 80 54 Q84 74 60 78 Q36 74 40 54Z" fill="#F2D3A6"/>
      <path d="M52 30 Q60 22 66 30" stroke="#8B5A2B" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${face(mood, 60, 56, 0.85)}`,
  };

  const EMOJI_TO_CHAR = { '👧': 'pari', '👦': 'golu', '👵': 'dadi', '🐶': 'moti', '🐒': 'chintu' };

  function char(name, mood = 'neutral') {
    const d = document.createElement('div');
    d.className = `char char-${name} mood-${mood}`;
    d.innerHTML = `<svg viewBox="0 0 120 140" aria-hidden="true">${C[name](mood)}</svg>`;
    return d;
  }

  const BG = {
    kitchen: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="#FFE9C7"/>
      <g fill="#FFDDAA">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 40 + 4}" y="120" width="32" height="26" rx="4"/>`).join('')}</g>
      <rect x="250" y="24" width="110" height="80" rx="10" fill="#BDE7FF" stroke="#E7B97A" stroke-width="8"/><circle cx="330" cy="50" r="14" fill="#FFD166"/>
      <rect x="30" y="40" width="150" height="10" rx="4" fill="#C8894B"/>
      <rect x="44" y="16" width="22" height="26" rx="5" fill="#F28C8C"/><rect x="78" y="10" width="20" height="32" rx="5" fill="#8CD3A3"/><rect x="110" y="18" width="24" height="24" rx="5" fill="#FFD166"/>
      <rect x="0" y="200" width="400" height="60" fill="#E0A96D"/><rect x="0" y="196" width="400" height="8" fill="#C8894B"/></svg>`,
    garden: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BDCFF"/><stop offset="1" stop-color="#DDF4FF"/></linearGradient></defs>
      <rect width="400" height="260" fill="url(#sk)"/><circle cx="340" cy="48" r="26" fill="#FFD166"/>
      <g fill="#fff" opacity=".9"><ellipse cx="80" cy="50" rx="34" ry="14"/><ellipse cx="104" cy="42" rx="22" ry="14"/><ellipse cx="230" cy="70" rx="28" ry="11"/></g>
      <path d="M0 190 Q100 140 200 180 T400 170 V260 H0Z" fill="#8FD694"/><path d="M0 215 Q120 185 240 210 T400 205 V260 H0Z" fill="#6CC174"/>
      <g>${[40, 120, 300, 360].map(x => `<circle cx="${x}" cy="232" r="6" fill="#FF7AA8"/><circle cx="${x}" cy="232" r="2.5" fill="#FFD166"/>`).join('')}</g></svg>`,
    room: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="#EEE3FF"/>
      <rect x="40" y="30" width="100" height="80" rx="10" fill="#BDE7FF" stroke="#C9A7F5" stroke-width="8"/><path d="M90 30 V110 M40 70 H140" stroke="#C9A7F5" stroke-width="5"/>
      <rect x="280" y="40" width="70" height="54" rx="6" fill="#FFD6A5" stroke="#B98BEA" stroke-width="6"/><circle cx="315" cy="62" r="10" fill="#FF8FA3"/>
      <rect x="0" y="200" width="400" height="60" fill="#D9C2F5"/><ellipse cx="200" cy="232" rx="140" ry="18" fill="#FFB4C6"/></svg>`,
    plain: `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="#FFFBF2"/>
      <g fill="#FFE3B3" opacity=".7">${[[30, 40], [370, 60], [60, 220], [340, 220], [200, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join('')}</g></svg>`,
  };
  // Soft, hand-coloured backdrops (src/backdrops.js) replace the old flat ones; 'room' is the home room.
  const SOFT = { kitchen: 'kitchen', garden: 'garden', room: 'home', home: 'home', market: 'market', classroom: 'classroom' };
  function bg(name) {
    const d = document.createElement('div'); d.className = 'scene-bg';
    const file = G.BACKDROPS && G.BACKDROPS[SOFT[name]];
    if (file) {
      d.classList.add('soft-bg');
      const img = document.createElement('img'); img.src = G.IMG_BASE + file; img.alt = ''; img.decoding = 'async'; img.draggable = false;
      d.appendChild(img);
    } else d.innerHTML = BG[name] || BG.plain;
    return d;
  }

  G.chars = { char, bg, EMOJI_TO_CHAR };
})(window.G);
