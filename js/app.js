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
