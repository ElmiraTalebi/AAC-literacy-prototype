/* SESSION ENGINE: builds a sitting from a story book, records answers, closes the sitting.
   No screen code here. */
(function () {
  const A = window.AAC;
  const S = A.Session = {};

  S.book = id => A.BOOKS.find(b => b.id === id);
  /* Pages of the book whose question for this skill is not answered yet in this assessment. */
  S.left = function (st, task, fresh) {
    const r = A.round(st), all = A.itemsOf(task);
    return fresh ? all : all.filter(i => !r.results[i.id]);
  };
  /* A new assessment is created only when its first answer or note is saved, so no empty assessments are left behind. */
  S.ensureRound = function (st) {
    const c = st.current;
    if (c && c.fresh) { st.rounds.push(A.newRound("Assessment " + (st.rounds.length + 1))); c.fresh = false; A.save(); }
    return A.round(st);
  };

  /* Build the steps of one sitting: the title, the practice sentences, a check with the teacher, the story, the end.
     opts.skills = the skills the teacher chose. With more than one, they take turns from sentence to sentence. */
  S.plan = function (st) {
    const c = st.current; let k = 0, t = 0;
    c.steps.forEach((s, idx) => {
      if (s.kind !== "page" || !s.phase || idx < c.i) return;
      if (s.phase === "practice") { s.skill = c.skills[t++ % c.skills.length]; return; }
      for (let n = 0; n < c.skills.length; n++) {                 // the next chosen skill that this sentence has not been asked yet
        const sk = c.skills[(k + n) % c.skills.length], item = A.itemFor(sk, s.page);
        if (item && !c.done[item.id] && (c.redo || !A.round(st).results[item.id])) { s.skill = sk; k += n + 1; return; }
      }
      s.skill = null;
    });
  };
  S.start = function (st, bookId, opts) {
    opts = opts || {};
    const book = S.book(bookId);
    const steps = [{ kind: "cover" }];
    book.pages.forEach((pg, n) => {
      steps.push({ kind: "page", page: n, phase: pg.practice ? "practice" : pg.q ? "test" : "" });
      if (pg.practice && !(book.pages[n + 1] || {}).practice) steps.push({ kind: "check" });
    });
    steps.push({ kind: "end" });
    const skills = (opts.skills && opts.skills.length ? opts.skills : ["naming"]).slice();
    st.current = {
      book: bookId, skills: skills, used: [], redo: !!opts.fresh, done: {}, steps: steps, i: 0, startedAt: new Date().toISOString(),
      format: opts.format || "screen", choices: A.SETTINGS.choices, mode: null, fresh: !!opts.fresh,
      warmup: [], lastItem: null, scored: 0, stickers: 0
    };
    S.plan(st);
    A.save();
    return st.current;
  };
  /* The teacher changes the skills in the middle of the story: the sentences still to come are planned again. */
  S.setSkills = function (st, skills) { const c = st.current; if (!skills.length) return; c.skills = skills.slice(); const i = c.i; c.i = i + 1; S.plan(st); c.i = i; A.save(); };

  /* The question after this sentence, or null if there is none. */
  S.item = function (step, st) {
    st = st || A.cur();
    const c = st.current;
    if (!c || !step || step.kind !== "page" || !step.phase || !step.skill) return null;
    const item = A.itemFor(step.skill, step.page);
    if (!item) return null;
    if (step.phase === "test" && c.done[item.id]) return null;
    return item;
  };
  S.step = st => st.current.steps[st.current.i];
  /* With the story switched off (or the plain display on), only the pages with a question are shown. */
  S.storyOn = st => st.profile.story && !st.profile.simple;
  const skip = (st, s) => s && !S.storyOn(st) && (s.kind === "cover" || (s.kind === "page" && !S.item(s, st)));
  S.next = function (st) {
    const c = st.current;
    do { c.i++; } while (skip(st, c.steps[c.i]));
    A.save();
  };
  S.skipInitial = function (st) { const c = st.current; while (skip(st, c.steps[c.i])) c.i++; };
  S.teachAgain = function (st) { const c = st.current; c.i = c.steps.findIndex(s => s.phase === "practice"); A.save(); };
  S.skipTest = function (st) { const c = st.current; S.step(st).skill = null; A.save(); };
  S.progress = function (st) {
    const c = st.current;
    const leftNow = c.steps.slice(c.i).filter(s => s.phase === "test" && S.item(s, st)).length;
    return { done: c.stickers, total: c.stickers + leftNow };
  };

  /* Record an answer. chosen is a choice, or "unclear" / "noresponse". meta.assist = the teacher helped. */
  S.answer = function (st, chosen, meta) {
    const c = st.current, step = S.step(st), item = S.item(step, st), now = new Date().toISOString();
    const special = chosen === "unclear" || chosen === "noresponse";
    const correct = !special && chosen === item.target;
    if (step.phase === "practice") { c.warmup.push({ id: item.id, correct: correct }); A.save(); return { correct: correct }; }
    if (step.phase !== "test") return { correct: correct };
    const r = S.ensureRound(st);
    const attempt = { chosen: special ? null : chosen, special: special ? chosen : null, correct: correct, rt: meta.rt, n: meta.n, mode: meta.mode, format: c.format, support: !!meta.assist, t: now };
    const rec = r.results[item.id] = { attempts: [attempt], flags: [], date: now, mode: meta.mode, n: meta.n, book: c.book };
    if (meta.n !== A.SETTINGS.choices) rec.flags.push("choices");
    if (meta.assist) rec.flags.push("assisted");
    if (special) { rec.status = chosen; rec.chosen = null; }
    else { rec.status = correct ? (meta.assist ? "support" : "independent") : "notyet"; rec.chosen = chosen; }
    c.done[item.id] = true; c.scored++; c.stickers++; c.lastItem = item.id;
    if (c.used.indexOf(item.task) < 0) c.used.push(item.task);
    A.save();
    return { correct: correct };
  };

  /* The teacher corrects an answer that was recorded by accident. The first answer is kept. */
  S.fix = function (st, itemId, chosen) {
    const r = A.round(st), rec = r.results[itemId], item = A.itemById(itemId);
    if (!rec) return;
    if (!rec.original) rec.original = { status: rec.status, chosen: rec.chosen };
    if (chosen === "unclear" || chosen === "noresponse") { rec.status = chosen; rec.chosen = null; }
    else { rec.chosen = chosen; rec.status = chosen === item.target ? (rec.flags.includes("assisted") ? "support" : "independent") : "notyet"; }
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
    A.round(st).sittings.push({ startedAt: c.startedAt, endedAt: new Date().toISOString(), part: (c.used.length ? c.used : c.skills).join(", "), book: c.book,
      reason: reason, why: why || null, scored: c.scored, method: st.profile.method, format: c.format,
      practice: c.warmup.filter(w => w.correct).length + "/" + c.warmup.length });
    st.current = null;   // answers are saved letter by letter, so the next sitting asks only the letters not yet checked
    A.save();
  };
})();
