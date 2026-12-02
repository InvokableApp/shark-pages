/* glp/orygn-free-protein-packed-recipe-guide/recipe-guide-confirmation-reel — prints the rep's number the way people write it.
 * The platform fills rep_phone as +16095551234 (setup's {phone_e164}); a US number reads (609) 555-1234 in the words and
 * on the buttons. The sms: links keep the +1 form, which every phone dials. Anything that isn't a US number is left as is. */
(function () {
  [].forEach.call(document.querySelectorAll("[data-rep-phone]"), function (el) {
    var d = el.textContent.replace(/\D/g, "");
    if (d.length === 11 && d.charAt(0) === "1") d = d.slice(1);
    if (d.length === 10) el.textContent = "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
  });
})();

/* THE REP'S SWITCH (Jeff, 2026-12-02: "a toggle in side hustle that points the button on the confirmation page to say 'see
 * the opportunity' and it takes the lead to the new opportunity one pager"; platform migration 1330). The page's root carries
 * the rep's value glp_side_hustle_opportunity; "on" turns the main button and the bottom button into "See the opportunity",
 * opening the rep's /opportunity-overview. Off (empty, the default) nothing here runs. Only block.html (English) carries it.
 * reel.js runs before this file and funnel-native.js may run either side, so it is applied again once the page has
 * loaded, and a click on these buttons is taken first (capture), before the message card's own handler can open. */
(function () {
  var root = document.querySelector(".rlr[data-opp-switch]");
  if (!root || String(root.getAttribute("data-opp-switch") || "").trim() !== "on") return;
  var GO = "/opportunity-overview", WORDS = "See the opportunity";
  function apply() {
    [].forEach.call(root.querySelectorAll(".rlr-go, .rl-cta"), function (a) {
      ["data-pf-ask", "data-needs", "data-alt-href", "data-alt-ask", "data-rep-cta", "role", "tabindex"].forEach(function (k) { a.removeAttribute(k); });
      a.classList.remove("rl-cta-rep");
      a.setAttribute("href", GO);
      a.setAttribute("data-opp-go", "");
      if (a.textContent !== WORDS) a.textContent = WORDS;
      a.hidden = false; a.style.display = "";
    });
    var note = root.querySelector(".rlr-note .rl-note");
    if (note) note.style.display = "none";
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-opp-go]");
    if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation();
    location.href = GO;
  }, true);
  apply();
  document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", apply);
})();
