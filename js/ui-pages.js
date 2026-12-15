/* THE TEACHER PAGES: students, profile, skill areas, results, printable cards, help. */
(function () {
  const A = window.AAC, h = A.h, S = A.Session;

  const TABS = [["menu", "Assess"], ["results", "Results"], ["print", "Cards"], ["profile", "Profile"], ["help", "Help"]];
  const TINT = ["#5b4bdb", "#2f9e6e", "#e2703a", "#2b8fc4", "#c2579b"];
  function avatar(st, cls) {
    let n = 0; for (const ch of st.name) n += ch.charCodeAt(0);
    return h("span", { class: "avatar " + (cls || ""), style: { background: TINT[n % TINT.length] }, "aria-hidden": "true" }, st.name.charAt(0).toUpperCase());
  }
  /* Every teacher page: a top bar with the tabs, then the page. opts = { tab, actions } */
  function page(title, opts, ...content) {
    opts = opts || {};
    const st = A.cur(), inside = !!st && A.route.view !== "home";
    return h("div", { class: "shell" },
      h("header", { class: "appbar" },
        h("button", { class: "brand", onclick: () => A.go("home"), title: "All students" }, h("span", { class: "logo" }, "Aa"), h("span", { class: "brandname" }, "Literacy check")),
        inside ? h("nav", { class: "tabs", "aria-label": "Sections" }, TABS.map(t => h("button", { class: "tab" + (opts.tab === t[0] ? " on" : ""), "aria-current": opts.tab === t[0] ? "page" : null, onclick: () => A.go(t[0]) }, t[1]))) : h("span", { class: "grow" }),
        inside ? h("button", { class: "who", onclick: () => A.go("home"), title: "Change student" }, avatar(st), h("span", null, st.name)) : h("button", { class: "tab" + (opts.tab === "help" ? " on" : ""), onclick: () => A.go("help") }, "Help")),
      h("main", { class: "page" },
        h("div", { class: "ptitle" }, h("h1", null, title), h("div", { class: "pactions" }, opts.actions || [])),
        content));
  }
  const pill = (text, cls) => h("span", { class: "pill " + (cls || "") }, text);
  function keepScroll(fn) { const y = window.scrollY; fn(); window.scrollTo(0, y); }
  const sym = status => h("span", { class: "sym s-" + status, "aria-hidden": "true" }, A.STATUS[status] ? A.STATUS[status].sym : "");

  /* ---------- Students ---------- */
  A.views.home = function (root) {
    let confirmReset = false;
    function draw() {
      const name = h("input", { id: "new-name", type: "text", placeholder: "First name or initials", maxlength: 30, autocomplete: "off" });
      const add = () => { const v = name.value.trim(); if (!v) { name.focus(); return; } const s = A.newStudent(v); A.db.students.push(s); A.save(); A.go("profile", { student: s.id }); };
      name.addEventListener("keydown", e => { if (e.key === "Enter") add(); });
      root.replaceChildren(page("Who is reading today?", null,
        h("div", { class: "cards" }, A.db.students.map(s => {
          const r = A.round(s), n = Object.keys(r.results).length;
          return h("button", { class: "scard", onclick: () => A.go("menu", { student: s.id }) },
            avatar(s, "big"),
            h("span", { class: "sname" }, s.name),
            h("span", { class: "meta" }, r.label + " · " + n + " items done"),
            s.sample ? pill("Sample data", "sample") : null,
            h("span", { class: "go" }, "Open"));
        }),
          h("div", { class: "scard add" },
            h("span", { class: "avatar big plus", "aria-hidden": "true" }, "+"),
            h("label", { for: "new-name", class: "sname" }, "New student"),
            name, h("button", { class: "btn primary", onclick: add }, "Add"))),
        h("div", { class: "foot" },
          h("button", { class: "btn quiet", onclick: () => { if (!confirmReset) { confirmReset = true; draw(); } else { A.resetDemo(); confirmReset = false; draw(); } } },
            confirmReset ? "Press again to erase everything and restore the sample" : "Reset the demo data"))));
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
      root.replaceChildren(page("Profile", { tab: "profile", actions: [h("button", { class: "btn primary", onclick: () => A.go("menu") }, "Done")] },
                h("div", { class: "cols" },
          h("div", null,
            h("section", { class: "panel" }, h("h2", null, "Name"), h("div", { class: "optrow" }, h("label", { for: "st-name", class: "vh" }, "Name"), nameIn)),
            h("section", { class: "panel" }, h("h2", null, "How the student answers"),
              h("div", { class: "methods" }, Object.keys(A.METHODS).map(k => h("button", { class: "mcard" + (p.method === k ? " on" : ""), "aria-pressed": p.method === k ? "true" : "false", onclick: () => set("method", k) },
                h("b", null, A.METHODS[k].label), h("span", null, A.METHODS[k].help)))),
              p.method === "dwell" ? range("dwell-ms", "Dwell time before a choice is selected", "dwellMs", 500, 3000, 100) : null,
              p.method === "scan" ? range("scan-ms", "Time each choice stays lit", "scanMs", 800, 4000, 100) : null,
              ),
            h("section", { class: "panel" }, h("h2", null, "Display"),
              sw("High contrast", "contrast"),
              sw("Plain display", "simple", "No story or decoration."),
              h("div", { class: "optrow" }, h("span", null, "Size of letters and pictures"), A.uiSeg([["s", "Smaller"], ["m", "Standard"], ["l", "Larger"]], p.textSize, v => set("textSize", v))),
              sw("AAC-style grid", "aacGrid", "Placeholder.")),
            h("section", { class: "panel" }, h("h2", null, "Story, sound and reward"),
              sw("Story between items", "story"),
              h("div", { class: "optrow" }, h("span", null, "Story topic")),
              h("div", { class: "topics" }, Object.keys(A.STORIES).map(k => h("button", { class: "topic" + (p.topic === k ? " on" : ""), "aria-pressed": p.topic === k ? "true" : "false", onclick: () => set("topic", k) }, A.pic(A.STORIES[k].hero), h("span", null, A.STORIES[k].title)))),
              sw("Progress character", "progress"),
              sw("Selection sound", "sounds", "Never says right or wrong."),
              sw("Selection animation", "animations"),
              sw("Computer voice", "voice", "Letter sounds are always said by you."),
              p.voice ? h("div", { class: "optrow" }, h("span", null, "Voice"),
                A.hosted ? A.uiSeg([["buttery", "Buttery"], ["rounded", "Rounded"], ["airy", "Airy"], ["glassy", "Glassy"]], p.ttsVoice || "buttery", v => { set("ttsVoice", v); A.audio.speak("Pip the dog loves his ball."); }) : null,
                h("button", { class: "btn", onclick: () => A.audio.speak("Pip the dog loves his ball.") }, "Hear it")) : null,
              h("div", { class: "optrow" }, h("span", null, "Reward at the end"), A.uiSeg([["confetti", "Confetti"], ["dance", "Dancing picture"], ["none", "None"]], p.reward, v => set("reward", v)))),
            h("section", { class: "panel" }, h("h2", null, "Teacher controls"),
              sw("Hide the teacher bar", "hideTeacher", "Hold the top-right corner to open the controls."))),
          h("aside", { class: "previewbox" },
            h("h2", null, "Preview"),
            h("div", { class: "preview app" + (p.contrast ? " hc" : "") + (p.simple ? " simple" : "") + " ts-" + p.textSize },
              h("div", { class: "card" + (p.aacGrid ? " grid" : "") },
                h("div", { class: "prompt" }, h("div", { class: "listen", html: A.ICON.ear })),
                h("div", { class: "choices n3" }, ["b", "d", "m"].map(l => h("div", { class: "choice" }, h("span", { class: "letter" }, l)))))),
            null))));
    }
    draw();
  };

  /* ---------- Assess: the two skill areas. Each part has its own Start button. ---------- */
  A.views.menu = function (root) {
    const st = A.cur();
    if (!st) { A.go("home"); return; }
    if (st.current) { st.current = null; A.save(); }      // nothing is ever locked: answers are saved letter by letter
    let format = "screen";
    const ICONS = { naming: () => h("span", { class: "letter" }, "Aa"), sound: () => h("span", { class: "earic", html: A.ICON.ear }) };
    function draw() {
      root.replaceChildren(page("Start a sitting", { tab: "menu", actions: [h("span", { class: "meta" }, "Use"), A.uiSeg([["screen", "Screen"], ["paper", "Printed cards"]], format, v => { format = v; draw(); })] },
        h("p", { class: "lede" }, "Pick one part and press its button. A sitting checks up to " + A.SETTINGS.itemsPerSitting + " letters and takes about 7 to 10 minutes. You can stop at any time."),
        h("div", { class: "skills" }, A.SECTIONS.map(sec =>
          h("div", { class: "skill s-" + sec.id },
            h("div", { class: "skilltop" }, h("div", { class: "skillicon" }, ICONS[sec.id]())),
            h("h2", null, sec.title),
            h("div", { class: "parts" }, sec.tasks.map(t => {
              const T = A.TASKS[t], all = A.itemsOf(t).length, left = S.remaining(st, t).length, done = all - left;
              const status = !done ? "Not started" : left ? done + " of " + all + " checked" : "All " + all + " checked";
              return h("div", { class: "part" + (left ? "" : " done") },
                h("div", { class: "ptext" },
                  h("b", null, T.name),
                  h("span", { class: "meta" }, T.does.replace("{name}", st.name)),
                  h("div", { class: "pbar", role: "img", "aria-label": status }, h("span", { style: { width: (done / all * 100) + "%" } })),
                  h("span", { class: "meta" }, status + (left && !S.gateOpen(st, t) ? ". Usually done after the single letter sounds." : ""))),
                h("button", { class: "btn primary", disabled: !left, "aria-label": (done ? "Continue " : "Start ") + T.name,
                  onclick: () => { S.start(st, sec.id, { from: t, format: format }); A.go("session"); } }, !left ? "Done" : done ? "Continue" : "Start"));
            })))))));
    }
    draw();
  };

  /* ---------- Results ----------
     Built from the design requirements:
     DR062/DR069 one block per skill area and part · DR061 every letter shown · DR063 letters sorted into
     "got it right" and "not yet" · DR087 the wrong tile chosen is shown · DR066 progress across assessments ·
     DR073/DR074 notes shown with progress · DR072 corrections marked · DR067 copy, download, print. */
  const GROUPS = [
    ["independent", "Got it right"], ["support", "Right with help"], ["notyet", "Not yet"],
    ["unsure", "Could not tell"], ["none", "Not checked yet"]
  ];
  const bucket = rec => !rec ? "none" : (rec.status === "unclear" || rec.status === "noresponse") ? "unsure" : rec.status;
  function tally(r, task) {
    const c = { independent: 0, support: 0, notyet: 0, unsure: 0, none: 0, total: 0 };
    A.itemsOf(task).forEach(i => { c[bucket(r.results[i.id])]++; c.total++; });
    c.checked = c.total - c.none;
    return c;
  }
  function rbar(c) {
    return h("div", { class: "rbar", role: "img", "aria-label": c.independent + " right, " + c.notyet + " not yet, " + c.none + " not checked" },
      GROUPS.filter(g => c[g[0]]).map(g => h("span", { class: "g-" + g[0], style: { flexGrow: c[g[0]] } })));
  }

  A.views.results = function (root) {
    const st = A.cur();
    if (!st) { A.go("home"); return; }
    let ri = st.rounds.length - 1, detail = null, msg = "";
    const label = item => item.word || item.target;
    function draw() {
      const r = st.rounds[ri], any = Object.keys(r.results).length > 0;

      function partBlock(t) {
        const T = A.TASKS[t], c = tally(r, t), items = A.itemsOf(t);
        if (!c.checked) return h("div", { class: "rpart empty" }, h("div", { class: "rhead" }, h("h3", null, T.name), h("span", { class: "meta" }, "Not started in this assessment")));
        const open = detail && A.itemById(detail).task === t ? A.itemById(detail) : null;
        let det = null;
        if (open) {
          const rec = r.results[open.id], a = rec.attempts[0] || {}, notes = r.notes.filter(n => n.item === open.id);
          const said = rec.status === "unclear" ? "The teacher could not tell what " + st.name + " meant." : rec.status === "noresponse" ? st.name + " did not answer." :
            rec.chosen === open.target ? st.name + " chose " + open.target + ", which is right." : st.name + " chose " + rec.chosen + ". The right answer was " + open.target + ".";
          det = h("div", { class: "detail" },
            h("div", { class: "srow" }, h("b", { class: "dlet" }, label(open)), h("span", null, said), h("button", { class: "btn quiet", onclick: () => keepScroll(() => { detail = null; draw(); }) }, "Close")),
            h("p", { class: "meta" }, "The choices were " + A.choicesFor(open, rec.n || 3).join(", ") + ". " + (a.rt ? "Answered in " + (a.rt / 1000).toFixed(1) + " seconds, " : "") + "by " + String(rec.mode || "touch").toLowerCase() + ", " + (a.format === "paper" ? "on printed cards" : "on the screen") + ", " + A.fmtDate(rec.date) + "."),
            rec.original ? h("p", { class: "meta" }, "Corrected by the teacher. First recorded as: " + (rec.original.chosen || A.STATUS[rec.original.status].label.toLowerCase()) + ".") : null,
            (rec.n || 3) !== A.SETTINGS.choices ? h("p", { class: "meta" }, "Shown with " + rec.n + " choices, not the usual " + A.SETTINGS.choices + ".") : null,
            notes.map(n => h("p", { class: "meta" }, "Note: " + n.text)));
        }
        return h("div", { class: "rpart" },
          h("div", { class: "rhead" }, h("h3", null, T.name),
            h("div", { class: "rscore" }, h("b", null, c.independent), " of " + c.checked + " checked " + (c.checked === 1 ? "is" : "are") + " right")),
          rbar(c),
          c.none ? h("p", { class: "meta" }, c.none + " of " + c.total + " not checked yet.") : null,
          GROUPS.filter(g => g[0] !== "none" && c[g[0]]).map(g => h("div", { class: "rgroup" },
            h("div", { class: "rlabel g-" + g[0] }, h("b", null, g[1]), h("span", null, c[g[0]])),
            h("div", { class: "ltiles" }, items.filter(i => bucket(r.results[i.id]) === g[0]).map(i => {
              const rec = r.results[i.id];
              return h("button", { class: "ltile g-" + g[0] + (detail === i.id ? " sel" : ""), "aria-label": label(i) + ": " + g[1], onclick: () => keepScroll(() => { detail = i.id; draw(); }) },
                h("span", { class: "lt" }, label(i)),
                g[0] === "notyet" && rec.chosen ? h("span", { class: "chose" }, "chose " + rec.chosen) : null,
                rec.corrected ? h("span", { class: "chose" }, "corrected") : null);
            })))),
          det);
      }

      const csv = () => A.csv(st);
      const copy = () => { try { navigator.clipboard.writeText(csv()).then(() => { msg = "Results copied. Paste them into a spreadsheet."; draw(); }, () => { msg = "Copying was blocked by the browser."; draw(); }); } catch (e) { msg = "Copying was blocked by the browser."; draw(); } };
      const download = () => {
        const name = "literacy-results-" + st.name.replace(/[^a-z0-9]+/gi, "-") + ".csv";
        if (A.downloads) { A.downloads.save({ filename: name, data: csv() }).then(() => { msg = "Saved " + name + "."; draw(); }, () => { msg = "The download was declined."; draw(); }); return; }
        try { const a = h("a", { href: URL.createObjectURL(new Blob([csv()], { type: "text/csv" })), download: name }); document.body.append(a); a.click(); a.remove(); msg = A.hosted ? "If no file appeared, use Copy." : "Downloaded " + name + "."; }
        catch (e) { msg = "The download was blocked. Use Copy."; }
        draw();
      };
      const parts = ["nameUpper", "nameLower", "sound", "digraph", "firstSound"];

      root.replaceChildren(page(st.name + "\u2019s results", { tab: "results", actions: [
          h("button", { class: "btn", onclick: copy }, "Copy"), h("button", { class: "btn", onclick: download }, "Download"),
          A.hosted ? null : h("button", { class: "btn", onclick: () => { try { window.print(); } catch (e) {} } }, "Print"),
          h("button", { class: "btn", onclick: () => { st.rounds.push(A.newRound("Assessment " + (st.rounds.length + 1))); st.current = null; A.save(); ri = st.rounds.length - 1; detail = null; msg = "New assessment started. Earlier results are kept."; draw(); } }, "New assessment")] },
        st.sample ? h("p", { class: "samplenote" }, "Sample student. These results are invented.") : null,
        msg ? h("p", { class: "msg", role: "status" }, msg) : null,
        h("div", { class: "optrow noprint" }, h("span", null, "Showing"), A.uiSeg(st.rounds.map((x, i) => [i, x.label + " \u00b7 " + A.fmtDate(x.startedAt)]), ri, v => { ri = v; detail = null; draw(); })),
        !any ? h("p", { class: "lede" }, "Nothing recorded yet. Start a sitting from Assess.") : null,

        A.SECTIONS.map(sec => h("section", { class: "panel rsec" },
          h("h2", null, sec.title),
          sec.tasks.map(partBlock))),

        h("section", { class: "panel" }, h("h2", null, "Progress over time"),
          h("p", { class: "hint" }, "Letters right in each assessment."),
          h("div", { class: "gridwrap" }, h("table", { class: "otable" },
            h("thead", null, h("tr", null, h("th", null, ""), st.rounds.map(x => h("th", { scope: "col" }, x.label, h("span", { class: "meta" }, A.fmtDate(x.startedAt)))))),
            h("tbody", null, parts.filter(t => st.rounds.some(x => tally(x, t).checked)).map(t => h("tr", null, h("th", { scope: "row" }, A.TASKS[t].name),
              st.rounds.map(x => { const c = tally(x, t); return h("td", null, c.checked ? [h("div", { class: "onum" }, h("b", null, c.independent), " of " + c.total), rbar(c)] : h("span", { class: "meta" }, "Not started")); }))),
              h("tr", null, h("th", { scope: "row" }, "Teacher\u2019s notes"), st.rounds.map(x => h("td", { class: "meta" }, x.notes.length ? x.notes.map(n => h("div", null, n.text)) : "None"))))))),

        h("section", { class: "panel" }, h("h2", null, "Sittings in this assessment"),
          r.sittings.length ? h("ul", { class: "notes" }, r.sittings.map(s => h("li", null, h("b", null, A.fmtDate(s.endedAt) + ". "), (A.SECTIONS.find(x => x.id === s.section) || { title: "Earlier part" }).title + ": " + s.scored + " letters, " + (s.format === "paper" ? "printed cards" : "on the screen") + ", " + A.METHODS[s.method].label.toLowerCase() + ". " + ({ completed: "Finished.", paused: "Stopped early.", "not-a-good-time": "Marked \u201cnot a good time to assess\u201d." })[s.reason]))) : h("p", { class: "meta" }, "No sittings yet."),
          r.notes.length ? [h("h3", null, "Notes"), h("ul", { class: "notes" }, r.notes.map(n => h("li", null, h("b", null, A.fmtDate(n.t) + (n.item && A.itemById(n.item) ? ", letter " + label(A.itemById(n.item)) : "") + ". "), n.text)))] : null)));
    }
    draw();
  };

  /* ---------- Printable cards (the paper twin) ---------- */
  A.views.print = function (root) {
    const st = A.cur();
    let task = "nameUpper", dark = false;
    const tasks = ["nameUpper", "nameLower", "sound", "digraph", "firstSound"];
    function draw() {
      const t = A.TASKS[task];
      const items = A.EXAMPLES[task].practice.concat(A.itemsOf(task));
      const face = (item, ch) => item.choiceType === "pic" ? A.pic(ch) : h("span", { class: "letter" + (ch.length > 1 ? " two" : "") }, ch);
      root.replaceChildren(page("Printable cards", { tab: "print", actions: [h("button", { class: "btn primary", onclick: () => { try { window.print(); } catch (e) {} } }, "Print")] },
        h("div", { class: "noprint" },
          h("p", { class: "lede" }, "Same choices, same order as the screen. In a sitting, switch to Printed cards and tap what the student chose."),
          A.hosted ? h("p", { class: "samplenote" }, "Printing is blocked inside this shared link. Open the project's index.html from the code repository to print.") : null,
          h("div", { class: "optrow" }, h("span", null, "Task"), A.uiSeg(tasks.map(k => [k, A.TASKS[k].short]), task, v => { task = v; draw(); })),
          h("div", { class: "optrow" }, h("button", { class: "sw" + (dark ? " on" : ""), role: "switch", "aria-checked": dark ? "true" : "false", onclick: () => { dark = !dark; draw(); } }, h("span", { class: "knob" }), "High-contrast cards (dark background)"))),
        h("div", { class: "sheet" + (dark ? " dark" : "") },
          h("h2", { class: "sheeth" }, t.title + ": student strips"),
          items.map(item => h("div", { class: "strip" },
            h("div", { class: "stripcode" }, A.code(item)),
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
              h("td", null, A.fill(t.paper || t.script, item).replace(/^Lay down strip [^.]+\.\s*/, "").replace(/\s*Tap what the student chose\.?$/, "")),
              item.order.map(ch => h("td", { class: "kc" + (ch === item.target ? " ans" : "") }, ch.replace("+", " + "))),
              h("td", { class: "kc" }, "○"), h("td", { class: "kc" }, "○"), h("td", null, ""))))),
          h("p", { class: "meta" }, "The correct choice is underlined. Circle what the student chose, then enter it on the screen."))));
    }
    draw();
  };

  /* ---------- Help ---------- */
  A.views.help = function (root) {
    const list = arr => h("ol", null, arr.map(x => h("li", null, x)));
    root.replaceChildren(page("Help", { tab: "help" },
      h("section", { class: "panel" }, h("h2", null, "Running a sitting"), list(A.HELP.setup)),
      h("section", { class: "panel" }, h("h2", null, "Showing the student how to answer"), list(A.HELP.modeling)),
      h("section", { class: "panel" }, h("h2", null, "Keeping attention"), list(A.HELP.distractions)),
      h("section", { class: "panel" }, h("h2", null, "If the response method is not working"), h("p", null, A.HELP.methodFailing)),
      h("section", { class: "panel" }, h("h2", null, "What the results mean"),
        h("ul", null,
          h("li", null, h("b", null, A.STATUS.independent.label + ": "), "the student chose the right tile."),
          A.supportOn() ? h("li", null, h("b", null, "With support: "), "right on a second try, after you named the choices and only two were shown.") : null,
          h("li", null, h("b", null, "Not yet: "), "the student chose a wrong tile."),
          h("li", null, h("b", null, "Unclear / No response: "), "you could not tell what the student meant, or there was no answer. These are never counted as wrong.")))));
  };
})();
