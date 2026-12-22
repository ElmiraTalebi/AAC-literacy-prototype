/* APP: moves between pages and applies the student's display settings to the assessment screen. */
(function () {
  const A = window.AAC;
  A.route = { view: "home", student: null };
  A.hist = [];          // the pages visited before this one, for the Back arrow in the top bar
  A.onLeave = null;

  A.applyProfile = function (st) {
    const app = document.getElementById("app");
    const p = st && A.route.view === "session" ? st.profile : null;
    app.className = "app view-" + A.route.view + (p ? (p.contrast ? " hc" : "") + (p.simple ? " simple" : "") + " ts-" + p.textSize + (p.animations ? "" : " noanim") : "");
  };

  A.go = function (view, params) {
    if (A.onLeave) { A.onLeave(); A.onLeave = null; }
    if (!A.backing && A.route.view !== view && A.route.view !== "session") { A.hist.push({ view: A.route.view, student: A.route.student }); if (A.hist.length > 40) A.hist.shift(); }
    A.route = Object.assign({}, A.route, { view: view }, params || {});
    const root = document.getElementById("app");
    A.applyProfile(A.cur());
    root.replaceChildren();
    A.views[view](root);
    window.scrollTo(0, 0);
  };

  /* Back arrow: the page that was open before this one (an assessment in progress is never returned to) */
  A.back = function () { const p = A.hist.pop(); if (!p) return; A.backing = true; try { A.go(p.view, { student: p.student }); } finally { A.backing = false; } };

  A.go("home");
})();

/* ALWAYS THE NEWEST VERSION. A website keeps the start page in the browser's memory for a while, so after an update the browser
   may go on showing the version before. On the website (not inside Claude) this asks the site which version is the newest,
   and reloads the page once if the one on screen is older. */
(function () {
  try {
    if (!/^https?:$/.test(location.protocol) || !/github\.io$/.test(location.hostname)) return;
    const mine = (Array.from(document.scripts).map(function (s) { return (/[?&]v=([0-9a-z]+)/.exec(s.src) || [])[1]; }).filter(Boolean)[0]) || "";
    window.AAC.version = mine;
    /* asked when the page opens, when you come back to its window, and once a minute; never in the middle of a story */
    const look = function () {
      if (window.AAC.route && window.AAC.route.view === "session") return;
      fetch(location.pathname + "?check=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (t) {
        const newest = (/[?&]v=([0-9a-z]+)/.exec(t) || [])[1];
        if (!newest || newest === mine) return;
        if (window.AAC.route && window.AAC.route.view === "session") return;
        let tried = ""; try { tried = sessionStorage.getItem("aac-reloaded-for") || ""; sessionStorage.setItem("aac-reloaded-for", newest); } catch (e) {}
        if (tried !== newest) location.replace(location.pathname + "?v=" + newest + location.hash);
      }).catch(function () {});
    };
    look(); setInterval(look, 60000);
    window.addEventListener("focus", look); document.addEventListener("visibilitychange", function () { if (!document.hidden) look(); });
  } catch (e) {}
})();
