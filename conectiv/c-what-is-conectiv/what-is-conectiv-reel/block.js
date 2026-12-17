/* conectiv/c-what-is-conectiv/what-is-conectiv-reel: Joe's script (what-i-do/), with the platform's pieces first. */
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
{
const ck='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-7"/></svg>';
const ar='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

// Full lineup of swaps
const SHOP='/c-mylife-wellness-info-shop';
const SW=[
 ['alive','Regular coffee','ALIVE','A collagen and superfoods latte for your morning routine.',1],
 ['drive','Energy drinks','DRIVE','Clean energy, focus and memory support in a capsule.',1],
 ['amaze','Gut health powders','AMAZE','A daily drink mix for cravings and gut health.',1],
 ['dream','Sleep aids','DREAM','Capsules that support deep, restorative sleep.',1],
 ['amplify','Department-store serums','AMPLIFY','A daily facial serum to plump, refine, brighten and lift.',1],
 ['glow','Firming creams','GLOW','An instant firming serum to tighten, sculpt and blur.',1],
 ['infuse','Pricey night creams','INFUSE','A nightly moisturizer to hydrate, repair and smooth.',1]];
const BG=['THE COFFEE SWAP','CLEAN ENERGY','CRAVINGS + GUT','BETTER SLEEP','DAILY SERUM','INSTANT FIRMING','NIGHTLY CARE'];
document.getElementById('swTrack').innerHTML=SW.map((s,n)=>`<div class="card sw"><div class="pimg${s[4]?' pw':''}" style="position:relative"><img src="/_p/conectiv/c-what-is-conectiv/what-is-conectiv-reel/assets/${s[0]}.webp" alt="MyLife Wellness ${s[2]}" loading="lazy">${BG[n]?`<span class="pbadge">${BG[n]}</span>`:''}</div><span class="was"><s>${s[1]}</s>${ar}</span><h3>${s[2]}</h3><p>${s[3]}</p><div class="sbtns"><a class="btn gbtn" href="${SHOP}" target="_blank" rel="noopener">Shop now →</a></div></div>`).join('');

const FRAMED=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const playV=v=>{if(v.classList.contains('on'))return;
  if(v.dataset.vimeo&&!FRAMED){v.classList.add('on');const f=document.createElement('iframe');f.src='https://player.vimeo.com/video/'+v.dataset.vimeo+'?autoplay=1&title=0&byline=0&portrait=0&playsinline=1';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='What is Conectiv?';f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;z-index:6';v.appendChild(f);return}const src=v.dataset.src;if(!src){if(!v.querySelector('.vfb')){const d=document.createElement('div');d.className='vfb';d.innerHTML='<p>This video is coming soon.</p>';v.appendChild(d)}return}
  const el=document.createElement('video');el.src=src;el.controls=true;el.playsInline=true;el.setAttribute('playsinline','');v.appendChild(el);v.classList.add('on');const p=el.play();p&&p.catch(()=>{})};
document.querySelectorAll('.vid[data-src]').forEach(v=>{v.addEventListener('click',()=>playV(v));v.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();playV(v)}})});
document.querySelectorAll('[data-modal]').forEach(b=>b.addEventListener('click',()=>{const m=document.createElement('div');m.className='vmodal';const vv=document.createElement('video');vv.src=b.dataset.modal;vv.controls=true;vv.setAttribute('playsinline','');const x=document.createElement('button');x.className='btn';x.type='button';x.textContent='Close';x.onclick=()=>m.remove();m.append(vv,x);document.body.appendChild(m);const p=vv.play();p&&p.catch(()=>{})}));
const candles=(n,seed)=>{let s='',y=56,r=seed;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};const w=120/n;
  for(let i=0;i<n;i++){const d=(rnd()-.56)*11,o=y,c=Math.max(8,Math.min(62,y+d)),up=c<o,hi=Math.min(o,c)-2-rnd()*5,lo=Math.max(o,c)+2+rnd()*5,x=w*i+w/2,col=up?'#1EC8D8':'#5B648F';
    s+=`<line x1="${x}" x2="${x}" y1="${hi.toFixed(1)}" y2="${lo.toFixed(1)}" stroke="${col}" stroke-width=".8"/><rect x="${(x-w*.3).toFixed(1)}" y="${Math.min(o,c).toFixed(1)}" width="${(w*.6).toFixed(1)}" height="${Math.max(1.5,Math.abs(c-o)).toFixed(1)}" rx=".6" fill="${col}"/>`;y=c}
  return s};
document.querySelectorAll('svg.cdl').forEach((e,i)=>e.innerHTML=candles(18,7+i*13));
document.querySelectorAll('.ytv[data-yt]').forEach(a=>a.addEventListener('click',e=>{if(FRAMED||a.classList.contains('on'))return;e.preventDefault();a.classList.add('on');const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1&rel=0&playsinline=1';f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='ConeqtX full overview';a.appendChild(f)}));
{const pop=document.getElementById('pop'),msg=document.getElementById('popM');let last=null;
 const close=()=>{pop.classList.remove('on');if(last)last.focus()};
 document.querySelectorAll('[data-pop]').forEach(b=>b.addEventListener('click',()=>{last=b;msg.textContent=b.dataset.pop;pop.classList.add('on');pop.querySelector('.ok').focus()}));
 pop.querySelectorAll('.x,.ok').forEach(b=>b.addEventListener('click',close));
 pop.addEventListener('click',e=>{if(e.target===pop)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop.classList.contains('on'))close()});}
// How the model works

// Shop by goal
const IC={bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
 leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l7-7"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M9 9a4 4 0 0 1 6 0l-2 3"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
 kid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="4"/><circle cx="7" cy="5.5" r="1.8"/><circle cx="17" cy="5.5" r="1.8"/><path d="M6 21c1-3.5 3.3-5 6-5s5 1.5 6 5"/></svg>'};
IC.moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
IC.cup='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v3M10 2v3M14 2v3"/></svg>';
IC.money='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M7 15l4-4 3 3 6-7"/></svg>';
const GL=[
 ['cup','Morning ritual','A better way to start the day.',[['alive','ALIVE Coffee','Collagen and superfoods latte.'],['drive','DRIVE Energy','Clean energy and focus.']],'mlw'],
 ['bolt','Energy + focus','For steady, clean energy through the day.',[['drive','DRIVE','Clean energy, focus and memory.'],['alive','ALIVE','Your morning latte.']],'mlw'],
 ['leaf','Cravings + gut health','For a happier, more balanced routine.',[['amaze','AMAZE','Cravings and gut health.'],['alive','ALIVE','Collagen and superfoods.']],'mlw'],
 ['moon','Rest + sleep','Help your body wind down and recover.',[['dream','DREAM','Deep, restorative sleep.']],'mlw'],
 ['spark','Skincare','A simple routine, morning to night.',[['amplify','AMPLIFY','Daily facial serum.'],['glow','GLOW','Instant firming serum.'],['infuse','INFUSE','Nightly moisturizer.']],'mlw'],
 ['money','Your money','Learn, save and level up your finances.',[['cx','Live sessions','Learn from educators who trade daily.'],['cx','Travel + savings','Discounted travel and dining.'],['cx','Money Flow','Budgeting, debt and credit tools.']],'cx']];
const CXI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M7 15l4-4 3 3 6-7"/></svg>';
document.getElementById('glTrack').innerHTML=GL.map(g=>`<div class="card goal"><span class="gi">${IC[g[0]]}</span><h3>${g[1]}</h3><p>${g[2]}</p><div class="gp">${g[3].map(p=>p[0]==='cx'?`<span class="gcx"><i>${CXI}</i><span><b>${p[1]}</b><small>${p[2]}</small></span></span>`:`<span><img src="/_p/conectiv/c-what-is-conectiv/what-is-conectiv-reel/assets/${p[0]}.webp" alt="" loading="lazy"><span><b>${p[1]}</b><small>${p[2]}</small></span></span>`).join('')}</div><a class="btn gbtn" href="${g[4]==='cx'?'/c-coneqtx-info-shop':SHOP}" target="_blank" rel="noopener">${g[4]==='cx'?'Explore ConeqtX →':'Shop now →'}</a></div>`).join('');

const RS=[
 ['TWO MASSIVE MARKETS','Health and wealth','People spend on their health and their money every single month. You\'re not creating demand. It\'s already there.'],
 ['RESIDUAL COMMISSIONS','Paid for the life of the customer','When a customer buys today, you earn. When they buy again months from now, you earn again.'],
 ['PHYSICAL + DIGITAL','Two vehicles, one engine','Share MyLife Wellness, ConeqtX, or both. Find the route that makes sense for you.'],
 ['DAILY-USE PRODUCTS','Things that get used up','Coffee, energy, sleep and skincare run out, so customers come back and re-order.'],
 ['BUILT FOR ANYONE','From 18 to 80','No matter your age, how big your social following is, or if you have none at all, this opportunity is open to everyone.'],
 ['BUILT FOR BUSY PEOPLE','Build it on your terms','Build at your own pace, around your job and family. Work from your phone, and let the system make it easier.']];
document.getElementById('rsTrack').innerHTML=RS.map((r,i)=>`<div class="card rcard"><span class="num2">0${i+1}</span><span class="tag">${r[0]}</span><h3>${r[1]}</h3><p>${r[2]}</p></div>`).join('');


// Opportunity-page swap cards (no shop buttons)
const s2=document.getElementById('swTrack2');if(s2)s2.innerHTML=SW.map(s=>`<div class="card sw"><div class="pimg${s[4]?' pw':''}"><img src="/_p/conectiv/c-what-is-conectiv/what-is-conectiv-reel/assets/${s[0]}.webp" alt="${s[2]}" loading="lazy"></div><span class="was"><s>${s[1]}</s>${ar}</span><h3>${s[2]}</h3><p>${s[3]}</p></div>`).join('');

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
const map={hi:'',videos:'videos',brands:'brands',start:'brands',goals:'brands',cx:'brands',cxfull:'brands',opp:'opp',model:'opp',reasons:'opp',go:'go'};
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
const GROW={videos:['.vid',1.5],opp:['.vid',1.5],start:['.sw .pimg',1.6]};
const sbot=sec=>{const wr=sec.querySelector('.wrap');return wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0)};
const grow=()=>{document.querySelectorAll('[data-g]').forEach(e=>{e.style.removeProperty('height');e.removeAttribute('data-g')});
  if(innerWidth>700)return;fitCheck();
  for(const id in GROW){const sec=document.getElementById(id);if(!sec||sec.classList.contains('fit-off'))continue;const up=sec.querySelector('.up');
    const free=sec.clientHeight-sbot(sec)-(up?up.offsetHeight+22:12);if(free<6)continue;
    const els=[...sec.querySelectorAll(GROW[id][0])];if(!els.length)continue;const h=els[0].offsetHeight;
    let nh=Math.min(h+free,h*GROW[id][1]);if(id==='videos'||id==='opp')nh=Math.min(nh,(innerWidth-56)*16/9);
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
{const pl=document.querySelector('#cx .pls'),ds=[...document.querySelectorAll('#cx .pdots i')];if(pl&&ds.length){pl.addEventListener('scroll',()=>{const cs=[...pl.children];let k=0,best=1e9;cs.forEach((c,n)=>{const d=Math.abs(c.offsetLeft-pl.offsetLeft-pl.scrollLeft);if(d<best){best=d;k=n}});ds.forEach((d,n)=>d.classList.toggle('on',n===k))},{passive:true})}}
