/* The chat demo in the Ask your AI section of every sales page (ai-hero.css): the /ai page's hero demo (src/house/ai.html),
   ChatGPT and Claude taking turns. The post card's picture is that system's own (data-post on .aix). */

(() => { if (!document.querySelector(".aix")) return;
// ---------- marks (Simple Icons, CC0; same paths as src/lib/ai-marks.mjs). Only ever beside the app's own name.
const MARKS = {
  gpt: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
  cld: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"
};
// The post the demo asks for: the system's own funnel when its page says so (data-post-* on .aix, build-sales-pages.mjs
// "aiPost"), else the quiz post every page showed before (2026-11-17).
const AIX = document.querySelector(".aix").dataset;
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const POST = { ask: AIX.postAsk || "Give me a post for my quiz", head: AIX.postHead || "Your quiz post",
  caption: AIX.postCaption || "Took a 60 second quiz and it called me out 😂 Want to see what yours says? Comment QUIZ and I'll send it.",
  link: AIX.postLink || "yourlink.com/quiz" };
const mark = (k) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${MARKS[k]}"/></svg>`;
document.querySelectorAll(".aix svg[data-mark]").forEach((s) => { s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("fill", "currentColor"); s.innerHTML = `<path d="${MARKS[s.dataset.mark]}"/>`; });

const ICON = "/_pf/shark-icon.png";
const POST_IMG = document.querySelector(".aix").dataset.post;
const CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const SEND = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- the Shark cards each demo draws (shaped like src/lib/ai-cards.mjs's)
// The LEADER demo's company words: data-nudge, data-ask, data-fn-title, data-fn-head, data-fn-sub, data-fn-btn and data-no-funnel on
// the .aix-chat[data-demo=leader] element. Left out, GLP's (IGNYT) words, so glp-leader.html is unchanged.
const LD = (document.querySelector(".aix-chat[data-demo=leader]") || {}).dataset || {};
const LW = { nudge: LD.nudge || "I've got IGNYT samples for you if you want a few to hand out.", ask: LD.ask || "Make me a funnel for my IGNYT samples",
  fnTitle: LD.fnTitle || "IGNYT free sample", fnHead: LD.fnHead || "Try IGNYT free", fnSub: LD.fnSub || "Tell me where to send your sample.",
  fnBtn: LD.fnBtn || "Send my sample", noFunnel: "noFunnel" in LD };
const CARDS = {
  today: () => `<div class="sc"><div class="sc-h"><img src="${ICON}" alt="">Today's list<span class="ct" data-ct>1 of 5</span></div>
    <ul>${["Reach out to 2 new people", "Post to your stories", "Post once to your feed", "Join a conversation", "Follow up with Maria"]
      .map((t, i) => `<li class="${i === 0 ? "done" : ""}"><span class="bx">${CHECK}</span><span class="t">${t}</span></li>`).join("")}</ul>
    <div class="sc-foot">Follow up first: <b>Maria R.</b> replied last night.</div></div>`,
  lead: () => `<div class="sc sc-lead"><div class="who"><span class="av">MR</span><div><b>Maria R.</b><small>Free Starter Guide · 2 days ago</small></div></div>
    <div class="kv"><div><i>She told you</i>"Mornings are crazy, I need something easy."</div><div><i>Open with</i>"Hey Maria! Did you get a chance to look at the guide yet?"</div></div></div>`,
  post: () => `<div class="sc"><div class="sc-h"><img src="${ICON}" alt="">${esc(POST.head)}</div>
    <div class="sc-post"><img src="${POST_IMG}" alt=""><p>${esc(POST.caption)}<br><br><span style="color:#6D28D9">${esc(POST.link)}</span></p></div>
    <div class="sc-btns"><span class="sc-btn pri">Copy caption</span><span class="sc-btn">Show me another</span></div></div>`,
  write: () => `<div class="sc"><div class="sc-h"><img src="${ICON}" alt="">2 texts for Dana</div>
    <div class="draft"><small>Easy</small>Hey Dana! No pressure, just checking you got the guide okay. Any questions?</div>
    <div class="draft"><small>Friendly</small>Hi Dana, I know life gets busy 🙂 Want me to send the link again?</div></div>`,
  check: () => `<div class="sc"><div class="sc-h"><img src="${ICON}" alt="">1 thing to change</div>
    <div class="fix"><b>!</b><span>"Guaranteed $5k a month" is a promise your company doesn't allow.</span></div>
    <div class="draft"><small>Try this</small>I started this on the side and I love it. Want to see how it works? Comment INFO.</div></div>`,
  week: () => `<div class="sc"><div class="sc-h"><img src="${ICON}" alt="">Your week</div>
    <div class="wk">${[40, 70, 30, 90, 60, 80, 50].map((h) => `<i data-h="${h}"></i>`).join("")}</div>
    <div class="stats"><div><b>9</b><small>posts</small></div><div><b>4</b><small>new leads</small></div><div><b>12</b><small>follow ups</small></div></div></div>`,
  tick: () => `<div class="sc"><div class="ticked"><span class="bx">${CHECK}</span><div><b>Post to your stories</b><br><span style="font-size:12.5px;color:#6E6788">Ticked off in the app</span></div></div>
    <div class="prog"><i></i></div><div class="sc-foot"><b>3 of 5</b> done today. Two to go.</div></div>`,
  // LEADER (each {system}-leader page's demo, data-demo="leader"; the company's words come from the element's data-* (LW), GLP's by default)
  team: () => `<div class="sc"><div class="sc-h"><img src="${ICON}" alt="">Your team this week</div>
    <ul class="tw">${[["Sara M.", "Reached out to 9"], ["Tom R.", "Reached out to 6"], ["Linda P.", "Reached out to 4"], ["Marcus B.", "Hasn't opened the app in 6 days", 1]]
      .map(([n, t, q]) => `<li${q ? ' class="nudge"' : ""}><b>${n}</b><span>${t}</span></li>`).join("")}</ul>
    <div class="sc-foot"><b>3 of 4</b> reached out this week.</div></div>`,
  nudge: () => `<div class="sc"><div class="sc-h"><img src="${ICON}" alt="">2 texts for Marcus</div>
    <div class="draft"><small>Easy</small>Hey Marcus! Missed you this week. Want to hop on Thursday's call with me?</div>
    <div class="draft"><small>Friendly</small>Hi Marcus, no pressure 🙂 ${LW.nudge}</div></div>`,
  challenge: () => `<div class="sc"><div class="sc-h"><img src="${ICON}" alt="">7-day reset<span class="ct">Draft</span></div>
    <ul>${["Day 1: Make your list of 20 people", "Day 2: Reach out to 3 of them", "Day 3: Post your story", "Day 4: Hand out 2 samples"]
      .map((t) => `<li><span class="bx">${CHECK}</span><span class="t">${t}</span></li>`).join("")}</ul>
    <div class="sc-foot">For your team. They join in the app and tap Done each day.</div></div>`,
  funnel: () => `<div class="sc"><div class="sc-h"><img src="${ICON}" alt="">${LW.fnTitle}<span class="ct">Draft</span></div>
    <div class="fn"><b>${LW.fnHead}</b><span>${LW.fnSub}</span><i>Your name</i><i>Your mobile</i><em>${LW.fnBtn}</em></div>
    <div class="sc-foot">Publish it in the app, then share it with your team.</div></div>`,
};
// What happens to a card once it's on screen (ticks tick, bars grow)
const PLAY = {
  async today(el) { const li = el.querySelectorAll("li"); const ct = el.querySelector("[data-ct]");
    for (let i = 1; i < 3; i++) { await wait(900); li[i].classList.add("done"); ct.textContent = `${i + 1} of 5`; } },
  async week(el) { await wait(200); el.querySelectorAll(".wk i").forEach((b, i) => setTimeout(() => (b.style.height = b.dataset.h + "%"), i * 90)); },
  async tick(el) { const li = el.querySelector(".ticked"); await wait(500); li.classList.add("done"); li.querySelector(".bx").style.cssText = "background:#7C3AED;border-color:#7C3AED"; li.querySelector(".bx svg").style.cssText = "opacity:1;transform:none"; el.querySelector(".prog i").style.width = "60%"; },
};

// ---------- the scripts: who says what, which tool runs, which card draws
const S = {
  today: [["user", "What's on my list today?"], ["tool", "today"], ["card", "today"], ["ai", "3 of 5 done. Next, follow up with Maria. She replied last night."]],
  lead: [["user", "Help me get ready to call Maria"], ["tool", "lead"], ["card", "lead"], ["ai", "Keep it light. Ask about her mornings first."]],
  post: [["user", POST.ask], ["tool", "campaign_post"], ["card", "post"]],
  write: [["user", "Write a text to someone who went quiet"], ["tool", "shark_write"], ["card", "write"], ["ai", "Pick one and send it from your phone."]],
  check: [["user", "Check this before I post it: \"Guaranteed $5k a month from your phone!\""], ["tool", "check_my_post"], ["card", "check"]],
  week: [["user", "How did my week go?"], ["tool", "my_week"], ["card", "week"], ["ai", "Your best week yet. Next: follow up with your 4 new leads."]],
  tick: [["user", "I posted my story"], ["tool", "tick_off"], ["card", "tick"]],
  team: [["user", "Who on my team needs a nudge?"], ["tool", "my_team"], ["card", "team"], ["ai", "Marcus. He hasn't opened the app in 6 days. Want a text to send him?"]],
  nudge: [["user", "Yes, write a text for Marcus"], ["tool", "shark_write"], ["card", "nudge"], ["ai", "Pick one and send it from your phone."]],
  challenge: [["user", "Set up a 7-day challenge, starting Monday"], ["tool", "make_challenge"], ["card", "challenge"], ["ai", "It's saved as a draft. Check it in the app and tap Start it."]],
  funnel: [["user", LW.ask], ["tool", "make_page"], ["card", "funnel"]],
  voice: [["voice"], ["user", "Who should I follow up with first?"], ["tool", "follow_ups"], ["ai", "Maria first, she replied last night. Then Dana, it's been 3 days since she grabbed your guide."]],
};
const HERO = [["today", "gpt"], ["post", "cld"], ["write", "gpt"], ["check", "cld"]];
const LEADER = [["team", "gpt"], ["nudge", "gpt"], ["challenge", "cld"], ...(LW.noFunnel ? [] : [["funnel", "cld"]])];   // challenges on for every system (Jeff 2026-12-29: "make live for all systems")

function frame(el) {
  const host = el.dataset.host;
  el.innerHTML = `<div class="chat-top"><span class="dots"><i></i><i></i><i></i></span>${mark(host)}<span>${host === "gpt" ? "ChatGPT" : "Claude"}</span></div>
    <div class="chat-body"></div>
    <div class="chat-input"><span class="typed">${host === "gpt" ? "Ask anything" : "Reply to Claude..."}</span><span class="send">${SEND}</span></div>`;
}
function setHost(el, host) {
  el.dataset.host = host;
  const top = el.querySelector(".chat-top");
  top.innerHTML = `<span class="dots"><i></i><i></i><i></i></span>${mark(host)}<span>${host === "gpt" ? "ChatGPT" : "Claude"}</span>`;
  const t = el.querySelector(".typed"); if (t) t.textContent = host === "gpt" ? "Ask anything" : "Reply to Claude...";
}
const add = (body, cls, html) => { const d = document.createElement("div"); d.className = "m " + cls; d.innerHTML = html; body.appendChild(d);
  while (body.scrollHeight > body.clientHeight + 4 && body.children.length > 1) body.removeChild(body.firstElementChild); return d; };

async function play(el, script) {
  const body = el.querySelector(".chat-body"); const typed = el.querySelector(".typed"); const host = el.dataset.host;
  for (const [kind, val] of script) {
    if (kind === "voice") { const v = add(body, "m-ai", `<div class="wave">${Array.from({ length: 22 }, (_, i) => `<i style="animation-delay:${(i % 7) * -0.13}s"></i>`).join("")}</div>`); await wait(1800); v.remove(); continue; }
    if (kind === "user") {
      if (typed && el.dataset.input) { typed.classList.add("on"); typed.textContent = "";
        for (const ch of val) { typed.textContent += ch; await wait(34); }
        await wait(300); typed.classList.remove("on"); typed.textContent = host === "gpt" ? "Ask anything" : "Reply to Claude..."; }
      add(body, "m-user", val.replace(/</g, "&lt;")); await wait(500);
    } else if (kind === "tool") {
      const t = add(body, "m-tool", `<img src="${ICON}" alt=""><span>Marketing Shark</span><span class="spin"></span><span class="ok">✓</span>`);
      await wait(1100); t.classList.add("done");
    } else if (kind === "card") {
      const c = add(body, "m-card", CARDS[val]()); await wait(400); if (PLAY[val]) await PLAY[val](c);
      await wait(400);
    } else if (kind === "ai") {
      const a = add(body, "m-ai", ""); for (const w of val.split(" ")) { a.textContent += (a.textContent ? " " : "") + w; await wait(55); }
    }
  }
}
async function loop(el) {
  if (el.dataset.demo === "hero" || el.dataset.demo === "leader") {
    const list = el.dataset.demo === "leader" ? LEADER : HERO; let i = 0;
    for (;;) { const [k, h] = list[i++ % list.length]; if (k === "nudge") { await play(el, S[k]); await wait(3200); continue; } setHost(el, h); el.querySelector(".chat-body").innerHTML = ""; await play(el, S[k]); await wait(3200); }
  }
  for (;;) { el.querySelector(".chat-body").innerHTML = ""; await play(el, S[el.dataset.demo]); await wait(5200); }
}
const started = new WeakSet();
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting && !started.has(e.target)) { started.add(e.target); loop(e.target); }
}), { threshold: 0.35 });
document.querySelectorAll(".aix .aix-chat[data-demo]").forEach((el) => { frame(el); io.observe(el); });

})();
