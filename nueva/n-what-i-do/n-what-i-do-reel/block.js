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

{
const ck='<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-7"/></svg>';
const ar='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

// Full lineup of swaps
const SW=[
 ['morning','Regular coffee','Nueva Morning','Colombian nootropic coffee with Lion\'s Mane and L-Theanine for clarity and calm.'],
 ['nitro','Energy drinks','Nueva Nitro','Clean energy and focus in a lemon-lime stick pack. The best seller.'],
 ['revive','Sugary sports drinks','Nueva Revive','Cellular hydration with electrolytes and trace minerals.'],
 ['slim','Diet shakes','Nueva Snow Slim','Supports weight management as part of a healthy routine. Chocolate raspberry.'],
 ['alive','Greens powders','Nueva Alive','Daily greens with spirulina and prebiotics. Raspberry pineapple.'],
 ['p-beyond-daily','Diet pills','Beyond Daily','A daily weight management formula to support cravings, mood, fat metabolism and energy.',1],
 ['p-beyond-adv','Fat burners','Beyond Advanced','An advanced thermogenic formula to support metabolism, energy and focus.',1],
 ['p-bears','Kids\' gummy vitamins','Nueva Bears','Wellness immunity gummies with a friendly polar bear on every jar.',1],
 ['boost','Focus supplements','Nueva Boost','Functional mushroom gummies with Lion\'s Mane, Cordyceps and Ashwagandha.'],
 ['p-biotic','Vitamins / probiotics','Nueva Biotic','Pre-, pro- and post-biotics to support gut balance and digestive comfort.',1],
 ['p-collagen','Collagen powders','Nueva Snow Collagen','Daily collagen to support skin hydration and elasticity from within.',1],
 ['p-youthagen','Beauty supplements','Nueva Youthagen','Forever-young collagen in a peach-flavored daily drink.',1],
 ['p-beauty','Skin supplements','Nueva Beauty','Supports skin renewal, elasticity and a radiant complexion from within.',1],
 ['p-elevate','Focus pills','Nueva Elevate','Supports smoother mental flow and steady energy for busy minds and full schedules.',1],
 ['p-bodyplus','Recovery supplements','Nueva Body+','A stimulant-free formula for body composition, performance and post-workout recovery.',1],
 ['p-travel','Booking sites','Nueva Travel','Five-star travel at up to 70% off with a global travel membership.',1]];
const BG=['THE COFFEE SWAP','BEST SELLER','THE HYDRATION SWAP','1 SPOONFUL A DAY!','TASTES GOOD. FEEL GREAT.','DAILY METABOLISM SUPPORT','ADVANCED INTENSITY','KIDS LOVE THEM!','FOCUS IN A GUMMY','TASTES GREAT TOO','FAN FAVORITE','NEW RELEASE','BEAUTY FROM WITHIN','FOR BUSY MINDS','STIMULANT-FREE','UP TO 70% OFF TRAVEL'];
document.getElementById('swTrack').innerHTML=SW.map((s,n)=>`<div class="card sw"><div class="pimg${s[4]?' pw':''}" style="position:relative"><img src="/_p/nueva/n-what-i-do/n-what-i-do-reel/assets/${s[0]}.webp" alt="${s[2]}" loading="lazy">${BG[n]?`<span class="pbadge">${BG[n]}</span>`:''}</div><span class="was"><s>${s[1]}</s>${ar}</span><h3>${s[2]}</h3><p>${s[3]}</p><div class="sbtns"><a class="btn gbtn" href="/n-what-is-nueva-shop" target="_blank" rel="noopener">Shop now →</a></div></div>`).join('');

const FRAMED=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const vmsg=(box,html)=>{if(box.querySelector('.vfb'))return;const d=document.createElement('div');d.className='vfb';d.innerHTML=html;box.appendChild(d)};
const loadV=v=>{const id=v.dataset.vimeo;
  if(!id){vmsg(v,'<p>The overview video is coming soon.</p>');return}
  if(FRAMED){vmsg(v,'<p>Videos play on the live page. This preview blocks outside players.</p><a class="btn" href="https://vimeo.com/'+id+'" target="_blank" rel="noopener">Watch on Vimeo →</a>');return}
  if(v.querySelector('iframe'))return;const f=document.createElement('iframe');f.src='https://player.vimeo.com/video/'+id+'?autoplay=1&title=0&byline=0&portrait=0';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='Video';f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;z-index:4';v.appendChild(f)};
document.querySelectorAll('[data-vimeo]').forEach(v=>{v.addEventListener('click',e=>{if(e.target.closest('a'))return;loadV(v)});v.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();loadV(v)}})});
// How the model works
const ER=[
 ['THE MODEL','Paid for sharing.','Nueva pairs premium everyday products with a model that pays people to share them. You earn on real customer orders, not on signing people up.','share-photo.webp'],
 ['NO BILLBOARDS','Community over TV ads.','Instead of spending on TV, radio and billboards, Nueva puts that marketing money into the people sharing the products.','share-sample.webp'],
 ['WORD OF MOUTH','Recommendations are king.','People trust a friend\'s recommendation more than any ad. That\'s why Nueva chose this model.','share-event.webp']];
const erT=document.getElementById('erTrack');if(erT)erT.innerHTML=ER.map((e,i)=>`<div class="card er"><div class="eimg"><img src="/_p/nueva/n-what-i-do/n-what-i-do-reel/assets/${e[3]}" alt="" loading="lazy"><span class="pbadge">${e[0]}</span></div><span class="en">0${i+1}</span><h3>${e[1]}</h3><p>${e[2]}</p></div>`).join('');

// Shop by goal
const IC={bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
 leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l7-7"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M9 9a4 4 0 0 1 6 0l-2 3"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
 kid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="4"/><circle cx="7" cy="5.5" r="1.8"/><circle cx="17" cy="5.5" r="1.8"/><path d="M6 21c1-3.5 3.3-5 6-5s5 1.5 6 5"/></svg>'};
const GL=[
 ['bolt','Energy & focus','For steady energy without the jitters.',[['nitro','Nueva Nitro','Clean energy and focus in a stick pack.'],['morning','Nueva Morning','Nootropic coffee for clarity and calm.'],['boost','Nueva Boost','Functional mushroom gummies for focus.'],['p-elevate','Nueva Elevate','Supports smoother mental flow.']]],
 ['drop','Hydration & recovery','For workouts, busy days and hot afternoons.',[['revive','Nueva Revive','Electrolytes and trace minerals.'],['p-bodyplus','Nueva Body+','Stimulant-free performance and recovery.']]],
 ['leaf','Gut health & nutrition','For the days your meals fall short.',[['p-biotic','Nueva Biotic','Pre-, pro- and post-biotics for gut balance.'],['alive','Nueva Alive','Daily greens with spirulina and prebiotics.']]],
 ['scale','Weight management','Support for a healthy routine.',[['slim','Nueva Snow Slim','A shake to support weight management.'],['p-beyond-daily','Beyond Daily','Everyday support for cravings and energy.'],['p-beyond-adv','Beyond Advanced','A higher-intensity thermogenic formula.']]],
 ['spark','Skin & healthy aging','Support that starts from within.',[['p-collagen','Nueva Snow Collagen','Daily collagen for skin hydration.'],['p-youthagen','Nueva Youthagen','A peach-flavored collagen drink.'],['p-beauty','Nueva Beauty','Supports skin renewal and elasticity.']]],
 ['kid','For the kids','A gummy they actually want.',[['p-bears','Nueva Bears','Wellness immunity gummies for kids.']]]];
document.getElementById('glTrack').innerHTML=GL.map(g=>`<div class="card goal"><span class="gi">${IC[g[0]]}</span><h3>${g[1]}</h3><p>${g[2]}</p><div class="gp">${g[3].map(p=>`<span><img src="/_p/nueva/n-what-i-do/n-what-i-do-reel/assets/${p[0]}.webp" alt="" loading="lazy"><span><b>${p[1]}</b><small>${p[2]}</small></span></span>`).join('')}</div><a class="btn gbtn" href="/n-what-is-nueva-shop" target="_blank" rel="noopener">Shop now →</a></div>`).join('');

const RS=[
 ['A MASSIVE MARKET','The money is already being spent','Health and wellness is one of the biggest markets there is. You\'re not creating demand. It\'s already there.'],
 ['THE SWAP, NOT THE SELL','You\'re not convincing anyone','You\'re showing people a better option for things they already pay for every month.'],
 ['RESIDUAL COMMISSIONS','Get paid every time they re-order','Daily-use products get used up. When customers re-order, you earn again, month after month.'],
 ['TEAM BUILDING (OPTIONAL)','Earn beyond your own sales','Overrides, leadership bonuses and rank advancement if you choose to build a team. Totally optional.'],
 ['BUILT FOR ANYONE','Open to everyone','No matter your age, how big your social following is, or if you have none at all, this opportunity is available to everyone.'],
 ['BUILT FOR BUSY PEOPLE','Build it on your terms','Build at your own pace, around your life and schedule. Work from your phone, wherever and whenever, and let the system make it easier.']];
document.getElementById('rsTrack').innerHTML=RS.map((r,i)=>`<div class="card rcard"><span class="num2">0${i+1}</span><span class="tag">${r[0]}</span><h3>${r[1]}</h3><p>${r[2]}</p></div>`).join('');

// Customer testimonials (Nueva graphics). Weight-loss testimonials intentionally left out.
const BA=[['t-shannon','Shannon Swinscoe','\u201CMy mood and energy have really picked up.\u201D'],['t-julie','Julie Dilts','\u201CSo many incredible benefits to start my day!\u201D'],['t-lisamarie','Lisa Marie Henderson','\u201CThe greens are amazing and taste great!\u201D'],['t-kim','Kim van der Heijden','\u201CStronger morning workouts, faster recovery, no afternoon slump.\u201D'],['t-mike','Mike Dillard','\u201CI have more energy and I am sleeping better.\u201D','Individual experience, not typical. Most people will not get the same results. Results depend on diet, exercise and other factors and are not guaranteed.']];
document.getElementById('baTrack').innerHTML=BA.map(b=>`<button type="button" class="card ba tst" data-full="/_p/nueva/n-what-i-do/n-what-i-do-reel/assets/${b[0]}.webp" data-dis="${b[3]||''}" aria-label="View ${b[1]}'s testimonial full size"><span class="tim"><img src="/_p/nueva/n-what-i-do/n-what-i-do-reel/assets/${b[0]}.webp" alt="Testimonial from ${b[1]}: ${b[2].replace(/[\u201C\u201D]/g,'')}" loading="lazy">${b[3]?`<em class="tdis">${b[3]}</em>`:''}</span><span class="bw"><b>${b[1]}</b><small>${b[2]}</small></span></button>`).join('');
(()=>{const lb=document.createElement('div');lb.className='tlb';lb.innerHTML='<button type="button" class="tx" aria-label="Close">&times;</button><figure><img alt=""><figcaption></figcaption></figure>';document.body.appendChild(lb);const im=lb.querySelector('img');
document.addEventListener('click',e=>{const c=e.target.closest('.tst');if(c){im.src=c.dataset.full;im.alt=c.querySelector('img').alt;lb.querySelector('figcaption').textContent=c.dataset.dis||'';lb.classList.add('on');return}if(lb.classList.contains('on')&&(e.target===lb||e.target.closest('.tx')))lb.classList.remove('on')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')})})();

// Opportunity-page swap cards (no shop buttons)
const s2=document.getElementById('swTrack2');if(s2)s2.innerHTML=SW.map(s=>`<div class="card sw"><div class="pimg${s[4]?' pw':''}"><img src="/_p/nueva/n-what-i-do/n-what-i-do-reel/assets/${s[0]}.webp" alt="${s[2]}" loading="lazy"></div><span class="was"><s>${s[1]}</s>${ar}</span><h3>${s[2]}</h3><p>${s[3]}</p></div>`).join('');

// Testimonials: SAMPLE placeholders only, replace with real customer quotes before sharing
const VX=[
 ['LM','Linda M.','Sample · Tampa, FL','I was nervous to share anything online. I started by posting my morning coffee, and friends began messaging me asking what it was.','Started nervous about posting'],
 ['RT','Ron T.','Sample · Mesa, AZ','I\'m 64 and barely on social media. I hand out samples at church and my walking group, and people come back asking for more.','No social media needed'],
 ['JS','Jess S.','Sample · Columbus, OH','I build in the margins: school pickup, nap time. A few texts and one post a day fit right into my routine.','Busy mom of three'],
 ['DK','Dave K.','Sample · Boise, ID','I\'d never done anything like this. The app tells me exactly what to do each day, so I never feel lost.','Brand new to sharing'],
 ['MR','Maria R.','Sample · San Antonio, TX','I brought Nitro to my gym. Now some of my workout friends order it every month, and I just keep sharing what I use.','Started with her gym crew']];
const vxT=document.getElementById('vxTrack');if(vxT)vxT.innerHTML=VX.map(v=>`<div class="card tm"><span class="smp">SAMPLE</span><div class="who"><span class="av">${v[0]}</span><div><b>${v[1]}</b><small>${v[2]}</small></div></div><p class="q">${v[3]}</p><span class="ptag">${v[4]}</span></div>`).join('');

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
const map={hi:'',videos:'videos',start:'start',goals:'start',results:'start',opp:'opp',model:'opp',reasons:'opp',go:'go'};
secs.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;rail.appendChild(a)});
const dots=[...rail.querySelectorAll('a')];
const so=new IntersectionObserver(es=>es.forEach(en=>{
  en.target.classList.toggle('act',en.isIntersecting);
  if(en.isIntersecting){const i=secs.indexOf(en.target);dots.forEach((d,j)=>d.classList.toggle('on',i===j));rail.style.color=en.target.dataset.c;
    const sid=map[en.target.id];navs.forEach(n=>n.classList.toggle('on',n.getAttribute('href')==='#'+sid));
    const on=navs.find(n=>n.classList.contains('on'));if(on){const nv=on.parentElement;nv.scrollTo({left:on.offsetLeft-nv.clientWidth/2+on.offsetWidth/2,behavior:'smooth'})}}
}),{threshold:.6});
secs.forEach(s=>so.observe(s));

const fitCheck=()=>{const mob=innerWidth<=700;let any=false;secs.forEach(sec=>{sec.classList.remove('fit-off');if(!mob)return;const wr=sec.querySelector('.wrap'),up=sec.querySelector('.up');
  const cb=wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);const room=sec.clientHeight-(up?up.offsetHeight+12:8);
  if(cb>room+1||wr.offsetTop<44){sec.classList.add('fit-off');any=true}});document.querySelector('main').classList.toggle('loose',any)};
const liftCues=()=>{fitCheck();const mob=innerWidth<=700;secs.forEach(sec=>{const up=sec.querySelector('.up'),wr=sec.querySelector('.wrap');if(!up||!wr)return;
  if(!mob||sec.classList.contains('fit-off')){up.style.bottom='';return}
  const contentBottom=wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);
  const free=sec.clientHeight-contentBottom-up.offsetHeight-10;
  const lift=Math.max(0,Math.min(40,free*0.45));up.style.bottom=(10+lift)+'px'})};
const placeArc=()=>{const h=document.getElementById('hi'),u=h&&h.querySelector('.up');if(!u)return;const b=parseFloat(getComputedStyle(u).bottom)||10,arc=b+u.offsetHeight+16;const wr=h.querySelector('.wrap'),cb=wr.offsetTop+wr.offsetHeight-parseFloat(getComputedStyle(wr).paddingBottom||0);h.style.setProperty('--arc',(h.clientHeight-arc<cb+8)?'-60px':arc+'px')};
const liftAll=()=>{liftCues();placeArc()};liftAll();addEventListener('resize',liftAll);addEventListener('load',liftAll);if(document.fonts)document.fonts.ready.then(liftAll);

document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth'})});
document.addEventListener('keydown',e=>{if(e.target.closest('.track'))return;const i=secs.findIndex(s=>s.classList.contains('act'));let j=-1;
  if(['ArrowDown','PageDown',' '].includes(e.key))j=i+1;if(['ArrowUp','PageUp'].includes(e.key))j=i-1;
  if(j>=0&&j<secs.length){e.preventDefault();secs[j].scrollIntoView({behavior:'smooth'})}});
}


{
const SHOP='/n-what-is-nueva-shop', REP=(document.querySelector('.nvp[data-rep]')||{dataset:{}}).dataset.rep||'';
const P={
 morning:['morning','Nueva Morning'], nitro:['nitro','Nueva Nitro'], revive:['revive','Nueva Revive'], alive:['alive','Nueva Alive'],
 boost:['boost','Nueva Boost'], elevate:['p-elevate','Nueva Elevate'], bodyplus:['p-bodyplus','Nueva Body+'], bears:['p-bears','Nueva Bears'],
 collagen:['p-collagen','Nueva Snow Collagen'], travel:['p-travel','Nueva Travel']};
const Q=[
 {k:'am',t:'How do you start your morning?',o:[['coffee','☕','Coffee'],['energy','⚡','Energy drink'],['tea','🍵','Tea or something else'],['none','🏃','Nothing, I just go']]},
 {k:'dip',t:'When does your energy dip?',o:[['mid','🕙','Mid-morning'],['lunch','🍽️','After lunch'],['late','🌇','Late afternoon'],['good','😎','I’m good all day']]},
 {k:'day',t:'What does your day look like?',o:[['desk','💻','Desk and meetings'],['feet','👟','On my feet'],['gym','🏋️','Workouts'],['kids','🧸','Chasing kids']]},
 {k:'xtra',t:'What else matters to you?',h:'Pick any, or skip.',m:1,o:[['hyd','💧','Staying hydrated'],['greens','🥬','Getting my greens'],['beauty','✨','Beauty from within'],['kids','🧒','Something for the kids'],['travel','✈️','Better travel deals']]}];
const A={};let step=0,open=false,lastFocus=null;
const rb=document.createElement('div');rb.className='rb';rb.setAttribute('role','dialog');rb.setAttribute('aria-modal','true');rb.setAttribute('aria-label','Build my custom product stack');
const back='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 3L5 8l5 5"/></svg>',x='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
rb.innerHTML=`<div class="rtop"><button class="ric" data-b aria-label="Back">${back}</button><div class="rbar"><i></i></div><button class="ric" data-x aria-label="Close">${x}</button></div><div class="rbody"></div>`;
document.body.appendChild(rb);
const body=rb.querySelector('.rbody'),bar=rb.querySelector('.rbar i'),bk=rb.querySelector('[data-b]');

function plan(){
 const L=[],has=id=>L.some(r=>r.id===id),add=(id,when,why,o,p)=>{if(!has(id))L.push({id,when,why,o,p})};
 const am=A.am,dip=A.dip,day=A.day,xt=[...(A.xtra||[])];
 // p = priority (lower keeps first), o = time-of-day order
 if(am==='energy')add('nitro','MORNING','Trade the canned energy drink for one clean stick in water.',1,1);
 else if(am==='tea')add('alive','MORNING','Start the day with your greens alongside your usual cup.',1,1);
 else add('morning','MORNING',am==='coffee'?'Swap the coffee you already drink. Clarity and calm, no crash.':'A better first cup to get you moving. Clarity and calm, no crash.',1,1);
 if(day==='feet'||day==='kids')add('revive','ON THE GO','Electrolytes and trace minerals instead of a sugary sports drink.',5,2);
 if(day==='gym')add('revive','WORKOUT','Hydrate with electrolytes instead of a sugary sports drink.',5,2);
 if(day==='desk')add('boost','WORK HOURS','Focus in a gummy for long stretches of meetings.',3.5,2);
 const n=has('nitro')?'boost':'nitro',g=n==='boost';
 if(dip==='mid')add(n,'MID-MORNING',g?'A focus gummy when the morning starts to drag.':'One stick in water when the morning starts to drag.',2,3);
 if(dip==='lunch')add(n,'AFTER LUNCH',g?'Lion’s Mane and Cordyceps in a gummy instead of another drink.':'Clean energy and focus for the post-lunch slump.',3,3);
 if(dip==='late')add(n,'LATE AFTERNOON',g?'A focus gummy to finish the day strong.':'Clean energy and focus to finish the day strong.',4,3);
 const X={hyd:['revive','ANYTIME','Cellular hydration with electrolytes and trace minerals.',6],greens:['alive','ANYTIME','Daily greens for the days your meals fall short.',6],beauty:['collagen','EVENING','Daily collagen to support skin hydration from within.',7],kids:['bears','FOR THE KIDS','Wellness gummies kids actually ask for.',8],travel:['travel','YOUR NEXT TRIP','Five-star travel at up to 70% off with a membership.',9]};
 if(day==='kids'&&!xt.includes('kids'))xt.unshift('kids');
 xt.forEach((k,i)=>{const v=X[k];add(v[0],v[1],v[2],v[3],4+i*.1)});
 if(day==='gym')add('bodyplus','AFTER YOUR WORKOUT','Stimulant-free support for performance and recovery.',5.5,9);
 if(day==='desk')add('elevate','WORK HOURS','Steady energy and mental flow for busy minds.',3.6,9);
 if(L.length<2)add('alive','ANYTIME','Daily greens for the days your meals fall short.',6,9);
 return L.sort((a,b)=>a.p-b.p).slice(0,5).sort((a,b)=>a.o-b.o);
}
function prog(){bar.style.width=(step>=Q.length?100:(step/Q.length)*100+6)+'%';bk.hidden=step===0||step>Q.length}
function render(){
 prog();
 if(step<Q.length){const q=Q[step],sel=q.m?(A[q.k]||[]):[A[q.k]];
  body.innerHTML=`<div class="rstep"><p class="rq">QUESTION ${step+1} OF ${Q.length}</p><h3>${q.t}</h3>${q.h?`<p class="rhint">${q.h}</p>`:''}<div class="ropts${q.o.length===5?' five':''}">${q.o.map(o=>`<button class="ropt${sel.includes(o[0])?' sel':''}" data-v="${o[0]}" aria-pressed="${sel.includes(o[0])}"><span class="em" aria-hidden="true">${o[1]}</span>${o[2]}</button>`).join('')}</div>${q.m?`<button class="btn rnext">${(A[q.k]||[]).length?'Build my custom product stack →':'Skip and build my stack →'}</button>`:''}</div>`;
  body.querySelector('.ropt')?.focus({preventScroll:true});return}
 if(step===Q.length){body.innerHTML='<div class="rload"><div class="rspin"></div><p>Building your product stack…</p><small></small></div>';
  const m=['Matching your morning…','Finding your energy dip…','Picking your products…'],s=body.querySelector('small');let i=0;s.textContent=m[0];
  const t=setInterval(()=>{i++;if(i<m.length&&s.isConnected)s.textContent=m[i]},550);
  setTimeout(()=>{clearInterval(t);if(step===Q.length&&open){step++;render()}},1700);return}
 const L=plan(),names=L.map(r=>P[r.id][1]);
 const sms=`sms:${REP}?&body=`+encodeURIComponent(`Hi! I just built my custom Nueva product stack: ${names.join(', ')}. Can you help me get started?`);
 body.innerHTML=`<div class="rres"><p class="rq">YOUR CUSTOM PRODUCT STACK</p><h3>Here’s your <em>Nueva day.</em></h3><ul class="rlist${L.length>4?' five':''}">${L.map((r,n)=>`<li style="animation-delay:${.08+n*.12}s"><img src="/_p/nueva/n-what-i-do/n-what-i-do-reel/assets/${P[r.id][0]}.webp" alt=""><span><small>${r.when}</small><b>${P[r.id][1]}</b><span class="why">${r.why}</span></span><a href="${SHOP}" target="_blank" rel="noopener" aria-label="Shop ${P[r.id][1]}">Shop</a></li>`).join('')}</ul><div class="racts"><a class="btn p" href="${SHOP}" target="_blank" rel="noopener">Shop my stack →</a><a class="btn s" href="${sms}">Text this to my rep</a></div><button class="rredo">Start over</button><p class="rfda">Suggestions are based on your daily habits, not health needs. Talk to your doctor before starting any supplement, especially for children.</p></div>`;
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
document.querySelectorAll('[data-rb]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();lastFocus=b;open=true;if(step>Q.length||step===Q.length){for(const k in A)delete A[k];step=0}rb.classList.add('on');render()}));
document.addEventListener('keydown',e=>{if(!open)return;e.stopImmediatePropagation();if(e.key==='Escape')close()},true);
// video lightbox
const vb=document.createElement('div');vb.className='vbox';vb.setAttribute('role','dialog');vb.setAttribute('aria-modal','true');vb.setAttribute('aria-label','Product video');
vb.innerHTML='<div class="vin"><button class="ric vx" aria-label="Close video">'+x+'</button><video playsinline controls preload="none"></video></div>';
document.body.appendChild(vb);const vv=vb.querySelector('video');let vOpen=false,vFrom=null;
vv.addEventListener('loadedmetadata',()=>{if(vv.videoWidth&&vv.videoHeight)vb.querySelector('.vin').style.aspectRatio=vv.videoWidth+'/'+vv.videoHeight});
const vClose=()=>{vOpen=false;vv.pause();try{vv.currentTime=0}catch(e){};vb.classList.remove('on');vFrom?.focus?.({preventScroll:true})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-vid]');if(!b)return;e.preventDefault();vFrom=b;vv.poster=b.dataset.poster||'';if(vv.getAttribute('src')!==b.dataset.vid)vv.src=b.dataset.vid;vb.classList.add('on');vOpen=true;vv.currentTime=0;const pr=vv.play();pr&&pr.catch(()=>{});vb.querySelector('.vx').focus({preventScroll:true})});
vb.addEventListener('click',e=>{if(e.target===vb||e.target.closest('.vx'))vClose()});
document.addEventListener('keydown',e=>{if(!vOpen)return;e.stopImmediatePropagation();if(e.key==='Escape')vClose()},true);
}

// The rep's own name in "Hi, I'm ...!": the headline was sized for a 14-letter name, so a longer one is shrunk to fit its line.
(()=>{const e=document.querySelector('#hi h1.hix [data-fit]');if(!e)return;
 const fit=()=>{e.style.removeProperty('font-size');const w=e.parentElement.clientWidth,n=e.scrollWidth;if(w&&n>w)e.style.setProperty('font-size',Math.floor(parseFloat(getComputedStyle(e).fontSize)*w/n*100)/100+'px','important')};
 fit();addEventListener('resize',fit);document.fonts?.ready?.then(fit)})();
