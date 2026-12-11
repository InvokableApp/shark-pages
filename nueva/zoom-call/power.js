/* Joe's Power Hour design for Nueva (block.html .pw, 2026-12-11). It sits outside the shared script's root, so its own
   pieces are wired here: Register opens the platform's sign-up form (the window event the shared script sends), Copy
   copies the call's link and shows it, and the countdown runs from the call's start (the socket's data-wb-start). */
(function () {
  var host = document.querySelector("[data-wb-say-look='power']");
  if (!host) return;
  [].forEach.call(document.querySelectorAll(".pw [data-pw-register]"), function (btn) {
    btn.addEventListener("click", function () { window.dispatchEvent(new Event("customWidgetOpenPopup")); });
  });
  var link = host.getAttribute("data-wb-share") || location.href;
  [].forEach.call(document.querySelectorAll(".pw [data-pw-share]"), function (n) { n.textContent = link.replace(/^https?:\/\//, ""); });
  [].forEach.call(document.querySelectorAll(".pw [data-pw-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var em = btn.querySelector("em"), done = function () { if (em) { em.textContent = "Copied"; setTimeout(function () { em.textContent = "Copy"; }, 1600); } };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, done); else done();
    });
  });
  var box = document.querySelector(".pw [data-pw-count]"), st = Date.parse(host.getAttribute("data-wb-start") || "");
  if (!box || !st) return;
  var c = {}; [].forEach.call(box.querySelectorAll("[data-u]"), function (n) { c[n.getAttribute("data-u")] = n; });
  function p(n) { return (n < 10 ? "0" : "") + n; }
  function t() { var s = Math.max(0, Math.floor((st - Date.now()) / 1000));
    c.d.textContent = p(Math.floor(s / 86400)); c.h.textContent = p(Math.floor(s % 86400 / 3600)); c.m.textContent = p(Math.floor(s % 3600 / 60)); c.s.textContent = p(s % 60); }
  t(); setInterval(t, 1000);
})();
