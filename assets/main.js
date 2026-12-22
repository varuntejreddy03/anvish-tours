const menu=document.querySelector('.menu'),links=document.querySelector('.links');
menu?.addEventListener('click',()=>links.classList.toggle('open'));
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
