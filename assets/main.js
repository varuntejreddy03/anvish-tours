const menu=document.querySelector('.menu'),links=document.querySelector('.links');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const rec=document.getElementById('rec'),wa=document.getElementById('seat-wa');
document.querySelectorAll('.seat').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.seat').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const s=b.dataset.seats;rec.textContent=`${s}-seater enquiry — tell us date, pickup and destination. We will confirm the vehicle and quote on WhatsApp.`;
 if(wa)wa.href=`https://wa.me/918147967210?text=${encodeURIComponent('Hello Anvish Tours, I need a '+s+'-seater vehicle. Date: , Pickup: , Destination: ')}`;
}));
const form=document.getElementById('enquiry');
form?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);
 const msg=`Hello Anvish Tours,%0AName: ${d.get('name')}%0APhone: ${d.get('phone')}%0ATrip: ${d.get('type')}%0ADate: ${d.get('date')}%0APeople: ${d.get('people')}%0ADetails: ${d.get('details')}`;
 location.href=`https://wa.me/918147967210?text=${msg}`;});

// v2: text jump/stagger, scroll progress, parallax, staggered cards
document.body.insertAdjacentHTML('afterbegin','<div class="progress"></div>');
const prog=document.querySelector('.progress'),hdr=document.querySelector('header');
addEventListener('scroll',()=>{const h=document.documentElement;prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';hdr?.classList.toggle('scrolled',h.scrollTop>40);
document.querySelectorAll('[data-parallax]').forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*-.06}px) scale(1.12)`})},{passive:true});
document.querySelectorAll('h1,h2').forEach(h=>{if(h.dataset.split)return;h.dataset.split=1;
 const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3&&c.textContent.trim()){const f=document.createDocumentFragment();
 c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const o=document.createElement('span');o.className='word';o.innerHTML='<span>'+w+'</span>';f.append(o)});c.replaceWith(f)}
 else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(h);
 h.querySelectorAll('.word>span').forEach((s,i)=>s.style.transitionDelay=(i*70)+'ms');
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){h.classList.add('in');o.disconnect()}}),{threshold:.25}).observe(h)});
document.querySelectorAll('.grid,.gallery,.grid2').forEach(g=>[...g.children].forEach((c,i)=>c.style.transitionDelay=(i*90)+'ms'));
const io2=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('.reveal-l,.reveal-r,.reveal-z').forEach(el=>io2.observe(el));

setTimeout(()=>document.querySelectorAll("h1,h2,.reveal,.reveal-l,.reveal-r,.reveal-z").forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight)e.classList.add("in")}),1200);

// v5: hide sticky bar when footer is in view so it never covers footer buttons
const stickyBar=document.querySelector('.sticky'),footEl=document.querySelector('footer');
if(stickyBar&&footEl)new IntersectionObserver(es=>es.forEach(e=>stickyBar.classList.toggle('hide',e.isIntersecting)),{threshold:.06}).observe(footEl);

// v8: accessible mobile menu — label/aria, close on link, Esc and outside tap
const setMenu=open=>{links?.classList.toggle('open',open);menu?.setAttribute('aria-expanded',open);menu?.setAttribute('aria-label',open?'Close menu':'Open menu');const l=menu?.querySelector('.menu-label');if(l)l.textContent=open?'Close':'Menu'};
menu?.addEventListener('click',e=>{e.stopPropagation();setMenu(!links.classList.contains('open'))});
links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('click',e=>{if(links?.classList.contains('open')&&!e.target.closest('header'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
