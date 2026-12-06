/* Flat art (Sago Mini style): simple rounded shapes, flat fills, no outlines or shading, dot eyes.
 * Each picture replaces its emoji everywhere the app draws one (G.art.el / G.art.has). viewBox 0 0 100 100.
 * Emojis without a drawing here still show as emojis. */
window.G = window.G || {};
(function (G) {
  const INK = '#3A3A4A';
  const eyes = (x1, x2, y, r = 3.6) => `<circle cx="${x1}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${INK}"/>`;
  const smile = (x, y, w = 8) => `<path d="M${x - w} ${y} Q${x} ${y + w * .9} ${x + w} ${y}" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  const cheeks = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="5" ry="3.2" fill="#F5A3A3" opacity=".7"/><ellipse cx="${x2}" cy="${y}" rx="5" ry="3.2" fill="#F5A3A3" opacity=".7"/>`;
  const leaf = (x, y, r = 0, c = '#6CC283') => `<path d="M${x} ${y} q10 -12 22 -6 q-8 12 -22 6z" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`;

  const A = {
    /* ---------- fruit & food ---------- */
    '🍎': `<path d="M50 30c-12-8-34-6-34 20 0 22 14 38 26 38 4 0 6-2 8-2s4 2 8 2c12 0 26-16 26-38 0-26-22-28-34-20z" fill="#EF6A5B"/><rect x="47" y="14" width="6" height="18" rx="3" fill="#8C6240"/>${leaf(52, 22, -20)}`,
    '🍌': `<path d="M18 30c6 30 30 50 62 44 6-1 6-7 0-8-24 0-42-16-50-40-2-5-13-2-12 4z" fill="#F9D458"/><path d="M20 26l-6-6 6-3 4 6z" fill="#8C6240"/>`,
    '🍅': `<circle cx="50" cy="56" r="32" fill="#EF6A5B"/><path d="M50 26l6 10 12-2-8 8 2 10-12-6-12 6 2-10-8-8 12 2z" fill="#4FA868"/>`,
    '🥭': `<path d="M30 40c4-18 40-22 50 0 10 22-4 46-26 46S24 62 30 40z" fill="#F7B547"/><path d="M60 30c10 4 18 16 18 28" stroke="#EF8A4B" stroke-width="10" fill="none" stroke-linecap="round" opacity=".5"/>${leaf(48, 26, -30, '#4FA868')}<rect x="46" y="20" width="5" height="10" rx="2.5" fill="#8C6240"/>`,
    '🍇': `<rect x="47" y="12" width="5" height="12" rx="2.5" fill="#8C6240"/>${leaf(52, 20, -10)}<g fill="#B488DE">${[[38, 34], [50, 34], [62, 34], [44, 46], [56, 46], [38, 58], [50, 58], [62, 58], [44, 70], [56, 70], [50, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join('')}</g>`,
    '🍋': `<ellipse cx="50" cy="54" rx="32" ry="24" fill="#F9D458"/><circle cx="18" cy="54" r="5" fill="#F9D458"/><circle cx="82" cy="54" r="5" fill="#F9D458"/>`,
    '🍓': `<path d="M50 88C30 74 18 56 22 42c4-14 52-14 56 0 4 14-8 32-28 46z" fill="#EF6A5B"/><path d="M30 32l10 6 10-8 10 8 10-6-4 10H34z" fill="#4FA868"/><g fill="#FFE07A">${[[38, 50], [52, 48], [64, 52], [44, 62], [58, 64], [50, 76]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="3"/>`).join('')}</g>`,
    '🍊': `<circle cx="50" cy="56" r="32" fill="#F59A58"/>${leaf(50, 26, -25, '#4FA868')}<circle cx="50" cy="26" r="3" fill="#8C6240"/>`,
    '🌶️': `<path d="M30 30c10 0 10 10 14 24s12 26 30 28c4 0 6 6 0 8C42 92 22 64 24 40c0-6 2-10 6-10z" fill="#EF6A5B"/><path d="M28 32c-4-6-2-14 6-16" stroke="#4FA868" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    '🥒': `<rect x="20" y="36" width="64" height="28" rx="14" fill="#6CC283" transform="rotate(-25 52 50)"/><g fill="#9FD88A" transform="rotate(-25 52 50)"><circle cx="36" cy="46" r="2.5"/><circle cx="50" cy="54" r="2.5"/><circle cx="64" cy="46" r="2.5"/></g>`,
    '🥔': `<ellipse cx="50" cy="54" rx="34" ry="26" fill="#D9A86C"/><g fill="#B98A5E"><circle cx="38" cy="48" r="3"/><circle cx="60" cy="60" r="3"/><circle cx="64" cy="44" r="2.5"/></g>`,
    '🥦': `<rect x="42" y="56" width="16" height="30" rx="6" fill="#9FD88A"/><g fill="#4FA868"><circle cx="34" cy="46" r="16"/><circle cx="66" cy="46" r="16"/><circle cx="50" cy="34" r="18"/><circle cx="50" cy="54" r="14"/></g>`,
    '🌽': `<path d="M50 14c14 0 18 20 18 40s-6 34-18 34-18-14-18-34 4-40 18-40z" fill="#F9D458"/><g fill="#F7B547">${[30, 42, 54, 66].map(y => `<rect x="38" y="${y}" width="24" height="4" rx="2"/>`).join('')}</g><path d="M30 50c-6 20 4 38 20 38-14-8-14-24-20-38zM70 50c6 20-4 38-20 38 14-8 14-24 20-38z" fill="#6CC283"/>`,
    '🫑': `<path d="M24 42c0-14 18-16 26-10 8-6 26-4 26 10 0 24-10 44-26 44S24 66 24 42z" fill="#6CC283"/><rect x="46" y="18" width="8" height="16" rx="4" fill="#4FA868"/>`,
    '🫒': `<ellipse cx="44" cy="58" rx="18" ry="24" fill="#8FAE4E" transform="rotate(-20 44 58)"/><path d="M50 34c6-10 18-14 28-10-6 8-16 12-28 10z" fill="#4FA868"/>`,
    '🥛': `<path d="M30 22h40l-6 66H36z" fill="#D6E9F5"/><path d="M33 42h34l-4 46H37z" fill="#F4F1EC"/><rect x="28" y="16" width="44" height="8" rx="4" fill="#A9DCF4"/>`,
    '🫓': `<ellipse cx="50" cy="54" rx="38" ry="30" fill="#F2C98C"/><g fill="#D9A86C"><circle cx="36" cy="44" r="4"/><circle cx="58" cy="40" r="3"/><circle cx="62" cy="62" r="4"/><circle cx="42" cy="64" r="3"/></g>`,
    '🍪': `<circle cx="50" cy="52" r="34" fill="#D9A86C"/><g fill="#8C6240"><circle cx="38" cy="40" r="5"/><circle cx="62" cy="44" r="4"/><circle cx="46" cy="62" r="5"/><circle cx="64" cy="64" r="3.5"/></g>`,
    '🟠': `<circle cx="50" cy="52" r="32" fill="#F7B547"/><g fill="#F59A58"><circle cx="40" cy="42" r="3"/><circle cx="58" cy="46" r="3"/><circle cx="48" cy="62" r="3"/><circle cx="62" cy="60" r="2.5"/><circle cx="36" cy="58" r="2.5"/></g>`,
    '🥚': `<ellipse cx="50" cy="56" rx="26" ry="32" fill="#F3EBDD"/>`,
    '🍦': `<path d="M34 50h32L50 92z" fill="#F2C98C"/><circle cx="50" cy="40" r="20" fill="#F5A3C7"/><circle cx="50" cy="20" r="6" fill="#EF6A5B"/>`,
    '🍉': `<path d="M12 40a38 38 0 0 0 76 0z" fill="#6CC283"/><path d="M18 40a32 32 0 0 0 64 0z" fill="#EF6A5B"/><g fill="${INK}"><ellipse cx="38" cy="52" rx="2" ry="3"/><ellipse cx="50" cy="58" rx="2" ry="3"/><ellipse cx="62" cy="52" rx="2" ry="3"/></g>`,
    '🍬': `<rect x="32" y="38" width="36" height="24" rx="12" fill="#F5A3C7"/><path d="M32 50l-16-12v24zM68 50l16-12v24z" fill="#B488DE"/>`,
    '🎂': `<rect x="20" y="50" width="60" height="34" rx="8" fill="#F5A3C7"/><rect x="20" y="50" width="60" height="10" rx="5" fill="#fff"/><rect x="46" y="30" width="8" height="20" rx="3" fill="#5AA7E8"/><path d="M50 18c4 4 4 9 0 12-4-3-4-8 0-12z" fill="#F7B547"/>`,
    '☕': `<rect x="22" y="34" width="44" height="46" rx="12" fill="#5AA7E8"/><path d="M66 44h6a10 10 0 0 1 0 20h-6" stroke="#5AA7E8" stroke-width="7" fill="none"/><rect x="28" y="40" width="32" height="6" rx="3" fill="#8C6240"/>`,
    '🍵': `<path d="M22 40h56l-6 36a8 8 0 0 1-8 6H36a8 8 0 0 1-8-6z" fill="#6CC283"/><ellipse cx="50" cy="40" rx="28" ry="6" fill="#9FD88A"/>`,
    '🍲': `<path d="M16 46h68c0 22-14 36-34 36S16 68 16 46z" fill="#EF6A5B"/><ellipse cx="50" cy="46" rx="34" ry="8" fill="#F7B547"/><path d="M40 30c0-6 6-6 6-12M54 32c0-6 6-6 6-12" stroke="#C9C3BA" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    '🥣': `<path d="M16 46h68c0 22-14 36-34 36S16 68 16 46z" fill="#5AA7E8"/><ellipse cx="50" cy="46" rx="34" ry="8" fill="#fff"/>`,

    /* ---------- animals (dot eyes, simple shapes) ---------- */
    '🐙': `<path d="M24 50a26 26 0 0 1 52 0v14H24z" fill="#B488DE"/>${[26, 38, 50, 62, 74].map(x => `<path d="M${x} 60q-4 18 4 24" stroke="#B488DE" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}${eyes(42, 58, 46)}${smile(50, 54, 5)}`,
    '🐐': `<path d="M38 18q-10 0-12 12M62 18q10 0 12 12" stroke="#C9C3BA" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="50" rx="22" ry="26" fill="#fff"/><ellipse cx="26" cy="42" rx="10" ry="5" fill="#EFE6D8"/><ellipse cx="74" cy="42" rx="10" ry="5" fill="#EFE6D8"/><ellipse cx="50" cy="66" rx="12" ry="9" fill="#F5D7C8"/><path d="M46 76q4 12 8 0z" fill="#EFE6D8"/>${eyes(42, 58, 46)}`,
    '🦆': `<ellipse cx="50" cy="66" rx="34" ry="20" fill="#F9D458"/><circle cx="40" cy="38" r="16" fill="#F9D458"/><path d="M22 38h-12l12 8z" fill="#F59A58"/><circle cx="36" cy="34" r="3.6" fill="${INK}"/><path d="M60 60q16-6 20 6" stroke="#F7C32E" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    '🐯': `<circle cx="28" cy="28" r="10" fill="#F59A58"/><circle cx="72" cy="28" r="10" fill="#F59A58"/><circle cx="50" cy="54" r="32" fill="#F59A58"/><ellipse cx="50" cy="66" rx="16" ry="12" fill="#FFF3DC"/><g fill="${INK}"><rect x="46" y="24" width="8" height="12" rx="4"/><rect x="22" y="48" width="10" height="5" rx="2.5"/><rect x="68" y="48" width="10" height="5" rx="2.5"/></g>${eyes(40, 60, 50)}<ellipse cx="50" cy="62" rx="4" ry="3" fill="${INK}"/>`,
    '🦦': `<ellipse cx="50" cy="56" rx="28" ry="30" fill="#B98A5E"/><ellipse cx="50" cy="64" rx="16" ry="14" fill="#F2C98C"/><circle cx="26" cy="32" r="6" fill="#B98A5E"/><circle cx="74" cy="32" r="6" fill="#B98A5E"/>${eyes(40, 60, 48)}<ellipse cx="50" cy="58" rx="4" ry="3" fill="${INK}"/>`,
    '🐟': `<ellipse cx="46" cy="50" rx="30" ry="20" fill="#5AA7E8"/><path d="M72 50l18-16v32z" fill="#5AA7E8"/><circle cx="32" cy="46" r="3.6" fill="${INK}"/><path d="M48 36q8 14 0 28" stroke="#8CC8F0" stroke-width="4" fill="none"/>`,
    '🐱': `<path d="M24 40l4-24 16 14zM76 40l-4-24-16 14z" fill="#F59A58"/><circle cx="50" cy="54" r="30" fill="#F59A58"/>${eyes(40, 60, 50)}<path d="M46 60h8l-4 4z" fill="#EF6A5B"/>${cheeks(32, 68, 62)}`,
    '🐜': `<g fill="#3A3A4A"><circle cx="28" cy="54" r="12"/><circle cx="50" cy="56" r="10"/><circle cx="72" cy="54" r="14"/></g><g stroke="#3A3A4A" stroke-width="3" stroke-linecap="round"><path d="M44 62l-8 16M50 64v16M56 62l8 16M72 40q2-14 10-16M64 42q-6-14-14-14"/></g><circle cx="76" cy="50" r="3" fill="#fff"/>`,
    '🐂': `<path d="M22 30q-8 0-6-14M78 30q8 0 6-14" stroke="#FFF3DC" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="50" rx="28" ry="30" fill="#B98A5E"/><ellipse cx="50" cy="68" rx="18" ry="13" fill="#F2C98C"/>${eyes(40, 60, 44)}<g fill="#8C6240"><circle cx="44" cy="68" r="3"/><circle cx="56" cy="68" r="3"/></g>`,
    '🐄': `<ellipse cx="22" cy="40" rx="10" ry="6" fill="#fff"/><ellipse cx="78" cy="40" rx="10" ry="6" fill="#fff"/><ellipse cx="50" cy="50" rx="28" ry="30" fill="#fff"/><path d="M30 30q10 10 0 24z" fill="${INK}"/><ellipse cx="50" cy="68" rx="18" ry="13" fill="#F5A3C7"/>${eyes(42, 60, 44)}<g fill="#D9708F"><circle cx="44" cy="68" r="3"/><circle cx="56" cy="68" r="3"/></g>`,
    '🐝': `<ellipse cx="38" cy="30" rx="12" ry="9" fill="#E8F6FD"/><ellipse cx="60" cy="28" rx="12" ry="9" fill="#E8F6FD"/><ellipse cx="50" cy="56" rx="30" ry="22" fill="#F9D458"/><rect x="42" y="34" width="8" height="44" fill="${INK}"/><rect x="58" y="36" width="7" height="40" fill="${INK}"/><circle cx="32" cy="52" r="3.6" fill="${INK}"/>`,
    '🐳': `<path d="M14 56c0-20 20-30 42-30 18 0 30 12 30 26 0 18-16 26-36 26S14 72 14 56z" fill="#5AA7E8"/><path d="M14 56c-6-8-8-16-4-20 6 4 8 10 4 20z" fill="#5AA7E8"/><path d="M24 62c10 8 40 10 56 0-4 10-16 14-28 14s-24-4-28-14z" fill="#E8F6FD"/><circle cx="66" cy="50" r="3.6" fill="${INK}"/><path d="M58 22q-2-10 6-14M58 22q8-4 14 0" stroke="#A9DCF4" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    '🦁': `<circle cx="50" cy="52" r="38" fill="#D9883E"/><circle cx="50" cy="54" r="26" fill="#F7B547"/>${eyes(42, 58, 50)}<ellipse cx="50" cy="60" rx="5" ry="3.5" fill="${INK}"/>${smile(50, 64, 5)}`,
    '🐦': `<circle cx="50" cy="54" r="28" fill="#5AA7E8"/><path d="M30 54q20 6 30 24-26 4-30-24z" fill="#3F8FD6"/><path d="M78 50l14 4-14 4z" fill="#F7B547"/><circle cx="62" cy="46" r="3.6" fill="${INK}"/>`,
    '🐓': `<path d="M42 20q4-10 10-2 4-8 10 0 6 2 2 10z" fill="#EF6A5B"/><ellipse cx="50" cy="58" rx="28" ry="26" fill="#fff"/><path d="M74 50l12 4-12 4z" fill="#F7B547"/><path d="M72 60q6 8 0 12" fill="#EF6A5B"/><circle cx="62" cy="46" r="3.6" fill="${INK}"/><path d="M24 54q-14-6-10-20 10 6 10 20z" fill="#F59A58"/>`,
    '🐭': `<circle cx="28" cy="34" r="14" fill="#C9C3BA"/><circle cx="72" cy="34" r="14" fill="#C9C3BA"/><circle cx="28" cy="34" r="8" fill="#F5A3C7"/><circle cx="72" cy="34" r="8" fill="#F5A3C7"/><circle cx="50" cy="56" r="26" fill="#C9C3BA"/>${eyes(42, 58, 52)}<circle cx="50" cy="64" r="4" fill="#F5A3C7"/>`,
    '🐵': `<circle cx="22" cy="50" r="10" fill="#B98A5E"/><circle cx="78" cy="50" r="10" fill="#B98A5E"/><circle cx="50" cy="50" r="30" fill="#B98A5E"/><ellipse cx="50" cy="58" rx="20" ry="16" fill="#F2C98C"/>${eyes(42, 58, 46)}${smile(50, 62, 6)}`,
    '🦖': `<path d="M20 70c0-24 16-40 34-40h10c12 0 20 8 20 16s-6 12-14 12H66v20c0 8-8 12-16 12H34c-8 0-14-8-14-20z" fill="#6CC283"/><path d="M20 70q-14 8-12 18 10-4 14-12z" fill="#6CC283"/><circle cx="72" cy="40" r="3.6" fill="${INK}"/><g fill="#4FA868"><path d="M40 30l6-10 6 10zM28 40l4-10 8 8z"/></g>`,
    '🐶': `<ellipse cx="24" cy="46" rx="10" ry="20" fill="#8C6240"/><ellipse cx="76" cy="46" rx="10" ry="20" fill="#8C6240"/><circle cx="50" cy="50" r="28" fill="#D9A86C"/>${eyes(41, 59, 46)}<ellipse cx="50" cy="58" rx="6" ry="4.5" fill="${INK}"/>${smile(50, 64, 5)}`,
    '🐰': `<ellipse cx="38" cy="22" rx="8" ry="20" fill="#fff"/><ellipse cx="62" cy="22" rx="8" ry="20" fill="#fff"/><ellipse cx="38" cy="22" rx="4" ry="14" fill="#F5A3C7"/><ellipse cx="62" cy="22" rx="4" ry="14" fill="#F5A3C7"/><circle cx="50" cy="60" r="26" fill="#fff"/>${eyes(42, 58, 56)}<circle cx="50" cy="66" r="3.5" fill="#F5A3C7"/>`,
    '🐘': `<ellipse cx="22" cy="46" rx="16" ry="20" fill="#A8B4C4"/><ellipse cx="78" cy="46" rx="16" ry="20" fill="#A8B4C4"/><circle cx="50" cy="48" r="26" fill="#B9C4D2"/><path d="M50 58c0 18-6 26-14 26" stroke="#B9C4D2" stroke-width="12" fill="none" stroke-linecap="round"/>${eyes(42, 58, 44)}`,
    '🐸': `<circle cx="34" cy="30" r="12" fill="#6CC283"/><circle cx="66" cy="30" r="12" fill="#6CC283"/><ellipse cx="50" cy="58" rx="34" ry="26" fill="#6CC283"/>${eyes(34, 66, 30, 5)}${smile(50, 62, 14)}`,
    '🐼': `<circle cx="26" cy="28" r="11" fill="${INK}"/><circle cx="74" cy="28" r="11" fill="${INK}"/><circle cx="50" cy="54" r="30" fill="#fff"/><ellipse cx="40" cy="50" rx="7" ry="9" fill="${INK}"/><ellipse cx="60" cy="50" rx="7" ry="9" fill="${INK}"/><circle cx="40" cy="50" r="2.5" fill="#fff"/><circle cx="60" cy="50" r="2.5" fill="#fff"/><ellipse cx="50" cy="64" rx="5" ry="3.5" fill="${INK}"/>`,
    '🦜': `<g transform="scale(.8333)">${(G.ui && G.ui.MITTHU_INNER) || ''}</g>`,

    /* ---------- things ---------- */
    '🌙': `<path d="M60 14a36 36 0 1 0 26 52A30 30 0 0 1 60 14z" fill="#F9D458"/>`,
    '🥁': `<ellipse cx="50" cy="40" rx="32" ry="12" fill="#FFF3DC"/><path d="M18 40v28c0 7 14 13 32 13s32-6 32-13V40c0 7-14 12-32 12S18 47 18 40z" fill="#EF6A5B"/><path d="M24 54l12 20 12-20 12 20 12-20" stroke="#F9D458" stroke-width="4" fill="none"/><path d="M60 12l18 22M80 16L64 36" stroke="#8C6240" stroke-width="4" stroke-linecap="round"/>`,
    '🎁': `<rect x="18" y="42" width="64" height="44" rx="6" fill="#B488DE"/><rect x="14" y="30" width="72" height="16" rx="5" fill="#C9A8EA"/><rect x="45" y="30" width="10" height="56" fill="#F9D458"/><path d="M50 30c-8-14-26-10-18 0zM50 30c8-14 26-10 18 0z" fill="#F9D458"/>`,
    '🧺': `<path d="M30 40q20-30 40 0" stroke="#B98A5E" stroke-width="6" fill="none"/><path d="M14 40h72l-8 44H22z" fill="#D9A86C"/><g stroke="#B98A5E" stroke-width="3"><path d="M18 54h64M20 68h60"/></g>`,
    '⭐': `<path d="M50 12l11 24 26 3-20 18 6 26-23-13-23 13 6-26-20-18 26-3z" fill="#F9D458"/>`,
    '🌟': `<path d="M50 12l11 24 26 3-20 18 6 26-23-13-23 13 6-26-20-18 26-3z" fill="#F7C32E"/><circle cx="50" cy="50" r="8" fill="#FFF3DC"/>`,
    '🌼': `<g fill="#F9D458">${[0, 60, 120, 180, 240, 300].map(r => `<ellipse cx="50" cy="28" rx="11" ry="17" transform="rotate(${r} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="12" fill="#F59A58"/>`,
    '🌸': `<g fill="#F5A3C7">${[0, 72, 144, 216, 288].map(r => `<circle cx="50" cy="28" r="15" transform="rotate(${r} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="9" fill="#F9D458"/>`,
    '🌻': `<g fill="#F9D458">${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<ellipse cx="50" cy="24" rx="8" ry="15" transform="rotate(${r} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="16" fill="#8C6240"/>`,
    '🧸': `<circle cx="28" cy="26" r="10" fill="#B98A5E"/><circle cx="72" cy="26" r="10" fill="#B98A5E"/><ellipse cx="50" cy="70" rx="24" ry="20" fill="#B98A5E"/><circle cx="50" cy="40" r="22" fill="#B98A5E"/><ellipse cx="50" cy="48" rx="10" ry="8" fill="#F2C98C"/>${eyes(42, 58, 36)}<circle cx="50" cy="46" r="3" fill="${INK}"/><ellipse cx="50" cy="72" rx="12" ry="10" fill="#D9A86C"/>`,
    '💧': `<path d="M50 12c14 22 26 36 26 52a26 26 0 0 1-52 0c0-16 12-30 26-52z" fill="#5AA7E8"/><ellipse cx="40" cy="62" rx="5" ry="9" fill="#A9DCF4"/>`,
    '🚪': `<rect x="26" y="12" width="48" height="78" rx="6" fill="#B98A5E"/><rect x="32" y="20" width="36" height="28" rx="3" fill="#D9A86C"/><rect x="32" y="54" width="36" height="28" rx="3" fill="#D9A86C"/><circle cx="64" cy="52" r="4" fill="#F9D458"/>`,
    '🌿': `<path d="M24 86Q40 50 76 16" stroke="#4FA868" stroke-width="5" fill="none" stroke-linecap="round"/>${leaf(36, 64, -40)}${leaf(46, 48, -30)}${leaf(58, 34, -20)}${leaf(40, 66, 140)}${leaf(50, 50, 150)}`,
    '🧢': `<path d="M20 60a30 30 0 0 1 60 0z" fill="#5AA7E8"/><path d="M60 58h30a6 6 0 0 1 0 8H60z" fill="#3F8FD6"/><circle cx="50" cy="30" r="4" fill="#3F8FD6"/>`,
    '☁️': `<g fill="#E6EEF5"><circle cx="34" cy="58" r="18"/><circle cx="54" cy="46" r="22"/><circle cx="72" cy="60" r="16"/><rect x="20" y="58" width="66" height="18" rx="9"/></g>`,
    '🏠': `<rect x="22" y="44" width="56" height="44" rx="5" fill="#FFD98C"/><path d="M14 48L50 16l36 32z" fill="#F59A58"/><rect x="42" y="62" width="16" height="26" rx="8" fill="#B488DE"/><rect x="28" y="54" width="10" height="10" rx="2" fill="#A9DCF4"/><rect x="62" y="54" width="10" height="10" rx="2" fill="#A9DCF4"/>`,
    '⚽': `<defs><clipPath id="ballc"><circle cx="50" cy="50" r="34"/></clipPath></defs><circle cx="50" cy="50" r="34" fill="#F4F1EC"/><g clip-path="url(#ballc)" fill="${INK}"><path d="M50 38l11 8-4 13H43l-4-13z"/><circle cx="50" cy="12" r="9"/><circle cx="86" cy="40" r="9"/><circle cx="74" cy="84" r="9"/><circle cx="26" cy="84" r="9"/><circle cx="14" cy="40" r="9"/></g>`,
    '🏹': `<path d="M20 80L78 22" stroke="#8C6240" stroke-width="5" stroke-linecap="round"/><path d="M84 16L64 22l14 14z" fill="#5AA7E8"/><path d="M20 80l-4-14 8 6zM20 80l14 4-6-8z" fill="#EF6A5B"/>`,
    '🚰': `<path d="M20 30h40a14 14 0 0 1 14 14v10H62V44a2 2 0 0 0-2-2H20z" fill="#A8B4C4"/><rect x="34" y="18" width="12" height="14" rx="3" fill="#5AA7E8"/><path d="M68 62c6 10 6 14 0 18-6-4-6-8 0-18z" fill="#5AA7E8"/>`,
    '🪆': `<ellipse cx="50" cy="66" rx="26" ry="24" fill="#EF6A5B"/><circle cx="50" cy="36" r="20" fill="#EF6A5B"/><circle cx="50" cy="38" r="13" fill="#FFF3DC"/>${eyes(45, 55, 37, 2.4)}<circle cx="50" cy="70" r="8" fill="#F9D458"/>`,
    '🎸': `<path d="M62 18l14-8 6 10-12 8z" fill="#8C6240"/><rect x="52" y="22" width="6" height="38" rx="3" fill="#8C6240" transform="rotate(35 55 41)"/><circle cx="38" cy="62" r="18" fill="#F59A58"/><circle cx="52" cy="50" r="12" fill="#F59A58"/><circle cx="40" cy="60" r="5" fill="${INK}"/>`,
    '🎩': `<rect x="30" y="22" width="40" height="46" rx="5" fill="${INK}"/><rect x="16" y="64" width="68" height="10" rx="5" fill="${INK}"/><rect x="30" y="54" width="40" height="8" fill="#EF6A5B"/>`,
    '🎱': `<circle cx="50" cy="50" r="34" fill="${INK}"/><circle cx="50" cy="44" r="13" fill="#fff"/><text x="50" y="50" font-size="16" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="${INK}">8</text>`,
    '📱': `<rect x="30" y="10" width="40" height="80" rx="9" fill="#3A3A4A"/><rect x="34" y="18" width="32" height="60" rx="3" fill="#A9DCF4"/><g fill="#fff">${[[40, 26], [50, 26], [60, 26], [40, 38], [50, 38], [60, 38]].map(([x, y]) => `<rect x="${x - 3.5}" y="${y - 3.5}" width="7" height="7" rx="2"/>`).join('')}</g><circle cx="50" cy="84" r="3" fill="#C9C3BA"/>`,
    '🪁': `<path d="M50 10l26 30-26 30-26-30z" fill="#EF6A5B"/><path d="M50 10v60M24 40h52" stroke="#fff" stroke-width="3"/><path d="M50 70q-8 10 2 14t-4 14" stroke="#B488DE" stroke-width="3" fill="none"/>`,
    '🎈': `<ellipse cx="50" cy="40" rx="24" ry="28" fill="#EF6A5B"/><path d="M46 68h8l-4 6z" fill="#EF6A5B"/><path d="M50 74q-6 10 2 16" stroke="#C9C3BA" stroke-width="2.5" fill="none"/>`,
    '🌳': `<rect x="44" y="56" width="12" height="34" rx="5" fill="#B98A5E"/><circle cx="50" cy="40" r="28" fill="#6CC283"/><circle cx="32" cy="50" r="16" fill="#6CC283"/><circle cx="68" cy="50" r="16" fill="#6CC283"/>`,
    '🌱': `<path d="M50 88V54" stroke="#4FA868" stroke-width="5" stroke-linecap="round"/><path d="M50 56c-4-16-18-22-30-18 2 14 16 20 30 18zM50 50c4-16 18-22 30-18-2 14-16 20-30 18z" fill="#6CC283"/>`,
    '🪔': `<path d="M18 58h64c-4 16-16 24-32 24S22 74 18 58z" fill="#D9883E"/><path d="M50 22c8 10 8 22 0 30-8-8-8-20 0-30z" fill="#F7B547"/><path d="M50 32c4 6 4 12 0 16-4-4-4-10 0-16z" fill="#FFF3DC"/>`,
    '🚗': `<path d="M18 60l8-18c2-4 6-6 10-6h28c4 0 8 2 10 6l8 18z" fill="#EF6A5B"/><rect x="12" y="58" width="76" height="18" rx="7" fill="#EF6A5B"/><path d="M32 42h14v14H26zM52 42h14l6 14H52z" fill="#A9DCF4"/><circle cx="30" cy="78" r="9" fill="${INK}"/><circle cx="70" cy="78" r="9" fill="${INK}"/>`,
    '🛺': `<path d="M24 26h46c8 0 14 6 14 14v30H16V34c0-4 4-8 8-8z" fill="#F9D458"/><rect x="16" y="24" width="68" height="10" rx="5" fill="#4FA868"/><rect x="24" y="38" width="22" height="18" rx="3" fill="#A9DCF4"/><circle cx="26" cy="74" r="9" fill="${INK}"/><circle cx="72" cy="74" r="9" fill="${INK}"/><rect x="14" y="62" width="72" height="8" fill="#4FA868"/>`,
    '🥄': `<ellipse cx="50" cy="26" rx="12" ry="16" fill="#C9C3BA"/><rect x="46" y="38" width="8" height="50" rx="4" fill="#C9C3BA"/>`,
    '🩴': `<ellipse cx="50" cy="52" rx="20" ry="36" fill="#5AA7E8"/><path d="M34 50q16-22 32 0" stroke="#F9D458" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="50" cy="30" r="3" fill="#F9D458"/>`,
    '🔁': `<path d="M24 46a26 26 0 0 1 46-14" stroke="#4DBF78" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M76 54a26 26 0 0 1-46 14" stroke="#4DBF78" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M62 20l14 12-16 6zM38 80L24 68l16-6z" fill="#4DBF78"/>`,
    '🏆': `<path d="M30 18h40v22a20 20 0 0 1-40 0z" fill="#F7C32E"/><path d="M30 24h-10a10 10 0 0 0 10 16M70 24h10a10 10 0 0 1-10 16" stroke="#F7C32E" stroke-width="5" fill="none"/><rect x="45" y="58" width="10" height="14" fill="#F7C32E"/><rect x="32" y="72" width="36" height="12" rx="4" fill="#B98A5E"/>`,
    '🛒': `<path d="M14 24h12l10 40h40l8-30H32" stroke="#5AA7E8" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="34" y="36" width="44" height="22" rx="4" fill="#F9D458"/><circle cx="40" cy="78" r="7" fill="${INK}"/><circle cx="70" cy="78" r="7" fill="${INK}"/>`,
    '🌦️': `<circle cx="64" cy="34" r="16" fill="#F9D458"/><g fill="#fff"><circle cx="34" cy="58" r="16"/><circle cx="52" cy="48" r="18"/><circle cx="68" cy="60" r="14"/><rect x="22" y="58" width="60" height="14" rx="7"/></g><g stroke="#5AA7E8" stroke-width="4" stroke-linecap="round"><path d="M36 80l-4 10M52 80l-4 10M68 80l-4 10"/></g>`,
    '🎒': `<rect x="24" y="26" width="52" height="62" rx="16" fill="#EF6A5B"/><rect x="32" y="56" width="36" height="22" rx="6" fill="#F59A58"/><path d="M38 26q12-16 24 0" stroke="#B9473C" stroke-width="5" fill="none"/>`,
    '🔴': `<circle cx="50" cy="50" r="32" fill="#EF6A5B"/>`,
    '🟡': `<circle cx="50" cy="50" r="32" fill="#F9D458"/>`,
    '🟢': `<circle cx="50" cy="50" r="32" fill="#6CC283"/>`,
    '🔒': `<path d="M34 46V34a16 16 0 0 1 32 0v12" stroke="#B9AA94" stroke-width="8" fill="none"/><rect x="24" y="44" width="52" height="40" rx="9" fill="#D9C9B0"/><circle cx="50" cy="62" r="5" fill="#9C8D76"/>`,
    '🎉': `<path d="M18 86l18-50 32 32z" fill="#F7B547"/><g fill="#B488DE"><circle cx="64" cy="22" r="5"/><circle cx="84" cy="44" r="4"/></g><g fill="#EF6A5B"><circle cx="78" cy="18" r="4"/><circle cx="58" cy="40" r="3.5"/></g><path d="M48 30q6-12 2-22M72 54q12-6 22-2" stroke="#5AA7E8" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  };
  A['🌶'] = A['🌶️']; A['☁'] = A['☁️']; A['🌦'] = A['🌦️'];
  /* ---------- batch 2: faces, people, hands, stickers, icons ---------- */
  const SKIN = '#E8B48A', SKIN_D = '#D29A6E', HAIR = '#3B2A22';
  // A flat round face with a mood.
  const face = (mood, bg = '#F9D458') => {
    let eyesS = eyes(38, 62, 44, 4.2), mouth = smile(50, 60, 12), extra = '';
    if (mood === 'sad') { mouth = `<path d="M38 66 Q50 56 62 66" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`; extra = `<path d="M66 50c-3 6-3 9 0 11 3-2 3-5 0-11z" fill="#5AA7E8"/>`; }
    if (mood === 'cry') { mouth = `<path d="M38 68 Q50 56 62 68" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`; extra = `<path d="M34 50v26M66 50v26" stroke="#5AA7E8" stroke-width="6" stroke-linecap="round"/>`; }
    if (mood === 'angry') { mouth = `<path d="M38 66 Q50 58 62 66" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`; extra = `<path d="M30 32l14 6M70 32l-14 6" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`; }
    if (mood === 'wow') mouth = `<ellipse cx="50" cy="64" rx="6" ry="8" fill="${INK}"/>`;
    if (mood === 'sleep') { eyesS = `<path d="M32 46q6 4 12 0M56 46q6 4 12 0" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`; mouth = `<ellipse cx="50" cy="64" rx="4" ry="3" fill="${INK}"/>`; extra = `<text x="70" y="26" font-size="16" font-weight="800" fill="#5AA7E8" font-family="sans-serif">z</text>`; }
    if (mood === 'hush') mouth = `<path d="M38 62h24" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M42 58v8M50 58v8M58 58v8" stroke="${INK}" stroke-width="2"/>`;
    if (mood === 'blank') mouth = '';
    if (mood === 'hug') extra = `<path d="M10 70q12-14 22-6M90 70q-12-14-22-6" stroke="${bg}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    return `<circle cx="50" cy="52" r="36" fill="${bg}"/>${extra}${eyesS}${mouth}${mood === 'happy' || mood === 'hug' ? cheeks(30, 70, 58) : ''}`;
  };
  // A flat person: face, hair, shoulders.
  const person = (hair, top, opts = {}) => `<path d="M18 96c0-20 14-30 32-30s32 10 32 30z" fill="${top}"/><circle cx="50" cy="42" r="22" fill="${opts.skin || SKIN}"/>${hair}${eyes(43, 57, 44, 2.8)}${smile(50, 52, 5)}${opts.extra || ''}`;
  const HAIR_F = `<path d="M28 44c0-18 10-26 22-26s22 8 22 26c-4-8-10-12-22-12s-18 4-22 12z" fill="${HAIR}"/><path d="M28 44c-2 14 0 24 4 28h6c-4-8-6-18-6-28zM72 44c2 14 0 24-4 28h-6c4-8 6-18 6-28z" fill="${HAIR}"/>`;
  const HAIR_M = `<path d="M28 40c0-14 10-22 22-22s22 8 22 22c-6-6-12-8-22-8s-16 2-22 8z" fill="${HAIR}"/>`;
  const HAIR_G = `<path d="M28 42c0-14 10-22 22-22s22 8 22 22c-6-6-12-8-22-8s-16 2-22 8z" fill="#E6E1DA"/>`;
  const hand = (fingers, opts = '') => `<g fill="${SKIN}">${fingers}<rect x="30" y="46" width="40" height="40" rx="14"/></g>${opts}`;
  Object.assign(A, {
    '😄': face('happy'), '😢': face('sad'), '😭': face('cry'), '😠': face('angry', '#F59A58'), '😡': face('angry', '#EF6A5B'),
    '😮': face('wow'), '😴': face('sleep', '#CBB9F2'), '😶': face('blank'), '🤐': face('hush'), '🤗': face('hug'),
    '👩': person(HAIR_F, '#EF6A5B', { extra: `<circle cx="50" cy="34" r="2.4" fill="#E5484D"/>` }), '👨': person(HAIR_M, '#5AA7E8', { extra: `<path d="M41 49.5q9-5 18 0-9 3.5-18 0z" fill="${HAIR}"/>` }), '👴': person(HAIR_G, '#6CC283', { extra: `<circle cx="43" cy="44" r="6" fill="none" stroke="#8C6240" stroke-width="2"/><circle cx="57" cy="44" r="6" fill="none" stroke="#8C6240" stroke-width="2"/>` }),
    '👵': person(HAIR_G + `<circle cx="50" cy="18" r="8" fill="#E6E1DA"/>`, '#B488DE'), '👦': `<g transform="translate(12 19) scale(.78)">${person(HAIR_M, '#F9D458')}</g>`, '👧': `<g transform="translate(12 19) scale(.78)">${person(HAIR_F + `<circle cx="24" cy="34" r="7" fill="${HAIR}"/><circle cx="76" cy="34" r="7" fill="${HAIR}"/>`, '#F5A3C7')}</g>`, '🧒': person(HAIR_M, '#6CC283'),
    '👩‍🏫': person(HAIR_F, '#B488DE', { extra: `<rect x="70" y="60" width="22" height="16" rx="2" fill="#4FA868"/>` }),
    '👨‍👩‍👧': `<g transform="translate(-14 6) scale(.62)">${person(HAIR_M, '#5AA7E8')}</g><g transform="translate(46 6) scale(.62)">${person(HAIR_F, '#EF6A5B')}</g><g transform="translate(22 36) scale(.5)">${person(HAIR_F, '#F5A3C7')}</g>`,
    '✋': hand(`<rect x="30" y="18" width="9" height="34" rx="4.5"/><rect x="40" y="12" width="9" height="38" rx="4.5"/><rect x="50" y="14" width="9" height="36" rx="4.5"/><rect x="60" y="20" width="9" height="32" rx="4.5"/><rect x="14" y="48" width="22" height="10" rx="5" transform="rotate(-40 24 52)"/>`),
    '👋': `<g transform="rotate(-18 50 50)">${hand(`<rect x="30" y="18" width="9" height="34" rx="4.5"/><rect x="40" y="12" width="9" height="38" rx="4.5"/><rect x="50" y="14" width="9" height="36" rx="4.5"/><rect x="60" y="20" width="9" height="32" rx="4.5"/><rect x="14" y="48" width="22" height="10" rx="5" transform="rotate(-40 24 52)"/>`)}</g><path d="M80 20q8 6 6 16M86 14q10 8 8 22" stroke="#C9C3BA" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    '✊': hand(`<rect x="30" y="36" width="40" height="18" rx="9"/>`, `<path d="M36 48h28" stroke="${SKIN_D}" stroke-width="2.5"/>`),
    '👍': hand(`<rect x="22" y="20" width="12" height="34" rx="6"/>`),
    '👎': `<g transform="rotate(180 50 52)">${hand(`<rect x="22" y="20" width="12" height="34" rx="6"/>`)}</g>`,
    '👆': hand(`<rect x="44" y="8" width="11" height="44" rx="5.5"/>`),
    '🙌': `<g transform="translate(-16 0) scale(.75)">${hand(`<rect x="30" y="18" width="9" height="34" rx="4.5"/><rect x="40" y="12" width="9" height="38" rx="4.5"/><rect x="50" y="14" width="9" height="36" rx="4.5"/><rect x="60" y="20" width="9" height="32" rx="4.5"/>`)}</g><g transform="translate(40 0) scale(.75)">${hand(`<rect x="30" y="18" width="9" height="34" rx="4.5"/><rect x="40" y="12" width="9" height="38" rx="4.5"/><rect x="50" y="14" width="9" height="36" rx="4.5"/><rect x="60" y="20" width="9" height="32" rx="4.5"/>`)}</g>`,
    '🤝': `<path d="M8 60l26-16h20l-14 14 28-2 24-10v20L64 82H30L8 70z" fill="${SKIN}"/><path d="M40 58l12 10M50 56l12 10" stroke="${SKIN_D}" stroke-width="2.5"/>`,
    '🙏': `<path d="M50 14c-8 10-14 30-14 50v20h14zM50 14c8 10 14 30 14 50v20H50z" fill="${SKIN}"/><path d="M50 18v66" stroke="${SKIN_D}" stroke-width="2"/>`,
    '👂': `<path d="M40 20c18-6 34 6 30 26-2 10-10 12-12 22-2 12-12 18-20 12" stroke="${SKIN_D}" stroke-width="0" fill="${SKIN}"/><path d="M40 20c18-6 34 6 30 26-2 10-10 12-12 22-2 12-12 18-20 12-10-8-12-52 2-60z" fill="${SKIN}"/><path d="M50 36c8-2 12 6 8 12-2 4-6 4-6 10" stroke="${SKIN_D}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    '👃': `<path d="M50 16c-4 22-16 40-16 52 0 10 8 14 16 14s16-4 16-14c0-12-12-30-16-52z" fill="${SKIN}"/><g fill="${SKIN_D}"><ellipse cx="42" cy="72" rx="4" ry="3"/><ellipse cx="58" cy="72" rx="4" ry="3"/></g>`,
    '👄': `<path d="M14 50q36-26 72 0-36 30-72 0z" fill="#EF6A5B"/><path d="M14 50q36 8 72 0" stroke="#B9473C" stroke-width="3" fill="none"/>`,
    '👀': `<g fill="#fff"><ellipse cx="32" cy="50" rx="16" ry="20"/><ellipse cx="68" cy="50" rx="16" ry="20"/></g><g fill="${INK}"><circle cx="36" cy="54" r="7"/><circle cx="72" cy="54" r="7"/></g>`,
    '🗣️': `<path d="M20 88c0-16 6-26 16-30-10-6-14-16-12-26 4-16 20-22 34-16 14 6 16 22 10 32l6 8-6 4c2 8-2 14-10 14h-6v14z" fill="#8FA0B8"/><path d="M76 34q8 8 0 18M84 28q14 14 0 30" stroke="#5AA7E8" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    '🔊': `<path d="M18 40h14l20-16v52L32 60H18z" fill="${INK}"/><path d="M62 38q8 12 0 24M72 30q14 20 0 40" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    '🔇': `<path d="M18 40h14l20-16v52L32 60H18z" fill="#9A9184"/><path d="M62 38l20 24M82 38L62 62" stroke="#EF6A5B" stroke-width="5" stroke-linecap="round"/>`,
    '🎨': `<path d="M50 14C26 14 12 32 12 50s14 34 34 34c8 0 8-8 4-12s-2-12 6-12h12c10 0 20-6 20-20C88 26 72 14 50 14z" fill="#F2C98C"/><circle cx="32" cy="44" r="7" fill="#EF6A5B"/><circle cx="46" cy="30" r="7" fill="#F9D458"/><circle cx="64" cy="30" r="7" fill="#5AA7E8"/><circle cx="74" cy="46" r="7" fill="#6CC283"/>`,
    '💥': `<path d="M50 8l8 26 26-12-14 24 24 10-26 6 12 26-24-14-8 24-8-24-24 14 12-26-26-6 24-10-14-24 26 12z" fill="#F7B547"/><circle cx="50" cy="50" r="12" fill="#EF6A5B"/>`,
    '🌧️': `<g fill="#C9D6E2"><circle cx="34" cy="44" r="16"/><circle cx="52" cy="34" r="18"/><circle cx="68" cy="46" r="14"/><rect x="22" y="44" width="60" height="14" rx="7"/></g><g stroke="#5AA7E8" stroke-width="4" stroke-linecap="round"><path d="M34 68l-4 10M50 68l-4 10M66 68l-4 10"/></g>`,
    '🏃': `<circle cx="56" cy="18" r="10" fill="${SKIN}"/><path d="M50 32l-6 26 16 14-4 18M44 58l-18 6M52 36l18 10M50 36l-18 6" stroke="#5AA7E8" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    '🤸': `<circle cx="50" cy="74" r="10" fill="${SKIN}"/><path d="M50 62V36M50 36l-22-22M50 36l22-22M50 58l-24 14M50 58l24 14" stroke="#F59A58" stroke-width="9" stroke-linecap="round"/>`,
    '🪓': `<rect x="46" y="20" width="8" height="70" rx="4" fill="#B98A5E"/><path d="M50 18c-20 0-28 14-28 26 10-4 20-4 28 2z" fill="#A8B4C4"/>`,
    '🕶️': `<path d="M10 40h80" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><rect x="14" y="38" width="30" height="22" rx="10" fill="${INK}"/><rect x="56" y="38" width="30" height="22" rx="10" fill="${INK}"/>`,
    '📖': `<path d="M50 26C38 18 22 18 12 22v54c10-4 26-4 38 4z" fill="#fff"/><path d="M50 26c12-8 28-8 38-4v54c-10-4-26-4-38 4z" fill="#F6EFE4"/><path d="M50 26v54" stroke="#D9C9B0" stroke-width="3"/><path d="M8 24v58h84V24" stroke="#5AA7E8" stroke-width="5" fill="none" stroke-linejoin="round"/>`,
    '📚': `<rect x="14" y="62" width="70" height="14" rx="3" fill="#5AA7E8"/><rect x="18" y="46" width="64" height="14" rx="3" fill="#EF6A5B"/><rect x="12" y="30" width="70" height="14" rx="3" fill="#6CC283"/>`,
    '💨': `<path d="M14 40h50a10 10 0 1 0-10-10M14 56h64a10 10 0 1 1-10 10M14 48h34" stroke="#A9DCF4" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    '🌬️': `<path d="M14 40h50a10 10 0 1 0-10-10M14 56h64a10 10 0 1 1-10 10M14 48h34" stroke="#A9DCF4" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    '🔤': `<rect x="10" y="22" width="80" height="56" rx="12" fill="#5AA7E8"/><text x="50" y="62" font-size="30" font-weight="800" text-anchor="middle" fill="#fff" font-family="'Baloo 2',sans-serif">abc</text>`,
    '🔢': `<rect x="10" y="22" width="80" height="56" rx="12" fill="#F59A58"/><text x="50" y="62" font-size="30" font-weight="800" text-anchor="middle" fill="#fff" font-family="'Baloo 2',sans-serif">123</text>`,
    '🎮': `<path d="M22 34h56c10 0 14 8 14 20l-4 18c-2 8-12 10-18 2l-6-8H36l-6 8c-6 8-16 6-18-2L8 54c0-12 4-20 14-20z" fill="#B488DE"/><path d="M28 50h14M35 43v14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="64" cy="46" r="4.5" fill="#F9D458"/><circle cx="74" cy="54" r="4.5" fill="#EF6A5B"/>`,
    '🌈': `<g fill="none" stroke-width="8"><path d="M14 74a36 36 0 0 1 72 0" stroke="#EF6A5B"/><path d="M22 74a28 28 0 0 1 56 0" stroke="#F9D458"/><path d="M30 74a20 20 0 0 1 40 0" stroke="#6CC283"/><path d="M38 74a12 12 0 0 1 24 0" stroke="#5AA7E8"/></g>`,
    '🗺️': `<path d="M12 24l24-8 28 8 24-8v60l-24 8-28-8-24 8z" fill="#9FD88A"/><path d="M36 16v60M64 24v60" stroke="#7CC774" stroke-width="3"/><path d="M22 54q14-16 30 0t26-6" stroke="#EF6A5B" stroke-width="3" stroke-dasharray="5 4" fill="none"/>`,
    '✨': `<path d="M40 14l6 20 20 6-20 6-6 20-6-20-20-6 20-6z" fill="#F9D458"/><path d="M72 54l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#F7C32E"/>`,
    '📒': `<rect x="22" y="12" width="58" height="76" rx="8" fill="#F9D458"/><rect x="22" y="12" width="12" height="76" rx="6" fill="#F7B547"/><rect x="42" y="28" width="28" height="10" rx="4" fill="#fff"/>`,
    '✍️': `<rect x="54" y="10" width="12" height="52" rx="4" fill="#F9D458" transform="rotate(30 60 36)"/><path d="M38 64l8 6-12 6z" fill="${INK}"/><path d="M20 78c10-4 20 6 30 0" stroke="#5AA7E8" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    '✏️': `<rect x="44" y="10" width="14" height="60" rx="3" fill="#F9D458" transform="rotate(35 51 40)"/><path d="M26 74l10 8-14 6z" fill="#F2C98C"/><path d="M68 16l8 6" stroke="#F5A3C7" stroke-width="8" transform="rotate(0)"/>`,
    '🔨': `<rect x="46" y="34" width="9" height="56" rx="4" fill="#B98A5E"/><rect x="24" y="16" width="52" height="20" rx="6" fill="#8FA0B8"/>`,
    '🪣': `<path d="M24 34h52l-8 52H32z" fill="#5AA7E8"/><path d="M24 34q26-30 52 0" stroke="#8FA0B8" stroke-width="4" fill="none"/>`,
    '💡': `<path d="M50 12a26 26 0 0 0-16 46c4 4 4 8 4 12h24c0-4 0-8 4-12A26 26 0 0 0 50 12z" fill="#F9D458"/><rect x="38" y="72" width="24" height="12" rx="4" fill="#A8B4C4"/>`,
    '🎵': `<path d="M40 70V22l36-8v46" stroke="${INK}" stroke-width="6" fill="none"/><ellipse cx="32" cy="72" rx="12" ry="9" fill="${INK}"/><ellipse cx="68" cy="62" rx="12" ry="9" fill="${INK}"/>`,
    '🔍': `<circle cx="42" cy="42" r="22" fill="#A9DCF4" stroke="#8FA0B8" stroke-width="7"/><path d="M58 58l24 24" stroke="#8FA0B8" stroke-width="10" stroke-linecap="round"/>`,
    '🙈': `${A['🐵']}<g fill="#D9A86C"><ellipse cx="38" cy="46" rx="12" ry="9"/><ellipse cx="62" cy="46" rx="12" ry="9"/></g>`,
    '📺': `<rect x="12" y="22" width="76" height="52" rx="10" fill="#8FA0B8"/><rect x="20" y="30" width="60" height="36" rx="5" fill="#A9DCF4"/><path d="M38 84h24M40 14l10 8 10-8" stroke="#8FA0B8" stroke-width="5" stroke-linecap="round" fill="none"/>`,
    '🙋': person(HAIR_F, '#6CC283', { extra: `<rect x="70" y="10" width="10" height="44" rx="5" fill="${SKIN}"/>` }),
    '🚦': `<rect x="32" y="8" width="36" height="76" rx="12" fill="${INK}"/><circle cx="50" cy="24" r="9" fill="#EF6A5B"/><circle cx="50" cy="46" r="9" fill="#F9D458"/><circle cx="50" cy="68" r="9" fill="#6CC283"/>`,
    '⚡': `<path d="M58 8L22 56h22l-6 36 38-50H52z" fill="#F9D458"/>`,
    '🎺': `<path d="M14 46h40l26-16v40L54 54H14z" fill="#F7B547"/><rect x="26" y="34" width="6" height="12" rx="2" fill="#D9883E"/><rect x="38" y="34" width="6" height="12" rx="2" fill="#D9883E"/>`,
    '🪥': `<rect x="12" y="46" width="62" height="10" rx="5" fill="#5AA7E8"/><rect x="66" y="34" width="22" height="14" rx="4" fill="#fff"/><g fill="#A9DCF4"><rect x="68" y="26" width="4" height="10" rx="2"/><rect x="74" y="26" width="4" height="10" rx="2"/><rect x="80" y="26" width="4" height="10" rx="2"/></g>`,
    '🛁': `<path d="M10 48h80c0 20-12 32-30 32H40C22 80 10 68 10 48z" fill="#fff" /><path d="M10 48h80c0 20-12 32-30 32H40C22 80 10 68 10 48z" fill="#E6EEF5"/><g fill="#A9DCF4"><circle cx="30" cy="40" r="8"/><circle cx="44" cy="34" r="10"/><circle cx="60" cy="40" r="8"/></g><path d="M24 80l-4 8M76 80l4 8" stroke="#8FA0B8" stroke-width="5" stroke-linecap="round"/>`,
    '🍽️': `<circle cx="50" cy="52" r="30" fill="#E6EEF5"/><circle cx="50" cy="52" r="20" fill="#fff"/><path d="M12 24v24M8 24v10M16 24v10M88 24c-6 0-8 10-8 18h8v28" stroke="#A8B4C4" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    '🪴': `<path d="M30 58h40l-6 30H36z" fill="#F59A58"/><path d="M50 58C40 40 26 36 20 40c8 2 18 8 30 18zM50 58c10-18 24-22 30-18-8 2-18 8-30 18zM50 58c-2-18 2-30 8-36 2 10 0 24-8 36z" fill="#6CC283"/>`,
    '🛋️': `<rect x="10" y="40" width="80" height="34" rx="12" fill="#B488DE"/><rect x="22" y="30" width="56" height="26" rx="10" fill="#C9A8EA"/><path d="M18 74v10M82 74v10" stroke="#8C6240" stroke-width="6" stroke-linecap="round"/>`,
    '🫖': `<path d="M22 46c0-14 12-22 28-22s28 8 28 22v14c0 14-12 22-28 22S22 74 22 60z" fill="#6CC283"/><path d="M78 50l16-10-6 20" stroke="#6CC283" stroke-width="7" fill="none" stroke-linejoin="round"/><rect x="44" y="14" width="12" height="10" rx="5" fill="#4FA868"/>`,
    '🥘': `<path d="M14 50h72c0 18-14 30-36 30S14 68 14 50z" fill="#8FA0B8"/><ellipse cx="50" cy="50" rx="36" ry="8" fill="#F7B547"/><g fill="#EF6A5B"><circle cx="40" cy="48" r="4"/><circle cx="58" cy="50" r="4"/></g><path d="M10 50h-6M90 50h6" stroke="#8FA0B8" stroke-width="5" stroke-linecap="round"/>`,
    '🚌': `<rect x="12" y="22" width="76" height="52" rx="12" fill="#F9D458"/><g fill="#A9DCF4"><rect x="20" y="30" width="16" height="16" rx="3"/><rect x="42" y="30" width="16" height="16" rx="3"/><rect x="64" y="30" width="16" height="16" rx="3"/></g><circle cx="30" cy="76" r="9" fill="${INK}"/><circle cx="70" cy="76" r="9" fill="${INK}"/>`,
    '🚲': `<circle cx="26" cy="66" r="16" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="74" cy="66" r="16" fill="none" stroke="${INK}" stroke-width="5"/><path d="M26 66l16-26h24l8 26M42 40l14 26h18M60 30h12" stroke="#EF6A5B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    '🌾': `<path d="M50 90V30M50 60l-14-10M50 50l14-10" stroke="#D9A86C" stroke-width="4" stroke-linecap="round"/><g fill="#F2C98C">${[20, 30, 40].map(y => `<ellipse cx="44" cy="${y}" rx="5" ry="8"/><ellipse cx="56" cy="${y + 4}" rx="5" ry="8"/>`).join('')}</g>`,
    '☂️': `<path d="M10 50a40 34 0 0 1 80 0c-6-6-14-6-20 0-6-6-14-6-20 0-6-6-14-6-20 0-6-6-14-6-20 0z" fill="#B488DE"/><path d="M50 50v30a8 8 0 0 1-16 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    '🎡': `<circle cx="50" cy="44" r="32" fill="none" stroke="#F5A3C7" stroke-width="5"/><g stroke="#F5A3C7" stroke-width="3"><path d="M50 12v64M18 44h64M27 21l46 46M73 21L27 67"/></g><g fill="#5AA7E8"><circle cx="50" cy="12" r="6"/><circle cx="82" cy="44" r="6"/><circle cx="18" cy="44" r="6"/><circle cx="50" cy="76" r="6"/></g><path d="M36 92l14-48 14 48" stroke="#B488DE" stroke-width="5" fill="none"/>`,
    '🌍': `<circle cx="50" cy="50" r="36" fill="#5AA7E8"/><path d="M30 26c10 4 14 14 8 20s2 14-6 18-12-6-14-14 2-20 12-24zM62 30c10 0 18 10 16 20s-10 6-14 14-12 6-12-4 2-30 10-30z" fill="#6CC283"/>`,
    '♻️': A['🔁'], '★': A['⭐'], '✓': `<circle cx="50" cy="50" r="34" fill="#4DBF78"/><path d="M34 52l12 12 22-24" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    /* sticker set */
    '🦉': `<path d="M26 26l10 8M74 26l-10 8" stroke="#8C6240" stroke-width="6" stroke-linecap="round"/><ellipse cx="50" cy="56" rx="30" ry="32" fill="#B98A5E"/><circle cx="38" cy="46" r="12" fill="#fff"/><circle cx="62" cy="46" r="12" fill="#fff"/>${eyes(38, 62, 46, 5)}<path d="M46 58h8l-4 6z" fill="#F7B547"/>`,
    '🐢': `<ellipse cx="46" cy="58" rx="32" ry="20" fill="#6CC283"/><path d="M30 50h32M28 62h36M46 40v36" stroke="#4FA868" stroke-width="3"/><circle cx="82" cy="52" r="10" fill="#9FD88A"/><circle cx="86" cy="50" r="2.6" fill="${INK}"/><g fill="#9FD88A"><ellipse cx="26" cy="76" rx="7" ry="5"/><ellipse cx="66" cy="76" rx="7" ry="5"/></g>`,
    '🐬': `<path d="M12 60c10-24 40-36 66-26 8 4 12 10 12 14-10-2-16 0-20 4l6 12-14-8c-14 6-34 8-50 4z" fill="#5AA7E8"/><path d="M44 30l8-12 6 14z" fill="#5AA7E8"/><circle cx="72" cy="44" r="3" fill="${INK}"/>`,
    '🍭': `<rect x="47" y="50" width="6" height="40" rx="3" fill="#E6E1DA"/><circle cx="50" cy="36" r="24" fill="#F5A3C7"/><path d="M50 36m-14 0a14 14 0 1 0 14-14" stroke="#fff" stroke-width="5" fill="none"/>`,
    '🚀': `<path d="M50 8c16 12 20 32 14 54H36C30 40 34 20 50 8z" fill="#E6EEF5"/><circle cx="50" cy="36" r="8" fill="#5AA7E8"/><path d="M36 50l-14 18 14-2zM64 50l14 18-14-2z" fill="#EF6A5B"/><path d="M42 64c0 12 8 18 8 26 0-8 8-14 8-26z" fill="#F7B547"/>`,
    '🎲': `<rect x="18" y="18" width="64" height="64" rx="14" fill="#fff"/><g fill="#EF6A5B"><circle cx="34" cy="34" r="6"/><circle cx="50" cy="50" r="6"/><circle cx="66" cy="66" r="6"/></g>`,
    '🪐': `<circle cx="50" cy="50" r="24" fill="#F7B547"/><ellipse cx="50" cy="52" rx="44" ry="10" fill="none" stroke="#B488DE" stroke-width="6" transform="rotate(-18 50 52)"/>`,
    '🧩': `<path d="M20 30h20a8 8 0 1 1 16 0h20v20a8 8 0 1 1 0 16v20H56a8 8 0 1 0-16 0H20z" fill="#6CC283"/>`,
    '🎯': `<circle cx="50" cy="50" r="36" fill="#EF6A5B"/><circle cx="50" cy="50" r="26" fill="#fff"/><circle cx="50" cy="50" r="16" fill="#EF6A5B"/><circle cx="50" cy="50" r="6" fill="#fff"/>`,
    '🛸': `<ellipse cx="50" cy="56" rx="40" ry="14" fill="#B488DE"/><path d="M30 52a20 18 0 0 1 40 0z" fill="#A9DCF4"/><g fill="#F9D458"><circle cx="26" cy="58" r="4"/><circle cx="50" cy="62" r="4"/><circle cx="74" cy="58" r="4"/></g>`,
    '🦋': `<g fill="#F59A58"><ellipse cx="30" cy="38" rx="18" ry="22"/><ellipse cx="70" cy="38" rx="18" ry="22"/></g><g fill="#F9D458"><ellipse cx="34" cy="68" rx="14" ry="14"/><ellipse cx="66" cy="68" rx="14" ry="14"/></g><rect x="46" y="28" width="8" height="52" rx="4" fill="${INK}"/>`,
    '🐞': `<circle cx="50" cy="56" r="30" fill="#EF6A5B"/><path d="M50 26v60" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="26" r="12" fill="${INK}"/><g fill="${INK}"><circle cx="36" cy="50" r="6"/><circle cx="64" cy="50" r="6"/><circle cx="38" cy="70" r="5"/><circle cx="62" cy="70" r="5"/></g>`,
    '🦚': `<g fill="#4FA868">${[-50, -25, 0, 25, 50].map(r => `<ellipse cx="50" cy="26" rx="10" ry="22" transform="rotate(${r} 50 70)"/>`).join('')}</g><g fill="#5AA7E8">${[-50, -25, 0, 25, 50].map(r => `<circle cx="50" cy="12" r="5" transform="rotate(${r} 50 70)"/>`).join('')}</g><ellipse cx="50" cy="66" rx="10" ry="16" fill="#3F8FD6"/><circle cx="50" cy="48" r="7" fill="#3F8FD6"/>`,
    '🐠': `<ellipse cx="46" cy="50" rx="28" ry="22" fill="#F59A58"/><path d="M70 50l18-16v32z" fill="#F59A58"/><path d="M40 30v40M54 32v36" stroke="#fff" stroke-width="5"/><circle cx="30" cy="46" r="3.6" fill="${INK}"/>`,
    '🍄': `<path d="M12 50a38 30 0 0 1 76 0z" fill="#EF6A5B"/><rect x="38" y="50" width="24" height="34" rx="8" fill="#FFF3DC"/><g fill="#fff"><circle cx="34" cy="36" r="6"/><circle cx="58" cy="30" r="5"/><circle cx="72" cy="42" r="4"/></g>`,
    '🌵': `<rect x="40" y="14" width="20" height="76" rx="10" fill="#6CC283"/><path d="M40 52H26V34M60 44h14V28" stroke="#6CC283" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    '🐧': `<ellipse cx="50" cy="56" rx="26" ry="32" fill="${INK}"/><ellipse cx="50" cy="62" rx="16" ry="22" fill="#fff"/><circle cx="43" cy="40" r="3" fill="#fff"/><circle cx="57" cy="40" r="3" fill="#fff"/><path d="M45 46h10l-5 6z" fill="#F7B547"/>`,
    '🐿️': `<path d="M70 80c20-6 24-36 8-50-10-8-22 0-14 12" fill="#D9883E"/><circle cx="40" cy="44" r="18" fill="#D9883E"/><ellipse cx="40" cy="70" rx="16" ry="18" fill="#D9883E"/><path d="M30 30l2-10 8 8z" fill="#D9883E"/><circle cx="34" cy="42" r="3" fill="${INK}"/>`,
    '🦄': `<path d="M54 10l6 22-10-2z" fill="#F9D458"/><path d="M30 40c0-12 10-18 22-18s20 8 20 20v10c0 16-10 26-22 26S30 70 30 58z" fill="#fff"/><path d="M30 40c-8 6-10 20-4 30 2-10 4-20 4-30z" fill="#F5A3C7"/><circle cx="58" cy="46" r="3.6" fill="${INK}"/>`,
    '🏰': `<rect x="20" y="40" width="60" height="48" fill="#C9C3BA"/><rect x="14" y="28" width="18" height="60" fill="#B8B2A8"/><rect x="68" y="28" width="18" height="60" fill="#B8B2A8"/><path d="M12 28l11-14 11 14zM66 28l11-14 11 14z" fill="#EF6A5B"/><rect x="40" y="62" width="20" height="26" rx="10" fill="#8C6240"/>`,
    '💖': `<path d="M50 86C20 66 10 50 10 36a18 18 0 0 1 40-6 18 18 0 0 1 40 6c0 14-10 30-40 50z" fill="#F5A3C7"/><path d="M30 34l4-8 4 8-8 0z" fill="#fff"/>`,
    '🐨': `<circle cx="24" cy="34" r="16" fill="#A8B4C4"/><circle cx="76" cy="34" r="16" fill="#A8B4C4"/><circle cx="50" cy="56" r="28" fill="#B9C4D2"/>${eyes(40, 60, 50)}<ellipse cx="50" cy="62" rx="7" ry="9" fill="${INK}"/>`,
    '🦊': `<path d="M18 22l20 20H22zM82 22L62 42h16z" fill="#F59A58"/><path d="M18 30c0 30 14 48 32 48s32-18 32-48c-10 8-22 10-32 10s-22-2-32-10z" fill="#F59A58"/><path d="M30 54c6 12 14 18 20 18s14-6 20-18c-6 2-12 4-20 4s-14-2-20-4z" fill="#fff"/>${eyes(38, 62, 50)}<circle cx="50" cy="70" r="4" fill="${INK}"/>`,
    '🎠': `<path d="M14 26L50 10l36 16z" fill="#EF6A5B"/><path d="M20 26v60M80 26v60" stroke="#F9D458" stroke-width="4"/><path d="M50 26v24" stroke="#F9D458" stroke-width="4"/><path d="M32 60c0-8 8-12 18-12s16 4 16 10l6-2-2 10H58v14h-8V70H40v14h-8z" fill="#fff"/>`,
    '🐥': `<circle cx="50" cy="56" r="28" fill="#F9D458"/><circle cx="58" cy="48" r="3.6" fill="${INK}"/><path d="M76 54l12 4-12 4z" fill="#F59A58"/><path d="M40 20q4-8 10 0" stroke="#F9D458" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  });
  A['🌧'] = A['🌧️']; A['🗣'] = A['🗣️']; A['🕶'] = A['🕶️']; A['🗺'] = A['🗺️']; A['🌬'] = A['🌬️']; A['🛋'] = A['🛋️']; A['🍽'] = A['🍽️']; A['☂'] = A['☂️']; A['🐿'] = A['🐿️']; A['✍'] = A['✍️']; A['✏'] = A['✏️']; A['♻'] = A['♻️'];


  /* Pictures come from Google's Noto Emoji (Apache 2.0; bundled in noto.js) — one consistent, friendly style.
   * Our own drawings stay for things a lesson needs drawn its own way: Mitthu, the laddoo, the tick. */
  const OWN = new Set(['🦜', '🟠', '✓']);
  const key = e => String(e).replace(/\uFE0F/g, '');
  const fluent = e => !OWN.has(e) && G.EMOJI_ART && G.EMOJI_ART[key(e)];
  const svgOf = e => fluent(e) || `<svg viewBox="0 0 100 100" class="art" aria-hidden="true">${A[e]}</svg>`;
  function has(e) { return !!(fluent(e) || A[e]); }
  // An element showing the picture for e: flat art when we have it, otherwise the emoji itself.
  function el(e, cls) {
    const s = document.createElement('span');
    s.className = 'art-wrap' + (cls ? ' ' + cls : '');
    if (has(e)) s.innerHTML = svgOf(e); else { s.className += ' art-emoji'; s.textContent = e; }
    return s;
  }
  G.art = { has, el, svgOf };
})(window.G);
