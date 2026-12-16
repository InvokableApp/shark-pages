/* conectiv/c-coneqtx-info/c-coneqtx-info-reel: Joe's script (coneqtx/), with the platform's pieces first. */
/* PLATFORM PIECES FIRST (as Beneve's What Is page). Joe's script follows, as he wrote it.
   #pfv carries the rep's values. A data-needs element goes when its value didn't come through; data-needs-not is the other
   half (the hero reads "Hi!" with no name). Every Message me (a[data-msg]) and "Send this to my team leader"
   (button[data-msg]) opens the rep's own text (<base>-text) or Messenger (<base>-dm): Messenger first on a computer, where
   a text link may open nothing, as GLP's pages. Each is a step, so the rep is alerted. Neither set: the button goes. */
{const v=document.getElementById('pfv')||{dataset:{}},has=x=>{x=(x||'').trim();return !!x&&!/^(https?:\/\/)?$|\{\{/.test(x)};
const desk=matchMedia('(hover:hover) and (pointer:fine)').matches,ph=has(v.dataset.phone),dm=has(v.dataset.dm),base=v.dataset.base||'';
const msg=ph&&!(desk&&dm)?base+'-text':dm?base+'-dm':ph?base+'-text':'';
for(const el of document.querySelectorAll('[data-needs-not]'))if(has(el.getAttribute('data-needs-not')))el.remove();
for(const el of document.querySelectorAll('[data-needs]'))if(!has(el.getAttribute('data-needs')))el.remove();
for(const a of document.querySelectorAll('a[data-msg]')){if(msg){a.href=msg;continue}const p=a.closest('.path');(p&&!a.closest('.pb2')?p:a).remove()}
if(!msg)for(const b of document.querySelectorAll('button[data-msg]'))b.remove();
document.addEventListener('click',e=>{const b=e.target.closest('button[data-msg]');if(b&&msg)location.href=msg});}
// if an image fails to load (spotty connection), try it once more
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&!t.dataset.r){t.dataset.r='1';setTimeout(()=>{t.src=t.src.split('?')[0]+'?r='+Date.now()},400)}},true);
{
const SHOP='/c-coneqtx-info-shop';
const ck='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-7"/></svg>';

// The Trio
const TR=[
 ['workspace','LEARN','Learn the markets',['479 Academy videos, basic to advanced','Live sessions where you can ask educators questions','Educational alerts, with wins and losses documented']],
 ['mindset','SAVE','Take control of your money',['Financial Navigator: debt payoff and retirement planning','Bill cutters, credit restoration and monitoring','Card Link cashback at 80,000 merchants']],
 ['ocean','TRAVEL','Travel for less',['Travel portal: flights, cruises, hotels, cars (Pro)','A getaway for two every 12 months (Pro)','A 7-night signature stay for up to 4 (Pro)']]];
document.getElementById('trTrack').innerHTML=TR.map((t,n)=>`<div class="card top3"><div class="pimg ph"><img src="/_p/conectiv/c-coneqtx-info/c-coneqtx-info-reel/assets/${t[0]}.webp" alt="" loading="lazy"><span class="badge">PILLAR ${n+1} OF 3</span></div><span class="role">${t[1]}</span><h3>${t[2]}</h3><ul>${t[3].map(l=>`<li><i>${ck}</i>${l}</li>`).join('')}</ul></div>`).join('');

// Full lineup
const SW=[
 ['mindset','Learn','Academy','479 videos, basic to advanced, across forex, crypto, stocks, futures, indexes and commodities.','','CORE'],
 ['workspace','Learn','Live sessions','Educators go live inside the platform. Ask questions in the live chat and get answers in real time.','','CORE'],
 ['candles','Learn','Educational alerts','Push notifications when educators see an opportunity, with the analysis. Wins and losses are documented.','','CORE'],
 ['taptotrade','Trade','Tap to Trade','Connect your own broker (MT4, MT5 or TradeLocker), set your risk, and approve an alert with one tap.','','CORE'],
 ['workspace','Trade','Trading tools','Trade analytics, journals, an economic calendar and real-time news, all in one place.','','CORE'],
 ['candles','Trade','AI market scanners','Four scanner strategies that connect to your TradingView account and mark up charts in real time.','','PRO'],
 ['mindset','Money Flow','Financial Navigator','Debt payoff software plus retirement planning. Connect your accounts and see where your money goes.','','CORE'],
 ['mindset','Money Flow','Bill cutters','A service that negotiates your bills down and keeps 50% of what it saves you.','','CORE'],
 ['mindset','Money Flow','Credit tools','Credit restoration software plus credit monitoring.','','CORE'],
 ['vineyard','Money Flow','Card Link cashback','Link your card and get cash back at 80,000 merchants, paid to your bank on the 15th of each month.','','CORE'],
 ['vineyard','Save','Save Pro','An app full of coupons and deals at local restaurants, shops and more.','','PRO'],
 ['ocean','Travel','Travel portal','Discounts on flights, cruises, hotels, car rentals and theme parks, with live price comparisons.','','PRO'],
 ['ocean','Travel','Getaways','Pick from 50 destinations for two, 4 to 7 nights. One when you join and one every 12 months.','','PRO'],
 ['ocean','Travel','Signature stay','A 7-night luxury resort stay for up to 4 people. $24.95 to activate, one time.','','PRO']];
document.getElementById('swTrack').innerHTML=SW.map(s=>`<div class="card sw"><div class="pimg ph" style="position:relative"><img src="/_p/conectiv/c-coneqtx-info/c-coneqtx-info-reel/assets/${s[0]}.webp" alt="" loading="lazy">${s[5]?`<span class="pbadge${s[5]==='PRO'?' pro':''}">${s[5]==='PRO'?'PRO MEMBERSHIP':'CORE + PRO'}</span>`:''}</div><span class="cat">${s[1]}</span><h3>${s[2]}</h3><p>${s[3]}</p><div class="sbtns"><a class="btn gbtn" href="${SHOP}" target="_blank" rel="noopener">Explore →</a></div></div>`).join('');

// Shop by goal 
const IC={bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
 leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l7-7"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M9 9a4 4 0 0 1 6 0l-2 3"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'};
IC.cup='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v3M10 2v3M14 2v3"/></svg>';
IC.chart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M7 15l4-4 3 3 6-7"/></svg>';
IC.card='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>';
IC.plane='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>';
IC.tag='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8zM7 7h.01"/></svg>';
const GL=[
 ['chart','Learn the markets','Go from guessing to understanding.',[['mindset','Academy','479 videos.'],['workspace','Live sessions','Ask educators questions live.'],['candles','Educational alerts','The analysis behind each idea.']]],
 ['card','Take control of your money','Budget, tackle debt and build credit.',[['mindset','Financial Navigator','Debt payoff + retirement plan.'],['mindset','Bill cutters','Bills negotiated down.'],['mindset','Credit tools','Restoration + monitoring.']]],
 ['plane','Travel more for less','More access. More travel. More life.',[['ocean','Travel portal','Flights, cruises, hotels (Pro).'],['ocean','Getaways','50 destinations for two (Pro).'],['ocean','Signature stay','7 nights, up to 4 people (Pro).']]],
 ['tag','Save every day','Cash back and deals on what you already buy.',[['vineyard','Card Link','Cash back at 80,000 merchants.'],['vineyard','Save Pro','Local deals app (Pro).']]]];
document.getElementById('glTrack').innerHTML=GL.map(g=>`<div class="card goal"><span class="gi">${IC[g[0]]}</span><h3>${g[1]}</h3><p>${g[2]}</p><div class="gp">${g[3].map(p=>`<span><img class="ph" src="/_p/conectiv/c-coneqtx-info/c-coneqtx-info-reel/assets/${p[0]}.webp" alt="" loading="lazy"><span><b>${p[1]}</b><small>${p[2]}</small></span></span>`).join('')}</div><a class="btn gbtn" href="${SHOP}" target="_blank" rel="noopener">Explore Coneqtx →</a></div>`).join('');


// Trio video: plays the Vimeo player in place (falls back to a Vimeo link where outside players are blocked)
const FRAMED0=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const vmsg=(box,html)=>{if(box.querySelector('.vfb'))return;const d=document.createElement('div');d.className='vfb';d.innerHTML=html;box.appendChild(d)};
const loadV=v=>{const id=v.dataset.vimeo;if(!id){vmsg(v,'Video coming soon');return}
  if(FRAMED){vmsg(v,'<p>Videos play on the live page. This preview blocks outside players.</p><a class="btn" href="https://vimeo.com/'+id+'" target="_blank" rel="noopener">Watch on Vimeo →</a>');return}
  {const o=v.querySelector('iframe');if(o){if(v.classList.contains('live'))return;o.remove()}}v.classList.add('on');const f=document.createElement('iframe');f.src='https://player.vimeo.com/video/'+id+'?autoplay=1&title=0&byline=0&portrait=0';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='Coneqtx video';f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;z-index:4';v.appendChild(f)};
/* v17: preload the Vimeo player under the thumbnail so the viewer's own tap starts it, which phones allow with sound */
const vLive=v=>{if(FRAMED)return;const id=v.dataset.vimeo;if(!id||v.querySelector('iframe'))return;
  const f=document.createElement('iframe');f.src='https://player.vimeo.com/video/'+id+'?title=0&byline=0&portrait=0&playsinline=1';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='Coneqtx video';f.className='vf';
  v.insertBefore(f,v.firstChild);let ok=false;const on=()=>v.classList.add('on');
  addEventListener('message',e=>{if(e.source!==f.contentWindow)return;let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(_){return}
    if(d&&d.event==='ready'){ok=true;v.classList.add('live');f.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:'play'}),'*')}
    if(d&&d.event==='play')on()});
  addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement===f)on()},0));
  setTimeout(()=>{if(!ok){f.remove();v.classList.remove('live')}},9000)};
document.querySelectorAll('[data-vimeo]').forEach(vLive);
document.querySelectorAll('[data-vimeo]').forEach(v=>{v.addEventListener('click',e=>{if(e.target.closest('a'))return;loadV(v)});v.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();loadV(v)}})});


const FRAMED=(()=>{try{return window.self!==window.top}catch(e){return true}})();
document.querySelectorAll('.vid[data-src]').forEach(v=>{const go=()=>{if(v.classList.contains('on'))return;const el=document.createElement('video');el.src=v.dataset.src;el.controls=true;el.setAttribute('playsinline','');v.appendChild(el);v.classList.add('on');const p=el.play();p&&p.catch(()=>{})};v.addEventListener('click',go);v.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
const candles=(n,seed)=>{let s='',y=56,r=seed;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};const w=120/n;for(let i=0;i<n;i++){const d=(rnd()-.56)*11,o=y,c=Math.max(8,Math.min(62,y+d)),up=c<o,hi=Math.min(o,c)-2-rnd()*5,lo=Math.max(o,c)+2+rnd()*5,x=w*i+w/2,col=up?'#1EC8D8':'#5B648F';s+=`<line x1="${x}" x2="${x}" y1="${hi.toFixed(1)}" y2="${lo.toFixed(1)}" stroke="${col}" stroke-width=".8"/><rect x="${(x-w*.3).toFixed(1)}" y="${Math.min(o,c).toFixed(1)}" width="${(w*.6).toFixed(1)}" height="${Math.max(1.5,Math.abs(c-o)).toFixed(1)}" rx=".6" fill="${col}"/>`;y=c}return s};
document.querySelectorAll('svg.cdl').forEach((e,i)=>e.innerHTML=candles(18,7+i*13));
document.querySelectorAll('.ytv[data-yt]').forEach(a=>a.addEventListener('click',e=>{if(FRAMED||a.classList.contains('on'))return;e.preventDefault();a.classList.add('on');const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1&rel=0&playsinline=1';f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='Coneqtx full overview';a.appendChild(f)}));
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

const secs=[...document.querySelectorAll('main section')],rail=document.getElementById('rail'),navs=[...document.querySelectorAll('nav.top a.l')];
const map={hi:'',video:'video',cxfull:'cxfull',trio:'cxfull',lineup:'lineup',goals:'lineup',routine:'lineup',build:'lineup',go:'go'};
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
const GROW={video:['.vid',1.5],trio:['.top3 .pimg',1.7],lineup:['.sw .pimg',1.7]};
const sbot=sec=>{const wr=sec.querySelector('.wrap');return wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0)};
const grow=()=>{document.querySelectorAll('[data-g]').forEach(e=>{e.style.removeProperty('height');e.removeAttribute('data-g')});
  if(innerWidth>700)return;fitCheck();
  for(const id in GROW){const sec=document.getElementById(id);if(!sec||sec.classList.contains('fit-off'))continue;const up=sec.querySelector('.up');
    const free=sec.clientHeight-sbot(sec)-(up?up.offsetHeight+22:12);if(free<6)continue;
    const els=[...sec.querySelectorAll(GROW[id][0])];if(!els.length)continue;const h=els[0].offsetHeight;
    let nh=Math.min(h+free,h*GROW[id][1]);if(id==='video')nh=Math.min(nh,(innerWidth-56)*16/9);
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


{
const SHOP='/c-coneqtx-info-shop';
const P={
 live:['workspace','Live sessions'], alerts:['candles','Educational alerts'], academy:['mindset','Academy'], money:['mindset','Financial Navigator'],
 tools:['workspace','Trading tools'], ttt:['taptotrade','Tap to Trade'], scan:['candles','AI market scanners (Pro)'], travel:['ocean','Travel portal (Pro)'],
 getaway:['ocean','Getaways (Pro)'], save:['vineyard','Save Pro (Pro)'], card:['vineyard','Card Link cashback'], bills:['mindset','Bill cutters']};
const Q=[
 {k:'goal',t:'What matters most to you right now?',o:[['invest','📈','Learning to invest'],['debt','💳','Getting control of my money'],['travel','✈️','Traveling more'],['save','🏷️','Saving on everyday stuff']]},
 {k:'exp',t:'How much experience do you have with the markets?',o:[['none','🌱','None at all'],['little','📚','A little'],['some','📊','Some'],['active','⚡','I trade already']]},
 {k:'time',t:'How much time could you give it each week?',o:[['few','⏱️','A few minutes'],['hour','🕐','An hour or two'],['more','📅','A few hours'],['daily','🔥','Some every day']]},
 {k:'xtra',t:'What else sounds good?',h:'Pick any, or skip.',m:1,o:[['trip','🏝️','A getaway for two'],['deals','🍽️','Dining and shopping deals'],['credit','🧾','Better credit'],['scan','🔎','Advanced scanning tools']]}];
const A={};let step=0,open=false,lastFocus=null;
const rb=document.createElement('div');rb.className='rb';rb.setAttribute('role','dialog');rb.setAttribute('aria-modal','true');rb.setAttribute('aria-label','Build my Coneqtx plan');
const back='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 3L5 8l5 5"/></svg>',x='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
rb.innerHTML=`<div class="rtop"><button class="ric" data-b aria-label="Back">${back}</button><div class="rbar"><i></i></div><button class="ric" data-x aria-label="Close">${x}</button></div><div class="rbody"></div>`;
document.body.appendChild(rb);
const body=rb.querySelector('.rbody'),bar=rb.querySelector('.rbar i'),bk=rb.querySelector('[data-b]');

function plan(){
 const L=[],has=id=>L.some(r=>r.id===id),add=(id,when,why,p,o)=>{if(!has(id))L.push({id,when,why,p,o})};
 const g=A.goal,ex=A.exp,tm=A.time,xt=[...(A.xtra||[])];
 if(g==='invest'){add('academy','START HERE',ex==='none'||ex==='little'?'Learn the basics at your own pace with videos and ebooks.':'Fill in the gaps with lessons on trading and investing.',1,1);add('live','EACH WEEK','Learn live from educators who trade daily.',1.2,2);add('alerts','DURING THE WEEK','Get the analysis behind each idea as a push notification.',1.4,3)}
 if(g==='debt'){add('money','START HERE','Debt payoff software plus a retirement plan. See where your money goes.',1,1);add('bills','THIS MONTH','Get your bills negotiated down.',1.2,2);add('card','EVERY DAY','Cash back at 80,000 merchants, paid on the 15th.',1.4,4)}
 if(g==='travel'){add('travel','PLAN A TRIP','Savings on flights, cruises, hotels and more.',1,4);add('getaway','THIS YEAR','50 destinations for two. One every 12 months.',1.2,5)}
 if(g==='save'){add('card','EVERY DAY','Cash back at 80,000 merchants, paid on the 15th.',1,4);add('save','EVERY WEEK','Local deals on dining, shopping and more.',1.1,4.5);add('bills','THIS MONTH','Get your bills negotiated down.',1.3,2)}
 if(ex==='some'||ex==='active'){add('tools','AFTER EACH TRADE','Log trades, review analytics and stay organized.',2,6);if(ex==='active')add('ttt','WHEN YOU\'RE READY','Self-directed execution: you review and accept every trade.',2.4,7)}
 if(tm==='more'||tm==='daily')add('live','EACH WEEK','Make the live sessions part of your routine.',2.2,2);
 if(tm==='daily')add('alerts','DURING THE WEEK','Follow the educators\' alerts and the reasoning behind them.',2.3,3);
 const X={trip:['getaway','THIS YEAR','A getaway for two from 50 destinations.',3,5],deals:['save','EVERY WEEK','Savings on dining, shopping and entertainment.',3.2,4],credit:['money','START HERE','Debt payoff planning, plus credit restoration and monitoring in Money Flow.',3.1,1],scan:['scan','EACH WEEK','Four AI scanner strategies on your TradingView charts.',3.3,6]};
 xt.forEach(k=>{const v=X[k];add(v[0],v[1],v[2],v[3],v[4])});
 if(L.length<3)add('academy','START HERE','Short lessons on money, trading and investing.',5,1);
 return L.sort((a,b)=>a.p-b.p).slice(0,5).sort((a,b)=>a.o-b.o);
}
function prog(){bar.style.width=(step>=Q.length?100:(step/Q.length)*100+6)+'%';bk.hidden=step===0||step>Q.length}
function render(){
 prog();
 if(step<Q.length){const q=Q[step],sel=q.m?(A[q.k]||[]):[A[q.k]];
  body.innerHTML=`<div class="rstep"><p class="rq">QUESTION ${step+1} OF ${Q.length}</p><h3>${q.t}</h3>${q.h?`<p class="rhint">${q.h}</p>`:''}<div class="ropts">${q.o.map(o=>`<button class="ropt${sel.includes(o[0])?' sel':''}" data-v="${o[0]}" aria-pressed="${sel.includes(o[0])}"><span class="em" aria-hidden="true">${o[1]}</span>${o[2]}</button>`).join('')}</div>${q.m?`<button class="btn rnext">${(A[q.k]||[]).length?'Build my Coneqtx plan →':'Skip and build my plan →'}</button>`:''}</div>`;
  body.querySelector('.ropt')?.focus({preventScroll:true});return}
 if(step===Q.length){body.innerHTML='<div class="rload"><div class="rspin"></div><p>Building your Coneqtx plan…</p><small></small></div>';
  const m=['Matching your goals…','Checking your experience…','Building your plan…'],s=body.querySelector('small');let i=0;s.textContent=m[0];
  const t=setInterval(()=>{i++;if(i<m.length&&s.isConnected)s.textContent=m[i]},550);
  setTimeout(()=>{clearInterval(t);if(step===Q.length&&open){step++;render()}},1700);return}
 const L=plan(),names=L.map(r=>P[r.id][1]);
  body.innerHTML=`<div class="rres"><p class="rq">YOUR CONEQTX PLAN</p><h3>Here’s your <em>Coneqtx plan.</em></h3><ul class="rlist${L.length>4?' five':''}">${L.map((r,n)=>`<li style="animation-delay:${.08+n*.12}s"><img class="ph" style="object-fit:cover" src="/_p/conectiv/c-coneqtx-info/c-coneqtx-info-reel/assets/${P[r.id][0]}.webp" alt=""><span><small>${r.when}</small><b>${P[r.id][1]}</b><span class="why">${r.why}</span></span><a href="${SHOP}" target="_blank" rel="noopener" aria-label="Explore ${P[r.id][1]}">Explore</a></li>`).join('')}</ul><div class="racts"><a class="btn p" href="${SHOP}" target="_blank" rel="noopener">Explore Coneqtx →</a><button class="btn s" type="button" data-msg>Send this to my team leader</button></div><button class="rredo">Start over</button><p class="rfda">Educational only, not financial advice. Items marked Pro need the Pro membership.</p></div>`;
 body.querySelector('.racts a')?.focus({preventScroll:true});
}
body.addEventListener('click',e=>{const o=e.target.closest('.ropt');
 if(o){const q=Q[step],v=o.dataset.v;
  if(q.m){const a=A[q.k]=A[q.k]||[],i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);o.classList.toggle('sel');o.setAttribute('aria-pressed',o.classList.contains('sel'));body.querySelector('.rnext').textContent=a.length?'Build my Coneqtx plan →':'Skip and build my plan →'}
  else{A[q.k]=v;body.querySelectorAll('.ropt').forEach(b=>b.classList.toggle('sel',b===o));setTimeout(()=>{step++;render()},220)}
  return}
 if(e.target.closest('.rnext')){step++;render();return}
 if(e.target.closest('.rredo')){for(const k in A)delete A[k];step=0;render()}});
bk.addEventListener('click',()=>{if(step>0&&step<=Q.length){step--;render()}});
const close=()=>{open=false;rb.classList.remove('on');document.documentElement.style.overflow='';lastFocus?.focus?.({preventScroll:true})};
rb.querySelector('[data-x]').addEventListener('click',close);
document.querySelectorAll('[data-rb]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();lastFocus=b;open=true;if(step>=Q.length){for(const k in A)delete A[k];step=0}rb.classList.add('on');render()}));
document.addEventListener('keydown',e=>{if(!open)return;e.stopImmediatePropagation();if(e.key==='Escape')close()},true);
}

{const pop=document.getElementById('pop'),msg=document.getElementById('popM');let last=null;
 const show=(b,txt)=>{last=b;msg.textContent=txt;pop.classList.add('on');pop.querySelector('.ok').focus()};
 const close=()=>{pop.classList.remove('on');if(last)last.focus()};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-pop]');if(b){show(b,b.dataset.pop);return}
   const s=e.target.closest('[data-pop2]');if(s)show(s,'Got it! A team leader will reach out to you shortly via email / SMS to help you get started with Coneqtx.')});
 pop.querySelectorAll('.x,.ok').forEach(b=>b.addEventListener('click',close));
 pop.addEventListener('click',e=>{if(e.target===pop)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop.classList.contains('on'))close()});}
