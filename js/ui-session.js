/* THE ASSESSMENT SCREEN: story pages, the item card, the ways of answering, and the teacher controls. */
(function () {
  const A = window.AAC, h = A.h, S = A.Session;
  const ICON = {
    speaker: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 18h8l10-8v28l-10-8H8z" fill="currentColor"/><path d="M32 16q6 8 0 16M37 10q11 14 0 28" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>',
    ear: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 22a11 11 0 1 1 22 0c0 7-6 8-6 14a6 6 0 0 1-11 3" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M20 23a5 5 0 1 1 10 0c0 3-3 3-3 6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>',
    next: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 24h26M26 12l12 12-12 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  A.ICON = ICON;
  /* a row of buttons where one is selected */
  function seg(options, value, onPick) {
    return h("div", { class: "seg", role: "group" }, options.map(o => h("button", { class: "segb" + (o[0] === value ? " on" : ""), "aria-pressed": o[0] === value ? "true" : "false", onclick: () => onPick(o[0]) }, o[1])));
  }
  A.uiSeg = seg;

  A.views.session = function (root) {
    const st = A.cur();
    if (!st || !st.current) { A.go("menu"); return; }
    if (st.current.steps.some(x => x.kind === "intro")) { st.current = null; A.save(); A.go("menu"); return; }   // a sitting saved by an older version
    const c = st.current, p = st.profile;
    let timers = [], offs = [];
    const ui = { drawer: false, modal: null, practiceMiss: false, locked: false, highlight: false, spoken: -1, t0Step: -1, t0: 0, n: 3, ended: null };
    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(() => clearTimeout(t)); };
    function clear() { timers.forEach(f => f()); timers = []; offs.forEach(f => f()); offs = []; }
    A.onLeave = clear;
    function draw() { clear(); ui.locked = false; A.applyProfile(st); root.replaceChildren(build()); }
    function advance() { ui.practiceMiss = false; ui.highlight = false; S.next(st); draw(); }
    function onKey(fn) { const f = e => fn(e); document.addEventListener("keydown", f); offs.push(() => document.removeEventListener("keydown", f)); }
    const isSwitchKey = e => e.key === " " || e.key === "Enter";
    const typing = e => /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName) && !e.target.classList.contains("choice");
    const modeNow = () => c.mode || (c.format === "paper" ? "Printed cards" : A.METHODS[p.method].mode);
    const speakOnce = text => { if (p.voice && ui.spoken !== c.i && c.format !== "paper") { ui.spoken = c.i; later(() => A.audio.speak(text), 350); } };

    function build() {
      const step = ui.ended ? { kind: "end" } : S.step(st);
      const wrap = h("div", { class: "session" + (c.format === "paper" ? " paper" : "") });
      wrap.append(topbar(), h("div", { class: "stage" }, step.kind === "story" ? storyPage(step) : step.kind === "plan" ? planCard() : step.kind === "end" ? endCard() : itemCard(step)));
      if (!p.hideTeacher && step.kind !== "end") wrap.append(tbar(step));
      if (ui.drawer) wrap.append(drawer(step));
      if (ui.modal) wrap.append(modal(step));
      return wrap;
    }

    /* ----- progress along the top ----- */
    function topbar() {
      const bar = h("div", { class: "topbar" });
      const pr = ui.ended ? { done: 1, total: 1 } : S.progress(st);
      const atPlan = !ui.ended && S.step(st).kind === "plan";
      if (p.progress && !p.simple && pr.total && !atPlan) {
        const pct = Math.min(100, pr.done / pr.total * 100);
        const walker = A.pic(A.STORIES[p.topic].hero, "walker");
        walker.style.left = "calc(" + pct + "% - " + (pct * 0.44).toFixed(1) + "px)";
        bar.append(h("div", { class: "track", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": pr.total, "aria-valuenow": pr.done, "aria-label": "Items done" },
          h("div", { class: "trackfill", style: { width: pct + "%" } }), walker, A.pic(A.STORIES[p.topic].goal, "goal")));
      } else bar.append(h("div", { class: "track ghost" }));
      if (p.hideTeacher && !ui.ended) {
        const corner = h("button", { class: "corner", "aria-label": "Hold for one second to open teacher controls", title: "Hold to open teacher controls" });
        let t = null;
        corner.addEventListener("pointerdown", () => { t = setTimeout(() => { ui.drawer = true; draw(); }, 1000); });
        ["pointerup", "pointerleave", "pointercancel"].forEach(ev => corner.addEventListener(ev, () => clearTimeout(t)));
        corner.addEventListener("keydown", e => { if (e.key === "Enter") { ui.drawer = true; draw(); } });
        bar.append(corner);
      }
      return bar;
    }

    /* ----- story page ----- */
    function storyPage(step) {
      const pages = A.STORIES[p.topic].pages, pg = pages[step.page % pages.length];
      speakOnce(pg.text);
      if (p.method === "scan") onKey(e => { if (isSwitchKey(e) && !typing(e) && !ui.modal && !ui.drawer) { e.preventDefault(); advance(); } });
      return h("div", { class: "story" },
        h("div", { class: "scene", html: A.scene(pg), role: "img", "aria-label": "Story picture" }),
        h("div", { class: "storyfoot" },
          h("span", { class: "booktitle" }, A.STORIES[p.topic].title + " \u00b7 " + (step.page % pages.length + 1) + " of " + pages.length),
          h("p", { class: "storytext" }, pg.text),
          h("div", { class: "storybtns" },
            p.voice ? h("button", { class: "bigbtn", "aria-label": "Read the page aloud", html: ICON.speaker, onclick: () => A.audio.speak(pg.text) }) : null,
            h("button", { class: "bigbtn next", "aria-label": "Next", html: ICON.next, onclick: advance }))));
    }

    /* ----- one card for the teacher at the start: who does what, in order ----- */
    function planCard() {
      const tests = c.steps.filter(s => s.kind === "item" && s.phase === "test" && !s.support).map(S.item);
      const tasks = tests.map(i => i.task).filter((t, i, a) => a.indexOf(t) === i);
      const row = (who, text) => h("li", { class: "planrow" }, h("span", { class: "whochip " + who }, who === "teacher" ? "You" : st.name), h("span", null, text));
      const rows = [];
      if (S.storyOn(st)) rows.push(row("teacher", "Read the story \u201c" + A.STORIES[p.topic].title + "\u201d together. A page comes up every few letters."));
      if (c.steps.some(s => s.phase === "warmup")) rows.push(row("student", "Warm-up: finds 3 matching letters. Not scored."));
      tasks.forEach(t => {
        const n = tests.filter(i => i.task === t).length, title = A.TASKS[t].title;
        rows.push(h("li", { class: "plantask" }, title));
        rows.push(row("teacher", "You show one."));
        rows.push(row("student", "Tries one with your help."));
        rows.push(row("student", "Answers " + n + " alone. These are scored."));
      });
      return h("div", { class: "intro plan" },
        h("span", { class: "eyebrow" }, "For the teacher"),
        h("h2", null, "Today\u2019s sitting"),
        h("ol", { class: "planlist" }, rows),
        h("p", { class: "hint" }, "The coloured label at the top of each screen always says whose turn it is." + (c.format === "paper" ? " Printed cards: have the strips ready." : "")),
        c.skipped.length ? h("p", { class: "hint" }, A.TASKS[c.skipped[0]].title + " opens once more single sounds are known.") : null,
        h("button", { class: "btn primary big", onclick: advance }, "Begin"));
    }

    /* ----- the item card ----- */
    function itemCard(step) {
      const item = S.item(step), task = A.TASKS[item.task];
      const n = step.support ? 2 : (step.phase === "test" || step.phase === "warmup") ? c.choices : 3;
      const choices = A.choicesFor(item, n);
      ui.n = choices.length;
      const card = h("div", { class: "card phase-" + step.phase + (step.support ? " support" : "") + (p.aacGrid ? " grid" : "") });
      const teacherTurn = step.phase === "model";
      const what = step.phase === "model" ? "show how" : step.phase === "practice" ? "practice" : step.support ? "second try, with your help" : step.phase === "warmup" ? "warm-up" : "";
      card.classList.add(teacherTurn ? "who-teacher" : "who-student");
      card.append(h("div", { class: "turn " + (teacherTurn ? "teacher" : "student") },
        h("b", null, teacherTurn ? "Teacher\u2019s turn" : st.name + "\u2019s turn"), what ? h("span", null, what) : null,
        step.phase === "model" || step.phase === "practice" ? h("span", { class: "turntask" }, task.title) : null));
      if (c.format === "paper") card.append(h("div", { class: "paperbanner" }, "Printed cards: strip ", h("b", null, A.code(item)), ". The student answers on the cards. Tap what they chose."));
      card.append(prompt(item, task, step));
      const row = h("div", { class: "choices n" + choices.length });
      const pos = choices.length === 3 ? ["Left", "Middle", "Right"] : choices.length === 2 ? ["Left", "Right"] : choices.map((_, i) => "Choice " + (i + 1));
      choices.forEach((ch, idx) => {
        const b = h("button", { class: "choice", "data-v": ch, "aria-label": item.choiceType === "pic" ? "picture: " + ch.replace("+", " and ") : "letter " + ch },
          item.choiceType === "pic" ? A.pic(ch) : h("span", { class: "letter" + (ch.length > 1 ? " two" : "") }, ch),
          c.format === "paper" ? h("span", { class: "pos" }, pos[idx]) : null);
        if (ui.practiceMiss && ch === item.target) b.classList.add("shown");
        row.append(b);
      });
      card.append(row);
      const press = wire(step, item, row);
      if (press) card.addEventListener("pointerdown", e => { if (!e.target.closest(".speakbtn,.bigbtn")) press(); });
      if (ui.practiceMiss) card.append(h("button", { class: "bigbtn next", "aria-label": "Next", html: ICON.next, onclick: advance }));
      return card;
    }

    function prompt(item, task, step) {
      const cls = "prompt" + (ui.highlight ? " hl" : "");
      const say = () => { A.audio.speak(A.fill(task.speak, item)); ui.t0 = performance.now(); };
      if (task.speak && step.phase !== "model") speakOnce(A.fill(task.speak, item));
      const speaker = (p.voice && c.format !== "paper") ? h("button", { class: "speakbtn", "aria-label": "Hear it again", html: ICON.speaker, onclick: say }) : null;
      if (task.prompt === "model") return h("div", { class: cls }, h("div", { class: "modelletter" }, h("span", { class: "letter" }, item.target)));
      if (task.prompt === "voice") return h("div", { class: cls }, speaker || h("div", { class: "listen", html: ICON.ear }));
      if (task.prompt === "teacher") return h("div", { class: cls }, h("div", { class: "listen", html: ICON.ear, role: "img", "aria-label": "Listen to your teacher" }));
      if (task.prompt === "word") return h("div", { class: cls }, A.pic(item.pic, "promptpic"), speaker);
      return h("div", { class: cls }, h("div", { class: "readtext" + (item.text.length > 8 ? " long" : "") }, item.text));
    }

    /* ----- answering: touch, teacher-recorded, dwell, switch scanning ----- */
    function wire(step, item, row) {
      const method = (step.phase === "model" || c.format === "paper") ? "partner" : p.method;
      const cells = Array.from(row.children);
      if (ui.t0Step !== c.i) { ui.t0Step = c.i; ui.t0 = performance.now(); }
      function choose(cell) {
        const v = cell.getAttribute("data-v");
        if (ui.locked || ui.modal || ui.drawer) return;
        if (step.phase === "model") {
          if (v !== item.target) return;
          ui.locked = true; cell.classList.add("shown"); if (p.sounds) A.audio.blip(); later(advance, 1100); return;
        }
        if (step.phase === "practice") {
          if (ui.practiceMiss) return;
          ui.locked = true; if (p.sounds) A.audio.blip();
          if (v === item.target) { cell.classList.add("shown"); later(advance, 1100); }
          else { cell.classList.add("picked"); ui.practiceMiss = true; later(draw, 700); }
          return;
        }
        ui.locked = true; if (p.sounds) A.audio.blip();
        cell.classList.add(p.animations ? "picked" : "pickedstill");
        S.answer(st, v, { rt: Math.round(performance.now() - ui.t0), n: cells.length, mode: modeNow() });
        later(advance, A.SETTINGS.nextDelayMs);
      }
      if (ui.practiceMiss) return null;
      if (method === "scan") {
        let idx = -1;
        const tick = () => { cells.forEach(x => x.classList.remove("scan")); idx = (idx + 1) % cells.length; cells[idx].classList.add("scan"); };
        later(function loop() { if (!ui.locked && !ui.modal && !ui.drawer) tick(); later(loop, p.scanMs); }, 700);
        const press = () => { if (idx >= 0) choose(cells[idx]); };
        onKey(e => { if (isSwitchKey(e) && !typing(e)) { e.preventDefault(); press(); } });
        return press;
      }
      cells.forEach(cell => {
        cell.addEventListener("click", () => choose(cell));
        if (method === "dwell") {
          let t = null;
          cell.style.setProperty("--dwell", p.dwellMs + "ms");
          cell.addEventListener("pointerenter", e => { if (e.pointerType === "touch" || ui.locked) return; cell.classList.add("dwelling"); t = setTimeout(() => choose(cell), p.dwellMs); });
          cell.addEventListener("pointerleave", () => { cell.classList.remove("dwelling"); clearTimeout(t); });
          offs.push(() => clearTimeout(t));
        }
      });
      return null;
    }

    function special(kind) {
      const step = S.step(st);
      if (ui.locked || step.kind !== "item" || (step.phase !== "test" && step.phase !== "warmup")) return;
      ui.locked = true; ui.drawer = false;
      S.answer(st, kind, { rt: null, n: ui.n, mode: modeNow() });
      later(advance, 250);
    }

    /* ----- teacher bar ----- */
    function scriptFor(step) {
      if (step.kind === "story") return "Read the page together, then press the arrow.";
      if (step.kind === "plan") return "This card is for you. Press Begin when ready.";
      if (step.kind === "end") return "";
      const item = S.item(step), t = A.TASKS[item.task];
      if (step.phase === "model") return A.fill(t.model || t.script, item);
      if (step.phase === "practice" && ui.practiceMiss) return "The right answer is outlined. Try it together, then press the arrow.";
      if (c.format === "paper") return A.fill(t.paper, item);
      if (step.phase === "practice") return A.fill(t.practice || t.script, item);
      if (step.support) return A.fill(t.support || t.script, item) + " Two choices only.";
      return A.fill(t.script, item);
    }
    function modeSelect() {
      const sel = h("select", { id: "answered-by", class: "sel", "aria-label": "How the student answered" }, A.MODES.map(m => h("option", { value: m }, m)));
      sel.value = modeNow();
      sel.addEventListener("change", () => { c.mode = sel.value; A.save(); });
      return h("label", { class: "selwrap", for: "answered-by" }, "Answered by ", sel);
    }
    function quickBtns(step) {
      const scored = step.kind === "item" && (step.phase === "test" || step.phase === "warmup");
      return [
        scored ? h("button", { class: "tbtn", onclick: () => special("unclear") }, h("span", { class: "gl" }, "?"), "Unclear") : null,
        scored ? h("button", { class: "tbtn", onclick: () => special("noresponse") }, h("span", { class: "gl" }, "\u2013"), "No response") : null,
        h("button", { class: "tbtn", onclick: () => { ui.modal = "note"; draw(); } }, h("span", { class: "gl" }, "\u270e"), "Note"),
        h("button", { class: "tbtn", onclick: () => { ui.modal = "pause"; draw(); } }, h("span", { class: "gl" }, "\u275a\u275a"), "Pause")
      ];
    }
    function scriptNodes(text) {
      const m = /^"([^"]+)"\s*(.*)$/.exec(text);
      return m ? [h("span", { class: "say" }, h("span", { class: "saytag" }, "Say"), "\u201c" + m[1] + "\u201d"), m[2] ? h("span", { class: "tip" }, m[2]) : null] : [h("span", { class: "tip solo" }, text)];
    }
    function tbar(step) {
      const item = step.kind === "item" ? S.item(step) : null;
      return h("div", { class: "tbar" },
        h("div", { class: "tscript" }, item ? h("span", { class: "tcode", title: "Item code, also printed on the card strip" }, A.code(item)) : null, scriptNodes(scriptFor(step))),
        h("div", { class: "tbtns" },
          (p.method === "partner" || c.format === "paper") && item ? modeSelect() : null,
          quickBtns(step),
          h("button", { class: "tbtn more", onclick: () => { ui.drawer = true; draw(); } }, h("span", { class: "gl" }, "\u2261"), "More")));
    }

    /* ----- teacher drawer ----- */
    function sw(label, key, obj) {
      obj = obj || p;
      return h("button", { class: "sw" + (obj[key] ? " on" : ""), role: "switch", "aria-checked": obj[key] ? "true" : "false", onclick: () => { obj[key] = !obj[key]; A.save(); draw(); } }, h("span", { class: "knob" }), label);
    }
    function drawer(step) {
      const set = (fn) => () => { fn(); A.save(); draw(); };
      const item = step.kind === "item" ? S.item(step) : null;
      return h("div", { class: "scrim", onclick: e => { if (e.target.classList.contains("scrim")) { ui.drawer = false; draw(); } } },
        h("aside", { class: "drawer", "aria-label": "Teacher controls" },
          h("div", { class: "dhead" }, h("h3", null, "Teacher controls"), h("button", { class: "btn", onclick: () => { ui.drawer = false; draw(); } }, "Close")),
          p.hideTeacher ? h("section", null, h("h4", null, "This item"), item ? h("p", { class: "dscript" }, h("b", null, A.code(item) + " "), scriptFor(step)) : h("p", { class: "dscript" }, scriptFor(step)), h("div", { class: "drow" }, quickBtns(step))) : null,
          h("section", null, h("h4", null, "How the student answers"),
            seg(Object.keys(A.METHODS).map(k => [k, A.METHODS[k].label]), p.method, v => { p.method = v; c.mode = null; A.save(); draw(); }),
            h("p", { class: "hint" }, A.METHODS[p.method].help),
            h("button", { class: "btn", onclick: () => { ui.modal = "method"; ui.drawer = false; draw(); } }, "This method is not working")),
          h("section", null, h("h4", null, "Choices per item"),
            h("div", { class: "drow" },
              h("button", { class: "btn", disabled: c.choices <= 2, "aria-label": "Fewer choices", onclick: set(() => c.choices--) }, "−"),
              h("b", { class: "num" }, c.choices),
              h("button", { class: "btn", disabled: c.choices >= 4, "aria-label": "More choices", onclick: set(() => c.choices++) }, "+")),
            h("p", { class: "hint" }, "The number shown is saved with each result, because it changes how results compare.")),
          h("section", null, h("h4", null, "Screen or printed cards"),
            seg([["screen", "On screen"], ["paper", "Printed cards"]], c.format, v => { c.format = v; c.mode = null; A.save(); draw(); }),
            h("p", { class: "hint" }, "You can switch at any time. Answers already recorded are kept.")),
          h("section", null, h("h4", null, "Help with this item"),
            h("div", { class: "drow" },
              h("button", { class: "btn", onclick: () => { ui.highlight = true; ui.drawer = false; draw(); } }, "Highlight the prompt"),
              h("button", { class: "btn", disabled: !c.lastItem, onclick: () => { ui.modal = "fix"; ui.drawer = false; draw(); } }, "Fix the last answer"))),
          h("section", null, h("h4", null, "Display and sound"),
            h("div", { class: "swgrid" }, sw("High contrast", "contrast"), sw("Plain display", "simple"), sw("Story", "story"), sw("Progress character", "progress"),
              sw("Selection sound", "sounds"), sw("Selection animation", "animations"), sw("Computer voice", "voice"), sw("Hide the teacher bar", "hideTeacher"))),
          h("section", null, h("h4", null, "Stop"),
            h("div", { class: "drow" }, h("button", { class: "btn", onclick: () => { ui.modal = "pause"; ui.drawer = false; draw(); } }, "Pause or stop for today")))));
    }

    /* ----- small dialogs ----- */
    function modal(step) {
      const close = () => { ui.modal = null; draw(); };
      let body;
      if (ui.modal === "note") {
        const ta = h("textarea", { id: "note-text", rows: 3, placeholder: "What might have affected this sitting or this item?" });
        const item = (!ui.ended && step.kind === "item") ? S.item(step) : null;
        body = [h("h3", null, "Add a note"),
          h("p", { class: "hint" }, item ? "Saved with item " + A.code(item) + " and shown with the results." : "Saved with today's results."),
          h("div", { class: "chips" }, A.NOTE_CHIPS.map(t => h("button", { class: "chip", onclick: () => { ta.value = (ta.value ? ta.value.replace(/\s*$/, "") + ". " : "") + t; ta.focus(); } }, t))),
          h("label", { for: "note-text", class: "vh" }, "Note"), ta,
          h("div", { class: "drow end" }, h("button", { class: "btn", onclick: close }, "Cancel"),
            h("button", { class: "btn primary", onclick: () => { if (ta.value.trim()) S.note(st, ta.value.trim(), item && step.phase === "test" ? item.id : null); close(); } }, "Save note"))];
      } else if (ui.modal === "pause") {
        const leave = reason => () => { S.close(st, reason); clear(); A.go("menu"); };
        body = [h("h3", null, "Paused"),
          h("p", null, "Every answer so far is saved. If you stop, the next sitting carries on with the letters not yet checked."),
          h("div", { class: "stack" },
            h("button", { class: "btn primary big", onclick: close }, "Carry on"),
            h("button", { class: "btn big", onclick: leave("paused") }, "Stop for today"),
            h("button", { class: "btn big", onclick: leave("not-a-good-time") }, "Not a good time to assess")),
          h("p", { class: "hint" }, "\"Not a good time\" is recorded with the date. Items not yet given are never marked wrong.")];
      } else if (ui.modal === "fix") {
        const item = A.itemById(c.lastItem), rec = A.round(st).results[c.lastItem];
        const opts = A.choicesFor(item, rec.n || 3);
        const pick = v => () => { S.fix(st, item.id, v); close(); };
        body = [h("h3", null, "Fix the last answer"),
          h("p", null, "Item " + A.code(item) + ". Recorded: ", h("b", null, rec.chosen || A.STATUS[rec.status].label), ". Choose what the student meant. The first answer is kept in the record."),
          h("div", { class: "fixrow" }, opts.map(o => h("button", { class: "choice small", onclick: pick(o) }, item.choiceType === "pic" ? A.pic(o) : h("span", { class: "letter" }, o)))),
          h("div", { class: "drow" }, h("button", { class: "btn", onclick: pick("unclear") }, "Unclear"), h("button", { class: "btn", onclick: pick("noresponse") }, "No response")),
          h("div", { class: "drow end" }, h("button", { class: "btn", onclick: close }, "Cancel"))];
      } else {
        const sw2 = (label, fn, note) => h("button", { class: "btn big", onclick: () => { fn(); S.note(st, note); A.save(); close(); } }, label);
        body = [h("h3", null, "This method is not working"),
          h("p", null, A.HELP.methodFailing),
          h("div", { class: "stack" },
            sw2("Switch to Teacher records", () => { p.method = "partner"; c.mode = null; }, "Response method was not working. Switched to teacher-recorded answers."),
            sw2("Switch to printed cards", () => { c.format = "paper"; c.mode = null; }, "Response method was not working. Switched to printed cards."),
            h("button", { class: "btn big", onclick: close }, "Keep the current method"))];
      }
      return h("div", { class: "scrim center" }, h("div", { class: "dialog", role: "dialog", "aria-modal": "true" }, body));
    }

    /* ----- end of the sitting ----- */
    function endCard() {
      if (!ui.ended) {
        ui.ended = { scored: c.scored, warm: c.warmup.filter(w => w.correct).length, warmTotal: c.warmup.length, stopped: c.stopped.slice() };
        S.close(st, "completed");
      }
      const e = ui.ended, colors = ["#f2b632", "#2f7fb8", "#d9483b", "#3f9a78", "#9a4f93"];
      const reward = p.simple || p.reward === "none" ? null :
        p.reward === "dance" ? h("div", { class: "dance" }, A.pic(A.STORIES[p.topic].hero)) :
        h("div", { class: "confetti", "aria-hidden": "true" }, Array.from({ length: 28 }, (_, i) => h("i", { style: { left: (i * 37 % 100) + "%", background: colors[i % 5], animationDelay: (i % 7) * 0.12 + "s" } })));
      return h("div", { class: "endcard" }, reward,
        h("h2", { class: "alldone" }, "All done!"),
        h("div", { class: "endteacher" },
          h("span", { class: "eyebrow" }, "For the teacher"),
          h("p", null, e.scored + " scored items recorded today." + (e.warmTotal ? " Warm-up: " + e.warm + " of " + e.warmTotal + " matched." : "")),
          e.warmTotal && e.warm < 2 ? h("p", { class: "warn" }, "The warm-up suggests the student had trouble selecting. Treat today's results with care and consider another response method.") : null,
          e.stopped.map(t => h("p", null, A.TASKS[t].title + " stopped early after " + A.SETTINGS.stopTaskAfterNotYet + " \"not yet\" results in a row. The remaining items were not given and are not marked wrong.")),
          h("div", { class: "drow" },
            h("button", { class: "btn", onclick: () => { ui.modal = "note"; draw(); } }, "Add a note"),
            h("button", { class: "btn primary", onclick: () => { clear(); A.go("results"); } }, "See results"),
            h("button", { class: "btn", onclick: () => { clear(); A.go("menu"); } }, "Back to skill areas"))));
    }

    S.skipInitialStory(st);
    draw();
  };
})();
