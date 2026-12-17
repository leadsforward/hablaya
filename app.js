"use strict";
// HablaYa — Spanish fluency in 90 days. All data stays on the device (localStorage).
const KEY = "hablaya.v1";
const GOAL_DAYS = 90;
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const LEVEL_INFO = {
  A1: ["Principiante", "Beginner: you get by with key words and gestures.", "B1"],
  A2: ["Elemental", "Elementary: you handle simple, familiar exchanges.", "B1+"],
  B1: ["Intermedio", "Intermediate: you manage most everyday situations.", "B2"],
  B2: ["Intermedio alto", "Upper-intermediate: real conversations, with some effort.", "C1"],
  C1: ["Avanzado", "Advanced: flexible, natural Spanish. Now polish and speed.", "C1+"]
};
const TIPS = [
  ["80/20 vocabulary", "The 1,000 most common words make up roughly 80% of everyday speech. You're learning them in frequency order, so every word pays off immediately."],
  ["Spaced repetition", "Cards come back just before you'd forget them. It's the most efficient memory technique known, so trust the schedule and do your reviews daily."],
  ["Say it out loud", "Recognising a word isn't the same as producing it. Speaking cards build the retrieval speed that fluency needs. Mumbling counts!"],
  ["Comprehensible input", "Lots of listening and reading that you mostly understand is how your brain acquires grammar. That's why the daily story is there."],
  ["Shadowing", "Repeating a native line right after hearing it trains rhythm, linking and pronunciation all at once."],
  ["Chunks beat rules", "Fluent speakers reuse ready-made phrases ('lo que pasa es que…'). Learn the chunk and the grammar comes with it."],
  ["Use it today", "A word you use in real life the same day is far more likely to stick. That's what the missions are for."],
  ["Consistency > intensity", "30 minutes every day beats 3 hours on Sunday. Protect the streak and the hours add up."],
  ["Mistakes are data", "Pressing 'Otra vez' isn't failing. It tells the app exactly what to show you next."],
  ["Spanish-only time", "Couples who keep a daily Spanish-only window improve much faster. Start with 15 minutes at dinner."]
];

// ---------- Build cards ----------
const ALL = [], CARD = {};
let wi = 0;
BANDS_RAW.forEach((txt, band) => txt.trim().split("\n").forEach(line => {
  const [es, en, ex, exEn] = line.split("|").map(s => (s || "").trim());
  const c = { id: "w" + wi, type: "w", es, en, ex, exEn, band, rank: wi + 1 };
  wi++; ALL.push(c); CARD[c.id] = c;
}));
CHUNKS_RAW.trim().split("\n").forEach((line, i) => {
  const [es, en] = line.split("|").map(s => s.trim());
  const c = { id: "c" + i, type: "c", es, en, band: 7 };
  ALL.push(c); CARD[c.id] = c;
});
const WORDS = ALL.filter(c => c.type === "w");
const HN = (() => { let h = 0; for (let r = 1; r <= 8000; r++) h += 1 / r; return h; })();

// ---------- Utilities ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const pad = n => String(n).padStart(2, "0");
const keyOf = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const todayKey = () => keyOf(new Date());
const parseKey = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d, 12); };
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); };
const diffDays = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const stripAcc = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const norm = s => String(s).toLowerCase().replace(/[¿?¡!.,;:"«»()…—–]/g, " ").replace(/\s+/g, " ").trim();
const clean = s => String(s).replace(/^[—–-]\s{0,9}/, "").replace(/\s—/g, ", ");
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
const similarity = (a, b) => { a = stripAcc(norm(a)); b = stripAcc(norm(b)); if (!a || !b) return 0; return Math.max(0, 1 - lev(a, b) / Math.max(a.length, b.length)); };
const b64e = obj => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(obj)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64d = s => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))));
const appUrl = () => location.origin + location.pathname;

// ---------- Storage ----------
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.profiles) { d.partners = d.partners || {}; return d; } } catch (e) {}
  return { profiles: {}, active: null, partners: {} };
}
let DB = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { toast("Storage full or blocked. Export a backup in Settings."); } }
const P = () => DB.profiles[DB.active];
function D(p = P(), k = todayKey()) {
  if (!p.days[k]) p.days[k] = { rev: 0, neu: 0, story: 0, verbs: 0, verbsOk: 0, mission: false, note: "", secs: 0, xp: 0, solo: 0, done: false };
  return p.days[k];
}
function newProfile(name, partner) {
  const id = "p" + Date.now().toString(36);
  DB.profiles[id] = {
    id, name, partner, created: Date.now(), start: todayKey(), level: null, knownBands: 0,
    newPerDay: 15, goalMin: 30, why: "", stakes: "", remind: "19:30",
    cards: {}, days: {}, tests: [], storiesDone: {}, missionSwap: {}, settings: { rate: 0.95, voice: "" }, onboarded: false
  };
  DB.active = id; save(); return DB.profiles[id];
}

// ---------- Progress maths ----------
const dayNum = p => Math.max(1, diffDays(p.start, todayKey()) + 1);
const phaseOf = n => PHASES.find(ph => n >= ph.days[0] && n <= ph.days[1]) || PHASES[2];
const levelIdx = p => Math.max(0, LEVELS.indexOf(p.level || "A1"));
function dueList(p) { const t = todayKey(); return Object.keys(p.cards).filter(id => CARD[id] && p.cards[id].due <= t); }
const knownCount = p => Object.values(p.cards).filter(c => c.s === 2 && c.ivl >= 7).length;
const startedCount = p => Object.keys(p.cards).length;
function coverage(p) { let s = 0; for (const id in p.cards) { const c = CARD[id]; const st = p.cards[id]; if (c && c.type === "w" && st.s === 2 && st.ivl >= 4) s += 1 / c.rank; } return Math.min(99, Math.round(100 * s / HN)); }
let _order = null, _orderKb = -1;
function newOrder(p) {
  if (_order && _orderKb === p.knownBands) return _order;
  const kb = p.knownBands || 0;
  const words = WORDS.filter(c => c.band >= kb).map(c => c.id);
  const chunks = ALL.filter(c => c.type === "c").map(c => c.id);
  const out = []; let a = 0, b = 0;
  const every = kb <= 1 ? 4 : kb <= 4 ? 2 : 0, startAfter = kb <= 1 ? 30 : 0;
  while (a < words.length || b < chunks.length) {
    if (every === 0) { if (b < chunks.length) out.push(chunks[b++]); if (b < chunks.length) out.push(chunks[b++]); if (a < words.length) out.push(words[a++]); continue; }
    for (let k = 0; k < every && a < words.length; k++) out.push(words[a++]);
    if ((out.length >= startAfter || a >= words.length) && b < chunks.length) out.push(chunks[b++]);
  }
  _order = out; _orderKb = kb; return out;
}
function nextNew(p, n) { const out = []; for (const id of newOrder(p)) { if (!p.cards[id]) { out.push(id); if (out.length >= n) break; } } return out; }
function streak(p) {
  let k = todayKey(), s = 0;
  if (!(p.days[k] && p.days[k].done)) k = addDays(k, -1);
  while (p.days[k] && p.days[k].done) { s++; k = addDays(k, -1); }
  return s;
}
function bestStreak(p) { const ks = Object.keys(p.days).filter(k => p.days[k].done).sort(); let best = 0, cur = 0, prev = null; for (const k of ks) { cur = prev && diffDays(prev, k) === 1 ? cur + 1 : 1; best = Math.max(best, cur); prev = k; } return best; }
const weekStart = k => { const d = parseKey(k); const wd = (d.getDay() + 6) % 7; return addDays(k, -wd); };
function weekXP(p) { const ws = weekStart(todayKey()); let s = 0; for (let i = 0; i < 7; i++) s += (p.days[addDays(ws, i)] || {}).xp || 0; return Math.round(s); }
const totalMin = p => Math.round(Object.values(p.days).reduce((a, d) => a + (d.secs || 0) / 60 + (d.solo || 0), 0));
function addXP(n) { const d = D(); d.xp = (d.xp || 0) + n; }

function tasks(p = P()) {
  const d = D(p), due = dueList(p).length, more = nextNew(p, 1).length > 0;
  const story = storyOfDay(p), mission = missionOfDay(p);
  return [
    { k: "rev", icon: "cards", name: "Repaso", en: "Review", done: due === 0, sub: due ? `${due} cards due · ~${Math.max(1, Math.round(due * 0.15))} min` : (d.rev ? `${d.rev} reviewed ✓` : "Nothing due right now") },
    { k: "new", icon: "spark", name: "Palabras nuevas", en: "New words & phrases", done: d.neu >= p.newPerDay || !more, sub: `${Math.min(d.neu, p.newPerDay)} / ${p.newPerDay} learned today` },
    { k: "story", icon: "book", name: "Historia del día", en: "Listen, read & shadow", done: d.story >= 1, sub: `${story.title} · ${story.lvl}` },
    { k: "verbs", icon: "bolt", name: "Verbos", en: "12 conjugation reps", done: d.verbs >= 12, sub: `${Math.min(d.verbs, 12)} / 12 done` },
    { k: "mission", icon: "flag", name: "Misión real", en: "Use it in real life", done: !!d.mission, sub: mission }
  ];
}
function checkDayDone(p = P()) {
  const d = D(p);
  if (d.done) return;
  const n = tasks(p).filter(t => t.done).length;
  if (n >= 4) { d.done = true; addXP(25); save(); UI.modal = { type: "complete" }; }
}
function storyOfDay(p) {
  const li = levelIdx(p);
  const allowed = { 0: ["A1", "A2"], 1: ["A1", "A2", "B1"], 2: ["A2", "B1", "B2"], 3: ["B1", "B2"], 4: ["B1", "B2"] }[li];
  const pool = STORIES.filter(s => allowed.includes(s.lvl));
  const notDone = pool.filter(s => !p.storiesDone[s.id]);
  const list = notDone.length ? notDone : pool;
  return list[(dayNum(p) - 1) % list.length];
}
function missionOfDay(p) {
  const n = dayNum(p), ph = phaseOf(n).n, list = MISSIONS[ph];
  const off = p.missionSwap[todayKey()] || 0;
  return list[(n - 1 + off) % list.length];
}

// ---------- Dictionary for tap-to-translate ----------
const DICT = {}, VFORMS = {};
for (const c of WORDS) for (const part of c.es.split(" / ")) { const k = norm(part); (DICT[k] = DICT[k] || []).push(c); }
for (const inf in VERB_DATA) for (const t in TENSES) {
  conjugate(inf, t).forEach((f, i) => { const k = norm(t === "perf" ? f.split(" ")[1] : f); if (!VFORMS[k]) VFORMS[k] = { inf, t, i }; });
}
function lookup(tok) {
  const k = norm(tok); if (!k) return null;
  if (DICT[k]) return { type: "word", cards: DICT[k] };
  if (VFORMS[k]) { const v = VFORMS[k]; return { type: "verb", ...v, card: (DICT[v.inf] || [])[0] }; }
  const base = k.replace(/(me|te|se|lo|la|le|nos|os|les|los|las)$/, "");
  if (base !== k && DICT[stripAcc(base)]) return { type: "word", cards: DICT[stripAcc(base)] };
  return null;
}

// ---------- Speech ----------
let VOICES = [];
function loadVoices() { try { VOICES = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); } catch (e) {} }
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice() {
  const p = P(); if (p && p.settings.voice) { const v = VOICES.find(v => v.voiceURI === p.settings.voice); if (v) return v; }
  const es = VOICES.filter(v => /es[-_]ES/i.test(v.lang));
  return es.find(v => /google/i.test(v.name)) || es.find(v => /premium|enhanced|mejorad|natural|neural/i.test(v.name)) ||
    es.find(v => /mónica|monica|lucía|lucia|elvira|álvaro|alvaro|jorge/i.test(v.name)) || es[0] || VOICES[0] || null;
}
let speakToken = 0, curUtt = null, ttsUnlocked = false, ttsWarned = false;
// iOS/Safari: audio must be "unlocked" inside a real tap before later (async) speech will play.
// Natural recorded audio (neural Castilian voice), packed per topic in /audio. Falls back to device TTS.
const SILENT = "data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA";
const player = new Audio(); player.preload = "auto";
let AIDX = null; const PACKS = {}, CLIPS = new Map();
fetch("audio/index.json?v=1").then(r => r.ok ? r.json() : null).then(j => { AIDX = j; }).catch(() => {});
function getPack(p) {
  return PACKS[p] || (PACKS[p] = fetch("audio/" + p + ".bin?v=1").then(r => { if (!r.ok) throw new Error("pack"); return r.arrayBuffer(); }).catch(e => { delete PACKS[p]; throw e; }));
}
function prefetchPacks(list) { list.forEach(p => { if (p) getPack(p).catch(() => {}); }); }
async function clipUrl(key) {
  if (CLIPS.has(key)) return CLIPS.get(key);
  const [p, o, l] = AIDX[key], buf = await getPack(p);
  const url = URL.createObjectURL(new Blob([buf.slice(o, o + l)], { type: "audio/mpeg" }));
  CLIPS.set(key, url); return url;
}
function unlockTTS() {
  if (ttsUnlocked) return;
  ttsUnlocked = true;
  try { player.src = SILENT; const pr = player.play(); if (pr) pr.catch(() => {}); } catch (e) {}
  if (!("speechSynthesis" in window)) return;
  try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; u.lang = "es-ES"; speechSynthesis.speak(u); } catch (e) {}
}
const clearPlaying = () => document.querySelectorAll(".playing").forEach(b => b.classList.remove("playing"));
async function playClip(key, rate, tok) {
  try { speechSynthesis.cancel(); } catch (e) {}
  player.pause();
  const url = await clipUrl(key);
  if (tok !== speakToken) return tok;
  player.src = url;
  player.playbackRate = Math.max(0.5, Math.min(1.5, (rate || (P() ? P().settings.rate : 0.95)) / 0.95));
  try { player.preservesPitch = true; } catch (e) {}
  await player.play();
  await new Promise(res => { const done = () => { player.onended = player.onpause = player.onerror = null; res(); }; player.onended = done; player.onpause = done; player.onerror = done; });
  if (tok === speakToken) clearPlaying();
  return tok;
}
function speak(text, rate) {
  const key = String(text).trim(), tok = ++speakToken;
  if (AIDX && AIDX[key]) return playClip(key, rate, tok).catch(() => tok === speakToken ? ttsSpeak(text, rate, tok) : tok);
  return ttsSpeak(text, rate, tok);
}
document.addEventListener("pointerdown", unlockTTS, true);
document.addEventListener("touchend", unlockTTS, true);
function ttsWarn() {
  if (ttsWarned) return; ttsWarned = true;
  toast(/iphone|ipad|ipod/i.test(navigator.userAgent) ? "No sound? Turn the volume up and switch off silent mode (the side switch)." : "No sound? Check your volume, then tap the speaker again.");
}
function ttsSpeak(text, rate, tok) {
  if (!("speechSynthesis" in window)) { ttsWarn(); clearPlaying(); return Promise.resolve(tok); }
  const synth = speechSynthesis;
  try { player.pause(); } catch (e) {}
  const busy = synth.speaking || synth.pending;
  if (busy) { try { synth.cancel(); } catch (e) {} }
  const words = clean(text);
  return new Promise(res => {
    let done = false;
    const finish = () => { if (done) return; done = true; clearPlaying(); res(tok); };
    const go = attempt => {
      if (tok !== speakToken) return finish();
      const u = new SpeechSynthesisUtterance(words);
      u.lang = "es-ES";
      const v = attempt === 0 ? pickVoice() : null; if (v) u.voice = v;
      u.rate = rate || (P() ? P().settings.rate : 0.95);
      let started = false;
      u.onstart = () => { started = true; };
      u.onend = () => { if (curUtt === u) curUtt = null; finish(); };
      u.onerror = e => {
        if (e.error === "interrupted" || e.error === "canceled") return finish();
        if (!started && attempt === 0) setTimeout(() => go(1), 150); else { ttsWarn(); finish(); }
      };
      curUtt = u; // keep a reference: Safari can garbage-collect a playing utterance
      try { synth.resume(); } catch (e) {}
      synth.speak(u);
      // Watchdog: if nothing started, retry once with the default voice, then warn.
      setTimeout(() => {
        if (started || done || tok !== speakToken) return;
        if (attempt === 0) { try { synth.cancel(); } catch (e) {} setTimeout(() => go(1), 150); }
        else { ttsWarn(); finish(); }
      }, 1800);
      // Safety net: some browsers never fire onend.
      setTimeout(finish, 2500 + words.length * 110 / (u.rate || 1));
    };
    if (busy) setTimeout(() => go(0), 150); else go(0);
  });
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen() {
  return new Promise((res, rej) => {
    if (!SR) return rej("unsupported");
    try { speechSynthesis.cancel(); } catch (e) {}
    const r = new SR(); r.lang = "es-ES"; r.interimResults = false; r.maxAlternatives = 3;
    let got = false;
    r.onresult = e => { got = true; res(Array.from(e.results[0]).map(a => a.transcript)); };
    r.onerror = e => { if (!got) rej(e.error || "error"); };
    r.onend = () => { if (!got) res([]); };
    try { r.start(); } catch (e) { rej("busy"); }
  });
}
async function micCheck(target, onDone) {
  UI.listening = true; render();
  try {
    const alts = await listen();
    let best = 0, heard = alts[0] || "";
    for (const a of alts) { const s = similarity(a, target); if (s > best) { best = s; heard = a; } }
    onDone({ heard, score: Math.round(best * 100) });
  } catch (e) {
    onDone({ error: e === "unsupported" ? "Speech recognition isn't available in this browser. Say it out loud anyway, then compare." : e === "not-allowed" ? "Microphone blocked. Allow mic access in your browser settings." : "Didn't catch that. Try again." });
  }
  UI.listening = false; render();
}

// ---------- UI state ----------
const UI = { tab: "today", overlay: null, modal: null, ob: "welcome", pop: null, listening: false, wordFilter: "", wordBand: "all" };
let SS = null, VS = null, ST = null, PL = null;

const IC = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  cards: '<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7"/><path d="M19 5.5a9 9 0 0 1 0 13"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-7 0-4.5-4-7.5-5-11-2.5 2-3.5 4.5-3 7-1.2-.5-2-1.7-2.3-3C6.3 10 5 12.5 5 15c0 4.3 3 7 7 7z"/>',
  share: '<path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 6 4.8"/>',
  swap: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'
};
const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`;

function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.classList.add("show"), 10);
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2600);
}

// ---------- Render root ----------
function render() {
  const app = $("#app");
  const p = P();
  let html;
  if (!p || !p.onboarded) html = PL ? renderPlacement() : renderOnboard();
  else if (UI.overlay === "srs") html = renderSRS();
  else if (UI.overlay === "verbs") html = renderVerbs();
  else if (UI.overlay === "story") html = renderStory();
  else if (UI.overlay === "placement") html = renderPlacement();
  else if (UI.overlay === "settings") html = renderSettings();
  else {
    const body = { today: renderToday, cards: renderCardsTab, stories: renderStoriesTab, verbs: renderVerbsTab, progress: renderProgress }[UI.tab]();
    html = `<main class="page">${body}</main>${renderNav()}`;
  }
  app.innerHTML = html + renderModal() + renderPop();
  const vi = $("#verbIn"); if (vi && !VS.checked) vi.focus({ preventScroll: true });
}
function renderNav() {
  const tabs = [["today", "home", "Hoy"], ["cards", "cards", "Tarjetas"], ["stories", "book", "Historias"], ["verbs", "bolt", "Verbos"], ["progress", "chart", "Progreso"]];
  return `<nav class="nav">${tabs.map(([k, ic, l]) => `<button class="${UI.tab === k ? "on" : ""}" data-a="tab" data-t="${k}">${icon(ic)}<span>${l}</span></button>`).join("")}</nav>`;
}
const topbar = (progress, label) => `<div class="topbar"><button class="iconbtn" data-a="closeOverlay" aria-label="Close">${icon("x")}</button><div class="bar"><i style="width:${Math.round(progress * 100)}%"></i></div><span class="muted small">${label || ""}</span></div>`;

// ---------- Onboarding ----------
function renderOnboard() {
  if (UI.ob === "welcome") {
    const others = Object.values(DB.profiles).filter(p => p.onboarded);
    return `<main class="page onb">
      <div class="hero">
        <div class="logo">¡H<span>a</span>bla<b>Ya</b>!</div>
        <h1>Fluent Spanish<br>in 90 days.</h1>
        <p class="lead">The most-used words first. Spaced repetition. Real stories, real speaking, real-life missions. And a partner who keeps you honest.</p>
      </div>
      <div class="pillars">
        <div><b>1</b><span>Find your exact level<br><em>5-minute test</em></span></div>
        <div><b>2</b><span>30 focused minutes a day<br><em>one simple plan</em></span></div>
        <div><b>3</b><span>Stay accountable<br><em>streaks + partner reports</em></span></div>
      </div>
      <button class="btn primary big" data-a="obStart">Empezar · Start</button>
      ${others.length ? `<div class="center small muted" style="margin-top:14px">Or continue as: ${others.map(o => `<button class="link" data-a="switchProfile" data-id="${o.id}">${esc(o.name)}</button>`).join(" · ")}</div>` : ""}
      <button class="link center block small" data-a="importOpen" style="margin-top:10px">Restore from a backup</button>
    </main>`;
  }
  if (UI.ob === "profile") {
    return `<main class="page onb">
      <h2>Let's set you up</h2>
      <p class="muted">Each of you creates a profile on your own phone. Everything is stored privately on the device.</p>
      <label class="fld">Your name<input id="obName" autocomplete="given-name" placeholder="e.g. Tom"></label>
      <label class="fld">Your partner's name <span class="muted">(for accountability)</span><input id="obPartner" placeholder="e.g. Laura"></label>
      <div class="fld">Daily time commitment
        <div class="chips" id="obGoal">${[15, 30, 45, 60].map(m => `<button class="chip ${m === 30 ? "on" : ""}" data-a="pickChip" data-group="obGoal" data-v="${m}">${m} min</button>`).join("")}</div>
      </div>
      <label class="fld">Why are you doing this? <span class="muted">(you'll see it every day)</span><textarea id="obWhy" rows="2" placeholder="e.g. To chat with our neighbours and feel at home here"></textarea></label>
      <label class="fld">The stakes <span class="muted">(what happens if you lose the week?)</span><input id="obStakes" placeholder="e.g. Loser of the week pays for tapas"></label>
      <label class="fld">Daily reminder time<input id="obRemind" type="time" value="19:30"></label>
      <button class="btn primary big" data-a="obSave">Next: level test →</button>
    </main>`;
  }
  return "";
}

// ---------- Placement test ----------
function startPlacement(retake) {
  prefetchPacks(["place", "w0", "w1", "w2"]);
  PL = { retake: !!retake, stage: "self", self: [], band: 0, items: [], bi: 0, bandScores: [], gi: 0, gOk: 0, gW: 0, gRun: 0, li: 0, lOk: 0, q: null, total: 0, done: 0 };
  if (retake) UI.overlay = "placement"; else savePL();
  render();
}
function bandItems(b) {
  const pool = WORDS.filter(c => c.band === b && (b > 0 || c.rank > 12) && !/ \/ /.test(c.es));
  return shuffle(pool).slice(0, 3).map(c => {
    const distract = shuffle(WORDS.filter(x => x.band === b && x.en !== c.en)).slice(0, 3).map(x => x.en);
    const opts = shuffle([c.en, ...distract]);
    return { kind: "vocab", es: c.es, opts, a: opts.indexOf(c.en) };
  });
}
function plQuestion() {
  if (PL.stage === "vocab") {
    if (!PL.items.length || PL.bi >= PL.items.length) { PL.items = bandItems(PL.band); PL.bi = 0; PL.bandOk = 0; }
    return PL.items[PL.bi];
  }
  if (PL.stage === "grammar") { const g = PLACEMENT_GRAMMAR[PL.gi]; const opts = PL.gOpts || (PL.gOpts = shuffle(g.opts)); return { kind: "grammar", q: g.q, en: g.en, opts, a: opts.indexOf(g.opts[g.a]), lvl: g.lvl }; }
  if (PL.stage === "listen") { const l = PLACEMENT_LISTEN[PL.li]; const opts = PL.lOpts || (PL.lOpts = shuffle(l.opts)); return { kind: "listen", es: l.es, opts, a: opts.indexOf(l.opts[l.a]) }; }
  return null;
}
function renderPlacement() {
  const totalEst = 2 + 21 + PLACEMENT_GRAMMAR.length + PLACEMENT_LISTEN.length;
  const prog = Math.min(1, PL.done / totalEst);
  const head = `<div class="topbar">${PL.retake ? `<button class="iconbtn" data-a="closeOverlay">${icon("x")}</button>` : `<span class="logo sm">¡HablaYa!</span>`}<div class="bar"><i style="width:${prog * 100}%"></i></div><span class="muted small">Level test</span></div>`;
  if (PL.stage === "self") {
    const qs = [
      ["How well can you hold a conversation in Spanish?", ["Barely", "Basic phrases", "Simple chats", "Most topics", "Easily"]],
      ["When Spaniards talk among themselves, how much do you understand?", ["Almost nothing", "A few words", "The gist", "Most of it", "Nearly all"]]
    ];
    const i = PL.self.length, q = qs[i];
    return `<main class="page">${head}<div class="qwrap"><div class="eyebrow">About you · ${i + 1}/2</div><h2 class="q">${q[0]}</h2>
      <div class="opts">${q[1].map((o, k) => `<button class="opt" data-a="plSelf" data-v="${k}">${o}</button>`).join("")}</div></div></main>`;
  }
  if (PL.stage === "result") return renderPlacementResult(head);
  const q = plQuestion();
  const label = { vocab: `Vocabulary · frequency band ${PL.band + 1} of 7`, grammar: `Grammar · ${PL.gi + 1}/${PLACEMENT_GRAMMAR.length}`, listen: `Listening · ${PL.li + 1}/${PLACEMENT_LISTEN.length}` }[PL.stage];
  let prompt = "";
  if (q.kind === "vocab") prompt = `<h2 class="q es">${esc(q.es)} <button class="iconbtn soft" data-a="say" data-t="${esc(q.es)}">${icon("sound")}</button></h2><p class="muted">What does it mean?</p>`;
  if (q.kind === "grammar") prompt = `<h2 class="q es">${esc(q.q)}</h2><p class="muted">Pick the word that fits.</p>`;
  if (q.kind === "listen") prompt = `<button class="bigplay" data-a="say" data-t="${esc(q.es)}">${icon("sound")}<span>Play again</span></button><p class="muted center">What did you hear?</p>`;
  return `<main class="page">${head}<div class="qwrap"><div class="eyebrow">${label}</div>${prompt}
    <div class="opts">${q.opts.map((o, k) => `<button class="opt" data-a="plAns" data-v="${k}">${esc(o)}</button>`).join("")}
    <button class="opt ghost" data-a="plAns" data-v="-1">No lo sé · I don't know</button></div>
    <p class="small muted center">Don't guess. "No lo sé" gives the most accurate result.</p></div></main>`;
}
function savePL() { if (PL && !PL.retake) { DB.pl = PL; save(); } }
function plAnswer(v) {
  const q = plQuestion(); const ok = v === q.a; PL.done++;
  if (PL.stage === "vocab") {
    if (ok) PL.bandOk++;
    PL.bi++;
    if (PL.bi >= PL.items.length) {
      PL.bandScores[PL.band] = PL.bandOk;
      const prev = PL.band > 0 ? PL.bandScores[PL.band - 1] : 3;
      const stop = PL.bandOk === 0 || (PL.bandOk <= 1 && prev <= 1);
      PL.band++; PL.items = [];
      if (stop || PL.band >= 7) { PL.done += (7 - PL.band) * 3; PL.stage = "grammar"; }
    }
  } else if (PL.stage === "grammar") {
    const g = PLACEMENT_GRAMMAR[PL.gi];
    if (ok) { PL.gOk++; PL.gW += 1 + LEVELS.indexOf(g.lvl) * 0.5; PL.gRun = 0; } else PL.gRun++;
    PL.gi++; PL.gOpts = null;
    if (PL.gi >= PLACEMENT_GRAMMAR.length || PL.gRun >= 4) { PL.done += PLACEMENT_GRAMMAR.length - PL.gi; PL.stage = "listen"; }
  } else if (PL.stage === "listen") {
    if (ok) PL.lOk++;
    PL.li++; PL.lOpts = null;
    if (PL.li >= PLACEMENT_LISTEN.length) finishPlacement();
  }
  savePL();
  render();
  if (PL && PL.stage === "listen") speak(PLACEMENT_LISTEN[PL.li].es);
}
function finishPlacement() {
  let kb = 0; for (let b = 0; b < 7; b++) { if ((PL.bandScores[b] || 0) >= 2) kb++; else break; }
  const gMax = PLACEMENT_GRAMMAR.reduce((a, g) => a + 1 + LEVELS.indexOf(g.lvl) * 0.5, 0);
  const vocab = kb / 7, gram = PL.gW / gMax, lis = PL.lOk / PLACEMENT_LISTEN.length, self = (PL.self[0] + PL.self[1]) / 8;
  const c = 0.4 * vocab + 0.35 * gram + 0.15 * lis + 0.1 * self;
  let li = c < 0.18 ? 0 : c < 0.38 ? 1 : c < 0.58 ? 2 : c < 0.78 ? 3 : 4;
  const gramCap = gram < 0.2 ? 1 : gram < 0.45 ? 2 : gram < 0.7 ? 3 : 4; // grammar keeps the level honest
  li = Math.min(li, Math.max(gramCap, kb >= 3 ? 1 : 0));
  const level = LEVELS[li];
  PL.result = { kb, level, score: Math.round(c * 100), vocab: Math.round(vocab * 100), gram: Math.round(gram * 100), lis: Math.round(lis * 100) };
  PL.stage = "result";
}
function renderPlacementResult(head) {
  const r = PL.result, info = LEVEL_INFO[r.level], words = r.kb ? WORDS.filter(c => c.band < r.kb).length : 0;
  const npd = { A1: 12, A2: 15, B1: 18, B2: 20, C1: 20 }[r.level];
  return `<main class="page">${head}<div class="result">
    <div class="eyebrow">Your level</div>
    <div class="cefr">${r.level}</div>
    <h2>${info[0]}</h2><p class="muted">${info[1]}</p>
    <div class="meters">
      ${meter("Vocabulary", r.vocab)}${meter("Grammar", r.gram)}${meter("Listening", r.lis)}
    </div>
    <div class="card plan">
      <h3>Your 90-day plan</h3>
      <ul>
        <li>${words ? `<b>${words} words</b> you already know are skipped (we'll quietly double-check them over the next weeks).` : "You'll start from the 100 most common words, the ones you hear every minute."}</li>
        <li><b>${npd} new words &amp; phrases a day</b>, in frequency order, mixed with everyday chunks.</li>
        <li>Verb focus: <b>${Object.values(TENSES).filter(t => t.lvl <= Math.max(1, LEVELS.indexOf(r.level))).map(t => t.name).join(", ")}</b>.</li>
        <li>Target after 90 days: <b>${info[2]}</b>. We'll re-test on day 30, 60 and 90.</li>
      </ul>
    </div>
    <button class="btn primary big" data-a="plApply">${PL.retake ? "Save result" : "Start day 1 →"}</button>
  </div></main>`;
}
const meter = (l, v) => `<div class="meter"><span>${l}</span><div class="bar"><i style="width:${v}%"></i></div><b>${v}%</b></div>`;
function applyPlacement() {
  const p = P(), r = PL.result, t = todayKey();
  const prevKb = p.knownBands || 0;
  p.level = r.level; p.knownBands = Math.max(prevKb, r.kb);
  if (!PL.retake) p.newPerDay = { A1: 12, A2: 15, B1: 18, B2: 20, C1: 20 }[r.level];
  WORDS.filter(c => c.band < p.knownBands && !p.cards[c.id]).forEach(c => {
    const ivl = rnd(10, 30);
    p.cards[c.id] = { s: 2, ivl, ease: 2.5, reps: 2, lapses: 0, due: addDays(t, rnd(3, 45)), assumed: 1 };
  });
  p.tests.push({ date: t, level: r.level, score: r.score, kb: r.kb });
  p.onboarded = true; _order = null; delete DB.pl;
  PL = null; UI.overlay = null; UI.tab = "today"; save(); render();
  toast("¡Vamos! Day " + dayNum(p) + " starts now.");
}

// ---------- Today ----------
function greeting() { const h = new Date().getHours(); return h < 14 ? "Buenos días" : h < 21 ? "Buenas tardes" : "Buenas noches"; }
function partnerData(p) {
  const local = Object.values(DB.profiles).find(o => o.id !== p.id && o.onboarded && p.partner && o.name.toLowerCase() === p.partner.toLowerCase());
  if (local) return { live: true, n: local.name, d: dayNum(local), st: streak(local), lv: local.level, w: knownCount(local), wx: weekXP(local), td: !!D(local).done, tk: tasks(local).filter(t => t.done).length, t: Date.now(), k: todayKey() };
  const key = (p.partner || "").toLowerCase();
  let r = DB.partners[key];
  if (!r) { const all = Object.values(DB.partners).filter(x => x.n.toLowerCase() !== p.name.toLowerCase()); if (all.length === 1) r = all[0]; }
  if (!r) return null;
  const fresh = r.k === todayKey();
  const sameWeek = weekStart(r.k) === weekStart(todayKey());
  return { ...r, td: fresh ? r.td : false, tk: fresh ? r.tk : 0, wx: sameWeek ? r.wx : 0, stale: !fresh };
}
function ago(ts) { const m = Math.round((Date.now() - ts) / 60000); if (m < 2) return "just now"; if (m < 60) return m + " min ago"; const h = Math.round(m / 60); if (h < 24) return h + "h ago"; return Math.round(h / 24) + "d ago"; }
function renderToday() {
  const p = P(), d = D(p), n = dayNum(p), ph = phaseOf(n), ts = tasks(p), done = ts.filter(t => t.done).length;
  const next = ts.find(t => !t.done);
  const st = streak(p), mins = Math.round(d.secs / 60 + d.solo);
  const pd = partnerData(p);
  const tip = TIPS[(n - 1) % TIPS.length];
  const late = new Date().getHours() >= 20 && !d.done;
  const R = 52, C = 2 * Math.PI * R;
  const ring = `<svg viewBox="0 0 120 120" class="ring"><circle cx="60" cy="60" r="${R}" class="track"/><circle cx="60" cy="60" r="${R}" class="fill" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - Math.min(1, done / 4))}"/></svg>`;
  return `
  <header class="head">
    <div><div class="eyebrow">${greeting()}, ${esc(p.name)}</div><h1 class="title">Día ${Math.min(n, GOAL_DAYS)}<span class="muted">/${GOAL_DAYS}</span></h1>
      <div class="phase">${ph.name} · ${ph.en}${n > GOAL_DAYS ? " · keep going!" : ""}</div></div>
    <div class="streak ${st ? "hot" : ""}">${icon("flame")}<b>${st}</b><span>racha</span></div>
  </header>
  ${late ? `<div class="banner warn">${icon("clock")} It's getting late: ${4 - Math.min(4, done)} task${4 - done === 1 ? "" : "s"} left to keep your streak alive.</div>` : ""}
  ${!UI.isStandalone ? `<button class="banner" data-a="installHelp">📲 Put HablaYa on your home screen: tap for 10-second instructions</button>` : ""}
  <section class="hero-card ${d.done ? "complete" : ""}">
    <div class="ringwrap">${ring}<div class="ringlabel"><b>${done}</b><span>/5</span></div></div>
    <div class="hero-text">
      ${d.done ? `<h2>¡Día completado!</h2><p>Brilliant. ${mins} min today. Send ${esc(p.partner || "your partner")} your report.</p><button class="btn primary" data-a="share">${icon("share")} Send report</button>`
      : `<h2>${next ? next.name : "Casi"}</h2><p>${next ? next.en + " · " + esc(next.sub) : ""}</p><button class="btn primary" data-a="go" data-k="${next ? next.k : "rev"}">${done ? "Continuar" : "Empezar"} →</button>`}
      <div class="small muted" style="margin-top:8px">${mins} / ${p.goalMin} min · ${Math.round(d.xp)} XP today</div>
    </div>
  </section>
  <section class="tasks">
    ${ts.map(t => `<button class="task ${t.done ? "done" : ""}" data-a="go" data-k="${t.k}">
      <span class="tic">${t.done ? icon("check") : icon(t.icon)}</span>
      <span class="tx"><b>${t.name}</b><small>${t.k === "mission" ? "Real-life mission" : esc(t.sub)}</small></span><span class="chev">›</span></button>`).join("")}
  </section>
  <section class="card mission" id="mission">
    <div class="eyebrow">${icon("flag")} Misión de hoy</div>
    <p class="mtext">${esc(missionOfDay(p))}</p>
    ${d.mission ? `<div class="okline">${icon("check")} Done${d.note ? ": “" + esc(d.note) + "”" : ""}</div>` :
      `<input id="mNote" placeholder="How did it go? (optional, one line)"><div class="row"><button class="btn ghost" data-a="swapMission">${icon("swap")} Another</button><button class="btn primary" data-a="missionDone">${icon("check")} I did it</button></div>`}
  </section>
  <section class="card solo">
    <div><div class="eyebrow">${icon("users")} Solo español</div><p class="small">Spanish-only time together. No English allowed. Every minute counts toward your goal.</p></div>
    ${p.soloStart ? `<button class="btn red" data-a="soloStop">Stop · <span id="soloT">${Math.floor((Date.now() - p.soloStart) / 60000)} min</span></button>` : `<button class="btn" data-a="soloStart">Start timer</button>`}
    ${d.solo ? `<div class="small muted">${d.solo} min today</div>` : ""}
  </section>
  ${renderPartnerCard(p, pd)}
  <section class="card tip"><div class="eyebrow">Why this works</div><b>${tip[0]}</b><p>${tip[1]}</p></section>
  ${p.why ? `<section class="why">“${esc(p.why)}”</section>` : ""}`;
}
function renderPartnerCard(p, pd) {
  const pn = esc(p.partner || "your partner");
  if (!pd) return `<section class="card partner"><div class="eyebrow">${icon("users")} Accountability</div>
    <p>Send ${pn} your daily report on WhatsApp. When they send theirs back and you tap the link, their progress appears here, and the weekly challenge starts.</p>
    <button class="btn primary" data-a="share">${icon("share")} Send my report</button><button class="btn ghost" data-a="pasteReport" style="margin-top:8px">Paste their report</button></section>`;
  const me = weekXP(p), them = Math.round(pd.wx || 0);
  const lead = me === them ? "It's a tie this week" : me > them ? "You're winning this week" : `${esc(pd.n)} is ahead this week`;
  const max = Math.max(me, them, 1);
  return `<section class="card partner">
    <div class="eyebrow">${icon("users")} You vs ${esc(pd.n)} · this week</div>
    <div class="vs"><div><span>You</span><div class="bar me"><i style="width:${me / max * 100}%"></i></div><b>${me}</b></div>
    <div><span>${esc(pd.n)}</span><div class="bar them"><i style="width:${them / max * 100}%"></i></div><b>${them}</b></div></div>
    <p class="small"><b>${lead}.</b> ${p.stakes ? "Stakes: " + esc(p.stakes) : ""}</p>
    <div class="pstat">${pd.td ? `✅ ${esc(pd.n)} finished today` : pd.stale ? `⏳ No report from ${esc(pd.n)} today yet` : `⏳ ${esc(pd.n)}: ${pd.tk}/5 tasks today`} · 🔥 ${pd.st} · ${pd.live ? "same device" : "updated " + ago(pd.t)}</div>
    <div class="row"><button class="btn" data-a="share" style="flex:1">${icon("share")} Send mine</button><button class="btn ghost" data-a="pasteReport" style="flex:1">Paste theirs</button></div>
  </section>`;
}
function soloStart() { P().soloStart = Date.now(); save(); render(); }
function soloStop() {
  const p = P(), m = Math.min(240, Math.round((Date.now() - p.soloStart) / 60000)); p.soloStart = null;
  const d = D(p); d.solo += m; addXP(m); save(); toast(m ? `¡Muy bien! +${m} min de solo español` : "Under a minute, not counted."); render();
}

// ---------- SRS session ----------
function pickMode(c, st) {
  if (!st || st.reps < 2) return "recog";
  const r = Math.random(), prodP = c.type === "c" ? 0.6 : 0.45;
  return r < prodP ? "produce" : r < prodP + 0.3 ? "recog" : "listen";
}
function startSRS(kind, extra) {
  const p = P(), t = todayKey();
  let queue = [];
  if (kind === "review") {
    queue = dueList(p).sort((a, b) => (p.cards[a].due < p.cards[b].due ? -1 : 1)).slice(0, 200)
      .map(id => ({ id, mode: p.cards[id].s === 1 ? "recog" : pickMode(CARD[id], p.cards[id]) }));
    queue = shuffle(queue.slice(0, 60)).concat(queue.slice(60));
    if (!queue.length) { toast("Nothing due. ¡Al día!"); return; }
  } else if (kind === "new") {
    const n = extra || Math.max(0, p.newPerDay - D(p).neu) || 5;
    queue = nextNew(p, n).map(id => ({ id, mode: "intro" }));
    if (!queue.length) { toast("You've unlocked every card. ¡Increíble!"); return; }
  } else if (kind === "practice" || kind === "listen") {
    const ids = Object.keys(p.cards).filter(id => CARD[id] && p.cards[id].s === 2 && !p.cards[id].assumed);
    const pool = ids.length >= 8 ? ids : Object.keys(p.cards).filter(id => CARD[id]);
    if (!pool.length) { toast("Learn a few words first."); return; }
    queue = shuffle(pool).slice(0, 15).map(id => ({ id, mode: kind === "listen" ? "listen" : "produce" }));
  }
  SS = { kind, queue, i: 0, revealed: false, total: 0, correct: 0, counted: new Set(), heard: null, startXP: D(p).xp, t };
  UI.overlay = "srs"; render(); autoSpeak();
}
function autoSpeak() {
  if (!SS || SS.i >= SS.queue.length) return;
  const it = SS.queue[SS.i], c = CARD[it.id];
  if (it.mode === "intro" || it.mode === "recog" || it.mode === "listen") speak(c.es);
}
function intervalLabel(c, g) {
  if (!c || c.s !== 2) return ["<1m", "<5m", c && c.step >= 1 ? "1d" : "<10m", "3d"][g];
  if (g === 0) return "<5m";
  const ivl = g === 1 ? Math.max(1, Math.round(c.ivl * 1.2)) : g === 2 ? Math.max(c.ivl + 1, Math.round(c.ivl * c.ease)) : Math.max(c.ivl + 2, Math.round(c.ivl * c.ease * 1.3));
  return ivl < 30 ? ivl + "d" : ivl < 365 ? Math.round(ivl / 30) + "mo" : Math.round(ivl / 365) + "y";
}
function renderSRS() {
  const s = SS;
  if (s.i >= s.queue.length) return renderSRSDone();
  const it = s.queue[s.i], c = CARD[it.id], st = P().cards[it.id];
  const prog = s.i / s.queue.length;
  const kindLabel = { review: "Repaso", new: "Nuevas", practice: "Habla", listen: "Escucha" }[s.kind];
  const tag = c.type === "c" ? "FRASE" : "PALABRA";
  const example = c.ex ? `<button class="example" data-a="say" data-t="${esc(c.ex)}">${icon("sound")}<span><b>${esc(c.ex)}</b><small>${esc(c.exEn)}</small></span></button>` : "";
  const heard = s.heard ? (s.heard.error ? `<div class="heard bad">${esc(s.heard.error)}</div>` :
    `<div class="heard ${s.heard.score >= 85 ? "good" : s.heard.score >= 60 ? "ok" : "bad"}">You said: “${esc(s.heard.heard || "…")}” · <b>${s.heard.score}%</b> match</div>`) : "";
  const micBtn = (target) => `<button class="mic ${UI.listening ? "on" : ""}" data-a="mic" data-t="${esc(target)}">${icon("mic")}<span>${UI.listening ? "Listening…" : "Say it"}</span></button>`;
  const grades = s.kind === "practice" || s.kind === "listen"
    ? `<div class="grades two"><button class="g0" data-a="grade" data-g="0">Missed it</button><button class="g2" data-a="grade" data-g="2">Got it</button></div>`
    : `<div class="grades">${["Otra vez", "Difícil", "Bien", "Fácil"].map((l, g) => `<button class="g${g} ${s.heard && !s.heard.error && ((g === 2 && s.heard.score >= 85) || (g === 1 && s.heard.score >= 60 && s.heard.score < 85) || (g === 0 && s.heard.score < 60)) ? "suggest" : ""}" data-a="grade" data-g="${g}"><b>${l}</b><small>${intervalLabel(st, g)}</small></button>`).join("")}</div>`;
  let body = "";
  if (it.mode === "intro") {
    body = `<div class="flash"><span class="tag new">NUEVA ${tag}</span>
      <div class="es big">${esc(c.es)} <button class="iconbtn soft" data-a="say" data-t="${esc(c.es)}">${icon("sound")}</button></div>
      <div class="en">${esc(c.en)}</div>${example}
      <p class="small muted center">Say it out loud twice, ideally the whole example sentence.</p>
      ${micBtn(c.ex || c.es)}${heard}</div>
      <div class="actions"><button class="btn primary big" data-a="introGot">¡Lo tengo! →</button></div>`;
  } else if (it.mode === "recog") {
    body = `<div class="flash"><span class="tag">${tag} · ¿Qué significa?</span>
      <div class="es big">${esc(c.es)} <button class="iconbtn soft" data-a="say" data-t="${esc(c.es)}">${icon("sound")}</button></div>
      ${s.revealed ? `<div class="en">${esc(c.en)}</div>${example}` : `<p class="muted center">Think of the meaning, then reveal.</p>`}</div>
      <div class="actions">${s.revealed ? grades : `<button class="btn primary big" data-a="reveal">Mostrar respuesta</button>`}</div>`;
  } else if (it.mode === "listen") {
    body = `<div class="flash"><span class="tag">ESCUCHA · What did you hear?</span>
      <button class="bigplay" data-a="say" data-t="${esc(c.es)}">${icon("sound")}<span>Play again</span></button>
      <button class="link small" data-a="sayslow" data-t="${esc(c.es)}">🐢 slower</button>
      ${s.revealed ? `<div class="es">${esc(c.es)}</div><div class="en">${esc(c.en)}</div>${example}` : ""}</div>
      <div class="actions">${s.revealed ? grades : `<button class="btn primary big" data-a="reveal">Mostrar</button>`}</div>`;
  } else {
    body = `<div class="flash"><span class="tag prod">HABLA · Say it in Spanish</span>
      <div class="en big">${esc(c.en)}</div>
      ${s.revealed ? `<div class="es">${esc(c.es)} <button class="iconbtn soft" data-a="say" data-t="${esc(c.es)}">${icon("sound")}</button></div>${example}` : `<p class="muted center">Say it out loud first. Then check.</p>`}
      ${micBtn(c.es)}${heard}</div>
      <div class="actions">${s.revealed ? grades : `<button class="btn primary big" data-a="reveal">Mostrar respuesta</button>`}</div>`;
  }
  return `<main class="page session">${topbar(prog, kindLabel + " · " + (s.queue.length - s.i) + " left")}${body}</main>`;
}
function renderSRSDone() {
  const s = SS, acc = s.total ? Math.round(100 * s.correct / s.total) : 100, xp = Math.round(D().xp - s.startXP);
  const t = tasks(), next = t.find(x => !x.done);
  return `<main class="page session"><div class="done-screen">
    <div class="big-emoji">🎉</div><h2>¡Hecho!</h2>
    <div class="statrow"><div><b>${s.total}</b><span>answers</span></div><div><b>${acc}%</b><span>accuracy</span></div><div><b>+${xp}</b><span>XP</span></div></div>
    ${s.kind === "new" ? `<button class="btn ghost" data-a="moreNew">+5 more new words</button>` : ""}
    ${next ? `<button class="btn primary big" data-a="go" data-k="${next.k}">Next: ${next.name} →</button>` : ""}
    <button class="btn ghost" data-a="closeOverlay">Back to today</button></div></main>`;
}
function grade(g) {
  const s = SS, it = s.queue[s.i], p = P(), t = todayKey();
  s.total++; if (g >= 2) s.correct++;
  if (s.kind === "practice" || s.kind === "listen") addXP(g >= 2 ? 2 : 1);
  else {
    const c = p.cards[it.id];
    if (c.s === 1) {
      if (g === 0) { c.step = 0; reinsert(it.id, 3, "recog"); }
      else if (g === 1) reinsert(it.id, 4, c.step >= 1 ? "produce" : "recog");
      else if (g === 2) { c.step = (c.step || 0) + 1; if (c.step >= 2) graduate(c, 1, t); else reinsert(it.id, 6, "produce"); }
      else graduate(c, 3, t);
    } else {
      c.reps = (c.reps || 0) + 1; delete c.assumed;
      if (g === 0) { c.lapses = (c.lapses || 0) + 1; c.ease = Math.max(1.3, c.ease - 0.2); c.s = 1; c.step = 0; c.ivl = 1; c.due = t; reinsert(it.id, 4, "recog"); }
      else {
        if (g === 1) { c.ivl = Math.max(1, Math.round(c.ivl * 1.2)); c.ease = Math.max(1.3, c.ease - 0.15); }
        else if (g === 2) c.ivl = Math.max(c.ivl + 1, Math.round(c.ivl * c.ease));
        else { c.ivl = Math.max(c.ivl + 2, Math.round(c.ivl * c.ease * 1.3)); c.ease += 0.15; }
        const f = c.ivl > 3 ? Math.round(c.ivl * (0.95 + Math.random() * 0.1)) : c.ivl;
        c.due = addDays(t, f);
      }
      if (!s.counted.has(it.id)) { s.counted.add(it.id); D().rev++; addXP(2); }
    }
    c.last = t;
  }
  s.i++; s.revealed = false; s.heard = null; save();
  if (s.i >= s.queue.length) checkDayDone();
  render(); autoSpeak();
}
function graduate(c, ivl, t) { c.s = 2; c.ivl = ivl; c.reps = (c.reps || 0) + 1; c.step = 0; c.due = addDays(t, ivl); }
function reinsert(id, off, mode) { const s = SS; s.queue.splice(Math.min(s.i + 1 + off, s.queue.length), 0, { id, mode }); }
function introGot() {
  const s = SS, it = s.queue[s.i], p = P(), t = todayKey();
  if (!p.cards[it.id]) { p.cards[it.id] = { s: 1, step: 0, ease: 2.5, ivl: 0, reps: 0, lapses: 0, due: t, added: t }; D().neu++; addXP(5); }
  reinsert(it.id, 2, "recog");
  s.i++; s.heard = null; save(); render(); autoSpeak();
}

// ---------- Verbs ----------
function allowedTenses(p) { const li = Math.max(1, levelIdx(p)); return Object.keys(TENSES).filter(k => TENSES[k].lvl <= li); }
function startVerbs(focus) {
  const p = P(), tenses = focus ? [focus] : allowedTenses(p);
  const items = [];
  for (let i = 0; i < 12; i++) {
    const inf = VERB_ORDER[Math.floor(Math.pow(Math.random(), 1.7) * VERB_ORDER.length)];
    items.push({ inf, t: tenses[Math.floor(Math.random() * tenses.length)], i: rnd(0, 5) });
  }
  VS = { items, i: 0, checked: null, input: "", ok: 0, focus };
  prefetchPacks([...new Set(items.map(x => "v_" + x.inf))]);
  UI.overlay = "verbs"; render();
}
function renderVerbs() {
  const v = VS;
  if (v.i >= v.items.length) {
    return `<main class="page session"><div class="done-screen"><div class="big-emoji">💪</div><h2>${v.ok}/${v.items.length} correct</h2>
      <p class="muted">${v.ok >= 10 ? "¡Fenomenal! These forms are becoming automatic." : "Say each form out loud next time: speed comes from repetition."}</p>
      <button class="btn ghost" data-a="verbsAgain">12 more</button>
      <button class="btn primary big" data-a="nextTask">Continuar →</button></div></main>`;
  }
  const it = v.items[v.i], T = TENSES[it.t], forms = conjugate(it.inf, it.t), ans = forms[it.i];
  let res = "";
  if (v.checked) {
    res = `<div class="verdict ${v.checked}">${v.checked === "ok" ? "✅ ¡Correcto!" : v.checked === "acc" ? "✅ Correct: just watch the accent" : "❌ Not quite"}: <b>${PERSONS[it.i].split(" ")[0]} ${esc(ans)}</b></div>
      <table class="conj">${forms.map((f, k) => `<tr class="${k === it.i ? "hl" : ""}"><td>${PERSONS[k]}</td><td>${esc(f)}</td></tr>`).join("")}</table>
      <p class="small muted">${esc(T.tip)}</p>`;
  }
  return `<main class="page session">${topbar(v.i / v.items.length, "Verbos · " + (v.i + 1) + "/" + v.items.length)}
    <div class="flash verb">
      <span class="tag">${T.name}</span><div class="small muted">${T.en} · <i>${T.cue}</i></div>
      <div class="es big">${it.inf} <span class="muted small">(${VERB_DATA[it.inf].en})</span></div>
      <div class="person">${PERSONS[it.i]}</div>
      <form data-submit="verbCheck" onsubmit="return false"><input id="verbIn" value="${esc(v.input)}" ${v.checked ? "disabled" : ""} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="es" placeholder="type the form…"></form>
      ${v.checked ? "" : `<div class="acc">${["á", "é", "í", "ó", "ú", "ñ"].map(a => `<button data-a="accent" data-v="${a}">${a}</button>`).join("")}</div>`}
      ${res}
    </div>
    <div class="actions">${v.checked ? `<button class="btn primary big" data-a="verbNext">Siguiente →</button>` : `<button class="btn primary big" data-a="verbCheck">Comprobar</button><button class="link small" data-a="verbSkip">Show me</button>`}</div></main>`;
}
function verbCheck(skip) {
  const v = VS, it = v.items[v.i], ans = conjugate(it.inf, it.t)[it.i];
  const inp = ($("#verbIn") || {}).value || v.input || "";
  v.input = inp;
  const a = norm(inp).replace(/^(yo|tú|tu|él|el|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes) /, ""), b = norm(ans);
  v.checked = skip ? "bad" : a === b ? "ok" : stripAcc(a) === stripAcc(b) ? "acc" : "bad";
  const d = D(); d.verbs++; if (v.checked !== "bad") { v.ok++; d.verbsOk++; addXP(2); } else addXP(0.5);
  save(); speak(ans); render();
}

// ---------- Stories ----------
function openStory(id) {
  prefetchPacks([id]); ST = { id, showEn: false, en: {}, q: -1, qa: [], playing: false, cur: -1, scores: {} }; UI.overlay = "story"; render(); }
function renderStory() {
  const s = STORIES.find(x => x.id === ST.id);
  if (ST.q >= 0) {
    if (ST.q >= s.qs.length) {
      const ok = ST.qa.filter(Boolean).length;
      return `<main class="page session"><div class="done-screen"><div class="big-emoji">📖</div><h2>${ok}/${s.qs.length} questions right</h2>
        <p class="muted">Tip: replay the story tomorrow without the translation. Re-listening is where comprehension grows.</p>
        <button class="btn primary big" data-a="storyFinish">Finish story ✓</button></div></main>`;
    }
    const q = s.qs[ST.q], ans = ST.qa[ST.q];
    return `<main class="page session">${topbar((ST.q) / s.qs.length, "Comprensión")}
      <div class="qwrap"><h2 class="q es">${esc(q[0])}</h2>
      <div class="opts">${q[1].map((o, k) => `<button class="opt ${ans !== undefined ? (k === q[2] ? "right" : "") : ""}" data-a="storyAns" data-v="${k}" ${ans !== undefined ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
      ${ans !== undefined ? `<p class="center">${ans ? "✅ ¡Eso es!" : "❌ Not this time"}</p><button class="btn primary big" data-a="storyNextQ">Siguiente →</button>` : ""}</div></main>`;
  }
  const lines = s.lines.map((l, i) => {
    const toks = l[0].split(/\s+/).map(w => `<span class="tk" data-a="word" data-w="${esc(w)}">${esc(w)}</span>`).join(" ");
    const sc = ST.scores[i];
    return `<div class="line ${ST.cur === i ? "cur" : ""}">
      <div class="ltext">${toks}</div>
      ${(ST.showEn || ST.en[i]) ? `<div class="len">${esc(l[1])}</div>` : ""}
      <div class="lbtns"><button data-a="say" data-t="${esc(l[0])}">${icon("play")}</button>
      <button data-a="shadow" data-i="${i}" class="${UI.listening && ST.shadowI === i ? "on" : ""}">${icon("mic")}</button>
      <button data-a="lineEn" data-i="${i}" class="txt">EN</button>
      ${sc ? `<span class="score ${sc.error ? "bad" : sc.score >= 85 ? "good" : sc.score >= 60 ? "ok" : "bad"}">${sc.error ? "–" : sc.score + "%"}</span>` : ""}</div></div>`;
  }).join("");
  return `<main class="page session story">
    <div class="topbar"><button class="iconbtn" data-a="closeOverlay">${icon("x")}</button><div class="stitle"><b>${esc(s.title)}</b><span class="lvl">${s.lvl}</span></div></div>
    <div class="storybar">
      <button class="btn ${ST.playing ? "red" : "primary"}" data-a="playAll">${ST.playing ? "■ Stop" : "▶ Listen to all"}</button>
      <button class="btn ghost" data-a="toggleEn">${ST.showEn ? "Hide" : "Show"} English</button>
      <button class="btn ghost" data-a="rate">${P().settings.rate <= 0.8 ? "🐢 Slow" : "🐇 Normal"}</button>
    </div>
    <p class="small muted">1) Listen without reading. 2) Read along, tap any word. 3) Shadow each line with 🎙: repeat it right after hearing it.</p>
    <div class="lines">${lines}</div>
    <button class="btn primary big" data-a="storyQs">Comprehension questions →</button>
  </main>`;
}
async function playAll() {
  if (ST.playing) { ST.playing = false; speakToken++; try { speechSynthesis.cancel(); player.pause(); } catch (e) {} ST.cur = -1; render(); return; }
  const s = STORIES.find(x => x.id === ST.id); ST.playing = true;
  for (let i = 0; i < s.lines.length; i++) {
    if (!ST || !ST.playing) return;
    ST.cur = i; render();
    const tok = await speak(s.lines[i][0]);
    if (!ST || !ST.playing || tok !== speakToken) return;
    await new Promise(r => setTimeout(r, 450));
  }
  if (ST) { ST.playing = false; ST.cur = -1; render(); }
}
function wordPop(w) {
  const r = lookup(w);
  let html;
  if (!r) html = `<div class="es">${esc(clean(w).replace(/[¿?¡!.,;:"«»]/g, ""))}</div><p class="muted">Not in your core list. Tap <b>EN</b> on the line for the translation.</p>`;
  else if (r.type === "word") html = r.cards.map(c => `<div class="es">${esc(c.es)} <button class="iconbtn soft" data-a="say" data-t="${esc(c.es)}">${icon("sound")}</button></div><div class="en">${esc(c.en)}</div><div class="small muted">#${c.rank} most common</div>
    ${P().cards[c.id] ? `<div class="small okline">${icon("check")} In your deck</div>` : `<button class="btn primary" data-a="addCard" data-id="${c.id}">+ Add to my deck</button>`}`).join("<hr>");
  else html = `<div class="es">${esc(norm(w))}</div><div class="en">${esc(r.inf)} (${esc(VERB_DATA[r.inf].en)})</div><div class="small muted">${PERSONS[r.i]} · ${TENSES[r.t].name}</div>
    ${r.card && !P().cards[r.card.id] ? `<button class="btn primary" data-a="addCard" data-id="${r.card.id}">+ Add “${esc(r.inf)}” to my deck</button>` : ""}`;
  UI.pop = html; render();
}
const renderPop = () => UI.pop ? `<div class="sheet-bg" data-a="closePop"></div><div class="sheet">${UI.pop}<button class="btn ghost" data-a="closePop">Close</button></div>` : "";

// ---------- Tabs ----------
function renderCardsTab() {
  const p = P(), due = dueList(p).length, newLeft = Math.max(0, p.newPerDay - D(p).neu);
  const f = norm(UI.wordFilter), band = UI.wordBand;
  let list = ALL.filter(c => (band === "all" || String(c.band) === band) && (!f || stripAcc(norm(c.es)).includes(stripAcc(f)) || norm(c.en).includes(f)));
  const total = list.length; list = list.slice(0, 120);
  const status = c => { const st = p.cards[c.id]; if (!st) return ["", "new"]; if (st.s === 2 && st.ivl >= 21) return ["mastered", "★"]; if (st.s === 2 && st.ivl >= 7) return ["known", "✓"]; return ["learning", "…"]; };
  return `<h1 class="title">Tarjetas</h1>
  <div class="grid2">
    <button class="tile" data-a="startSRS" data-k="review">${icon("cards")}<b>${due}</b><span>Review due</span></button>
    <button class="tile" data-a="startSRS" data-k="new">${icon("spark")}<b>${newLeft || "+5"}</b><span>Learn new</span></button>
    <button class="tile" data-a="startSRS" data-k="practice">${icon("mic")}<b>15</b><span>Speaking drill</span></button>
    <button class="tile" data-a="startSRS" data-k="listen">${icon("sound")}<b>15</b><span>Listening drill</span></button>
  </div>
  <div class="card">
    <div class="eyebrow">Your word bank · ${startedCount(p)} started · ${knownCount(p)} known</div>
    <input class="search" placeholder="Search Spanish or English…" value="${esc(UI.wordFilter)}" data-in="wordFilter">
    <div class="chips scroll">${["all", 0, 1, 2, 3, 4, 5, 6, 7].map(b => `<button class="chip ${String(b) === band ? "on" : ""}" data-a="band" data-b="${b}">${b === "all" ? "All" : b === 7 ? "Phrases" : "Band " + (b + 1)}</button>`).join("")}</div>
    ${band !== "all" && band !== "7" ? `<p class="small muted">${esc(BAND_TITLES[+band])}</p>` : ""}
    <div class="wlist">${list.map(c => { const [cls, lab] = status(c); return `<button class="wrow ${cls}" data-a="say" data-t="${esc(c.es)}"><span class="st">${lab}</span><span class="w"><b>${esc(c.es)}</b><small>${esc(c.en)}</small></span>${c.rank ? `<span class="rk">#${c.rank}</span>` : ""}</button>`; }).join("")}</div>
    ${total > 120 ? `<p class="small muted center">Showing 120 of ${total}. Search to narrow down.</p>` : ""}
  </div>`;
}
function renderStoriesTab() {
  const p = P(), today = storyOfDay(p);
  return `<h1 class="title">Historias</h1><p class="muted">Short stories set in everyday Spain. Listen first, then read, then shadow.</p>
  ${["A1", "A2", "B1", "B2"].map(l => `<div class="eyebrow mt">${l}</div>${STORIES.filter(s => s.lvl === l).map(s => `
    <button class="storyrow" data-a="openStory" data-id="${s.id}"><span class="lvl">${s.lvl}</span><span class="w"><b>${esc(s.title)}</b><small>${s.lines.length} lines${p.storiesDone[s.id] ? " · read " + p.storiesDone[s.id] + "×" : ""}</small></span>${s.id === today.id ? `<span class="pill">Today</span>` : p.storiesDone[s.id] ? icon("check", "okc") : ""}</button>`).join("")}`).join("")}`;
}
function renderVerbsTab() {
  const p = P(), allowed = allowedTenses(p);
  const sel = UI.refVerb || "tener", selT = UI.refTense || "pres";
  return `<h1 class="title">Verbos</h1><p class="muted">The ~40 verbs that carry most conversations. Drill them until they're automatic.</p>
  <button class="btn primary big" data-a="startVerbs">${icon("bolt")} Daily drill: 12 reps</button>
  <div class="eyebrow mt">Focus on one tense</div>
  <div class="tenses">${Object.entries(TENSES).map(([k, t]) => `<button class="tense ${allowed.includes(k) ? "" : "later"}" data-a="startVerbs" data-t="${k}"><b>${t.name}</b><small>${t.en}</small></button>`).join("")}</div>
  <div class="card"><div class="eyebrow">Conjugation reference</div>
    <div class="row"><select data-in="refVerb">${VERB_ORDER.map(v => `<option ${v === sel ? "selected" : ""}>${v}</option>`).join("")}</select>
    <select data-in="refTense">${Object.entries(TENSES).map(([k, t]) => `<option value="${k}" ${k === selT ? "selected" : ""}>${t.name}</option>`).join("")}</select></div>
    <table class="conj">${conjugate(sel, selT).map((f, k) => `<tr data-a="say" data-t="${esc(f)}"><td>${PERSONS[k]}</td><td>${esc(f)}</td></tr>`).join("")}</table>
    <p class="small muted">${esc(TENSES[selT].tip)}</p></div>`;
}
function renderProgress() {
  const p = P(), n = dayNum(p), st = streak(p), pd = partnerData(p);
  const t = todayKey(), cells = [];
  for (let i = 0; i < GOAL_DAYS; i++) {
    const k = addDays(p.start, i), d = p.days[k], fut = k > t;
    const lvl = !d ? 0 : d.done ? 3 : d.xp > 30 ? 2 : d.xp > 0 ? 1 : 0;
    cells.push(`<i class="c${lvl} ${k === t ? "today" : ""} ${fut ? "fut" : ""}" title="Day ${i + 1}"></i>`);
  }
  const last7 = []; for (let i = 6; i >= 0; i--) { const k = addDays(t, -i), d = p.days[k] || {}; last7.push({ k, m: Math.round((d.secs || 0) / 60 + (d.solo || 0)) }); }
  const mx = Math.max(p.goalMin, ...last7.map(x => x.m));
  const retestDue = [30, 60, 90].find(x => n >= x && !p.tests.some(tt => diffDays(p.start, tt.date) + 1 >= x));
  return `<div class="row between"><h1 class="title">Progreso</h1><button class="iconbtn" data-a="settings" aria-label="Settings">${icon("gear")}</button></div>
  <div class="card">
    <div class="row between"><div><div class="eyebrow">90-day plan</div><b>Día ${Math.min(n, 90)} · ${phaseOf(n).name}</b></div><div class="cefr sm">${p.level}</div></div>
    <div class="bar big"><i style="width:${Math.min(100, n / 90 * 100)}%"></i></div>
    <p class="small muted">${esc(phaseOf(n).goal)}</p>
    <div class="heat">${cells.join("")}</div>
    <div class="legend small muted"><i class="c0"></i>none <i class="c1"></i>some <i class="c2"></i>solid <i class="c3"></i>day complete</div>
  </div>
  <div class="stats">
    <div><b>${st}</b><span>day streak 🔥</span></div><div><b>${bestStreak(p)}</b><span>best streak</span></div>
    <div><b>${knownCount(p)}</b><span>words known</span></div><div><b>≈${coverage(p)}%</b><span>of everyday words covered</span></div>
    <div><b>${totalMin(p)}</b><span>minutes total</span></div><div><b>${weekXP(p)}</b><span>XP this week</span></div>
  </div>
  <div class="card"><div class="eyebrow">Last 7 days · minutes</div>
    <div class="bars">${last7.map(x => `<div><i style="height:${Math.max(3, x.m / mx * 100)}%" class="${x.m >= p.goalMin ? "hit" : ""}"></i><span>${"LMXJVSD"[(parseKey(x.k).getDay() + 6) % 7]}</span></div>`).join("")}<b class="goal" style="bottom:${p.goalMin / mx * 100}%"></b></div></div>
  ${renderPartnerCard(p, pd)}
  <div class="card"><div class="eyebrow">Level checks</div>
    ${retestDue ? `<p><b>Day ${retestDue} check-in is due.</b> Retake the level test to measure your progress.</p>` : `<p class="small muted">Retake the test on day 30, 60 and 90 to see how far you've come.</p>`}
    <div class="tests">${p.tests.map(tt => `<div><span>${tt.date}</span><b>${tt.level}</b><small>${tt.score}/100</small></div>`).join("")}</div>
    <button class="btn ${retestDue ? "primary" : "ghost"}" data-a="retest">Retake level test</button></div>
  <div class="card commit"><div class="eyebrow">Our commitment</div>
    <p>“${esc(p.why || "Add your why in settings")}”</p>${p.stakes ? `<p class="small"><b>Stakes:</b> ${esc(p.stakes)}</p>` : ""}</div>
  <div class="card"><div class="eyebrow">${icon("cal")} Daily reminder at ${esc(p.remind)}</div>
    <p class="small muted">Add a 90-day recurring reminder to your phone's calendar.</p>
    <div class="row"><button class="btn" data-a="ics">Apple / phone calendar</button><button class="btn ghost" data-a="gcal">Google Calendar</button></div></div>`;
}
function renderSettings() {
  const p = P(), others = Object.values(DB.profiles).filter(o => o.id !== p.id);
  return `<main class="page session">
    <div class="topbar"><button class="iconbtn" data-a="closeOverlay">${icon("x")}</button><b>Ajustes · Settings</b></div>
    <label class="fld">Name<input data-set="name" value="${esc(p.name)}"></label>
    <label class="fld">Partner's name<input data-set="partner" value="${esc(p.partner)}"></label>
    <label class="fld">New words & phrases per day: <b id="npdV">${p.newPerDay}</b><input type="range" min="5" max="40" step="1" value="${p.newPerDay}" data-set="newPerDay"></label>
    <label class="fld">Daily goal (minutes): <b id="gmV">${p.goalMin}</b><input type="range" min="10" max="120" step="5" value="${p.goalMin}" data-set="goalMin"></label>
    <label class="fld">Audio speed: <b id="rtV">${p.settings.rate}</b><input type="range" min="0.6" max="1.2" step="0.05" value="${p.settings.rate}" data-set="rate"></label>
    <p class="small muted">All app content uses natural recorded audio (Castilian Spanish). The voice below is only a backup for anything without a recording.</p>
    <label class="fld">Backup voice<select data-set="voice"><option value="">Automatic (best Spain voice)</option>${VOICES.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === p.settings.voice ? "selected" : ""}>${esc(v.name)} (${v.lang})</option>`).join("")}</select></label>
    <button class="btn ghost" data-a="say" data-t="¿Me puedes ayudar?">${icon("sound")} Test audio</button>
    <label class="fld">Why<textarea data-set="why" rows="2">${esc(p.why)}</textarea></label>
    <label class="fld">Stakes<input data-set="stakes" value="${esc(p.stakes)}"></label>
    <label class="fld">Reminder time<input type="time" data-set="remind" value="${esc(p.remind)}"></label>
    <div class="card"><div class="eyebrow">Backup</div><p class="small muted">Your progress lives on this phone. Export a backup now and then (or to move to a new phone).</p>
      <div class="row"><button class="btn" data-a="export">Export backup</button><button class="btn ghost" data-a="importOpen">Import</button></div></div>
    <div class="card"><div class="eyebrow">Profiles on this device</div>
      ${others.map(o => `<button class="btn ghost" data-a="switchProfile" data-id="${o.id}">Switch to ${esc(o.name)}</button>`).join("")}
      <button class="btn ghost" data-a="addProfile">+ Add a profile (e.g. if you share a tablet)</button></div>
    <button class="btn danger" data-a="resetProfile">Delete ${esc(p.name)}'s profile</button>
    <p class="small muted center">HablaYa · free &amp; private · no account, no tracking</p>
  </main>`;
}

// ---------- Modals ----------
function renderModal() {
  const m = UI.modal; if (!m) return "";
  let inner = "";
  if (m.type === "complete") {
    const p = P();
    inner = `<div class="big-emoji">🔥</div><h2>¡Día ${dayNum(p)} completado!</h2><p>Streak: <b>${streak(p)} days</b>. Now make it count: send ${esc(p.partner || "your partner")} your report.</p>
      <button class="btn primary big" data-a="share">${icon("share")} Send report on WhatsApp</button><button class="btn ghost" data-a="closeModal">Later</button>`;
  } else if (m.type === "install") {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    inner = `<h2>Install on your phone</h2>${ios ? `<ol class="steps"><li>Open this page in <b>Safari</b>.</li><li>Tap the <b>Share</b> button (square with arrow).</li><li>Scroll and tap <b>Add to Home Screen</b> → <b>Add</b>.</li></ol>` :
      `<ol class="steps"><li>Open this page in <b>Chrome</b>.</li><li>Tap the <b>⋮</b> menu.</li><li>Tap <b>Add to Home screen</b> / <b>Install app</b>.</li></ol>${UI.deferredInstall ? `<button class="btn primary" data-a="installNow">Install now</button>` : ""}`}
      <p class="small muted">It opens full-screen like a normal app and works offline.</p><button class="btn ghost" data-a="closeModal">Got it</button>`;
  } else if (m.type === "import") {
    inner = `<h2>Import backup</h2><p class="small muted">Paste the backup text, or choose the backup file.</p><textarea id="impText" rows="5" placeholder="Paste backup here"></textarea>
      <input type="file" id="impFile" accept=".json,application/json,text/plain"><button class="btn primary" data-a="importDo">Import</button><button class="btn ghost" data-a="closeModal">Cancel</button>`;
  } else if (m.type === "paste") {
    inner = `<h2>Paste ${esc(P().partner || "partner")}'s report</h2><p class="small muted">In WhatsApp, long-press their HablaYa message → Copy. Then paste it here.</p>
      <textarea id="pasteText" rows="5" placeholder="Paste the whole message"></textarea><button class="btn primary" data-a="pasteDo">Sync</button><button class="btn ghost" data-a="closeModal">Cancel</button>`;
  } else if (m.type === "iosSync") {
    inner = `<div class="big-emoji">📲</div><h2>${esc(m.n)}'s report</h2><p>On iPhone, WhatsApp links open in Safari, not in your home-screen app.</p>
      <p class="small">Open <b>HablaYa from your home screen</b>, go to the accountability card and tap <b>Paste their report</b>. (Copy the WhatsApp message first.)</p><button class="btn primary" data-a="closeModal">OK</button>`;
  } else if (m.type === "confirm") {
    inner = `<h2>${esc(m.title)}</h2><p>${esc(m.text)}</p><button class="btn danger" data-a="confirmYes">${esc(m.yes)}</button><button class="btn ghost" data-a="closeModal">Cancel</button>`;
  }
  return `<div class="modal-bg"><div class="modal">${inner}</div></div>`;
}

// ---------- Sharing, reminders, backup ----------
function buildReport(p) {
  const t = todayKey();
  return { v: 1, n: p.name, d: dayNum(p), st: streak(p), lv: p.level, w: knownCount(p), wx: weekXP(p), td: !!D(p).done, tk: tasks(p).filter(x => x.done).length, t: Date.now(), k: t, m: Math.round(D(p).secs / 60 + D(p).solo) };
}
async function share() {
  const p = P(), r = buildReport(p), url = appUrl() + "#r=" + b64e(r);
  const text = `🇪🇸 HablaYa · ${p.name} · Día ${Math.min(r.d, 90)}/90\n${r.td ? "✅ Día completado" : `⏳ ${r.tk}/5 tareas hoy`} · 🔥 racha ${r.st} · ⏱ ${r.m} min\n📚 ${r.w} palabras · ⭐ ${r.wx} XP esta semana\n\nSync into your HablaYa: tap the link, or copy this message and use "Paste their report" 👉 ${url}`;
  if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
  window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
}
function receiveReport(text) {
  const fromLink = text === undefined;
  const m = (fromLink ? location.hash : text).match(/#r=([\w-]+)/); if (!m) { if (!fromLink) toast("No report found in that text. Copy the whole WhatsApp message."); return false; }
  try {
    const r = b64d(m[1]); if (fromLink) history.replaceState(null, "", appUrl());
    const p = P();
    if (!r.n) return false;
    if (p && r.n.toLowerCase() === p.name.toLowerCase()) { toast("That's your own report. Send it to your partner!"); return false; }
    const prev = DB.partners[r.n.toLowerCase()];
    if (!prev || prev.t <= r.t) DB.partners[r.n.toLowerCase()] = r;
    if (p && !p.partner) p.partner = r.n;
    save();
    if (fromLink && (!p || !p.onboarded) && /iphone|ipad|ipod/i.test(navigator.userAgent)) UI.modal = { type: "iosSync", n: r.n };
    else setTimeout(() => toast(`✅ ${r.n}'s progress synced`), 300);
    return true;
  } catch (e) { toast("Couldn't read that report."); return false; }
}
async function pasteReport() {
  let txt = "";
  try { txt = await navigator.clipboard.readText(); } catch (e) {}
  if (txt && /#r=/.test(txt)) { if (receiveReport(txt)) { UI.modal = null; render(); } return; }
  UI.modal = { type: "paste" }; render();
}
function downloadFile(name, text, type) {
  const blob = new Blob([text], { type }); const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
function ics() {
  const p = P(), [h, m] = (p.remind || "19:30").split(":"), d = todayKey().replace(/-/g, "");
  const now = new Date(), stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + "T" + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + "00Z";
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//HablaYa//ES", "BEGIN:VEVENT", "UID:hablaya-" + p.id + "@hablaya", "DTSTAMP:" + stamp,
    "DTSTART:" + d + "T" + h + m + "00", "DURATION:PT30M", "RRULE:FREQ=DAILY;COUNT=90", "SUMMARY:🇪🇸 HablaYa: 30 min de español",
    "DESCRIPTION:Open HablaYa: " + appUrl(), "URL:" + appUrl(), "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", "DESCRIPTION:HablaYa", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  downloadFile("hablaya-reminder.ics", body, "text/calendar");
}
function gcal() {
  const p = P(), [h, m] = (p.remind || "19:30").split(":"), d = todayKey().replace(/-/g, "");
  const endM = (+h * 60 + +m + 30), end = pad(Math.floor(endM / 60) % 24) + pad(endM % 60);
  const url = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("🇪🇸 HablaYa: 30 min de español") +
    "&dates=" + d + "T" + h + m + "00/" + d + "T" + end + "00&ctz=" + encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Madrid") +
    "&recur=" + encodeURIComponent("RRULE:FREQ=DAILY;COUNT=90") + "&details=" + encodeURIComponent("Open HablaYa: " + appUrl());
  window.open(url, "_blank");
}
function exportBackup() {
  const p = P(), txt = JSON.stringify({ hablaya: 1, profile: p, partners: DB.partners });
  downloadFile("hablaya-backup-" + p.name.toLowerCase() + "-" + todayKey() + ".json", txt, "application/json");
  try { navigator.clipboard.writeText(txt); toast("Backup downloaded & copied"); } catch (e) { toast("Backup downloaded"); }
}
async function importDo() {
  let txt = ($("#impText") || {}).value || "";
  const f = $("#impFile"); if (!txt.trim() && f && f.files[0]) txt = await f.files[0].text();
  try {
    const o = JSON.parse(txt); if (!o.profile || !o.profile.id) throw 0;
    DB.profiles[o.profile.id] = o.profile; DB.active = o.profile.id; Object.assign(DB.partners, o.partners || {});
    _order = null; save(); UI.modal = null; UI.overlay = null; UI.tab = "today"; render(); toast("Backup restored ✓");
  } catch (e) { toast("That doesn't look like a HablaYa backup."); }
}

// ---------- Actions ----------
function goTask(k) {
  UI.pop = null;
  if (k === "rev") { if (dueList(P()).length) startSRS("review"); else { toast("Nothing due. Let's learn new words."); startSRS("new"); } }
  else if (k === "new") startSRS("new");
  else if (k === "story") openStory(storyOfDay(P()).id);
  else if (k === "verbs") startVerbs();
  else if (k === "mission") { UI.overlay = null; UI.tab = "today"; render(); setTimeout(() => { const m = $("#mission"); if (m) { m.scrollIntoView({ behavior: "smooth", block: "center" }); m.classList.add("pulse"); } }, 50); }
}
const ACTIONS = {
  tab: el => { UI.tab = el.dataset.t; render(); window.scrollTo(0, 0); },
  go: el => { UI.modal = null; goTask(el.dataset.k); },
  nextTask: () => { checkDayDone(); const n = tasks().find(t => !t.done); UI.overlay = null; if (n && !UI.modal) goTask(n.k); else render(); },
  closeOverlay: () => { if (ST) { ST.playing = false; speakToken++; try { speechSynthesis.cancel(); player.pause(); } catch (e) {} } UI.overlay = null; SS = VS = ST = null; if (PL && PL.retake) PL = null; checkDayDone(); render(); },
  say: el => { el.classList.add("playing"); speak(el.dataset.t); },
  sayslow: el => { el.classList.add("playing"); speak(el.dataset.t, 0.7); },
  obStart: () => { UI.ob = "profile"; render(); },
  pickChip: el => { document.querySelectorAll(`[data-group="${el.dataset.group}"]`).forEach(b => b.classList.remove("on")); el.classList.add("on"); },
  obSave: () => {
    const name = $("#obName").value.trim(); if (!name) { toast("Add your name 🙂"); $("#obName").focus(); return; }
    const p = newProfile(name, $("#obPartner").value.trim());
    const g = document.querySelector('[data-group="obGoal"].on'); p.goalMin = g ? +g.dataset.v : 30;
    p.why = $("#obWhy").value.trim(); p.stakes = $("#obStakes").value.trim(); p.remind = $("#obRemind").value || "19:30";
    save(); startPlacement(false);
  },
  plSelf: el => { PL.self.push(+el.dataset.v); PL.done++; if (PL.self.length >= 2) PL.stage = "vocab"; savePL(); render(); },
  plAns: el => plAnswer(+el.dataset.v),
  plApply: () => applyPlacement(),
  retest: () => startPlacement(true),
  reveal: () => { SS.revealed = true; render(); const it = SS.queue[SS.i]; if (it.mode === "produce") speak(CARD[it.id].es); },
  grade: el => grade(+el.dataset.g),
  introGot: () => introGot(),
  moreNew: () => startSRS("new", 5),
  mic: el => { if (UI.listening) return; const t = el.dataset.t; micCheck(t, r => { if (SS) { SS.heard = r; if (SS.queue[SS.i] && SS.queue[SS.i].mode === "produce" && !r.error) SS.revealed = true; } }); },
  startSRS: el => startSRS(el.dataset.k),
  startVerbs: el => startVerbs(el.dataset.t),
  verbsAgain: () => startVerbs(VS && VS.focus),
  verbCheck: () => { if (!VS.checked) verbCheck(false); },
  verbSkip: () => verbCheck(true),
  verbNext: () => { VS.i++; VS.checked = null; VS.input = ""; if (VS.i >= VS.items.length) checkDayDone(); render(); },
  accent: el => { const i = $("#verbIn"); if (!i) return; const s = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, s) + el.dataset.v + i.value.slice(i.selectionEnd ?? s); VS.input = i.value; i.focus(); i.setSelectionRange(s + 1, s + 1); },
  openStory: el => openStory(el.dataset.id),
  playAll: () => playAll(),
  toggleEn: () => { ST.showEn = !ST.showEn; render(); },
  lineEn: el => { const i = +el.dataset.i; ST.en[i] = !ST.en[i]; render(); },
  rate: () => { const p = P(); p.settings.rate = p.settings.rate <= 0.8 ? 0.95 : 0.75; save(); render(); },
  shadow: el => {
    if (UI.listening) return; const i = +el.dataset.i, s = STORIES.find(x => x.id === ST.id), line = s.lines[i][0];
    ST.shadowI = i; speak(line).then(() => micCheck(line, r => { if (ST) ST.scores[i] = r; if (r.error) toast(r.error); }));
  },
  word: el => wordPop(el.dataset.w),
  closePop: () => { UI.pop = null; render(); },
  addCard: el => { const p = P(), id = el.dataset.id; if (!p.cards[id]) { p.cards[id] = { s: 1, step: 0, ease: 2.5, ivl: 0, reps: 0, lapses: 0, due: todayKey(), added: todayKey() }; save(); } UI.pop = null; toast("Added. It'll show up in your review."); render(); },
  storyQs: () => { ST.playing = false; try { speechSynthesis.cancel(); } catch (e) {} ST.q = 0; render(); },
  storyAns: el => { const s = STORIES.find(x => x.id === ST.id); ST.qa[ST.q] = +el.dataset.v === s.qs[ST.q][2]; render(); },
  storyNextQ: () => { ST.q++; render(); },
  storyFinish: () => { const p = P(), d = D(); d.story++; addXP(20); p.storiesDone[ST.id] = (p.storiesDone[ST.id] || 0) + 1; save(); ST = null; UI.overlay = null; checkDayDone(); render(); },
  missionDone: () => { const d = D(); d.mission = true; d.note = ($("#mNote") || {}).value || ""; addXP(30); save(); toast("¡Olé! Mission complete +30 XP"); checkDayDone(); render(); },
  swapMission: () => { const p = P(), t = todayKey(); p.missionSwap[t] = (p.missionSwap[t] || 0) + 1; save(); render(); },
  soloStart, soloStop,
  pasteReport: () => pasteReport(),
  pasteDo: () => { const t = ($("#pasteText") || {}).value || ""; if (receiveReport(t)) { UI.modal = null; render(); } },
  share: () => { UI.modal = null; render(); share(); },
  closeModal: () => { UI.modal = null; render(); },
  installHelp: () => { UI.modal = { type: "install" }; render(); },
  installNow: async () => { if (UI.deferredInstall) { UI.deferredInstall.prompt(); UI.deferredInstall = null; UI.modal = null; render(); } },
  band: el => { UI.wordBand = el.dataset.b; render(); },
  settings: () => { UI.overlay = "settings"; render(); },
  ics, gcal, export: exportBackup,
  importOpen: () => { UI.modal = { type: "import" }; render(); },
  importDo,
  switchProfile: el => { DB.active = el.dataset.id; _order = null; save(); UI.overlay = null; UI.tab = "today"; render(); },
  addProfile: () => { DB.active = null; UI.overlay = null; UI.ob = "profile"; save(); render(); },
  resetProfile: () => { UI.modal = { type: "confirm", title: "Delete this profile?", text: "All progress for " + P().name + " on this device will be erased. Export a backup first if unsure.", yes: "Delete", act: "del" }; render(); },
  confirmYes: () => { if (UI.modal.act === "del") { delete DB.profiles[DB.active]; DB.active = Object.keys(DB.profiles)[0] || null; save(); UI.modal = null; UI.overlay = null; UI.ob = "welcome"; render(); } }
};
document.addEventListener("click", e => {
  const el = e.target.closest("[data-a]"); if (!el || el.tagName === "FORM") return;
  const fn = ACTIONS[el.dataset.a]; if (fn) { e.preventDefault(); fn(el, e); }
});
document.addEventListener("submit", e => { e.preventDefault(); const f = e.target; if (f.dataset.submit && ACTIONS[f.dataset.submit]) ACTIONS[f.dataset.submit](f); });
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "verbIn") { e.preventDefault(); if (!VS.checked) verbCheck(false); else ACTIONS.verbNext(); }
  else if (e.key === "Enter" && VS && VS.checked && UI.overlay === "verbs") { e.preventDefault(); ACTIONS.verbNext(); }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "verbIn") VS.input = t.value;
  if (t.dataset.in === "wordFilter") { UI.wordFilter = t.value; const pos = t.selectionStart; render(); const n = document.querySelector('[data-in="wordFilter"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }
  if (t.dataset.set) {
    const p = P(), k = t.dataset.set;
    if (k === "rate") { p.settings.rate = +t.value; $("#rtV").textContent = t.value; }
    else if (k === "newPerDay" || k === "goalMin") { p[k] = +t.value; $(k === "newPerDay" ? "#npdV" : "#gmV").textContent = t.value; }
    else if (k !== "voice") p[k] = t.value;
    save();
  }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.in === "refVerb") { UI.refVerb = t.value; render(); }
  if (t.dataset.in === "refTense") { UI.refTense = t.value; render(); }
  if (t.dataset.set === "voice") { P().settings.voice = t.value; save(); speak("Hola, esta es mi voz."); }
});

// ---------- Time tracking (active minutes) ----------
let lastAct = Date.now();
["pointerdown", "keydown", "touchstart", "scroll"].forEach(ev => document.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true }));
setInterval(() => {
  const p = P(); if (!p || !p.onboarded) return;
  if (document.visibilityState === "visible" && Date.now() - lastAct < 90000) { const d = D(p); d.secs += 5; if (d.secs % 60 === 0) { addXP(1); save(); } }
  const st = $("#soloT"); if (st && p.soloStart) st.textContent = Math.floor((Date.now() - p.soloStart) / 60000) + " min";
}, 5000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") save(); else if (!UI.overlay) render(); });

// ---------- Boot ----------
UI.isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); UI.deferredInstall = e; });
receiveReport();
window.addEventListener("hashchange", () => { if (receiveReport()) render(); });
if (DB.active && !DB.profiles[DB.active]) DB.active = null;
if (DB.active && P() && !P().onboarded) {
  if (DB.pl && !DB.pl.retake) { PL = DB.pl; prefetchPacks(["place", "w0", "w1", "w2"]); } // resume the level test where it was left
  else { PL = null; UI.ob = "profile"; delete DB.profiles[DB.active]; DB.active = null; save(); }
}
render();
if (P() && P().onboarded) { const kb = Math.min(6, P().knownBands || 0); prefetchPacks(["chunks", "w" + kb, kb < 6 ? "w" + (kb + 1) : "", storyOfDay(P()).id]); }
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
