/* conectiv/c-mylife-wellness-info/c-mylife-wellness-info-reel: Joe's script (products/), with the platform's pieces first. */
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
const SHOP='/c-mylife-wellness-info-shop';
const ck='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-7"/></svg>';

// The Trio
const TR=[
 ['alive','MORNING · HEALTHY COFFEE','ALIVE',['A collagen and superfoods latte','An easy swap for your regular morning coffee','Subscribe &amp; Save available']],
 ['drive','MIDDAY · CLEAN ENERGY','DRIVE',['Clean energy, focus and memory support','Capsules you can take on the go','An upgrade from canned energy drinks']],
 ['dream','NIGHT · RESTFUL SLEEP','DREAM',['Supports deep, restorative sleep','Part of your nightly wind-down','Wake up ready for tomorrow']]];
document.getElementById('trTrack').innerHTML=TR.map((t,n)=>`<div class="card top3"><div class="pimg"><img src="/_p/conectiv/c-mylife-wellness-info/c-mylife-wellness-info-reel/assets/${t[0]}.webp" alt="MyLife Wellness ${t[2]}" loading="lazy"><span class="badge">${n+1} OF 3 ESSENTIALS</span></div><span class="role">${t[1]}</span><h3>${t[2]}</h3><ul>${t[3].map(l=>`<li><i>${ck}</i>${l}</li>`).join('')}</ul></div>`).join('');

// Full lineup
const SW=[
 ['alive','Healthy coffee','ALIVE','A collagen and superfoods latte. An easy swap for your regular morning coffee.','','THE COFFEE SWAP'],
 ['drive','Energy + focus','DRIVE','Clean energy, focus and memory support in a capsule. 60 capsules.','','CLEAN ENERGY'],
 ['amaze','Cravings + gut health','AMAZE','A daily drink mix for cravings and gut health. Sunset Splash flavor.','','CRAVINGS + GUT'],
 ['dream','Sleep','DREAM','Capsules that support deep, restorative sleep. 90 capsules.','','BETTER SLEEP'],
 ['amplify','Skincare','AMPLIFY','A daily facial serum to plump, refine, brighten and lift.','','DAILY SERUM'],
 ['glow','Skincare','GLOW','An instant firming serum to tighten, sculpt, perfect and blur.','','INSTANT FIRMING'],
 ['infuse','Skincare','INFUSE','A nightly facial moisturizer to hydrate, repair, balance and smooth.','','NIGHTLY CARE']];
document.getElementById('swTrack').innerHTML=SW.map(s=>`<div class="card sw"><div class="pimg pw" style="position:relative"><img src="/_p/conectiv/c-mylife-wellness-info/c-mylife-wellness-info-reel/assets/${s[0]}.webp" alt="MyLife Wellness ${s[2]}" loading="lazy">${s[5]?`<span class="pbadge">${s[5]}</span>`:''}</div><span class="cat">${s[1]}</span><h3>${s[2]}</h3><p>${s[3]}</p><div class="sbtns"><a class="btn gbtn" href="${SHOP}" target="_blank" rel="noopener">Shop now →</a></div></div>`).join('');

// Shop by goal 
const IC={bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
 leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l7-7"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M9 9a4 4 0 0 1 6 0l-2 3"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'};
IC.cup='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v3M10 2v3M14 2v3"/></svg>';
const GL=[
 ['cup','Morning ritual','A better way to start the day.',[['alive','ALIVE Coffee','Collagen and superfoods latte.'],['drive','DRIVE Energy','Clean energy and focus.']]],
 ['bolt','Energy + focus','For steady, clean energy through the day.',[['drive','DRIVE','Clean energy, focus and memory.'],['alive','ALIVE','Your morning latte.']]],
 ['leaf','Cravings + gut health','For a happier, more balanced routine.',[['amaze','AMAZE','Cravings and gut health.'],['alive','ALIVE','Collagen and superfoods.']]],
 ['moon','Rest + sleep','Help your body wind down and recover.',[['dream','DREAM','Deep, restorative sleep.'],['infuse','INFUSE','Nightly moisturizer.']]],
 ['spark','Skincare','A simple routine, morning to night.',[['amplify','AMPLIFY','Daily facial serum.'],['glow','GLOW','Instant firming serum.'],['infuse','INFUSE','Nightly moisturizer.']]]];
document.getElementById('glTrack').innerHTML=GL.map(g=>`<div class="card goal"><span class="gi">${IC[g[0]]}</span><h3>${g[1]}</h3><p>${g[2]}</p><div class="gp">${g[3].map(p=>`<span><img src="/_p/conectiv/c-mylife-wellness-info/c-mylife-wellness-info-reel/assets/${p[0]}.webp" alt="" loading="lazy"><span><b>${p[1]}</b><small>${p[2]}</small></span></span>`).join('')}</div><a class="btn gbtn" href="${SHOP}" target="_blank" rel="noopener">Shop now →</a></div>`).join('');


// Trio video: plays the Vimeo player in place (falls back to a Vimeo link where outside players are blocked)
const FRAMED=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const vmsg=(box,html)=>{if(box.querySelector('.vfb'))return;const d=document.createElement('div');d.className='vfb';d.innerHTML=html;box.appendChild(d)};
const loadV=v=>{const id=v.dataset.vimeo;if(!id){vmsg(v,'Video coming soon');return}
  if(FRAMED){vmsg(v,'<p>Videos play on the live page. This preview blocks outside players.</p><a class="btn" href="https://vimeo.com/'+id+'" target="_blank" rel="noopener">Watch on Vimeo →</a>');return}
  {const o=v.querySelector('iframe');if(o){if(v.classList.contains('live'))return;o.remove()}}v.classList.add('on');const f=document.createElement('iframe');f.src='https://player.vimeo.com/video/'+id+'?autoplay=1&title=0&byline=0&portrait=0';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='MyLife Wellness video';f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;z-index:4';v.appendChild(f)};
/* v17: preload the Vimeo player under the thumbnail so the viewer's own tap starts it, which phones allow with sound */
const vLive=v=>{if(FRAMED)return;const id=v.dataset.vimeo;if(!id||v.querySelector('iframe'))return;
  const f=document.createElement('iframe');f.src='https://player.vimeo.com/video/'+id+'?title=0&byline=0&portrait=0&playsinline=1';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='MyLife Wellness video';f.className='vf';
  v.insertBefore(f,v.firstChild);let ok=false;const on=()=>v.classList.add('on');
  addEventListener('message',e=>{if(e.source!==f.contentWindow)return;let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(_){return}
    if(d&&d.event==='ready'){ok=true;v.classList.add('live');f.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:'play'}),'*')}
    if(d&&d.event==='play')on()});
  addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement===f)on()},0));
  setTimeout(()=>{if(!ok){f.remove();v.classList.remove('live')}},9000)};
document.querySelectorAll('[data-vimeo]').forEach(vLive);
document.querySelectorAll('[data-vimeo]').forEach(v=>{v.addEventListener('click',e=>{if(e.target.closest('a'))return;loadV(v)});v.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();loadV(v)}})});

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
const map={hi:'',real:'',trio:'trio',lineup:'lineup',goals:'goals',routine:'goals',build:'goals',voices:'goals',go:'go'};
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
const GROW={trio:['.top3 .pimg',1.7],lineup:['.sw .pimg',1.7]};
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
const SHOP='/c-mylife-wellness-info-shop';
const P={
 alive:['alive','ALIVE'], drive:['drive','DRIVE'], amaze:['amaze','AMAZE'], dream:['dream','DREAM'],
 amplify:['amplify','AMPLIFY'], glow:['glow','GLOW'], infuse:['infuse','INFUSE']};
const Q=[
 {k:'am',t:'How do you start your morning?',o:[['coffee','☕','Coffee'],['energy','⚡','Energy drink'],['tea','🍵','Tea or something lighter'],['none','🏃','Nothing, I just go']]},
 {k:'shift',t:'What would you like more support with?',o:[['energy','🔋','My energy'],['cravings','🍪','Cravings and gut health'],['sleep','🌙','My sleep'],['skin','✨','My skin']]},
 {k:'week',t:'What does your week look like?',o:[['desk','💻','Desk and meetings'],['feet','👟','On my feet'],['gym','🏋️','Workouts'],['family','🏡','Busy with family']]},
 {k:'xtra',t:'What else matters to you?',h:'Pick any, or skip.',m:1,o:[['rest','😴','Waking up rested'],['bright','🌟','Brighter-looking skin'],['firm','🪞','Firmer-looking skin'],['hydr','💧','Hydrated skin']]}];
const A={};let step=0,open=false,lastFocus=null;
const rb=document.createElement('div');rb.className='rb';rb.setAttribute('role','dialog');rb.setAttribute('aria-modal','true');rb.setAttribute('aria-label','Build my custom product stack');
const back='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 3L5 8l5 5"/></svg>',x='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
rb.innerHTML=`<div class="rtop"><button class="ric" data-b aria-label="Back">${back}</button><div class="rbar"><i></i></div><button class="ric" data-x aria-label="Close">${x}</button></div><div class="rbody"></div>`;
document.body.appendChild(rb);
const body=rb.querySelector('.rbody'),bar=rb.querySelector('.rbar i'),bk=rb.querySelector('[data-b]');

function plan(){
 const L=[],has=id=>L.some(r=>r.id===id),add=(id,when,why,p,o)=>{if(!has(id))L.push({id,when,why,o,p})};
 const am=A.am,sh=A.shift,wk=A.week,xt=[...(A.xtra||[])];
 if(am==='energy')add('drive','MORNING','Trade the canned energy drink for clean energy capsules.',1,1);
 else add('alive','MORNING',am==='coffee'?'Swap the coffee you already drink for a collagen and superfoods latte.':am==='tea'?'A cozy latte with collagen and superfoods to start your day.':'A quick, healthy latte to get you moving.',1,1);
 if(sh==='energy'||wk==='desk'||wk==='feet'||wk==='family')add('drive','MIDDAY','Clean energy and focus for the afternoon stretch.',sh==='energy'?1.5:2.5,2);
 if(sh==='cravings')add('amaze','WITH A MEAL','A daily drink mix for cravings and gut health.',1.6,3);
 if(sh==='sleep')add('dream','BEDTIME','Support for deep, restorative sleep.',1.6,6);
 if(sh==='skin'){add('amplify','MORNING SKINCARE','A daily serum to plump, refine and brighten.',1.7,1.5);add('infuse','NIGHT ROUTINE','A nightly moisturizer to hydrate and repair.',2,5)}
 if(wk==='gym')add('drive','BEFORE YOUR WORKOUT','Clean energy and focus to get you going.',2.6,2);
 const X={rest:['dream','BEDTIME','Support for deep, restorative sleep.',3,6],bright:['amplify','MORNING SKINCARE','A daily serum to brighten and refine.',3.4,1.5],firm:['glow','MORNING SKINCARE','An instant firming serum to tighten and smooth.',3.5,1.6],hydr:['infuse','NIGHT ROUTINE','A nightly moisturizer to hydrate and repair.',3.6,5]};
 xt.forEach(k=>{const v=X[k];add(v[0],v[1],v[2],v[3],v[4])});
 if(L.length<3)add('dream','BEDTIME','Round out your day with restful sleep support.',5,6);
 return L.sort((a,b)=>a.p-b.p).slice(0,5).sort((a,b)=>a.o-b.o);
}
function prog(){bar.style.width=(step>=Q.length?100:(step/Q.length)*100+6)+'%';bk.hidden=step===0||step>Q.length}
function render(){
 prog();
 if(step<Q.length){const q=Q[step],sel=q.m?(A[q.k]||[]):[A[q.k]];
  body.innerHTML=`<div class="rstep"><p class="rq">QUESTION ${step+1} OF ${Q.length}</p><h3>${q.t}</h3>${q.h?`<p class="rhint">${q.h}</p>`:''}<div class="ropts">${q.o.map(o=>`<button class="ropt${sel.includes(o[0])?' sel':''}" data-v="${o[0]}" aria-pressed="${sel.includes(o[0])}"><span class="em" aria-hidden="true">${o[1]}</span>${o[2]}</button>`).join('')}</div>${q.m?`<button class="btn rnext">${(A[q.k]||[]).length?'Build my custom product stack →':'Skip and build my stack →'}</button>`:''}</div>`;
  body.querySelector('.ropt')?.focus({preventScroll:true});return}
 if(step===Q.length){body.innerHTML='<div class="rload"><div class="rspin"></div><p>Building your product stack…</p><small></small></div>';
  const m=['Matching your morning…','Starting with the essentials…','Picking your products…'],s=body.querySelector('small');let i=0;s.textContent=m[0];
  const t=setInterval(()=>{i++;if(i<m.length&&s.isConnected)s.textContent=m[i]},550);
  setTimeout(()=>{clearInterval(t);if(step===Q.length&&open){step++;render()}},1700);return}
 const L=plan(),names=L.map(r=>P[r.id][1]);
  body.innerHTML=`<div class="rres"><p class="rq">YOUR CUSTOM PRODUCT STACK</p><h3>Here’s your <em>MyLife day.</em></h3><ul class="rlist${L.length>4?' five':''}">${L.map((r,n)=>`<li style="animation-delay:${.08+n*.12}s"><img src="/_p/conectiv/c-mylife-wellness-info/c-mylife-wellness-info-reel/assets/${P[r.id][0]}.webp" alt=""><span><small>${r.when}</small><b>${P[r.id][1]}</b><span class="why">${r.why}</span></span><a href="${SHOP}" target="_blank" rel="noopener" aria-label="Shop ${P[r.id][1]}">Shop</a></li>`).join('')}</ul><div class="racts"><a class="btn p" href="${SHOP}" target="_blank" rel="noopener">Shop my stack →</a><button class="btn s" type="button" data-msg>Send this to my team leader</button></div><button class="rredo">Start over</button><p class="rfda">Suggestions are based on your daily habits, not health needs. Talk to your doctor before starting any supplement.</p></div>`;
 body.querySelector('.racts a')?.focus({preventScroll:true});
}
body.addEventListener('click',e=>{const o=e.target.closest('.ropt');
 if(o){const q=Q[step],v=o.dataset.v;
  if(q.m){const a=A[q.k]=A[q.k]||[],i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);o.classList.toggle('sel');o.setAttribute('aria-pressed',o.classList.contains('sel'));body.querySelector('.rnext').textContent=a.length?'Build my custom product stack →':'Skip and build my stack →'}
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
   const s=e.target.closest('[data-pop2]');if(s)show(s,'Got it! A team leader will reach out to you shortly via email / SMS to help you get started with your stack.')});
 pop.querySelectorAll('.x,.ok').forEach(b=>b.addEventListener('click',close));
 pop.addEventListener('click',e=>{if(e.target===pop)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop.classList.contains('on'))close()});}
