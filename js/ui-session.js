/* THE ASSESSMENT SCREEN: the story book, the question that pops up on a page, the ways of answering, and the teacher controls. */
(function () {
  const A = window.AAC, h = A.h, S = A.Session;
  const ICON = {
    speaker: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 18h8l10-8v28l-10-8H8z" fill="currentColor"/><path d="M32 16q6 8 0 16M37 10q11 14 0 28" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>',
    ear: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 22a11 11 0 1 1 22 0c0 7-6 8-6 14a6 6 0 0 1-11 3" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M20 23a5 5 0 1 1 10 0c0 3-3 3-3 6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>',
    next: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 24h26M26 12l12 12-12 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  ICON.hand = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M26 6a5 5 0 0 1 10 0v22l10-2a5 5 0 0 1 6 5v13a14 14 0 0 1-14 14h-8a12 12 0 0 1-10-6L10 38a5 5 0 0 1 8-6l8 8z" fill="#ffd9b3" stroke="#1c2541" stroke-width="3" stroke-linejoin="round"/></svg>';
  A.ICON = ICON;
  /* a row of buttons where one is selected */
  function seg(options, value, onPick) {
    return h("div", { class: "seg", role: "group" }, options.map(o => h("button", { class: "segb" + (o[0] === value ? " on" : ""), "aria-pressed": o[0] === value ? "true" : "false", onclick: () => onPick(o[0]) }, o[1])));
  }
  A.uiSeg = seg;

  A.views.session = function (root) {
    const st = A.cur();
    if (!st || !st.current || !st.current.book) { if (st) { st.current = null; A.save(); } A.go(st ? "menu" : "home"); return; }
    const c = st.current, p = st.profile, book = S.book(c.book);
    const itemOf = step => S.item(step, st);
    let timers = [], offs = [];
    const ui = { drawer: false, modal: null, locked: false, asking: false, assist: false, paused: false, seen: -1, before: null, reveal: false, missed: false, spoken: "", t0: 0, n: 3, ended: null };
    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(() => clearTimeout(t)); };
    function clear() { timers.forEach(f => f()); timers = []; offs.forEach(f => f()); offs = []; }
    A.onLeave = clear;
    function draw() { clear(); ui.locked = false; A.applyProfile(st); root.replaceChildren(build()); }
    function advance() { ui.asking = false; ui.reveal = false; ui.missed = false; ui.assist = false; S.next(st); draw(); }
    const after = () => advance();        // after an answer the story simply goes on
    function onKey(fn) { const f = e => fn(e); document.addEventListener("keydown", f); offs.push(() => document.removeEventListener("keydown", f)); }
    const isSwitchKey = e => e.key === " " || e.key === "Enter";
    const typing = e => /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName) && !e.target.classList.contains("choice");
    const modeNow = () => c.mode || (c.format === "paper" ? "Printed cards" : A.METHODS[p.method].mode);
    const speakOnce = (key, text) => { if (p.voice && ui.spoken !== key) { ui.spoken = key; later(() => A.audio.speak(text), 350); } };
    const storyOn = () => S.storyOn(st);
    const face = (item, ch) => item.choiceType === "pic" ? A.pic(ch) : h("span", { class: "letter" }, ch);
    const plain = t => t.replace(/[“”"]/g, "");

    /* A teacher button. With the child lock on it must be held, so a stray touch does nothing. Keyboard presses always work. */
    function press(b, fn) {
      if (!p.lock) { b.addEventListener("click", fn); return b; }
      b.classList.add("hold"); b.style.setProperty("--hold", A.SETTINGS.holdMs + "ms");
      let t = null;
      const stop = () => { clearTimeout(t); t = null; b.classList.remove("holding"); };
      b.addEventListener("pointerdown", e => { if (e.button) return; b.classList.add("holding"); t = setTimeout(() => { stop(); fn(); }, A.SETTINGS.holdMs); });
      ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, stop));
      b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
      offs.push(stop);
      return b;
    }
    const tbtn = (glyph, label, fn, cls) => press(h("button", { class: "tbtn " + (cls || "") }, glyph ? h("span", { class: "gl" }, glyph) : null, label), fn);

    function build() {
      const step = ui.ended ? { kind: "end" } : S.step(st);
      if (step.kind === "page" && itemOf(step) && !storyOn()) ui.asking = true;      // no story: the question is on screen straight away
      const wrap = h("div", { class: "session" + (c.format === "paper" ? " paper" : "") });
      wrap.append(topbar(), h("div", { class: "stage" },
        step.kind === "cover" ? cover() : step.kind === "end" ? endCard() : step.kind === "check" ? pageView(c.steps[c.i - 1], true) : pageView(step)));
      if (step.kind === "check") wrap.append(h("div", { class: "scrim center" }, checkCard()));
      if (step.kind !== "end" && step.kind !== "check") wrap.append(tbar(step));
      if (ui.drawer) wrap.append(drawer(step));
      if (ui.modal) wrap.append(modal(step));
      return wrap;
    }

    /* ----- the sticker row along the top: one place for every question, filled when it is answered ----- */
    const stickerName = n => A.SETTINGS.stickers[n % A.SETTINGS.stickers.length];
    function topbar() {
      const bar = h("div", { class: "topbar" });
      const pr = ui.ended ? { done: 0, total: 0 } : S.progress(st);
      if (p.progress && !p.simple && pr.total) {
        bar.append(h("div", { class: "stickrow", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": pr.total, "aria-valuenow": pr.done, "aria-label": "Questions answered" },
          Array.from({ length: pr.total }, (_, i) => h("span", { class: "slot" + (i < pr.done ? " got" : i === pr.done ? " now" : "") }, i < pr.done ? A.pic(stickerName(i)) : null))));
      }
      return bar;
    }

    /* ----- the cover ----- */
    const stageSvg = (pg, before) => { const d = h("div", { class: "scene", html: A.scene({ bg: book.bg, pics: pg.pics }, book.stage, before, p.progress && !p.simple ? c.stickers : null), role: "img", "aria-label": "Story picture" }); const svg = d.querySelector("svg"); svg.setAttribute("preserveAspectRatio", "xMidYMax meet"); svg.setAttribute("viewBox", "0 14 200 106"); return d; };
    function cover() {
      speakOnce("cover", book.title);
      return h("div", { class: "book cover" }, stageSvg({ pics: book.hero }),
        h("div", { class: "booktext" }, h("p", { class: "covertitle" }, book.title.split("").map((ch, k) => ch === " " ? " " : h("span", { class: "cl", style: { animationDelay: (k * 0.07) + "s" } }, ch)))));
    }
    /* How long a sentence stays up before the story moves on. */
    const readTime = pg => A.SETTINGS.readMs + A.SETTINGS.readMsPerWord * pg.t.split(/\s+/).length;
    function pageView(step, still) {
      const pg = book.pages[step.page], item = still ? null : ui.reveal ? ui.revealItem : itemOf(step);
      if (ui.asking && !item) ui.asking = false;
      const asking = ui.asking && !still;
      const el = h("div", { class: "book" + (asking ? " asking" : "") + (storyOn() ? "" : " nostory") });
      if (storyOn()) {
        /* a picture that was not in the scene a moment ago pops in; nothing else moves, so the story is one continuous scene */
        if (ui.seen !== c.i && !still) { const prev = c.steps.slice(0, c.i).reverse().find(x => x.kind === "page"); ui.before = prev ? book.pages[prev.page].pics.split(" ") : []; ui.seen = c.i; ui.fresh = true; }
        const scene = stageSvg(pg, ui.fresh && p.animations ? ui.before : null);
        ui.fresh = false;
        if (!asking) {
          scene.addEventListener("click", e => {                 // touching a picture makes it jump
            const g = e.target.closest ? e.target.closest(".tp") : null; if (!g || !p.animations) return;
            const n = g.getAttribute("data-pic"), move = { sun: "spin", ball: "spin", pig: "wiggle", cat: "wiggle", fish: "spin" }[n] || "boing";
            g.classList.remove("boing", "spin", "wiggle", "enter"); void g.getBoundingClientRect(); g.classList.add(move);
            const snd = A.SETTINGS.touchSounds[n]; if (p.sounds) { if (snd) A.audio.tune(snd[0], snd[1], 0.11); else A.audio.blip(); }
            burst(e.clientX, e.clientY, 6);
          });
        }
        el.append(scene);
      }
      if (!asking) {
        if (!still) speakOnce("p" + c.i, plain(pg.t));
        el.append(h("div", { class: "booktext" }, h("p", { class: "storytext" + (ui.textSeen === c.i ? "" : " fadein") }, ui.textSeen === c.i ? pg.t : pg.t.split(" ").map((w, k) => [h("span", { class: "w", style: { animationDelay: (0.5 + k * 0.42) + "s" } }, w), " "]))));
        ui.textSeen = c.i;
        /* the story goes on by itself: after the sentence, the question pops up, or the next sentence comes */
        if (!still && !ui.paused && !ui.modal && !ui.drawer)
          later(() => { if (item) { ui.asking = true; ui.t0 = 0; draw(); } else advance(); }, ui.resume ? 900 : readTime(pg));
        ui.resume = false;
        return el;
      }
      /* the question */
      const n = step.phase === "test" ? c.choices : 3, choices = A.choicesFor(item, n);
      ui.n = choices.length;
      if (!ui.t0) ui.t0 = performance.now();
      const T = A.TASKS[item.task];
      const say = () => { A.audio.speak(A.fill(T.speak, item)); };
      if (T.speak) speakOnce("q" + c.i + item.task, A.fill(T.speak, item));
      const row = h("div", { class: "choices n" + choices.length });
      const pos = choices.length === 3 ? ["Left", "Middle", "Right"] : choices.length === 2 ? ["Left", "Right"] : choices.map((_, i) => "Choice " + (i + 1));
      choices.forEach((ch, idx) => {
        const b = h("button", { class: "choice", "data-v": ch, "aria-label": (item.choiceType === "pic" ? "picture: " : "letter ") + ch }, face(item, ch),
          c.format === "paper" ? h("span", { class: "pos" }, pos[idx]) : null);
        if ((step.phase === "practice" || ui.reveal) && ch === item.target) {
          b.classList.add("shown");
          if (step.phase === "practice") b.append(h("span", { class: "hand" + (ui.missed ? " again" : ""), html: ICON.hand }));
        }
        row.append(b);
      });
      const prompt = T.prompt === "text" ? h("div", { class: "readword" }, item.text)
        : T.speak && p.voice ? h("button", { class: "speakbtn", "aria-label": "Hear the question again", html: ICON.speaker, onclick: say })
        : h("div", { class: "listen", html: ICON.ear, role: "img", "aria-label": "Listen to your teacher" });
      const panel = h("div", { class: "askpanel" }, h("div", { class: "prompt" }, prompt), row);
      if (step.phase === "practice") panel.append(h("span", { class: "turn" }, h("b", null, "Practice page"), h("span", null, "not scored")));
      const sw = wire(step, item, row);
      if (sw) panel.addEventListener("pointerdown", e => { if (!e.target.closest(".speakbtn")) sw(); });
      el.append(panel);
      return el;
    }

    /* ----- answering: touch, teacher-recorded, dwell, switch scanning ----- */
    function praise(text) { if (p.voice) later(() => A.audio.speak(text), 450); }
    const COLORS = ["#ffc233", "#ff7a59", "#5b4bdb", "#2f9e6e", "#2b8fc4", "#c2579b"];
    /* a burst of little stars from a point on the screen */
    function burst(x, y, n) {
      if (!p.animations || p.simple) return;
      for (let k = 0; k < n; k++) {
        const a = Math.PI * 2 * k / n + Math.random() * 0.5, d = 60 + Math.random() * 70;
        const el = h("span", { class: "spark", "aria-hidden": "true", style: { left: x + "px", top: y + "px", color: COLORS[k % COLORS.length] } }, "\u2605");
        el.style.setProperty("--dx", Math.cos(a) * d + "px"); el.style.setProperty("--dy", Math.sin(a) * d + "px");
        document.body.append(el); setTimeout(() => el.remove(), 900);
      }
    }
    /* The celebration after every answer. It is the same whether the answer was right or wrong:
       a cheer, stars, the friends in the picture jump, a banner, and a sticker flies up to the row. */
    function celebrate(cell, words, withSticker) {
      if (p.sounds) A.audio.tune(A.SETTINGS.cheer, "triangle", 0.11);
      praise(words);
      if (p.simple) return;
      const r = cell.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 14);
      if (p.animations) root.querySelectorAll(".scene .tp").forEach((g, k) => { g.classList.remove("boing", "enter", "spin", "wiggle"); void g.getBoundingClientRect(); g.style.animationDelay = (k * 0.07) + "s"; g.classList.add("boing"); });
      /* the reward happens inside the story: Pip does a happy jump, and an apple flies into his basket */
      const hero = root.querySelector('.scene [data-pic="' + book.hero + '"]');
      if (hero && p.animations) { hero.classList.remove("boing"); void hero.getBoundingClientRect(); hero.style.animationDelay = "0s"; hero.classList.add("happy"); }
      const slot = root.querySelector('.scene [data-pic="basket"]') || root.querySelector(".slot.now");
      if (!withSticker || !p.progress || !slot) return;
      const fly = h("span", { class: "flysticker", "aria-hidden": "true" }, A.pic(stickerName(Math.max(0, c.stickers - 1))));
      fly.style.left = (r.left + r.width / 2 - 45) + "px"; fly.style.top = (r.top + r.height / 2 - 45) + "px";
      document.body.append(fly);
      const s2 = slot.getBoundingClientRect();
      setTimeout(() => { fly.style.transform = "translate(" + (s2.left + s2.width / 2 - (r.left + r.width / 2)) + "px, " + (s2.top + s2.height / 2 - (r.top + r.height / 2)) + "px) scale(.3) rotate(360deg)"; }, 500);
      setTimeout(() => {
        fly.remove(); burst(s2.left + s2.width / 2, s2.top + s2.height / 3, 8);
        const scene = root.querySelector(".scene"), old = scene && scene.querySelector("svg");
        if (old) { const fresh = stageSvg(book.pages[S.step(st).page] || {}, null).querySelector("svg"); old.replaceWith(fresh); }      // the basket now shows one more apple
        const now = root.querySelector(".slot.now"); if (now) { now.classList.add("got", "justgot"); now.replaceChildren(A.pic(stickerName(0))); }
      }, 1250);
    }
    function wire(step, item, row) {
      const method = c.format === "paper" ? "partner" : p.method;
      const cells = Array.from(row.children);
      function choose(cell) {
        const v = cell.getAttribute("data-v");
        if (ui.locked || ui.modal || ui.drawer) return;
        if (step.phase === "practice") {                       // teaching page: only the shown answer moves the story on
          if (!ui.missed && !c.warmup.some(w => w.id === item.id && w.step === c.i)) { S.answer(st, v, {}); c.warmup[c.warmup.length - 1].step = c.i; A.save(); }
          if (v !== item.target) { ui.missed = true; cell.classList.add("nudge"); const hd = row.querySelector(".hand"); if (hd) { hd.classList.remove("again"); void hd.offsetWidth; hd.classList.add("again"); } return; }
          ui.locked = true;
          cell.classList.add(p.animations ? "picked" : "pickedstill");
          celebrate(cell, "You found it!", false); later(advance, A.SETTINGS.nextDelayMs);
          return;
        }
        ui.locked = true;
        cell.classList.add(p.animations ? "picked" : "pickedstill");
        S.answer(st, v, { rt: Math.round(performance.now() - ui.t0), n: cells.length, mode: modeNow(), assist: ui.assist });
        ui.t0 = 0;
        celebrate(cell, A.SETTINGS.praise[c.scored % A.SETTINGS.praise.length], true);
        later(after, A.SETTINGS.nextDelayMs);
      }
      if (ui.reveal) return null;
      if (method === "scan") {
        let idx = -1;
        const tick = () => { cells.forEach(x => x.classList.remove("scan")); idx = (idx + 1) % cells.length; cells[idx].classList.add("scan"); };
        later(function loop() { if (!ui.locked && !ui.modal && !ui.drawer) tick(); later(loop, p.scanMs); }, 700);
        const hit = () => { if (idx >= 0) choose(cells[idx]); };
        onKey(e => { if (isSwitchKey(e) && !typing(e)) { e.preventDefault(); hit(); } });
        return hit;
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

    /* The teacher records that there was no answer, or that the answer was not clear. */
    function special(kind) {
      const step = S.step(st);
      if (ui.locked || step.phase !== "test" || !ui.asking) return;
      ui.drawer = false;
      S.answer(st, kind, { rt: null, n: ui.n, mode: modeNow() });
      ui.t0 = 0;
      if (kind === "noresponse" && A.SETTINGS.showAfterNoResponse) { ui.revealItem = S.step(st) && A.itemById(c.lastItem); ui.reveal = true; draw(); ui.locked = true; later(after, 2400); return; }
      ui.locked = true; later(after, 250);
    }

    /* ----- after the teaching pages the teacher decides what happens next ----- */
    function checkCard() {
      const got = c.warmup.filter(w => w.correct).length;
      return h("div", { class: "dialog checkdlg", role: "dialog", "aria-modal": "true" },
        h("span", { class: "eyebrow" }, "For the teacher"),
        h("h2", null, "Does " + st.name + " understand how to answer?"),
        h("p", { class: "introtext" }, "The practice part is done" + (c.warmup.length ? ": " + got + " of " + c.warmup.length + " right at the first touch" : "") + ". From here the answer is not shown, and every answer gets a sticker."),
        h("div", { class: "stack" },
          press(h("button", { class: "btn primary big" }, "Yes, start the questions"), advance),
          press(h("button", { class: "btn big" }, "Practise again"), () => { S.teachAgain(st); ui.asking = false; draw(); }),
          press(h("button", { class: "btn big" }, "Not yet. Stop for today"), () => { S.close(st, "stopped", "task"); clear(); A.go("menu"); })),
        p.lock ? h("p", { class: "hint" }, "Child lock is on: hold a button to press it.") : null);
    }

    /* ----- teacher bar ----- */
    function lines(step) {                   // [[tag, words, tip], ...] for the dark bar
      if (step.kind === "cover") return [["The story", book.title, "Press Start the story. It then plays by itself; you can pause at any moment."]];
      const pg = book.pages[step.page], item = ui.reveal ? ui.revealItem : itemOf(step);
      if (ui.reveal && item) return [["You say", "Here it is: " + item.target + ".", "Saved as no response. The story goes on."]];
      if (ui.asking && item) {
        const m = /^"([^"]+)"\s*(.*)$/.exec(A.fill(A.TASKS[item.task].script, item));
        return [["You say", m[1] + (step.phase === "practice" ? " Here it is." : ""), step.phase === "practice" ? "The hand shows the answer. Let " + st.name + " touch it. " + m[2] : m[2] + " Give plenty of wait time: the story waits."]];
      }
      return [["The story says", plain(pg.t), ui.paused ? "Paused. Talk about the picture, let " + st.name + " touch things, then press Continue." : item ? "A question comes next." : ""]];
    }
    function modeSelect() {
      const sel = h("select", { id: "answered-by", class: "sel", "aria-label": "How the student answered" }, A.MODES.map(m => h("option", { value: m }, m)));
      sel.value = modeNow();
      sel.addEventListener("change", () => { c.mode = sel.value; A.save(); });
      return h("label", { class: "selwrap", for: "answered-by" }, "Answered by ", sel);
    }
    function tbar(step) {
      const item = itemOf(step), asking = ui.asking && item && !ui.reveal, scored = step.phase === "test" && asking;
      const main = step.kind === "cover" ? tbtn("\u25b6", "Start the story", advance, "main")
        : ui.reveal || asking ? null
        : ui.paused ? tbtn("\u25b6", "Continue", () => { ui.paused = false; ui.resume = true; draw(); }, "main")
        : tbtn("\u275a\u275a", "Pause", () => { ui.paused = true; draw(); }, "main");
      return h("div", { class: "tbar" },
        h("div", { class: "tscript" },
          asking ? h("span", { class: "skilltag" }, A.TASKS[item.task].name + (step.phase === "practice" ? " \u00b7 practice" : "")) : null,
          lines(step).map(x => h("div", { class: "tline" }, h("span", { class: "say" }, h("span", { class: "saytag" }, x[0]), "\u201c" + x[1] + "\u201d"), x[2] ? h("span", { class: "tip" }, x[2]) : null)),
          p.voice ? h("span", { id: "voice-fail", class: "voicefail", hidden: !A.audio.fail }, "The voice is not playing. Say this aloud yourself.") : null),
        h("div", { class: "tbtns" },
          (p.method === "partner" || c.format === "paper") && asking ? modeSelect() : null,
          main,
          scored ? press(h("button", { class: "tbtn" + (ui.assist ? " on" : ""), "aria-pressed": ui.assist ? "true" : "false" }, h("span", { class: "gl" }, "\u270b"), "With help"), () => { ui.assist = !ui.assist; draw(); }) : null,
          scored ? tbtn("?", "Unclear", () => special("unclear")) : null,
          scored ? tbtn("\u2013", "No response", () => special("noresponse")) : null,
          asking ? tbtn("\u21b7", "Skip", () => { if (step.phase === "test") S.skipTest(st); advance(); }) : null,
          c.lastItem && !ui.asking ? tbtn("\u21ba", "Fix", () => { ui.modal = "fix"; draw(); }) : null,
          tbtn("\u25a0", "Stop", () => { ui.modal = "pause"; draw(); }),
          tbtn("\u2261", "More", () => { ui.drawer = true; draw(); }, "more")),
        p.lock ? h("span", { class: "lockhint" }, "Child lock: hold a button to press it") : null);
    }

    /* ----- teacher drawer ----- */
    function sw(label, key, obj) {
      obj = obj || p;
      return h("button", { class: "sw" + (obj[key] ? " on" : ""), role: "switch", "aria-checked": obj[key] ? "true" : "false", onclick: () => { obj[key] = !obj[key]; A.save(); draw(); } }, h("span", { class: "knob" }), label);
    }
    function drawer(step) {
      const set = (fn) => () => { fn(); A.save(); draw(); };
      return h("div", { class: "scrim", onclick: e => { if (e.target.classList.contains("scrim")) { ui.drawer = false; draw(); } } },
        h("aside", { class: "drawer", "aria-label": "Teacher controls" },
          h("div", { class: "dhead" }, h("h3", null, "Teacher controls"), h("button", { class: "btn", onclick: () => { ui.drawer = false; draw(); } }, "Close")),
          h("section", null, h("h4", null, "Skills asked in this story"),
            h("div", { class: "skillgrid" }, A.SKILLS.map(k => { const on = c.skills.indexOf(k) >= 0; return h("button", { class: "chip" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false",
              onclick: () => { const next = on ? c.skills.filter(x => x !== k) : A.SKILLS.filter(x => x === k || c.skills.indexOf(x) >= 0); if (next.length) { S.setSkills(st, next); draw(); } } }, A.TASKS[k].name); })),
            h("p", { class: "hint" }, "One skill, or several: with several, they take turns from sentence to sentence. A change applies to the sentences still to come.")),
          h("section", null, h("h4", null, "How the student answers"),
            seg(Object.keys(A.METHODS).map(k => [k, A.METHODS[k].label]), p.method, v => { p.method = v; c.mode = null; A.save(); draw(); }),
            h("p", { class: "hint" }, A.METHODS[p.method].help),
            h("button", { class: "btn", onclick: () => { ui.modal = "method"; ui.drawer = false; draw(); } }, "This method is not working")),
          h("section", null, h("h4", null, "Choices per question"),
            h("div", { class: "drow" },
              h("button", { class: "btn", disabled: c.choices <= 2, "aria-label": "Fewer choices", onclick: set(() => c.choices--) }, "−"),
              h("b", { class: "num" }, c.choices),
              h("button", { class: "btn", disabled: c.choices >= 4, "aria-label": "More choices", onclick: set(() => c.choices++) }, "+")),
            h("p", { class: "hint" }, "The number shown is saved with each result, because it changes how results compare.")),
          h("section", null, h("h4", null, "Screen or printed book"),
            seg([["screen", "On screen"], ["paper", "Printed book"]], c.format, v => { c.format = v; c.mode = null; A.save(); draw(); }),
            h("p", { class: "hint" }, "With the printed book, the student answers on the paper strips and you tap what they chose.")),
          h("section", null, h("h4", null, "Put an answer right"),
            h("div", { class: "drow" }, h("button", { class: "btn", disabled: !c.lastItem, onclick: () => { ui.modal = "fix"; ui.drawer = false; draw(); } }, "Fix the last answer")),
            h("p", { class: "hint" }, "For a tile touched by accident. The first answer is kept in the record.")),
          h("section", null, h("h4", null, "Display and sound"),
            h("div", { class: "swgrid" }, sw("Child lock", "lock"), sw("Story", "story"), sw("High contrast", "contrast"), sw("Plain display", "simple"), sw("Sticker row", "progress"),
              sw("Selection sound", "sounds"), sw("Animations", "animations"), sw("Computer voice", "voice"))),
          h("section", null, h("h4", null, "Stop"),
            h("div", { class: "drow" }, h("button", { class: "btn", onclick: () => { ui.modal = "pause"; ui.drawer = false; draw(); } }, "Stop for today")))));
    }

    /* ----- small dialogs ----- */
    function modal(step) {
      const close = () => { ui.modal = null; draw(); };
      let body;
      if (ui.modal === "note") {
        const ta = h("textarea", { id: "note-text", rows: 3, placeholder: "What might have affected this sitting or this letter?" });
        const item = (!ui.ended && step.phase === "test") ? itemOf(step) : null;
        body = [h("h3", null, "Add a note"),
          h("p", { class: "hint" }, item && ui.asking ? "Saved with this question (" + item.target + ") and shown with the results." : "Saved with today's results."),
          h("div", { class: "chips" }, A.NOTE_CHIPS.map(t => h("button", { class: "chip", onclick: () => { ta.value = (ta.value ? ta.value.replace(/\s*$/, "") + ". " : "") + t; ta.focus(); } }, t))),
          h("label", { for: "note-text", class: "vh" }, "Note"), ta,
          h("div", { class: "drow end" }, h("button", { class: "btn", onclick: close }, "Cancel"),
            h("button", { class: "btn primary", onclick: () => { if (ta.value.trim()) S.note(st, ta.value.trim(), item && ui.asking ? item.id : null); close(); } }, "Save note"))];
      } else if (ui.modal === "pause") {
        const leave = why => () => { S.close(st, "stopped", why); clear(); A.go("menu"); };
        const why = [["tired", "Student is tired"], ["upset", "Student is upset or unwell"], ["attention", "Not paying attention"],
                     ["method", "Response method not working"], ["time", "Class activity or time ran out"], ["other", "Other reason"]];
        body = [h("h3", null, "Stop here?"),
          h("p", null, "Every answer so far is saved."),
          h("button", { class: "btn primary big", onclick: close }, "No, carry on with the story"),
          h("button", { class: "btn", onclick: () => { ui.modal = "note"; draw(); } }, "Add a note"),
          h("p", { class: "stoplabel" }, "Stop for today. Why?"),
          h("div", { class: "whygrid" }, why.map(w => h("button", { class: "btn", onclick: leave(w[0]) }, w[1]))),
          h("p", { class: "hint" }, "The reason is shown with the results. Questions not yet asked are never counted as wrong.")];
      } else if (ui.modal === "fix") {
        const item = A.itemById(c.lastItem), rec = A.round(st).results[c.lastItem];
        const opts = A.choicesFor(item, rec.n || 3);
        const pick = v => () => { S.fix(st, item.id, v); close(); };
        body = [h("h3", null, "Fix the last answer"),
          h("p", null, A.TASKS[item.task].name + ". The answer was ", h("b", null, item.target), ". Recorded: ", h("b", null, rec.chosen || A.STATUS[rec.status].label), ". Choose what the student meant. The first answer is kept in the record."),
          h("div", { class: "fixrow" }, opts.map(o => h("button", { class: "choice small", onclick: pick(o) }, face(item, o)))),
          h("div", { class: "drow" }, h("button", { class: "btn", onclick: pick("unclear") }, "Unclear"), h("button", { class: "btn", onclick: pick("noresponse") }, "No response")),
          h("div", { class: "drow end" }, h("button", { class: "btn", onclick: close }, "Cancel"))];
      } else {
        const sw2 = (label, fn, note) => h("button", { class: "btn big", onclick: () => { fn(); S.note(st, note); A.save(); close(); } }, label);
        body = [h("h3", null, "This method is not working"),
          h("p", null, A.HELP.methodFailing),
          h("div", { class: "stack" },
            sw2("Switch to Teacher records", () => { p.method = "partner"; c.mode = null; }, "Response method was not working. Switched to teacher-recorded answers."),
            sw2("Switch to the printed book", () => { c.format = "paper"; c.mode = null; }, "Response method was not working. Switched to the printed book."),
            h("button", { class: "btn big", onclick: close }, "Keep the current method"))];
      }
      return h("div", { class: "scrim center" }, h("div", { class: "dialog", role: "dialog", "aria-modal": "true" }, body));
    }

    /* ----- end of the book ----- */
    function endCard() {
      if (!ui.ended) {
        ui.ended = { scored: c.scored, stickers: c.stickers, warm: c.warmup.filter(w => w.correct).length, warmTotal: c.warmup.length };
        S.close(st, "completed");
        if (p.reward !== "none" && !p.simple) {
          if (p.sounds) A.audio.tune(A.SETTINGS.fanfare, "triangle", 0.15);
          if (p.voice) later(() => A.audio.speak("Apples for all! You did it, " + st.name + "!"), 1300);
        }
      }
      const e = ui.ended, party = p.reward !== "none" && !p.simple;
      const confetti = party ? h("div", { class: "confetti", "aria-hidden": "true" }, Array.from({ length: 36 }, (_, i) => h("i", { style: { left: (i * 37 % 100) + "%", background: COLORS[i % COLORS.length], animationDelay: (i % 9) * 0.14 + "s" } }))) : null;
      const balloons = party ? h("div", { class: "balloons", "aria-hidden": "true" }, [8, 22, 78, 92].map((x, i) => h("i", { style: { left: x + "%", background: COLORS[(i + 1) % COLORS.length], animationDelay: i * 0.5 + "s" } }))) : null;
      /* the end of the story: the friends share the apples from Pip's basket */
      const friends = party ? h("div", { class: "friends", "aria-hidden": "true" }, ["cat", "dog", "pig"].map((n, i) => h("span", { class: "friend", style: { animationDelay: i * 0.15 + "s" } }, A.pic(n), e.stickers ? h("span", { class: "munch", style: { animationDelay: (1 + i * 0.3) + "s" } }, A.pic("apple")) : null))) : null;
      return h("div", { class: "endcard" + (party ? " party" : "") }, confetti, balloons,
        h("h2", { class: "alldone" }, party ? "Apples for all!" : "The end"),
        friends,
        e.stickers && !p.simple ? h("div", { class: "stickbook", "aria-label": e.stickers + " stickers" }, Array.from({ length: e.stickers }, (_, i) => h("span", { class: "bigsticker", style: { animationDelay: (0.6 + i * 0.18) + "s" } }, A.pic(stickerName(i))))) : null,
        h("div", { class: "endteacher" },
          h("span", { class: "eyebrow" }, "For the teacher"),
          h("p", null, e.scored + " answers recorded today from \u201c" + book.title + "\u201d." + (e.warmTotal ? " Practice: " + e.warm + " of " + e.warmTotal + " right at the first touch." : "")),
          h("div", { class: "drow" },
            h("button", { class: "btn", onclick: () => { ui.modal = "note"; draw(); } }, "Add a note"),
            h("button", { class: "btn primary", onclick: () => { clear(); A.go("results"); } }, "See results"),
            h("button", { class: "btn", onclick: () => { clear(); A.go("menu"); } }, "Back to the start"))));
    }

    S.skipInitial(st);
    draw();
  };
})();
