/* In a frame (the app's preview): block.css lets the screens scroll on an iPhone there. */
try{if(window.top!==window.self)document.documentElement.classList.add('in-frame')}catch(e){document.documentElement.classList.add('in-frame')}
{
/* A button whose value didn't come through leaves the page, or takes its data-alt-href when that one's value did.
   On a computer, where a text link may open nothing, Messenger comes first when the rep has it. */
const desk=matchMedia('(hover:hover) and (pointer:fine)').matches;
for(const el of document.querySelectorAll('[data-needs]')){
  const ok=k=>{const v=(el.getAttribute(k)||'').trim();return v&&!/^(https?:\/\/)?$|\{\{/.test(v)};
  if(ok('data-needs')&&!(desk&&ok('data-alt-needs')))continue;
  if(el.hasAttribute('data-alt-href')&&ok('data-alt-needs')){const a=el.matches('a')?el:el.querySelector('a.btn');a.href=el.getAttribute('data-alt-href');a.classList.remove('contact');continue}
  el.remove();
}


for(const car of document.querySelectorAll('.car')){
  const tr=car.querySelector('.track'),cnt=car.querySelector('.count'),bs=car.querySelectorAll('.ctl button'),cards=[...tr.children];
  const idx=()=>{const w=(cards[0].offsetWidth||1)+14;return Math.min(cards.length-1,Math.round(tr.scrollLeft/w))};
  /* At the end of the row (a computer shows several cards at once) it says so, and Next stops. */
  const end=()=>tr.scrollLeft>=tr.scrollWidth-tr.clientWidth-4;
  const upd=()=>{const i=end()?cards.length-1:idx();car.querySelector('.ctl').hidden=tr.scrollWidth<=tr.clientWidth+4;cnt.textContent=`${i+1} OF ${cards.length}`;bs[0].disabled=i===0;bs[1].disabled=end()};
  bs.forEach(b=>b.addEventListener('click',()=>{const i=Math.max(0,Math.min(cards.length-1,idx()+(+b.dataset.dir)));tr.scrollTo({left:cards[i].offsetLeft-tr.offsetLeft,behavior:'smooth'})}));
  tr.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
  tr.tabIndex=0;tr.setAttribute('aria-label','Swipe for more cards');
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight')bs[1].click();if(e.key==='ArrowLeft')bs[0].click()});
  upd();addEventListener('resize',upd);
}
const secs=[...document.querySelectorAll('.sw section')],rail=document.getElementById('rail'),navs=[...document.querySelectorAll('nav.top a.l')];
const map={hi:'',videos:'videos',why:'reasons',product:'product',reasons:'reasons',system:'system',go:'go'};
secs.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;rail.appendChild(a)});
const dots=[...rail.querySelectorAll('a')];
/* Cards fade in once and never back out; the tabs and dots follow the card in the middle of the screen. */
const so=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)en.target.classList.add('act')}),{threshold:.15});
secs.forEach(s=>so.observe(s));
let cur=null;
const here=()=>{const vis=secs.filter(x=>x.offsetHeight),m=innerHeight/2;return vis.find(x=>{const r=x.getBoundingClientRect();return r.top<=m&&r.bottom>m})||vis[0]};
const mark=()=>{const t=here();if(!t||t===cur)return;cur=t;t.classList.add('act');
  const i=secs.indexOf(t);dots.forEach((d,j)=>d.classList.toggle('on',i===j));rail.style.color=t.dataset.c;
  const sid=map[t.id];navs.forEach(n=>n.classList.toggle('on',n.getAttribute('href')==='#'+sid));
  const on=navs.find(n=>n.classList.contains('on'));if(on){const nv=on.parentElement;nv.scrollTo({left:on.offsetLeft-nv.clientWidth/2+on.offsetWidth/2})}};
let tick=0;const onScroll=()=>{if(!tick){tick=1;requestAnimationFrame(()=>{tick=0;mark()})}};
document.querySelector('.sw main').addEventListener('scroll',onScroll,{passive:true});   /* v2: the cards scroll in .sw main, not the page */
addEventListener('resize',onScroll);mark();
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth'})});
document.addEventListener('keydown',e=>{if(e.target.closest('.track,a,button,input,textarea,select,label,form,[role=button],video')||document.querySelector('.ask-ov[data-up]'))return;const i=secs.indexOf(here());let j=-1;
  if(['ArrowDown','PageDown',' '].includes(e.key))j=i+1;if(['ArrowUp','PageUp'].includes(e.key))j=i-1;
  while(secs[j]&&!secs[j].offsetHeight)j+=j>i?1:-1;
  if(i>=0&&j>=0&&j<secs.length){e.preventDefault();secs[j].scrollIntoView({behavior:'smooth'})}});
/* This page is English in every language until it has its own translation (block.<lang>.html): say so. */
document.documentElement.lang='en';document.documentElement.removeAttribute('dir');
/* The still goes when its video plays (or the tap lands in the player, if Vimeo's script didn't come). */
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

/* A phone screen is exactly one screen tall: when its words don't fit under the bar, they shrink until they do. */
const fit=()=>{for(const s of document.querySelectorAll('.sw section')){
  const w=s.querySelector('.wrap');w.style.zoom='';
  if(innerWidth>700||!s.offsetHeight)continue;
  const up=[...s.querySelectorAll('.up')].some(u=>u.offsetHeight),room=()=>s.clientHeight-58-(up?46:12);
  let z=1;while(z>.74&&w.getBoundingClientRect().height>room()){z-=.02;w.style.zoom=z.toFixed(2)}
}};
fit();addEventListener('load',fit);addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
}
