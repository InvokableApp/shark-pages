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
const ck='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5l3 3 6-7"/></svg>';
const x='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 3l6 6M9 3l-6 6"/></svg>';
const VS=[
 ['HOW YOU EARN','Built around recruiting.','Earn on every customer order.','Up to 40% commissions on customer purchases. No recruiting required.'],
 ['THE SELL','Convincing people to buy something new.','Products people already buy.','Coffee, energy, hydration, greens. You offer a better option, not a new habit.'],
 ['INVENTORY','A garage full of product.','Nothing to stock or ship.','Nueva handles fulfillment. You just share your link.'],
 ['RE-ORDERS','One-time sales.','Products people use up every month.','Earn every time your customers re-order.'],
 ['YOUR FOLLOWING','You need to be an influencer.','No following needed.','Share with people you already know, online or off.'],
 ['SUPPORT','Figure it out alone.','Done-for-you system and mentorship.','Scripts, content, funnels and weekly community calls.']];
document.getElementById('vsTrack').innerHTML=VS.map((v,i)=>`<div class="card vs"><div class="vh"><span class="vn">0${i+1}</span><span class="tag">${v[0]}</span></div><div class="them"><i>${x}</i><div><small>Typical company</small><span>${v[1]}</span></div></div><div class="us"><i>${ck}</i><div><small>Nueva</small><strong>${v[2]}</strong><span>${v[3]}</span></div></div></div>`).join('');
const SW=[
 ['nitro','Energy drinks','Nueva Nitro','Clean energy and focus in a lemon-lime stick pack. The best seller.'],
 ['morning','Regular coffee','Nueva Morning','Colombian nootropic coffee with Lion\'s Mane and L-Theanine for clarity and calm.'],
 ['revive','Sugary sports drinks','Nueva Revive','Cellular hydration with electrolytes and trace minerals.'],
 ['alive','Greens powders','Nueva Alive','Daily greens with spirulina and prebiotics. Raspberry pineapple.'],
 ['slim','Diet shakes','Nueva Snow Slim','Supports weight management as part of a healthy routine. Chocolate raspberry.'],
 ['p-bears','Kids\' gummy vitamins','Nueva Bears','Wellness immunity gummies with a friendly polar bear on every jar.',1],
 ['boost','Focus supplements','Nueva Boost','Functional mushroom gummies with Lion\'s Mane, Cordyceps and Ashwagandha.'],
 ['p-biotic','Vitamins / probiotics','Nueva Biotic','Pre-, pro- and post-biotics to support gut balance and digestive comfort.',1],
 ['p-beyond-daily','Diet pills','Beyond Daily','A daily weight management formula to support cravings, mood, fat metabolism and energy.',1],
 ['p-beyond-adv','Fat burners','Beyond Advanced','An advanced thermogenic formula to support metabolism, energy and focus.',1],
 ['p-collagen','Collagen powders','Nueva Snow Collagen','Daily collagen to support skin hydration and elasticity from within.',1],
 ['p-youthagen','Beauty supplements','Nueva Youthagen','Forever-young collagen in a peach-flavored daily drink.',1],
 ['p-beauty','Skin supplements','Nueva Beauty','Supports skin renewal, elasticity and a radiant complexion from within.',1],
 ['p-elevate','Focus pills','Nueva Elevate','Supports smoother mental flow and steady energy for busy minds and full schedules.',1],
 ['p-bodyplus','Recovery supplements','Nueva Body+','A stimulant-free formula for body composition, performance and post-workout recovery.',1],
 ['p-travel','Booking sites','Nueva Travel','Five-star travel at up to 70% off with a global travel membership.',1]];
const ar='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
document.getElementById('swTrack').innerHTML=SW.map(s=>`<div class="card sw"><div class="pimg${s[4]?' pw':''}"><img src="/_p/nueva/n-opportunity-full/n-opportunity-full-reel/assets/${s[0]}.webp" alt="${s[2]}" loading="lazy"></div><span class="was"><s>${s[1]}</s>${ar}</span><h3>${s[2]}</h3><p>${s[3]}</p></div>`).join('');
const RS=[
 ['A MASSIVE MARKET','The money is already being spent','Health and wellness is one of the biggest markets there is. You\'re not creating demand. It\'s already there.'],
 ['THE SWAP, NOT THE SELL','You\'re not convincing anyone','You\'re showing people a better option for things they already pay for every month.'],
 ['RESIDUAL COMMISSIONS','Get paid every time they re-order','Daily-use products get used up. When customers re-order, you earn again, month after month.'],
 ['TEAM BUILDING (OPTIONAL)','Earn beyond your own sales','Overrides, leadership bonuses and rank advancement if you choose to build a team. Totally optional.'],
 ['BUILT FOR ANYONE','Open to everyone','No matter your age, how big your social following is, or if you have none at all, this opportunity is available to everyone.'],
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
 {v:'<img src="/_p/nueva/n-opportunity-full/n-opportunity-full-reel/assets/share-photo.webp" alt="A woman taking a selfie with her coffee at her kitchen table" loading="lazy" style="object-position:35% 30%">',ic:'cam',t:'No, you don\'t need a big following',h:'Post a photo of your routine',p:'Snap your morning coffee or afternoon Nitro and share how it makes you feel. Real beats polished.'},
 {v:'<img src="/_p/nueva/n-opportunity-full/n-opportunity-full-reel/assets/share-video.webp" alt="A man filming a selfie video in his kitchen while holding a lemon-lime drink" loading="lazy" style="object-position:45% 25%"><span class="rec"><i></i>REC 0:15</span>',ic:'vid',t:'Just use your phone!',h:'Shoot a quick video',p:'Fifteen seconds on what you take and why you like it. The app gives you video ideas and captions.'},
 {v:'<img src="/_p/nueva/n-opportunity-full/n-opportunity-full-reel/assets/share-sample.webp" alt="A woman handing her friend a Nueva Revive sample at a cafe" loading="lazy" style="object-position:50% 40%">',ic:'gift',t:'Let the products do the selling',h:'Hand out samples',p:'Give friends a sample to try. With so many Nueva products to sample, let the high-impact products do the selling for you.'},
 {v:'<div class="chat"><span class="bb me">Found a coffee that actually keeps me focused. Want to try one?</span><span class="bb th">Yes! What is it? ☕</span></div>',ic:'msg',t:'Share it, naturally',h:'Text people you know',p:'A quick message to folks you know who likely already spend money on these types of products. We have scripts for you.'},
 {v:'<img src="/_p/nueva/n-opportunity-full/n-opportunity-full-reel/assets/share-event.webp" alt="A Nueva social marketer at her sample table at a local event" loading="lazy" style="object-position:40% 35%">',ic:'tent',t:'In person – totally optional',ip:1,h:'Bring it to local events',p:'A small table at a fair, gym, church or community event, with samples people can try on the spot.'},
 {v:'<div class="plan"><span class="ph">MARKETING SHARK<b>Today\'s plan</b></span><span class="it"><i></i><span>Reach out to John &amp; Sally<em>Tap to see the script →</em></span></span><span class="it"><i></i><span>Follow up with Jack &amp; LaToya</span></span><span class="it"><i></i><span>Post your engagement post<em>Tap to view the idea →</em></span></span></div>',ic:'link',t:'Done-for-you daily action items',h:'Use the marketing system',p:'Ready-made posts, scripts and funnels, so you always know what to share and what to say.'}];
document.getElementById('shTrack').innerHTML=SH.map(c=>`<div class="card hc"><div class="hv">${c.v}<span class="ic">${IC[c.ic]}</span></div><div class="hb"><span class="ease${c.ip?' ip':''}">${c.t}</span><h3>${c.h}</h3><p>${c.p}</p></div></div>`).join('');

// Real testimonials from Nueva Social Marketers (shared with permission). p = optional photo path, e.g. assets/t-tarra.webp
const VX=[{"i": "KT", "n": "Kylie T.", "r": "Lifelong athlete", "q": "I love getting to make my own schedule. I got to spend a whole month in Thailand without having to ask for time off.", "f": ["I’ve been an athlete my whole life, and my favorite part of playing sports was always the team. I loved getting to lead, hyping everybody up, and having people in my corner doing the same for me. I found that same feeling in this business, and it’s one of my favorite things about what I do.", "I also love getting to make my own schedule. My fiancé is from Thailand, and I got to spend a whole month there without having to ask for time off. I barely worked while I was there, and I was still earning from the business I’d built. I got to be present and just enjoy the trip. A whole month. That’s still INSANE to me. ❤️"], "p": ""}, {"i": "MB", "n": "Melanie B.", "r": "Shares on social media", "q": "Just showcase using these products on social media, and people are going to ask you about it. It’s really that easy.", "f": ["Just showcase using these products on social media, and people are going to ask you about it. It’s really that easy."], "p": ""}, {"i": "T", "n": "Tina", "r": "Single mom, full-time student", "q": "The funnels and the posts already written in my app give me the words, so I can show up consistently one conversation at a time.", "f": ["I’m a single mom, in school full-time, and working a full-time job, and I’m still building Nueva by learning to post and reach out to people every day. The funnels and the posts already written in my app give me the words, so I can show up consistently one conversation at a time while being more productive with time management."], "p": ""}, {"i": "TD", "n": "Trinda D.", "r": "Found her voice", "q": "Four years ago, I was so shy I could barely hit “go live,” and now I get to share my story and help other women who are scared to put themselves out there, too.", "f": ["Four years ago, I was so shy I could barely hit “go live,” and now I get to share my story and help other women who are scared to put themselves out there, too. Building this business has helped me find my voice, believe in myself, and be there when my kids need me and spend more time with my grandbabies, even on a regular Wednesday. 💛"], "p": ""}, {"i": "MD", "n": "Michelle D.", "r": "Industry veteran", "q": "I’ve been around the block, and I’m still blown away by how simple and duplicatable this business model is.", "f": ["Social retail is literally changing the game. The ability to earn up to 40% commission simply by sharing a referral code is something I rarely see in this industry.", "I’ve been around the block, and I’m still blown away by how simple and duplicatable this business model is. The systems, tools, resources, innovation, and level of support NUEVA provides are unlike anything I’ve personally experienced.", "They’re not just changing the game, they’re simplifying it. 🔥"], "p": ""}, {"i": "SM", "n": "Sherri M.", "r": "Building for her retirement years", "q": "Nueva gives me the opportunity to build an additional income… while sharing products I genuinely enjoy.", "f": ["At 65, I’m not done dreaming, growing or building something for my future. Nueva gives me the opportunity to build an additional income for my retirement years, allowing me to do more of the things I love, while sharing products I genuinely enjoy and helping others along the way."], "p": ""}, {"i": "TD", "n": "Tarra D.", "r": "Mom of two", "q": "As a mom of two, I’m building something of my own while helping others.", "f": ["Nueva has given me so much more than a business opportunity… it’s given me a renewed sense of purpose, confidence and excitement for my future. As a mom of two, I’m building something of my own while helping others, creating additional income and working toward greater financial independence for my family."], "p": ""}, {"i": "A", "n": "Amelia", "r": "Building it as a side hustle", "q": "And the fact that I get to grow, make an impact, AND get paid for it? Still blows my mind.", "f": ["First and foremost, I chose Nueva because of the people. ❤️ I had no idea what was ahead, especially being less than three years into network marketing and doing this as a side hustle.", "What I never expected was the opportunity to sit in rooms I once only dreamed of, be surrounded by people who genuinely cheer me on, and be coached to become a better human being from the inside out.", "And the fact that I get to grow, make an impact, AND get paid for it? Still blows my mind."], "p": ""}];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const avH=v=>v.p?`<img src="${esc(v.p)}" alt="">`:esc(v.i);
document.getElementById('vxTrack').innerHTML=VX.map((v,k)=>`<div class="card tm"><div class="who"><span class="av">${avH(v)}</span><div><b>${esc(v.n)}</b><small>${esc(v.r)}</small></div></div><p class="q">${esc(v.q)}</p><button class="rft" data-t="${k}">Read full testimonial →</button></div>`).join('');
const tb=document.createElement('div');tb.className='tbox';tb.setAttribute('role','dialog');tb.setAttribute('aria-modal','true');tb.setAttribute('aria-label','Full testimonial');
tb.innerHTML='<div class="tin"><button class="tx" aria-label="Close"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button><div class="tbody"></div></div>';
document.body.appendChild(tb);let tOpen=false,tFrom=null;
const tClose=()=>{tOpen=false;tb.classList.remove('on');tFrom?.focus?.({preventScroll:true})};
document.getElementById('vxTrack').addEventListener('click',e=>{const b=e.target.closest('.rft');if(!b)return;const v=VX[+b.dataset.t];tFrom=b;
 tb.querySelector('.tbody').innerHTML=`<div class="who"><span class="av">${avH(v)}</span><div><b>${esc(v.n)}</b><small>${esc(v.r)} · Nueva Social Marketer</small></div></div><div class="tq">${v.f.map(x=>`<p>${esc(x)}</p>`).join('')}</div><p class="tnote">Shared with permission. Individual experiences and earnings vary and are not typical.</p>`;
 tb.classList.add('on');tOpen=true;tb.querySelector('.tin').scrollTop=0;tb.querySelector('.tx').focus({preventScroll:true})});
tb.addEventListener('click',e=>{if(e.target===tb||e.target.closest('.tx'))tClose()});
document.addEventListener('keydown',e=>{if(!tOpen)return;e.stopImmediatePropagation();if(e.key==='Escape')tClose()},true);
const FT=['Pre-built scripts','Pre-built funnels','Done-for-you posts','Full lead system','FB &amp; Reddit finder','Weekly mentorship','ChatGPT, Claude &amp; Muse enabled'];
document.getElementById('feats').innerHTML=FT.map((f,i)=>`<li style="--d:${(.35+i*.28).toFixed(2)}s"><i>${ck}</i><span>${f}</span></li>`).join('');

const FRAMED=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const vmsg=(box,html)=>{if(box.querySelector('.vfb'))return;const d=document.createElement('div');d.className='vfb';d.innerHTML=html;box.appendChild(d)};
const loadV=v=>{const id=v.dataset.vimeo;
  if(!id){vmsg(v,'<p>The overview video is coming soon.</p>');return}
  if(FRAMED){vmsg(v,'<p>Videos play on the live page. This preview blocks outside players.</p><a class="btn" href="https://vimeo.com/'+id+'" target="_blank" rel="noopener">Watch on Vimeo →</a>');return}
  if(v.querySelector('iframe'))return;const f=document.createElement('iframe');f.src='https://player.vimeo.com/video/'+id+'?autoplay=1&title=0&byline=0&portrait=0';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='Video';f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;z-index:4';v.appendChild(f)};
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


const sv=document.getElementById('sharkVid'),sp=document.getElementById('sharkPlay'),vbox=sv.parentElement;
sp.addEventListener('click',()=>{sv.muted=false;sv.controls=true;vbox.classList.add('on');const pr=sv.play();if(pr&&pr.catch)pr.catch(()=>{vbox.classList.remove('on')})});
sv.addEventListener('ended',()=>{sv.controls=false;vbox.classList.remove('on');sv.currentTime=0});
const tks=[...document.querySelectorAll('.scr .tk')];let tkT=null;
const runTasks=()=>{tks.forEach(t=>t.classList.remove('dn'));let k=0;clearInterval(tkT);tkT=setInterval(()=>{if(k<tks.length){tks[k++].classList.add('dn')}else{k=0;tks.forEach(t=>t.classList.remove('dn'))}},1300)};

const secs=[...document.querySelectorAll('section')],rail=document.getElementById('rail'),navs=[...document.querySelectorAll('nav.top a.l')];
const map={hi:'',videos:'videos',model:'model',share:'model',voices:'model',why:'model',product:'product',reasons:'model',system:'system',go:'go'};
secs.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;rail.appendChild(a)});
const dots=[...rail.querySelectorAll('a')];
const so=new IntersectionObserver(es=>es.forEach(en=>{
  en.target.classList.toggle('act',en.isIntersecting);
  if(en.target.id==='system'&&!en.isIntersecting&&!sv.paused)sv.pause()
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
const placeArc=()=>{const h=document.getElementById('hi'),u=h&&h.querySelector('.up');if(!u)return;const b=parseFloat(getComputedStyle(u).bottom)||10;h.style.setProperty('--arc',(b+u.offsetHeight+16)+'px')};
const liftAll=()=>{liftCues();placeArc()};liftAll();addEventListener('resize',liftAll);addEventListener('load',liftAll);if(document.fonts)document.fonts.ready.then(liftAll);

document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth'})});
document.addEventListener('keydown',e=>{if(e.target.closest('.track'))return;const i=secs.findIndex(s=>s.classList.contains('act'));let j=-1;
  if(['ArrowDown','PageDown',' '].includes(e.key))j=i+1;if(['ArrowUp','PageUp'].includes(e.key))j=i-1;
  if(j>=0&&j<secs.length){e.preventDefault();secs[j].scrollIntoView({behavior:'smooth'})}});
}
