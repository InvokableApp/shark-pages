/* mlm/mlm-insurance-kit/motion.js: numbers that count up when their screen comes on (Jeff, 2026-11-30). The finished number is
 * the page's own text, put back exactly; a computer reader and reduced motion get it straight away. */
(function () {
  var root = document.querySelector(".ins"); if (!root) return;
  if (matchMedia("(prefers-reduced-motion:reduce)").matches || !window.requestAnimationFrame) return;
  function run(el) {
    var end = el.textContent; if (el.__mo || !/\$\d/.test(end)) return; el.__mo = 1;
    var t0 = null, parts = end.split(/(\$[\d,]+)/);
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / 1000, 1), k = 1 - Math.pow(1 - p, 3);
      el.textContent = p >= 1 ? end : parts.map(function (x) { return /^\$\d/.test(x) ? "$" + Math.round(+x.replace(/\D/g, "") * k).toLocaleString("en-US") : x; }).join("");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    setTimeout(function () { el.textContent = end; }, 1600);   // a tab put away mid-count still ends on the real number
  }
  function seen(s) { [].forEach.call(s.querySelectorAll("[data-count],.ins-r [data-o='balance'],.ins-r [data-o='own'],.ins-r [data-o='gap'],.ins-r [data-o='typical'],.ins-r [data-o='saved']"), run); }
  [].forEach.call(root.querySelectorAll(".rl-p"), function (s) {
    if (s.classList.contains("is-on")) seen(s);
    new MutationObserver(function () { if (s.classList.contains("is-on")) seen(s); }).observe(s, { attributes: true, attributeFilter: ["class"] });
  });
})();
