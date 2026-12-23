const menu=document.querySelector('.menu'),links=document.querySelector('.links');
const setMenu=open=>{links?.classList.toggle('open',open);menu?.setAttribute('aria-expanded',open);menu?.setAttribute('aria-label',open?'Close menu':'Open menu');const l=menu?.querySelector('.menu-label');if(l)l.textContent=open?'Close':'Menu'};
menu?.addEventListener('click',e=>{e.stopPropagation();setMenu(!links.classList.contains('open'))});
links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('click',e=>{if(links?.classList.contains('open')&&!e.target.closest('header'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const rec=document.getElementById('rec'),wa=document.getElementById('seat-wa');
document.querySelectorAll('.seat').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.seat').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const s=b.dataset.seats;if(rec)rec.textContent=`${s}-seater enquiry — tell us date, pickup and destination. We will confirm the vehicle and quote on WhatsApp.`;
 if(wa)wa.href=`https://wa.me/919071656656?text=${encodeURIComponent('Hello Anvish Tours, I need a '+s+'-seater vehicle. Date: , Pickup: , Destination: ')}`;
}));
const form=document.getElementById('enquiry');
form?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);
 const msg=`Hello Anvish Tours,\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nTrip: ${d.get('type')}\nDate: ${d.get('date')}\nPeople: ${d.get('people')}\nDetails: ${d.get('details')}`;
 location.href=`https://wa.me/919071656656?text=${encodeURIComponent(msg)}`;});
const stickyBar=document.querySelector('.sticky'),footEl=document.querySelector('footer');
if(stickyBar&&footEl)new IntersectionObserver(es=>es.forEach(e=>stickyBar.classList.toggle('hide',e.isIntersecting)),{threshold:.06}).observe(footEl);
