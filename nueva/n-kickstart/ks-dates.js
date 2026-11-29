/* nueva/n-kickstart/ks-dates.js: the Kickstart's dates, from the ONE date the rep sets (the day it starts).
 * Loaded plainly (not deferred) at the end of each Kickstart reel, so it runs before reel.js counts the screens.
 *
 *   root .rl-ks[data-ks-start="YYYY-MM-DD"]   the rep's start date (custom value nueva_kickstart_date); may be empty
 *   ?start=YYYY-MM-DD  ?mode=join|list       overrides, for checking a page
 *
 * Works out: order by = start - 6 days (Nueva's guide: start June 15, order by June 9), the week = start + 0..6,
 * the finale = the first Tuesday after the week (Nueva's flyer: "the Tuesday following the 7-Day Kickstart, 8 PM
 * Eastern"). MODE join while today <= order by; list otherwise (no date, too late to order, running, or over).
 * Then: drops the other mode's [data-mode] elements, fills [data-ks=start|end|orderby|finale|left], draws
 * [data-ks-week], sets [data-ks-cal] to a Google Calendar link for the week, and words the buttons for the mode. */
(function () {
  var root = document.querySelector(".rl-ks"); if (!root) return;
  var qs = function (k) { var m = location.search.match(new RegExp("[?&]" + k + "=([^&]+)")); return m ? decodeURIComponent(m[1]) : ""; };
  var raw = qs("start") || root.getAttribute("data-ks-start") || "";
  var m = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  var DAY = 864e5;
  var start = m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  var add = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
  var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var fmt = function (d) { return WD[d.getDay()] + ", " + MO[d.getMonth()] + " " + d.getDate(); };

  var orderBy = start && add(start, -6), end = start && add(start, 6), finale = null;
  if (start) { finale = add(end, 1); while (finale.getDay() !== 2) finale = add(finale, 1); }
  var mode = qs("mode") || (start && today <= orderBy ? "join" : "list");
  /* NUEVA'S OWN WEEK (option B, Jeff 2026-11-28): the lives, the prizes and the finale are Nueva's, on its official
     weeks. A rep on another week gets the page without them: [data-lives] goes, [data-nolives] stays (and the reverse). */
  var lives = (qs("lives") || root.getAttribute("data-ks-official") || "").trim() === "yes" || qs("lives") === "1";
  [].forEach.call(root.querySelectorAll(lives ? "[data-nolives]" : "[data-lives]"), function (el) { el.remove(); });
  var running = !!(start && today >= start && today <= finale);
  root.setAttribute("data-ks-mode", mode);

  [].forEach.call(root.querySelectorAll("[data-mode]"), function (el) { if (el.getAttribute("data-mode") !== mode) el.remove(); });
  [].forEach.call(root.querySelectorAll("[data-ks-on]"), function (el) {
    if ((el.getAttribute("data-ks-on") === "show") !== running) el.remove();
  });

  if (start) {
    var left = Math.round((orderBy - today) / DAY);
    var val = { start: fmt(start), end: fmt(end), orderby: fmt(orderBy), finale: fmt(finale),
      left: left <= 0 ? "Today's the last day" : left === 1 ? "1 day left" : left + " days left" };
    [].forEach.call(root.querySelectorAll("[data-ks]"), function (el) { el.textContent = val[el.getAttribute("data-ks")] || ""; });
    var ymd = function (d) { return "" + d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2); };
    var cal = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("7-Day Body Kickstart") +
      "&dates=" + ymd(start) + "/" + ymd(add(end, 1)) + "&details=" + encodeURIComponent("Take your Nueva products and check in every day by 2 PM Eastern." +
      (lives ? " Live giveaways Monday to Thursday at 7:30 PM Eastern on the 7-Day Body Kickstart Facebook page." : ""));
    [].forEach.call(root.querySelectorAll("[data-ks-cal]"), function (a) { a.href = cal; });
  } else {
    [].forEach.call(root.querySelectorAll("[data-ks],[data-ks-cal]"), function (el) { el.remove(); });
  }

  /* the week strip: what happens each day, by its weekday (giveaways Mon to Thu, the workout Friday) */
  var wk = root.querySelector("[data-ks-week]");
  if (wk) {
    var what = function (wd) {
      return wd >= 1 && wd <= 4 ? ["🎁", "Live giveaway", "7:30 PM ET"] : wd === 5 ? ["💪", "Live workout", "11:30 AM ET"] : ["✓", "Check in", ""];
    };
    var html = "";
    for (var i = 0; i < 7; i++) {
      var d = start ? add(start, i) : null, wd = d ? d.getDay() : (i + 1) % 7, w = what(wd);
      html += '<div class="ks-day-c' + (wd >= 1 && wd <= 4 ? " is-gift" : wd === 5 ? " is-move" : "") + '" style="--i:' + i + '">' +
        '<span class="ks-wd">' + WD[wd] + (d ? " " + d.getDate() : "") + '</span><span class="ks-ic">' + w[0] + '</span>' +
        '<span class="ks-lb">' + w[1] + (w[2] ? "<i>" + w[2] + "</i>" : "") + "</span></div>";
    }
    html += '<div class="ks-day-c is-fin" style="--i:7"><span class="ks-wd">' + (finale ? fmt(finale) : "The Tuesday after") +
      '</span><span class="ks-ic">🏆</span><span class="ks-lb">Grand finale<i>8 PM ET · grand prize drawing</i></span></div>';
    wk.innerHTML = html;
  }

  var words = { join: "✅ Save my spot", list: "🔔 Put me on the list" }[mode];
  if (words && !root.hasAttribute("data-ks-thanks")) {
    root.setAttribute("data-pf-dock", words);
    [].forEach.call(root.querySelectorAll(".rl-cta,.ks-btn"), function (b) { b.textContent = words; });
  }
})();
