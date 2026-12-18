/* SESSION ENGINE: builds a sitting from a story book, records answers, closes the sitting.
   No screen code here. */
(function () {
  const A = window.AAC;
  const S = A.Session = {};

  S.book = id => A.BOOKS.find(b => b.id === id);
  /* Which part of the results a book fills in. Letter-name books can be given in lowercase or uppercase. */
  S.taskOf = (book, upper) => book.skill === "sound" ? "sound" : upper ? "nameUpper" : "nameLower";
  S.itemId = (book, letter, upper) => { const t = S.taskOf(book, upper); return t + "-" + (t === "nameUpper" ? letter.toUpperCase() : letter); };
  /* Letters of a book that are not checked yet in this assessment. */
  S.left = function (st, book, upper, fresh) {
    const r = A.round(st), all = book.letters.split("");
    return fresh ? all : all.filter(l => !r.results[S.itemId(book, l, upper)]);
  };
  /* A new assessment is created only when its first answer or note is saved, so no empty assessments are left behind. */
  S.ensureRound = function (st) {
    const c = st.current;
    if (c && c.fresh) { st.rounds.push(A.newRound("Assessment " + (st.rounds.length + 1))); c.fresh = false; A.save(); }
    return A.round(st);
  };

  /* Build the steps of one sitting: the cover, the 3 teaching pages, a check with the teacher, the story pages, the end.
     A page that asks a letter already checked in this assessment is still read, but the question is left out. */
  S.start = function (st, bookId, opts) {
    opts = opts || {};
    const book = S.book(bookId), upper = !!opts.upper && book.skill === "naming";
    const todo = S.left(st, book, upper, opts.fresh);
    const task = S.taskOf(book, upper);
    const steps = [{ kind: "cover" }];
    book.pages.forEach((pg, n) => {
      const step = { kind: "page", page: n };
      if (pg.teach) { step.id = task + "-teach-" + pg.teach.split(":")[0]; step.phase = "practice"; }
      else if (pg.ask && todo.indexOf(pg.ask) >= 0) { step.id = S.itemId(book, pg.ask, upper); step.phase = "test"; }
      steps.push(step);
      if (pg.teach && !(book.pages[n + 1] || {}).teach) steps.push({ kind: "check" });
    });
    steps.push({ kind: "end" });
    st.current = {
      book: bookId, upper: upper, steps: steps, i: 0, startedAt: new Date().toISOString(),
      format: opts.format || "screen", choices: A.SETTINGS.choices, mode: null, fresh: !!opts.fresh,
      warmup: [], lastItem: null, scored: 0, stickers: 0
    };
    A.save();
    return st.current;
  };

  S.item = function (step) {
    const m = /^(.+)-teach-(.)$/.exec(step.id || "");
    if (!m) return A.itemById(step.id);
    const base = A.itemById(m[1] + "-" + (m[1] === "nameUpper" ? m[2].toUpperCase() : m[2]));
    return Object.assign({}, base, { id: step.id, teach: true });
  };
  S.step = st => st.current.steps[st.current.i];
  /* With the story switched off (or the plain display on), only the pages with a question are shown. */
  S.storyOn = st => st.profile.story && !st.profile.simple;
  const skip = (st, s) => s && !S.storyOn(st) && (s.kind === "cover" || (s.kind === "page" && !s.id));
  S.next = function (st) {
    const c = st.current;
    do { c.i++; } while (skip(st, c.steps[c.i]));
    A.save();
  };
  S.skipInitial = function (st) { const c = st.current; while (skip(st, c.steps[c.i])) c.i++; };
  S.teachAgain = function (st) { const c = st.current; c.i = c.steps.findIndex(s => s.phase === "practice"); A.save(); };
  S.progress = function (st) {
    const c = st.current, tests = c.steps.filter(s => s.phase === "test");
    return { done: c.steps.slice(0, c.i).filter(s => s.phase === "test").length, total: tests.length };
  };

  /* Record an answer. chosen is a choice, or "unclear" / "noresponse". */
  S.answer = function (st, chosen, meta) {
    const c = st.current, step = S.step(st), item = S.item(step), now = new Date().toISOString();
    const special = chosen === "unclear" || chosen === "noresponse";
    const correct = !special && chosen === item.target;
    if (step.phase === "practice") { c.warmup.push({ id: item.id, correct: correct }); A.save(); return { correct: correct }; }
    if (step.phase !== "test") return { correct: correct };
    const r = S.ensureRound(st);
    const attempt = { chosen: special ? null : chosen, special: special ? chosen : null, correct: correct, rt: meta.rt, n: meta.n, mode: meta.mode, format: c.format, support: false, t: now };
    const rec = r.results[item.id] = { attempts: [attempt], flags: [], date: now, mode: meta.mode, n: meta.n, book: c.book };
    if (meta.n !== A.SETTINGS.choices) rec.flags.push("choices");
    if (special) { rec.status = chosen; rec.chosen = null; }
    else { rec.status = correct ? "independent" : "notyet"; rec.chosen = chosen; }
    c.scored++; c.stickers++; c.lastItem = item.id;
    A.save();
    return { correct: correct };
  };

  /* The teacher corrects an answer that was recorded by accident. The first answer is kept. */
  S.fix = function (st, itemId, chosen) {
    const r = A.round(st), rec = r.results[itemId], item = A.itemById(itemId);
    if (!rec) return;
    if (!rec.original) rec.original = { status: rec.status, chosen: rec.chosen };
    if (chosen === "unclear" || chosen === "noresponse") { rec.status = chosen; rec.chosen = null; }
    else { rec.chosen = chosen; rec.status = chosen === item.target ? "independent" : "notyet"; }
    rec.corrected = true;
    if (!rec.flags.includes("corrected")) rec.flags.push("corrected");
    A.save();
  };

  S.note = function (st, text, itemId) {
    S.ensureRound(st).notes.push({ t: new Date().toISOString(), text: text, item: itemId || null });
    A.save();
  };

  /* Log the sitting. reason: completed | stopped. why: one of A.ENDINGS when stopped early. */
  S.close = function (st, reason, why) {
    const c = st.current; if (!c) return;
    if (c.fresh) { st.current = null; A.save(); return; }   // a new assessment that recorded nothing is not created
    const book = S.book(c.book);
    A.round(st).sittings.push({ startedAt: c.startedAt, endedAt: new Date().toISOString(), section: book.skill, part: S.taskOf(book, c.upper), book: c.book,
      reason: reason, why: why || null, scored: c.scored, method: st.profile.method, format: c.format,
      practice: c.warmup.filter(w => w.correct).length + "/" + c.warmup.length });
    st.current = null;   // answers are saved letter by letter, so the next sitting asks only the letters not yet checked
    A.save();
  };
})();
