/* SESSION ENGINE: builds a sitting from a story book, records answers, closes the sitting.
   No screen code here. */
(function () {
  const A = window.AAC;
  const S = A.Session = {};

  S.book = id => A.BOOKS.find(b => b.id === id);
  /* Pages of the book whose question for this skill is not answered yet in this assessment. */
  S.left = function (st, task, fresh, bookId) {
    const r = A.round(st), all = A.itemsOf(task).filter(i => !bookId || i.book === bookId);
    return fresh ? all : all.filter(i => !r.results[i.id]);
  };
  /* A new assessment is created only when its first answer or note is saved, so no empty assessments are left behind. */
  S.ensureRound = function (st) {
    const c = st.current;
    if (c && c.fresh) { st.rounds.push(A.newRound("Assessment " + (st.rounds.length + 1))); c.fresh = false; A.save(); }
    return A.round(st);
  };

  /* Build the steps of one sitting: the title, the practice sentences, a check with the teacher, the story, the end.
     opts.skills = the skills the teacher chose. With more than one, they take turns from sentence to sentence.

     Each step has a queue of questions (step.queue). Usually one: the chosen skill, about the word in that sentence.
     When both letter names and letter sounds are chosen, every letter is asked both ways, as Andrea described:
     first one way in its own sentence, then the other way two sentences later ("Remember the cat? ..."). */
  S.plan = function (st) {
    const c = st.current, r = A.round(st); let k = 0, t = 0;
    const open = item => item && !c.done[item.id] && (c.redo || !r.results[item.id]);
    const both = c.skills.indexOf("naming") >= 0 && c.skills.indexOf("sound") >= 0;
    const story = c.steps.filter(s => s.kind === "page" && s.phase === "test");
    story.forEach((s, n) => {
      if (c.steps.indexOf(s) < c.from) return;
      s.queue = [];
      if (!s.last) {
        for (let m = 0; m < c.skills.length; m++) {               // the next chosen skill that this sentence has not been asked yet
          const sk = c.skills[(k + m) % c.skills.length], item = A.itemFor(sk, s.page, c.book);
          if (open(item)) { s.queue.push(item.id); s.first = sk; k += m + 1; break; }
        }
        if (!s.queue.length) s.first = null;
      }
      if (both) (s.last ? [n - 2, n - 1] : [n - 2]).forEach(b => {      // the same letter the other way, a little later
        const prev = story[b]; if (!prev || prev.last) return;
        const other = prev.first === "naming" ? "sound" : prev.first === "sound" ? "naming" : null;
        const item = other && A.itemFor(other, prev.page, c.book);
        if (open(item)) { s.queue.push(item.id); c.echo[item.id] = true; }
      });
    });
    c.steps.forEach((s, idx) => { if (s.phase === "practice" && idx >= c.from) { const it = A.itemFor(c.skills[t++ % c.skills.length], s.page, c.book) || A.itemFor(c.skills[0], s.page, c.book); s.queue = it ? [it.id] : []; } });
  };
  S.start = function (st, bookId, opts) {
    opts = opts || {};
    const book = S.book(bookId);
    const steps = [{ kind: "cover" }];
    const skills = (opts.skills && opts.skills.length ? opts.skills : ["naming"]).slice();
    /* Practice is optional: the teacher chooses 0 to 3 unscored warm-up questions (0 = the real questions start at once). */
    let warm = Math.max(0, Math.min(3, opts.practice || 0)), had = 0;
    book.pages.forEach((pg, n) => {
      const last = n === book.pages.length - 1;
      if (pg.practice) { if (had < warm && A.itemFor(skills[0], n, bookId)) { had++; steps.push({ kind: "page", page: n, phase: "practice" }); } return; }
      if (had && !steps.some(s => s.kind === "check") && pg.q) steps.push({ kind: "check" });
      steps.push({ kind: "page", page: n, phase: (pg.q || last) ? "test" : "intro", last: last && !pg.q });
    });
    steps.push({ kind: "end" });
    st.current = {
      book: bookId, skills: skills, used: [], redo: !!opts.fresh, done: {}, echo: {}, extras: 0, from: 0, steps: steps, i: 0, startedAt: new Date().toISOString(),
      format: opts.format || "screen", choices: A.SETTINGS.choices, mode: null, fresh: !!opts.fresh,
      warmup: [], lastItem: null, scored: 0, stickers: 0
    };
    S.plan(st);
    A.save();
    /* RESUME: when some questions of this story and skill are already answered, the story opens at the first question still open.
       The sentences before it are not read again; the wagon already holds what was met on the way. Back still shows them. */
    const cur = st.current;
    if (!cur.redo) {
      const r = A.round(st);
      const answered = A.ITEMS.some(i => i.book === bookId && skills.indexOf(i.task) >= 0 && r.results[i.id]);
      const k = steps.findIndex(s => s.phase === "test" && S.item(s, st));
      if (answered && k > 0) { if (had) cur.resume = k; else cur.i = k; }      // with practice questions first, the jump comes after the practice
      A.save();
    }
    return st.current;
  };
  /* The teacher changes the skills in the middle of the story: the sentences still to come are planned again. */
  S.setSkills = function (st, skills) { const c = st.current; if (!skills.length) return; c.skills = skills.slice(); c.from = c.i + 1; S.plan(st); A.save(); };

  /* The next question of this step, or null if there is none (left). */
  S.item = function (step, st) {
    st = st || A.cur();
    const c = st.current;
    if (!c || !step || step.kind !== "page" || !step.queue) return null;
    const id = step.queue.find(x => step.phase === "practice" || !c.done[x]);
    return id ? A.itemById(id) : null;
  };
  S.step = st => st.current.steps[st.current.i];
  /* With the story switched off (or the plain display on), only the pages with a question are shown. */
  S.storyOn = st => st.profile.story && !st.profile.simple;
  const skip = (st, s) => s && !S.storyOn(st) && (s.kind === "cover" || (s.kind === "page" && !S.item(s, st)));
  S.next = function (st) {
    const c = st.current;
    if (c.steps[c.i].kind === "check") c.checkDone = true;
    do { c.i++; } while (skip(st, c.steps[c.i]) || (c.steps[c.i].kind === "check" && c.checkDone));     // the teacher is asked about the practice only once
    if (c.resume) { if (c.steps[c.i].phase === "test" && c.i < c.resume) c.i = c.resume; if (c.i >= c.resume) c.resume = 0; }      // after the practice, straight to the first open question
    A.save();
  };
  /* Back to the sentence before (teacher-guided mode). Answers already given stay as they are: a question that is answered is not asked again. */
  S.prevIndex = function (st) { const c = st.current; const ph = c.steps[c.i].phase; let k = c.i - 1; while (k > 0 && (c.steps[k].kind !== "page" || skip(st, c.steps[k]))) k--;
    return k > 0 || (k === 0 && c.i > 0 && !skip(st, c.steps[0])) ? k : -1; };      // Back goes all the way to the title page, through the practice and the beginning too
  S.prev = function (st) { const k = S.prevIndex(st); if (k < 0) return false; st.current.i = k; A.save(); return true; };
  /* Going back to a sentence whose question was saved as "No response": the question is open again, so the child gets another try.
     Until a new answer is given, the record stays "No response". Any other answer is kept and not asked again. */
  S.reopen = function (st, step) {
    const c = st.current; if (!c || c.fresh || !step || step.kind !== "page" || step.phase !== "test" || !step.queue) return;
    const r = A.round(st), none = id => r.results[id] && r.results[id].status === "noresponse";
    c.again = c.again || {};
    step.queue.forEach(id => { if (c.done[id] && none(id)) { delete c.done[id]; c.again[id] = true; } });
    if (!step.last && !step.queue.some(id => !c.done[id])) c.skills.some(sk => {                 // "No response" from an earlier sitting of this assessment
      const it = A.itemFor(sk, step.page, c.book);
      if (it && !it.teach && !c.done[it.id] && none(it.id) && step.queue.indexOf(it.id) < 0) { step.queue.push(it.id); return true; }
      return false; });
    A.save();
  };
  S.skipInitial = function (st) { const c = st.current; while (skip(st, c.steps[c.i])) c.i++; };
  S.teachAgain = function (st) { const c = st.current; c.checkDone = false; c.i = c.steps.findIndex(s => s.phase === "practice"); A.save(); };
  S.skipTest = function (st) { const c = st.current, it = S.item(S.step(st), st); if (it) c.done[it.id] = true; A.save(); };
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
    const attempt = { chosen: special ? null : chosen, special: special ? chosen : null, correct: correct, rt: meta.rt, n: meta.n, mode: meta.mode, format: c.format, support: !!meta.assist, t: now,
      order: meta.order || A.choicesFor(item, meta.n || 3) };                 // the choices as they were shown, left to right
    const rec = r.results[item.id] = { attempts: [attempt], flags: [], date: now, mode: meta.mode, n: meta.n, book: c.book };
    if (meta.n !== A.SETTINGS.choices) rec.flags.push("choices");
    if (meta.assist) rec.flags.push("assisted");
    if (special) { rec.status = chosen; rec.chosen = null; }
    else { rec.status = correct ? (meta.assist ? "support" : "independent") : "notyet"; rec.chosen = chosen; }
    const again = !!(c.again && c.again[item.id]); if (again) delete c.again[item.id];      // asked a second time after "No response": it is one question, counted once
    c.done[item.id] = true; if (!again) { c.scored++; c.stickers++; } c.lastItem = item.id;
    if (!again && item.page !== step.page) c.extras++;                     // a "remember the ...?" question: it earns a balloon for the party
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

  /* The teacher marks, after the answer was given, that it was given with help (or takes the mark off again). */
  S.help = function (st, itemId, on) {
    const rec = A.round(st).results[itemId]; if (!rec || rec.status === "unclear" || rec.status === "noresponse") return;
    const k = rec.flags.indexOf("assisted");
    if (on && k < 0) rec.flags.push("assisted"); if (!on && k >= 0) rec.flags.splice(k, 1);
    if (rec.attempts[0]) rec.attempts[0].support = !!on;
    if (on && rec.status === "independent") rec.status = "support"; else if (!on && rec.status === "support") rec.status = "independent";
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
