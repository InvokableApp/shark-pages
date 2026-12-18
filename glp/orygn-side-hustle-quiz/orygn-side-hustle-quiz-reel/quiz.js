/* glp/orygn-side-hustle-quiz/orygn-side-hustle-quiz-reel/quiz.js: the ORYGN-only side hustle quiz on a GLP rep's site (see
 * block.html; Joe's doc 2026-12-18). The lead router's opportunity-match-joe-reel-2 quiz.js with: no path question; the spouse
 * answer words the income question for the household; the Meta Lead only for a lead Joe wants sent (the platform's
 * steps.no_lead rule answers meta_lead: false otherwise, and no browser pixel fires); his thank-you, the button to the rep's one-pager.
 * Below, the lead router quiz's own notes.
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
  // The old survey's field for each question (see the submit below).
  var OLD = { "Which best describes you": "parent_status", "Currently employed": "employment", "What they do for work": "occupation",
    "Hours a week": "time_per_week", "Main goal": "income_goal", "Target income in 90 days": "target_income", "Current income": "household_income" };
  if (!root) return;
  var track = root.querySelector(".rl-track");
  var screens = [].slice.call(root.querySelectorAll(".rl-p"));
  var answers = window.__pfExtra = {};
  var flags = { employed: false, single: false, high: false, spouse: false };
  var cfg = window.__PF__ || {};
  // THE WORDS LIVE ON THE BLOCK (data-qz-*), so block.<lang>.html carries them translated; English if one is missing.
  function word(el, k, dflt) { return (el && el.getAttribute(k)) || dflt; }

  // shown: hidden by a branch (data-qz-if), not by the floor below.
  function shown(s) { return !s.hidden || s.hasAttribute("data-qz-wait"); }
  function apply() {
    screens.forEach(function (s) {
      if (s.hasAttribute("data-qz-wait")) { s.removeAttribute("data-qz-wait"); s.hidden = false; }
      var c = s.getAttribute("data-qz-if");
      if (c === "employed") s.hidden = !flags.employed;
      if (c === "not-high") s.hidden = flags.high;
    });
    var sp = root.querySelector("[data-qz-spouse]"); if (sp) sp.hidden = flags.single;
    var h = root.querySelector("[data-qz-hours-employed]");
    if (h) { if (!h.dataset.other) h.dataset.other = h.textContent; h.textContent = flags.employed ? h.getAttribute("data-qz-hours-employed") : h.dataset.other; }
    // THE HOUSEHOLD (Joe, 2026-12-18): their spouse works, so the income asked is the household's.
    var hh = root.querySelector("[data-qz-household]");
    if (hh) { if (!hh.dataset.own) hh.dataset.own = hh.textContent; hh.textContent = flags.spouse ? hh.getAttribute("data-qz-household") : hh.dataset.own; }
    // ...and its answers say "We earn" (Joe, 2026-12-18: "yes good call on \"we\""). The server's rule knows both wordings (1611).
    [].forEach.call(root.querySelectorAll('[data-qz="Current income"] .qz-opts button span'), function (sp) {
      if (!sp.dataset.own) sp.dataset.own = sp.textContent;
      sp.textContent = flags.spouse ? (sp.getAttribute("data-qz-we") || sp.dataset.own.replace(/^I earn/, "We earn")) : sp.dataset.own;
    });
    var qs = screens.filter(function (s) { return s.hasAttribute("data-qz") && shown(s); });
    qs.forEach(function (s, i) {
      var e = s.querySelector("[data-qz-count]"); if (e) e.textContent = word(root, "data-qz-count-t", "Question {n} of {total}").replace("{n}", i + 1).replace("{total}", qs.length);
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
    // THE ENGLISH VALUE (data-qz-value), whatever language the page is in: the rep's alert, the Meta rule (steps.no_lead)
    // and the lead router read these words. The spouse's household answer is the "We earn" one.
    var val = flags.spouse && b.hasAttribute("data-qz-value-we") ? b.getAttribute("data-qz-value-we") : b.getAttribute("data-qz-value");
    answers[key] = val || (title || b).textContent.replace(/\s+/g, " ").trim();
    if (key === "Which best describes you") flags.single = b.hasAttribute("data-qz-single");
    if (key === "Currently employed") { flags.employed = b.hasAttribute("data-qz-employed"); flags.spouse = b.hasAttribute("data-qz-spouse"); }
    if (key === "Current income") { flags.high = b.hasAttribute("data-qz-high"); }
    if (key === "Currently employed" && !flags.employed) delete answers["What they do for work"];
    if (key === "Current income" && flags.high) delete answers["Ready to invest"];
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
    btn.disabled = true; var label = btn.textContent; btn.textContent = word(root, "data-qz-sending", "Sending...");
    try {
      var token = window.__pfGuard ? await window.__pfGuard.token(btn.parentNode) : "";
      var box = form.elements.consent_sms;
      var data = { full_name: f.first_name.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(),
        consent_sms: box && box.checked ? "on" : "", path: location.pathname, tz: tz() };
      if (token) data.cf_token = token;
      // THE SYSTEM'S OWN ANSWER NAMES TOO (data-qz-old on the block: GLP wfh_, Conectiv con_sh_, Nueva nueva_sh_, Beneve sh_):
      // the side hustle quiz this replaced saved its answers under those, and the rep's alert reads them ({{contact.wfh_*}},
      // automation "Side Hustle Opportunity Quiz - Survey Completed (Warm Lead)"). The question names stay as well: the
      // platform's no-Meta-Lead rule (steps.no_lead) reads "Current income" and "Currently employed".
      var pre = root.getAttribute("data-qz-old"), old = {};
      if (pre) Object.keys(OLD).forEach(function (k) { if (answers[k]) old[pre + OLD[k]] = answers[k]; });
      var r = await fetch("/_submit", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.assign({}, answers, old, data)) });
      var j = await r.json();
      if (!j.ok) throw new Error(j.error || word(root, "data-qz-fail", "Something went wrong. Please try again."));
      // The Lead, with the id the server answered with (the same as the platform form's fireLead).
      // A LEAD JOE WANTS SENT TO META (his doc, 2026-12-18): over $30k a year, or not employed but the spouse is. The platform
      // decides by the funnel step's rule (steps.no_lead) and answers meta_lead: false for anyone else, who is still the rep's
      // lead; then no browser pixel either.
      var px = j.meta_lead === false ? {} : (cfg.pixels || {});
      try { if (px.meta && window.fbq) window.fbq("track", "Lead", {}, j.meta_event_id ? { eventID: j.meta_event_id } : undefined); } catch (e) {}
      try { if (px.tiktok && window.ttq) window.ttq.track("SubmitForm"); } catch (e) {}
      try { if (window.gtag && (px.ga4 || px.google_ads)) window.gtag("event", "generate_lead"); } catch (e) {}
      // The rep's own one-pager (the button's href in block.html) unless the platform answers with a page; "we've emailed
      // you" unless it says nothing went (a rep's funnel submit doesn't say: the funnel's follow-up email starts on it).
      thanks(data.full_name, j.go || form.closest(".qz-card").querySelector(".qz-view").getAttribute("href"), j.emailed !== false);
    } catch (e) {
      err.textContent = e.message || word(root, "data-qz-fail", "Something went wrong. Please try again.");
      btn.disabled = false; btn.textContent = label;
    }
  });

  /* JOE'S THANK-YOU, typed out. "We've emailed you" only when a rep's follow-up really started (the server says emailed);
   * the button only when there is a page to go to. */
  function thanks(name, go, emailed) {
    var raw = String(name || "").split(/\s+/)[0] || "";
    var first = raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : word(sent, "data-qz-friend", "Great news");
    var page = go && !/^\/thanks\b/.test(go) ? go : "";
    // JOE'S WORDS (his screenshot, 2026-12-18 8:43 AM ET): "we've matched you with an opportunity...", the bold from
    // "opportunity" to the end of the line, then the button line and the email line. The bold line is the block's own
    // (data-qz-match on .qz-sent), so each system's copy of this quiz says its own industry; GLP\u20111 in it never breaks.
    var match = sent.getAttribute("data-qz-match") || "opportunity that fits you.";
    // "{first}, we've matched you with an {match}": the bold is {match}, wherever a language puts it.
    var hi = word(sent, "data-qz-hi", "{first}, we\u2019ve matched you with an {match}").replace("{first}", first).split("{match}");
    var parts = [[hi[0], false], [match, true]];
    if (hi[1]) parts.push([hi[1], false]);
    var click = word(sent, "data-qz-click", "Click the button below now to view the one\u2011pager that includes short videos.");
    var mail = word(sent, "data-qz-email", "Be sure to check your email for additional information.");
    if (page) parts.push(["\n\n" + click + (emailed ? "" : " \ud83d\udc47"), false]);
    if (emailed) parts.push(["\n\n" + mail + (page ? " \ud83d\udc47" : ""), false]);
    if (!page) parts.push(["\n\n" + word(sent, "data-qz-reach", "Someone will reach out to you about it."), false]);
    form.hidden = true; sent.hidden = false;
    var p = sent.querySelector(".qz-typed"), view = sent.querySelector(".qz-view");
    if (page) view.href = page;
    var nodes = parts.map(function (x) { var el = document.createElement(x[1] ? "strong" : "span"); p.appendChild(el); return el; });
    var all = parts.map(function (x) { return Array.from(x[0]); }), k = 0, at = 0;
    var t = setInterval(function () {
      if (k >= all.length) { clearInterval(t); p.classList.add("is-typed"); if (page) { view.hidden = false; view.classList.add("qz-rise"); } return; }
      nodes[k].textContent += all[k][at++] || "";
      if (at >= all[k].length) { k++; at = 0; }
    }, 12);   // Joe 2026-12-18: "make the type out happen a little bit faster so they can read it" (was 24 ms a letter)
  }

  apply();
})();
