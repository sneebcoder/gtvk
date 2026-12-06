/* Audio: speech (browser TTS) and synthesized sound effects.
 * Prototype only: final app uses recorded voice (Hindi narrator + phonics-trained English voice). */
window.G = window.G || {};
(function (G) {
  const synth = window.speechSynthesis;
  let voices = { hi: null, en: null };
  let allVoices = 0;
  let muted = false;
  let speakToken = 0;
  const live = []; // keep utterances referenced so Chrome doesn't garbage-collect them mid-speech
  const stats = { started: 0, ended: 0, errors: [] };
  let silentRun = 0;
  let talking = 0, lastEnd = 0; // open speak() calls, and when the last one finished (for idle nudges)        // lines in a row the engine never started
  const START_MS = 1500;    // a line that hasn't started by then is treated as silent

  function pickVoices() {
    if (!synth) return;
    const vs = synth.getVoices();
    allVoices = vs.length;
    const norm = l => (l || '').replace('_', '-').toLowerCase();
    const by = (pred) => vs.find(pred) || null;
    voices.hi = by(v => norm(v.lang) === 'hi-in' && /google/i.test(v.name)) || by(v => norm(v.lang) === 'hi-in') || by(v => /^hi/.test(norm(v.lang)));
    voices.en = by(v => norm(v.lang) === 'en-in' && /google/i.test(v.name)) || by(v => norm(v.lang) === 'en-in') ||
      by(v => norm(v.lang) === 'en-gb') || by(v => /^en/.test(norm(v.lang)));
  }
  if (synth) {
    pickVoices();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoices); else synth.onvoiceschanged = pickVoices;
    // Some browsers only fill the voice list a little later, and never fire the event.
    [250, 1000, 2500].forEach(ms => setTimeout(pickVoices, ms));
  }

  function H(t) { return { l: 'hi', t }; }
  function E(t, rate) { return { l: 'en', t, rate }; }

  function normalize(seg) {
    if (!seg) return [];
    if (typeof seg === 'string') return [H(seg)];
    if (Array.isArray(seg)) return seg.flatMap(normalize);
    return [seg];
  }

  function fill(t) {
    // Children are called by their first name ("Aadhya", not "Aadhya Lakshmi Venkataraman").
    const full = ((G.store && G.store.state.profile.name) || '').trim();
    const name = full.split(/\s+/)[0] || 'दोस्त';
    return t.replace(/\{naam\}/g, name);
  }

  const talk = on => { G.ui && G.ui.mitthuTalk && G.ui.mitthuTalk(on); };

  function makeUtterance(s, opts) {
    const u = new SpeechSynthesisUtterance(fill(s.t));
    const v = voices[s.l];
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = s.l === 'hi' ? 'hi-IN' : 'en-IN';
    u.rate = s.rate || opts.rate || (s.l === 'en' ? 0.85 : 0.95);
    u.pitch = opts.pitch || 1.05;
    u.volume = 1;
    live.push(u); if (live.length > 30) live.shift();
    return u;
  }

  // Speak a list of segments in order. Resolves when finished (or cancelled).
  // The first segment is handed to the browser synchronously, so a call made inside a tap counts as user-started.
  // Voices read punctuation that stands alone (or starts a line) by its formal name: a lone "!" in Hindi becomes
  // "विस्मयादिबोधक चिह्न". So punctuation is never spoken on its own: it is stripped from the start of a line,
  // and a line that is only punctuation is shown in the caption but not spoken.
  const LEAD_PUNCT = /^[\s!?।,.:;…—-]+/;
  const speakable = t => /[\p{L}\p{N}]/u.test(t);
  function captionOf(segs) {
    return segs.map(s => s.cap != null ? s.cap : fill(s.t)).join(' ').replace(/\s+([!?।,.:;])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  }
  function speak(segments, opts = {}) {
    const all = normalize(segments).filter(s => fill(s.t).trim());
    const segs = all.map(s => Object.assign({}, s, { t: s.t.replace(LEAD_PUNCT, '') })).filter(s => speakable(fill(s.t)));
    const token = ++speakToken;
    if (G.ui && G.ui.caption && all.length) G.ui.caption(captionOf(all));
    if (muted || !segs.length) {
      stopVoice(); if (synth && (synth.speaking || synth.pending)) synth.cancel();
      return new Promise(r => setTimeout(r, muted ? 300 : 0));
    }
    talking++;
    // One voice everywhere: the recorded voice (Murf, Neeta). Browser speech is used only if the recordings
    // could not be loaded at all, so voices are never mixed within a session.
    const p = VOICE.failed === true && synth ? speakInner(segs, opts, token) : speakVoice(segments, segs, opts, token);
    p.then(() => { talking = Math.max(0, talking - 1); lastEnd = Date.now(); });
    return p;
  }
  // ms since Mitthu last stopped talking (0 while talking).
  function quietFor() { return talking ? 0 : Date.now() - lastEnd; }
  function speakInner(segs, opts, token) {
    let delayFirst = 0;
    if (!opts.queue && (synth.speaking || synth.pending)) { synth.cancel(); delayFirst = 60; } // queue: add after what is playing (slide-to-read) // Chrome drops a speak() issued right after cancel()
    if (synth.paused) synth.resume();
    return new Promise(resolve => {
      let i = 0;
      const next = () => {
        if (token !== speakToken) { talk(false); return resolve(); }
        if (i >= segs.length) { talk(false); return opts.pause ? setTimeout(resolve, opts.pause) : resolve(); }
        const s = segs[i++];
        const u = makeUtterance(s, opts);
        let done = false, began = false, safety = null;
        const est = 900 + fill(s.t).length * (s.l === 'hi' ? 110 : 140) / (u.rate || 1);
        // A line is over only when the engine has gone quiet: some devices fire onend early,
        // or never fire onstart/onend at all. Then a short breath before the next line.
        const gap = i < segs.length ? 220 : 0;
        const whenQuiet = (cb, limit = 12000) => {
          const t = Date.now();
          const tick = () => {
            if (token !== speakToken) return cb();
            if ((synth.speaking || synth.pending) && Date.now() - t < limit) return setTimeout(tick, 120);
            cb();
          };
          tick();
        };
        // A line the engine never started is "silent": the app moves on after the time it takes to read the
        // caption, and never waits on synth.speaking (a stuck engine reports "speaking" forever, so waiting on it
        // made every line hang ~18 s and taps felt ignored).
        const finish = () => {
          if (done) return; done = true; clearTimeout(safety); clearTimeout(silentT);
          if (began) whenQuiet(() => setTimeout(next, gap)); else setTimeout(next, gap);
        };
        const arm = () => { clearTimeout(safety); safety = setTimeout(finish, est * 1.8 + 3000); }; // if onend never comes
        u.onstart = () => { began = true; stats.started++; silentRun = 0; clearTimeout(silentT); talk(true); arm(); };
        u.onend = () => { stats.ended++; finish(); };
        u.onerror = e => { stats.errors.push(e.error || 'error'); if (stats.errors.length > 10) stats.errors.shift(); finish(); };
        talk(true);
        synth.speak(u);
        if (synth.paused) synth.resume();
        const t0 = Date.now();
        let silentT = null;
        safety = setTimeout(finish, est * 1.8 + 3000);
        // Engine already known to be silent: just give the caption a short reading time (it may still recover:
        // a late onstart clears this and the line plays normally).
        if (stats.blocked) { silentT = setTimeout(finish, 300 + fill(s.t).length * 70); return; }
        // Not started within START_MS: treat as silent, show the caption for its reading time, then go on.
        setTimeout(() => {
          if (began || done || token !== speakToken) return;
          silentRun++; stats.errors.push('silent'); if (stats.errors.length > 10) stats.errors.shift();
          if (silentRun >= 2 && !stats.started && !stats.blocked) { stats.blocked = true; document.dispatchEvent(new CustomEvent('gtv-audio-blocked')); }
          talk(false);
          silentT = setTimeout(finish, Math.max(0, est - (Date.now() - t0)));
        }, START_MS);
      };
      if (delayFirst) setTimeout(next, delayFirst); else next();
    });
  }

  // Resolves once the speech engine has gone quiet (used after queued sounds).
  function whenIdle() {
    // Capped, and skipped when the engine is silent: a stuck engine reports "speaking" forever.
    const t0 = Date.now();
    return new Promise(r => { const t = () => (VOICE.map ? !voiceBusy() : (!synth || muted || silentRun > 0 || Date.now() - t0 > 8000 || !(synth.speaking || synth.pending))) ? r() : setTimeout(t, 100); setTimeout(t, 150); });
  }

  function stop() { speakToken++; talk(false); stopVoice(); if (synth && (synth.speaking || synth.pending)) synth.cancel(); }

  /* ---------- Recorded voice (Murf "Neeta", Falcon 2.1) ----------
   * Every line Mitthu says is pre-recorded by tools/gen_voice.py and packed into a few audio files:
   * voice/index.json maps a line's key (its segments joined, see voiceKey) to [pack, byte offset, byte length].
   * A whole line plays as ONE recording (natural Hinglish flow). A line with no recording plays its pieces;
   * a line with no pieces either stays silent with its caption shown for reading time (never another voice). */
  const VOICE = { map: null, packs: [], packData: [], buf: new Map(), failed: null, missing: new Set() };
  const VOICE_BASE = window.GTV_VOICE_BASE || 'src/voice/';
  function voiceKey(segments) {
    return normalize(segments).map(s => (s.t || '').trim()).filter(Boolean).join(' ')
      .replace(/\s+([!?।,.:;])/g, '$1').replace(/\s{2,}/g, ' ').trim();
  }
  const voiceReady = fetch(VOICE_BASE + 'index.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(j => { VOICE.map = j.clips; VOICE.packs = j.packs; VOICE.failed = false; VOICE.packs.forEach((_, i) => packData(i)); })
    .catch(() => { VOICE.failed = true; });
  function packData(i) {
    return VOICE.packData[i] || (VOICE.packData[i] = fetch(VOICE_BASE + VOICE.packs[i]).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }));
  }
  async function clipBuffer(k) {
    if (VOICE.buf.has(k)) return VOICE.buf.get(k);
    const c = VOICE.map[k]; const a = ac(); if (!c || !a) return null;
    const p = packData(c[0]).then(data => new Promise((res, rej) => a.decodeAudioData(data.slice(c[1], c[1] + c[2]), res, rej)));
    VOICE.buf.set(k, p); p.catch(() => VOICE.buf.delete(k));
    return p;
  }
  let playing = []; // current sources
  let chain = Promise.resolve();
  const voiceBusy = () => playing.length > 0;
  function stopVoice() { playing.forEach(src => { try { src.onended = null; src.stop(); } catch (e) { /* already stopped */ } src._done && src._done(); }); playing = []; }
  function playBuf(b) {
    return new Promise(res => {
      const a = ac(); const src = a.createBufferSource(); src.buffer = b; src.connect(a.destination);
      src._done = () => { playing = playing.filter(x => x !== src); res(); };
      src.onended = src._done; playing.push(src); src.start();
    });
  }
  function speakVoice(segments, segs, opts, token) {
    if (!opts.queue) { stopVoice(); chain = Promise.resolve(); }
    const run = async () => {
      if (VOICE.failed === null) await Promise.race([voiceReady, new Promise(r => setTimeout(r, 4000))]);
      if (token !== speakToken && !opts.queue) return;
      const whole = voiceKey(segments);
      let keys = VOICE.map && VOICE.map[whole] ? [whole] : segs.map(s => voiceKey([s]));
      if (!VOICE.map || keys.some(k => !VOICE.map[k])) {
        VOICE.missing.add(whole);
        keys = keys.filter(k => VOICE.map && VOICE.map[k]);
        if (!keys.length) { // nothing recorded: caption only, for its reading time
          await new Promise(r => setTimeout(r, 300 + fill(whole).length * 60)); return;
        }
      }
      for (const [i, k] of keys.entries()) {
        if (token !== speakToken && !opts.queue) return;
        let b = null; try { b = await clipBuffer(k); } catch (e) { b = null; }
        if (token !== speakToken && !opts.queue) return;
        if (!b) { await new Promise(r => setTimeout(r, 300 + k.length * 60)); continue; }
        stats.started++; talk(true);
        await playBuf(b);
        stats.ended++;
        if (i < keys.length - 1) await new Promise(r => setTimeout(r, 60));
      }
    };
    const p = (opts.queue ? chain.then(run) : run()).then(() => { if (token === speakToken || opts.queue) talk(false); })
      .then(() => opts.pause ? new Promise(r => setTimeout(r, opts.pause)) : null);
    chain = p.catch(() => {});
    return p;
  }

  /* ---------- Sound effects (Web Audio synthesis) ---------- */
  let ctx = null;
  function ac() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type = 'sine', vol = 0.25, when = 0, slideTo) {
    const a = ac(); if (!a || muted) return;
    const t0 = a.currentTime + when;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function noise(dur, filterType, freq, vol = 0.3, when = 0, q = 1) {
    const a = ac(); if (!a || muted) return;
    const t0 = a.currentTime + when;
    const len = Math.floor(a.sampleRate * dur);
    const buf = a.createBuffer(1, len, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = a.createBufferSource(); src.buffer = buf;
    const f = a.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q;
    const g = a.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.05);
    g.gain.setValueAtTime(vol, t0 + dur - 0.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(a.destination);
    src.start(t0); src.stop(t0 + dur + 0.05);
  }

  const SFX = {
    correct: () => { tone(660, 0.12, 'sine', 0.2); tone(990, 0.2, 'sine', 0.2, 0.1); },
    soft: () => { tone(330, 0.18, 'triangle', 0.12); },
    tap: () => { tone(520, 0.06, 'sine', 0.12); },
    pop: () => { tone(800, 0.08, 'sine', 0.18, 0, 1200); },
    cheer: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'triangle', 0.15, i * 0.12)); },
    bell: () => { [880, 1320, 1760, 2640].forEach((f, i) => tone(f, 1.6 - i * 0.3, 'sine', 0.18 / (i + 1))); },
    drum: () => { tone(160, 0.35, 'sine', 0.6, 0, 50); noise(0.08, 'lowpass', 400, 0.3); tone(160, 0.35, 'sine', 0.6, 0.45, 50); noise(0.08, 'lowpass', 400, 0.3, 0.45); },
    whistle: () => { const a = ac(); if (!a || muted) return; const t0 = a.currentTime; const o = a.createOscillator(); const lfo = a.createOscillator(); const lg = a.createGain(); const g = a.createGain(); o.frequency.value = 2200; lfo.frequency.value = 9; lg.gain.value = 60; lfo.connect(lg).connect(o.frequency); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.15, t0 + 0.2); g.gain.setValueAtTime(0.15, t0 + 1.2); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.5); o.connect(g).connect(a.destination); o.start(t0); lfo.start(t0); o.stop(t0 + 1.6); lfo.stop(t0 + 1.6); noise(1.5, 'highpass', 3000, 0.05); },
    horn: () => { tone(392, 0.35, 'square', 0.12); tone(494, 0.35, 'square', 0.08); tone(392, 0.45, 'square', 0.12, 0.45); tone(494, 0.45, 'square', 0.08, 0.45); },
    clap: () => { [0, 0.35, 0.7].forEach(w => noise(0.09, 'bandpass', 1500, 0.6, w, 0.8)); },
    hiss: () => { noise(1.4, 'highpass', 4500, 0.25); },
    hum: () => { [120, 240, 360].forEach((f, i) => tone(f, 1.4, 'sine', 0.2 / (i + 1))); },
    dhol: () => { tone(150, 0.3, 'sine', 0.6, 0, 55); noise(0.07, 'lowpass', 420, 0.3); },
    whoosh: () => { noise(0.5, 'bandpass', 800, 0.2, 0, 0.5); },
    // Story-episode sounds (story scripts v2): short, synthesized, never louder than speech.
    knock: () => { [0, 0.22].forEach(w => { tone(140, 0.12, 'sine', 0.45, w, 70); noise(0.05, 'lowpass', 600, 0.35, w); }); },
    crash: () => { noise(0.6, 'lowpass', 2200, 0.32, 0, 0.6); [0.05, 0.18, 0.3].forEach((w, i) => tone(900 - i * 180, 0.12, 'triangle', 0.08, w)); },
    munch: () => { [0, 0.16, 0.32].forEach(w => noise(0.07, 'bandpass', 900, 0.35, w, 1.2)); },
    boing: () => { tone(180, 0.45, 'sine', 0.3, 0, 520); tone(520, 0.25, 'sine', 0.12, 0.2, 260); },
    giggle: () => { [0, 0.09, 0.18, 0.27, 0.36].forEach((w, i) => tone(820 + (i % 2) * 160, 0.07, 'triangle', 0.1, w)); },
    splash: () => { noise(0.45, 'highpass', 1800, 0.22, 0, 0.6); tone(420, 0.2, 'sine', 0.08, 0, 200); },
    hiccup: () => { tone(500, 0.1, 'square', 0.08, 0, 900); },
    tick: () => { [0, 0.25, 0.5, 0.75].forEach(w => tone(1800, 0.03, 'square', 0.06, w)); },
    chime: () => { [784, 1047, 1319].forEach((f, i) => tone(f, 0.6, 'sine', 0.12, i * 0.1)); },
    burp: () => { tone(110, 0.3, 'sawtooth', 0.12, 0, 80); },
  };
  function sfx(name) { try { SFX[name] && SFX[name](); } catch (e) { /* audio not available */ } }
  function sfxDuration(name) { return { bell: 1600, drum: 900, whistle: 1600, horn: 950, clap: 900, hiss: 1400, hum: 1400, crash: 700, knock: 450, munch: 450, boing: 600, giggle: 500, splash: 500, tick: 850, chime: 800, cheer: 700 }[name] || 400; }

  // Numbers are taught words, so they are said in English (framework v0.5).
  const EN_NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];

  /* Unlock audio inside a real tap. Must run synchronously in the event handler:
   * resumes Web Audio, plays a silent buffer (iOS), and speaks a silent utterance (iOS/Chrome speech gate). */
  let unlocked = false;
  function unlock() {
    try {
      const a = ac();
      if (a) {
        const b = a.createBuffer(1, 1, 22050); const src = a.createBufferSource();
        src.buffer = b; src.connect(a.destination); src.start(0);
      }
    } catch (e) { /* ignore */ }
    // Speech is unlocked by speaking a real word inside a tap (see the start button), not by a silent
    // utterance: some engines never finish a blank/silent utterance and then block all speech after it.
    if (synth) { pickVoices(); if (synth.paused) synth.resume(); }
    unlocked = true;
  }
  // Unlock on the first tap anywhere, as early as possible.
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev =>
    document.addEventListener(ev, function first() {
      unlock();
      ['pointerdown', 'touchend', 'click', 'keydown'].forEach(x => document.removeEventListener(x, first, true));
    }, true));
  // Chrome can leave speech stuck in "paused" after the tab was hidden.
  document.addEventListener('visibilitychange', () => { if (synth && document.visibilityState === 'visible' && synth.paused) synth.resume(); });

  function diagnostics() {
    pickVoices();
    return {
      speechSupported: !!synth, voices: allVoices,
      hindiVoice: voices.hi ? `${voices.hi.name} (${voices.hi.lang})` : null,
      englishVoice: voices.en ? `${voices.en.name} (${voices.en.lang})` : null,
      started: stats.started, ended: stats.ended, errors: stats.errors.slice(), blocked: !!stats.blocked,
      soundEngine: ctx ? ctx.state : 'not started', muted, unlocked,
      voice: VOICE.failed === false ? 'Neeta (recorded)' : VOICE.failed ? 'recordings not found' : 'loading', voiceLines: VOICE.map ? Object.keys(VOICE.map).length : 0,
    };
  }

  G.audio = {
    H, E, speak, stop, whenIdle, quietFor, sfx, sfxDuration, unlock, voiceKey,
    voiceMissing: () => [...VOICE.missing], voiceReady: () => voiceReady,
    num: n => EN_NUM[n] || String(n),
    N: n => E(EN_NUM[n] || String(n)), // spoken number segment, English voice
    setMuted(m) { muted = m; if (m) stop(); }, isMuted: () => muted,
    hasHindiVoice: () => !!voices.hi, diagnostics,
  };
})(window.G);
