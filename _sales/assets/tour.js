/* The sales page's phone taps through the app on its own (Jeff, 2026-10-02): Home, then its funnels
   (copying a link), a Reddit thread, Training, and round again, at a calm pace. Screens are the
   .scene blocks in _template.html; a step that names a screen the page doesn't have is skipped
   (Quantaira has no Reddit threads). Still for reduced motion and for screenshot tools. */
(() => {
  const screen = document.querySelector("[data-tour]");
  if (!screen || !screen.querySelector(".scene") || matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.webdriver) return;
  const scenes = Object.fromEntries([...screen.querySelectorAll(".scene")].map((s) => [s.dataset.scene, s]));
  const tabs = [...screen.querySelectorAll("[data-tab]")];
  const stage = screen.closest(".stage");
  const dot = screen.querySelector(".tour-tap"), toast = screen.querySelector("[data-toast]");
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let cur = "home";
  const show = (name) => {
    if (!scenes[name] || name === cur) return;
    scenes[cur].classList.remove("on"); scenes[cur].classList.add("back");
    const was = scenes[cur]; setTimeout(() => was.classList.remove("back"), 460);
    scenes[name].classList.add("on"); cur = name;
    // On a phone the floating cards sit over the screen: they step aside while it tours.
    stage?.classList.toggle("touring", name !== "home");
    tabs.forEach((t) => t.classList.toggle("on", t.dataset.tab === (name === "links" ? "links" : name === "home" ? "home" : "")));
  };
  const tap = async (el) => {
    if (!el) return false;
    const a = screen.getBoundingClientRect(), b = el.getBoundingClientRect();
    dot.style.left = `${b.left - a.left + b.width / 2}px`; dot.style.top = `${b.top - a.top + b.height / 2}px`;
    dot.classList.add("show"); await wait(800);
    dot.classList.add("press"); await wait(180); dot.classList.remove("press"); await wait(150);
    dot.classList.remove("show"); return true;
  };
  const q = (sel) => screen.querySelector(sel);
  const STEPS = [
    async () => { await wait(2600); if (await tap(q('[data-tab="links"]'))) show("links"); },
    async () => { await wait(1600); const c = scenes.links?.querySelector('[data-t="copy"]');
      if (await tap(c)) { toast.classList.add("on"); await wait(1500); toast.classList.remove("on"); } },
    async () => { await wait(900); if (await tap(q('[data-tab="home"]'))) show("home"); },
    async () => { if (!scenes.opp) return; await wait(1600); if (await tap(scenes.home.querySelector('[data-t="opp"]'))) show("opp"); },
    async () => { if (cur !== "opp") return; await wait(3200); if (await tap(scenes.opp.querySelector(".scr-back"))) show("home"); },
    async () => { await wait(1600); if (await tap(scenes.home.querySelector('[data-t="avatar"]'))) show("train"); },
    async () => { await wait(3000); if (await tap(q('[data-tab="home"]'))) show("home"); },
  ];
  // Only while the phone is on screen: no point animating a page someone has scrolled past.
  let running = false, visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !running) loop(); }, { threshold: 0.3 }).observe(screen);
  async function loop() {
    running = true;
    while (visible) {
      if (stage?.hdPlay) await stage.hdPlay();
      for (const step of STEPS) { if (!visible) break; await step(); }
    }
    if (cur !== "home") show("home");
    running = false;
  }
})();

/* Swipe funnels (2026-10-13): the middle phone flicks through the live reel's screens, one every few seconds, while it's on
   screen. Still for reduced motion and screenshot tools (the first screen shows). */
(() => {
  const ph = document.querySelector("[data-reel]");
  if (!ph || matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.webdriver) return;
  const track = ph.querySelector(".rl-track"), frames = [...track.children], n = frames.length;
  if (n < 2) return;
  // The step labels under the phone (Opt-in, Form, Confirmation, Facebook message) follow the frame on screen.
  const steps = [...ph.parentElement.querySelectorAll(".rl-steps li")];
  let i = 0, t = null;
  const go = () => {
    i = (i + 1) % n; track.style.transform = `translateY(${-100 * i}%)`;
    steps.forEach((s) => s.classList.toggle("on", s.dataset.step === frames[i].dataset.step));
  };
  new IntersectionObserver(([e]) => { clearInterval(t); if (e.isIntersecting) t = setInterval(go, 2600); }, { threshold: 0.3 }).observe(ph);
})();

/* The hero phone with real app screens (shoot-sales-app.mjs): slides from one screen to the next, like swiping tabs. */
(() => {
  const ph = document.querySelector("[data-appshots]");
  if (!ph || matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.webdriver) return;
  const track = ph.querySelector(".app-track"), n = track.children.length;
  if (n < 2) return;
  // A variant's caption under the phone names each screen (data-label), changed only when the words change.
  const cap = document.querySelector("[data-app-cap]");
  let i = 0, t = null;
  // The hero's lead coming in (below) holds the phone on Home while it plays and sets data-i back to 0.
  const stage = ph.closest(".stage");
  const go = () => {
    if (stage?.classList.contains("hd-on")) return;
    i = (Number(track.dataset.i || i) + 1) % n; track.dataset.i = i; track.style.transform = `translateX(${-100 * i}%)`;
    const words = track.children[i].dataset.label || "";
    if (cap && cap.textContent !== words) { cap.classList.remove("on"); setTimeout(() => { cap.textContent = words; cap.classList.add("on"); }, 200); }
  };
  if (cap) cap.classList.add("on");
  new IntersectionObserver(([e]) => { clearInterval(t); if (e.isIntersecting) t = setInterval(go, 3200); }, { threshold: 0.3 }).observe(ph);
})();

/* The hero's lead coming in ("heroDemo" in the page's json): the cards around the phone step back, the alert drops onto
   the phone, then each step after it flies out one at a time, holds, and it all settles back. Loops while the hero is on
   screen. Classes on .stage drive it (sales.css §hero demo): hd-on, then hd-alert, then hd-1, hd-2 ...
   A drawn phone (the tour above) takes turns with it: the tour calls stage.hdPlay() on Home before each round. */
(() => {
  const calls = document.querySelectorAll(".hd-call");
  const stage = calls[0]?.closest(".stage");
  if (!stage || matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.webdriver) return;
  const track = stage.querySelector(".app-track"), n = calls.length;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let visible = false;
  const clear = () => { stage.className = stage.className.replace(/\s*hd-\S+/g, ""); };
  stage.hdPlay = async () => {
    await wait(2200); if (!visible) return;
    stage.classList.add("hd-on");
    if (track) { track.dataset.i = 0; track.style.transform = "translateX(0)"; }
    await wait(600); stage.classList.add("hd-alert");
    await wait(1000);
    for (let k = 1; k <= n && visible; k++) { stage.classList.add(`hd-${k}`); await wait(1150); }
    await wait(2450);
    for (let k = 1; k <= n; k++) stage.classList.remove(`hd-${k}`);
    stage.classList.remove("hd-alert");
    await wait(700); stage.classList.remove("hd-on");
    await wait(600);
  };
  const drawn = !!stage.querySelector("[data-tour]");
  let running = false;
  new IntersectionObserver(async ([e]) => {
    visible = e.isIntersecting;
    if (!visible) { clear(); return; }
    if (drawn || running) return;
    running = true;
    while (visible) await stage.hdPlay();
    running = false;
  }, { threshold: 0.35 }).observe(stage);
})();

/* The hero phone as a recording (record-sales-funnel.mjs --hero): plays while on screen, and the caption under the phone
   names the part it's showing (data-marks: [[caption, second], ...]). */
(() => {
  const v = document.querySelector("[data-hero-video]"), cap = document.querySelector("[data-app-cap]");
  if (!v) return;
  let marks = []; try { marks = JSON.parse(v.dataset.marks); } catch {}
  if (cap) {
    cap.classList.add("on");
    v.addEventListener("timeupdate", () => {
      let cur = marks[0]?.[0] || "";
      for (const [s, t] of marks) if (v.currentTime >= t) cur = s;
      if (cap.textContent !== cur) { cap.classList.remove("on"); setTimeout(() => { cap.textContent = cur; cap.classList.add("on"); }, 200); }
    });
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.3 }).observe(v);
})();

/* Swipe funnels as a recording (record-sales-funnel.mjs): plays while on screen, and the step under the phone lights up
   as the video reaches it (data-marks: [[step, second], ...]). */
(() => {
  const v = document.querySelector("[data-reel-video]");
  if (!v) return;
  let marks = []; try { marks = JSON.parse(v.dataset.marks); } catch {}
  const steps = [...v.closest(".rl-art").querySelectorAll(".rl-steps li")];
  v.addEventListener("timeupdate", () => {
    let cur = marks[0]?.[0];
    for (const [s, t] of marks) if (v.currentTime >= t) cur = s;
    steps.forEach((li) => li.classList.toggle("on", li.dataset.step === cur));
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.3 }).observe(v);
})();

/* The light/dark switch (bottom right): flips the page to the other look and remembers it for this system. The palette
   is html.flip's (build-sales-pages.mjs); the body's theme-light / theme-dark class carries the few look rules. */
(() => {
  const btn = document.querySelector("[data-theme-flip]");
  if (!btn) return;
  const key = "sales-theme-" + (location.pathname.split("/").filter(Boolean).pop() || "page");
  const logos = [...document.querySelectorAll("[data-logo]")];
  const setLogos = () => {
    const light = document.body.classList.contains("theme-light");
    logos.forEach((img) => { img.src = img.src.replace(/logo(-white)?\.svg$/, light ? "logo.svg" : "logo-white.svg"); });
  };
  setLogos();
  btn.addEventListener("click", () => {
    const on = document.documentElement.classList.toggle("flip");
    document.body.classList.toggle("theme-light"); document.body.classList.toggle("theme-dark");
    setLogos();
    try { on ? localStorage.setItem(key, "flip") : localStorage.removeItem(key); } catch {}
  });
})();

/* A plan button asks for a name and email first (0264, Jeff 2026-10-14: "so we can track abandon cart"), then opens
   the order form with them filled in. Asked once per visitor per system; any failure goes straight to the order form. */
(() => {
  const dlg = document.getElementById("optin");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const key = dlg.dataset.salesKey, store = "sales-optin-" + key;
  const form = dlg.querySelector("form"), err = dlg.querySelector(".optin-err");
  let href = "", tier = "";
  const saved = () => { try { return JSON.parse(localStorage.getItem(store) || "null"); } catch { return null; } };
  const go = (url) => { location.href = url; };
  const send = async (who) => {
    const r = await fetch(`/buy/${key}/optin`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...who, tier, lang: document.documentElement.lang }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || "Something went wrong."), { shown: !!j.error });
    return j.url;
  };
  document.addEventListener("click", async (e) => {
    const a = e.target.closest('a[href*="/order?tier="]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    href = a.getAttribute("href"); tier = new URL(href, location.href).searchParams.get("tier") || "";
    const had = saved();
    if (had?.email) { try { go(await send(had)); } catch { go(href); } return; }
    dlg.querySelector("[data-optin-tier]").textContent = tier ? tier.toUpperCase() + " account" : "account";
    err.hidden = true; dlg.showModal();
    setTimeout(() => form.name.focus(), 50);
  });
  dlg.querySelector("[data-optin-close]").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    // The yes to texts from us (2026-12-18): optional and never ticked for them; the server needs a US mobile for it, and
    // passes it on to the order form as ?texts=1 so the order form's own box arrives ticked.
    const who = { name: form.name.value.trim(), email: form.email.value.trim(), mobile: form.mobile.value.trim(), texts: form.texts && form.texts.checked ? "1" : "", website: form.website.value };
    if (!who.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(who.email)) { err.textContent = "Add your name and email."; err.hidden = false; return; }
    const btn = form.querySelector("[type=submit]"); btn.disabled = true;
    try {
      const url = await send(who);
      try { localStorage.setItem(store, JSON.stringify({ name: who.name, email: who.email, mobile: who.mobile, texts: who.texts })); } catch {}
      go(url);
    } catch (x) {
      if (x.shown) { err.textContent = x.message; err.hidden = false; btn.disabled = false; } else go(href);
    }
  });
})();

/* Questions? Ask us (0264): the button shows only while Jeff and Joe can answer (the server says live or email).
   Messages go to their Telegram; their replies show here while the panel is open, and by email once the visitor has left. */
(() => {
  const root = document.getElementById("chat");
  if (!root) return;
  const key = root.dataset.salesKey, base = `/buy/${key}/chat`;
  const panel = root.querySelector(".chat-panel"), log = root.querySelector("[data-chat-log]"), form = root.querySelector("[data-chat-form]");
  const who = root.querySelector("[data-chat-who]"), sub = root.querySelector("[data-chat-sub]"), err = root.querySelector(".chat-err"), dot = root.querySelector(".chat-dot");
  const SUB = { live: "Joe and Jeff usually answer in a few minutes.", email: "Ask away, and we'll email you the answer." };
  let mode = "off", open = false, seen = 0, state = null, timer = 0;
  const paint = () => {
    sub.textContent = SUB[mode] || "";
    who.hidden = !!state?.email;
    const msgs = state?.messages || [];
    log.replaceChildren(...msgs.map((m) => {
      const d = document.createElement("div"); d.className = "chat-m " + (m.team ? "team" : "me");
      if (m.team && m.by) { const i = document.createElement("i"); i.textContent = m.by; d.append(i); }
      d.append(m.body); return d;
    }));
    if (msgs.length && !msgs.at(-1).team) {
      const n = document.createElement("p"); n.className = "chat-note";
      n.textContent = mode === "live" ? `Sent. If you leave before we answer, it goes to ${state.email}.` : `Sent. We'll email you at ${state.email}.`;
      log.append(n);
    }
    log.scrollTop = log.scrollHeight;
    const teamCount = msgs.filter((m) => m.team).length;
    dot.hidden = open || teamCount <= seen;
    if (open) seen = teamCount;
  };
  const pull = async () => {
    try {
      const r = await fetch(`${base}${open ? "?open=1" : ""}`, { credentials: "same-origin" });
      const j = await r.json();
      mode = j.mode; root.hidden = mode === "off" && !j.messages?.length;
      if (j.messages) state = j;
      paint();
    } catch {}
    clearTimeout(timer); timer = setTimeout(pull, open ? 4000 : 20000);
  };
  const toggle = (on) => {
    open = on; root.classList.toggle("open", on); panel.hidden = !on;
    root.querySelector(".chat-open").setAttribute("aria-expanded", String(on));
    if (on) { paint(); pull(); setTimeout(() => (state?.email ? form.message : form.name).focus(), 50); }
  };
  root.querySelectorAll("[data-chat-toggle]").forEach((b) => b.addEventListener("click", () => toggle(!open)));
  form.message.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const message = form.message.value.trim();
    if (!message) return;
    const body = { message, website: form.website.value, page: location.pathname };
    if (!state?.email) {
      body.name = form.name.value.trim(); body.email = form.email.value.trim();
      if (!body.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) { err.textContent = "Add your name and email so we can answer you."; err.hidden = false; return; }
    }
    err.hidden = true;
    const btn = form.querySelector("[type=submit]"); btn.disabled = true;
    try {
      const r = await fetch(base, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "That didn't send. Try again.");
      form.message.value = "";
      state = { ...(state || {}), email: state?.email || body.email, messages: j.messages };
      paint();
    } catch (x) { err.textContent = x.message; err.hidden = false; }
    btn.disabled = false;
  });
  pull();
})();
