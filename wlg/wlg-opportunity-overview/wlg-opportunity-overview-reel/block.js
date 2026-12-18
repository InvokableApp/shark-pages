/* PLATFORM, A STRANGER'S BUTTONS (as the opportunity page of migration 1571): the server says who is looking (data-pf-known on
   <main>, server.mjs). A known visitor (a quiz lead, a sign-up first visitor, a personal or email link) keeps the popup, and the
   tap alerts the rep. Anyone else would get a promise nobody can keep, so Start getting licensed and Message me open the rep's
   own messages instead: a text on a phone when the rep has a number, else Messenger, else a text. With neither set, or no word
   from the server, the popup stays. Runs first, before the popup is wired. */
(()=>{const m=document.querySelector('main[data-pf-known]');if(!m||m.dataset.pfKnown!=='0')return;
 const box=document.querySelector('[data-has-text]'),has=k=>{const v=(box&&box.getAttribute(k)||'').trim();return !!v&&!/\{\{/.test(v)};
 const phone=matchMedia('(pointer:coarse)').matches,t=has('data-has-text'),d=has('data-has-dm');
 const pick=b=>phone&&t?b.dataset.text:d?b.dataset.dm:t?b.dataset.text:null;
 document.querySelectorAll('[data-pop][data-text]').forEach(b=>{const go=pick(b);if(!go)return;
  b.removeAttribute('data-pop');b.removeAttribute('data-tap');b.addEventListener('click',()=>{location.href=go})});})();

/* wlg/wlg-opportunity-overview/wlg-opportunity-overview-reel: the cards, the carousels, the popup and the one-screen fit. */
{
/* A setting that is blank (a rep who hasn't filled it in) takes its card or link off rather than leading nowhere. */
document.querySelectorAll('[data-needs]').forEach(a=>{const v=(a.getAttribute('data-needs')||'').trim();if(!v||/\{\{/.test(v))a.remove()});
/* The call link as the rep typed it: a bare address gets https://. */
document.querySelectorAll('a[data-url]').forEach(a=>{const v=(a.getAttribute('href')||'').trim();if(v&&!/^[a-z][a-z0-9+.-]*:/i.test(v))a.setAttribute('href','https://'+v.replace(/^\/+/,''))});

const ck='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-7"/></svg>';
const x='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 3l6 6M9 3l-6 6"/></svg>';
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const IC={
 home:ic('<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>'),
 person:ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
 umbrella:ic('<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 12v7a2 2 0 0 0 4 0"/>'),
 shield:ic('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
 heart:ic('<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'),
 chat:ic('<path d="M4 5h16v11H9l-5 4z"/>'),
 book:ic('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>'),
 script:ic('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h5"/>'),
 video:ic('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>'),
 stage:ic('<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9L9.5 8z"/>'),
 building:ic('<path d="M3 21h18M5 21V5l7-2 7 2v16M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4"/>'),
 key:ic('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>'),
 phone:ic('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'),
 post:ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/>'),
 list:ic('<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'),
 hand:ic('<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6.5 7S5 18.5 4 16l-1.5-3.5a1.5 1.5 0 0 1 2.6-1.5L8 14"/>')};

/* A SECOND LOOK: what people picture, then how it works now (join.worrelifegroup.com: "Life insurance is sold by phone and
   Zoom now, to people who raised their hand."; "Build an agency you own, on your schedule"; "21 top carriers"). */
const VS=[
 ['HOW YOU REACH PEOPLE','Knocking on doors and cold calls.','By phone and Zoom.','Most life insurance is done by phone and Zoom now, often with people who asked to hear about it.'],
 ['WHAT YOU DO','Pushing a policy on people.','Explaining it in plain words.','You help a family see what would happen if they lost an income, and what fits their budget. They decide.'],
 ['HOW YOU LEARN IT','Figuring it out alone.','Scripts, training and a team.','A free licensing course, scripts, live Zoom training and a leader you can call with questions.'],
 ['YOUR SCHEDULE','A boss and set hours.','An agency you own.','You work as an independent agent, on your own schedule. It\'s a business you build, not a job.'],
 ['WHAT YOU CAN OFFER','One company\'s policies.','21 top carriers.','Through Family First Life you contract with the carriers, so you can find what fits each family.']];
document.getElementById('vsTrack').innerHTML=VS.map((v,i)=>`<div class="card vs"><div class="vh"><span class="vn">0${i+1}</span><span class="tag">${v[0]}</span></div><div class="them"><i>${x}</i><div><small>What you might picture</small><span>${v[1]}</span></div></div><div class="us"><i>${ck}</i><div><small>How it works now</small><strong>${v[2]}</strong><span>${v[3]}</span></div></div></div>`).join('');

/* WHY LIFE INSURANCE (Joe: "here's why you should really consider it ... AI and recession proof ... gonna get bigger and bigger").
   No figures: none sourced, so the gap is said without a number. */
const WHY=[
 ['home','EVERY FAMILY','Every family needs a plan','If a parent passed away, the mortgage, the car payment and the grocery bill would still come. Life insurance is how a family keeps their home and their plans.'],
 ['person','A REAL PERSON','People want a person to explain it','A computer can answer a question. When it\'s about protecting their kids, most people want someone they trust to walk them through it, and that\'s a job for a person.'],
 ['umbrella','GOOD TIMES AND BAD','Needed when the economy is up or down','Families need protection in a good year and in a hard one. A hard year is often when people think most about who would take care of their family.'],
 ['shield','MANY FAMILIES ARE SHORT','Lots of families have too little, or none','Many families have no life insurance at all, or only a small policy through work that may not follow them if they change jobs.'],
 ['heart','NEW REASONS EVERY DAY','It keeps getting bigger','Every day people buy a home, have a baby, get married or start a business. Each one is a reason to look at life insurance.'],
 ['hand','SAID NO BEFORE?','You don\'t need to be a salesperson','If you\'ve said "I don\'t want to sell insurance," you\'re in good company: Eric Worre said it for almost 40 years. This is helping people understand a plan, and your team teaches you how, step by step.']];
document.getElementById('whyTrack').innerHTML=WHY.map((r,i)=>`<div class="card rcard"><div class="rh"><span class="ric">${IC[r[0]]}</span><span class="num2">0${i+1}</span></div><span class="tag">${r[1]}</span><h3>${r[2]}</h3><p>${r[3]}</p></div>`).join('');

/* HOW YOU'D SHARE IT: people you know, posting, leads, the upline before you're licensed, the system. */
const SH=[
 {v:'<div class="chat"><span class="bb me">Congrats on the new house! 🏡 Have you two set anything up for the mortgage if something happened?</span><span class="bb th">Honestly, no. We should look at that.</span></div>',ic:'chat',t:'No big following needed',h:'Talk to people you already know',p:'Friends, family, coworkers, the neighbor who just had a baby. The app gives you the words to start the conversation.'},
 {v:'<div class="fpost"><span class="fh"><i></i><span><b>You</b><small>Just now</small></span></span><span class="ft">Passed my exam today! 🎉 Officially a licensed life insurance agent. Thank you to my team for the help.</span><span class="fr">👍 ❤️ 42 · 18 comments</span></div>',ic:'post',t:'Share your story',h:'Post on Facebook and Instagram',p:'Post why you got into this, the day you pass your exam, or a family you helped protect. The app gives you a post idea every day.'},
 {v:'<div class="leads"><span class="lh">NEW REQUESTS</span><span class="ld"><i></i><span>Sarah M.<small>Asked about life insurance</small></span></span><span class="ld"><i></i><span>James T.<small>Asked about mortgage protection</small></span></span></div>',ic:'list',t:'People who asked',h:'Call leads',p:'Leads are people who filled in a form asking about life insurance. Your team shows you where to get them and what to say when you call.'},
 {v:'<div class="hand"><span class="hp"><i>'+IC.person+'</i><b>You</b><small>Studying</small></span><span class="harr"></span><span class="hp up2"><i>'+IC.shield+'</i><b>Your upline</b><small>Licensed</small></span></div>',ic:'person',t:'Before you\'re licensed',h:'Your upline helps the people you bring',p:'While you study, you can still invite people. A licensed leader on your team talks with them about coverage, and you learn by watching.'},
 {v:'<div class="plan"><span class="ph">WLG SHARK<b>Today\'s plan</b></span><span class="it"><i></i><span>Message Linda &amp; Tom<em>Tap to see the script →</em></span></span><span class="it"><i></i><span>Follow up with Marcus</span></span><span class="it"><i></i><span>Post your story<em>Tap to see the idea →</em></span></span></div>',ic:'phone',t:'Done-for-you daily steps',h:'Use the marketing system',p:'Ready-made posts, scripts and funnels, so you always know who to reach out to and what to say.'}];
document.getElementById('shTrack').innerHTML=SH.map(c=>`<div class="card hc"><div class="hv">${c.v}<span class="ic">${IC[c.ic]}</span></div><div class="hb"><span class="ease">${c.t}</span><h3>${c.h}</h3><p>${c.p}</p></div></div>`).join('');

/* WHY WORRE LIFE GROUP (join.worrelifegroup.com, read 2026-12-18: free licensing course; proven scripts, live training and
   mentorship; live every week, trainings and team calls on Zoom; Eric's events; the Dream Factory, Worre Studios; build an
   agency you own, on your schedule). */
const WL=[
 ['book','FREE LICENSING COURSE','A free course to get licensed','The course that gets you ready for your state exam is free when you join.'],
 ['script','SCRIPTS AND MENTORSHIP','Scripts, live training and a mentor','Know what to say on every call, and have a leader who answers your questions.'],
 ['video','LIVE EVERY WEEK','Weekly Zoom trainings and team calls','Join from home, learn something new and hear what\'s working for the team.'],
 ['stage','ERIC\'S EVENTS','Learn in the room with Eric','Eric Worre has hosted some of the biggest events in the profession. Go with your team.'],
 ['building','THE DREAM FACTORY','A home base in Las Vegas','Worre Studios is now Worre Life Group\'s Dream Factory, a place to come train and spend time with the team.'],
 ['key','YOUR OWN AGENCY','Build an agency you own','Work on your own schedule as an independent agent, and build a team of your own when you\'re ready.']];
document.getElementById('wlTrack').innerHTML=WL.map((r,i)=>`<div class="card rcard wl"><div class="rh"><span class="ric">${IC[r[0]]}</span><span class="num2">0${i+1}</span></div><span class="tag">${r[1]}</span><h3>${r[2]}</h3><p>${r[3]}</p></div>`).join('');
document.querySelector('.cgrid').innerHTML=Array.from({length:21},(_,i)=>`<i style="--d:${(i*.06).toFixed(2)}s"></i>`).join('');

const FT=['Ready-made funnels','Lead alerts on your phone','A post idea every day','Who to talk to today','Scripts for every message','Follow-up reminders'];
document.getElementById('feats').innerHTML=FT.map((f,i)=>`<li style="--d:${(.35+i*.28).toFixed(2)}s"><i>${ck}</i><span>${f}</span></li>`).join('');

for(const car of document.querySelectorAll('.car')){
  const tr=car.querySelector('.track'),cnt=car.querySelector('.count'),bs=car.querySelectorAll('.ctl button'),cards=[...tr.children];
  const idx=()=>{const w=(cards[0].offsetWidth||1)+14;return Math.min(cards.length-1,Math.round(tr.scrollLeft/w))};
  const upd=()=>{const i=idx();const fp=i===0&&cnt.dataset.first;cnt.textContent=fp?cnt.dataset.first:`${i+1} OF ${cards.length}`;bs[0].style.display=fp?'none':'';bs[0].disabled=i===0;bs[1].disabled=i===cards.length-1};
  bs.forEach(b=>b.addEventListener('click',()=>{const i=Math.max(0,Math.min(cards.length-1,idx()+(+b.dataset.dir)));tr.scrollTo({left:cards[i].offsetLeft-tr.offsetLeft,behavior:'smooth'})}));
  tr.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
  tr.tabIndex=0;tr.setAttribute('aria-label','Swipe for more cards');
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight')bs[1].click();if(e.key==='ArrowLeft')bs[0].click()});
  upd();
}

{const pop=document.getElementById('pop'),msg=document.getElementById('popM');let last=null;
 const close=()=>{pop.classList.remove('on');if(last)last.focus()};
 document.querySelectorAll('[data-pop]').forEach(b=>b.addEventListener('click',()=>{last=b;msg.textContent=b.dataset.pop;pop.classList.add('on');pop.querySelector('.ok').focus()}));
 pop.querySelectorAll('.x,.ok').forEach(b=>b.addEventListener('click',close));
 pop.addEventListener('click',e=>{if(e.target===pop)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop.classList.contains('on'))close()});}

const secs=[...document.querySelectorAll('main section')],rail=document.getElementById('rail'),navs=[...document.querySelectorAll('nav.top a.l')];
const map={hi:'',videos:'videos',look:'why',why:'why',share:'why',wlg:'wlg',start:'start',system:'system',go:'go'};
secs.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;rail.appendChild(a)});
const dots=[...rail.querySelectorAll('a')];
const so=new IntersectionObserver(es=>es.forEach(en=>{
  en.target.classList.toggle('act',en.isIntersecting);
  if(en.isIntersecting){const i=secs.indexOf(en.target);dots.forEach((d,j)=>d.classList.toggle('on',i===j));rail.style.color=en.target.dataset.c;
    const sid=map[en.target.id];navs.forEach(n=>n.classList.toggle('on',n.getAttribute('href')==='#'+sid));
    const on=navs.find(n=>n.classList.contains('on'));if(on){const nv=on.parentElement;nv.scrollTo({left:on.offsetLeft-nv.clientWidth/2+on.offsetWidth/2,behavior:'smooth'})}}
}),{threshold:.6});
secs.forEach(s=>so.observe(s));

/* Fit every slide to one phone screen: shrink a too-tall slide down to 75%, past that let it grow taller. */
const cbot=wr=>wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);
const fitCheck=()=>{const mob=innerWidth<=700;secs.forEach(sec=>{const wr=sec.querySelector('.wrap'),up=sec.querySelector('.up');sec.classList.remove('fit-off');wr.style.zoom='';
  if(!mob)return;
  const top=wr.offsetTop,cb=cbot(wr),room=sec.clientHeight-(up?up.offsetHeight+12:8);
  if(cb<=room)return;
  const r=Math.floor(((room-top)/(cb-top))*1000)/1000-.004;
  if(r>=.75){wr.style.zoom=r}else sec.classList.add('fit-off')})};
const liftCues=()=>{const mob=innerWidth<=700;secs.forEach(sec=>{const up=sec.querySelector('.up'),wr=sec.querySelector('.wrap');if(!up||!wr)return;
  if(!mob||sec.classList.contains('fit-off')){up.style.bottom='';return}
  const free=sec.clientHeight-cbot(wr)-up.offsetHeight-10;
  up.style.bottom=(10+Math.max(0,Math.min(40,free*0.45)))+'px'})};
const liftAll=()=>{fitCheck();liftCues()};liftAll();addEventListener('resize',liftAll);addEventListener('load',liftAll);if(document.fonts)document.fonts.ready.then(liftAll);

document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth'})});
document.addEventListener('keydown',e=>{if(e.target.closest('.track'))return;const i=secs.findIndex(s=>s.classList.contains('act'));let j=-1;
  if(['ArrowDown','PageDown',' '].includes(e.key))j=i+1;if(['ArrowUp','PageUp'].includes(e.key))j=i-1;
  if(j>=0&&j<secs.length){e.preventDefault();secs[j].scrollIntoView({behavior:'smooth'})}});
}

/* PLATFORM: a button also opens its step in the background, so the rep's own page alerts them that the lead tapped it
   (Start getting licensed, Message me, Join the call). On a page with no such step, nothing happens. */
document.querySelectorAll('[data-tap]').forEach(b=>b.addEventListener('click',()=>{try{fetch(b.dataset.tap,{credentials:'same-origin',redirect:'manual',keepalive:true})}catch(e){}}));
