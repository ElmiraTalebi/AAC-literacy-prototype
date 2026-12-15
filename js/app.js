/* APP: moves between pages and applies the student's display settings to the assessment screen. */
(function () {
  const A = window.AAC;
  A.route = { view: "home", student: null };
  A.onLeave = null;

  A.applyProfile = function (st) {
    const app = document.getElementById("app");
    const p = st && A.route.view === "session" ? st.profile : null;
    app.className = "app view-" + A.route.view + (p ? (p.contrast ? " hc" : "") + (p.simple ? " simple" : "") + " ts-" + p.textSize + (p.animations ? "" : " noanim") : "");
  };

  A.go = function (view, params) {
    if (A.onLeave) { A.onLeave(); A.onLeave = null; }
    A.route = Object.assign({}, A.route, { view: view }, params || {});
    const root = document.getElementById("app");
    A.applyProfile(A.cur());
    root.replaceChildren();
    A.views[view](root);
    window.scrollTo(0, 0);
  };

  A.go("home");
})();
