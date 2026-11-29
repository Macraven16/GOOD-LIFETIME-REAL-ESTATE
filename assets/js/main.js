/* Good Lifetime Real Estate - shared site script */
(function(){
const WA='233208153639';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---- data used on the home page ---- */
const SITES=[
  ['Borteyman','Greater Accra','land-borteyman.jpg','borteyman'],
  ['Tema Community 22','Tema, Greater Accra','',''],
  ['Kubekro No. 1 and No. 2','Close to our office at Cemetery Junction','land-kubekro.jpg','kubekro'],
  ['Katamanso','Kpone Katamanso, Greater Accra','',''],
  ['Gbetsile','Greater Accra','',''],
  ['Otsebleku','Greater Accra','land-otsebleku.jpg','otsebleku']
];
const PHOTOS=[
  ['front-view.jpg','Front of the house at dusk'],
  ['hall.jpg','Hall'],
  ['fully-equipped-kitchen.jpg','Fully equipped kitchen'],
  ['en-suite-bedroom.jpg','En-suite bedroom'],
  ['en-suite-bath.jpg','En-suite bathroom'],
  ['dining-area.jpg','Dining area'],
  ['step-1.jpg','Staircase with glass rail'],
  ['en-suite-bath-2.jpg','Bathroom with free-standing tub'],
  ['back-coni.jpg','Upstairs balcony'],
  ['study-room.jpg','Study room'],
  ['back-view.jpg','Back entrance']
];

const PIN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const sites=$('#sites');
if(sites){
  // sites with photos get a full card
  sites.innerHTML=SITES.filter(x=>x[2]).map(([n,d,img,slug])=>`<div class="site reveal"><div class="ph sp" data-label="${esc(n)}"><img src="assets/images/${esc(img)}" alt="Drone view of ${esc(n)} land site" loading="lazy"></div><b>${esc(n)}</b><span>${esc(d)}</span>${slug?`<a href="land-sales.html#${esc(slug)}">Watch the drone video →</a>`:''}<a href="#contact" data-loc="${esc(n)}" style="${slug?'margin-top:0;padding-top:0':''}">Ask about plots here →</a></div>`).join('');
}
const pins=$('#pins');
if(pins){
  // sites without photos get a compact pin card that opens WhatsApp
  pins.innerHTML=SITES.filter(x=>!x[2]).map(([n])=>`<a class="pin reveal" href="https://wa.me/${WA}?text=${encodeURIComponent('Hello Good Lifetime Real Estate, I would like to ask about plots at '+n+'.')}"><i>${PIN}</i><div><b>${esc(n)}</b><span>Enquire about plots</span></div></a>`).join('');
}
const floc=$('#f-loc');
if(floc)floc.innerHTML+=SITES.map(([n])=>`<option>${esc(n)}</option>`).join('');
const track=$('#track');
if(track){
  track.innerHTML=PHOTOS.map(([f,c])=>`<figure><div class="ph" data-label="${esc(c)}"><img src="assets/images/${esc(f)}" alt="${esc(c)}" loading="lazy"></div><figcaption>${esc(c)}</figcaption></figure>`).join('');
  const step=d=>{const f=track.querySelector('figure');track.scrollBy({left:d*(f.offsetWidth+16),behavior:'smooth'})};
  $('#prev').addEventListener('click',()=>step(-1));$('#next').addEventListener('click',()=>step(1));
  track.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
}

/* ---- photo fallback when a file is missing ---- */
const miss=img=>{const p=img.closest('.ph');if(p)p.classList.add('miss')};
document.querySelectorAll('.ph img').forEach(img=>{img.addEventListener('error',()=>miss(img));if(img.complete&&!img.naturalWidth)miss(img)});

/* ---- mobile menu + services dropdown ---- */
const links=$('#links'),menu=$('#menu'),dd=$('.dd');
if(menu)menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
if(links)links.addEventListener('click',e=>{if(e.target.closest('a')){links.classList.remove('open');menu.setAttribute('aria-expanded','false');if(dd){dd.classList.remove('open');dd.querySelector('button').setAttribute('aria-expanded','false')}}});
if(dd){
  const b=dd.querySelector('button');
  const set=o=>{dd.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
  const wide=matchMedia('(min-width:961px)');
  let hovered=false; // a hover already opened it, so the click that follows shouldn't close it
  b.addEventListener('click',e=>{e.stopPropagation();if(hovered){hovered=false;set(true)}else set(!dd.classList.contains('open'))});
  let closeTimer;
  dd.addEventListener('mouseenter',()=>{clearTimeout(closeTimer);if(wide.matches){if(!dd.classList.contains('open'))hovered=true;set(true)}});
  dd.addEventListener('mouseleave',()=>{if(wide.matches)closeTimer=setTimeout(()=>{hovered=false;set(false)},300)});
  document.addEventListener('click',e=>{if(!dd.contains(e.target))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);b.focus()}});
}

/* ---- service tabs (home page) ---- */
const tabs=[...document.querySelectorAll('[role=tab]')];
const show=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on})};
tabs.forEach((t,i)=>{t.addEventListener('click',()=>show(t));t.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=tabs[(i+d+tabs.length)%tabs.length];show(n);n.focus()}})});

/* ---- enquiry form ---- */
const form=$('#form');
if(form){
  const pick=$('#f-pick');
  const setLoc=v=>{pick.value='Buying land';floc.value=v};
  document.addEventListener('click',e=>{const a=e.target.closest('[data-pick],[data-loc]');if(!a)return;
    if(a.dataset.pick)pick.value=a.dataset.pick;
    if(a.dataset.loc)setLoc(a.dataset.loc)});
  // service pages link here with ?interest=...&loc=...
  try{
    const q=new URLSearchParams(location.search);
    const i=q.get('interest');if(i&&[...pick.options].some(o=>o.value===i))pick.value=i;
    const l=q.get('loc');if(l&&[...floc.options].some(o=>o.value===l))setLoc(l);
  }catch(_){}
  form.addEventListener('submit',e=>{e.preventDefault();
    const name=$('#f-name').value.trim(),phone=$('#f-phone').value.trim(),out=$('#out');
    if(!name||!phone){out.className='out on';out.textContent='Please add your name and phone number so we can reach you.';return}
    const loc=floc.value,msg=$('#f-msg').value.trim();
    const text=`Hello Good Lifetime Real Estate, my name is ${name} (${phone}). I'm interested in: ${pick.value}${loc!=='Any location'?' at '+loc:''}.${msg?' '+msg:''}`;
    const url='https://wa.me/'+WA+'?text='+encodeURIComponent(text);
    out.className='out on';out.textContent='Your message is ready. ';
    const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent='Open WhatsApp to send it';a.style.fontWeight='700';a.style.color='var(--blue)';out.append(a);
    try{window.open(url,'_blank','noopener')}catch(_){}
  });
}

/* ---- only one land video plays at a time ---- */
const vids=[...document.querySelectorAll('video[controls]')];
vids.forEach(v=>v.addEventListener('play',()=>vids.forEach(o=>{if(o!==v)o.pause()})));

/* ---- reveal on scroll ---- */
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
})();
