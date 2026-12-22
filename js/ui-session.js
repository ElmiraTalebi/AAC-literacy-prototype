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
    if (p.guided == null) p.guided = true;
    if (!p.panel) p.panel = "open";
    /* TEACHER-GUIDED or AUTOMATIC. Guided (the default): nothing moves on by itself. The teacher reads and talks about the
       sentence, presses Ask the question when the student is ready, and Next to go on; Back shows the sentence before.
       Automatic: the story plays by itself and a question pops up after each sentence. */
    const guided = () => !!p.guided;
    const itemOf = step => S.item(step, st);
    let timers = [], offs = [];
    const ui = { flow: 0, said: {}, drawer: false, modal: null, locked: false, asking: false, assist: false, paused: false, seen: -1, before: null, reveal: false, missed: false, spoken: "", t0: 0, n: 3, ended: null };
    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(() => clearTimeout(t)); };
    function clear() { ui.flow++; timers.forEach(f => f()); timers = []; offs.forEach(f => f()); offs = []; }
    A.onLeave = clear;
    function draw() { clear(); ui.locked = false; A.applyProfile(st); root.replaceChildren(build()); }
    /* When a question is about something in the picture (the sun, the cat, Pip himself), that very thing comes down
       next to the choices, and goes back to its place after the answer. There is never a second copy of it. */
    function borrow() {
      const it = S.item(S.step(st), st), T = it && A.TASKS[it.task];
      ui.hideKey = null; ui.fromRect = null; ui.flown = false; ui.borrowed = null;
      if (!it || !storyOn() || !(it.task === "naming" || it.task === "sound" || T.prompt === "target")) return;
      const name = it.tpic || it.key, el = root.querySelector('.scene [data-pic="' + name + '"]'); if (!el) return;
      ui.fromRect = el.getBoundingClientRect(); ui.hideKey = name; ui.borrowed = name;
    }
    function giveBack() {                     // returns a promise that settles when the thing is back in the picture
      const key = ui.hideKey, from = ui.fromRect, pic = root.querySelector(".keycard .pic");
      ui.hideKey = null;
      const show = () => { const el = root.querySelector('.scene [data-pic="' + key + '"]'); if (el) el.classList.remove("away"); };
      if (!key) return Promise.resolve();
      if (!pic || !from || !p.animations || !pic.animate) { show(); if (pic) pic.style.visibility = "hidden"; return Promise.resolve(); }
      const r = pic.getBoundingClientRect(), k = Math.max(0.2, from.height / r.height);
      const a = pic.animate([{ transform: "none" }, { transform: "translate(" + (from.left + from.width / 2 - r.left - r.width / 2) + "px," + (from.top + from.height / 2 - r.top - r.height / 2) + "px) scale(" + k + ")" }], { duration: 520, easing: "cubic-bezier(.4,0,.3,1)", fill: "forwards" });
      return new Promise(res => { const done = () => { show(); pic.style.visibility = "hidden"; res(); }; a.onfinish = done; setTimeout(done, 700); });
    }
    const calm = () => { ui.hideKey = null; ui.borrowed = null; ui.asking = false; ui.reveal = false; ui.missed = false; ui.assist = false; };
    const fresh = () => { delete ui.said["p" + c.i]; ui.actedAt = null; ui.textSeen = null; ui.shownAt = null; };      // a sentence shown again is read and acted out again
    function joinSound(thing) { if (!p.sounds || !thing) return; const kind = (J.kinds || {})[thing] || "carry", own = A.audio.OWNED.indexOf(thing) >= 0;
      if (kind === "ride") { A.audio.fx("boing"); if (own) A.audio.thing(thing, 0.42); }       // an animal springs into the wagon, then makes its own sound
      else if (kind === "wear") { A.audio.fx("slideup"); A.audio.fx("pop", 0.36); }
      else if (kind === "pass") A.audio.fx(thing === "fish" ? "splash" : thing === "van" ? "honk" : "whoosh");
      else A.audio.fx("plop"); }
    function advance() {
      const step = S.step(st);
      if (step && hasQ(step) && ui.answeredAt !== c.i && !ui.locked && p.story !== false) {      // no question was answered here: the hero still goes on to the thing
        const key = book.pages[step.page].key, flow = ui.flow;
        calm(); ui.locked = true; ui.answeredAt = c.i;
        const old = root.querySelector(".scene"); if (old) old.replaceWith(stageSvg(true));
        const bar = root.querySelector(".topbar"); if (bar) bar.replaceWith(topbar());
        setTimeout(() => joinSound(key), 600);
        Promise.all([p.voice ? A.audio.speak(told(key)) : null, wait(1600)]).then(() => { if (flow !== ui.flow) return; ui.locked = false; S.next(st); fresh(); draw(); });
        return;
      }
      calm(); S.next(st); fresh(); draw();
    }
    /* Back is one step at a time, the mirror of Next: from a question to its sentence, from an answered sentence to the sentence as it was read, then to the sentence before */
    function back() { if (ui.locked) return;
      const here = S.step(st);
      if (ui.asking && storyOn() && here && here.kind === "page") { calm(); fresh(); draw(); return; }
      if (storyOn() && here && hasQ(here) && ui.answeredAt === c.i) { calm(); ui.answeredAt = null; S.reopen(st, here); fresh(); draw(); return; }
      if (S.prevIndex(st) < 0) return; calm(); S.prev(st); S.reopen(st, S.step(st)); fresh(); draw(); }
    /* Next is always there: during a question it closes the question unanswered (it stays open for later) and the story goes on */
    function passOn() { if (ui.locked || ui.reveal) return; if (ui.asking) { calm(); if (!storyOn()) { S.next(st); fresh(); draw(); return; } draw(); } advance(); }
    function ask() { const step = S.step(st); if (ui.asking || ui.locked || step.kind !== "page" || !itemOf(step)) return; ui.reveal = false; ui.assist = false; ui.t0 = 0; borrow(); ui.asking = true; draw(); }
    function readAgain() { if (ui.asking || ui.locked) return; fresh(); draw(); }
    /* is there a question waiting on this sentence? (a practice question that was just done counts as done) */
    const waiting = step => step.kind === "page" && !!itemOf(step) && !(step.phase === "practice" && ui.doneAt === c.i);
    function stepOn() { const step = S.step(st); if (ui.asking || ui.locked || ui.modal || ui.drawer || step.kind === "check" || step.kind === "end") return; if (waiting(step)) ask(); else advance(); }
    /* guided: after an answer the picture stays as it is until the teacher goes on */
    const settle = () => { calm(); draw(); };
    /* after an answer the story goes on; if this sentence has one more question ("Remember the cat?"), that comes first */
    const after = () => { if (guided()) return settle(); if (S.item(S.step(st), st) && S.step(st).phase === "test") { ui.reveal = false; ui.assist = false; ui.t0 = 0; borrow(); ui.asking = true; draw(); } else advance(); };
    const afterPractice = () => { if (guided()) { ui.doneAt = c.i; settle(); } else advance(); };
    function onKey(fn) { const f = e => fn(e); document.addEventListener("keydown", f); offs.push(() => document.removeEventListener("keydown", f)); }
    const isSwitchKey = e => e.key === " " || e.key === "Enter";
    const typing = e => /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName) && !e.target.classList.contains("choice");
    const modeNow = () => c.mode || (c.format === "paper" ? "Printed cards" : A.METHODS[p.method].mode);
    const wait = ms => new Promise(r => setTimeout(r, ms));
    /* Says a line once, however often the screen is redrawn. ui.said[key] is a promise that settles when the line is finished. */
    const speakOnce = (key, text) => {
      if (!ui.said[key]) ui.said[key] = p.voice ? wait(350).then(() => A.audio.speak(text)) : Promise.resolve();
      return ui.said[key];
    };
    const storyOn = () => S.storyOn(st);
    const face = (item, ch) => item.choiceType === "pic" ? A.pic(ch) : h("span", { class: "letter" }, ch);
    const plain = t => t.replace(/[“”"]/g, "");

    /* A teacher button. With the child lock on it must be held, so a stray touch does nothing. Keyboard presses always work. */
    function press(b, fn, holdMs) {
      if (!p.lock && !holdMs) { b.addEventListener("click", fn); return b; }
      const ms = holdMs || A.SETTINGS.holdMs;
      b.classList.add("hold"); b.style.setProperty("--hold", ms + "ms");
      let t = null;
      const stop = () => { clearTimeout(t); t = null; b.classList.remove("holding"); };
      b.addEventListener("pointerdown", e => { if (e.button) return; b.classList.add("holding"); t = setTimeout(() => { stop(); fn(); }, ms); });
      ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, () => { stop(); b.blur(); }));     // a short touch does nothing and leaves no focus behind
      b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
      offs.push(stop);
      return b;
    }
    const tbtn = (glyph, label, fn, cls) => press(h("button", { class: "tbtn " + (cls || "") }, glyph ? h("span", { class: "gl" }, glyph) : null, label), fn);

    /* WITH SWITCH SCANNING, SPACE AND ENTER BELONG TO THE STUDENT. They pick the lit choice and do nothing else: they never
       press a teacher button, even one that still has the keyboard focus after a touch. Teacher dialogs are the exception:
       the teacher has opened those on purpose. */
    function guardSwitch() {
      const f = e => {
        if (!isSwitchKey(e)) return;
        const step = S.step(st);
        if (ui.modal || ui.drawer || ui.ended || !step || step.kind === "check" || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        e.preventDefault(); e.stopPropagation();
        if (document.activeElement && document.activeElement.blur && document.activeElement !== document.body) document.activeElement.blur();
        if (e.type === "keydown" && !e.repeat && ui.scanHit && ui.asking) ui.scanHit();
      };
      ["keydown", "keyup", "keypress"].forEach(t => { document.addEventListener(t, f, true); offs.push(() => document.removeEventListener(t, f, true)); });
    }
    function build() {
      const step = ui.ended ? { kind: "end" } : S.step(st);
      ui.scanHit = null;
      if (c.format !== "paper" && p.method === "scan") guardSwitch();
      if (step.kind === "page" && itemOf(step) && !storyOn()) ui.asking = true;      // no story: the question is on screen straight away
      const wrap = h("div", { class: "session" + (c.format === "paper" ? " paper" : "") + (p.panel === "closed" && step.kind !== "end" ? " student" : "") });
      wrap.append(topbar(), h("div", { class: "stage" },
        step.kind === "cover" ? cover() : step.kind === "end" ? endCard() : step.kind === "check" ? pageView(c.steps[c.i - 1], true) : pageView(step)));
      if (step.kind === "check") wrap.append(h("div", { class: "scrim center" }, checkCard()));
      if (step.kind !== "end" && step.kind !== "check") { const tb = p.panel === "closed" ? mini(step) : tbar(step);
        if (p.panel !== "closed") tb.prepend(h("span", { class: "whochip" + (ui.asking && !ui.reveal ? " child" : "") }, ui.asking && !ui.reveal ? st.name + "\u2019s turn: the choices above" : "Teacher\u2019s buttons"));
        wrap.append(tb); }
      teacherKeys();
      if (ui.drawer) wrap.append(drawer(step));
      if (ui.modal) wrap.append(modal(step));
      return wrap;
    }

    /* ----- the sticker row along the top: one place for every question, filled when it is answered ----- */
    const stickerName = n => giftName(n);
    function topbar() {                       // the way to the party: one place for every stone, filled with what Pip picked up there
      const bar = h("div", { class: "topbar" });
      if (p.progress && !p.simple && !ui.ended && levelNow() >= 4 && (S.step(st) || {}).phase !== "intro") {      // the row appears once the story has shown the path
        const pos = posNow(), n = J.gifts.length;
        bar.append(h("div", { class: "stickrow", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": n, "aria-valuenow": pos, "aria-label": "Steps to the party" },
          Array.from({ length: n }, (_, i) => h("span", { class: "slot" + (i < pos ? " got" : i === pos ? " now" : "") }, i < pos ? A.pic(giftName(i)) : null)),
          h("span", { class: "slot goal" + (pos >= n ? " got" : "") }, A.pic(J.friend))));
      }
      return bar;
    }

    /* ----- the cover ----- */
    /* How far Pip is: one stone for every story sentence already passed (plus one once this sentence's question is answered). */
    const J = book.journey;
    const hasQ = x => x.kind === "page" && x.phase === "test" && !x.last;
    const posNow = () => { const st2 = S.step(st); return c.steps.slice(0, c.i).filter(hasQ).length + (st2 && hasQ(st2) && ui.answeredAt === c.i ? 1 : 0); };
    const giftName = i => J.gifts[i] || "star";
    /* how much of the picture the story has shown so far: the beginning builds it up bit by bit */
    const levelNow = () => { const st2 = S.step(st); if (!st2 || st2.kind === "cover") return 0; const pg = st2.kind === "page" ? book.pages[st2.page] : null; return pg && pg.show != null ? pg.show : 4; };
    const stageSvg = (walk, newBalloon) => { const st2 = S.step(st), lv = levelNow(), grew = ui.level != null && lv > ui.level && p.animations; ui.level = lv;
      const pg2 = st2 && st2.kind === "page" ? book.pages[st2.page] : null;
      return h("div", { class: "scene", html: A.journey(book, posNow(), !!walk && p.animations, { level: lv, newLevel: grew ? lv : null, hide: ui.hideKey, label: p.labels !== false && c.skills.every(x => ["rhyme", "first", "final", "blend"].indexOf(x) >= 0), balloons: c.extras, newBalloon: !!newBalloon, think: pg2 && pg2.think, enter: pg2 && pg2.enter, thing: !!(st2 && hasQ(st2) && ui.answeredAt !== c.i), newThing: !!(st2 && hasQ(st2) && ui.thingAt !== c.i && p.animations && !ui.asking) }), role: "img", "aria-label": "Story picture" }); };
    /* what the voice says when Pip picks something up, so the child hears what he is doing */
    const told = thing => { const T = J.said || {}; return (T[thing] || T[(J.kinds || {})[thing] || "carry"] || T.carry || "").replace("{thing}", thing); };

    /* THE CHARACTERS ACT OUT THE SENTENCE. page.act (data/books.js) is a list of "who:what" steps, done one after the other
       while the sentence is read: the cat walks to the map and taps it, the hero hops on the rock, the bell wiggles.
       Returns a promise that settles when the acting is over; the question waits for it. Off when animations are off. */
    function actOut(scene, pg, flow) {
      if (!pg.act || !p.animations || !scene.animate) return Promise.resolve();
      const live = () => flow === ui.flow && scene.isConnected;
      const alias = { hero: J.hero, friend: J.friend, thing: pg.key };
      /* the same picture can also stand far away as scenery (rocks, trees, a tent): the one meant is the one nearest the road */
      const find = who => { let best = null, low = -1e9; scene.querySelectorAll('[data-pic="' + (alias[who] || who) + '"]').forEach(e => { const b = e.getBoundingClientRect().bottom; if (b > low) { low = b; best = e; } }); return best; };
      const at = new Map(), made = [];                              // at: how far each one has walked from its place
      const play = (el, frames, ms, easing) => new Promise(res => { const a = el.animate(frames, { duration: ms, easing: easing || "ease-in-out", fill: "forwards" }); made.push(a); a.onfinish = res; a.oncancel = res; setTimeout(res, ms + 250); });
      const unit = el => { const m = el.parentNode.getScreenCTM(); return m ? m.a : 1; };          // screen pixels for one of its own units
      const up = new Map();                                         // how high each one stands above the road (after jumping onto something)
      const TT = (x, y, more) => "translate(" + x + "px," + (-y) + "px) " + (more || "");
      const T = (el, x, more) => TT(x, up.get(el) || 0, more);
      const name = who => alias[who] || who;
      /* jump down from whatever he stands on, landing a little to the left of it */
      const down = el => { const x = at.get(el) || 0, y = up.get(el) || 0; if (!y) return Promise.resolve();
        up.set(el, 0); at.set(el, x - 55); if (p.sounds) A.audio.fx("boing");
        return play(el, [{ transform: TT(x, y, "scale(1.05,.93)") }, { transform: TT(x - 22, y + 30) }, { transform: TT(x - 55, 0, "scale(1.06,.9)") }, { transform: TT(x - 55, 0) }], 480); };
      const walk = async (el, to, ms) => { await down(el); const x = at.get(el) || 0, hops = Math.max(2, Math.round(Math.abs(to - x) / 60)), fr = [];
        for (let k = 0; k <= hops * 2; k++) fr.push({ transform: T(el, x + (to - x) * k / (hops * 2), "translateY(" + (k % 2 ? -22 : 0) + "px)") });
        at.set(el, to); return play(el, fr, ms, "linear"); };
      const drops = (r, n) => { for (let k = 0; k < n; k++) { const d = h("span", { class: "waterdrop", "aria-hidden": "true" }); d.style.left = (r.left + r.width * (0.35 + 0.3 * Math.random())) + "px"; d.style.top = (r.top - 80) + "px"; document.body.append(d);
        const an = d.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(" + (80 + r.height * 0.45) + "px)", opacity: 1, offset: 0.9 }, { transform: "translateY(" + (80 + r.height * 0.5) + "px) scale(1.6,.3)", opacity: 0 }], { duration: 420, delay: k * 150, fill: "both", easing: "ease-in" });
        an.onfinish = () => d.remove(); setTimeout(() => d.remove(), 600 + k * 150); } };
      const DO = {
        jump: el => { if (p.sounds) A.audio.fx("boing"); return DO.hop(el, null, null, true); },
        say: (el, arg) => Promise.all([DO.pulse(el), p.voice ? A.audio.speak(arg) : wait(600)]),
        /* the present opens: a heart pops out of it */
        open: el => { const r = el.getBoundingClientRect(), s = h("span", { class: "surprise" }, A.pic("heart"));
          s.style.left = (r.left + r.width / 2 - 28) + "px"; s.style.top = (r.top - 10) + "px"; document.body.append(s);
          burst(r.left + r.width / 2, r.top + r.height / 3, 10); if (p.sounds) { A.audio.fx("pop"); A.audio.fx("twinkle", 0.1); }
          const a = s.animate([{ transform: "translateY(30px) scale(.2)", opacity: 0 }, { transform: "translateY(-50px) scale(1.2)", opacity: 1, offset: 0.35 }, { transform: "translateY(-60px) scale(1)", opacity: 1, offset: 0.8 }, { transform: "translateY(-80px) scale(.8)", opacity: 0 }], { duration: 1700, easing: "ease-out" });
          a.onfinish = () => s.remove(); setTimeout(() => s.remove(), 2000); return Promise.all([DO.wiggle(el), wait(1500)]); },
        hop: (el, arg, who, quiet) => { const x = at.get(el) || 0; if (p.sounds && !quiet) A.audio.fx("hop"); return play(el, [{ transform: T(el, x) }, { transform: T(el, x, "translateY(-30px) scale(1.04,.97)") }, { transform: T(el, x) }], 430); },
        spin: el => { const x = at.get(el) || 0; if (p.sounds) A.audio.fx("slideup"); el.style.transformOrigin = "50% 50%"; return play(el, [{ transform: T(el, x, "rotate(0deg)") }, { transform: T(el, x, "translateY(-14px) rotate(180deg)") }, { transform: T(el, x, "rotate(360deg)") }], 700).then(() => { el.style.transformOrigin = ""; }); },
        wiggle: el => { const x = at.get(el) || 0; if (p.sounds) A.audio.fx("rattle"); return play(el, [0, -9, 9, -7, 7, 0].map(d => ({ transform: T(el, x, "rotate(" + d + "deg)") })), 650); },
        pulse: el => { const x = at.get(el) || 0; return play(el, [1, 1.25, 1, 1.2, 1].map(k => ({ transform: T(el, x, "scale(" + k + ")") })), 750); },
        sit: el => { const x = at.get(el) || 0; return play(el, [{ transform: T(el, x) }, { transform: T(el, x, "scale(1.06,.86)") }, { transform: T(el, x, "scale(1.06,.86)") }, { transform: T(el, x) }], 800); },
        sound: (el, arg, who) => { if (p.sounds && !A.audio.thing(name(who))) A.audio.blip(); return DO.pulse(el); },
        stars: el => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 9); if (p.sounds) A.audio.fx("twinkle"); return wait(350); },
        goto: (el, arg) => { const to = find(arg); if (!to) return Promise.resolve();
          const a = el.getBoundingClientRect(), b = to.getBoundingClientRect(), right = b.left >= a.left;
          const dx = right ? b.left - a.right + Math.min(a.width, b.width) * 0.18 : b.right - a.left - Math.min(a.width, b.width) * 0.18;
          return walk(el, (at.get(el) || 0) + dx / unit(el), 850); },
        back: el => walk(el, 0, 750),
        /* THE PARTY AT THE END OF A STORY. party:dive (they run to the water and dive in one by one, then pop up and wave),
           party:circle (everyone dances in a circle around the friend while the balloons float up), party:waltz (the hero and the friend
           dance together while the riders spin). They stay at the party: nothing here is put back. */
        party: async (el, arg) => {
          const kindOf = g => (J.kinds || {})[g] || "carry", riders = J.gifts.filter(g => kindOf(g) === "ride" && g !== J.friend).map(find).filter(Boolean);
          const hero = find("hero"), friend = find("friend"), svg = scene.getScreenCTM ? scene : scene.querySelector("svg"), M = (svg && svg.getScreenCTM()) || { a: 1, d: 1, e: 0, f: 0 }, su = M.a, S0 = { left: M.e, top: M.f };      // S0 = where the picture's own 0,0 is on the screen
          const keep = (e, frames, ms, more) => new Promise(res => { const a = e.animate(frames, Object.assign({ duration: ms, easing: "ease-in-out", fill: "forwards" }, more || {})); a.onfinish = res; setTimeout(res, ms + 200); });
          const song = [523, 659, 784, 659, 880, 784, 659, 784, 1047, 880, 784, 659, 587, 659, 784, 1047];
          if (p.sounds) { A.audio.fx("tada"); A.audio.tune(song, "triangle", 0.2); setTimeout(() => { if (live() && p.sounds) A.audio.tune(song, "triangle", 0.2); }, 3300); }
          if (!hero || !friend) return;
          /* THE CHILD'S OWN BUDDY COMES TO THE PARTY: it drops in between the hero and the friend, and then does everything the others do */
          let me = null;
          if (st.avatar && st.avatar.pic && A.buddy) { try {
            const holder = hero.parentNode, m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)\s*scale\(([-\d.]+)\)/.exec(holder.getAttribute("transform") || "");
            if (m) { const sc = +m[3] * 0.92, tall = !!A.BODY[st.avatar.pic], g = document.createElementNS("http://www.w3.org/2000/svg", "g");
              g.setAttribute("transform", "translate(" + (+m[1] + 30).toFixed(1) + " " + (+m[2] + (tall ? 3 : 36 * sc + 3)).toFixed(1) + ") scale(" + sc.toFixed(3) + ")");
              g.innerHTML = '<g class="tp" data-pic="me"><g class="idle">' + A.buddy(Object.assign({ bare: true }, st.avatar)) + "</g></g>";
              holder.parentNode.insertBefore(g, holder.nextSibling); me = g.firstChild;
              if (arg === "waltz") { const fb = friend.getBoundingClientRect(), mb = me.getBoundingClientRect();                 // in the line dance it lands on the friend's far side, so it never has to cross anyone
                g.setAttribute("transform", "translate(" + (+m[1] + 30 + (fb.right + 11 * su - mb.left) / su).toFixed(1) + " " + (+m[2] + (tall ? 3 : 36 * sc + 3)).toFixed(1) + ") scale(" + sc.toFixed(3) + ")"); }
              if (p.sounds) { A.audio.fx("slidedown"); A.audio.fx("thud", 0.42); A.audio.thing(st.avatar.pic, 0.6); }
              await keep(me, [{ transform: "translateY(-420px)" }, { transform: "translateY(0) scale(1.08,.9)", offset: 0.7 }, { transform: "translateY(-26px)", offset: 0.85 }, { transform: "translateY(0)" }], 620, { easing: "ease-in" });
              const r0 = me.getBoundingClientRect(); burst(r0.left + r0.width / 2, r0.top + r0.height / 3, 12);
              await keep(me, [0, -9, 9, -9, 0].map(d => ({ transform: "rotate(" + d + "deg)" })), 520);                    // a wave hello
              if (!live()) return; }
          } catch (e) { me = null; } }
          if (arg === "dive") {
            const divers = [hero].concat(riders, [friend], me ? [me] : []), spots = [], wy = S0.top + 72 * su;
            for (let i = 0; i < divers.length && live(); i++) {
              const d = divers[i], a = d.getBoundingClientRect(), u = unit(d), k = 0.6, tx = S0.left + (92 + i * 24) * su;
              const X = (tx - a.left - a.width / 2) / u, Yin = (wy - a.bottom) / u, Yup = (wy + 0.42 * a.height * k - a.bottom) / u;
              if (p.sounds) A.audio.fx("patter");
              await keep(d, [{ transform: "translate(0,0)" }, { transform: "translate(" + X * 0.25 + "px,-18px)" }, { transform: "translate(" + X * 0.5 + "px,0)" }], 420, { easing: "linear" });
              if (!live()) return; if (p.sounds) A.audio.fx("slideup");
              await keep(d, [{ transform: "translate(" + X * 0.5 + "px,0) scale(1)" }, { transform: "translate(" + X * 0.8 + "px," + (Yin - 70) + "px) scale(.8) rotate(" + (X > 0 ? 40 : -40) + "deg)", offset: 0.55 }, { transform: "translate(" + X + "px," + Yin + "px) scale(" + k + ") rotate(" + (X > 0 ? 150 : -150) + "deg)", opacity: 1, offset: 0.97 }, { transform: "translate(" + X + "px," + Yin + "px) scale(" + k + ")", opacity: 0 }], 720);
              if (!live()) return; if (p.sounds) A.audio.fx("splash");
              for (let j = 0; j < 9; j++) { const q = h("span", { class: "waterdrop", "aria-hidden": "true" }); q.style.left = tx + "px"; q.style.top = wy + "px"; document.body.append(q); const ang = Math.PI * (0.15 + 0.7 * j / 8);
                const an = q.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: "translate(" + Math.cos(ang) * 46 + "px," + (-Math.sin(ang) * 60) + "px)", opacity: 1, offset: 0.55 }, { transform: "translate(" + Math.cos(ang) * 62 + "px,6px)", opacity: 0 }], { duration: 620, easing: "ease-out" }); an.onfinish = () => q.remove(); setTimeout(() => q.remove(), 800); }
              spots.push([d, X, Yup, k]); await wait(180);
            }
            for (const [d, X, Yup, k] of spots) {                                   // they pop up, half out of the water, and wave
              if (!live()) return; const body = d.querySelector(".idle") || d; body.style.clipPath = "inset(-60% -40% 42% -40%)";
              if (p.sounds) A.audio.fx("pop");
              await keep(d, [{ transform: "translate(" + X + "px," + (Yup + 40) + "px) scale(" + k + ")", opacity: 0 }, { transform: "translate(" + X + "px," + (Yup - 14) + "px) scale(" + k + ")", opacity: 1, offset: 0.6 }, { transform: "translate(" + X + "px," + Yup + "px) scale(" + k + ")", opacity: 1 }], 380);
              d.animate([{ transform: "translate(" + X + "px," + Yup + "px) scale(" + k + ") rotate(-9deg)" }, { transform: "translate(" + X + "px," + (Yup - 7) + "px) scale(" + k + ") rotate(9deg)" }], { duration: 520, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
            }
            if (p.sounds) A.audio.fx("twinkle"); await wait(900); return;
          }
          if (arg === "circle") {
            const dancers = [hero].concat(riders, me ? [me] : []), fc = friend.getBoundingClientRect(), cx = fc.left + fc.width / 2, R = 30 * su, loops = 2, N = 28;
            scene.querySelectorAll(".balloon2").forEach((b, i) => { b.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-" + (70 + i * 6) + "px) translateX(" + ((i % 2 ? 1 : -1) * 8) + "px)", opacity: 1, offset: 0.8 }, { transform: "translateY(-" + (90 + i * 6) + "px)", opacity: 0 }], { duration: 3600 + i * 250, delay: 400 + i * 180, fill: "forwards", easing: "ease-in" }); });
            friend.animate([0, -8, 0, 8, 0].map((r, i) => ({ transform: "translateY(" + (i % 2 ? -14 : 0) + "px) rotate(" + r + "deg)" })), { duration: 700, iterations: 7 });
            await Promise.all(dancers.map((d, i) => { const a = d.getBoundingClientRect(), u = unit(d), start = Math.PI + (i * 2 * Math.PI) / dancers.length, fr = [{ transform: "translate(0,0)" }];
              for (let n = 0; n <= N * loops; n++) { const th = start + (n / N) * 2 * Math.PI, x = (cx + R * Math.cos(th) - a.left - a.width / 2) / u, y = (R * 0.22 * Math.sin(th)) / u - (n % 2 ? 26 : 0);
                fr.push({ transform: "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (n % 2 ? 7 : -7) + "deg)" }); }
              if (p.sounds) for (let b = 0; b < 8; b++) A.audio.fx("hop", 0.5 + b * 0.55 + i * 0.1);
              return keep(d, fr, 5000, { easing: "linear" }); }));
            if (p.sounds) A.audio.fx("twinkle"); return;
          }
          /* waltz: a tidy line dance. The hero, the friend and the child's buddy stand side by side with a gap between them and do the
             same steps at the same time, so nobody crosses anybody; the riders bob up and down in the wagon. */
          const gap = 11 * su, a = hero.getBoundingClientRect(), b = friend.getBoundingClientRect(), u = unit(hero);
          const X = (b.left - gap - a.right) / u;                                               // the hero stops just left of the friend
          const line = [[hero, X], [friend, 0]]; let Xm = 0;
          if (me) { const m = me.getBoundingClientRect(); Xm = (b.right + gap - m.left) / unit(me); line.push([me, Xm]); }      // the buddy goes to the friend's other side
          if (p.sounds) A.audio.fx("patter");
          const hopTo = (el, to) => keep(el, [0, 1, 2, 3, 4, 5, 6].map(n => ({ transform: "translate(" + (to * n / 6) + "px," + (n % 2 ? -22 : 0) + "px)" })), 800, { easing: "linear" });
          await Promise.all([hopTo(hero, X)].concat(me ? [hopTo(me, Xm)] : []));
          if (!live()) return;
          riders.forEach((r, i) => { r.animate([{ transform: "translateY(0)" }, { transform: "translateY(-16%)" }, { transform: "translateY(0)" }], { duration: 520, iterations: 9, delay: i * 260, easing: "ease-in-out" }); });
          const loc = (el, units) => units * su / unit(el);                                     // the same distance on the screen for everyone
          const sway = (el, x0) => { const A1 = loc(el, 5), H = loc(el, 4), fr = [];
            for (let n = 0; n <= 16; n++) { const t = n / 16, sx = Math.sin(t * 2 * Math.PI * 2); fr.push({ transform: "translate(" + (x0 + sx * A1).toFixed(1) + "px," + (-Math.abs(Math.sin(t * Math.PI * 8)) * H).toFixed(1) + "px) rotate(" + (sx * 7).toFixed(1) + "deg)" }); }
            return keep(el, fr, 2000, { easing: "linear" }); };
          const twirl = (el, x0, k) => { const H = loc(el, 9); return keep(el, [{ transform: "translate(" + x0 + "px,0) scaleX(1)" }, { transform: "translate(" + x0 + "px," + (-H) + "px) scaleX(-1)", offset: 0.5 }, { transform: "translate(" + x0 + "px,0) scaleX(1)" }], 620, { delay: k * 140 }); };
          for (let turn = 0; turn < 2 && live(); turn++) {
            await Promise.all(line.map(q => sway(q[0], q[1])));
            if (!live()) return; if (p.sounds) A.audio.fx("slideup");
            await Promise.all(line.map((q, k) => twirl(q[0], q[1], k)));
          }
          if (!live()) return;
          const r2 = friend.getBoundingClientRect(); burst(r2.left + r2.width / 2, r2.top + r2.height / 3, 14); if (p.sounds) A.audio.fx("twinkle");
        },
        /* REAL ACTIONS: what the sentence says is what happens in the picture */
        onto: (el, arg) => { const to = find(arg); if (!to) return Promise.resolve();                      // jumps up onto the thing and stands on it
          const a = el.getBoundingClientRect(), b = to.getBoundingClientRect(), u = unit(el), x = at.get(el) || 0;
          const tx = x + ((b.left + b.width / 2) - (a.left + a.width / 2)) / u, ty = Math.max(20, (a.bottom - b.top - b.height * 0.16) / u);
          if (p.sounds) A.audio.fx("boing"); at.set(el, tx); up.set(el, ty);
          return play(el, [{ transform: TT(x, 0, "scale(1.06,.9)") }, { transform: TT((x + tx) / 2, ty + 45) }, { transform: TT(tx, ty, "scale(1.05,.93)") }, { transform: TT(tx, ty) }], 560); },
        over: (el, arg) => { const to = find(arg); if (!to) return Promise.resolve();                      // one big jump over the thing, to its other side
          const a = el.getBoundingClientRect(), b = to.getBoundingClientRect(), u = unit(el), x = at.get(el) || 0;
          const left = a.left + a.width / 2 < b.left + b.width / 2, tx = x + (left ? b.right - a.left + 8 : b.left - a.right - 8) / u, peak = b.height / u + 55;
          if (p.sounds) { A.audio.fx("boing"); A.audio.fx("thud", 0.55); }
          return play(el, [{ transform: TT(x, 0, "scale(1.06,.9)") }, { transform: TT((x + tx) / 2, peak, "rotate(" + (left ? 10 : -10) + "deg)") }, { transform: TT(tx, 0, "scale(1.07,.9)") }, { transform: TT(tx, 0) }], 680).then(() => { at.set(el, tx); }); },
        lift: (el, arg) => { const to = find(arg), x = at.get(el) || 0; if (!to) return Promise.resolve();   // picks the thing up, holds it high, puts it down
          if (p.sounds) { A.audio.fx("slideup"); A.audio.thing(name(arg), 0.4); }
          const a = to.animate([{ transform: "translateY(0)" }, { transform: "translateY(-55px) rotate(-6deg)", offset: 0.3 }, { transform: "translateY(-55px) rotate(6deg)", offset: 0.7 }, { transform: "translateY(0)" }], { duration: 1100, easing: "ease-in-out" }); made.push(a);
          return play(el, [{ transform: T(el, x) }, { transform: T(el, x, "translateY(-12px) scale(1.03,1.05)"), offset: 0.3 }, { transform: T(el, x, "translateY(-12px) scale(1.03,1.05)"), offset: 0.7 }, { transform: T(el, x) }], 1100).then(() => { if (p.sounds) A.audio.fx("plop"); }); },
        fill: (el, arg) => { const to = find(arg); if (!to) return Promise.resolve();                      // water pours into it
          drops(to.getBoundingClientRect(), 6); if (p.sounds) { A.audio.fx("splash"); A.audio.thing(name(arg), 0.5) || A.audio.fx("plop", 0.5); }
          return wait(950).then(() => { if (!live()) return; const a = to.animate([1, 1.2, 1].map(k => ({ transform: "scale(" + k + ")" })), { duration: 350 }); made.push(a); return wait(350); }); },
        swim: el => { const x = at.get(el) || 0, fr = []; if (p.sounds) { A.audio.thing("fish"); A.audio.fx("splash", 1.1); }      // swims along in waves, there and back
          for (let k = 0; k <= 16; k++) { const t = k / 16, dx = -150 * Math.sin(t * Math.PI); fr.push({ transform: T(el, x + dx, "translateY(" + (-16 * Math.sin(t * Math.PI * 6)) + "px) rotate(" + (8 * Math.cos(t * Math.PI * 6)) + "deg)") }); }
          return play(el, fr, 1800, "linear"); },
        float: el => { const x = at.get(el) || 0, fr = []; if (p.sounds) { A.audio.thing("kite"); A.audio.fx("whoosh", 0.9); }       // goes up on the wind, sways, comes down
          for (let k = 0; k <= 12; k++) { const t = k / 12, lift = Math.sin(t * Math.PI); fr.push({ transform: T(el, x + 30 * Math.sin(t * Math.PI * 4) * lift, "translateY(" + (-80 * lift) + "px) rotate(" + (14 * Math.sin(t * Math.PI * 4)) + "deg)") }); }
          return play(el, fr, 1900, "linear"); },
        zip: (el, arg, who) => { const x = at.get(el) || 0; if (p.sounds) { A.audio.fx("zip"); A.audio.thing(name(who), 0.3); }   // dashes away fast and comes back
          return play(el, [{ transform: T(el, x) }, { transform: T(el, x + 25, "skewX(8deg)"), offset: 0.12 }, { transform: T(el, x - 330, "skewX(-14deg)"), offset: 0.45 }, { transform: T(el, x - 330), offset: 0.55 }, { transform: T(el, x + 10, "skewX(10deg)"), offset: 0.9 }, { transform: T(el, x) }], 1300, "ease-in-out"); },
        tap: (el, arg) => { const to = find(arg), x = at.get(el) || 0; if (!to) return Promise.resolve();
          setTimeout(() => { if (!live()) return; const r = to.getBoundingClientRect(); burst(r.left + r.width * 0.3, r.top + r.height * 0.5, 5); if (p.sounds) { const nm = name(arg); if (nm === "drum" || nm === "bell") A.audio.fx("own:" + nm + "1"); else if (!A.audio.thing(nm)) A.audio.fx("knock"); }
            const a = to.animate([0, 8, -6, 0].map(d => ({ transform: "rotate(" + d + "deg)" })), { duration: 320 }); made.push(a); }, 170);
          return play(el, [{ transform: T(el, x) }, { transform: T(el, x + 16, "rotate(8deg)") }, { transform: T(el, x) }], 420); }
      };
      return (async () => {
        if (p.sounds && pg.key && !pg.practice && pg.show == null) {                           // the thing comes into the picture with its own sound
          if (pg.enter === "drop") { A.audio.fx("slidedown"); A.audio.fx("thud", 0.5); } else if (pg.enter === "roll") A.audio.fx("zip"); else if (pg.enter === "walk") A.audio.fx("patter", 0.15); else A.audio.fx("pop", 0.25);
          if (!pg.act.some(a => /:(tap|sound|fill|zip|swim|float|open)/.test(a) && (a.indexOf("thing") >= 0 || a.indexOf(pg.key) >= 0))) A.audio.thing(pg.key, 0.8);     // the thing is heard as it arrives, unless the action itself makes its sound
        }
        await wait(950);                                            // first the thing comes into the picture
        for (const stepText of pg.act) {
          if (!live()) return;
          const part = stepText.split(":"), el = find(part[0]), fn = DO[part[1]];
          if (el && fn) await fn(el, part[2], part[0]);
          await wait(110);
        }
        for (const [el, x] of at) if ((x || up.get(el)) && live()) await walk(el, 0, 500);       // everyone ends up where they started
        made.forEach(a => { try { a.cancel(); } catch (e) {} });
      })();
    }
    function cover() {
      speakOnce("cover", book.title);
      return h("div", { class: "book cover" }, stageSvg(false),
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
        /* one continuous scene: only Pip's place on the path changes */
        const pos = posNow(), walk = ui.lastPos != null && pos > ui.lastPos && !still; ui.lastPos = Math.max(ui.lastPos || 0, pos);
        const scene = stageSvg(walk); ui.thingAt = c.i;
        if (!asking) {
          scene.addEventListener("click", e => {                 // touching a picture makes it jump
            const g = e.target.closest ? e.target.closest(".tp") : null; if (!g || !p.animations) return;
            const n = g.getAttribute("data-pic"), move = { sun: "spin", ball: "spin", pig: "wiggle", cat: "wiggle", wagon: "wiggle", jam: "spin", bell: "wiggle", kite: "spin", ring: "spin", van: "wiggle" }[n] || "boing";
            g.classList.remove("boing", "spin", "wiggle", "enter"); void g.getBoundingClientRect(); g.classList.add(move);
            if (p.sounds && !A.audio.thing(n)) A.audio.blip();
            burst(e.clientX, e.clientY, 6);
          });
        }
        el.append(scene);
      }
      if (!asking) {
        const spoken = still ? null : speakOnce("p" + c.i, plain(pg.t));
        const happened = guided() && !still && ui.answeredAt === c.i && !item && pg.key ? told(pg.key) : "";       // after the answer the caption says what happened
        const sceneEl = el.querySelector(".scene"), flowA = ui.flow;
        const acted = !still && sceneEl && ui.actedAt !== c.i && !ui.paused ? wait(0).then(() => actOut(sceneEl, pg, flowA)) : Promise.resolve();
        if (!still && !ui.paused) ui.actedAt = c.i;
        el.append(h("div", { class: "booktext" }, h("p", { class: "storytext caption" + (ui.textSeen === c.i ? "" : " fadein") }, happened ? happened : ui.textSeen === c.i ? pg.t.split(" ").map(w => [h("span", { class: w.replace(/[^a-z]/gi, "").toLowerCase() === pg.key ? "kw" : "" }, w), " "]) : pg.t.split(" ").map((w, k) => [h("span", { class: "w" + (w.replace(/[^a-z]/gi, "").toLowerCase() === pg.key ? " kw" : ""), style: { animationDelay: (0.5 + k * 0.42) + "s" } }, w), " "]))));
        ui.textSeen = c.i;
        /* the story goes on by itself: after the sentence, the question pops up, or the next sentence comes */
        if (!still && !ui.paused && !ui.modal && !ui.drawer && !guided()) {
          /* It waits until the sentence has been said in full, and at least as long as it takes to read it. */
          const flow = ui.flow, shown = ui.shownAt && ui.shownAt[0] === c.i ? ui.shownAt[1] : Date.now();
          ui.shownAt = [c.i, shown];
          Promise.all([spoken, acted]).then(() => wait(Math.max(900, shown + (p.voice && !A.audio.fail ? 2200 : readTime(pg)) - Date.now()))).then(() => {
            if (flow !== ui.flow) return;                       // the screen changed meanwhile (pause, a dialog, a new sentence)
            if (item) { borrow(); ui.asking = true; ui.t0 = 0; draw(); } else advance();
          });
        }
        return el;
      }
      /* the question */
      const n = step.phase === "test" ? c.choices : 3, choices = A.choicesFor(item, n);
      ui.n = choices.length;
      if (!ui.t0) ui.t0 = performance.now();
      const T = A.TASKS[item.task], echo = item.page !== step.page, lead = echo ? "Remember the " + item.key + "? " : "";
      /* The question is said the way a teacher would: the question, a pause, then each choice with a pause after it.
         Saying it again repeats all of it, the choices included. */
      const nameAll = async () => { const flow = ui.flow, turn = ui.sayTurn = (ui.sayTurn || 0) + 1, live = () => flow === ui.flow && turn === ui.sayTurn && !ui.locked && ui.asking;
        if (!(T.named && p.voice)) return;
        await wait(p.pauseQ || 800);
        for (const cell of Array.from(row.children)) { if (!live()) break; cell.classList.add("naming"); await A.audio.speak(cell.getAttribute("data-v")); cell.classList.remove("naming"); await wait(p.pauseC || 700); } };
      const say = () => { ui.hoverAt = Date.now(); ui.sayTurn = (ui.sayTurn || 0) + 1; Array.from(row.children).forEach(x => x.classList.remove("naming")); const turn = ui.sayTurn; A.audio.speak(lead + A.fill(T.speak, item)).then(() => { if (turn === ui.sayTurn) nameAll(); }); };      // a replay that was itself replaced never goes on to name the choices
      const firstAsk = !ui.said["q" + c.i + item.id];
      const asked = T.speak && !ui.reveal ? speakOnce("q" + c.i + item.id, lead + A.fill(T.speak, item)) : null;
      const row = h("div", { class: "choices n" + choices.length });
      const pos = choices.length === 3 ? ["Left", "Middle", "Right"] : choices.length === 2 ? ["Left", "Right"] : choices.map((_, i) => "Choice " + (i + 1));
      choices.forEach((ch, idx) => {
        const b = h("button", { class: "choice", "data-v": ch, "aria-label": (item.choiceType === "pic" ? "picture: " : "letter ") + ch }, face(item, ch),
          c.format === "paper" ? h("span", { class: "pos" }, pos[idx]) : null);
        if (ui.reveal && ch === item.target) b.classList.add("shown");
        /* Picture choices of the listening skills carry their name in small print and a speaker that says the name again.
           Letters and word reading do not: the name, written or spoken, would give the answer away. */
        if (T.named && item.choiceType === "pic") {
          b.classList.add("named");
          b.firstChild.after(h("span", { class: "chname" }, ch));
          if (p.voice) {
            const spk = h("span", { class: "chspk", role: "button", "aria-label": "Hear " + ch + " again", html: ICON.speaker });
            spk.addEventListener("pointerdown", e => e.stopPropagation());
            const sayName = () => { ui.sayTurn = (ui.sayTurn || 0) + 1;
              Array.from(row.children).forEach(x => x.classList.remove("naming")); b.classList.add("naming");
              const turn = ui.sayTurn; A.audio.speak(ch).then(() => { if (turn === ui.sayTurn) b.classList.remove("naming"); }); };
            spk.addEventListener("click", e => { e.stopPropagation(); sayName(); });
            /* touching or clicking the choice says its name again; resting the mouse on it does nothing (never while the question itself is still being said) */
            let ready = !asked, hoverAt = 0; if (asked) asked.then(() => { ready = true; });
            const can = () => ready && !ui.locked && !ui.reveal;
            b.addEventListener("click", () => { if (can() && p.confirm !== false) { hoverAt = Date.now(); sayName(); } });
            let ht = null; const off = () => { clearTimeout(ht); ht = null; };
            
              
            
            b.append(spk);
          }
        }
        row.append(b);
      });
      const letters = item.task === "naming" || item.task === "sound";
      /* Scored letter questions show the picture only. The written word would let a child match its first letter by eye, without knowing the letter. */
      const prompt = letters ? h("button", { class: "keycard" + (step.phase === "practice" ? "" : " nolabel"), "aria-label": "Hear the question again", onclick: say }, A.pic(item.key), step.phase === "practice" ? h("span", { class: "keyword" }, item.key) : null, p.voice ? h("span", { class: "keyspk", html: ICON.speaker }) : null)
        : T.prompt === "target" ? h("button", { class: "keycard nolabel", "aria-label": (item.tpic || item.key) + ". Hear the question again", onclick: say }, A.pic(item.tpic || item.key), p.voice ? h("span", { class: "keyspk", html: ICON.speaker }) : null)
        : T.prompt === "text" ? h("div", { class: "signpost" }, h("div", { class: "readword" }, item.text), h("span", { class: "post" }))
        : T.speak && p.voice ? h("button", { class: "speakbtn", "aria-label": "Hear the question again", html: ICON.speaker, onclick: say })
        : h("div", { class: "listen", html: ICON.ear, role: "img", "aria-label": "Listen to your teacher" });
      /* the question card and the speaker say the question again on a click only: resting the mouse on them does nothing */
      
      
        
          
        
      if (ui.borrowed === (item.tpic || item.key) && !ui.hideKey) { const kp = prompt.querySelector && prompt.querySelector(".pic"); if (kp) kp.style.visibility = "hidden"; }   // it has gone back to its place in the picture
      const panel = h("div", { class: "askpanel" }, h("div", { class: "prompt" }, prompt), row);
      if (step.phase === "practice") panel.append(h("span", { class: "turn" }, h("b", null, "Practice"), h("span", null, "does not count")));
      if (asked && firstAsk) { const turn0 = ui.sayTurn; asked.then(() => { if (turn0 === ui.sayTurn) nameAll(); }); }               // then each choice is named while its tile lights up
      if (ui.hideKey && ui.fromRect && !ui.flown && p.animations) {
        ui.flown = true; const from = ui.fromRect;
        requestAnimationFrame(() => { const pic = panel.querySelector(".keycard .pic"); if (!pic || !pic.animate) return;
          const r = pic.getBoundingClientRect(), k = Math.max(0.2, from.height / r.height);
          pic.animate([{ transform: "translate(" + (from.left + from.width / 2 - r.left - r.width / 2) + "px," + (from.top + from.height / 2 - r.top - r.height / 2) + "px) scale(" + k + ")" }, { transform: "none" }], { duration: 750, easing: "cubic-bezier(.3,1.2,.5,1)" }); });
      }
      const sw = wire(step, item, row);
      if (sw) panel.addEventListener("pointerdown", e => { if (!e.target.closest(".speakbtn,.keycard")) sw(); });
      el.append(panel);
      return el;
    }

    /* ----- answering: touch, teacher-recorded, dwell, switch scanning ----- */
    function praise(text) { return p.voice ? wait(450).then(() => A.audio.speak(text)) : Promise.resolve(); }
    /* after an answer the story goes on once the praise has been said and the walk has been seen */
    function goOn(said, fn) { const flow = ui.flow; Promise.all([said, wait(A.SETTINGS.nextDelayMs)]).then(() => wait(300)).then(() => { if (flow === ui.flow) fn(); }); }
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
      const bk = root.querySelector(".book"); if (bk) bk.classList.add("moving");        // the picture may move again: the answer is in
      const back = giveBack();
      return celebrate2(cell, words, withSticker, back);
    }
    function celebrate2(cell, words, withSticker, back) {
      if (p.sounds) { A.audio.tune(A.SETTINGS.cheer, "triangle", 0.11); A.audio.fx("twinkle", 0.3); }
      const said = praise(words);
      if (p.simple) return said;
      const gave = ui.gave && ui.gave.isConnected ? ui.gave : null, T0 = gave && p.animations ? 700 : 0; ui.gave = null;        // the card was handed to the hero: everything starts from him, a little later
      const r = (gave || cell).getBoundingClientRect();
      if (gave) setTimeout(() => burst(r.left + r.width / 2, r.top + r.height / 3, 12), 1750); else burst(r.left + r.width / 2, r.top + r.height / 2, 14);
      if (p.animations) root.querySelectorAll(".scene .tp").forEach((g, k) => { if (gave && gave.contains(g)) return; g.classList.remove("boing", "enter", "spin", "wiggle"); void g.getBoundingClientRect(); g.style.animationDelay = (k * 0.07) + "s"; g.classList.add("boing"); });
      /* the reward moves the story on: a star flies to Pip, and he walks one stone closer to the party, picking up what waits there */
      const target = root.querySelector('.scene [data-pic="' + J.hero + '"]');
      if (withSticker === "balloon") {
        const barn = root.querySelector('.scene [data-pic="wagon"]'); if (!barn) return said;
        const fl = h("span", { class: "flysticker flyballoon", "aria-hidden": "true" });
        fl.style.left = (r.left + r.width / 2 - 30) + "px"; fl.style.top = (r.top + r.height / 2 - 40) + "px"; if (gave) fl.style.opacity = "0"; document.body.append(fl); if (gave) setTimeout(() => { fl.style.opacity = ""; }, 380 + T0);
        const b2 = barn.getBoundingClientRect();
        setTimeout(() => { fl.style.transform = "translate(" + (b2.left + b2.width / 2 - (r.left + r.width / 2)) + "px, " + (b2.top - (r.top + r.height / 2)) + "px) scale(.45)"; }, 400 + T0);
        setTimeout(() => { fl.remove(); const old = root.querySelector(".scene"); if (old) old.replaceWith(stageSvg(false, true)); if (p.sounds) A.audio.tune([659, 784, 1047], "sine", 0.1); }, 1100 + T0);
        return said;
      }
      if (!withSticker || !target) { if (target && p.animations) { target.classList.remove("boing"); void target.getBoundingClientRect(); target.classList.add("happy"); } return said; }
      const fly = h("span", { class: "flysticker", "aria-hidden": "true" }, A.pic("star"));
      fly.style.left = (r.left + r.width / 2 - 45) + "px"; fly.style.top = (r.top + r.height / 2 - 45) + "px";
      if (gave) fly.style.display = "none"; document.body.append(fly);
      const s2 = target.getBoundingClientRect();
      setTimeout(() => { fly.style.transform = "translate(" + (s2.left + s2.width / 2 - (r.left + r.width / 2)) + "px, " + (s2.top + s2.height / 2 - (r.top + r.height / 2)) + "px) scale(.3) rotate(360deg)"; }, 400);
      setTimeout(() => {
        fly.remove(); burst(s2.left + s2.width / 2, s2.top + s2.height / 3, 8);
        ui.answeredAt = c.i; ui.lastPos = posNow();
        const old = root.querySelector(".scene"); if (old) old.replaceWith(stageSvg(true));
        const bar = root.querySelector(".topbar"); if (bar) bar.replaceWith(topbar());
        if (p.sounds) A.audio.fx("patter");
        if (withSticker === true) { const sp = S.step(st); if (sp && sp.kind === "page") setTimeout(() => joinSound(book.pages[sp.page].key), 700); }
      }, 1100 + T0);
      return said;
    }
    function wire(step, item, row) {
      const method = c.format === "paper" ? "partner" : p.method;
      const cells = Array.from(row.children);
      function choose(cell) {
        const v = cell.getAttribute("data-v");
        if (ui.locked || ui.modal || ui.drawer) return;
        if (step.phase === "practice") {                       // teaching page: only the shown answer moves the story on
          /* a practice question works like a real one, but nothing is scored. The teacher, sitting next to the child, explains and shows how to answer. */
          if (!c.warmup.some(w => w.id === item.id && w.step === c.i)) { S.answer(st, v, {}); c.warmup[c.warmup.length - 1].step = c.i; A.save(); }
          ui.locked = true;
          if (!cell.classList.contains("given")) cell.classList.add(p.animations ? "picked" : "pickedstill");
          goOn(celebrate(cell, "Thank you!", false), afterPractice);
          return;
        }
        ui.locked = true;
        if (!cell.classList.contains("given")) cell.classList.add(p.animations ? "picked" : "pickedstill");
        S.answer(st, v, { rt: Math.round(performance.now() - ui.t0), n: cells.length, mode: modeNow(), assist: ui.assist, order: cells.map(x => x.getAttribute("data-v")) });
        ui.t0 = 0;
        goOn(celebrate(cell, (ui.gave ? "Thank you!" : A.SETTINGS.praise[c.scored % A.SETTINGS.praise.length]) + " " + (item.page === step.page ? told(item.key) : told("balloon")), item.page === step.page ? true : "balloon"), after);
      }
      if (ui.reveal) return null;
      if (method === "scan") {
        let idx = -1;
        const tick = () => { cells.forEach(x => x.classList.remove("scan")); idx = (idx + 1) % cells.length; cells[idx].classList.add("scan"); };
        later(function loop() { if (!ui.locked && !ui.modal && !ui.drawer) tick(); later(loop, p.scanMs); }, 700);
        const hit = () => { if (idx >= 0) choose(cells[idx]); };
        ui.scanHit = hit;                                         // the switch keys are handled in guardSwitch()
        return hit;
      }
      /* TOUCH: PICK, THEN GIVE. One touch only picks a tile (it can still be changed). The answer counts when the child gives it to
         the hero: a tap on the hero's box, or dragging the tile there. A stray touch on a tile is therefore never recorded as an answer.
         Dragging is never required: two taps do the same. Switch scanning, dwell and teacher-recorded answers are unchanged. */
      if (method === "touch" && p.confirm !== false) {
        /* THE HERO COMES TO THE CARDS. When a question is asked the hero walks down out of the picture and stands right beside the choices,
           holding his bag open: "Give me one!". The child pushes a card into the bag - a short drag. He says thank you (the same for every
           answer, right or wrong), walks back up into the picture, and the story goes on. A touch alone never answers.
           The wagon holds only the things of the story. With the story picture off he simply stands beside the choices. */
        let box = null;
        row.classList.add("two");
        const sceneHero = () => (p.story !== false ? root.querySelector('.scene [data-pic="' + J.hero + '"]') : null);
        const fly = (el, from, to, ms) => { if (!p.animations || !el.animate || !from || !from.width) return null;                    // el sits at "to"; it moves there from "from", or back
          const k = from.height / to.height;
          return el.animate([{ transform: "translate(" + (from.left + from.width / 2 - to.left - to.width / 2) + "px," + (from.bottom - to.bottom) + "px) scale(" + k + ")" }, { transform: "none" }], { duration: ms, easing: "ease-in-out" }); };
        const ready = () => {
          if (box && box.isConnected) return box;
          const fur = A.FUR[J.hero] || ["#b9814f", "#6b4630"], B = A.BODY[J.hero] || "", kindOf = g => (J.kinds || {})[g] || "carry";
          const worn = J.gifts.slice(0, posNow()).filter(g => kindOf(g) === "wear" && A.PICS[g]).map(g => { const W = A.WEAR[g] || A.WEAR.hat;
            return '<g transform="translate(' + (W[0] / 0.34).toFixed(1) + " " + (W[1] / 0.34).toFixed(1) + ") scale(" + (W[2] / 34).toFixed(3) + ')">' + A.PICS[g] + "</g>"; }).join("");
          const bag = '<g class="bag"><path d="M22 106q28-26 56 0z" fill="#c98843" stroke="#7a4a22" stroke-width="2"/><path d="M22 106h56l5 32a7 7 0 0 1-7 8H24a7 7 0 0 1-7-8z" fill="#a8672f" stroke="#7a4a22" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="50" cy="106" rx="28" ry="7.5" fill="#4a2c14" stroke="#7a4a22" stroke-width="2"/><circle cx="50" cy="128" r="3.4" fill="#f7c331"/></g>'
            + '<g fill="none" stroke-linecap="round"><path d="M27 96Q12 100 17 114" stroke="' + fur[0] + '" stroke-width="10"/><path d="M73 96Q88 100 83 114" stroke="' + fur[0] + '" stroke-width="10"/></g><circle cx="17" cy="116" r="8" fill="' + fur[1] + '"/><circle cx="83" cy="116" r="8" fill="' + fur[1] + '"/>';
          box = h("div", { class: "herohere", "aria-label": J.name + " holds the bag open. Drag a card into it." },
            
            h("span", { class: "herofig", html: '<svg viewBox="-24 -46 148 198" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g class="herobody">' + B + (A.PICS[J.hero] || "") + worn + "</g>" + bag + "</svg>" }, h("span", { class: "givebubble" + (worn ? " tall" : ""), "aria-hidden": "true" }, "Give me one!")));
          row.after(box);
          const hero = sceneHero(), bk = root.querySelector(".book");
          if (hero) {
            const from = (hero.querySelector(".idle") || hero).getBoundingClientRect();
            if (bk) bk.classList.add("herodown");                                    // he has left the picture
            if (ui.cameDown !== c.i) { ui.cameDown = c.i; const fig = box.querySelector(".herofig");
              if (fly(fig, from, fig.getBoundingClientRect(), 650)) { box.classList.add("coming"); if (p.sounds) A.audio.fx("patter"); setTimeout(() => box.classList.remove("coming"), 700); } }
          }
          return box;
        };
        later(ready, 60);
        const inside = (e, d) => { const g = d.getBoundingClientRect(), m = 16; return e.clientX > g.left - m && e.clientX < g.right + m && e.clientY > g.top - m && e.clientY < g.bottom + m; };
        const beckon = () => { const d = ready(); d.classList.remove("beckon"); void d.getBoundingClientRect(); d.classList.add("beckon"); };
        /* the card goes into the open bag; he hops, and walks back up into the picture */
        const give = (cell, d) => {
          d.classList.remove("over", "beckon"); d.classList.add("got");
          const hero = sceneHero(); ui.gave = hero;
          /* where the card rests in the row, measured without its drag offset (and without the easing that would blur the measurement) */
          const from = cell.style.transform; cell.style.transition = "none"; cell.style.transform = "";
          const c0 = cell.getBoundingClientRect(), fig = d.querySelector(".herofig"), g = fig.getBoundingClientRect();
          cell.style.transform = from;
          const hole = d.querySelector(".bag ellipse"), m = hole ? hole.getBoundingClientRect() : null;                        // the open mouth of the bag
          const to = (x, y, k) => "translate(" + (x - c0.left - c0.width / 2).toFixed(1) + "px," + (y - c0.top - c0.height / 2).toFixed(1) + "px) scale(" + k + ")";
          const cx = m ? m.left + m.width / 2 : g.left + g.width / 2, mouth = m ? m.top + m.height / 2 : g.top + g.height * 0.74;
          const small = Math.min(0.34, (m ? m.width * 0.8 : g.width * 0.36) / c0.width), hs = c0.height * small;
          if (p.animations && cell.animate) {
            cell.classList.add("given");
            /* it hovers over the open bag, then slides down into it: the part below the rim disappears, so it really goes inside */
            cell.animate([{ transform: from, clipPath: "inset(0 0 0% 0)", offset: 0 }, { transform: to(cx, mouth - hs / 2 - 6, small), clipPath: "inset(0 0 0% 0)", offset: 0.4 }, { transform: to(cx, mouth - hs / 2 - 6, small), clipPath: "inset(0 0 0% 0)", offset: 0.5 },
              { transform: to(cx, mouth + hs / 2, small), clipPath: "inset(0 0 100% 0)", offset: 1 }], { duration: 640, easing: "ease-in-out", fill: "forwards" });
            setTimeout(() => { if (p.sounds) A.audio.fx("plop"); d.classList.add("thanks"); }, 600);
            setTimeout(() => { if (p.sounds) A.audio.fx("hop"); }, 780);
            setTimeout(() => {                                                                           // back up into the picture
              const bubble = d.querySelector(".givebubble"); if (bubble) bubble.remove();
              const back = hero && hero.isConnected ? (hero.querySelector(".idle") || hero).getBoundingClientRect() : null, an = back && fly(fig, back, fig.getBoundingClientRect(), 480);
              const done = () => { const bk = root.querySelector(".book"); if (bk) bk.classList.remove("herodown"); if (d.isConnected) d.style.visibility = "hidden"; };
              if (an) { an.reverse(); if (p.sounds) A.audio.fx("patter"); an.onfinish = done; setTimeout(done, 560); } else done();
            }, 1150);
          } else { cell.style.opacity = "0"; if (p.sounds) A.audio.fx("plop"); const bk = root.querySelector(".book"); if (bk) bk.classList.remove("herodown"); d.style.visibility = "hidden"; }
          cell.style.transform = "";
          choose(cell);
        };
        cells.forEach(cell => {
          let sx = 0, sy = 0, down = false, moved = false, d = null;
          cell.addEventListener("click", () => { if (moved) { moved = false; return; } if (!ui.locked) beckon(); });        // a touch alone does nothing: the hero only shakes his bag for the card
          cell.addEventListener("pointerdown", e => { if (ui.locked || e.button) return; sx = e.clientX; sy = e.clientY; down = true; moved = false; try { cell.setPointerCapture(e.pointerId); } catch (x) {} });
          cell.addEventListener("pointermove", e => { if (!down || ui.locked) return; const dx = e.clientX - sx, dy = e.clientY - sy;
            if (!moved && Math.hypot(dx, dy) < 14) return;
            if (!moved) { moved = true; d = ready(); cell.classList.add("dragging"); }
            cell.style.transform = "translate(" + dx + "px," + dy + "px) scale(0.62)";
            d.classList.toggle("over", inside(e, d)); });
          const end = e => { if (!down) return; down = false; if (!moved) return;
            const over = !!d && d.classList.contains("over"); cell.classList.remove("dragging");
            if (over && e.type === "pointerup" && !ui.locked) { give(cell, d); return; }
            cell.style.transform = ""; if (d) d.classList.remove("over"); };                                                  // let go anywhere else: it goes back, nothing is recorded
          cell.addEventListener("pointerup", end); cell.addEventListener("pointercancel", end);
        });
        return null;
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
      const own = S.item(step, st).page === step.page;
      const bk = root.querySelector(".book"); if (bk) bk.classList.add("moving");
      giveBack();
      S.answer(st, kind, { rt: null, n: ui.n, mode: modeNow(), order: Array.from(root.querySelectorAll(".askpanel .choice")).map(x => x.getAttribute("data-v")) });
      ui.t0 = 0; if (own) ui.answeredAt = c.i;
      if (kind === "noresponse" && A.SETTINGS.showAfterNoResponse) { ui.revealItem = S.step(st) && A.itemById(c.lastItem); ui.reveal = true; draw(); ui.locked = true; later(after, 2400); return; }
      /* nothing was given to the hero, but the story line shown next is still read aloud, as after an answer */
      const line = own && p.voice && storyOn() ? A.audio.speak(told(book.pages[step.page].key)) : null;
      ui.locked = true;
      if (line && !guided()) { const flow = ui.flow; Promise.all([line, wait(250)]).then(() => { if (flow === ui.flow) after(); }); return; }      // automatic play waits for the line, so the next sentence does not cut it off
      later(after, 250);
    }

    /* ----- after the teaching pages the teacher decides what happens next ----- */
    function checkCard() {
      const got = c.warmup.filter(w => w.correct).length;
      return h("div", { class: "dialog checkdlg", role: "dialog", "aria-modal": "true" },
        h("span", { class: "eyebrow" }, "For the teacher"),
        h("h2", null, "The practice is over"),
        h("p", { class: "introtext" }, (function () { const all = c.steps.filter(x => x.kind === "page" && x.phase === "practice").length, tried = c.warmup.length;
          return (tried >= all ? "All " + all + " practice questions were tried: " : tried ? tried + " of " + all + " practice questions were tried, " + (all - tried) + " skipped: " : "The practice questions were skipped: none was tried. ")
            + (tried ? got + " right. " : "") + "The next questions count."; })()),
        h("div", { class: "stack" },
          press(h("button", { class: "btn primary big" }, "Start the real questions"), advance),
          press(h("button", { class: "btn big" }, "Practise again"), () => { S.teachAgain(st); ui.asking = false; ui.said = {}; ui.shownAt = null; draw(); }),
          press(h("button", { class: "btn big" }, "Stop for today"), () => { S.close(st, "stopped", "task"); clear(); A.go("menu"); })),
        p.lock ? h("p", { class: "hint" }, "Child lock is on: hold a button to press it.") : null);
    }

    /* ----- teacher bar ----- */
    /* a story sentence that asks nothing: say why, so the thing does not seem to go into the wagon by mistake */
    const noQ = step => { if (!hasQ(step) || itemOf(step) || ui.answeredAt === c.i) return "";
      const its = c.skills.map(sk => A.itemFor(sk, step.page, c.book)).filter(Boolean);
      if (!its.length) return "No question here: this sentence has none for " + c.skills.map(sk => A.TASKS[sk].name.toLowerCase()).join(" or ") + ". ";
      const rec = its.map(it => !c.done[it.id] && A.round(st).results[it.id]).find(Boolean);
      return rec ? "No question here: " + st.name + " already answered it on " + A.fmtDate(rec.date) + " in this assessment, so it is not asked again. " : ""; };
    function lines(step) {                   // [[tag, words, tip], ...] for the dark bar
      if (step.kind === "cover") return [["The story", book.title, guided() ? "Press Start the story. You move it on yourself: Next and Back." : "Press Start the story. It then plays by itself; you can pause at any moment."]];
      const pg = book.pages[step.page], item = ui.reveal ? ui.revealItem : itemOf(step);
      if (ui.reveal && item) return [["You say", "Here it is: " + item.target + ".", "Saved as no response. The story goes on."]];
      if (ui.asking && item) {
        const m = /^"([^"]+)"\s*(.*)$/.exec(A.fill(A.TASKS[item.task].script, item));
        return [["You say", (item.page !== step.page ? "Remember the " + item.key + "? " : "") + m[1], (step.phase === "practice" ? "Practice: this one does not count. Show " + st.name + " how to answer. " : "") + (p.method === "touch" && p.confirm !== false && c.format !== "paper" ? J.name + " comes down beside the choices with the bag open. " + st.name + " drags a choice into the bag. A touch alone does not answer. " : "") + m[2] + " Give plenty of wait time: the story waits."]];
      }
      if (ui.answeredAt === c.i && !item) return [["The story says", told(pg.key), guided() ? "Press Next when you are ready. If you helped, or to add a note to this answer, press Fix the last answer." : ""]];
      if (guided()) return [["Read together", plain(pg.t), waiting(step) ? "Read the sentence and talk about the picture for as long as you like. Press Next when " + st.name + " is ready: the question comes then." : noQ(step) + "Press Next when you are ready."]];
      return [["The story says", plain(pg.t), ui.paused ? "Paused. Talk about the picture, let " + st.name + " touch things, then press Continue." : item ? "A question comes next." : noQ(step)]];
    }
    function modeSelect() {
      const sel = h("select", { id: "answered-by", class: "sel", "aria-label": "How the student answered" }, A.MODES.map(m => h("option", { value: m }, m)));
      sel.value = modeNow();
      sel.addEventListener("change", () => { c.mode = sel.value; A.save(); });
      return h("label", { class: "selwrap", for: "answered-by" }, "Answered by ", sel);
    }
    function tbar(step) {
      const item = itemOf(step), asking = ui.asking && item && !ui.reveal, scored = step.phase === "test" && asking;
      const g = guided() && step.kind === "page", wait = g && waiting(step), busy = ui.reveal || asking;
      const nav = step.kind === "page" && !ui.reveal, nextToo = nav && !g && !busy;      // Back and Next on every sentence, also during a question and in automatic play
      const main = step.kind === "cover" ? tbtn("\u25b6", "Start the story", advance, "main")
        : busy ? null
        : g ? (tbtn("\u25b6", "Next", stepOn, "main"))
        : ui.paused ? tbtn("\u25b6", "Continue", () => { ui.paused = false; draw(); }, "main")
        : tbtn("\u275a\u275a", "Pause", () => { ui.paused = true; draw(); }, "main");
      return h("div", { class: "tbar" },
        h("div", { class: "tscript" },
          asking ? h("span", { class: "skilltag" }, A.TASKS[item.task].name + (step.phase === "practice" ? " \u00b7 practice" : "")) : null,
          lines(step).map(x => h("div", { class: "tline" }, h("span", { class: "say" }, h("span", { class: "saytag" }, x[0]), "\u201c" + x[1] + "\u201d"), x[2] ? h("span", { class: "tip" }, x[2]) : null)),
          p.voice ? h("span", { id: "voice-fail", class: "voicefail", hidden: !A.audio.fail }, "The voice is not playing. Say this aloud yourself.") : null),
        h("div", { class: "tbtns" },
          (p.method === "partner" || c.format === "paper") && asking ? modeSelect() : null,
          step.phase === "practice" ? tbtn("\u21e5", "Skip practice", () => { calm(); c.checkDone = true; c.i = c.steps.findIndex(x => x.kind === "check"); S.next(st); fresh(); draw(); }) : null,
          nav ? (function () { const b = tbtn("\u25c0", "Back", back); if (S.prevIndex(st) < 0) b.disabled = true; return b; })() : null,
          g && !busy ? tbtn("\u21bb", "Read again", readAgain) : null,
          main,
          nextToo ? tbtn("\u25b6", "Next", passOn) : null,
          g && !busy && !wait && step.phase === "practice" && itemOf(step) ? tbtn("?", "Ask again", () => { ui.doneAt = null; ask(); }) : null,
          scored ? press(h("button", { class: "tbtn" + (ui.assist ? " on" : ""), "aria-pressed": ui.assist ? "true" : "false" }, h("span", { class: "gl" }, "\u270b"), "With help"), () => { ui.assist = !ui.assist; draw(); }) : null,
          scored ? tbtn("\u270e", "Add a note", () => { ui.noteLast = false; ui.modal = "note"; draw(); }) : null,
          scored ? tbtn("?", "Unclear", () => special("unclear")) : null,
          scored ? tbtn("\u2013", "No response", () => special("noresponse")) : null,
          c.lastItem && !ui.asking ? tbtn("\u21ba", "Fix the last answer", () => { ui.modal = "fix"; draw(); }) : null,
          /* after the answer, With help and a note are given through Fix the last answer */
          tbtn("\u25a0", "Stop", () => { ui.modal = "pause"; draw(); }),
          tbtn("\u2261", "More", () => { ui.drawer = true; draw(); }, "more"),
          tbtn("\u25bc", "Hide", () => { p.panel = "closed"; A.save(); draw(); }, "hide")),
        p.lock ? h("span", { class: "lockhint" }, "Child lock: hold a button to press it") : null);
    }

    /* ----- STUDENT VIEW: the teacher panel is closed. Nothing for the teacher is on screen except a small handle, which must be
       held to open the panel, and (in teacher-guided mode) two small arrows to step through the story. ----- */
    function mini(step) {
      const g = guided() && step.kind === "page", busy = ui.asking || ui.reveal;
      const open = press(h("button", { class: "minibtn handle" + (p.voice && A.audio.fail ? " alert" : ""), "aria-label": "Teacher panel. Hold to open" }, h("span", { class: "gl" }, "\u25b2"), "Teacher"), () => { p.panel = "open"; A.save(); draw(); }, 700);
      const backB = step.kind === "page" && !ui.reveal ? press(h("button", { class: "minibtn", "aria-label": "Back" }, "\u25c0"), back) : null;
      if (backB && S.prevIndex(st) < 0) backB.disabled = true;
      const go = step.kind === "cover" ? press(h("button", { class: "minibtn go", "aria-label": "Start the story" }, "\u25b6"), advance)
        : step.kind === "page" && !ui.reveal ? press(h("button", { class: "minibtn go", "aria-label": "Next" }, "\u25b6"), g && !busy ? stepOn : passOn) : null;
      if (go && ui.asking) go.disabled = true;      // a question is open: Next waits until it has an answer, Unclear or No response
      return h("div", { class: "tmini" }, backB, go, open);
    }
    /* Keys for a teacher with a keyboard: T opens and closes the teacher panel; in teacher-guided mode the right arrow goes on
       (asks the question if one is waiting, otherwise the next sentence) and the left arrow goes back. */
    function teacherKeys() {
      onKey(e => {
        if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || ui.modal || ui.drawer || ui.ended) return;
        const step = S.step(st); if (!step || step.kind === "check") return;
        if (e.key === "t" || e.key === "T") { p.panel = p.panel === "closed" ? "open" : "closed"; A.save(); draw(); }
        else if (guided() && e.key === "ArrowRight") { e.preventDefault(); if (!ui.asking) stepOn(); }
        else if (guided() && e.key === "ArrowLeft") { e.preventDefault(); back(); }
      });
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
          h("section", null, h("h4", null, "Who moves the story on"),
            seg([[true, "Teacher"], [false, "Automatic"]], !!p.guided, v => { p.guided = v; ui.paused = false; A.save(); draw(); }),
            h("p", { class: "hint" }, p.guided ? "You press Next: it asks the question, and after the answer it goes on. Nothing moves on by itself, and Back shows the sentence before." : "The story plays by itself: after each sentence a question pops up. You can pause at any moment.")),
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
          h("section", null, h("h4", null, "On screen or on paper"),
            seg([["screen", "On this screen"], ["paper", "On paper (you record)"]], c.format, v => { c.format = v; c.mode = null; A.save(); draw(); }),
            h("p", { class: "hint" }, "On paper, the student answers on the printed strips and you tap what they chose.")),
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
        const last = ui.noteLast && !ui.ended && c.lastItem ? A.itemById(c.lastItem) : null;      // opened from the bar after an answer: the note goes with that answer
        const shut = () => { ui.noteLast = false; close(); };
        body = [h("h3", null, "Add a note"),
          h("p", { class: "hint" }, last ? "Saved with the last answer (" + A.TASKS[last.task].name.toLowerCase() + ": " + last.target + ") and shown with the results." : item && ui.asking ? "Saved with this question (" + item.target + ") and shown with the results." : "Saved with today's results."),
          h("div", { class: "chips" }, A.NOTE_CHIPS.map(t => h("button", { class: "chip", onclick: () => { ta.value = (ta.value ? ta.value.replace(/\s*$/, "") + ". " : "") + t; ta.focus(); } }, t))),
          h("label", { for: "note-text", class: "vh" }, "Note"), ta,
          h("div", { class: "drow end" }, h("button", { class: "btn", onclick: shut }, "Cancel"),
            h("button", { class: "btn primary", onclick: () => { if (ta.value.trim()) S.note(st, ta.value.trim(), last ? last.id : item && ui.asking ? item.id : null); shut(); } }, "Save note"))];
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
        /* nothing is saved until Done: the teacher ticks what applies (one answer, With help, a note), can untick any of it, then presses Done */
        const was = rec.chosen || rec.status;
        if (!ui.fix || ui.fix.id !== item.id) ui.fix = { id: item.id, v: was, help: (rec.flags || []).indexOf("assisted") >= 0, note: false, text: "" };
        const d = ui.fix, shutFix = () => { ui.fix = null; close(); };
        const pick = v => () => { d.v = d.v === v ? null : v; draw(); };
        const mark = v => (d.v === v ? { outline: "4px solid var(--grape)", outlineOffset: "2px" } : null);
        const fixNote = h("textarea", { rows: 3, "aria-label": "Note", placeholder: "A note for this answer", oninput: e => { d.text = e.target.value; } }); fixNote.value = d.text;
        const doneFix = () => { if (d.v && d.v !== was) S.fix(st, item.id, d.v); S.help(st, item.id, !!d.help); if (d.note && d.text.trim()) S.note(st, d.text.trim(), item.id); shutFix(); };
        body = [h("h3", null, "Fix the last answer"),
          h("p", null, A.TASKS[item.task].name + ". The answer was ", h("b", null, item.target), ". Recorded: ", h("b", null, rec.chosen || A.STATUS[rec.status].label), ". Choose what the student meant. The first answer is kept in the record."),
          h("div", { class: "fixrow" }, opts.map(o => h("button", { class: "choice small", "aria-pressed": d.v === o ? "true" : "false", style: mark(o), onclick: pick(o) }, face(item, o)))),
          h("div", { class: "drow" }, h("button", { class: "btn" + (d.v === "unclear" ? " primary" : ""), "aria-pressed": d.v === "unclear" ? "true" : "false", onclick: pick("unclear") }, "Unclear"), h("button", { class: "btn" + (d.v === "noresponse" ? " primary" : ""), "aria-pressed": d.v === "noresponse" ? "true" : "false", onclick: pick("noresponse") }, "No response")),
          /* after an answer these two live only here: mark the last answer as helped, or write a note that is saved with it */
          (function () { const now = d.v || rec.status, none = now === "unclear" || now === "noresponse", helped = d.help && !none;
            return h("div", { class: "drow" },
              h("button", { class: "btn" + (helped ? " primary" : ""), "aria-pressed": helped ? "true" : "false", disabled: none, onclick: () => { d.help = !helped; draw(); } }, "\u270b With help" + (helped ? ": on" : "")),
              h("button", { class: "btn" + (d.note ? " primary" : ""), "aria-pressed": d.note ? "true" : "false", onclick: () => { d.note = !d.note; draw(); } }, "\u270e Add a note")); })(),
          d.note ? fixNote : null,
          h("p", { class: "hint" }, "Tick everything that applies, press again to untick, then press Done."),
          h("div", { class: "drow end" }, h("button", { class: "btn", onclick: shutFix }, "Cancel"), h("button", { class: "btn primary", onclick: doneFix }, "Done"))];
      } else {
        const sw2 = (label, fn, note) => h("button", { class: "btn big", onclick: () => { fn(); S.note(st, note); A.save(); close(); } }, label);
        body = [h("h3", null, "This method is not working"),
          h("p", null, A.HELP.methodFailing),
          h("div", { class: "stack" },
            sw2("Switch to Teacher records", () => { p.method = "partner"; c.mode = null; }, "Response method was not working. Switched to teacher-recorded answers."),
            sw2("Switch to paper", () => { c.format = "paper"; c.mode = null; }, "Response method was not working. Switched to paper."),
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
          if (p.sounds) A.audio.fx("tada");
          if (p.voice) later(() => A.audio.speak(J.goal + " You did it, " + st.name + "!"), 1300);
        }
      }
      const e = ui.ended, party = p.reward !== "none" && !p.simple;
      const confetti = party ? h("div", { class: "confetti", "aria-hidden": "true" }, Array.from({ length: 36 }, (_, i) => h("i", { style: { left: (i * 37 % 100) + "%", background: COLORS[i % COLORS.length], animationDelay: (i % 9) * 0.14 + "s" } }))) : null;
      const balloons = party ? h("div", { class: "balloons", "aria-hidden": "true" }, [8, 22, 78, 92].map((x, i) => h("i", { style: { left: x + "%", background: COLORS[(i + 1) % COLORS.length], animationDelay: i * 0.5 + "s" } }))) : null;
      /* the end of the story: everyone is at the party, with the things from the wagon */
      const kindOf = g => (J.kinds || {})[g] || "carry", crew = J.gifts.filter(g => kindOf(g) === "ride" && g !== J.friend).concat([J.hero, J.friend]);
      const friends = party ? h("div", { class: "friends", "aria-hidden": "true" }, crew.map((n, i) => h("span", { class: "friend", style: { animationDelay: i * 0.15 + "s" } }, A.buddy({ pic: n }) ? h("span", { class: "buddyfig party", html: A.buddy({ pic: n }) }) : A.pic(n), h("span", { class: "cap" }, n))),
        /* the child is at the party too: their own avatar dances with the friends */
        A.avatar ? h("span", { class: "friend me", style: { animationDelay: crew.length * 0.15 + "s" } }, st.avatar && st.avatar.pic ? h("span", { class: "buddyfig party", html: A.buddy(st.avatar) }) : A.avatar(st, "party"), h("span", { class: "cap" }, st.name)) : null) : null;
      return h("div", { class: "endcard" + (party ? " party" : "") }, confetti, balloons,
        h("h2", { class: "alldone" }, party ? J.goal : "The end"),
        friends,
        !p.simple ? h("div", { class: "stickbook", "aria-label": "In the wagon" }, J.gifts.filter(g => kindOf(g) === "carry" || kindOf(g) === "wear").map((g, i) => h("span", { class: "bigsticker", style: { animationDelay: (0.6 + i * 0.25) + "s" } }, A.pic(g)))) : null,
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
