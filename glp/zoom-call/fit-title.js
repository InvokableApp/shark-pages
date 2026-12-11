/* GLP's Zoom page: a title whose lit words sit on their own line (the call's page.say["title-line"] = "em") gets both
   lines the same width, the lit words as big as the line allows (Jeff, 2026-12-10, picked "A" for the GLP SHARK POWER
   HOUR: "GLP SHARK" over a big orange "POWER HOUR"). The bottom title is no wider than the hero's. Runs after
   _shared/webinar/v1/webinar.js has wrapped the lit words in <em>. */
(function () {
  function fit() {
    var ts = [].slice.call(document.querySelectorAll('.sk-wb .tt-title[data-line="em"]'));
    if (!ts.length || !ts[0].querySelector("em")) return false;
    var hero = ts[0].clientWidth;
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
})();
