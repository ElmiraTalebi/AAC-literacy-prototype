/* CORE: small helpers, saving, sound, and the sample student. */
(function () {
  const A = window.AAC;
  A.views = {};
  A.hosted = !!(window.claude && window.claude.use);   // true inside the shared Claude link

  /* ---------- DOM helper: h("div", {class:"x", onclick:fn}, child, ...) ---------- */
  A.h = function (tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;                    // only used with our own picture markup
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else if (v === true) el.setAttribute(k, "");
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return el;
  };
  const h = A.h;

  /* A picture, or several side by side ("dog+hat"). */
  A.pic = function (spec, cls) {
    const wrap = h("span", { class: "pic " + (cls || "") });
    String(spec).split("+").forEach(name => {
      const s = h("span", { class: "pic1", html: '<svg viewBox="0 0 100 100" aria-hidden="true">' + (A.PICS[name] || "") + "</svg>" });
      wrap.append(s);
    });
    wrap.setAttribute("role", "img");
    wrap.setAttribute("aria-label", String(spec).replace("+", " and "));
    return wrap;
  };

  /* ---------- Items: one per skill and page, built from the book in data/books.js ---------- */
  A.SKILLS = ["naming", "sound", "word", "rhyme", "first", "final", "blend"];
  const PICQ = { rhyme: 1, first: 1, final: 1, blend: 1, word: 1 };
  A.ITEMS = []; A.PRACTICE = [];
  /* WHERE THE RIGHT ANSWER SITS. Over a story and skill, left, middle and right come up about equally often, in an order with no
     pattern a child could learn (never three times running in one place, never simply left-middle-right). It is worked out from the
     story and skill names, so a question always looks the same: when it is shown again, and on screen and on paper. */
  function dice(seed) { let a = 7; for (let k = 0; k < seed.length; k++) a = (Math.imul(a, 31) + seed.charCodeAt(k)) | 0;
    return function () { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function places(n, seed) {
    const r = dice(seed); let seq = [];
    for (let tries = 0; tries < 300; tries++) {
      const off = Math.floor(r() * 3); seq = [];
      for (let k = 0; k < n; k++) seq.push((k + off) % 3);
      for (let k = n - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)), x = seq[k]; seq[k] = seq[j]; seq[j] = x; }
      let ok = true, up = 0, down = 0;
      for (let k = 2; k < n; k++) if (seq[k] === seq[k - 1] && seq[k] === seq[k - 2]) ok = false;
      for (let k = 1; k < n; k++) { const d = (seq[k] - seq[k - 1] + 3) % 3; if (d === 1) up++; if (d === 2) down++; }
      if (n > 3 && (up > n - 3 || down > n - 3)) ok = false;
      if (ok) break;
    }
    return seq;
  }
  const placeOf = {};
  A.BOOKS.forEach(function (book, bi) {
    let n = 0, t = 0;
    const count = { true: book.pages.filter(x => x.q && x.practice).length, false: book.pages.filter(x => x.q && !x.practice).length };
    book.pages.forEach(function (pg, pi) {
      if (!pg.q) return;
      const k = pg.practice ? ++t : ++n;
      A.SKILLS.forEach(function (task) {
        const q = pg.q[task]; if (!q) return;
        const seed = book.id + "/" + task + (pg.practice ? "/practice" : ""), seq = placeOf[seed] || (placeOf[seed] = places(count[!!pg.practice], seed));
        const order = [null, null, null], rest = dice(seed + k)() < 0.5 ? [q[1], q[2]] : [q[2], q[1]];
        order[seq[k - 1]] = q[0];
        for (let x = 0; x < 3; x++) if (order[x] === null) order[x] = rest.shift();
        const item = { id: task + (bi ? "-" + book.id : "") + (pg.practice ? "-t" : "-") + k, task: task, page: pi, n: k, book: book.id, target: q[0], similar: q[1], order: order, teach: !!pg.practice, key: pg.key || "" };
        if (PICQ[task]) item.choiceType = "pic";
        if (task === "naming") item.say = A.LETTERNAME[q[0]];
        if (task === "sound") item.spoken = A.SOUNDSAY[q[0]] || q[0];
        if (task === "blend") item.spoken = q[3].split(" ").map(function (x) { return A.SOUNDSAY[x] || x; }).join(". ");
        if (task === "rhyme") { item.word = q[3]; item.tpic = q[3]; }
        if (task === "first" || task === "final") item.tpic = q[3] || pg.key;
        if (task === "blend") item.sounds = q[3].split(" ").map(function (x) { return "/" + x + "/"; }).join(" ");
        if (task === "word") item.text = q[0];
        (pg.practice ? A.PRACTICE : A.ITEMS).push(item);
      });
    });
  });
  A.itemsOf = task => A.ITEMS.filter(i => i.task === task);
  A.itemById = id => A.ITEMS.find(i => i.id === id) || A.PRACTICE.find(i => i.id === id);
  A.itemFor = (task, page, book) => { book = book || A.BOOKS[0].id; const f = i => i.task === task && i.page === page && i.book === book; return A.ITEMS.find(f) || A.PRACTICE.find(f); };
  A.code = item => item.task + (item.teach ? " practice " : " ") + item.n;
  A.label = item => item.task === "naming" || item.task === "sound" || item.choiceType === "pic" ? item.target : item.target;
  const SOUND = { c: "k", q: "kw", x: "ks", a: "ă", e: "ĕ", i: "ĭ", o: "ŏ", u: "ŭ" };
  A.soundOf = t => "/" + (SOUND[t] || t) + "/";
  A.fill = function (tpl, item) {
    return String(tpl || "")
      .replaceAll("{target}", item.target).replaceAll("{say}", item.say || item.target)
      .replaceAll("{sound}", item.snd ? "/" + item.snd + "/" : A.soundOf(item.target))
      .replaceAll("{sounds}", item.sounds || "").replaceAll("{word}", item.word || "")
      .replaceAll("{lead}", item.teach ? "" : "This is a word from our story. ").replaceAll("{names}", item.order.join(", ")).replaceAll("{spoken}", item.spoken || "").replaceAll("{key}", item.key || "").replaceAll("{tword}", item.tpic || item.key || "");
  };
  A.choicesFor = function (item, n) {              // 2 or 3 choices, always in the same left-to-right order. The right answer is never the one taken away.
    if (n <= 2) return item.order.filter(c => c === item.target || c === item.similar);
    if (n >= 4 && item.extra) return item.order.concat([item.extra]);
    return item.order.slice();
  };

  /* Result labels. "Unclear" and "No response" are kept as separate records, and grouped as "No clear response" on the Results page. */
  A.STATUS = {
    independent: { label: "Correct response", sym: "\u2713" },
    support:     { label: "Correct with help", sym: "\u2713" },
    notyet:      { label: "Wrong response",   sym: "\u2715" },
    unclear:     { label: "No response (unclear)", sym: "\u2013" },
    noresponse:  { label: "No response",      sym: "\u2013" }
  };
  /* Why a sitting ended. The teacher picks one when stopping early. */
  A.ENDINGS = {
    completed: "Finished the book",
    task: "Stopped after the practice pages: the task was not clear yet",
    tired: "Stopped early: student was tired",
    upset: "Stopped early: student was upset or unwell",
    attention: "Stopped early: student was not paying attention",
    method: "Stopped early: response method was not working",
    time: "Stopped early: class activity or time ran out",
    other: "Stopped early: other reason (see notes)",
    paused: "Stopped early",                                   // sittings saved before reasons existed
    "not-a-good-time": "Stopped early: not a good time to assess"
  };
  A.ending = s => A.ENDINGS[s.why || s.reason] || A.ENDINGS.paused;
  A.supportOn = () => false;

  /* ---------- Saving. Everything goes through load() and save(), so this is the one place
     to change when results should go to a real database later. ---------- */
  const KEY = "aac-literacy-prototype-v1";
  A.store = {
    mem: null,
    load() { try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s); } catch (e) {} return this.mem; },
    save(db) { this.mem = db; try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { return false; } },
    clear() { this.mem = null; try { localStorage.removeItem(KEY); } catch (e) {} }
  };
  A.save = () => A.store.save(A.db);
  A.uid = () => Math.random().toString(36).slice(2, 9);
  A.newRound = function (label, date) {
    return { id: A.uid(), label: label, startedAt: date || new Date().toISOString(), results: {}, notes: [], sittings: [] };
  };
  A.newStudent = function (name) {
    const s = { id: A.uid(), name: name, sample: false, profile: Object.assign({}, A.DEFAULT_PROFILE), rounds: [], current: null };
    s.rounds.push(A.newRound("Assessment 1"));
    return s;
  };
  A.round = st => st.rounds[st.rounds.length - 1];
  A.fmtDate = iso => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

  /* ---------- The sample student (invented data, so the results pages are not empty) ---------- */
  function seedSample() {
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const st = A.newStudent("Elmira");
    st.sample = true;
    st.rounds = [];
    const plan = [
      { label: "Assessment 1", date: "2026-09-15T14:00:00Z", known: 0.30, tasks: ["naming", "sound", "rhyme"], take: 99 },
      { label: "Assessment 2", date: "2026-11-10T14:00:00Z", known: 0.55, tasks: ["naming", "sound", "rhyme", "first"], take: 99 },
      { label: "Assessment 3", date: "2026-12-08T14:00:00Z", known: 0.70, tasks: ["naming"], take: 5 }
    ];
    plan.forEach((pl, ri) => {
      const r = A.newRound(pl.label, pl.date);
      pl.tasks.forEach((task, ti) => {
        A.itemsOf(task).slice(0, pl.take).forEach((item, n, all) => {
          const ease = pl.known + 0.35 * (1 - n / all.length) - 0.12 * ti;
          const x = rnd();
          let status, chosen;
          if (x < ease) { status = "independent"; chosen = item.target; }
          else if (A.supportOn() && x < ease + 0.18) { status = "support"; chosen = item.target; }
          else if (x > 0.97) { status = "unclear"; chosen = null; }
          else { status = "notyet"; chosen = rnd() < 0.65 ? item.similar : item.order.find(c => c !== item.target && c !== item.similar); }
          const rt = Math.round(2200 + rnd() * 3800);
          const first = { chosen: status === "independent" ? item.target : (status === "unclear" ? null : (chosen === item.target ? item.similar : chosen)),
                          correct: status === "independent", rt: rt, n: 3, mode: "Touch", format: "screen", support: false, t: pl.date };
          const rec = { status: status, chosen: chosen, attempts: [first], flags: [], date: pl.date, mode: "Touch", n: 3 };
          if (status === "support") rec.attempts.push({ chosen: item.target, correct: true, rt: rt + 900, n: 2, mode: "Touch", format: "screen", support: true, t: pl.date });
          rnd();
          r.results[item.id] = rec;
        });
      });
      r.sittings.push({ startedAt: pl.date, endedAt: pl.date, part: "naming", book: "farm", reason: ri === 0 ? "stopped" : "completed", why: ri === 0 ? "tired" : null, scored: ri === 0 ? 5 : 8, method: "touch", format: "screen" });
      if (ri === 0) r.notes.push({ t: pl.date, text: "Tired after swimming. Stopped early and finished the next day." });
      if (ri === 1) r.notes.push({ t: pl.date, text: "Great focus today." });
      if (ri === 2) r.notes.push({ t: pl.date, text: "Noisy room for the last few items." });
      st.rounds.push(r);
    });
    return st;
  }
  A.resetDemo = function () { A.store.clear(); A.db = { version: 1, seed: 6, lockOff: true, quick: true, students: [seedSample()] }; A.save(); };
  A.db = A.store.load();
  if (!A.db || !A.db.students) { A.db = { version: 1, seed: 6, lockOff: true, quick: true, students: [seedSample()] }; A.save(); }
  if (A.db.seed !== 6) {      // refresh only the sample student when the rules change; real students are untouched
    A.db.students = A.db.students.filter(s => !s.sample); A.db.students.unshift(seedSample()); A.db.seed = 6; A.save();
  }
  A.db.students.forEach(s => { if (s.sample && s.name === "Sam") s.name = "Elmira"; });   // the sample student was renamed
  if (!A.db.lockOff) { A.db.students.forEach(s => { s.profile.lock = false; }); A.db.lockOff = true; }   // the child lock is now off unless the teacher turns it on
  if (!A.db.quick) { A.db.students.forEach(s => { s.profile.lock = false; }); A.db.quick = true; }       // quick tap is the default for everyone, the sample student too; long press is a setting
  A.db.students.forEach(s => { s.profile = Object.assign({}, A.DEFAULT_PROFILE, s.profile); s.current = null; });   // settings added later get their default; sittings from older versions are dropped
  A.save();
  A.cur = () => A.db.students.find(s => s.id === A.route.student);

  /* ---------- Sound: a neutral blip, and a voice for letter names and words ---------- */
  A.audio = {
    ctx: null, tts: null,
    blip() {
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === "suspended") this.ctx.resume();
        const o = this.ctx.createOscillator(), g = this.ctx.createGain(), t = this.ctx.currentTime;
        o.type = "sine"; o.frequency.setValueAtTime(520, t);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + 0.25);
      } catch (e) {}
    },
    /* A short run of notes. Used for the cheer after an answer (the same whether it was right or wrong),
       the fanfare at the end, and the little sound each picture makes when touched. */
    tune(notes, type, each) {
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === "suspended") this.ctx.resume();
        const ctx = this.ctx, d = each || 0.13;
        notes.forEach(function (f, i) {
          const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * d;
          o.type = type || "triangle"; o.frequency.setValueAtTime(f, t);
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d * 1.6);
          o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d * 1.7);
        });
      } catch (e) {}
    },
    /* CARTOON SOUND EFFECTS, made in the browser (no sound files): boing, pop, plop, whoosh, slide whistle, thud, twinkle, knock,
       rattle, patter (little steps), zip, honk, splash, tada. A.audio.fx("boing"). Edit or add one in the FX list below. */
    /* the own sound of a thing or character in the stories (see OWN below); false when it has none */
    thing(name, when) { if (this.OWNED.indexOf(name) < 0) return false; this.fx("own:" + name, when); return true; },
    OWNED: ["drum", "bell", "ring", "star", "gift", "sun", "dog", "cat", "pig", "hen", "yak", "zebra", "crab", "queen", "fish", "van", "wagon", "ball", "cup", "pan", "pot", "jam", "hat", "wig", "map", "kite", "tent", "bag", "box", "rock", "log", "tree"],
    fx(name, when) {
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === "suspended") this.ctx.resume();
        const ctx = this.ctx, t0 = ctx.currentTime + (when || 0), self = this;
        /* a tone that slides from one pitch to others: pts = [[seconds, hertz], ...] */
        const tone = function (type, pts, vol, dur, at, wob) {
          const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + (at || 0);
          o.type = type; o.frequency.setValueAtTime(pts[0][1], t);
          pts.slice(1).forEach(function (q) { o.frequency.exponentialRampToValueAtTime(q[1], t + q[0]); });
          if (wob) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = wob[0]; lg.gain.setValueAtTime(wob[1], t); lg.gain.exponentialRampToValueAtTime(1, t + dur); l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur); }
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
        };
        /* a burst of hiss through a filter that sweeps: for whooshes, splashes, taps */
        const hiss = function (kind, f0, f1, vol, dur, at) {
          const n = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
          for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
          const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = t0 + (at || 0);
          src.buffer = buf; f.type = kind; f.Q.value = 1.2; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.03, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          src.connect(f).connect(g).connect(ctx.destination); src.start(t); src.stop(t + dur + 0.02);
        };
        const FX = {
          boing: function () { tone("triangle", [[0, 170], [0.07, 560], [0.5, 210]], 0.2, 0.5, 0, [26, 90]); },
          hop: function () { tone("sine", [[0, 320], [0.12, 760]], 0.13, 0.14); },
          pop: function () { tone("sine", [[0, 950], [0.07, 180]], 0.22, 0.09); hiss("highpass", 3000, 6000, 0.05, 0.03); },
          plop: function () { tone("sine", [[0, 520], [0.13, 130]], 0.2, 0.16); tone("sine", [[0, 620], [0.05, 900]], 0.1, 0.07, 0.15); },
          whoosh: function () { hiss("bandpass", 350, 3200, 0.2, 0.22); hiss("bandpass", 3200, 500, 0.14, 0.25, 0.18); },
          slideup: function () { tone("sine", [[0, 300], [0.34, 1500]], 0.15, 0.36, 0, [7, 14]); },
          slidedown: function () { tone("sine", [[0, 1500], [0.42, 240]], 0.15, 0.45, 0, [7, 14]); },
          thud: function () { tone("sine", [[0, 150], [0.16, 48]], 0.3, 0.2); hiss("lowpass", 500, 120, 0.12, 0.1); },
          twinkle: function () { [1320, 1760, 1568, 2093, 1760, 2637].forEach(function (f, i) { tone("sine", [[0, f], [0.1, f]], 0.09, 0.16, i * 0.065); }); },
          knock: function () { [0, 0.13].forEach(function (at) { tone("sine", [[0, 820], [0.05, 520]], 0.2, 0.06, at); hiss("bandpass", 1800, 900, 0.08, 0.04, at); }); },
          rattle: function () { for (let i = 0; i < 6; i++) hiss("bandpass", 2400 + (i % 2) * 900, 1800, 0.09, 0.035, i * 0.07); },
          patter: function () { for (let i = 0; i < 4; i++) tone("sine", [[0, i % 2 ? 460 : 380], [0.04, 240]], 0.12, 0.06, i * 0.13); },
          zip: function () { tone("sawtooth", [[0, 180], [0.24, 1100]], 0.08, 0.26); hiss("bandpass", 600, 3500, 0.1, 0.26); },
          honk: function () { [0, 0.22].forEach(function (at) { tone("square", [[0, 330], [0.16, 330]], 0.07, 0.17, at); tone("square", [[0, 415], [0.16, 415]], 0.07, 0.17, at); }); },
          splash: function () { hiss("highpass", 900, 4500, 0.2, 0.3); tone("sine", [[0, 480], [0.14, 120]], 0.16, 0.16); },
          drum: function () { [0, 0.16, 0.32].forEach(function (at) { tone("sine", [[0, 190], [0.1, 70]], 0.3, 0.13, at); hiss("lowpass", 900, 200, 0.08, 0.06, at); }); },
          ding: function () { tone("sine", [[0, 1568], [0.5, 1568]], 0.16, 0.6); tone("sine", [[0, 3136], [0.3, 3136]], 0.05, 0.35); },
          tada: function () { [523, 659, 784].forEach(function (f, i) { tone("triangle", [[0, f], [0.1, f]], 0.14, 0.14, i * 0.11); }); [523, 659, 784, 1047].forEach(function (f) { tone("triangle", [[0, f], [0.6, f]], 0.1, 0.75, 0.36); }); self.fx("twinkle", (when || 0) + 0.55); }
        };
        /* THE OWN SOUND OF EACH THING IN THE STORIES. A.audio.thing("drum") plays it; add a thing by adding a line here. */
        const ring = function (f, vol, dur, at) { tone("sine", [[0, f], [dur, f]], vol, dur, at); tone("sine", [[0, f * 2.76], [dur * 0.5, f * 2.76]], vol * 0.3, dur * 0.5, at); };
        const voice = function (pts, vol, dur, at, wob) { tone("sawtooth", pts, vol * 0.5, dur, at, wob); tone("triangle", pts, vol, dur, at, wob); };
        const OWN = {
          drum: function () { [0, 0.17, 0.34, 0.43, 0.6].forEach(function (at, i) { tone("sine", [[0, i === 4 ? 150 : 200], [0.12, 62]], 0.34, 0.16, at); hiss("lowpass", 1400, 220, 0.1, 0.07, at); }); },                 // boom boom ba-da boom
          drum1: function () { tone("sine", [[0, 200], [0.12, 62]], 0.36, 0.18); hiss("lowpass", 1400, 220, 0.11, 0.07); },                                                                               // one beat, for each tap
          bell1: function () { ring(1320, 0.17, 0.6); hiss("highpass", 5000, 7000, 0.03, 0.02); },
          bell: function () { [0, 0.3, 0.6].forEach(function (at) { ring(1320, 0.15, 0.55, at); hiss("highpass", 5000, 7000, 0.03, 0.02, at); }); },                                                             // ding ding ding
          ring: function () { ring(2093, 0.12, 0.7); ring(2637, 0.08, 0.6, 0.08); },                                                                                                                        // a tiny bright ting
          star: function () { FX.twinkle(); },
          gift: function () { FX.pop(); self.fx("twinkle", (when || 0) + 0.12); },
          sun: function () { [784, 988, 1175, 1568].forEach(function (f, i) { tone("sine", [[0, f], [0.3, f]], 0.08, 0.4, i * 0.09); }); },                                                                    // a warm shimmer
          dog: function () { [0, 0.26].forEach(function (at) { voice([[0, 260], [0.04, 420], [0.14, 170]], 0.2, 0.15, at); hiss("bandpass", 900, 500, 0.08, 0.1, at); }); },                                   // woof woof
          cat: function () { voice([[0, 520], [0.16, 900], [0.5, 480]], 0.11, 0.52, 0, [6, 12]); },                                                                                                           // meow
          pig: function () { [0, 0.2].forEach(function (at) { tone("sawtooth", [[0, 150], [0.06, 110], [0.13, 170]], 0.14, 0.15, at, [38, 40]); hiss("bandpass", 700, 400, 0.1, 0.13, at); }); },              // oink oink
          hen: function () { [0, 0.12, 0.24, 0.42].forEach(function (at, i) { voice([[0, i === 3 ? 620 : 520], [0.04, i === 3 ? 980 : 700], [i === 3 ? 0.2 : 0.07, 480]], 0.12, i === 3 ? 0.22 : 0.08, at); }); },   // buk buk buk ba-gawk
          yak: function () { voice([[0, 120], [0.2, 150], [0.75, 105]], 0.2, 0.8, 0, [5, 6]); },                                                                                                              // a low moo
          zebra: function () { voice([[0, 900], [0.12, 1250], [0.6, 520]], 0.1, 0.62, 0, [15, 70]); },                                                                                                        // a whinny
          crab: function () { [0, 0.1, 0.2, 0.34, 0.44].forEach(function (at, i) { tone("square", [[0, i % 2 ? 1500 : 1900], [0.02, 900]], 0.07, 0.03, at); hiss("highpass", 3500, 5000, 0.07, 0.02, at); }); }, // click clack claws
          queen: function () { [[523, 0], [523, 0.13], [523, 0.26], [784, 0.39]].forEach(function (q) { tone("sawtooth", [[0, q[0]], [0.1, q[0]]], 0.07, q[0] === 784 ? 0.45 : 0.11, q[1]); tone("square", [[0, q[0]], [0.1, q[0]]], 0.04, q[0] === 784 ? 0.45 : 0.11, q[1]); }); },   // a little trumpet call
          fish: function () { [0, 0.11, 0.2, 0.3].forEach(function (at, i) { tone("sine", [[0, 380 + i * 130], [0.07, 900 + i * 160]], 0.13, 0.08, at); }); self.fx("splash", (when || 0) + 0.38); },             // blub blub blub splash
          van: function () { tone("sawtooth", [[0, 70], [0.5, 120]], 0.1, 0.55, 0, [30, 12]); [0.2, 0.42].forEach(function (at) { tone("square", [[0, 330], [0.16, 330]], 0.07, 0.17, at); tone("square", [[0, 415], [0.16, 415]], 0.07, 0.17, at); }); },   // engine and beep beep
          wagon: function () { for (let i = 0; i < 7; i++) { tone("sine", [[0, 170 + (i % 3) * 30], [0.04, 90]], 0.13, 0.05, i * 0.09); hiss("bandpass", 1400, 900, 0.05, 0.03, i * 0.09 + 0.04); } },          // wheels rattling along
          ball: function () { [[0, 1], [0.24, 0.75], [0.42, 0.55], [0.55, 0.4], [0.64, 0.28]].forEach(function (q) { tone("sine", [[0, 300], [0.05, 520], [0.11, 240]], 0.22 * q[1], 0.12, q[0]); }); },         // bounce, bounce, bounce...
          cup: function () { ring(2300, 0.1, 0.3); self.fx("plop", (when || 0) + 0.12); self.fx("plop", (when || 0) + 0.34); },                                                                               // clink, glug glug
          pan: function () { tone("square", [[0, 620], [0.5, 600]], 0.05, 0.55, 0, [9, 8]); ring(830, 0.16, 0.6); ring(1245, 0.1, 0.5); hiss("highpass", 4000, 2500, 0.08, 0.05); },                           // clang!
          pot: function () { for (let i = 0; i < 7; i++) tone("sine", [[0, 220 + ((i * 7) % 5) * 60], [0.06, 520 + ((i * 3) % 4) * 90]], 0.12, 0.07, i * 0.1); hiss("highpass", 5000, 3000, 0.06, 0.5, 0.2); },  // bubbling, then steam
          jam: function () { tone("sine", [[0, 300], [0.2, 90]], 0.2, 0.22); tone("sine", [[0, 200], [0.1, 420]], 0.13, 0.12, 0.2); hiss("lowpass", 700, 250, 0.08, 0.12, 0.02); },                           // a sticky splat
          hat: function () { hiss("bandpass", 500, 2600, 0.14, 0.18); tone("sine", [[0, 700], [0.06, 300]], 0.14, 0.08, 0.2); },                                                                              // swish, flump
          wig: function () { tone("triangle", [[0, 240], [0.06, 620], [0.45, 300]], 0.16, 0.46, 0, [22, 70]); hiss("bandpass", 900, 2600, 0.06, 0.2); },                                                       // a springy floof
          map: function () { [0, 0.09, 0.2, 0.31].forEach(function (at, i) { hiss("highpass", 2500 + i * 500, 5500, 0.12, 0.07, at); }); },                                                                   // paper rustling
          kite: function () { hiss("bandpass", 400, 2400, 0.16, 0.35); hiss("bandpass", 2400, 700, 0.12, 0.35, 0.3); [0.1, 0.22, 0.34, 0.46].forEach(function (at) { hiss("highpass", 3000, 4500, 0.06, 0.04, at); }); },   // wind, and the tail flapping
          tent: function () { tone("sawtooth", [[0, 250], [0.3, 1300]], 0.06, 0.32); hiss("bandpass", 1500, 5000, 0.12, 0.32); hiss("bandpass", 500, 1500, 0.1, 0.12, 0.36); },                                // zzzip, flap
          bag: function () { tone("sawtooth", [[0, 1200], [0.24, 300]], 0.06, 0.26); hiss("bandpass", 4500, 1400, 0.12, 0.26); },                                                                              // zip
          box: function () { [0, 0.12].forEach(function (at) { tone("sine", [[0, 300], [0.05, 170]], 0.22, 0.07, at); hiss("bandpass", 700, 400, 0.1, 0.05, at); }); for (let i = 0; i < 4; i++) hiss("bandpass", 2600, 2000, 0.07, 0.03, 0.3 + i * 0.07); },   // knock knock, and the snacks shake
          rock: function () { tone("sine", [[0, 120], [0.2, 40]], 0.34, 0.25); hiss("lowpass", 700, 120, 0.16, 0.16); [0.22, 0.3].forEach(function (at) { hiss("bandpass", 1200, 700, 0.07, 0.04, at); }); },   // a heavy thunk and pebbles
          log: function () { [0, 0.15, 0.3].forEach(function (at, i) { tone("sine", [[0, 520 - i * 90], [0.05, 330 - i * 60]], 0.22, 0.08, at); hiss("bandpass", 1000, 600, 0.08, 0.04, at); }); },               // hollow wood: tok tok tok
          tree: function () { hiss("bandpass", 2200, 3800, 0.1, 0.3); hiss("bandpass", 3800, 2000, 0.1, 0.35, 0.25); [1900, 2400, 2100].forEach(function (f, i) { tone("sine", [[0, f], [0.05, f * 1.2]], 0.06, 0.07, 0.3 + i * 0.12); }); }   // leaves, and a bird
        };
        if (name.slice(0, 4) === "own:") { if (OWN[name.slice(4)]) OWN[name.slice(4)](); return; }
        if (FX[name]) FX[name]();
      } catch (e) {}
    },
    /* Reads text aloud in an American English voice, a little slower than normal speech.
       Inside the shared Claude link it uses a Claude voice (chosen on the Profile page).
       Anywhere else it uses the device's own voices and prefers the warmer American ones. */
    fail: null,          // why the last read-aloud did not play, or null
    note(code) {         // show or hide the "voice is not playing" message in the teacher bar
      this.fail = code;
      const el = document.getElementById("voice-fail"); if (el) el.hidden = !code;
    },
    /* Returns a promise that settles when the words have been spoken (or could not be). The story waits on it,
       so a sentence is never cut off by the question that follows it. */
    speak(text) {
      if (!text) return Promise.resolve();
      const st = A.cur && A.route ? A.cur() : null, pr = st ? st.profile : {}, self = this;
      const webNow = function () {
        return new Promise(function (done) {
          let fin = false; const end = function () { if (!fin) { fin = true; done(); } };
          try {
            const synth = window.speechSynthesis, busy = synth.speaking || synth.pending; synth.cancel();
            const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = 0.82; u.pitch = 1.05;
            const v = self.pickVoice(); if (v) u.voice = v;
            u.onstart = function () { self.note(null); };
            u.onend = end;
            u.onerror = function (e) { if (e.error !== "interrupted" && e.error !== "canceled") self.note("browser"); end(); };
            setTimeout(end, 3000 + text.length * 190);          // some tablets never report the end
            if (busy) setTimeout(function () { try { synth.speak(u); } catch (e) { end(); } }, 80); else synth.speak(u);     // some browsers drop a line that starts in the same instant as the one before it is stopped
          } catch (e) { self.note("browser"); end(); }
        });
      };
      /* the device's list of voices can arrive late: wait for it (up to a second), so the first line is not read in the device's default accent */
      const web = function () {
        const have = function () { try { return (window.speechSynthesis.getVoices() || []).length > 0; } catch (e) { return true; } };
        return new Promise(function (ok) {
          if (have()) return ok();
          let n = 0; const iv = setInterval(function () { if (have() || ++n > 10) { clearInterval(iv); ok(); } }, 100);
        }).then(webNow);
      };
      if (this.tts) {
        return new Promise(function (done) {
          const turn = self.turn = (self.turn || 0) + 1;         // only the newest line may speak
          try { window.speechSynthesis.cancel(); } catch (e) {}   // the device's own voice never talks over the Claude voice
          setTimeout(done, 6000 + text.length * 220);           // never wait for ever
          const near = Date.now() - (self.lastAt || 0) < 2500, t1 = self.lastAt = Date.now(), opts = { voice: pr.ttsVoice || "buttery", rate: 0.85, language: "en-US" };
          self.tts.speak(text, opts).then(
            function () { self.ttsOk = true; self.note(null); done(); },
            function (err) {
              const code = err && err.code;
              /* two lines started close together: stopping the older one can also stop this newer one. It is then said once more. */
              if (code === "stopped" && turn === self.turn && near && Date.now() - t1 < 1500) { setTimeout(function () { if (turn !== self.turn) return done(); self.tts.speak(text, opts).then(function () { self.ttsOk = true; self.note(null); done(); }, function () { done(); }); }, 200); return; }
              if (code === "stopped" || turn !== self.turn) { done(); return; }       // replaced by the next line, or stopped by the viewer
              self.note(code || "error");
              if (code !== "not_granted" && !self.ttsOk) web().then(done); else done();   // once the Claude voice has worked, the device's voice is never mixed in   // the viewer turned reading off: respect that
            });
        });
      }
      return web();
    },
    pickVoice() {
      let vs = []; try { vs = window.speechSynthesis.getVoices() || []; } catch (e) {}
      const us = vs.filter(v => /^en[-_]US/i.test(v.lang));
      const soft = v => /natural|premium|enhanced|neural|online/i.test(v.name);       // the newer, human-sounding voices that some devices have
      /* a woman's voice, the most natural one the device has: first the preferred names in their natural version, then in any version */
      for (const pass of [true, false]) for (const name of A.SETTINGS.preferredVoices) { const hit = us.find(v => v.name.indexOf(name) >= 0 && (!pass || soft(v))); if (hit) return hit; }
      return us.find(v => !/\b(Alex|Fred|Tom|Aaron|Guy|David|Mark|Daniel|Eric|Roger|Brian|Christopher|Male)\b/i.test(v.name)) || us[0] || null;
    }
  };
  try { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = function () {}; } catch (e) {}
  A.downloads = null;
  if (A.hosted) {
    try {
      window.claude.use("tts").then(t => { A.audio.tts = t; }).catch(() => {});
      window.claude.use("downloads").then(d => { A.downloads = d; }).catch(() => {});
    } catch (e) {}
  }

  /* ---------- Results as CSV text ---------- */
  A.csv = function (st) {
    const rows = [["student", "assessment", "date", "story", "item", "task", "asked_about", "target", "result", "with_help", "chosen", "chose_look_or_sound_alike", "choices_left_to_right", "place_chosen", "attempts", "response_ms", "answered_by", "format", "choices_shown", "flags", "corrected", "original_result"]];
    st.rounds.forEach(r => Object.keys(r.results).forEach(id => {
      const rec = r.results[id], item = A.itemById(id); if (!item) return;
      const a0 = rec.attempts[0] || {};
      const order = a0.order || A.choicesFor(item, rec.n || 3);
      rows.push([st.name, r.label, (rec.date || "").slice(0, 10), item.book, A.code(item), item.task, item.tpic || item.key || "", item.target, rec.status, rec.status === "support" ? "yes" : "no", rec.chosen || "",
        a0.chosen === item.similar ? "yes" : "no", order.join(" "), a0.chosen ? order.indexOf(a0.chosen) + 1 || "" : "", rec.attempts.length, a0.rt || "", rec.mode || "", a0.format || "", a0.n || "",
        (rec.flags || []).join(" "), rec.corrected ? "yes" : "no", rec.original ? rec.original.status : ""]);
    }));
    return rows.map(r => r.map(c => /[",\n]/.test(String(c)) ? '"' + String(c).replace(/"/g, '""') + '"' : c).join(",")).join("\n");
  };
})();

/* Browsers keep sound switched off until the person has touched the page. Wake the sound up at every touch, click or key,
   so the effects are heard on any site this runs on (not only inside Claude). */
["pointerdown", "keydown", "touchstart"].forEach(function (ev) { window.addEventListener(ev, function () {
  try { const a = window.AAC && window.AAC.audio; if (!a) return; a.ctx = a.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (a.ctx.state === "suspended") a.ctx.resume(); } catch (e) {}
}, { capture: true, passive: true }); });
