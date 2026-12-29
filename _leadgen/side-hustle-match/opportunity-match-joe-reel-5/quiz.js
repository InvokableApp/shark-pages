/* _leadgen/side-hustle-match/opportunity-match-joe-reel-5/quiz.js (Joe 2026-12-20): reel-3's, plus "Does your spouse work?" for a
 * married lead who didn't pick "Not me, but my spouse is" (that pick answers it itself), and the household wording whenever the
 * spouse works. See block.html.
 * reel-3's notes: reel-2's, plus the household question and "We earn" for a
 * working spouse, and no browser Lead when the platform answers meta_lead: false (Joe 2026-12-18; see block.html).
 * reel-2's notes: Joe's opportunity match in his look (see block.html). Same as opportunity-match-reel's, plus his progress bar.
 * The questions are the side hustle match quiz's, with Joe's branching (single hides "Not me, but my spouse is"; "Yes, I
 * am" asks the job and words the hours question for someone with a job; over $100k skips "ready to invest"). New:
 *   - every question needs an answer: the reel can't be swiped past the first one still open (Joe, recording 0:09);
 *   - the path question ("Opportunity path", the routing) goes straight to the match screen;
 *   - the match screen ticks its three steps, then "See my match" opens Joe's form, one box at a time;
 *   - the form posts to the platform's /_submit itself (with the bot check, the answers and the page's path), fires the
 *     Meta Lead with the server's event id, then types Joe's thank-you and shows the button to the page it answered with.
 * The answers are keyed by readable names, so a rep's lead page shows them as they are. */
(function () {
  var root = document.querySelector(".rl-match");
  if (!root) return;
  var track = root.querySelector(".rl-track");
  var screens = [].slice.call(root.querySelectorAll(".rl-p"));
  var answers = window.__pfExtra = {};
  var flags = { employed: false, single: false, high: false, spouse: false, spouseWorks: false, autoSpouse: false };
  var SPOUSE = "Spouse works", SPOUSE_YES = "Yes, my spouse works";
  var cfg = window.__PF__ || {};

  // shown: hidden by a branch (data-qz-if), not by the floor below.
  function shown(s) { return !s.hidden || s.hasAttribute("data-qz-wait"); }
  function apply() {
    screens.forEach(function (s) {
      if (s.hasAttribute("data-qz-wait")) { s.removeAttribute("data-qz-wait"); s.hidden = false; }
      var c = s.getAttribute("data-qz-if");
      if (c === "employed") s.hidden = !flags.employed;
      if (c === "not-high") s.hidden = flags.high;
      // married, employment answered, and not "Not me, but my spouse is" (which answers it)
      if (c === "ask-spouse") s.hidden = flags.single || flags.spouse || !answers["Which best describes you"] || !answers["Currently employed"];
    });
    var sp = root.querySelector("[data-qz-spouse]"); if (sp) sp.hidden = flags.single;
    var h = root.querySelector("[data-qz-hours-employed]");
    if (h) { if (!h.dataset.other) h.dataset.other = h.textContent; h.textContent = flags.employed ? h.getAttribute("data-qz-hours-employed") : h.dataset.other; }
    // THE HOUSEHOLD (Joe, 2026-12-18): their spouse works, so the income asked is the household's, and its answers say "We earn".
    var hh = root.querySelector("[data-qz-household]");
    if (hh) { if (!hh.dataset.own) hh.dataset.own = hh.textContent; hh.textContent = flags.spouseWorks ? hh.getAttribute("data-qz-household") : hh.dataset.own; }
    [].forEach.call(root.querySelectorAll('[data-qz="Current income"] .qz-opts button span'), function (sp) {
      if (!sp.dataset.own) sp.dataset.own = sp.textContent;
      sp.textContent = flags.spouseWorks ? sp.dataset.own.replace(/^I earn/, "We earn") : sp.dataset.own;
    });
    var qs = screens.filter(function (s) { return s.hasAttribute("data-qz") && shown(s); });
    qs.forEach(function (s, i) {
      var e = s.querySelector("[data-qz-count]"); if (e) e.textContent = "Question " + (i + 1) + " of " + qs.length;
      // JOE'S PROGRESS BAR (his question 8 design): above the eyebrow, filled to this question, "n/N" beside it.
      var bar = s.querySelector(".qz-prog");
      if (!bar) { bar = document.createElement("div"); bar.className = "qz-prog"; bar.setAttribute("aria-hidden", "true");
        bar.innerHTML = "<span class=\"qz-prog-t\"><i></i></span><b></b>"; s.querySelector(".rl-in").insertBefore(bar, s.querySelector(".rl-in").firstChild); }
      bar.querySelector("i").style.width = Math.round((i + 1) / qs.length * 100) + "%";
      bar.querySelector("b").textContent = (i + 1) + "/" + qs.length;
    });
    /* NOTHING PAST AN OPEN QUESTION (Joe, 2026-12-16 doc: "users can scroll past this page ... they need to click and make
     * a selection"): the screens after the first question still open are hidden until it is answered, so there is nothing
     * to scroll to; before, the reel let the next screen show and then pulled it back. */
    var g = gate(), past = false;
    screens.forEach(function (s) {
      if (past && !s.hidden) { s.hidden = true; s.setAttribute("data-qz-wait", ""); }
      if (s === g) past = true;
    });
    var dots = [].slice.call(root.querySelectorAll(".rl-dots button"));
    dots.forEach(function (d, i) { if (screens[i]) d.hidden = screens[i].hidden; });
  }
  function goTo(s) { if (s) track.scrollTo({ top: s.offsetTop, behavior: "smooth" }); }
  function next(from) {
    var i = screens.indexOf(from) + 1;
    while (screens[i] && screens[i].hidden) i++;
    goTo(screens[i]);
  }

  /* EVERY QUESTION NEEDS AN ANSWER (Joe, 2026-12-14: "we have to make these required ... some of you can just kind of
   * breeze through"). The first question still open is a floor the reel can't be scrolled past, by a swipe, the dots,
   * the arrows or the keys: it is put back there. */
  function gate() {
    for (var i = 0; i < screens.length; i++) {
      var s = screens[i];
      if (!s.hasAttribute("data-qz") || !shown(s)) continue;
      if (!answers[s.getAttribute("data-qz")]) return s;
    }
    return null;
  }
  var holding = false;
  track.addEventListener("scroll", function () {
    var g = gate();
    if (!g || holding) return;
    if (track.scrollTop > g.offsetTop + 12) {
      holding = true;
      track.scrollTo({ top: g.offsetTop, behavior: "smooth" });
      setTimeout(function () { holding = false; }, 450);
    }
  }, { passive: true });

  root.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button");
    if (!b || b.disabled) return;
    var sec = b.closest(".rl-p");
    if (!sec) return;
    if (b.hasAttribute("data-qz-see")) { openForm(); return; }
    if (b.hasAttribute("data-qz-next")) {
      var t = sec.querySelector(".qz-text input");
      if (t && t.value.trim()) answers[sec.getAttribute("data-qz")] = t.value.trim().slice(0, 200);
      if (t && !t.value.trim()) return;
      apply(); next(sec); return;
    }
    if (!b.closest(".qz-opts")) return;
    var key = sec.getAttribute("data-qz");
    [].forEach.call(sec.querySelectorAll(".qz-opts button"), function (x) { x.classList.toggle("is-picked", x === b); });
    var title = b.querySelector(".qz-path-h b");
    answers[key] = (title || b).textContent.replace(/\s+/g, " ").trim();
    if (key === "Which best describes you") flags.single = b.hasAttribute("data-qz-single");
    if (key === "Currently employed") { flags.employed = b.hasAttribute("data-qz-employed"); flags.spouse = b.hasAttribute("data-qz-spouse"); }
    if (key === "Current income") flags.high = b.hasAttribute("data-qz-high");
    if (key === "Currently employed" && !flags.employed) delete answers["What they do for work"];
    if (key === "Current income" && flags.high) delete answers["Ready to invest"];
    // THE SPOUSE (Joe 2026-12-20): every married lead's page says whether the spouse works. "Not me, but my spouse is"
    // answers it by itself; single has no spouse; otherwise "Does your spouse work?" asks.
    var wasWorks = flags.spouseWorks;
    if (key === SPOUSE) flags.autoSpouse = false;
    if (key === "Which best describes you" || key === "Currently employed") {
      if (flags.single) { delete answers[SPOUSE]; flags.autoSpouse = false; }
      else if (flags.spouse) { answers[SPOUSE] = SPOUSE_YES; flags.autoSpouse = true; }
      else if (flags.autoSpouse) { delete answers[SPOUSE]; flags.autoSpouse = false; }
    }
    flags.spouseWorks = !flags.single && answers[SPOUSE] === SPOUSE_YES;
    // the household changed after the income was answered: its words change, so it is asked again
    if (wasWorks !== flags.spouseWorks && answers["Current income"]) {
      delete answers["Current income"]; flags.high = false;
      [].forEach.call(root.querySelectorAll('[data-qz="Current income"] .qz-opts button'), function (x) { x.classList.remove("is-picked"); });
    }
    apply();
    setTimeout(function () { next(sec); }, 260);
  });
  // The job box: Next waits for an answer; Enter moves on, as Next does.
  [].forEach.call(root.querySelectorAll(".qz-text input"), function (inp) {
    var btn = inp.parentNode.querySelector("[data-qz-next]");
    inp.addEventListener("input", function () {
      btn.disabled = !inp.value.trim();
      var key = inp.closest(".rl-p").getAttribute("data-qz");
      if (inp.value.trim()) answers[key] = inp.value.trim().slice(0, 200); else delete answers[key];
    });
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (!btn.disabled) { inp.blur(); btn.click(); } } });
  });

  /* THE MATCH SCREEN: when it comes on, the three steps tick a second apart and the ring fills; then the button. */
  var match = root.querySelector(".qz-match");
  var ran = false;
  function runMatch() {
    if (ran) return; ran = true;
    if (match.querySelector(".qz-b-stage")) return runOptionB();
    var lis = [].slice.call(match.querySelectorAll(".qz-ticks li")), n = 0;
    lis[0].classList.add("is-active");
    var t = setInterval(function () {
      n++;
      lis.forEach(function (li, i) { li.classList.toggle("is-done", i < n); li.classList.toggle("is-active", i === n); });
      match.style.setProperty("--qz-ring", String(Math.min(n, 3) / 3));
      if (n >= 3) { clearInterval(t); setTimeout(function () { match.classList.add("is-ready"); }, 700); }
    }, 1000);
  }

  /* JOE'S "OPTION B" (2026-12-18, block.html section 12): about 11 seconds. 1. their answers type in, each with a check;
   * 2. the grid lights in waves; 3. six cards pulse, one glows, "Match found"; 4. the brand card fills. Then every row is
   * ticked, the line under the heading says it's ready, and "See my match" shows. Reduced motion: the end, at once. */
  function runOptionB() {
    var P = [].slice.call(match.querySelectorAll(".qz-b-p")), R = [].slice.call(match.querySelectorAll(".qz-b-rows li"));
    var sub = match.querySelector(".qz-b-sub");
    [].forEach.call(match.querySelectorAll(".qz-b-grid i"), function (c, i) { c.style.setProperty("--c", i % 10); c.style.setProperty("--r", Math.floor(i / 10)); });
    [].forEach.call(match.querySelectorAll(".qz-b-cards i"), function (c, i) { c.style.setProperty("--n", i); });
    // Each line shows the answer as they saw it (the picked button's words), else the saved one.
    var lines = [].slice.call(match.querySelectorAll(".qz-b-p1 li")).map(function (li) {
      var q = li.getAttribute("data-qz-from"), b = root.querySelector('[data-qz="' + q + '"] .qz-opts button.is-picked');
      return { li: li, v: li.querySelector(".qz-b-v"), text: ((b && b.textContent) || answers[q] || "").replace(/\s+/g, " ").trim() };
    });
    function phase(i) { P.forEach(function (p, k) { p.classList.toggle("is-on", k === i); }); }
    function row(i, state) { if (R[i]) { R[i].classList.remove("is-active"); R[i].classList.add(state); } }
    function found() { var r = R[2]; if (r && r.getAttribute("data-qz-done")) r.textContent = r.getAttribute("data-qz-done"); if (r) r.classList.add("is-found"); }
    function end() {
      P.forEach(function (p, k) { p.classList.toggle("is-on", k === P.length - 1); });
      P[2] && P[2].classList.add("is-won");
      lines.forEach(function (l) { l.v.textContent = l.text; l.li.classList.add("is-done"); });
      R.forEach(function (r, i) { r.classList.remove("is-active"); r.classList.add("is-done"); });
      found();
      if (sub && sub.getAttribute("data-qz-done")) sub.textContent = sub.getAttribute("data-qz-done");
      match.classList.add("is-ready");
    }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return end();
    var at = 0;
    function later(ms, fn) { at += ms; setTimeout(fn, at); }
    // 1. Analyzing: each answer types in (about 3 seconds in all), then its check.
    phase(0); R[0] && R[0].classList.add("is-active");
    lines.forEach(function (l) {
      var chars = Array.from(l.text), step = Math.max(12, Math.min(28, 700 / Math.max(chars.length, 1)));
      later(250, function () {
        var k = 0, t = setInterval(function () { l.v.textContent += chars[k++] || ""; if (k >= chars.length) { clearInterval(t); l.li.classList.add("is-done"); } }, step);
      });
      at += chars.length * step;
    });
    later(450, function () { row(0, "is-done"); phase(1); R[1] && R[1].classList.add("is-active"); });   // 2. Scanning
    later(2400, function () { row(1, "is-done"); phase(2); R[2] && R[2].classList.add("is-active"); });  // 3. Matching
    later(1700, function () { P[2] && P[2].classList.add("is-won"); });
    later(700, function () { row(2, "is-done"); found(); phase(3); R[3] && R[3].classList.add("is-active"); });   // 4. Fetching
    later(2500, function () { end(); });
  }
  if (match) new MutationObserver(function () { if (match.classList.contains("is-on")) runMatch(); })
    .observe(match, { attributes: true, attributeFilter: ["class"] });

  /* JOE'S FORM: name, then email, then phone, then the consent line and the button, each when the one before is filled. */
  var ov = root.querySelector(".qz-ov"), form = ov.querySelector(".qz-form"), sent = ov.querySelector(".qz-sent");
  var f = { first_name: form.elements.first_name, email: form.elements.email, phone: form.elements.phone };
  var EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i;
  // "Terms of Use" and "Privacy Policy" in the consent line open the page's own /terms and /privacy, as the platform form does.
  (function consentLine() {
    var span = ov.querySelector(".qz-consent-t"), text = String(cfg.consent || "");
    text.split(/(Terms of Use|Privacy Policy)/).forEach(function (s) {
      if (!s) return;
      if (s === "Terms of Use" || s === "Privacy Policy") {
        var a = document.createElement("a"); a.href = s === "Terms of Use" ? "/terms" : "/privacy"; a.target = "_blank"; a.rel = "noopener"; a.textContent = s;
        span.appendChild(a);
      } else span.appendChild(document.createTextNode(s));
    });
    // No consent line on the page: no box to tick (and none is sent).
    if (!text) ov.querySelector(".qz-consent").remove();
  })();
  function reveal() {
    var okName = f.first_name.value.trim().length >= 2;
    var okEmail = okName && EMAIL.test(f.email.value.trim());
    var okPhone = okEmail && f.phone.value.replace(/\D/g, "").length >= 10;
    show("email", okName); show("phone", okEmail); show("consent", okPhone);
  }
  function show(step, on) {
    [].forEach.call(form.querySelectorAll('[data-qz-step="' + step + '"]'), function (el) {
      if (on && el.hidden) { el.hidden = false; el.classList.add("qz-rise"); }
    });
  }
  form.addEventListener("input", reveal);
  function openForm() {
    ov.hidden = false; document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { ov.classList.add("is-open"); });
    setTimeout(function () { try { f.first_name.focus({ preventScroll: true }); } catch (e) {} }, 350);
  }
  function closeForm() { ov.classList.remove("is-open"); document.body.style.overflow = ""; setTimeout(function () { ov.hidden = true; }, 250); }
  ov.querySelector("[data-qz-close]").addEventListener("click", closeForm);
  ov.addEventListener("click", function (e) { if (e.target === ov) closeForm(); });

  function tz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } }
  form.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    var btn = form.querySelector(".qz-go-btn"), err = form.querySelector(".qz-err");
    err.textContent = "";
    btn.disabled = true; var label = btn.textContent; btn.textContent = "Sending...";
    try {
      var token = window.__pfGuard ? await window.__pfGuard.token(btn.parentNode) : "";
      var box = form.elements.consent_sms;
      var data = { full_name: f.first_name.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(),
        consent_sms: box && box.checked ? "on" : "", path: location.pathname, tz: tz() };
      if (token) data.cf_token = token;
      var r = await fetch("/_submit", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.assign({}, answers, data)) });
      var j = await r.json();
      if (!j.ok) throw new Error(j.error || "Something went wrong. Please try again.");
      // The Lead, with the id the server answered with (the same as the platform form's fireLead).
      // No Lead the campaign's rule stops (route_by.no_lead): the server sent none, and the browser sends none either.
      var px = j.meta_lead === false ? {} : (cfg.pixels || {});
      try { if (px.meta && window.fbq) window.fbq("track", "Lead", {}, j.meta_event_id ? { eventID: j.meta_event_id } : undefined); } catch (e) {}
      try { if (px.tiktok && window.ttq) window.ttq.track("SubmitForm"); } catch (e) {}
      try { if (window.gtag && (px.ga4 || px.google_ads)) window.gtag("event", "generate_lead"); } catch (e) {}
      thanks(data.full_name, j.go, !!j.emailed);
    } catch (e) {
      err.textContent = e.message || "Something went wrong. Please try again.";
      btn.disabled = false; btn.textContent = label;
    }
  });

  /* JOE'S THANK-YOU, typed out. "We've emailed you" only when a rep's follow-up really started (the server says emailed);
   * the button only when there is a page to go to. */
  function thanks(name, go, emailed) {
    var raw = String(name || "").split(/\s+/)[0] || "";
    var first = raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "Great news";
    var page = go && !/^\/thanks\b/.test(go) ? go : "";
    var parts = [
      [emailed ? first + ", we’ve emailed you the opportunity info. If you don’t see it, check your spam folder.\n\n"
               : first + ", your match is ready.\n\n", false],
    ];
    if (page) {
      parts.push([(emailed ? "You can also view" : "You can view") + " a one-pager with short videos that explain the opportunity we recommend.", true]);
      parts.push(["\n\nJust click below to view it now. 👇", false]);
    } else parts.push(["Someone will reach out to you about the opportunity we recommend.", true]);
    form.hidden = true; sent.hidden = false;
    var p = sent.querySelector(".qz-typed"), view = sent.querySelector(".qz-view");
    if (page) view.href = page;
    var nodes = parts.map(function (x) { var el = document.createElement(x[1] ? "strong" : "span"); p.appendChild(el); return el; });
    var all = parts.map(function (x) { return Array.from(x[0]); }), k = 0, at = 0;
    var t = setInterval(function () {
      if (k >= all.length) { clearInterval(t); p.classList.add("is-typed"); if (page) { view.hidden = false; view.classList.add("qz-rise"); } return; }
      nodes[k].textContent += all[k][at++] || "";
      if (at >= all[k].length) { k++; at = 0; }
    }, 24);
  }

  apply();
})();
