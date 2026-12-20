/* _shared/webinar/ai-chips.js: on any system's webinar page, a point line "Works with Claude, ChatGPT, Grok and Muse" shows
 * as logo chips, as on Joe's page (Jeff 2026-12-20: "switch page to logos too", first on the GLP Shark System Overview;
 * "we do this same thing every time with the same template"). Every <key>/zoom-call block loads it (WEBINAR-SOP). The line stays the data; this only
 * draws it (styles inline: a browser can keep an older block.css for a day): any point line starting "Works with" whose names are all known becomes a "Works with" label and one white
 * rounded badge per logo. A line with a name it doesn't know stays as text. Runs after webinar.js fills the list. */
(function () {
  var LOGOS = { claude: "Claude", chatgpt: "ChatGPT", grok: "Grok", muse: "Muse" };
  function chips(span) {
    var m = /^\s*works with\s+(.+?)\.?\s*$/i.exec(span.textContent || "");
    if (!m || span.getAttribute("data-ai-chips")) return;
    var names = m[1].split(/\s*,\s*|\s+and\s+|\s*&\s*/i).filter(Boolean);
    var keys = names.map(function (n) { return n.toLowerCase().replace(/[^a-z]/g, ""); });
    if (!keys.length || keys.some(function (k) { return !LOGOS[k]; })) return;
    var wrap = document.createElement("span");
    wrap.className = "tt-ai"; wrap.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:6px"; wrap.setAttribute("data-ai-chips", ""); wrap.setAttribute("role", "img");
    wrap.setAttribute("aria-label", span.textContent.trim());
    var lab = document.createElement("small"); lab.textContent = "Works with"; lab.style.cssText = "flex-basis:100%;font-family:var(--mono,monospace);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--brand-hi,#FFA47D)"; wrap.appendChild(lab);
    keys.forEach(function (k) {
      var c = document.createElement("i"), im = document.createElement("img");
      c.style.cssText = "display:inline-flex;align-items:center;height:30px;padding:0 10px;border-radius:999px;background:#fff";
      im.style.cssText = "display:block;height:16px;width:auto;max-width:none";
      im.src = "/_p/_shared/webinar/ai/" + k + ".png"; im.alt = LOGOS[k]; im.loading = "lazy";
      c.appendChild(im); wrap.appendChild(c);
    });
    span.replaceWith(wrap);
  }
  function run() {
    var list = document.querySelector("[data-wb-points]");
    if (!list) return;
    [].forEach.call(list.querySelectorAll("li > span"), chips);
    if (!list.__aiObs && window.MutationObserver) {
      list.__aiObs = new MutationObserver(function () { [].forEach.call(list.querySelectorAll("li > span"), chips); });
      list.__aiObs.observe(list, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  window.addEventListener("load", run);
})();
