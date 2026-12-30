/* _shared/webinar/v2: Joe's webinar pages (the Conectiv Online Lead Generation Training, 2027-01-06), as a template.
 * The platform (zoom.mjs, lib/webinar-v2.mjs) fills signup.html and seat.html from the call's settings; this script is
 * the behaviour Joe's pages had: the countdown, the sign-up popup that opens one box at a time, the copy buttons, the
 * bonus phone reel and its "we're sending you to the system page" popup. The one change from Joe's page: the form is
 * sent to the platform for real (his page only moved to /confirmed.html and kept nothing). */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var pad = function (n) { return String(n).padStart(2, "0"); };

  /* the countdown */
  var start = Date.parse(document.body.getAttribute("data-w2-start") || "");
  var units = document.querySelectorAll("[data-u]");
  if (start && units.length) {
    var tick = function () {
      var s = Math.max(0, Math.floor((start - Date.now()) / 1000));
      var v = { d: Math.floor(s / 86400) }; s -= v.d * 86400; v.h = Math.floor(s / 3600); s -= v.h * 3600; v.m = Math.floor(s / 60); v.s = s - v.m * 60;
      units.forEach(function (e) { e.textContent = pad(v[e.dataset.u]); });
    };
    tick(); setInterval(tick, 1000);
  }

  /* the copy buttons: the sign-up page's link, the seat page's invite message */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var what = b.dataset.copy === "msg" ? ($("invite-msg").firstChild.textContent || "").trim() : b.dataset.copy;
      var em = b.querySelector("em"), label = em || b, old = label.textContent;
      var done = function (ok) { label.textContent = ok ? (em ? "Copied" : "Copied!") : "Press and hold to copy"; setTimeout(function () { label.textContent = old; }, 1700); };
      try { navigator.clipboard.writeText(what).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
    });
  });

  /* the sign-up popup */
  var modal = $("modal"), form = $("reg-form");
  if (modal && form) {
    var fn = $("f-name"), fe = $("f-email"), fp = $("f-phone"), all = $("f-all"), err = $("f-err");
    var show = function (id) { var el = $(id); if (el && el.hidden) el.hidden = false; };
    var open = function () { modal.hidden = false; modal.style.display = "flex"; var f = modal.querySelector("input:not([type=checkbox])"); if (f) f.focus(); };
    var close = function () { modal.hidden = true; modal.style.display = "none"; };
    document.querySelectorAll("[data-open]").forEach(function (b) { b.addEventListener("click", open); });
    modal.querySelector("[data-close]").addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) close(); });
    var okN = function () { return fn.value.trim().length >= 2; };
    var okE = function () { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fe.value.trim()); };
    var okP = function () { return fp.value.replace(/\D/g, "").length >= 10; };
    var afterName = function () { if (okN()) show("s-email"); };
    var afterEmail = function () { if (okE()) show("s-phone"); };
    var afterPhone = function () { if (okP()) { show("s-int"); show("s-go"); } };
    fn.addEventListener("input", afterName); fn.addEventListener("blur", afterName);
    fe.addEventListener("input", function () { if (fe.value.trim().length >= 3) show("s-phone"); }); fe.addEventListener("blur", afterEmail);
    fp.addEventListener("input", afterPhone); fp.addEventListener("blur", afterPhone);
    [[fn, afterName, fe], [fe, afterEmail, fp], [fp, afterPhone, null]].forEach(function (r) {
      r[0].addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        e.preventDefault(); r[1]();
        if (r[2] && !r[2].closest(".step").hidden) r[2].focus(); else if (!r[2]) r[0].blur();
      });
    });
    var boxes = [].slice.call(form.querySelectorAll("input[name=interests]"));
    if (all) {
      all.addEventListener("change", function () { boxes.forEach(function (b) { b.checked = all.checked; }); });
      boxes.forEach(function (b) { b.addEventListener("change", function () { all.checked = boxes.every(function (x) { return x.checked; }); }); });
    }
    form.addEventListener("submit", function (e) {
      var bad = !okN() ? ["Please add your name.", fn] : !okE() ? ["Please add a valid email.", fe] : !okP() ? ["Please add a valid phone number.", fp] : null;
      if (bad) { e.preventDefault(); err.textContent = bad[0]; bad[1].focus(); return; }
      err.textContent = "";
      var go = form.querySelector("button[type=submit]");
      if (go) { go.disabled = true; go.textContent = "Saving your seat..."; }
    });
    // Sent back with a problem (?err=): the popup opens again with every box showing and the platform's words.
    if (modal.hasAttribute("data-err")) { ["s-email", "s-phone", "s-int", "s-go"].forEach(show); open(); }
  }

  var v = document.querySelector("video");
  if (v) { v.muted = true; var pl = v.play(); if (pl && pl.catch) pl.catch(function () {}); }

  /* the seat page's bonus: the phone reel, the heading that fits its box, the popup that types its two lines */
  var reel = $("reel");
  if (reel) {
    var dots = [].slice.call(document.querySelectorAll("#dots i")), n = dots.length, i = 0, t = null;
    var go = function (k) { i = k % n; reel.style.transform = "translateY(-" + (i * 100 / n) + "%)"; dots.forEach(function (d, j) { d.classList.toggle("on", j === i); }); };
    go(0);
    var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && n > 1 && "IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { if (!t) { go(0); t = setInterval(function () { go(i + 1); }, 2300); } } else { clearInterval(t); t = null; } });
      }, { threshold: 0.45 }).observe(document.querySelector(".phone"));
    }
  }
  var bh = document.querySelector(".bh"), bhh = $("bonus-h");
  if (bh && bhh) {
    var fit = function () { bhh.style.fontSize = ""; var fs = parseFloat(getComputedStyle(bhh).fontSize); while (bh.scrollWidth > bh.clientWidth + 1 && fs > 16) { fs -= 1; bhh.style.fontSize = fs + "px"; } };
    fit(); addEventListener("resize", fit); if (document.fonts) document.fonts.ready.then(fit);
  }
  var rd = $("rd"), ga = $("get-app");
  if (rd && ga) {
    // "**FREE**" in the setting is bold in the popup, as Joe's had it.
    var segs = function (s) { return String(s || "").split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(function (x) { return /^\*\*/.test(x) ? [x.slice(2, -2), 1] : [x, 0]; }); };
    var T1 = segs(rd.dataset.t1), T2 = segs(rd.dataset.t2), run = 0;
    var type = function (el, list, id, spd) {
      el.classList.add("on");
      return list.reduce(function (p, s) {
        return p.then(function () {
          var node = s[1] ? el.appendChild(document.createElement("b")) : el.appendChild(document.createTextNode(""));
          return s[0].split("").reduce(function (q, ch) {
            return q.then(function () { if (id !== run) return; if (s[1]) node.textContent += ch; else node.data += ch; return new Promise(function (r) { setTimeout(r, spd); }); });
          }, Promise.resolve());
        });
      }, Promise.resolve()).then(function () { el.classList.remove("on"); });
    };
    var play = function () {
      var id = ++run, t1 = $("rd-t1"), t2 = $("rd-t2"), btn = $("rd-go");
      t1.textContent = ""; t2.textContent = ""; btn.classList.remove("show");
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        T1.forEach(function (s) { t1.append(s[0]); });
        T2.forEach(function (s) { if (s[1]) { var b = document.createElement("b"); b.textContent = s[0]; t2.append(b); } else t2.append(s[0]); });
        btn.classList.add("show"); return;
      }
      type(t1, T1, id, 48).then(function () { if (id !== run) return; return new Promise(function (r) { setTimeout(r, 400); }); })
        .then(function () { if (id !== run) return; return type(t2, T2, id, 34); })
        .then(function () { if (id === run) btn.classList.add("show"); });
    };
    ga.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); rd.hidden = false; rd.querySelector(".rd-x").focus(); play(); });
    var rdc = function () { run++; rd.hidden = true; ga.focus(); };
    rd.querySelector("[data-rd-close]").addEventListener("click", rdc);
    rd.addEventListener("click", function (e) { if (e.target === rd) rdc(); });
    addEventListener("keydown", function (e) { if (e.key === "Escape" && !rd.hidden) rdc(); });
  }
})();

/* v3: the confirmation's top bar (INVITE YOUR TEAM / GET FREE BONUS) scrolls to its section, below the bar (Joe's GLP kit, 2026-12-30). */
(function () {
  var bar = document.querySelector(".sbar");
  if (!bar) return;
  bar.querySelectorAll("a[data-jump]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var t = document.getElementById(a.getAttribute("data-jump"));
      if (!t) return;
      e.preventDefault();
      var p = t.previousElementSibling;
      if (p && p.classList.contains("thing") && p.offsetParent) t = p;
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - bar.offsetHeight - 14, behavior: "smooth" });
    });
  });
})();

/* v3: each title line shrinks until it fits the heading's width (Joe's Conectiv kit, 2026-12-30: "GENERATION LIVE TRAINING"
   at 46px is wider than the hero column on desktop). Runs again on resize and once the fonts have loaded. */
(function () {
  function fit() {
    var h = document.querySelector("h1");
    if (!h) return;
    [].forEach.call(h.children, function (e) {
      if (e.dataset.fs) { e.style.fontSize = e.dataset.fs; delete e.dataset.fs; }
      var fs = parseFloat(getComputedStyle(e).fontSize);
      while (e.scrollWidth > h.clientWidth && fs > 16) {
        if (!e.dataset.fs) e.dataset.fs = e.style.fontSize;
        fs -= 1;
        e.style.setProperty("font-size", fs + "px", "important");
      }
    });
  }
  fit();
  addEventListener("resize", fit);
  if (document.fonts) document.fonts.ready.then(fit);
})();
