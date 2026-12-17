/* PLATFORM, A STRANGER'S BUTTONS (Joe, 2026-12-15): the server says who is looking (data-pf-known on <main>, server.mjs).
   A known visitor (a quiz lead, a sign-up first visitor, a personal or email link) keeps the popup, and the tap alerts the
   rep. Anyone else would get a promise nobody can keep, so Start the business and Message me open the rep's own messages
   instead, the way Nueva's opportunity page does: a text on a phone when the rep has a number, else Messenger, else a text.
   With neither set, or no word from the server (GHL), the popup stays. Runs first, before the popup is wired. */
(()=>{const m=document.querySelector('main[data-pf-known]');if(!m||m.dataset.pfKnown!=='0')return;
 const box=document.querySelector('[data-has-text]'),has=k=>{const v=(box&&box.getAttribute(k)||'').trim();return !!v&&!/\{\{/.test(v)};
 const phone=matchMedia('(pointer:coarse)').matches,t=has('data-has-text'),d=has('data-has-dm');
 const pick=b=>phone&&t?b.dataset.text:d?b.dataset.dm:t?b.dataset.text:null;
 document.querySelectorAll('[data-pop][data-text]').forEach(b=>{const go=pick(b);if(!go)return;
  b.removeAttribute('data-pop');b.removeAttribute('data-tap');b.addEventListener('click',()=>{location.href=go})});})();

/* conectiv/c-opportunity-overview/c-opportunity-overview-reel: Joe's page's own script, as he sent it (2026-12-15), plus the platform lines at the end. */
{
const candles=(n,seed)=>{let s='',y=56,r=seed;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};const w=120/n;
  for(let i=0;i<n;i++){const d=(rnd()-.56)*11,o=y,c=Math.max(8,Math.min(62,y+d)),up=c<o,hi=Math.min(o,c)-2-rnd()*5,lo=Math.max(o,c)+2+rnd()*5,x=w*i+w/2,col=up?'#1EC8D8':'#5B648F';
    s+=`<line x1="${x}" x2="${x}" y1="${hi.toFixed(1)}" y2="${lo.toFixed(1)}" stroke="${col}" stroke-width=".8"/><rect x="${(x-w*.3).toFixed(1)}" y="${Math.min(o,c).toFixed(1)}" width="${(w*.6).toFixed(1)}" height="${Math.max(1.5,Math.abs(c-o)).toFixed(1)}" rx=".6" fill="${col}"/>`;y=c}
  return s};
document.querySelectorAll('#hi svg.cdl,#brands svg.cdl').forEach((e,i)=>e.innerHTML=candles(18,7+i*13));

const ck='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-7"/></svg>';
const x='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 3l6 6M9 3l-6 6"/></svg>';
const VS=[
 ['HOW YOU GET PAID','Paid once for a referral.','Paid for the life of the customer.','Most apps pay you one time. Conectiv pays a percentage every time your customer buys, today or months from now.'],
 ['WHAT YOU SHARE','One product line.','Two brands: health and wealth.','MyLife Wellness physical products plus the ConeqtX digital platform. Share one or both.'],
 ['THE MARKETING BUDGET','Billboards, TV and radio ads.','Paid to affiliates instead.','Conectiv puts no money into traditional advertising. It pays the people who share.'],
 ['THE PRODUCTS','Products nobody is asking for.','Things people already pay for.','Coffee, energy, sleep, gut health and skincare, plus financial education and travel perks.'],
 ['YOUR FOLLOWING','You need to be an influencer.','No following needed.','Share with people you already know, online or off.'],
 ['SUPPORT','Figure it out alone.','Live sessions and community.','Live market sessions with educators, plus local meetups, global events and online sessions.']];
document.getElementById('vsTrack').innerHTML=VS.map((v,i)=>`<div class="card vs"><div class="vh"><span class="vn">0${i+1}</span><span class="tag">${v[0]}</span></div><div class="them"><i>${x}</i><div><small>Typical company</small><span>${v[1]}</span></div></div><div class="us"><i>${ck}</i><div><small>Conectiv</small><strong>${v[2]}</strong><span>${v[3]}</span></div></div></div>`).join('');

const SW=[
 ['alive','Regular coffee','ALIVE','A collagen and superfoods latte for your morning routine.'],
 ['drive','Energy drinks','DRIVE','Clean energy, focus and memory support in a capsule.'],
 ['amaze','Gut health powders','AMAZE','A daily drink mix for cravings and gut health.'],
 ['dream','Sleep aids','DREAM','Capsules that support deep, restorative sleep.'],
 ['amplify','Department-store serums','AMPLIFY','A daily facial serum to plump, refine, brighten and lift.'],
 ['glow','Firming creams','GLOW','An instant firming serum to tighten, sculpt and blur.'],
 ['infuse','Pricey night creams','INFUSE','A nightly moisturizer to hydrate, repair and smooth.'],
 ['cx:CORE','Trading courses &amp; alert groups','ConeqtX Core','Live sessions with educators, educational trade alerts, an academy, plus budgeting, debt and credit tools.',['Live sessions','Trade alerts','Academy','Money Flow']],
 ['cx:PRO','Travel booking sites','ConeqtX Pro','Everything in Core, plus market scanning tools, getaways, resort certificates and travel and dining savings.',['Scan IQ','Getaways','Travel portal','Save Pro']]];
const ar='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
document.getElementById('swTrack').innerHTML=SW.map((s,i)=>{const cx=s[0].startsWith('cx:');
  const pic=cx?`<div class="pimg cx"><span class="cxh">CONEQTX<span>${s[0].slice(3)}</span></span><svg viewBox="0 0 120 70" preserveAspectRatio="none" class="cdl"></svg><span class="chips">${s[4].map(c=>`<b>${c}</b>`).join('')}</span></div>`:`<div class="pimg pw"><img src="/_p/conectiv/c-opportunity-overview/c-opportunity-overview-reel/assets/${s[0]}.webp" alt="MyLife Wellness ${s[2]}" loading="lazy"></div>`;
  return `<div class="card sw">${pic}<span class="brandtag${cx?' c':''}">${cx?'CONEQTX · WEALTH':'MYLIFE WELLNESS · HEALTH'}</span><span class="was"><s>${s[1]}</s>${ar}</span><h3>${s[2]}</h3><p>${s[3]}</p></div>`}).join('');
document.querySelectorAll('#swTrack svg.cdl').forEach((e,i)=>e.innerHTML=candles(18,31+i*17));

const RS=[
 ['TWO MASSIVE MARKETS','Health and wealth','People spend on their health and their money every single month. You\'re not creating demand. It\'s already there.'],
 ['RESIDUAL COMMISSIONS','Paid for the life of the customer','When a customer buys today, you earn. When they buy again months from now, you earn again.'],
 ['PHYSICAL + DIGITAL','Two vehicles, one engine','Share MyLife Wellness, ConeqtX, or both. Find the route that makes sense for you.'],
 ['DAILY-USE PRODUCTS','Things that get used up','Coffee, energy, sleep and skincare run out, so customers come back and re-order.'],
 ['BUILT FOR ANYONE','From 18 to 80','No matter your age, how big your social following is, or if you have none at all, this opportunity is open to everyone.'],
 ['BUILT FOR BUSY PEOPLE','Build it on your terms','Build at your own pace, around your job and family. Work from your phone, and let the system make it easier.']];
document.getElementById('rsTrack').innerHTML=RS.map((r,i)=>`<div class="card rcard"><span class="num2">0${i+1}</span><span class="tag">${r[0]}</span><h3>${r[1]}</h3><p>${r[2]}</p></div>`).join('');

const IC={cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
vid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>',
chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M7 15l4-4 3 3 6-7"/></svg>',
msg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
tent:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l2-5h14l2 5M3 10h18M5 10v10h14V10M9 20v-5h6v5"/></svg>',
link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'};
const SH=[
 {v:'<img src="/_p/conectiv/c-opportunity-overview/c-opportunity-overview-reel/assets/share-photo.webp" alt="A woman taking a selfie with her coffee at her kitchen table" loading="lazy" style="object-position:35% 30%">',ic:'cam',t:'No, you don\'t need a big following',h:'Post a photo of you using the products',p:'Snap a picture of you drinking your morning healthy coffee, or using any of the other products throughout the day. Real beats polished.'},
 {v:'<div class="live"><span class="lh"><span>● LIVE</span><small>Market session</small></span><svg viewBox="0 0 120 70" preserveAspectRatio="none" class="cdl"></svg><span class="lt">Educator walking through today\'s setup</span></div>',ic:'chart',t:'Share what you learn',h:'Share your thoughts on a ConeqtX live session',p:'Right after a live session, post a quick video about what you learned or what stood out to you.'},
 {v:'<img src="/_p/conectiv/c-opportunity-overview/c-opportunity-overview-reel/assets/share-video.webp" alt="A man filming a selfie video in his kitchen" loading="lazy" style="object-position:45% 25%"><span class="rec"><i></i>REC 0:15</span>',ic:'vid',t:'Just use your phone!',h:'Shoot a quick video',p:'Fifteen seconds of you taking the products, or talking about the Conectiv live sessions. The app gives you video ideas and captions.'},
 {v:'<div class="chat"><span class="bb me">Found a healthy coffee that tastes great. Want to try one?</span><span class="bb th">Yes! What is it? ☕</span></div>',ic:'msg',t:'Share it, naturally',h:'Text people you know',p:'A quick message to people who already spend money on coffee, skincare or learning to invest. We have scripts for you.'},
 {v:'<div class="prow"><img src="/_p/conectiv/c-opportunity-overview/c-opportunity-overview-reel/assets/alive.webp" alt=""><img src="/_p/conectiv/c-opportunity-overview/c-opportunity-overview-reel/assets/amaze.webp" alt=""><img src="/_p/conectiv/c-opportunity-overview/c-opportunity-overview-reel/assets/glow.webp" alt=""></div>',ic:'tent',t:'In person – totally optional',ip:1,h:'Bring it to local events',p:'Conectiv meetups, a table at a fair or gym, or a coffee with friends. Let people see and try the products.'},
 {v:'<div class="plan"><span class="ph">CONECTIV SHARK<b>Today\'s plan</b></span><span class="it"><i></i><span>Reach out to John &amp; Sally<em>Tap to see the script →</em></span></span><span class="it"><i></i><span>Follow up with Jack &amp; LaToya</span></span><span class="it"><i></i><span>Post your engagement post<em>Tap to view the idea →</em></span></span></div>',ic:'link',t:'Done-for-you daily action items',h:'Use the marketing system',p:'Ready-made posts, scripts and funnels, so you always know what to share and what to say.'}];
document.getElementById('shTrack').innerHTML=SH.map(c=>`<div class="card hc"><div class="hv">${c.v}<span class="ic">${IC[c.ic]}</span></div><div class="hb"><span class="ease${c.ip?' ip':''}">${c.t}</span><h3>${c.h}</h3><p>${c.p}</p></div></div>`).join('');
document.querySelectorAll('#shTrack svg.cdl').forEach((e,i)=>e.innerHTML=candles(20,91+i));

const FT=['Pre-built scripts','Pre-built funnels','Done-for-you posts','Full lead system','FB &amp; Reddit finder','Weekly mentorship','ChatGPT, Claude &amp; Muse enabled'];
document.getElementById('feats').innerHTML=FT.map((f,i)=>`<li style="--d:${(.35+i*.28).toFixed(2)}s"><i>${ck}</i><span>${f}</span></li>`).join('');

/* opportunity video: tap the thumbnail to play it in place, with sound */
const playV=v=>{if(v.classList.contains('on'))return;const el=document.createElement('video');el.src=v.dataset.src;el.controls=true;el.playsInline=true;el.setAttribute('playsinline','');v.appendChild(el);v.classList.add('on');const p=el.play();p&&p.catch(()=>{});
  el.addEventListener('error',()=>{const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;z-index:4;display:grid;place-items:center;padding:20px;text-align:center;color:#fff;background:rgba(6,10,28,.9)';d.textContent='The video could not load here.';v.appendChild(d)})};
document.querySelectorAll('.vid[data-src]').forEach(v=>{v.addEventListener('click',()=>playV(v));v.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();playV(v)}})});
/* app walkthrough: silent, plays while the system slide is on screen */
{const sv=document.getElementById('sharkVid');if(sv){sv.muted=true;new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const p=sv.play();p&&p.catch(()=>{})}else sv.pause()}),{threshold:.35}).observe(sv)}}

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
const map={hi:'',videos:'videos',brands:'model',model:'model',share:'model',why:'model',product:'product',reasons:'model',system:'system',go:'go'};
secs.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;rail.appendChild(a)});
const dots=[...rail.querySelectorAll('a')];
const so=new IntersectionObserver(es=>es.forEach(en=>{
  en.target.classList.toggle('act',en.isIntersecting);
  if(en.isIntersecting){const i=secs.indexOf(en.target);dots.forEach((d,j)=>d.classList.toggle('on',i===j));rail.style.color=en.target.dataset.c;
    const sid=map[en.target.id];navs.forEach(n=>n.classList.toggle('on',n.getAttribute('href')==='#'+sid));
    const on=navs.find(n=>n.classList.contains('on'));if(on){const nv=on.parentElement;nv.scrollTo({left:on.offsetLeft-nv.clientWidth/2+on.offsetWidth/2,behavior:'smooth'})}
    if(en.target.id!=='videos')document.querySelectorAll('#videos video').forEach(v=>v.pause())}
}),{threshold:.6});
secs.forEach(s=>so.observe(s));

// Fit every slide to one screen: shrink a too-tall slide down to 75%, past that let it grow taller.
const fitCheck=()=>{const mob=innerWidth<=700;secs.forEach(sec=>{const wr=sec.querySelector('.wrap'),up=sec.querySelector('.up');sec.classList.remove('fit-off');wr.style.zoom='';
  if(!mob)return;
  const top=wr.offsetTop,cb=top+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);const room=sec.clientHeight-(up?up.offsetHeight+12:8);
  if(cb<=room)return;
  const r=Math.floor(((room-top)/(cb-top))*1000)/1000-.004;
  if(r>=.75){wr.style.zoom=r}else sec.classList.add('fit-off')})};
const liftCues=()=>{const mob=innerWidth<=700;secs.forEach(sec=>{const up=sec.querySelector('.up'),wr=sec.querySelector('.wrap');if(!up||!wr)return;
  if(!mob||sec.classList.contains('fit-off')){up.style.bottom='';return}
  const contentBottom=wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);
  const free=sec.clientHeight-contentBottom-up.offsetHeight-10;
  up.style.bottom=(10+Math.max(0,Math.min(40,free*0.45)))+'px'})};
const placeArc=()=>{const h=document.getElementById('hi'),u=h&&h.querySelector('.up');if(!u)return;const b=parseFloat(getComputedStyle(u).bottom)||10,arc=b+u.offsetHeight+16;const wr=h.querySelector('.wrap'),cb=wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);h.style.setProperty('--arc',(h.clientHeight-arc<cb+8)?'-60px':arc+'px')};
const GROW={videos:['.vid',1.5],product:['.sw .pimg',1.6]};
const sbot=sec=>{const wr=sec.querySelector('.wrap');return wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0)};
const grow=()=>{document.querySelectorAll('[data-g]').forEach(e=>{e.style.removeProperty('height');e.removeAttribute('data-g')});
  if(innerWidth>700)return;fitCheck();
  for(const id in GROW){const sec=document.getElementById(id);if(!sec||sec.classList.contains('fit-off'))continue;const up=sec.querySelector('.up');
    const free=sec.clientHeight-sbot(sec)-(up?up.offsetHeight+22:12);if(free<6)continue;
    const els=[...sec.querySelectorAll(GROW[id][0])];if(!els.length)continue;const h=els[0].offsetHeight;
    let nh=Math.min(h+free,h*GROW[id][1]);if(id==='videos')nh=Math.min(nh,(innerWidth-56)*16/9);
    els.forEach(e=>{e.style.setProperty('height',nh+'px','important');e.setAttribute('data-g','')})}};
const fitLines=()=>{const L=[...document.querySelectorAll('h1 .ln,h2 .ln,h1 .s2')];L.forEach(e=>e.style.removeProperty('font-size'));
  L.forEach(e=>{if(getComputedStyle(e).whiteSpace!=='nowrap'&&!e.closest('.s2'))return;const box=e.closest('h1,h2');const W=box.clientWidth;if(!W)return;const g=document.createRange();g.selectNodeContents(e);const w=g.getBoundingClientRect().width;
    if(w>W+0.5){const fs=parseFloat(getComputedStyle(e).fontSize);e.style.setProperty('font-size',(fs*W/w*0.985).toFixed(2)+'px','important')}})};
const liftAll=()=>{fitLines();grow();fitCheck();liftCues();placeArc()};liftAll();addEventListener('resize',liftAll);addEventListener('load',liftAll);if(document.fonts)document.fonts.ready.then(liftAll);

document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth'})});
document.addEventListener('keydown',e=>{if(e.target.closest('.track')||e.target.closest('.vid'))return;const i=secs.findIndex(s=>s.classList.contains('act'));let j=-1;
  if(['ArrowDown','PageDown',' '].includes(e.key))j=i+1;if(['ArrowUp','PageUp'].includes(e.key))j=i-1;
  if(j>=0&&j<secs.length){e.preventDefault();secs[j].scrollIntoView({behavior:'smooth'})}});
}

/* PLATFORM: a popup button also opens its step, so a rep's own page alerts them that the lead tapped it (Joe 2026-12-15,
   "Go with 1"). On the lead router page there is no such step, and nothing happens. */
document.querySelectorAll('[data-tap]').forEach(b=>b.addEventListener('click',()=>{try{fetch(b.dataset.tap,{credentials:'same-origin',redirect:'manual',keepalive:true})}catch(e){}}));
/* A link whose setting is blank (a rep who hasn't filled it in) is taken off rather than leading nowhere. */
document.querySelectorAll('[data-needs]').forEach(a=>{const v=(a.getAttribute('data-needs')||'').trim();if(!v||/\{\{/.test(v))a.remove()});
