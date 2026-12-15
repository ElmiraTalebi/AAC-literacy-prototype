/* THE TEACHER PAGES: students, profile, skill areas, results, printable cards, help. */
(function () {
  const A = window.AAC, h = A.h, S = A.Session;

  function page(title, crumbs, actions, ...content) {
    return h("div", { class: "page" },
      h("header", { class: "phead" },
        h("div", { class: "crumbs" }, (crumbs || []).map(c => h("button", { class: "crumb", onclick: () => A.go(c[1]) }, "‹ " + c[0]))),
        h("div", { class: "ptitle" }, h("h1", null, title), h("div", { class: "pactions" }, actions || []))),
      content);
  }
  const pill = (text, cls) => h("span", { class: "pill " + (cls || "") }, text);
  function keepScroll(fn) { const y = window.scrollY; fn(); window.scrollTo(0, y); }
  const sym = status => h("span", { class: "sym s-" + status, "aria-hidden": "true" }, A.STATUS[status] ? A.STATUS[status].sym : "");

  /* ---------- Students ---------- */
  A.views.home = function (root) {
    let confirmReset = false;
    function draw() {
      const name = h("input", { id: "new-name", type: "text", placeholder: "Student's first name or initials", maxlength: 30, autocomplete: "off" });
      const add = () => { const v = name.value.trim(); if (!v) { name.focus(); return; } const s = A.newStudent(v); A.db.students.push(s); A.save(); A.go("profile", { student: s.id }); };
      name.addEventListener("keydown", e => { if (e.key === "Enter") add(); });
      root.replaceChildren(page("Literacy check for AAC users", null,
        [h("button", { class: "btn", onclick: () => A.go("help") }, "Help")],
        h("p", { class: "lede" }, "A prototype for trying the design with teachers and clinicians. It covers letter names and letter sounds. It is not ready for use with students, and results stay on this device."),
        h("h2", null, "Students"),
        h("div", { class: "cards" }, A.db.students.map(s => {
          const r = A.round(s), n = Object.keys(r.results).length, last = r.sittings[r.sittings.length - 1];
          return h("div", { class: "scard" },
            h("div", { class: "srow" }, h("h3", null, s.name), s.sample ? pill("Sample student, invented data", "sample") : null),
            h("p", { class: "meta" }, A.METHODS[s.profile.method].label + " · " + r.label + ": " + n + " items recorded" + (last ? " · last sitting " + A.fmtDate(last.endedAt) : "")),
            s.current ? h("p", { class: "meta" }, pill("Paused sitting", "warn")) : null,
            h("div", { class: "drow" },
              h("button", { class: "btn primary", onclick: () => A.go("menu", { student: s.id }) }, "Open"),
              h("button", { class: "btn", onclick: () => A.go("results", { student: s.id }) }, "Results")));
        })),
        h("div", { class: "addrow" }, h("label", { for: "new-name" }, "Add a student"), name, h("button", { class: "btn", onclick: add }, "Add")),
        h("p", { class: "hint" }, "Use first names or initials only. This prototype has no accounts and no secure storage."),
        h("div", { class: "foot" },
          h("button", { class: "btn quiet", onclick: () => { if (!confirmReset) { confirmReset = true; draw(); } else { A.resetDemo(); confirmReset = false; draw(); } } },
            confirmReset ? "Press again to erase every student and restore the sample" : "Reset the demo data"))));
    }
    draw();
  };

  /* ---------- Student profile: one page of toggles ---------- */
  A.views.profile = function (root) {
    const st = A.cur(), p = st.profile;
    const set = (k, v) => keepScroll(() => { p[k] = v; A.save(); draw(); });
    const sw = (label, key, hint) => h("div", { class: "optrow" },
      h("button", { class: "sw" + (p[key] ? " on" : ""), role: "switch", "aria-checked": p[key] ? "true" : "false", onclick: () => set(key, !p[key]) }, h("span", { class: "knob" }), label),
      hint ? h("span", { class: "hint" }, hint) : null);
    function range(id, label, key, min, max, step) {
      const out = h("output", { for: id }, (p[key] / 1000).toFixed(1) + " s");
      const r = h("input", { id: id, type: "range", min: min, max: max, step: step, value: p[key] });
      r.addEventListener("input", () => { p[key] = +r.value; out.textContent = (p[key] / 1000).toFixed(1) + " s"; A.save(); });
      return h("div", { class: "optrow" }, h("label", { for: id }, label), r, out);
    }
    function draw() {
      const nameIn = h("input", { id: "st-name", type: "text", value: st.name, maxlength: 30 });
      nameIn.addEventListener("change", () => { if (nameIn.value.trim()) { st.name = nameIn.value.trim(); A.save(); } });
      root.replaceChildren(page("Profile: " + st.name, [["Students", "home"]],
        [h("button", { class: "btn primary", onclick: () => A.go("menu") }, "Done")],
        h("p", { class: "lede" }, "Everything here is saved for this student and can be changed during a sitting."),
        h("div", { class: "cols" },
          h("div", null,
            h("section", { class: "panel" }, h("h2", null, "Name"), h("div", { class: "optrow" }, h("label", { for: "st-name" }, "Shown to the teacher only"), nameIn)),
            h("section", { class: "panel" }, h("h2", null, "How the student answers"),
              h("div", { class: "methods" }, Object.keys(A.METHODS).map(k => h("button", { class: "mcard" + (p.method === k ? " on" : ""), "aria-pressed": p.method === k ? "true" : "false", onclick: () => set("method", k) },
                h("b", null, A.METHODS[k].label), h("span", null, A.METHODS[k].help)))),
              p.method === "dwell" ? range("dwell-ms", "Dwell time before a choice is selected", "dwellMs", 500, 3000, 100) : null,
              p.method === "scan" ? range("scan-ms", "Time each choice stays lit", "scanMs", 800, 4000, 100) : null,
              h("p", { class: "hint" }, "Head tracking and camera-based gesture recognition are not in this prototype.")),
            h("section", { class: "panel" }, h("h2", null, "Display"),
              sw("High contrast", "contrast", "Dark background, bright letters."),
              sw("Plain display", "simple", "No story, no progress character, nothing decorative."),
              h("div", { class: "optrow" }, h("span", null, "Size of letters and pictures"), A.uiSeg([["s", "Smaller"], ["m", "Standard"], ["l", "Larger"]], p.textSize, v => set("textSize", v))),
              sw("AAC-style grid", "aacGrid", "Lays choices out as tiles with gaps, like an AAC page. Placeholder for matching a student's own grid.")),
            h("section", { class: "panel" }, h("h2", null, "Story, sound and reward"),
              sw("Story between items", "story", "Items always appear on a clean card, never on the story page."),
              h("div", { class: "optrow" }, h("span", null, "Story topic")),
              h("div", { class: "topics" }, Object.keys(A.STORIES).map(k => h("button", { class: "topic" + (p.topic === k ? " on" : ""), "aria-pressed": p.topic === k ? "true" : "false", onclick: () => set("topic", k) }, A.pic(A.STORIES[k].icon), h("span", null, A.STORIES[k].title)))),
              sw("Progress character", "progress", "Moves along the top as items are finished."),
              sw("Sound when a choice is selected", "sounds", "The same sound for every answer. It never says right or wrong."),
              sw("Animation when a choice is selected", "animations"),
              sw("Computer voice", "voice", "Reads letter names, words and story pages. Letter sounds are always said by the teacher."),
              h("div", { class: "optrow" }, h("span", null, "Reward at the end of a sitting"), A.uiSeg([["confetti", "Confetti"], ["dance", "Dancing picture"], ["none", "None"]], p.reward, v => set("reward", v)))),
            h("section", { class: "panel" }, h("h2", null, "Teacher controls"),
              sw("Hide the teacher bar", "hideTeacher", "Removes every button from the student's screen. Hold the top-right corner for one second to open the controls."))),
          h("aside", { class: "previewbox" },
            h("h2", null, "Preview"),
            h("div", { class: "preview app" + (p.contrast ? " hc" : "") + (p.simple ? " simple" : "") + " ts-" + p.textSize },
              h("div", { class: "card" + (p.aacGrid ? " grid" : "") },
                h("div", { class: "prompt" }, h("div", { class: "listen", html: A.ICON.ear })),
                h("div", { class: "choices n3" }, ["b", "d", "m"].map(l => h("div", { class: "choice" }, h("span", { class: "letter" }, l)))))),
            h("p", { class: "hint" }, "What the student sees for a letter-sound item.")))));
    }
    draw();
  };

  /* ---------- Skill areas ---------- */
  A.views.menu = function (root) {
    const st = A.cur();
    if (!st) { A.go("home"); return; }
    const pick = {};            // tasks ticked by hand, per section
    let format = "screen";
    function draw() {
      const r = A.round(st), cur = st.current;
      const resume = cur ? (function () {
        const pr = S.progress(st), sec = A.SECTIONS.find(s => s.id === cur.section);
        return h("div", { class: "banner" },
          h("div", null, h("b", null, "Paused sitting: " + sec.title + ". "), pr.done + " of " + pr.total + " scored items done."),
          h("div", { class: "drow" },
            h("button", { class: "btn primary", onclick: () => A.go("session") }, "Resume"),
            h("button", { class: "btn", onclick: () => { st.current = null; A.save(); draw(); } }, "Drop the rest of this sitting")));
      })() : null;
      root.replaceChildren(page(st.name, [["Students", "home"]],
        [h("button", { class: "btn", onclick: () => A.go("profile") }, "Profile"),
         h("button", { class: "btn", onclick: () => A.go("results") }, "Results"),
         h("button", { class: "btn", onclick: () => A.go("print") }, "Printable cards"),
         h("button", { class: "btn", onclick: () => A.go("help") }, "Help")],
        h("p", { class: "lede" }, r.label + ", started " + A.fmtDate(r.startedAt) + ". Answers with: " + A.METHODS[st.profile.method].label.toLowerCase() + "."),
        resume,
        h("div", { class: "optrow fmt" }, h("span", null, "New sittings use"), A.uiSeg([["screen", "The screen"], ["paper", "Printed cards"]], format, v => { format = v; draw(); })),
        h("h2", null, "Skill areas, in the order they develop"),
        h("ol", { class: "sections" }, A.SECTIONS.map(sec => {
          if (sec.status === "locked") return h("li", { class: "sec locked" }, h("span", { class: "secn" }, sec.n), h("div", { class: "secbody" }, h("div", { class: "srow" }, h("h3", null, sec.title), pill("Planned", "muted")), h("p", { class: "meta" }, sec.blurb)));
          const picked = pick[sec.id] || (pick[sec.id] = new Set());
          const rows = sec.tasks.map(t => {
            const all = A.itemsOf(t), left = S.remaining(st, t).length, open = S.gateOpen(st, t);
            const cb = h("input", { type: "checkbox", id: "pick-" + t });
            cb.checked = picked.has(t);
            cb.addEventListener("change", () => { cb.checked ? picked.add(t) : picked.delete(t); draw(); });
            return { t: t, left: left, open: open, el: h("div", { class: "taskrow" }, cb, h("label", { for: "pick-" + t }, A.TASKS[t].title), h("span", { class: "meta" }, (all.length - left) + " of " + all.length + " given" + (open ? "" : " · not open yet"))) };
          });
          const auto = rows.filter(x => x.left && x.open), chosen = rows.filter(x => picked.has(x.t) && x.left);
          const can = picked.size ? chosen.length > 0 : auto.length > 0;
          const start = () => { S.start(st, sec.id, { tasks: picked.size ? sec.tasks.filter(t => picked.has(t)) : null, format: format }); A.go("session"); };
          return h("li", { class: "sec open" }, h("span", { class: "secn" }, sec.n),
            h("div", { class: "secbody" },
              h("div", { class: "srow" }, h("h3", null, sec.title), sec.status === "preview" ? pill("Preview", "warn") : pill("Ready", "ok")),
              h("p", { class: "meta" }, sec.blurb),
              h("details", { open: picked.size ? true : null }, h("summary", null, "Choose tasks by hand"),
                h("p", { class: "hint" }, "Leave all unticked to continue automatically from where the last sitting stopped."), rows.map(x => x.el)),
              h("div", { class: "drow" },
                h("button", { class: "btn primary", disabled: !can || !!cur, onclick: start }, "Start a sitting"),
                cur ? h("span", { class: "hint" }, "Resume or drop the paused sitting first.") :
                !can ? h("span", { class: "hint" }, "Every item here has been given in this assessment. Start a new assessment from Results.") :
                h("span", { class: "hint" }, "About " + A.SETTINGS.itemsPerSitting + " scored items, 7 to 10 minutes."))));
        }))));
    }
    draw();
  };

  /* ---------- Results ---------- */
  const ORDER = ["independent", "support", "notyet", "unclear", "noresponse"];
  function counts(r, task) {
    const c = { independent: 0, support: 0, notyet: 0, unclear: 0, noresponse: 0, none: 0, total: 0 };
    A.itemsOf(task).forEach(i => { const rec = r.results[i.id]; c[rec ? rec.status : "none"]++; c.total++; });
    return c;
  }
  function sbar(c) {
    return h("div", { class: "sbar", role: "img", "aria-label": ORDER.map(s => c[s] + " " + A.STATUS[s].label.toLowerCase()).join(", ") + ", " + c.none + " not given" },
      ORDER.concat(["none"]).filter(s => c[s]).map(s => h("span", { class: "seg-" + s, style: { flexGrow: c[s] }, title: (A.STATUS[s] ? A.STATUS[s].label : "Not given yet") + ": " + c[s] })));
  }
  const legend = () => h("div", { class: "legend" }, ORDER.map(s => h("span", { class: "lg" }, h("span", { class: "cellb s-" + s }, A.STATUS[s].sym), A.STATUS[s].label)), h("span", { class: "lg" }, h("span", { class: "cellb s-none" }, ""), "Not given yet"));

  A.views.results = function (root) {
    const st = A.cur();
    if (!st) { A.go("home"); return; }
    let ri = st.rounds.length - 1, detail = null, msg = "";
    function describe(a, item) {
      const what = a.special ? A.STATUS[a.special].label.toLowerCase() : "chose " + a.chosen + (a.correct ? " (correct)" : a.chosen === item.similar ? " (the look-alike or sound-alike)" : " (the unrelated choice)");
      return (a.support ? "With support: " : "First try: ") + what + (a.rt ? ", " + (a.rt / 1000).toFixed(1) + " s" : "") + ", " + a.mode + ", " + (a.format === "paper" ? "printed cards" : "on screen") + ", " + a.n + " choices";
    }
    function draw() {
      const r = st.rounds[ri];
      const scored = ["nameUpper", "nameLower", "sound", "digraph", "firstSound", "wordPic"];
      const any = Object.keys(r.results).length > 0;
      const cell = (task, target) => {
        const item = A.ITEMS.find(i => i.task === task && i.target === target);
        if (!item) return h("td", { class: "na" }, "");
        const rec = r.results[item.id], s = rec ? rec.status : "none";
        return h("td", null, h("button", { class: "cellb s-" + s + (detail === item.id ? " sel" : "") + (rec && rec.flags && rec.flags.length ? " flagged" : ""), title: target + ": " + (rec ? A.STATUS[s].label : "Not given yet"), "aria-label": A.TASKS[task].title + ", " + target + ": " + (rec ? A.STATUS[s].label : "not given yet"), onclick: () => keepScroll(() => { detail = item.id; draw(); }) }, rec ? A.STATUS[s].sym : ""));
      };
      const letters = "abcdefghijklmnopqrstuvwxyz".split("");
      const chipList = task => h("div", { class: "chiplist" }, A.itemsOf(task).map(item => {
        const rec = r.results[item.id], s = rec ? rec.status : "none";
        return h("button", { class: "rchip s-" + s + (detail === item.id ? " sel" : ""), onclick: () => keepScroll(() => { detail = item.id; draw(); }) }, h("span", { class: "sym" }, rec ? A.STATUS[s].sym : ""), item.word || item.text || item.target);
      }));
      /* error patterns: what the first wrong choice was */
      const wrong = Object.keys(r.results).map(id => ({ item: A.itemById(id), a: r.results[id].attempts[0] })).filter(x => x.item && x.a && x.a.chosen && !x.a.correct);
      const alike = wrong.filter(x => x.a.chosen === x.item.similar), other = wrong.filter(x => x.a.chosen !== x.item.similar);
      const flagged = Object.keys(r.results).filter(id => (r.results[id].flags || []).length).map(id => ({ item: A.itemById(id), rec: r.results[id] })).filter(x => x.item);
      const FLAG = { fast: "much faster than usual", slow: "much slower than usual", corrected: "answer corrected by the teacher", choices: "different number of choices" };

      let det = null;
      if (detail) {
        const item = A.itemById(detail), rec = r.results[detail], notes = r.notes.filter(n => n.item === detail);
        det = h("div", { class: "detail" },
          h("div", { class: "srow" }, h("h3", null, A.TASKS[item.task].title + ": " + (item.word || item.text || item.target)), pill(A.code(item), "muted"), h("button", { class: "btn quiet", onclick: () => keepScroll(() => { detail = null; draw(); }) }, "Close")),
          rec ? [h("p", null, h("b", null, A.STATUS[rec.status].label), ". Choices shown: " + A.choicesFor(item, rec.n || 3).join(", ") + ". Look-alike or sound-alike: " + item.similar + "."),
            h("ul", null, rec.attempts.map(a => h("li", null, describe(a, item)))),
            rec.original ? h("p", null, "Corrected by the teacher. First recorded as: " + A.STATUS[rec.original.status].label.toLowerCase() + (rec.original.chosen ? " (" + rec.original.chosen + ")" : "") + ".") : null,
            (rec.flags || []).filter(f => f !== "corrected").map(f => h("p", { class: "warn" }, "Flag: " + FLAG[f] + ".")),
            notes.map(n => h("p", null, "Note: " + n.text))] : h("p", null, "Not given yet in this assessment."));
      }

      const csv = () => A.csv(st);
      const copy = () => { try { navigator.clipboard.writeText(csv()).then(() => { msg = "Results copied. Paste them into a spreadsheet."; draw(); }, () => { msg = "Copying was blocked by the browser."; draw(); }); } catch (e) { msg = "Copying was blocked by the browser."; draw(); } };
      const download = () => {
        const name = "literacy-results-" + st.name.replace(/[^a-z0-9]+/gi, "-") + ".csv";
        if (A.downloads) { A.downloads.save({ filename: name, data: csv() }).then(() => { msg = "Saved " + name + "."; draw(); }, () => { msg = "The download was declined."; draw(); }); return; }
        try { const a = h("a", { href: URL.createObjectURL(new Blob([csv()], { type: "text/csv" })), download: name }); document.body.append(a); a.click(); a.remove(); msg = A.hosted ? "If no file appeared, use Copy results." : "Downloaded " + name + "."; }
        catch (e) { msg = "The download was blocked. Use Copy results."; }
        draw();
      };

      root.replaceChildren(page("Results: " + st.name, [["Students", "home"], ["Skill areas", "menu"]],
        [h("button", { class: "btn", onclick: copy }, "Copy results"), h("button", { class: "btn", onclick: download }, "Download"),
         h("button", { class: "btn", onclick: () => { st.rounds.push(A.newRound("Assessment " + (st.rounds.length + 1))); st.current = null; A.save(); ri = st.rounds.length - 1; detail = null; msg = "New assessment started. Earlier results are kept."; draw(); } }, "Start a new assessment")],
        st.sample ? h("p", { class: "samplenote" }, "Sam is an invented student. Every result on this page is made up to show the layout.") : null,
        msg ? h("p", { class: "msg", role: "status" }, msg) : null,
        h("div", { class: "optrow" }, h("span", null, "Assessment"), A.uiSeg(st.rounds.map((x, i) => [i, x.label + " · " + A.fmtDate(x.startedAt)]), ri, v => { ri = v; detail = null; draw(); })),
        !any ? h("p", { class: "lede" }, "Nothing recorded yet in this assessment. Start a sitting from the skill areas page.") : null,

        h("section", { class: "panel" }, h("h2", null, "At a glance"),
          h("div", { class: "tiles" }, scored.map(t => { const c = counts(r, t); return h("div", { class: "tile" }, h("div", { class: "tname" }, A.TASKS[t].title), h("div", { class: "tnum" }, h("b", null, c.independent), " of " + c.total + " independent"), sbar(c), h("div", { class: "meta" }, c.support + " with support · " + c.notyet + " not yet · " + (c.unclear + c.noresponse) + " unclear or no response · " + c.none + " not given")); })),
          legend()),

        h("section", { class: "panel" }, h("h2", null, "Letter by letter"),
          h("p", { class: "hint" }, "Press a cell to see what was chosen. A dot in the corner marks a flag. The letter sounds task leaves out q and x."),
          h("div", { class: "gridwrap" }, h("table", { class: "lgrid" },
            h("thead", null, h("tr", null, h("th", null, ""), letters.map(l => h("th", { scope: "col" }, l)))),
            h("tbody", null,
              h("tr", null, h("th", { scope: "row" }, "Name, uppercase"), letters.map(l => cell("nameUpper", l.toUpperCase()))),
              h("tr", null, h("th", { scope: "row" }, "Name, lowercase"), letters.map(l => cell("nameLower", l))),
              h("tr", null, h("th", { scope: "row" }, "Sound"), letters.map(l => cell("sound", l)))))),
          h("div", { class: "others" },
            h("div", null, h("h3", null, "Digraphs"), chipList("digraph")),
            h("div", null, h("h3", null, "First sound in a word"), chipList("firstSound")),
            h("div", null, h("h3", null, "Word and sentence to picture (preview)"), chipList("wordPic"))),
          det),

        h("section", { class: "panel" }, h("h2", null, "What the wrong answers show"),
          wrong.length ? [
            h("p", null, h("b", null, alike.length + " of " + wrong.length), " first wrong answers were the look-alike or sound-alike choice. That points to confusion between similar letters, not to guessing."),
            alike.length ? h("p", { class: "pairs" }, "Mixed up: ", alike.map(x => h("span", { class: "pair" }, x.item.target + " → " + x.a.chosen))) : null,
            other.length ? h("p", { class: "pairs" }, "Chose the unrelated letter: ", other.map(x => h("span", { class: "pair" }, x.item.target + " → " + x.a.chosen))) : null
          ] : h("p", null, "No wrong answers recorded in this assessment."),
          flagged.length ? [h("h3", null, "Answers to look at again"), h("ul", null, flagged.map(x => h("li", null, h("b", null, A.code(x.item) + " (" + x.item.target + ")"), ": " + x.rec.flags.map(f => FLAG[f]).join("; "))))] : null),

        h("section", { class: "panel" }, h("h2", null, "Sittings and notes"),
          r.sittings.length ? h("ul", null, r.sittings.map(s => h("li", null, A.fmtDate(s.endedAt) + ": " + A.SECTIONS.find(x => x.id === s.section).title + ", " + s.scored + " scored items, " + (s.format === "paper" ? "printed cards" : "on screen") + ", " + A.METHODS[s.method].label.toLowerCase() + ". " + ({ completed: "Finished.", paused: "Stopped for the day.", "not-a-good-time": "Marked \"not a good time to assess\"." })[s.reason]))) : h("p", null, "No sittings yet."),
          r.notes.length ? h("ul", { class: "notes" }, r.notes.map(n => h("li", null, h("span", { class: "meta" }, A.fmtDate(n.t) + (n.item ? " · item " + A.code(A.itemById(n.item)) : "") + " "), n.text))) : h("p", { class: "hint" }, "No notes for this assessment.")),

        h("section", { class: "panel" }, h("h2", null, "Progress across assessments"),
          h("p", { class: "hint" }, "Each bar is one assessment. Notes are listed underneath so a low day can be read in context."),
          h("div", { class: "gridwrap" }, h("table", { class: "otable" },
            h("thead", null, h("tr", null, h("th", null, ""), st.rounds.map(x => h("th", { scope: "col" }, x.label, h("span", { class: "meta" }, A.fmtDate(x.startedAt)))))),
            h("tbody", null, ["nameUpper", "nameLower", "sound"].map(t => h("tr", null, h("th", { scope: "row" }, A.TASKS[t].title),
              st.rounds.map(x => { const c = counts(x, t); return h("td", null, sbar(c), h("div", { class: "meta" }, c.independent + " independent, " + c.support + " with support, of " + c.total)); }))),
              h("tr", null, h("th", { scope: "row" }, "Notes"), st.rounds.map(x => h("td", { class: "meta" }, x.notes.length ? x.notes.map(n => h("div", null, n.text)) : "None")))))),
          legend())));
    }
    draw();
  };

  /* ---------- Printable cards (the paper twin) ---------- */
  A.views.print = function (root) {
    const st = A.cur();
    let task = "nameUpper", dark = false;
    const tasks = ["match", "nameUpper", "nameLower", "sound", "digraph", "firstSound", "wordPic"];
    function draw() {
      const t = A.TASKS[task];
      const items = task === "match" ? A.WARMUP_ITEMS : [A.EXAMPLES[task].model, A.EXAMPLES[task].practice].concat(A.itemsOf(task));
      const face = (item, ch) => item.choiceType === "pic" ? A.pic(ch) : h("span", { class: "letter" + (ch.length > 1 ? " two" : "") }, ch);
      root.replaceChildren(page("Printable cards", st ? [["Skill areas", "menu"]] : [["Students", "home"]],
        [h("button", { class: "btn primary", onclick: () => { try { window.print(); } catch (e) {} } }, "Print")],
        h("div", { class: "noprint" },
          h("p", { class: "lede" }, "The printed strips hold the same choices in the same left-to-right order as the screen. During a sitting, switch to \"Printed cards\" and tap what the student chose."),
          A.hosted ? h("p", { class: "samplenote" }, "Printing is blocked inside this shared link. Open the project's index.html from the code repository to print.") : null,
          h("div", { class: "optrow" }, h("span", null, "Task"), A.uiSeg(tasks.map(k => [k, A.TASKS[k].short]), task, v => { task = v; draw(); })),
          h("div", { class: "optrow" }, h("button", { class: "sw" + (dark ? " on" : ""), role: "switch", "aria-checked": dark ? "true" : "false", onclick: () => { dark = !dark; draw(); } }, h("span", { class: "knob" }), "High-contrast cards (dark background)"))),
        h("div", { class: "sheet" + (dark ? " dark" : "") },
          h("h2", { class: "sheeth" }, t.title + ": student strips"),
          items.map(item => h("div", { class: "strip" },
            h("div", { class: "stripcode" }, A.code(item)),
            task === "match" ? h("div", { class: "stripmodel" }, face(item, item.target)) : null,
            item.pic ? h("div", { class: "stripmodel" }, A.pic(item.pic)) : null,
            item.text ? h("div", { class: "striptext" }, item.text) : null,
            h("div", { class: "stripchoices" }, item.order.map(ch => h("div", { class: "stripcell" }, face(item, ch))))))),
        h("div", { class: "sheet key" },
          h("h2", { class: "sheeth" }, t.title + ": teacher key and record sheet"),
          h("p", { class: "meta" }, "Student: ____________   Date: ____________   Answered by: ____________"),
          h("table", { class: "keytable" },
            h("thead", null, h("tr", null, ["Strip", "Say", "Left", "Middle", "Right", "Unclear", "No response", "Note"].map(x => h("th", null, x)))),
            h("tbody", null, items.map(item => h("tr", null,
              h("td", null, h("b", null, A.code(item))),
              h("td", null, A.fill(t.paper || t.script, item).replace(/^Lay down strip [^.]+\.\s*/, "").replace(/\s*Tap below what the student chose\.?$/, "")),
              item.order.map(ch => h("td", { class: "kc" + (ch === item.target ? " ans" : "") }, ch.replace("+", " + "))),
              h("td", { class: "kc" }, "○"), h("td", { class: "kc" }, "○"), h("td", null, ""))))),
          h("p", { class: "meta" }, "The correct choice is underlined. Circle what the student chose, then enter it on the screen."))));
    }
    draw();
  };

  /* ---------- Help ---------- */
  A.views.help = function (root) {
    const list = arr => h("ol", null, arr.map(x => h("li", null, x)));
    root.replaceChildren(page("Help for teachers", A.cur() ? [["Skill areas", "menu"]] : [["Students", "home"]], null,
      h("section", { class: "panel" }, h("h2", null, "Running a sitting"), list(A.HELP.setup)),
      h("section", { class: "panel" }, h("h2", null, "Showing the student how to answer"), list(A.HELP.modeling)),
      h("section", { class: "panel" }, h("h2", null, "Keeping attention"), list(A.HELP.distractions)),
      h("section", { class: "panel" }, h("h2", null, "If the response method is not working"), h("p", null, A.HELP.methodFailing)),
      h("section", { class: "panel" }, h("h2", null, "What the results mean"),
        h("ul", null,
          h("li", null, h("b", null, "Independent: "), "correct on the first try with the usual number of choices."),
          h("li", null, h("b", null, "With support: "), "correct after you named the choices and only two were shown."),
          h("li", null, h("b", null, "Not yet: "), "not correct, with or without support."),
          h("li", null, h("b", null, "Unclear / No response: "), "you could not tell what the student meant, or there was no answer. These are never counted as wrong.")),
        h("p", { class: "hint" }, "Support is offered after " + A.SETTINGS.supportAfterMisses + " wrong answers in a row. A task stops for the day after " + A.SETTINGS.stopTaskAfterNotYet + " \"not yet\" results in a row."))));
  };
})();
