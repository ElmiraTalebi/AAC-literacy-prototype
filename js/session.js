/* SESSION ENGINE: which item comes next, how answers are scored, when support is offered.
   No screen code here. The rules use the numbers in data/settings.js. */
(function () {
  const A = window.AAC;
  const S = A.Session = {};

  /* Which tasks of a section still have items to give in this assessment round. */
  S.remaining = function (st, task, fresh) {
    const r = A.round(st);
    return fresh ? A.itemsOf(task) : A.itemsOf(task).filter(i => !r.results[i.id]);
  };
  /* A new assessment is created only when its first answer or note is saved, so no empty assessments are left behind. */
  S.ensureRound = function (st) {
    const c = st.current;
    if (c && c.fresh) { st.rounds.push(A.newRound("Assessment " + (st.rounds.length + 1))); c.fresh = false; A.save(); }
    return A.round(st);
  };
  S.gateOpen = function (st, task) {
    const gate = A.TASKS[task].gate;
    if (!gate) return true;
    const r = A.round(st), items = A.itemsOf(gate);
    const ind = items.filter(i => r.results[i.id] && r.results[i.id].status === "independent").length;
    return !A.SETTINGS.digraphCriterion || ind / items.length >= A.SETTINGS.digraphCriterion;
  };

  /* Build the list of steps for one sitting.
     opts.from = the part the teacher pressed Start on.
     Order: plan card, story page 1, three practice items (not scored, the right answer is shown), then the scored items. The middle story pages are spread evenly between the scored items; the last page closes the sitting. */
  S.start = function (st, sectionId, opts) {
    opts = opts || {};
    const sec = A.SECTIONS.find(s => s.id === sectionId);
    const body = [];
    let budget = A.SETTINGS.itemsPerSitting || Infinity;
    const tasks = opts.from ? [opts.from] : sec.tasks;
    const skipped = [];
    tasks.forEach(task => {
      if (budget <= 0) return;
      if (task !== opts.from && !S.gateOpen(st, task)) { skipped.push(task); return; }
      const todo = S.remaining(st, task, opts.fresh).slice(0, budget);
      if (!todo.length) return;
      A.EXAMPLES[task].practice.forEach(x => body.push({ kind: "item", id: x.id, phase: "practice" }));
      todo.forEach(i => { body.push({ kind: "item", id: i.id, phase: "test" }); budget--; });
    });
    const P = A.STORIES[st.profile.topic].pages.length, T = body.filter(s => s.phase === "test").length;
    const steps = [{ kind: "plan" }, { kind: "story", page: 0 }];
    let seen = 0;
    body.forEach(s => {
      if (s.phase === "test") {
        for (let k = 1; k <= P - 2; k++) if (Math.round(k * T / (P - 1)) === seen) steps.push({ kind: "story", page: k });
        seen++;
      }
      steps.push(s);
    });
    steps.push({ kind: "story", page: P - 1 }, { kind: "end" });
    st.current = {
      section: sectionId, steps: steps, i: 0, startedAt: new Date().toISOString(),
      format: opts.format || "screen", choices: A.SETTINGS.choices, mode: null, fresh: !!opts.fresh,
      miss: {}, notYet: {}, stopped: [], skipped: skipped, rts: [], warmup: [], lastItem: null, scored: 0
    };
    A.save();
    return st.current;
  };

  S.item = function (step) {
    const m = /^(.+)-practice-(\d+)$/.exec(step.id);
    return m ? A.EXAMPLES[m[1]].practice[m[2] - 1] : A.itemById(step.id);
  };
  S.step = st => st.current.steps[st.current.i];
  S.storyOn = st => st.profile.story && !st.profile.simple && st.current.format !== "paper";
  S.next = function (st) {
    const c = st.current;
    do { c.i++; } while (c.steps[c.i] && c.steps[c.i].kind === "story" && !S.storyOn(st));
    A.save();
  };
  S.skipInitialStory = function (st) {
    const c = st.current;
    while (c.steps[c.i] && c.steps[c.i].kind === "story" && !S.storyOn(st)) c.i++;
  };
  S.progress = function (st) {
    const tests = st.current.steps.filter(s => s.kind === "item" && s.phase === "test" && !s.support);
    const done = st.current.steps.slice(0, st.current.i).filter(s => s.kind === "item" && s.phase === "test" && !s.support).length;
    return { done: done, total: tests.length };
  };

  function median(a) { const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }

  /* Record an answer. chosen is a choice, or "unclear" / "noresponse". Returns what happened. */
  S.answer = function (st, chosen, meta) {
    const c = st.current, step = S.step(st), item = S.item(step), now = new Date().toISOString();
    const r = step.phase === "test" ? S.ensureRound(st) : A.round(st);
    const special = chosen === "unclear" || chosen === "noresponse";
    const correct = !special && chosen === item.target;
    if (step.phase === "practice") { c.warmup.push({ id: item.id, correct: correct }); A.save(); return { correct: correct }; }
    if (step.phase !== "test") return { correct: correct };

    const task = item.task, set = A.SETTINGS;
    const attempt = { chosen: special ? null : chosen, special: special ? chosen : null, correct: correct, rt: meta.rt, n: meta.n, mode: meta.mode, format: c.format, support: !!step.support, t: now };
    const rec = r.results[item.id] || (r.results[item.id] = { attempts: [], flags: [] });
    rec.attempts.push(attempt);
    rec.date = now; rec.mode = meta.mode; rec.n = meta.n;
    if (!step.support && meta.n !== set.choices && !rec.flags.includes("choices")) rec.flags.push("choices");
    let insertSupport = false;

    if (special) {
      rec.status = step.support ? "notyet" : chosen; rec.chosen = null;
    } else if (correct) {
      rec.status = step.support ? "support" : "independent"; rec.chosen = chosen;
      c.miss[task] = 0; c.notYet[task] = 0;
    } else {
      rec.status = "notyet"; if (!step.support) rec.chosen = chosen;
      if (!step.support) {
        c.miss[task] = (c.miss[task] || 0) + 1;
        if (set.supportAfterMisses && c.miss[task] >= set.supportAfterMisses) insertSupport = true;
      }
      if (!insertSupport) c.notYet[task] = (c.notYet[task] || 0) + 1;
    }

    /* response-time flags (first attempts only) */
    if (!step.support && !special && meta.rt) {
      if (set.rtFlag && c.rts.length >= set.rtFlag.minResponses) {
        const med = median(c.rts);
        if (meta.rt < med * set.rtFlag.fast) rec.flags.push("fast");
        if (meta.rt > med * set.rtFlag.slow) rec.flags.push("slow");
      }
      c.rts.push(meta.rt);
    }
    if (!step.support) { c.scored++; c.lastItem = item.id; }

    if (insertSupport) c.steps.splice(c.i + 1, 0, { kind: "item", id: item.id, phase: "test", support: true });

    /* stop rule: several "not yet" in a row ends this task for today */
    let stopped = false;
    if (!insertSupport && set.stopTaskAfterNotYet && (c.notYet[task] || 0) >= set.stopTaskAfterNotYet) {
      const before = c.steps.length;
      c.steps = c.steps.filter((s, idx) => idx <= c.i || !(s.kind === "item" && s.phase === "test" && S.item(s).task === task));
      if (c.steps.length < before) { c.stopped.push(task); stopped = true; }
    }
    A.save();
    return { correct: correct, support: insertSupport, stopped: stopped };
  };

  /* The teacher corrects an answer that was recorded by accident. The first answer is kept. */
  S.fix = function (st, itemId, chosen) {
    const r = A.round(st), rec = r.results[itemId], item = A.itemById(itemId);
    if (!rec) return;
    if (!rec.original) rec.original = { status: rec.status, chosen: rec.chosen };
    const hadSupport = rec.attempts.some(a => a.support);
    if (chosen === "unclear" || chosen === "noresponse") { rec.status = chosen; rec.chosen = null; }
    else { rec.chosen = chosen; rec.status = chosen === item.target ? (hadSupport ? "support" : "independent") : "notyet"; }
    rec.corrected = true;
    if (!rec.flags.includes("corrected")) rec.flags.push("corrected");
    A.save();
  };

  S.note = function (st, text, itemId) {
    S.ensureRound(st).notes.push({ t: new Date().toISOString(), text: text, item: itemId || null });
    A.save();
  };

  /* Log the sitting. reason: completed | paused | not-a-good-time. */
  /* Log the sitting. reason: completed | stopped. why: one of A.ENDINGS when stopped early. */
  S.close = function (st, reason, why) {
    const c = st.current; if (!c) return;
    if (c.fresh) { st.current = null; A.save(); return; }   // a new assessment that recorded nothing is not created
    const first = c.steps.find(s => s.kind === "item" && s.phase === "test");
    A.round(st).sittings.push({ startedAt: c.startedAt, endedAt: new Date().toISOString(), section: c.section, part: first ? S.item(first).task : null,
      reason: reason, why: why || null, scored: c.scored, method: st.profile.method, format: c.format,
      practice: c.warmup.filter(w => w.correct).length + "/" + c.warmup.length });
    st.current = null;   // answers are already saved letter by letter, so the next sitting simply continues with the letters not yet checked
    A.save();
  };
})();
