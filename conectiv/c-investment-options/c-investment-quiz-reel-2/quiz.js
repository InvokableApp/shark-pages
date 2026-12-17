/* conectiv/c-investment-options/c-investment-quiz-reel-2/quiz.js: the investment quiz reel's moves, with Joe's "Conectiv
 * Updates" (2026-12-17; see block.html):
 *   - a tap on an answer keeps it and moves to the next question; NOTHING PAST AN OPEN QUESTION: the screens after the first
 *     question still unanswered are hidden until it is answered (reel.js steps over hidden screens), as the side hustle quiz;
 *   - "See my results" opens Joe's form, one box at a time, which posts to the platform's /_submit itself (the bot check, the
 *     answers under the survey's field names, the page's path), fires the Lead with the server's event id, then opens the
 *     results page the server answers with.
 * The answers are kept in this browser (sessionStorage "c-invest") for the results page, which shows the visitor their own. */
(function () {
  var root = document.querySelector(".rl-match");
  if (!root) return;
  var track = root.querySelector(".rl-track");
  var screens = [].slice.call(root.querySelectorAll(".rl-p"));
  var answers = window.__pfExtra = {};
  var cfg = window.__PF__ || {};

  function keep() { try { sessionStorage.setItem("c-invest", JSON.stringify(answers)); } catch (e) {} }
  function count() {
    var qs = screens.filter(function (s) { return s.hasAttribute("data-qz"); });
    qs.forEach(function (s, i) {
      var e = s.querySelector("[data-qz-count]"); if (e) e.textContent = "Question " + (i + 1) + " of " + qs.length;
      var p = s.querySelector(".qz-prog"); if (p) p.style.setProperty("--lk-p", Math.round((i + 1) / qs.length * 100) + "%");
    });
  }
  // The first question still open; every screen after it is hidden until it is answered.
  function gate() {
    var open = null;
    screens.forEach(function (s) {
      if (!open && s.hasAttribute("data-qz") && !answers[s.getAttribute("data-qz")]) open = s;
    });
    var past = false;
    screens.forEach(function (s) { s.hidden = past; if (s === open) past = true; });
    var dots = [].slice.call(root.querySelectorAll(".rl-dots button"));
    dots.forEach(function (d, i) { if (screens[i]) d.hidden = screens[i].hidden; });
  }
  function next(from) {
    var i = screens.indexOf(from) + 1;
    if (screens[i]) track.scrollTo({ top: screens[i].offsetTop, behavior: "smooth" });
  }

  root.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.hasAttribute("data-qz-see")) { openForm(); return; }
    var sec = b.closest(".rl-p");
    if (!sec) return;
    if (b.hasAttribute("data-qz-next")) { next(sec); return; }
    if (!b.closest(".qz-opts")) return;
    [].forEach.call(sec.querySelectorAll(".qz-opts button"), function (x) { x.classList.toggle("is-picked", x === b); });
    answers[sec.getAttribute("data-qz")] = b.textContent.replace(/\s+/g, " ").trim();
    keep(); gate();
    setTimeout(function () { next(sec); }, 260);
  });

  /* JOE'S FORM: full name, then email, then phone, then the consent line and the button, each when the one before is filled. */
  var ov = root.querySelector(".qz-ov"), form = ov.querySelector(".qz-form");
  var f = { full_name: form.elements.full_name, email: form.elements.email, phone: form.elements.phone };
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
    if (!text) ov.querySelector(".qz-consent").remove();
  })();
  function show(step, on) {
    [].forEach.call(form.querySelectorAll('[data-qz-step="' + step + '"]'), function (el) {
      if (on && el.hidden) { el.hidden = false; el.classList.add("qz-rise"); }
    });
  }
  form.addEventListener("input", function () {
    var okName = f.full_name.value.trim().length >= 2;
    var okEmail = okName && EMAIL.test(f.email.value.trim());
    var okPhone = okEmail && f.phone.value.replace(/\D/g, "").length >= 10;
    show("email", okName); show("phone", okEmail); show("consent", okPhone);
  });
  function openForm() {
    ov.hidden = false; document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { ov.classList.add("is-open"); });
    setTimeout(function () { try { f.full_name.focus({ preventScroll: true }); } catch (e) {} }, 350);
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
      var data = { full_name: f.full_name.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(),
        consent_sms: box && box.checked ? "on" : "", path: location.pathname, tz: tz() };
      if (token) data.cf_token = token;
      var r = await fetch("/_submit", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.assign({}, answers, data)) });
      var j = await r.json();
      if (!j.ok) throw new Error(j.error || "Something went wrong. Please try again.");
      var px = cfg.pixels || {};
      try { if (px.meta && window.fbq) window.fbq("track", "Lead", {}, j.meta_event_id ? { eventID: j.meta_event_id } : undefined); } catch (e) {}
      try { if (px.tiktok && window.ttq) window.ttq.track("SubmitForm"); } catch (e) {}
      try { if (window.gtag && (px.ga4 || px.google_ads)) window.gtag("event", "generate_lead"); } catch (e) {}
      location.href = j.go || cfg.next || "/c-investment-confirmation";
    } catch (e) {
      err.textContent = e.message || "Something went wrong. Please try again.";
      btn.disabled = false; btn.textContent = label;
    }
  });

  count(); gate();
})();
