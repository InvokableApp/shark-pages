/* GLP's Zoom page: a title whose lit words sit on their own line (the call's page.say["title-line"] = "em") gets both
   lines the same width, the lit words as big as the line allows (Jeff, 2026-12-10, picked "A" for the GLP SHARK POWER
   HOUR: "GLP SHARK" over a big orange "POWER HOUR"). The bottom title is no wider than the hero's. Runs after
   _shared/webinar/v1/webinar.js has wrapped the lit words in <em>. */
(function () {
  function fit() {
    var ts = [].slice.call(document.querySelectorAll('.sk-wb .tt-title[data-line="em"]'));
    if (!ts.length || !ts[0].querySelector("em")) return false;
    var hero = ts[0].clientWidth;
    if (!hero) return true;   // hidden (Joe's Power Hour design shows instead)
    ts.forEach(function (t) {
      var em = t.querySelector("em"), lead = t.querySelector(".tt-lead");
      if (!em) return;
      if (!lead) {
        var n = [].slice.call(t.childNodes).filter(function (x) { return x.nodeType === 3 && x.textContent.trim(); })[0];
        if (n) { lead = document.createElement("span"); lead.className = "tt-lead"; lead.textContent = n.textContent.trim(); t.replaceChild(lead, n); }
      }
      t.classList.add("tt-fit");
      // Scaled from their current sizes, so a refit never resets the layout in between.
      var box = Math.min(t.clientWidth, hero), es = parseFloat(getComputedStyle(em).fontSize);
      em.style.fontSize = (es * box * 0.99 / em.getBoundingClientRect().width) + "px";
      if (lead) lead.style.fontSize = (parseFloat(getComputedStyle(lead).fontSize) * em.getBoundingClientRect().width / lead.getBoundingClientRect().width) + "px";
    });
    return true;
  }
  var tries = 0;
  (function go() { if (!fit() && tries++ < 40) setTimeout(go, 100); })();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  // Only a change of width refits (a phone's bar sliding away changes the height alone).
  var t0, w0 = window.innerWidth;
  window.addEventListener("resize", function () { if (window.innerWidth === w0) return; w0 = window.innerWidth; clearTimeout(t0); t0 = setTimeout(fit, 100); });
  // **words** in the points heading light up, and a point whose title starts with "+" is an unnumbered extra (Joe's
  // Power Hour page, 2026-12-11). Text nodes only: the words come from the call's settings.
  var mt = 0;
  (function marks() {
    if (!document.querySelector(".sk-wb .tt-list li")) { if (mt++ < 40) setTimeout(marks, 100); return; }
    var h = document.querySelector('.sk-wb [data-wb="points-title"]');
    if (h && /\*\*/.test(h.textContent)) { var parts = h.textContent.split("**"); h.textContent = "";
      parts.forEach(function (b, i) { if (!b) return; if (i % 2) { var e = document.createElement("em"); e.className = "tt-lit"; e.textContent = b; h.appendChild(e); } else h.appendChild(document.createTextNode(b)); }); }
    [].slice.call(document.querySelectorAll(".sk-wb .tt-list li")).forEach(function (li) {
      var b = li.querySelector("b"); if (b && /^\+\s*/.test(b.textContent)) { li.classList.add("tt-plus"); b.textContent = b.textContent.replace(/^\+\s*/, ""); } });
  })();
  // Joe's Power Hour design (.pw): its countdown, from the call's start on the socket (data-wb-start).
  (function pwCount() {
    var box = document.querySelector("[data-pw-count]"), host = box && box.closest("[data-wb-start]");
    var st = host && Date.parse(host.getAttribute("data-wb-start"));
    if (!st) return;
    var c = {}; [].forEach.call(box.querySelectorAll("[data-u]"), function (n) { c[n.getAttribute("data-u")] = n; });
    function p(n) { return (n < 10 ? "0" : "") + n; }
    function t() { var s = Math.max(0, Math.floor((st - Date.now()) / 1000));
      c.d.textContent = p(Math.floor(s / 86400)); c.h.textContent = p(Math.floor(s % 86400 / 3600)); c.m.textContent = p(Math.floor(s % 3600 / 60)); c.s.textContent = p(s % 60); }
    t(); setInterval(t, 1000);
  })();
  // Joe's Power Hour design (.pw) sits outside the shared script's root, so its Register and Copy are bound here: Register
  // opens the platform's sign-up form (the same window event the shared script sends), Copy copies the call's link.
  [].forEach.call(document.querySelectorAll(".pw [data-pw-register]"), function (btn) {
    btn.addEventListener("click", function () { window.dispatchEvent(new Event("customWidgetOpenPopup")); });
  });
  [].forEach.call(document.querySelectorAll(".pw [data-pw-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var host = btn.closest("[data-wb-share]"), link = (host && host.getAttribute("data-wb-share")) || location.href, em = btn.querySelector("em");
      var done = function () { if (em) { em.textContent = "Copied"; setTimeout(function () { em.textContent = "Copy"; }, 1600); } };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, done); else done();
    });
  });
})();
/* Joe's Power Hour design (.pw): its date, times and link are the call's own, from the socket (data-wb-start,
   data-wb-share), in his format ("DEC" / "15" / "Tuesday", "8:30pm EST / 7:30pm CST / ...", "Tue, Dec 15, 8:30pm EST"),
   so one design serves every Power Hour call (Joe 2026-12-15: Friday's call on sharkcalls.com/live-training). */
(function () {
  var host = document.querySelector(".pw") && document.querySelector("[data-wb-start]");
  var st = host && new Date(host.getAttribute("data-wb-start"));
  if (!st || isNaN(st)) return;
  var zones = [["America/New_York", "E"], ["America/Chicago", "C"], ["America/Denver", "M"], ["America/Los_Angeles", "P"]];
  function part(tz, o) { return new Intl.DateTimeFormat("en-US", Object.assign({ timeZone: tz }, o)).format(st); }
  function time(z) {
    var t = part(z[0], { hour: "numeric", minute: "2-digit", hour12: true }).replace(":00", "").replace(" ", "").toLowerCase();
    var dst = /D/.test(part(z[0], { timeZoneName: "short" }));
    return t + " " + z[1] + (dst ? "D" : "S") + "T";
  }
  var ny = "America/New_York", v = {
    mon: part(ny, { month: "short" }).toUpperCase(), day: part(ny, { day: "numeric" }), wd: part(ny, { weekday: "long" }),
    et: time(zones[0]), zones: "/ " + zones.slice(1).map(time).join(" / "),
    short: part(ny, { weekday: "short" }) + ", " + part(ny, { month: "short" }) + " " + part(ny, { day: "numeric" }) + ", " + time(zones[0])
  };
  [].forEach.call(document.querySelectorAll(".pw [data-pw-date]"), function (n) { var k = n.getAttribute("data-pw-date"); if (v[k]) n.textContent = v[k]; });
  var link = (document.querySelector("[data-wb-share]") || {}).getAttribute;
  var share = link && document.querySelector("[data-wb-share]").getAttribute("data-wb-share");
  if (share) [].forEach.call(document.querySelectorAll(".pw [data-pw-link]"), function (n) { n.textContent = share.replace(/^https?:\/\//, "").replace(/\/$/, ""); });
})();
