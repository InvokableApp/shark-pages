/* mlm/mlm-remedy-style/mlm-remedy-style-reel/quiz.js (Marketing Shark | MLM). Written by quiz/pages.mjs; the moves are mlm-swap-quiz's quiz.js, plus the scoring.
 * Each answer counts for one style; most counts wins, a tie goes to the latest answer among the tied. Sent with the form: the six answers,
 * mlm_remedy_style (the key the endings route on), mlm_remedy_result (its plain name), mlm_remedy_first (the first thing to try) and mlm_remedy_page (its step), for the emails and alerts. */
(function () {
  var root = document.querySelector(".rl-rq");
  if (!root) return;
  var NAMES = {"tea":["start with a warm cup","fresh ginger tea after a big meal"],"bath":["start with a warm soak","a warm bath or shower 1 to 2 hours before bed"],"garden":["start with a pot of herbs","a pot of mint by the door"],"kitchen":["start in the kitchen cupboard","compare two cans for salt"]}, PAGE = {"tea":"cup","bath":"soak","garden":"herbs","kitchen":"cupboard"}, ORDER = ["tea","bath","garden","kitchen"];
  var track = root.querySelector(".rl-track");
  var screens = [].slice.call(root.querySelectorAll(".rl-p"));
  var qs = screens.filter(function (s) { return s.hasAttribute("data-qz"); });
  var ready = root.querySelector("[data-qz-ready]");
  var answers = window.__pfExtra = {}, styles = {};
  var START = "👉 Start the quiz", SEE = "👉 Show me my result";
  var on = 0;
  qs.forEach(function (s, i) { var e = s.querySelector("[data-qz-count]"); if (e) e.textContent = "Question " + (i + 1) + " of " + qs.length; });
  function to(s) { if (s) track.scrollTo({ top: s.offsetTop, behavior: "smooth" }); }
  function missing() { for (var i = 0; i < qs.length; i++) if (!answers[qs[i].getAttribute("data-qz")]) return qs[i]; return null; }
  function score() {
    var n = {}, best = 0, tied = [];
    qs.forEach(function (s) { var k = styles[s.getAttribute("data-qz")]; if (k) n[k] = (n[k] || 0) + 1; });
    ORDER.forEach(function (k) { if ((n[k] || 0) > best) best = n[k]; });
    if (!best) return;
    ORDER.forEach(function (k) { if (n[k] === best) tied.push(k); });
    var win = tied[0];
    for (var i = qs.length - 1; i >= 0; i--) { var k = styles[qs[i].getAttribute("data-qz")]; if (k && tied.indexOf(k) > -1) { win = k; break; } }
    answers.mlm_remedy_style = win; answers.mlm_remedy_result = NAMES[win][0]; answers.mlm_remedy_first = NAMES[win][1]; answers.mlm_remedy_page = PAGE[win];
  }
  function holds(c) {
    var v = answers[c.field] == null ? "" : String(answers[c.field]), want = String(c.value == null ? "" : c.value);
    if (c.op === "neq") return v !== want;
    if (c.op === "contains") return v.toLowerCase().indexOf(want.toLowerCase()) > -1;
    return v === want;
  }
  function route() {
    score();
    var cfg = window.__PF__, ends = cfg && cfg.form && cfg.form.endings;
    if (!ends || !ends.length) { try { ends = JSON.parse((document.getElementById("mlm-remedy-endings") || {}).textContent || "[]"); } catch (x) { ends = []; } }
    if (!cfg || !ends || !ends.length) return;
    if (cfg.__skDefault === undefined) cfg.__skDefault = cfg.next;
    var hit = null;
    for (var i = 0; i < ends.length && !hit; i++) if ((ends[i].when || []).every(holds) && /^\/[a-z0-9][a-z0-9\/_-]*$/i.test(ends[i].to || "")) hit = ends[i];
    cfg.next = hit ? hit.to : cfg.__skDefault;
  }
  root.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".qz-opts button");
    if (!b) return;
    var sec = b.closest(".rl-p"), key = sec.getAttribute("data-qz");
    [].forEach.call(sec.querySelectorAll(".qz-opts button"), function (x) { x.classList.toggle("is-picked", x === b); });
    answers[key] = b.getAttribute("data-v"); styles[key] = b.getAttribute("data-s");
    route();
    var i = screens.indexOf(sec) + 1;
    setTimeout(function () { to(screens[i]); }, 260);
  });
  function label(t) {
    var d = document.querySelector(".pfn-dock .pfn-txt b"); if (d && d.textContent !== t) d.textContent = t;
    var c = root.querySelector(".rl-cta"); if (c && c.textContent !== t) c.textContent = t;
  }
  function mark(i) { on = i; var s = screens[i]; root.classList.toggle("qz-in-q", s.hasAttribute("data-qz")); label(s === ready ? SEE : START); }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) mark(screens.indexOf(e.target)); }); }, { root: track, threshold: 0.6 });
  screens.forEach(function (s) { io.observe(s); });
  // the dock and the computer's button, before the platform's form sees the tap: unanswered questions first
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".pfn-dock, .rl-rq .rl-cta");
    if (!t) return;
    var gap = missing();
    if (screens[on] === ready && !gap) { route(); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    to(gap || qs[0]);
  }, true);
  var tries = 0;
  (function hook() { if (!document.querySelector(".pfn-dock")) { if (tries++ < 40) setTimeout(hook, 250); return; } mark(on); })();
})();
