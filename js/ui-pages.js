/* THE TEACHER PAGES: students, profile, skill areas, results, printable cards, help. */
(function () {
  const A = window.AAC, h = A.h, S = A.Session;

  const TABS = [["menu", "Assess"], ["results", "Results"], ["print", "Print materials"], ["profile", "Child\u2019s settings"], ["help", "Help"]];
  const TINT = ["#5b4bdb", "#2f9e6e", "#e2703a", "#2b8fc4", "#c2579b"];
  /* THE CHILD'S AVATAR: a story character on a colour, chosen in Child's settings (st.avatar = { pic, tint }).
     Until one is chosen it is the first letter of the name on a colour. Nothing about the child is stored but that choice. */
  const AVATARS = ["dog", "cat", "pig", "hen", "crab", "zebra", "yak", "fish"];
  const AVTINTS = ["#5b4bdb", "#2f9e6e", "#e2703a", "#2b8fc4", "#c2579b", "#f2b01e", "#7ec8e3", "#f4a8c0"];
  function avatar(st, cls) {
    let n = 0; for (const ch of st.name) n += ch.charCodeAt(0);
    const av = st.avatar || {}, tint = av.tint || TINT[n % TINT.length], has = av.pic && A.PICS[av.pic];
    const fig = has ? h("span", { class: "buddyfig", html: A.buddy(av) }) : null;
    /* the picture is cut to exactly the buddy and what it wears, then centred in the circle: tall or wide, every one fits */
    if (fig) requestAnimationFrame(() => { try { const svg = fig.querySelector("svg"), b = svg.getBBox(); if (b.width && b.height) svg.setAttribute("viewBox", [b.x - 2, b.y - 2, b.width + 4, b.height + 4].join(" ")); } catch (e) {} });
    return h("span", { class: "avatar " + (cls || "") + (has ? " haspic" : ""), style: { background: tint }, "aria-hidden": "true" }, fig || st.name.charAt(0).toUpperCase());
  }
  A.avatar = avatar;
  /* What the teacher has chosen on the Assess page, kept while the settings menu is opened and closed. Cleared when an
     assessment starts and when another student is chosen, so nothing carries over. */
  let sel = null, menuOpen = false, menuAnim = false, menuScroll = 0;
  /* THE SETTINGS DRAWER slides in from the right when it is opened and out again when it is closed. Changing a setting redraws the page
     with the drawer still open: then it does not slide again and keeps its scroll place. */
  function openMenu() { menuOpen = true; menuAnim = true; menuScroll = 0; A.go(A.route.view); }
  function closeMenu() {
    if (!menuOpen) return;
    const d = document.querySelector(".setmenu"), b = document.querySelector(".setback"), still = document.querySelector(".app.noanim");
    const done = () => { if (!menuOpen) return; menuOpen = false; A.go(A.route.view); };
    if (!d || still) { done(); return; }
    d.classList.remove("opening"); d.classList.add("closing"); if (b) { b.classList.remove("opening"); b.classList.add("closing"); }
    setTimeout(done, 300);
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menuOpen) closeMenu(); });
  const SEL = st => (sel && sel.student === st.id ? sel : (sel = { student: st.id, picked: [], bookId: null, format: "screen", fresh: false }));
  /* THE SETTINGS MENU (three lines beside the student's name): everything optional about an assessment. */
  function settingsMenu(st) {
    const p = st.profile, o = SEL(st), again = () => { const d = document.querySelector(".setmenu"); menuScroll = d ? d.scrollTop : 0; A.go(A.route.view); };
    const set = (k, v) => { p[k] = v; A.save(); again(); };
    /* one setting = one tidy row: its name and a short line of help on the left side, its choices in one even strip below */
    const row = (label, seg, hint) => h("div", { class: "setrow" }, h("div", { class: "settext" }, h("span", { class: "setlabel" }, label), hint ? h("span", { class: "sethint" }, hint) : null), seg);
    const card = (title, ...rows) => h("section", { class: "setcard" }, h("h3", null, title), rows);
    const r = A.round(st), has = Object.keys(r.results).length > 0, warm = p.practice || 0;
    const el = h("div", { class: "setmenu sidepanel" + (menuAnim ? " opening" : ""), role: "dialog", "aria-label": "This assessment" },
      h("div", { class: "sethead" }, h("b", null, "This assessment"), h("span", { class: "hint" }, "How the next story runs for " + st.name + ".")),
      card("This time",
        /* first of all: go on with the assessment that is open, or begin a new one */
        has ? row("Continue or start new", A.uiSeg([[false, "Continue"], [true, "Start new"]], o.fresh, v => { o.fresh = v; again(); }), o.fresh ? "A new assessment. Every question is asked again; old answers stay in Results." : r.label + ", started " + A.fmtDate(r.startedAt) + ". Answered questions are skipped.")
            : row("Continue or start new", h("span", { class: "setnote" }, r.label + " (new, no answers yet)"), null),
        row("Practice questions", A.uiSeg([[0, "None"], [1, "1"], [2, "2"], [3, "3"]], warm, v => set("practice", v)), warm ? "Asked first. They do not count." : "The real questions start at once."),
        row("Skills", A.uiSeg([[false, "One skill"], [true, "Mix skills"]], !!p.mix, v => set("mix", v)), p.mix ? "Tick several in step 1. They take turns." : "Every question is about one skill."),
        row("Child answers", A.uiSeg([["screen", "On screen"], ["paper", "On paper"]], o.format, v => { o.format = v; again(); }), o.format === "paper" ? "The child points on the printed pages; you record here." : "On this screen.")),
      card("How the story runs",
        row("Story moves on", A.uiSeg([[true, "Teacher"], [false, "Automatic"]], !!p.guided, v => set("guided", v)), p.guided ? "You press Ask the question and Next." : "It plays by itself. You can pause."),
        row("Pause after the question", A.uiSeg([[400, "0.4 s"], [800, "0.8 s"], [1300, "1.3 s"], [2000, "2 s"]], p.pauseQ || 800, v => set("pauseQ", v)), "Before the first choice is named."),
        row("Pause between choices", A.uiSeg([[400, "0.4 s"], [700, "0.7 s"], [1000, "1 s"], [1500, "1.5 s"]], p.pauseC || 700, v => set("pauseC", v)), "After each choice is named.")),
      h("p", { class: "setfoot" }, "Voice, sounds and how " + st.name + " answers are on the ", h("button", { class: "linkbtn", onclick: () => { menuOpen = false; A.go("profile"); } }, "Child\u2019s settings"), " tab."),
      h("p", { class: "setfoot" }, h("button", { class: "linkbtn", onclick: () => { menuOpen = false; A.go("home"); } }, "Change student")));
    /* the drawer hangs under the top bar, so the bar and its \u2715 stay in reach */
    const anim = menuAnim, top = () => { const bar = document.querySelector(".appbar"), y = bar ? Math.max(0, Math.round(bar.getBoundingClientRect().bottom)) : 0; el.style.top = y + "px"; const bk = document.querySelector(".setback"); if (bk) { bk.style.top = y + "px"; if (anim) bk.classList.add("opening"); } };
    menuAnim = false;
    requestAnimationFrame(() => { top(); if (menuScroll) el.scrollTop = menuScroll; });
    return el;
  }
  /* Every teacher page: a top bar with the tabs, then the page. opts = { tab, actions } */
  function page(title, opts, ...content) {
    opts = opts || {};
    const st = A.cur(), inside = !!st && A.route.view !== "home";
    return h("div", { class: "shell" },
      h("header", { class: "appbar" },
        A.hist.length ? h("button", { class: "tab backbtn", "aria-label": "Back", title: "Back to the page before", onclick: () => { menuOpen = false; A.back(); } }, "\u2190") : null,
        h("span", { class: "brand" }, h("span", { class: "logo" }, "Aa"), h("span", { class: "brandname" }, "Literacy check")),
        inside ? h("nav", { class: "tabs", "aria-label": "Sections" }, TABS.map(t => h("button", { class: "tab" + (opts.tab === t[0] ? " on" : ""), "aria-current": opts.tab === t[0] ? "page" : null, onclick: () => { menuOpen = false; A.go(t[0]); } }, t[1]))) : h("span", { class: "grow" }),
        inside ? h("button", { class: "who" + (menuOpen ? " on" : ""), "aria-expanded": menuOpen ? "true" : "false", title: "Student and assessment settings", onclick: () => { if (menuOpen) closeMenu(); else openMenu(); } }, avatar(st), h("span", null, st.name), h("span", { class: "bars" + (menuOpen ? " x" : ""), "aria-hidden": "true" }, menuOpen ? "\u2715" : "\u2630")) : h("button", { class: "tab" + (opts.tab === "help" ? " on" : ""), onclick: () => A.go("help") }, "Help"),
        inside && false ? h("button", { class: "menubtn" + (menuOpen ? " on" : ""), "aria-label": "Assessment settings", "aria-expanded": menuOpen ? "true" : "false", title: "Assessment settings", onclick: () => { menuOpen = !menuOpen; A.go(A.route.view); } }, "\u2630") : null),
      inside && menuOpen ? h("div", { class: "setback", "aria-hidden": "true", onclick: closeMenu }) : null,
      inside && menuOpen ? settingsMenu(st) : null,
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
      root.replaceChildren(page("Child\u2019s settings", { tab: "profile", actions: [h("button", { class: "btn primary", onclick: () => A.go("menu") }, "Done")] },
        h("p", { class: "pagelead" }, "How " + st.name + " sees, hears and answers. Set it once; it is used in every assessment. What changes from one assessment to the next (practice questions, who moves the story on, continue or start new) is under the \u2630 button beside the name."),
                h("div", { class: "cols" },
          h("div", null,
            h("section", { class: "panel" }, h("h2", null, "Name and avatar"), h("div", { class: "optrow" }, h("label", { for: "st-name", class: "vh" }, "Name"), nameIn),
              (() => { const av = st.avatar || {};
                /* every choice is answered at once: the buddy hops and the animal is heard */
                const setAv = (k, v) => keepScroll(() => { st.avatar = Object.assign({}, st.avatar || {}); st.avatar[k] = v; if (k === "pic" && !v) st.avatar.wear = null; A.save(); draw();
                  const b = root.querySelector(".buddynow"); if (b && p.animations) { b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop"); }
                  if (p.sounds && st.avatar.pic) { if (!A.audio.thing(st.avatar.pic)) A.audio.fx("pop"); } });
                const opt = (on, label, onclick, inner, cls) => h("button", { class: "avopt " + (cls || "") + (on ? " on" : ""), role: "radio", "aria-checked": on ? "true" : "false", "aria-label": label, title: label, onclick: onclick }, inner);
                const WEARS = [[null, "Nothing"], ["hat", "Party hat"], ["crown", "Crown"], ["bow", "Bow"], ["glasses", "Glasses"], ["wig", "Wig"]];
                let n = 0; for (const ch of st.name) n += ch.charCodeAt(0); const tint = av.tint || TINT[n % TINT.length];
                return h("div", { class: "avpick" },
                  h("div", { class: "avnow" },
                    h("div", { class: "buddynow", style: { background: tint }, "aria-hidden": "true" }, av.pic ? h("span", { class: "buddyfig", html: A.buddy(av) }) : h("span", { class: "avletter big" }, st.name.charAt(0).toUpperCase())),
                    h("span", { class: "hint" }, "Choose it together with " + st.name + ". The buddy stands for " + st.name + " in the list of students, and dances with the friends at the end of every story.")),
                  h("h3", { class: "avhead" }, "1. Animal"),
                  h("div", { class: "avrow", role: "radiogroup", "aria-label": "Animal" },
                    opt(!av.pic, "First letter of the name", () => setAv("pic", null), h("span", { class: "avletter" }, st.name.charAt(0).toUpperCase())),
                    AVATARS.map(k => opt(av.pic === k, k, () => setAv("pic", k), A.pic(k)))),
                  h("h3", { class: "avhead" }, "2. Colour"),
                  h("div", { class: "avrow", role: "radiogroup", "aria-label": "Colour" },
                    AVTINTS.map(t => h("button", { class: "avtint" + (tint === t ? " on" : ""), role: "radio", "aria-checked": tint === t ? "true" : "false", "aria-label": "Colour", style: { background: t }, onclick: () => setAv("tint", t) }))),
                  av.pic ? [h("h3", { class: "avhead" }, "3. Something to wear"),
                    h("div", { class: "avrow", role: "radiogroup", "aria-label": "Something to wear" },
                      WEARS.map(w => opt((av.wear || null) === w[0], w[1], () => setAv("wear", w[0]), w[0] ? h("span", { class: "buddyfig small", html: A.buddy({ pic: av.pic, wear: w[0] }) }) : h("span", { class: "buddyfig small", html: A.buddy({ pic: av.pic }) }), "wide")))] : null); })()),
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
              ),
            h("section", { class: "panel" }, h("h2", null, "Story, sound and reward"),
              sw("Story pages", "story", "Off: only the questions are shown."),
              sw("Sticker row", "progress", "One sticker for every answer, right or wrong."),
              sw("Selection sound", "sounds", "Never says right or wrong."),
              sw("Animations", "animations", "Pictures on a page jump when touched."),
              sw("Computer voice", "voice", "Reads the story and asks every question. Single sounds are not exact in a computer voice: say them yourself if they sound wrong."),
              p.voice ? h("div", { class: "optrow" }, h("span", null, "Voice"),
                A.hosted ? A.uiSeg([["buttery", "Buttery"], ["rounded", "Rounded"], ["airy", "Airy"], ["glassy", "Glassy"]], p.ttsVoice || "buttery", v => { set("ttsVoice", v); A.audio.speak("Pip is a dog. Great try!"); }) : null,
                h("button", { class: "btn", onclick: () => A.audio.speak("Pip is a dog. Great try!") }, "Hear it")) : null,
              h("div", { class: "optrow" }, h("span", null, "Reward at the end"), A.uiSeg([["confetti", "Party"], ["none", "Calm"]], p.reward === "none" ? "none" : "confetti", v => set("reward", v)))),
            h("section", { class: "panel" }, h("h2", null, "Teacher controls"),
              sw("Child lock", "lock", "Teacher buttons must be held for half a second, so a stray touch does nothing."),
              h("div", { class: "optrow" }, h("span", null, "Teacher panel during a story"), A.uiSeg([["open", "Shown"], ["closed", "Hidden (student view)"]], p.panel || "open", v => set("panel", v))),
              h("p", { class: "hint" }, "Hidden: the screen shows only the story, the question and the choices. A small Teacher handle in the corner opens the panel when it is held, and the T key does the same."))),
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

  /* ---------- Assess: one story. The teacher ticks the skills to ask about (one or several) and starts it. ---------- */
  /* ---------- Assess: 1. choose a skill, 2. choose a story, 3. start ----------
     The page is in the order the teacher works in, so nothing has to be found by scrolling. One skill per assessment is the
     normal case. Everything optional (practice questions, mixing skills, automatic play, answering on paper) is under Options. */
  A.views.menu = function (root) {
    const st = A.cur();
    if (!st) { A.go("home"); return; }
    if (st.current) { st.current = null; A.save(); }      // nothing is ever locked: answers are saved one by one
    const p = st.profile;
    if (p.guided == null) p.guided = true;
    const o = SEL(st);
    let picked = o.picked, bookId = o.bookId; const format = o.format, fresh = o.fresh;
    function draw() {
      const mix = !!p.mix;
      if (!mix && picked.length > 1) o.picked = picked = picked.slice(0, 1);
      const pick = t => { o.picked = picked = mix ? (picked.indexOf(t) >= 0 ? picked.filter(x => x !== t) : A.SKILLS.filter(x => x === t || picked.indexOf(x) >= 0)) : [t]; draw();
        if (!mix) { const s = root.querySelectorAll(".stepbox")[1]; if (s && s.scrollIntoView) s.scrollIntoView({ behavior: "smooth", block: "nearest" }); } };
      const count = (b, f) => picked.reduce((n, t) => n + f(t, b), 0);
      const allOf = (t, b) => A.itemsOf(t).filter(i => i.book === b.id).length, leftOf = (t, b) => S.left(st, t, fresh, b.id).length;
      const book = bookId && S.book(bookId), all = book ? count(book, allOf) : 0, left = book ? count(book, leftOf) : 0, faults = book ? A.check(book).length : 0;
      const names = picked.map(t => A.TASKS[t].name).join(" + "), warm = p.practice || 0;
      const ready = picked.length && book && left && !faults;
      root.replaceChildren(page("Start an assessment", { tab: "menu" },
        h("p", { class: "lede" }, "Three short steps: choose a skill, choose a story, then start. You can change your choice at any time before you start."),
        h("section", { class: "stepbox" + (picked.length ? " done" : "") }, h("h2", { class: "steph" }, h("span", { class: "stepn" }, "1"), mix ? "Choose the skills" : "Choose a skill", picked.length ? h("span", { class: "pill ok" }, names) : null),
          A.SECTIONS.map(sec => [h("h3", { class: "skillgroup" }, sec.title), h("div", { class: "skillgrid" }, sec.tasks.map(t => { const T = A.TASKS[t], on = picked.indexOf(t) >= 0, tot = A.itemsOf(t).length, dn = tot - S.left(st, t, fresh).length;
            return h("button", { class: "skillbtn" + (on ? " on" : ""), role: mix ? "checkbox" : "radio", "aria-checked": on ? "true" : "false", onclick: () => pick(t) },
              h("span", { class: "tick", "aria-hidden": "true" }, on ? "\u2713" : ""), h("b", null, T.name), h("span", { class: "meta" }, T.ex),
              dn >= tot ? h("span", { class: "skilldone all" }, "\u2713 Completed") : h("span", { class: "skilldone" }, h("span", { class: "pbar" }, h("span", { style: { width: Math.round(dn / tot * 100) + "%" } })), dn + " of " + tot + " answered")); }))])),
        h("section", { class: "stepbox" + (picked.length ? "" : " later") + (book ? " done" : "") }, h("h2", { class: "steph" }, h("span", { class: "stepn" }, "2"), "Choose a story", book ? h("span", { class: "pill ok" }, book.title) : null),
          h("div", { class: "storycards" }, A.BOOKS.map(b => { const a = count(b, allOf), l = count(b, leftOf), on = bookId === b.id, bad = A.check(b).length;
            return h("button", { class: "storycard" + (on ? " on" : ""), role: "radio", "aria-checked": on ? "true" : "false", disabled: !picked.length || !!bad, onclick: () => { o.bookId = bookId = b.id; draw(); const s3 = root.querySelector(".startbox"); if (s3 && s3.scrollIntoView) s3.scrollIntoView({ behavior: "smooth", block: "nearest" }); } },
              h("div", { class: "scene", "aria-hidden": "true", html: A.journey(b, 0, false, { level: 3 }) }),
              h("h3", null, h("span", { class: "tick", "aria-hidden": "true" }, on ? "\u2713" : ""), b.title),
              h("span", { class: "meta" }, b.about),
              h("span", { class: "meta" }, bad ? "Not available: the content check found problems in its questions." : !picked.length ? "" : picked.length === 1 && (picked[0] === "naming" || picked[0] === "sound") ? a + " letters: " + b.pages.filter(x => x.q && !x.practice).map(x => x.q.naming[0]).join(" ") : a + " questions"),
              picked.length && !bad ? h("span", { class: l ? "meta" : "skilldone all" }, l === a ? "0 of " + a + " answered" : l ? (a - l) + " of " + a + " answered" : "\u2713 Completed \u00b7 all " + a + " answered") : null); }))),
        h("section", { class: "stepbox startbox" + (picked.length && book ? "" : " later") }, h("h2", { class: "steph" }, h("span", { class: "stepn" }, "3"), "Start"),
          h("p", { class: "meta" }, !picked.length ? "Choose a skill first." : !book ? "Now choose a story." : faults ? "This story cannot be used." : !left ? "Everything in this story is answered for this skill. Choose another story, or choose Start a new assessment below." :
            names + " with \u201c" + book.title + "\u201d: " + left + (left === 1 ? " question" : " questions") + (warm ? ", after up to " + warm + " practice " + (warm === 1 ? "question" : "questions") : "") + ". " + (p.guided ? "You move the story on." : "The story plays by itself.") + (format === "paper" ? " Answers on paper." : "")),
          /* the same choice as in the \u2630 panel, shown here too so it cannot be missed */
          Object.keys(A.round(st).results).length ? h("div", { class: "freshrow", title: "Continue " + A.round(st).label + ", or start a new assessment" },
            A.uiSeg([[false, "Continue " + A.round(st).label], [true, "Start new"]], fresh, v => { o.fresh = v; keepScroll(() => A.go(A.route.view)); })) : null,
          h("button", { class: "btn primary big", disabled: !ready, onclick: () => { sel = null; menuOpen = false; S.start(st, book.id, { skills: picked, format: format, fresh: fresh, practice: warm }); A.go("session"); } }, "Start the assessment"))));
    }
    draw();
  };

  /* ---------- Results ----------
     Ordered by what a teacher needs first:
     1. Summary: one line per part (DR061, DR062, DR069)
     2. Letters to work on: wrong and no-response letters, with the tile chosen (DR063, DR087, DR017)
     3. Correct letters, folded away (DR061)
     4. Progress over time, if there is more than one assessment (DR066)
     5. Sittings: how each one ended and why, then notes (DR060, DR073, DR074, DR055)
     Copy, Download and Print share the results (DR067). Corrections are marked (DR072). */
  const kind = rec => !rec ? "none" : (rec.status === "independent" || rec.status === "support") ? "correct" : rec.status === "notyet" ? "wrong" : "noresp";
  function tally(r, task) {
    const c = { correct: 0, wrong: 0, noresp: 0, none: 0, total: 0, help: 0 };
    A.itemsOf(task).forEach(i => { const rec = r.results[i.id]; c[kind(rec)]++; c.total++; if (rec && rec.status === "support") c.help++; });
    c.alone = c.correct - c.help;
    c.checked = c.total - c.none;
    return c;
  }
  const PARTS = A.SKILLS;

  A.views.results = function (root) {
    const st = A.cur();
    if (!st) { A.go("home"); return; }
    let ri = st.rounds.length - 1, detail = null, msg = "", openArea = null, closeModal = null, confirmDel = false;
    const label = item => item.target;
    const esc = e => { if (e.key === "Escape" && openArea && closeModal) closeModal(); };
    document.addEventListener("keydown", esc);
    A.onLeave = () => document.removeEventListener("keydown", esc);
    function draw() {
      closeModal = null;
      const r = st.rounds[ri];
      const started = PARTS.filter(t => tally(r, t).checked), notStarted = PARTS.filter(t => !tally(r, t).checked);

      /* the one-sentence explanation shown when a letter is pressed */
      function explain(item) {
        const rec = r.results[item.id], a = rec.attempts[0] || {}, notes = r.notes.filter(n => n.item === item.id);
        const what = rec.status === "unclear" ? "You marked this as unclear." : rec.status === "noresponse" ? st.name + " did not answer." :
          rec.chosen === item.target ? st.name + " chose " + item.target + "." : st.name + " chose " + rec.chosen + " instead of " + item.target + ".";
        const asked = (/^"([^"]+)"/.exec(A.fill(A.TASKS[item.task].script, item)) || ["", ""])[1], bk = S.book(item.book);
        return h("div", { class: "detail", role: "status" },
          h("p", null, h("b", null, what), rec.status === "support" ? " With help." : ""),
          h("p", { class: "meta" }, (bk ? "Story: " + bk.title + ". " : "") + "Question: \u201c" + asked + "\u201d" + (item.text ? " (written word: " + item.text + ")" : "") + " Right answer: " + item.target + "."),
          h("p", { class: "meta" }, "Choices, left to right: " + (a.order || A.choicesFor(item, rec.n || 3)).join(", ") + ". " + (rec.mode ? "Answered by: " + rec.mode + ". " : "") + (a.rt ? (a.rt / 1000).toFixed(1) + " seconds. " : "") + A.fmtDate(rec.date) + "."),
          rec.original ? h("p", { class: "meta" }, "You corrected this. First recorded as: " + (rec.original.chosen || A.STATUS[rec.original.status].label.toLowerCase()) + ".") : null,
          notes.map(n => h("p", { class: "meta" }, "Note: " + n.text)),
          h("button", { class: "btn quiet", onclick: () => keepScroll(() => { detail = null; draw(); }) }, "Close"));
      }
      const tile = (item, sub) => h("button", { class: "wtile" + (detail === item.id ? " sel" : ""), onclick: () => keepScroll(() => { detail = detail === item.id ? null : item.id; draw(); }) },
        h("span", { class: "lt" }, item.choiceType === "pic" ? [A.pic(item.target), h("span", { class: "ltw" }, item.target)] : label(item)), h("span", { class: "sub" }, sub));

      const csv = () => A.csv(st);
      const copy = () => { try { navigator.clipboard.writeText(csv()).then(() => { msg = "Results copied. Paste them into a spreadsheet."; draw(); }, () => { msg = "Copying was blocked by the browser."; draw(); }); } catch (e) { msg = "Copying was blocked by the browser."; draw(); } };
      const download = () => {
        const name = "literacy-results-" + st.name.replace(/[^a-z0-9]+/gi, "-") + ".csv";
        if (A.downloads) { A.downloads.save({ filename: name, data: csv() }).then(() => { msg = "Saved " + name + "."; draw(); }, () => { msg = "The download was declined."; draw(); }); return; }
        try { const a = h("a", { href: URL.createObjectURL(new Blob([csv()], { type: "text/csv" })), download: name }); document.body.append(a); a.click(); a.remove(); msg = A.hosted ? "If no file appeared, use Copy." : "Downloaded " + name + "."; }
        catch (e) { msg = "The download was blocked. Use Copy."; }
        draw();
      };
      const pick = h("select", { id: "round-pick", class: "sel" }, st.rounds.map((x, i) => h("option", { value: i }, x.label + ", started " + A.fmtDate(x.startedAt))));
      pick.value = String(ri);
      pick.addEventListener("change", () => { ri = +pick.value; detail = null; openArea = null; confirmDel = false; draw(); });

      /* 1. Summary */
      const summary = h("section", { class: "panel" },
        h("h2", null, "Summary"),
        started.length ? h("div", { class: "gridwrap" }, h("table", { class: "stable" },
          h("thead", null, h("tr", null, h("th", null, "Skill"), h("th", null, "Asked"), h("th", { class: "c-ok" }, "Correct alone"), h("th", { class: "c-ok" }, "Correct with help"), h("th", { class: "c-bad" }, "Wrong response"), h("th", { class: "c-no" }, "No clear response"), h("th", null, "Not asked yet"))),
          h("tbody", null, started.map(t => { const c = tally(r, t); return h("tr", null,
            h("th", { scope: "row" }, A.TASKS[t].name),
            h("td", null, h("b", null, c.checked), h("span", { class: "of" }, " of " + c.total)),
            h("td", { class: "c-ok" }, h("b", null, c.alone)),
            h("td", { class: "c-ok" }, h("b", null, c.help)),
            h("td", { class: "c-bad" }, h("b", null, c.wrong)),
            h("td", { class: "c-no" }, h("b", null, c.noresp)),
            h("td", { class: "muted" }, c.none)); })))) : h("p", null, "Nothing recorded yet in this assessment. Pick a book on Assess."),
        notStarted.length && started.length ? h("p", { class: "meta" }, "Not started: " + notStarted.map(t => A.TASKS[t].name.toLowerCase()).join(", ") + ".") : null,
        (function () {       /* a habit of touching one place, or a reach problem, would show up here */
          const seen = [0, 0, 0]; let all = 0;
          Object.keys(r.results).forEach(id => { const a = (r.results[id].attempts || [])[0]; if (!a || !a.chosen || !a.order || a.order.length !== 3) return; const k = a.order.indexOf(a.chosen); if (k >= 0) { seen[k]++; all++; } });
          const top = Math.max.apply(null, seen), where = ["left", "middle", "right"][seen.indexOf(top)];
          return all >= 6 && top / all >= 0.7 ? h("p", { class: "samplenote" }, top + " of " + all + " answers were the tile on the " + where + ". This can be a habit of touching one place, or a place that is easier to reach, rather than what " + st.name + " knows. Check the response method before reading these results.") : null;
        })());

      /* 2. One box per skill area. Pressing one opens its detailed results in a window. */
      const ICON = { letters: () => h("span", { class: "letter" }, "Aa"), sounds: () => h("span", { class: "earic", html: A.ICON.ear }) };
      const areaTally = sec => sec.tasks.reduce((o, t) => { const c = tally(r, t); ["correct", "wrong", "noresp", "checked"].forEach(k => o[k] += c[k]); return o; }, { correct: 0, wrong: 0, noresp: 0, checked: 0 });
      const boxes = h("div", { class: "abox-row" }, A.SECTIONS.map(sec => {
        const c = areaTally(sec);
        return h("button", { class: "abox s-" + sec.id, disabled: !c.checked, "aria-haspopup": "dialog", onclick: () => { openArea = sec.id; detail = null; draw(); } },
          h("span", { class: "aicon" }, ICON[sec.id]()),
          h("span", { class: "atitle" }, sec.title),
          c.checked ? h("span", { class: "acounts" },
            h("span", { class: "c-ok" }, h("b", null, c.correct), " correct"),
            h("span", { class: "c-bad" }, h("b", null, c.wrong), " wrong"),
            h("span", { class: "c-no" }, h("b", null, c.noresp), " no clear response")) : h("span", { class: "meta" }, "Not started in this assessment"),
          c.checked ? h("span", { class: "amore" }, "See details") : null);
      }));

      /* the window */
      let modal = null;
      const sec = openArea ? A.SECTIONS.find(x => x.id === openArea) : null;
      if (sec) {
        const close = () => { openArea = null; detail = null; draw(); const b = root.querySelector(".abox.s-" + sec.id); if (b) b.focus(); };
        closeModal = close;
        const group = (cls, title, items, sub) => items.length ? h("div", { class: "wrow" }, h("span", { class: "wlabel " + cls }, title + " ", h("span", { class: "n" }, items.length)), h("div", { class: "wtiles" }, items.map(i => tile(i, sub(i))))) : null;
        modal = h("div", { class: "rscrim", onclick: e => { if (e.target.classList.contains("rscrim")) close(); } },
          h("div", { class: "rmodal", role: "dialog", "aria-modal": "true", "aria-labelledby": "rmodal-title" },
            h("div", { class: "rmhead" }, h("h2", { id: "rmodal-title" }, sec.title), h("button", { class: "xbtn", "aria-label": "Close", onclick: close }, "✕")),
            h("p", { class: "hint" }, r.label + ", started " + A.fmtDate(r.startedAt) + ". Press an answer to see more. Each tile shows the correct answer for one page."),
            sec.tasks.map(t => {
              const c = tally(r, t), items = A.itemsOf(t);
              if (!c.checked) return h("div", { class: "wpart" }, h("h3", null, A.TASKS[t].name), h("p", { class: "meta" }, "Not started."));
              const by = k => items.filter(i => kind(r.results[i.id]) === k);
              const open = items.find(i => i.id === detail);
              return h("div", { class: "wpart" },
                h("div", { class: "wphead" }, h("h3", null, A.TASKS[t].name), h("span", { class: "meta" }, c.checked + " of " + c.total + " checked")),
                group("c-ok", "Correct response", by("correct"), i => [r.results[i.id].status === "support" ? "with help" : "", r.results[i.id].corrected ? "corrected" : ""].filter(Boolean).join(" \u00b7 ")),
                group("c-bad", "Wrong response", by("wrong"), i => "chose " + r.results[i.id].chosen + (r.results[i.id].corrected ? " · corrected" : "")),
                group("c-no", "No clear response", by("noresp"), i => r.results[i.id].status === "unclear" ? "unclear" : "no answer"),
                open && r.results[open.id] ? explain(open) : null);
            })));
      }

      /* 4. Progress over time */
      const prog = st.rounds.length > 1 ? h("section", { class: "panel" },
        h("h2", null, "Progress over time"),
        h("p", { class: "hint" }, "Correct responses out of the questions asked in each assessment. An assessment with fewer questions asked is not a lower result."),
        h("div", { class: "gridwrap" }, h("table", { class: "stable" },
          h("thead", null, h("tr", null, h("th", null, "Skill"), st.rounds.map(x => h("th", { scope: "col" }, x.label, h("span", { class: "meta block" }, A.fmtDate(x.startedAt)))))),
          h("tbody", null, PARTS.filter(t => st.rounds.some(x => tally(x, t).checked)).map(t => h("tr", null, h("th", { scope: "row" }, A.TASKS[t].name),
            st.rounds.map(x => { const c = tally(x, t); return h("td", null, c.checked ? [h("b", null, c.correct), h("span", { class: "of" }, " of " + c.checked + " asked"), c.help ? h("span", { class: "meta block" }, c.help + " with help") : null, c.checked < c.total ? h("span", { class: "meta block" }, "not finished: " + c.none + " not asked") : null] : h("span", { class: "muted" }, "–")); })))))),
        st.rounds.some(x => x.notes.length) ? h("ul", { class: "notes" }, st.rounds.map(x => x.notes.map(n => h("li", null, h("b", null, x.label + ", " + A.fmtDate(n.t) + ". "), n.text)))) : null) : null;

      /* 5. Sittings and notes */
      const sits = h("section", { class: "panel" },
        h("h2", null, "Sittings"),
        r.sittings.length ? h("div", { class: "gridwrap" }, h("table", { class: "stable sit" },
          h("thead", null, h("tr", null, h("th", null, "Date"), h("th", null, "Book"), h("th", null, "Skill"), h("th", null, "Answers"), h("th", null, "How it ended"))),
          h("tbody", null, r.sittings.map(x => h("tr", null,
            h("td", null, A.fmtDate(x.endedAt)),
            h("td", null, x.book && S.book(x.book) ? S.book(x.book).title : "\u2013"),
            h("td", null, String(x.part || "").split(", ").map(k => A.TASKS[k] ? A.TASKS[k].name : "").filter(Boolean).join(", ") || "\u2013"),
            h("td", null, x.scored),
            h("td", { class: (x.reason === "completed" ? "c-ok" : "c-no") }, A.ending(x))))))) : h("p", { class: "meta" }, "No sittings yet."),
        r.notes.length && st.rounds.length < 2 ? [h("h3", null, "Notes"), h("ul", { class: "notes" }, r.notes.map(n => h("li", null, h("b", null, A.fmtDate(n.t) + (n.item && A.itemById(n.item) ? ", " + A.TASKS[A.itemById(n.item).task].name.toLowerCase() + " " + label(A.itemById(n.item)) : "") + ". "), n.text)))] : null);

      root.replaceChildren(page(st.name + "’s results", { tab: "results", actions: [
          h("button", { class: "btn", onclick: copy }, "Copy"), h("button", { class: "btn", onclick: download }, "Download"),
          A.hosted ? null : h("button", { class: "btn", onclick: () => { try { window.print(); } catch (e) {} } }, "Print"),
          ] },
        st.sample ? h("p", { class: "samplenote" }, "Sample student. These results are invented.") : null,
        msg ? h("p", { class: "msg", role: "status" }, msg) : null,
        h("div", { class: "optrow noprint" }, h("label", { for: "round-pick" }, "Showing"), pick,
          confirmDel ? null : h("button", { class: "btn quiet danger", onclick: () => { confirmDel = true; draw(); } }, "Delete this assessment")),
        confirmDel ? h("div", { class: "delbox noprint", role: "alert" },
          h("p", null, h("b", null, "Delete " + r.label + "?"), " Its " + [[Object.keys(r.results).length, "answer"], [r.sittings.length, "sitting"], [r.notes.length, "note"]].map(x => x[0] + " " + x[1] + (x[0] === 1 ? "" : "s")).join(", ") + " will be removed. This cannot be undone."),
          h("div", { class: "drow" },
            h("button", { class: "btn danger-fill", onclick: () => {
              const name = r.label;
              st.rounds.splice(ri, 1);
              if (!st.rounds.length) st.rounds.push(A.newRound("Assessment 1"));
              st.rounds.forEach((x, i) => { x.label = "Assessment " + (i + 1); });
              st.current = null; A.save();
              ri = st.rounds.length - 1; detail = null; openArea = null; confirmDel = false;
              msg = name + " was deleted."; draw();
            } }, "Delete"),
            h("button", { class: "btn", onclick: () => { confirmDel = false; draw(); } }, "Cancel"))) : null,
        summary, h("section", { class: "panel" }, h("h2", null, "Details by task"), boxes), prog, sits, modal));
      const x = root.querySelector(".rmodal .xbtn"); if (x && !detail) x.focus();
    }
    draw();
  };

  /* ---------- Print materials (the paper twin): the teacher script with a record form, the answer strips, and the pages ---------- */
  A.views.print = function (root) {
    let b = A.BOOKS[0];
    let skill = "naming", dark = false;
    function draw() {
      const T = A.TASKS[skill];
      const face = (item, ch) => item.choiceType === "pic" ? A.pic(ch) : h("span", { class: "letter" }, ch);
      const rows = b.pages.map((pg, n) => ({ pg: pg, n: n, item: A.itemFor(skill, n, b.id) }));
      const say = item => (/^"([^"]+)"/.exec(A.fill(T.script, item)) || ["", ""])[1];
      root.replaceChildren(page("Print materials", { tab: "print", actions: [h("button", { class: "btn primary", onclick: () => { try { window.print(); } catch (e) {} } }, "Print")] },
        h("div", { class: "noprint" },
          h("p", { class: "lede" }, "The same story on paper, for one skill: your script with a record form, the answer strips, and the pictures. Read each sentence together and lay down the strip when you ask. Afterwards, enter the answers on Assess: open the settings menu (the three lines beside the student\u2019s name) and choose \u201cOn paper: record a paper-based assessment\u201d."),
          skill === "word" || skill === "blend" ? h("p", { class: "samplenote" }, "Why the word is not the thing in the scene: in " + A.TASKS[skill].name.toLowerCase() + " the word asked about is something met earlier in the story (usually the scene before). If it were the thing the scene has just shown and named, the child could pick it without " + (skill === "word" ? "reading" : "listening to the sounds") + ". The question starts with \u201cThis is a word from our story.\u201d Practice words are not from the story.") : null,
          A.hosted ? h("p", { class: "samplenote" }, "Printing is blocked inside this shared link. Open the website version to print.") : null,
          h("div", { class: "optrow" }, h("span", null, "Story"), A.uiSeg(A.BOOKS.map(x => [x.id, x.title]), b.id, v => { b = S.book(v); draw(); })),
          h("div", { class: "optrow" }, h("span", null, "Skill"), A.uiSeg(A.SKILLS.map(k => [k, A.TASKS[k].short]), skill, v => { skill = v; draw(); })),
          h("div", { class: "optrow" }, h("button", { class: "sw" + (dark ? " on" : ""), role: "switch", "aria-checked": dark ? "true" : "false", onclick: () => { dark = !dark; draw(); } }, h("span", { class: "knob" }), "High-contrast strips (dark background)"))),
        h("div", { class: "sheet key" },
          h("h2", { class: "sheeth" }, b.title + " \u00b7 " + T.name + ": teacher script and record form"),
          h("p", { class: "meta" }, "Student: ____________   Date: ____________   Answered by: ____________"),
          h("table", { class: "keytable" },
            h("thead", null, h("tr", null, ["Part", "Read", "Ask", "Left", "Middle", "Right", "With help", "Unclear", "No response"].map(x => h("th", null, x)))),
            h("tbody", null, rows.map(x => h("tr", { class: x.pg.practice ? "teachrow" : "" },
              h("td", null, h("b", null, x.n + 1), x.pg.practice ? h("span", { class: "meta block" }, "practice") : null),
              h("td", null, x.pg.t),
              h("td", null, x.item ? say(x.item) + (x.item.text ? " (word: " + x.item.text + ")" : "") : ""),
              x.item ? x.item.order.map(ch => h("td", { class: "kc" + (ch === x.item.target ? " ans" : "") }, ch)) : [h("td"), h("td"), h("td")],
              [0, 1, 2].map(() => h("td", { class: "kc" }, x.item && !x.pg.practice ? "\u25cb" : "")))))),
          h("p", { class: "meta" }, "The correct choice is underlined. Circle what the student chose. On practice pages, show the answer. If there is no response, show the answer and read on.")),
        h("div", { class: "sheet" + (dark ? " dark" : "") },
          h("h2", { class: "sheeth" }, b.title + " \u00b7 " + T.name + ": answer strips"),
          rows.filter(x => x.item).map(x => h("div", { class: "strip" },
            h("div", { class: "stripcode" }, "p. " + (x.n + 1)),
            x.item.text ? h("div", { class: "striptext" }, x.item.text) : null,
            h("div", { class: "stripchoices" }, x.item.order.map(ch => h("div", { class: "stripcell" }, face(x.item, ch))))))),
        h("div", { class: "sheet pagesheet" },
          h("h2", { class: "sheeth" }, b.title + ": the pictures"),
          h("div", { class: "ppages" }, b.pages.map((pg, n) => h("div", { class: "ppage" },
            h("div", { class: "scene", html: A.journey(b, pg.q && !pg.practice ? b.pages.slice(0, n).filter(x => x.q && !x.practice).length : pg.q || pg.show != null ? 0 : b.journey.gifts.length, false, { level: pg.show == null ? 4 : pg.show, think: pg.think, thing: !!(pg.q && !pg.practice) }) }), h("p", { class: "ptext2" }, pg.t), h("span", { class: "pageno" }, n + 1)))))));
    }
    draw();
  };

  /* ---------- Item review (for the research team) ----------
     Every question of every story on one page: what is asked, the picture it is about, the choices with their sounds, the right
     answer, and the result of the content check. A reviewer marks each one approved, needs revision or rejected; this is saved
     on this device and can be downloaded. The same question definitions are used on screen and in the print materials. */
  A.views.review = function (root) {
    let b = A.BOOKS[0], skill = "naming", msg = "";
    const RV = A.db.review = A.db.review || {};
    const STATES = [["", "Not reviewed"], ["ok", "Approved"], ["fix", "Needs revision"], ["no", "Rejected"]];
    const said = item => (/^"([^"]+)"/.exec(A.fill(A.TASKS[item.task].script, item)) || ["", ""])[1];
    const about = item => item.task === "naming" || item.task === "sound" ? item.key : item.task === "blend" || item.task === "word" ? "" : (item.tpic || item.key);
    const faultsOf = (book, n, task) => A.check(book).filter(m => m.indexOf("sentence " + (n + 1) + ": " + task + ":") === 0).map(m => m.replace(/^sentence \d+: \w+: /, ""));
    function allRows() {
      const rows = [["story", "sentence_no", "sentence", "skill", "practice", "question", "asked_about", "asked_about_sounds", "choices_left_to_right", "right_answer", "right_answer_sounds", "content_check", "review", "review_note"]];
      A.BOOKS.forEach(book => A.SKILLS.forEach(task => book.pages.forEach((pg, n) => { const item = A.itemFor(task, n, book.id); if (!item) return; const f = faultsOf(book, n, task), rv = RV[item.id] || {};
        rows.push([book.title, n + 1, pg.t, A.TASKS[task].name, item.teach ? "yes" : "no", said(item), about(item) || item.text || item.sounds || "", about(item) ? A.sounds(about(item)) : "", item.order.join(" "), item.target, item.choiceType === "pic" ? A.sounds(item.target) : A.soundOf(item.target), f.length ? f.join("; ") : "ok", (STATES.find(x => x[0] === (rv.state || "")) || STATES[0])[1], rv.note || ""]); })));
      return rows.map(r => r.map(c => /[",\n]/.test(String(c)) ? '"' + String(c).replace(/"/g, '""') + '"' : c).join(",")).join("\n");
    }
    function download() {
      const name = "item-review.csv", data = allRows();
      if (A.downloads) { A.downloads.save({ filename: name, data: data }).then(() => { msg = "Saved " + name + "."; draw(); }, () => { msg = "The download was declined."; draw(); }); return; }
      try { const a = h("a", { href: URL.createObjectURL(new Blob([data], { type: "text/csv" })), download: name }); document.body.append(a); a.click(); a.remove(); msg = "Downloaded " + name + "."; } catch (e) { msg = "The download was blocked."; }
      draw();
    }
    function draw() {
      const faults = A.check(b), count = { "": 0, ok: 0, fix: 0, no: 0 };
      A.ITEMS.concat(A.PRACTICE).forEach(i => { count[(RV[i.id] || {}).state || ""]++; });
      const tile = (item, ch) => h("span", { class: "rvtile" + (ch === item.target ? " ans" : "") }, item.choiceType === "pic" ? A.pic(ch) : h("span", { class: "letter" }, ch), h("b", null, ch), h("span", { class: "meta" }, item.choiceType === "pic" ? A.sounds(ch) : skill === "sound" ? A.soundOf(ch) : ""));
      const rows = b.pages.map((pg, n) => ({ pg: pg, n: n, item: A.itemFor(skill, n, b.id) })).filter(x => x.item);
      root.replaceChildren(page("Item review", { tab: "help", actions: [h("button", { class: "btn", onclick: () => A.go("help") }, "Back to Help"), h("button", { class: "btn primary", onclick: download }, "Download all (CSV)")] },
        h("p", { class: "lede" }, "For the research team. Every question with the picture it is about, the choices as they are shown (left to right), the sounds of each word, the right answer (outlined in green) and the result of the automatic content check. Mark each question after reviewing it. Your marks are saved on this device."),
        msg ? h("p", { class: "samplenote", role: "status" }, msg) : null,
        h("p", { class: "meta" }, "All stories and skills: " + count.ok + " approved, " + count.fix + " need revision, " + count.no + " rejected, " + count[""] + " not reviewed."),
        h("div", { class: "optrow" }, h("span", null, "Story"), A.uiSeg(A.BOOKS.map(x => [x.id, x.title]), b.id, v => { b = S.book(v); draw(); })),
        h("div", { class: "optrow" }, h("span", null, "Skill"), A.uiSeg(A.SKILLS.map(k => [k, A.TASKS[k].short]), skill, v => { skill = v; draw(); })),
        h("p", { class: faults.length ? "samplenote" : "meta" }, faults.length ? "Content check: " + faults.length + " problems in this story. It cannot be started until they are fixed." : "Content check: this story passes. Every question has one right answer by sound, and no practice answer is asked again as a scored question."),
        h("div", { class: "sheet key" }, h("table", { class: "keytable rvtable" },
          h("thead", null, h("tr", null, ["Part", "Sentence", "Question", "Asked about", "Choices, left to right", "Check", "Review"].map(x => h("th", null, x)))),
          h("tbody", null, rows.map(x => { const item = x.item, f = faultsOf(b, x.n, skill), rv = RV[item.id] || (RV[item.id] = {}), ab = about(item);
            const sel = h("select", { class: "sel", "aria-label": "Review of part " + (x.n + 1) }, STATES.map(o => h("option", { value: o[0] }, o[1]))); sel.value = rv.state || "";
            sel.addEventListener("change", () => { rv.state = sel.value; A.save(); draw(); });
            const note = h("input", { type: "text", class: "rvnote", placeholder: "Note", value: rv.note || "", "aria-label": "Note for part " + (x.n + 1) });
            note.addEventListener("change", () => { rv.note = note.value; A.save(); });
            return h("tr", { class: (x.pg.practice ? "teachrow" : "") + (f.length ? " rvbad" : "") },
              h("td", null, h("b", null, x.n + 1), x.pg.practice ? h("span", { class: "meta block" }, "practice") : null),
              h("td", null, x.pg.t),
              h("td", null, said(item)),
              h("td", null, ab ? h("span", { class: "rvtile" }, A.pic(ab), h("b", null, ab), h("span", { class: "meta" }, A.sounds(ab))) : item.text ? h("span", { class: "rvtile" }, h("b", null, "written: " + item.text)) : h("span", { class: "meta" }, item.sounds || "")),
              h("td", null, h("div", { class: "rvrow" }, item.order.map(ch => tile(item, ch)))),
              h("td", null, f.length ? f.map(m => h("span", { class: "meta block rvfault" }, m)) : "ok"),
              h("td", null, sel, note)); }))))));
    }
    draw();
  };

  /* ---------- Help ---------- */
  A.views.help = function (root) {
    const list = arr => h("ol", null, arr.map(x => h("li", null, x)));
    root.replaceChildren(page("Help", { tab: "help" },
      h("section", { class: "panel" }, h("h2", null, "Running a sitting"), list(A.HELP.setup)),
      h("section", { class: "panel" }, h("h2", null, "For the research team: item review"), h("p", null, "Every question of every story with its pictures, sounds, right answer and automatic content check, to approve or send back."), h("button", { class: "btn", onclick: () => A.go("review") }, "Open item review")),
      h("section", { class: "panel" }, h("h2", null, "Showing the student how to answer"), list(A.HELP.modeling)),
      h("section", { class: "panel" }, h("h2", null, "Keeping attention"), list(A.HELP.distractions)),
      h("section", { class: "panel" }, h("h2", null, "Child lock and accidental touches"), h("p", null, A.HELP.lock)),
      h("section", { class: "panel" }, h("h2", null, "If the response method is not working"), h("p", null, A.HELP.methodFailing)),
      h("section", { class: "panel" }, h("h2", null, "What the results mean"),
        h("ul", null,
          h("li", null, h("b", null, "Correct response: "), "the student chose the right tile."),
          h("li", null, h("b", null, "Wrong response: "), "the student chose a wrong tile."),
          h("li", null, h("b", null, "No clear response: "), "the student did not answer (you pressed No response), or you could not tell what they meant (you pressed Unclear). Never counted as wrong.")))));
  };
})();
