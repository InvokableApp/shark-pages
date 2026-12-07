/* In a frame (the app's preview): block.css lets the screens scroll on an iPhone there. */
try{if(window.top!==window.self)document.documentElement.classList.add('in-frame')}catch(e){document.documentElement.classList.add('in-frame')}
/* A button whose value didn't come through leaves the page, or takes its data-alt-href when that one's value did.
   On a computer, where a text link may open nothing, Messenger comes first when the rep has it. (As GLP's pages.) */
{const desk=matchMedia('(hover:hover) and (pointer:fine)').matches;
for(const el of document.querySelectorAll('[data-needs]')){
  const ok=k=>{const v=(el.getAttribute(k)||'').trim();return v&&!/^(https?:\/\/)?$|\{\{/.test(v)};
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
const SHOP='/b-product-overview-shop';
const ck='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-7"/></svg>';

// The Trio
const TR=[
 ['coffee-original','CLEAN ENERGY + FOCUS','Xcelerate',['A nootropic drink mix: just add a scoop to water','Coffee or fruit: Original, Lite, Watermelon Berry, Tropical Sunrise','Smooth, sustained energy and focus']],
 ['glutathione','DAILY HORMONE SUPPORT','Glutathione+',['Glutathione, DIM and Xanthohumol','Antioxidant and cellular support','Supports how you feel overall']],
 ['gut-advantage','GUT HEALTH','Gut Advantage',['Prebiotics, probiotics and postbiotics in one','Made with butyrate and colostrum','Supports a healthy gut environment']]];
document.getElementById('trTrack').innerHTML=TR.map((t,n)=>`<div class="card top3"><div class="pimg"><img src="/_p/beneve/b-product-overview/b-product-overview-reel/assets/${t[0]}.webp" alt="Beneve ${t[2]}" loading="lazy"><span class="badge">${n+1} OF THE TRIO</span></div><span class="role">${t[1]}</span><h3>${t[2]}</h3><ul>${t[3].map(l=>`<li><i>${ck}</i>${l}</li>`).join('')}</ul></div>`).join('');

// Full lineup
const SW=[
 ['coffee-original','Energy + focus','Xcelerate Original Coffee','Full-strength nootropic coffee with premium Arabica and cognitive support ingredients.','','BESTSELLER'],
 ['watermelon','Energy + focus','Xcelerate Watermelon Berry','A fruity nootropic energy drink for clean energy and focus. No coffee needed.','','BESTSELLER'],
 ['coffee-lite-v2','Gentle energy','Xcelerate Coffee Lite','A lighter, time-released coffee with less caffeine for steadier energy.','','LESS CAFFEINE'],
 ['tropical','Energy + focus','Xcelerate Tropical Sunrise','Clean energy and focus with a tropical twist. Comes in a tub or single-serve sticks.','',''],
 ['glutathione','Hormone support','Glutathione+','An antioxidant blend with Glutathione, DIM and Xanthohumol for daily hormone and cellular support.','','BESTSELLER'],
 ['gut-advantage','Gut health','Gut Advantage','A true pre-, pro- and postbiotic formula with butyrate and colostrum to support digestive wellness.','','PART OF THE TRIO'],
 ['luxe','Hair, skin + joints','Luxe Liquid Collagen Peptides','Liquid collagen with 15 mg of Yüth™ Spermidine to support healthy hair, skin, nails and joints. Orange vanilla.','','+15 MG SPERMIDINE'],
 ['renew','Skincare','Renew','A face and neck cream with a Quad Peptide Complex for smoother-looking, more hydrated skin.','','NEW'],
 ['glucoguard','Cravings support','GlucoGuard','Support for cravings, balanced eating and healthy weight management.','',''],
 ['electrolytes','Hydration','Electrolytes','Macrominerals, trace minerals and B vitamins to replenish electrolytes every day.','',''],
 ['creatine','Muscle + recovery','Creatine + HMB','Supports lean muscle, strength and recovery, whether you train hard or want to stay strong as you age.','',''],
 ['amino-surge','Muscle + recovery','Amino Surge','A complete essential amino acid blend with nucleotide support for lean muscle maintenance.','',''],
 ['trim-core','Bundles','Trim Bundles','Metabolism and weight management bundles in Core, Advanced and Elite. Advanced and Elite add GlucoGuard.','','SAVE WITH A BUNDLE'],
 ['sculpt','Bundles','Sculpt Bundles','Muscle, strength and performance bundles with Creatine + HMB, in Core, Advanced and Elite.','',''],
 ['sampler','Try it first','4-Day Sampler','Try Beneve&rsquo;s top-selling drinks for four days before you commit.','','START HERE']];
document.getElementById('swTrack').innerHTML=SW.map(s=>`<div class="card sw"><div class="pimg pw" style="position:relative"><img src="/_p/beneve/b-product-overview/b-product-overview-reel/assets/${s[0]}.webp" alt="Beneve ${s[2]}" loading="lazy">${s[5]?`<span class="pbadge">${s[5]}</span>`:''}</div><span class="cat">${s[1]}</span><h3>${s[2]}</h3><p>${s[3]}</p><div class="sbtns"><a class="btn gbtn" href="${SHOP}" target="_blank" rel="noopener">Shop now →</a></div></div>`).join('');

// Shop by goal (matches Beneve's own goal categories)
const IC={bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
 leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l7-7"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M9 9a4 4 0 0 1 6 0l-2 3"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'};
const GL=[
 ['scale','Weight management','Support for cravings and a healthy routine.',[['glucoguard','GlucoGuard','Support for cravings and balanced eating.'],['gut-advantage','Gut Advantage','Pre-, pro- and postbiotics.'],['watermelon','Xcelerate','Clean energy, coffee or fruit.'],['trim-core','Trim Bundles','Core, Advanced and Elite.']]],
 ['bolt','Energy','For steady, clean energy and focus.',[['coffee-original','Xcelerate Coffee','Original or Lite.'],['watermelon','Xcelerate Fruit','Watermelon Berry or Tropical Sunrise.'],['electrolytes','Electrolytes','Minerals and B vitamins.']]],
 ['spark','Beauty + skincare','Beauty that starts from within.',[['luxe','Luxe Collagen','Hair, skin, nails and joints.'],['renew','Renew','Quad Peptide face and neck cream.'],['glutathione','Glutathione+','Antioxidant and cellular support.']]],
 ['leaf','Digestive + gut health','For a happier, more balanced gut.',[['gut-advantage','Gut Advantage','Butyrate and colostrum.'],['glucoguard','GlucoGuard','Support for cravings.']]],
 ['drop','Performance + hydration','For workouts and busy days.',[['creatine','Creatine + HMB','Lean muscle, strength and recovery.'],['amino-surge','Amino Surge','Complete essential amino acids.'],['electrolytes','Electrolytes','Daily hydration support.']]],
 ['moon','Rest + recovery','Help your body bounce back.',[['creatine','Creatine + HMB','Muscle and recovery support.'],['luxe','Luxe Collagen','Joint and skin support.'],['electrolytes','Electrolytes','Replenish what you lose.']]]];
document.getElementById('glTrack').innerHTML=GL.map(g=>`<div class="card goal"><span class="gi">${IC[g[0]]}</span><h3>${g[1]}</h3><p>${g[2]}</p><div class="gp">${g[3].map(p=>`<span><img src="/_p/beneve/b-product-overview/b-product-overview-reel/assets/${p[0]}.webp" alt="" loading="lazy"><span><b>${p[1]}</b><small>${p[2]}</small></span></span>`).join('')}</div><a class="btn gbtn" href="${SHOP}" target="_blank" rel="noopener">Shop now →</a></div>`).join('');

// Reviews: real quotes first, then empty placeholder slots until more come in
const REAL=[['JD','Joe Dickinson','New Jersey','I tried out the Trio combo and I texted Maria (who I grabbed it from) and told her I’ve never been more fired up to go to the gym in my life lol. I felt great and the energy lasted far beyond the gym. Love these products.','The Trio','Not a Beneve Influencer · works with Beneve teams']];
const VX=['Xcelerate','Luxe Collagen','Gut Advantage'];
if(document.getElementById('vxTrack'))document.getElementById('vxTrack').innerHTML=REAL.map(r=>`<div class="card tm"><div class="who"><span class="av">${r[0]}</span><div><b>${r[1]}</b><small>${r[2]}</small></div></div><p class="q">${r[3]}</p><span class="ptag">${r[4]}</span>${r[5]?`<small class="dis">${r[5]}</small>`:''}</div>`).join('')+VX.map(p=>`<div class="card tm ph"><div class="who"><span class="av">?</span><div><b>Customer name</b><small>First name, last initial · City</small></div></div><p class="q">Real customer quote goes here. Two to three sentences about how they feel using the products, in their own words, shared with permission.</p><span class="ptag">${p}</span></div>`).join('');

// Trio video: plays the Vimeo player in place (falls back to a Vimeo link where outside players are blocked)
const FRAMED=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const vmsg=(box,html)=>{if(box.querySelector('.vfb'))return;const d=document.createElement('div');d.className='vfb';d.innerHTML=html;box.appendChild(d)};
const loadV=v=>{const id=v.dataset.vimeo;if(!id){vmsg(v,'Video coming soon');return}
  if(FRAMED){vmsg(v,'<p>Videos play on the live page. This preview blocks outside players.</p><a class="btn" href="https://vimeo.com/'+id+'" target="_blank" rel="noopener">Watch on Vimeo →</a>');return}
  {const o=v.querySelector('iframe');if(o){if(v.classList.contains('live'))return;o.remove()}}v.classList.add('on');const f=document.createElement('iframe');f.src='https://player.vimeo.com/video/'+id+'?autoplay=1&title=0&byline=0&portrait=0';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='The Beneve Trio';f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;z-index:4';v.appendChild(f)};
/* v17: preload the Vimeo player under the thumbnail so the viewer's own tap starts it, which phones allow with sound */
const vLive=v=>{if(FRAMED)return;const id=v.dataset.vimeo;if(!id||v.querySelector('iframe'))return;
  const f=document.createElement('iframe');f.src='https://player.vimeo.com/video/'+id+'?title=0&byline=0&portrait=0&playsinline=1';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='The Beneve Trio';f.className='vf';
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
const map={hi:'',real:'',video:'trio',trio:'trio',lineup:'lineup',goals:'goals',routine:'goals',build:'goals',voices:'goals',go:'go'};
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
const SHOP='/b-product-overview-shop', REP=(document.querySelector('.nvp[data-rep]')||{dataset:{}}).dataset.rep||'';
const P={
 coffee:['coffee-original','Xcelerate Original Coffee'], lite:['coffee-lite-v2','Xcelerate Coffee Lite'], fruit:['watermelon','Xcelerate Watermelon Berry'],
 glut:['glutathione','Glutathione+'], gut:['gut-advantage','Gut Advantage'], gluco:['glucoguard','GlucoGuard'], luxe:['luxe','Luxe Liquid Collagen'],
 renew:['renew','Renew'], elec:['electrolytes','Electrolytes'], creatine:['creatine','Creatine + HMB'], amino:['amino-surge','Amino Surge']};
const Q=[
 {k:'am',t:'How do you start your morning?',o:[['coffee','☕','Coffee'],['energy','⚡','Energy drink'],['tea','🍵','Tea or something lighter'],['none','🏃','Nothing, I just go']]},
 {k:'shift',t:'What would you like more support with?',o:[['energy','🔋','My energy'],['cravings','🍪','Cravings'],['gut','🌿','Gut and digestion'],['self','💭','Just feeling like myself']]},
 {k:'week',t:'What does your week look like?',o:[['desk','💻','Desk and meetings'],['feet','👟','On my feet'],['gym','🏋️','Workouts'],['family','🏡','Busy with family']]},
 {k:'xtra',t:'What else matters to you?',h:'Pick any, or skip.',m:1,o:[['hair','✨','Hair, skin and nails'],['skin','🧴','A skincare routine'],['hyd','💧','Staying hydrated'],['muscle','💪','Strength and recovery']]}];
const A={};let step=0,open=false,lastFocus=null;
const rb=document.createElement('div');rb.className='rb';rb.setAttribute('role','dialog');rb.setAttribute('aria-modal','true');rb.setAttribute('aria-label','Build my custom product stack');
const back='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 3L5 8l5 5"/></svg>',x='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
rb.innerHTML=`<div class="rtop"><button class="ric" data-b aria-label="Back">${back}</button><div class="rbar"><i></i></div><button class="ric" data-x aria-label="Close">${x}</button></div><div class="rbody"></div>`;
document.body.appendChild(rb);
const body=rb.querySelector('.rbody'),bar=rb.querySelector('.rbar i'),bk=rb.querySelector('[data-b]');

function plan(){
 const L=[],has=id=>L.some(r=>r.id===id),add=(id,when,why,o,p)=>{if(!has(id))L.push({id,when,why,o,p})};
 const am=A.am,sh=A.shift,wk=A.week,xt=[...(A.xtra||[])];
 // p = priority (lower keeps first), o = time-of-day order
 if(am==='coffee')add('coffee','MORNING','Swap the coffee you already drink for a nootropic coffee.',1,1);
 else if(am==='energy')add('fruit','MORNING','Trade the canned energy drink for a fruity scoop in water.',1,1);
 else if(am==='tea')add('lite','MORNING','A gentler, lower-caffeine option for steady energy.',1,1);
 else add('fruit','MORNING','A quick scoop in water to get you moving. No coffee needed.',1,1);
 add('glut','EVERY DAY',sh==='self'?'Daily hormone support for feeling more like yourself.':'Daily hormone, antioxidant and cellular support.',sh==='self'?1.5:2,2);
 add('gut','EVERY DAY',sh==='gut'?'Pre-, pro- and postbiotics to support digestive wellness.':'Rounds out the Trio with pre-, pro- and postbiotics.',sh==='gut'?1.6:2.5,3);
 if(sh==='cravings')add('gluco','WITH MEALS','Support for cravings and balanced eating.',1.8,4);
 if(sh==='energy')add('elec','AFTERNOON','Electrolytes and B vitamins for busy afternoons.',3,5);
 if(wk==='gym')add('creatine','AFTER YOUR WORKOUT','Supports lean muscle, strength and recovery.',3.2,7);
 if(wk==='feet'||wk==='gym')add('elec','ON THE GO','Replenish electrolytes on long, active days.',4,5);
 const X={hair:['luxe','EVENING','Liquid collagen for hair, skin, nails and joints.',3.5,8],skin:['renew','NIGHT ROUTINE','A peptide face and neck cream for hydrated-looking skin.',4.2,9],hyd:['elec','ANYTIME','Daily hydration with minerals and B vitamins.',4.5,5],muscle:['amino','AFTER ACTIVITY','Essential amino acids for lean muscle maintenance.',4.4,7]};
 xt.forEach(k=>{const v=X[k];add(v[0],v[1],v[2],v[3],v[4])});
 return L.sort((a,b)=>a.p-b.p).slice(0,5).sort((a,b)=>a.o-b.o);
}
function prog(){bar.style.width=(step>=Q.length?100:(step/Q.length)*100+6)+'%';bk.hidden=step===0||step>Q.length}
function render(){
 prog();
 if(step<Q.length){const q=Q[step],sel=q.m?(A[q.k]||[]):[A[q.k]];
  body.innerHTML=`<div class="rstep"><p class="rq">QUESTION ${step+1} OF ${Q.length}</p><h3>${q.t}</h3>${q.h?`<p class="rhint">${q.h}</p>`:''}<div class="ropts">${q.o.map(o=>`<button class="ropt${sel.includes(o[0])?' sel':''}" data-v="${o[0]}" aria-pressed="${sel.includes(o[0])}"><span class="em" aria-hidden="true">${o[1]}</span>${o[2]}</button>`).join('')}</div>${q.m?`<button class="btn rnext">${(A[q.k]||[]).length?'Build my custom product stack →':'Skip and build my stack →'}</button>`:''}</div>`;
  body.querySelector('.ropt')?.focus({preventScroll:true});return}
 if(step===Q.length){body.innerHTML='<div class="rload"><div class="rspin"></div><p>Building your product stack…</p><small></small></div>';
  const m=['Matching your morning…','Starting with the Trio…','Picking your products…'],s=body.querySelector('small');let i=0;s.textContent=m[0];
  const t=setInterval(()=>{i++;if(i<m.length&&s.isConnected)s.textContent=m[i]},550);
  setTimeout(()=>{clearInterval(t);if(step===Q.length&&open){step++;render()}},1700);return}
 const L=plan(),names=L.map(r=>P[r.id][1]);
 const sms=`sms:${REP}?&body=`+encodeURIComponent(`Hi! I just built my custom Beneve product stack: ${names.join(', ')}. Can you help me get started?`);
 body.innerHTML=`<div class="rres"><p class="rq">YOUR CUSTOM PRODUCT STACK</p><h3>Here’s your <em>Beneve day.</em></h3><ul class="rlist${L.length>4?' five':''}">${L.map((r,n)=>`<li style="animation-delay:${.08+n*.12}s"><img src="/_p/beneve/b-product-overview/b-product-overview-reel/assets/${P[r.id][0]}.webp" alt=""><span><small>${r.when}</small><b>${P[r.id][1]}</b><span class="why">${r.why}</span></span><a href="${SHOP}" target="_blank" rel="noopener" aria-label="Shop ${P[r.id][1]}">Shop</a></li>`).join('')}</ul><div class="racts"><a class="btn p" href="${SHOP}" target="_blank" rel="noopener">Shop my stack →</a><a class="btn s" href="${sms}">Text this to my rep</a></div><button class="rredo">Start over</button><p class="rfda">Suggestions are based on your daily habits, not health needs. Talk to your doctor before starting any supplement.</p></div>`;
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
