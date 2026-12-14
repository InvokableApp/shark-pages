/* beneve/b-opportunity-overview/opportunity-overview-reel: Joe's script (opportunity/), with the platform's pieces first. Picture paths are the block's own folder:
   a path a script builds is read against the page address, so it is written in full (as the Product Overview Page). */
/* In a frame (the app's preview): block.css lets the screens scroll on an iPhone there. (As GLP's pages.) */
try{if(window.top!==window.self)document.documentElement.classList.add('in-frame')}catch(e){document.documentElement.classList.add('in-frame')}
/* A button whose value didn't come through leaves the page, or takes its data-alt-href when that one's value did.
   On a computer, where a text link may open nothing, Messenger comes first when the rep has it. (As GLP's pages.)
   data-needs-not is the other half: words shown only while the value is missing (the hero reads "Hi!" with no name). */
{const desk=matchMedia('(hover:hover) and (pointer:fine)').matches;
const has=v=>{v=(v||'').trim();return !!v&&!/^(https?:\/\/)?$|\{\{/.test(v)};
for(const el of document.querySelectorAll('[data-needs-not]'))if(has(el.getAttribute('data-needs-not')))el.remove();
for(const el of document.querySelectorAll('[data-needs]')){
  const ok=k=>has(el.getAttribute(k));
  if(ok('data-needs')&&!(desk&&ok('data-alt-needs')))continue;
  if(el.hasAttribute('data-alt-href')&&ok('data-alt-needs')){const a=el.matches('a')?el:el.querySelector('a.btn');a.href=el.getAttribute('data-alt-href');continue}
  el.remove();
}}
/* The still goes when its video plays (or the tap lands in the player, if Vimeo's script didn't come). (As GLP's pages.) */
for(const v of document.querySelectorAll('.vid')){
  const go=()=>v.classList.add('on');let n=0;
  (function hook(){const f=v.querySelector('.qv iframe');
    if(!f){if(n++<60)setTimeout(hook,200);return}
    addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement===f)go()},300));
    const ready=()=>{try{new Vimeo.Player(f).on('play',go)}catch(e){}};
    if(window.Vimeo)return ready();
    const s=document.createElement('script');s.src='https://player.vimeo.com/api/player.js';s.onload=ready;document.head.appendChild(s);
  })();
}
/* This page is English in every language until it has its own translation (block.<lang>.html). */
document.documentElement.lang='en';document.documentElement.removeAttribute('dir');
// if an image fails to load (spotty connection), try it once more
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&!t.dataset.r){t.dataset.r='1';setTimeout(()=>{t.src=t.src.split('?')[0]+'?r='+Date.now()},400)}},true);
{
const ck='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-7"/></svg>';
const x='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 3l6 6M9 3l-6 6"/></svg>';
const VS=[
 ['THE PAYOUT','About 38 to 42 cents of every dollar paid out.','65% paid out to Influencers.','Beneve pays out 65% of company-wide commissionable sales. On average, that is over 50% more than typical.'],
 ['HOW YOU EARN','Built around recruiting.','Earn on product sales.','Commissions when people buy. Building a team is optional.'],
 ['YOUR BUSINESS','Restrictive corporate policies.','An Influencer Bill of Rights.','Protects your ownership of your business, your commission check and your social media channels.'],
 ['THE PRODUCTS','Products nobody is asking for.','The biggest wellness conversations.','Metabolism and healthy weight management, hormone health, peptides, gut health and energy.'],
 ['YOUR FOLLOWING','You need to be an influencer.','No following needed.','Share with people you already know, online or off.'],
 ['LEADERSHIP','Figuring it out as they go.','Built by industry veterans.','A team with years of experience in this industry that set out to do it better.']];
document.getElementById('vsTrack').innerHTML=VS.map((v,i)=>`<div class="card vs"><div class="vh"><span class="vn">0${i+1}</span><span class="tag">${v[0]}</span></div><div class="them"><i>${x}</i><div><small>Typical company</small><span>${v[1]}</span></div></div><div class="us"><i>${ck}</i><div><small>Beneve</small><strong>${v[2]}</strong><span>${v[3]}</span></div></div></div>`).join('');
const SW=[
 ['coffee-original','Regular coffee','Xcelerate Original Coffee','Full-strength nootropic coffee with premium Arabica and cognitive support ingredients.',1],
 ['watermelon','Energy drinks','Xcelerate Watermelon Berry','A fruity nootropic energy drink for clean energy and focus. No coffee needed.',1],
 ['coffee-lite-v2','Half-caf coffee','Xcelerate Coffee Lite','A lighter, time-released coffee with less caffeine for steadier energy.',1],
 ['electrolytes','Sugary sports drinks','Electrolytes','Macrominerals, trace minerals and B vitamins to replenish electrolytes every day.',1],
 ['luxe','Collagen powders','Luxe Liquid Collagen Peptides','Liquid collagen with Yüth™ Spermidine for healthy hair, skin, nails and joints.',1],
 ['gut-advantage','Probiotics','Gut Advantage','Pre-, pro- and postbiotics with butyrate and colostrum to support digestive wellness.',1],
 ['glutathione','Antioxidant supplements','Glutathione+','Glutathione, DIM and Xanthohumol for daily hormone and cellular support.',1],
 ['glucoguard','Craving-control products','GlucoGuard','Support for cravings, balanced eating and healthy weight management.',1],
 ['creatine','Creatine tubs','Creatine + HMB','Supports lean muscle, strength and recovery as you age.',1],
 ['amino-surge','Amino acid powders','Amino Surge','A complete essential amino acid blend for lean muscle maintenance.',1],
 ['renew','Department-store face cream','Renew','A face and neck cream with a Quad Peptide Complex for smoother-looking skin.',1],
 ['tropical','Afternoon pick-me-ups','Xcelerate Tropical Sunrise','Clean energy and focus with a tropical twist, in a tub or single-serve sticks.',1]];
const ar='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
document.getElementById('swTrack').innerHTML=SW.map(s=>`<div class="card sw"><div class="pimg${s[4]?' pw':''}"><img src="/_p/beneve/b-opportunity-overview/opportunity-overview-reel/assets/${s[0]}.webp" alt="${s[2]}" loading="lazy"></div><span class="was"><s>${s[1]}</s>${ar}</span><h3>${s[2]}</h3><p>${s[3]}</p></div>`).join('');
const RS=[
 ['A MASSIVE MARKET','The money is already being spent','Health and wellness is one of the biggest markets there is. You\'re not creating demand. It\'s already there.'],
 ['13 WAYS TO EARN','More than one way to get paid','Commissions on your own sales, bonuses on new customers and on customers who stay, and more as you grow.'],
 ['RESIDUAL COMMISSIONS','Get paid every time they re-order','Daily-use products get used up. When customers re-order, you earn again, month after month.'],
 ['TEAM BUILDING (OPTIONAL)','Earn beyond your own sales','Overrides on the product sales your team generates together, if you choose to build one. Totally optional.'],
 ['BUILT FOR ANYONE','From 18 to 80','No matter your age, how big your social following is, or if you have none at all, this opportunity is open to everyone.'],
 ['BUILT FOR BUSY PEOPLE','Build it on your terms','Build at your own pace, around your life and schedule. Work from your phone, wherever and whenever, and let the system make it easier.']];
document.getElementById('rsTrack').innerHTML=RS.map((r,i)=>`<div class="card rcard"><span class="num2">0${i+1}</span><span class="tag">${r[0]}</span><h3>${r[1]}</h3><p>${r[2]}</p></div>`).join('');

const IC={cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
vid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>',
gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12M12 9C10 5 6 5 7 8s5 1 5 1 4 2 5-1-3-3-5 1"/></svg>',
msg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
tent:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l2-5h14l2 5M3 10h18M5 10v10h14V10M9 20v-5h6v5"/></svg>',
link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'};
const pl='<span class="play"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span><span class="rec"><i></i>0:15</span>';

const SH=[
 {v:'<img src="/_p/beneve/b-opportunity-overview/opportunity-overview-reel/assets/share-photo.webp" alt="A woman taking a selfie with her coffee at her kitchen table" loading="lazy" style="object-position:35% 30%">',ic:'cam',t:'No, you don\'t need a big following',h:'Post a photo of your routine',p:'Snap your morning Xcelerate and share how it makes you feel. Real beats polished.'},
 {v:'<img src="/_p/beneve/b-opportunity-overview/opportunity-overview-reel/assets/share-video.webp" alt="A man filming a selfie video in his kitchen while holding a lemon-lime drink" loading="lazy" style="object-position:45% 25%"><span class="rec"><i></i>REC 0:15</span>',ic:'vid',t:'Just use your phone!',h:'Shoot a quick video',p:'Fifteen seconds on what you take and why you like it. The app gives you video ideas and captions.'},
 {v:'<img src="/_p/beneve/b-opportunity-overview/opportunity-overview-reel/assets/sampler.webp" alt="The Beneve 4-Day Sampler" loading="lazy" style="object-fit:cover;object-position:50% 50%;background:#fff">',ic:'gift',t:'Let the products do the selling',h:'Hand out samples',p:'Give friends the 4-Day Sampler to try. Let the high-impact products do the selling for you.'},
 {v:'<div class="chat"><span class="bb me">Found a coffee that actually keeps me focused. Want to try one?</span><span class="bb th">Yes! What is it? ☕</span></div>',ic:'msg',t:'Share it, naturally',h:'Text people you know',p:'A quick message to folks you know who likely already spend money on these types of products. We have scripts for you.'},
 {v:'<div class="prow"><img src="/_p/beneve/b-opportunity-overview/opportunity-overview-reel/assets/coffee-original.webp" alt=""><img src="/_p/beneve/b-opportunity-overview/opportunity-overview-reel/assets/luxe.webp" alt=""><img src="/_p/beneve/b-opportunity-overview/opportunity-overview-reel/assets/gut-advantage.webp" alt=""></div>',ic:'tent',t:'In person – totally optional',ip:1,h:'Bring it to local events',p:'A small table at a fair, gym, church or community event, with samples people can try on the spot.'},
 {v:'<div class="plan"><span class="ph">LEGACY SHARK<b>Today\'s plan</b></span><span class="it"><i></i><span>Reach out to John &amp; Sally<em>Tap to see the script →</em></span></span><span class="it"><i></i><span>Follow up with Jack &amp; LaToya</span></span><span class="it"><i></i><span>Post your engagement post<em>Tap to view the idea →</em></span></span></div>',ic:'link',t:'Done-for-you daily action items',h:'Use the marketing system',p:'Ready-made posts, scripts and funnels, so you always know what to share and what to say.'}];
document.getElementById('shTrack').innerHTML=SH.map(c=>`<div class="card hc"><div class="hv">${c.v}<span class="ic">${IC[c.ic]}</span></div><div class="hb"><span class="ease${c.ip?' ip':''}">${c.t}</span><h3>${c.h}</h3><p>${c.p}</p></div></div>`).join('');

const FT=['Pre-built scripts','Pre-built funnels','Done-for-you posts','Full lead system','FB &amp; Reddit finder','Weekly mentorship','ChatGPT, Claude &amp; Muse enabled'];
document.getElementById('feats').innerHTML=FT.map((f,i)=>`<li style="--d:${(.35+i*.28).toFixed(2)}s"><i>${ck}</i><span>${f}</span></li>`).join('');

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


const tks=[...document.querySelectorAll('.scr .tk')];let tkT=null;
const runTasks=()=>{tks.forEach(t=>t.classList.remove('dn'));let k=0;clearInterval(tkT);tkT=setInterval(()=>{if(k<tks.length){tks[k++].classList.add('dn')}else{k=0;tks.forEach(t=>t.classList.remove('dn'))}},1300)};

const secs=[...document.querySelectorAll('main section')],rail=document.getElementById('rail'),navs=[...document.querySelectorAll('nav.top a.l')];
const map={hi:'',videos:'videos',model:'model',share:'model',why:'model',product:'product',reasons:'model',system:'system',go:'go'};
secs.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;rail.appendChild(a)});
const dots=[...rail.querySelectorAll('a')];
const so=new IntersectionObserver(es=>es.forEach(en=>{
  en.target.classList.toggle('act',en.isIntersecting);
  if(en.isIntersecting){const i=secs.indexOf(en.target);dots.forEach((d,j)=>d.classList.toggle('on',i===j));rail.style.color=en.target.dataset.c;
    const sid=map[en.target.id];navs.forEach(n=>n.classList.toggle('on',n.getAttribute('href')==='#'+sid));
    const on=navs.find(n=>n.classList.contains('on'));if(on){const nv=on.parentElement;nv.scrollTo({left:on.offsetLeft-nv.clientWidth/2+on.offsetWidth/2,behavior:'smooth'})}}
}),{threshold:.6});
secs.forEach(s=>so.observe(s));

// Fit every slide to one screen. If a slide is too tall, shrink the whole slide (pictures and text together)
// until it fits; only a slide that would need to shrink below 75% grows taller instead. Snapping is never switched off.
const fitCheck=()=>{const mob=innerWidth<=700;secs.forEach(sec=>{const wr=sec.querySelector('.wrap'),up=sec.querySelector('.up');sec.classList.remove('fit-off');wr.style.zoom='';
  if(!mob)return;
  const top=wr.offsetTop,cb=top+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);const room=sec.clientHeight-(up?up.offsetHeight+12:8);
  if(cb<=room)return;
  const r=Math.floor(((room-top)/(cb-top))*1000)/1000-.004;
  if(r>=.75){wr.style.zoom=r}else sec.classList.add('fit-off')});
  document.querySelector('main').classList.remove('loose')};
const liftCues=()=>{fitCheck();const mob=innerWidth<=700;secs.forEach(sec=>{const up=sec.querySelector('.up'),wr=sec.querySelector('.wrap');if(!up||!wr)return;
  if(!mob||sec.classList.contains('fit-off')){up.style.bottom='';return}
  const contentBottom=wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);
  const free=sec.clientHeight-contentBottom-up.offsetHeight-10;
  const lift=Math.max(0,Math.min(40,free*0.45));up.style.bottom=(10+lift)+'px'})};
const placeArc=()=>{const h=document.getElementById('hi'),u=h&&h.querySelector('.up');if(!u)return;const b=parseFloat(getComputedStyle(u).bottom)||10,arc=b+u.offsetHeight+16;const wr=h.querySelector('.wrap'),cb=wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);h.style.setProperty('--arc',(h.clientHeight-arc<cb+8)?'-60px':arc+'px')};
// fill the phone screen: grow the main picture of each slide into any free space
const GROW={videos:['.vid',1.5],product:['.sw .pimg',1.6]};
const sbot=sec=>{const wr=sec.querySelector('.wrap');return wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0)};
const grow=()=>{document.querySelectorAll('[data-g]').forEach(e=>{e.style.removeProperty('height');e.removeAttribute('data-g')});
  if(innerWidth>700)return;fitCheck();
  for(const id in GROW){const sec=document.getElementById(id);if(!sec||sec.classList.contains('fit-off'))continue;const up=sec.querySelector('.up');
    const free=sec.clientHeight-sbot(sec)-(up?up.offsetHeight+22:12);if(free<6)continue;
    const els=[...sec.querySelectorAll(GROW[id][0])];if(!els.length)continue;const h=els[0].offsetHeight;
    let nh=Math.min(h+free,h*GROW[id][1]);if(id==='videos')nh=Math.min(nh,(innerWidth-56)*16/9);
    els.forEach(e=>{e.style.setProperty('height',nh+'px','important');e.setAttribute('data-g','')})}};
// Never let a one-line headline run past the screen edge: shrink any line that is wider than its box
const fitLines=()=>{const L=[...document.querySelectorAll('h1 .ln,h2 .ln,h2 .ml,h1 .s2')];L.forEach(e=>e.style.removeProperty('font-size'));
  L.forEach(e=>{if(getComputedStyle(e).whiteSpace!=='nowrap'&&!e.closest('.s2'))return;const box=e.closest('h1,h2');const W=box.clientWidth;if(!W)return;const g=document.createRange();g.selectNodeContents(e);const w=g.getBoundingClientRect().width;
    if(w>W+0.5){const fs=parseFloat(getComputedStyle(e).fontSize);e.style.setProperty('font-size',(fs*W/w*0.985).toFixed(2)+'px','important')}})};
const liftAll=()=>{fitLines();grow();liftCues();placeArc()};liftAll();addEventListener('resize',liftAll);addEventListener('load',liftAll);if(document.fonts)document.fonts.ready.then(liftAll);

document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth'})});
document.addEventListener('keydown',e=>{if(e.target.closest('.track'))return;const i=secs.findIndex(s=>s.classList.contains('act'));let j=-1;
  if(['ArrowDown','PageDown',' '].includes(e.key))j=i+1;if(['ArrowUp','PageUp'].includes(e.key))j=i-1;
  if(j>=0&&j<secs.length){e.preventDefault();secs[j].scrollIntoView({behavior:'smooth'})}});
}
