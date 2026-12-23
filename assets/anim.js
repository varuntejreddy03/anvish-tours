/* GSAP hero entrance only. Everything degrades gracefully:
   no GSAP / no WebGL / reduced-motion => the static site works as-is. */
(function(){
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  /* ---------- GSAP ---------- */
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    // Hero entrance
    const tl = gsap.timeline({defaults:{ease:'power3.out',immediateRender:false},onComplete:()=>gsap.set('.hero-kicker,.hero-photo h1,.hero-photo .lede,.trust-chips li,.hero-btns .btn,.page-hero .kicker,.page-hero h1,.page-hero .lede',{clearProps:'opacity,transform,visibility'})});
    setTimeout(()=>{tl.progress(1);gsap.set('.hero-kicker,.hero-photo h1,.hero-photo .lede,.trust-chips li,.hero-btns .btn,.hero-picker',{clearProps:'opacity,visibility'});document.querySelectorAll('.hero-copy,.hero-picker').forEach(e=>e.classList.add('force-visible'))},2600);
    tl.from('.hero-kicker',{y:24,opacity:0,duration:.7})
      .from('.hero-photo h1',{y:44,opacity:0,duration:.9},'-=.45')
      .from('.hero-photo .lede',{y:28,opacity:0,duration:.7},'-=.55')
      .from('.trust-chips li',{y:18,opacity:0,stagger:.09,duration:.5},'-=.4')
      .from('.hero-btns .btn',{y:18,opacity:0,stagger:.1,duration:.5},'-=.3')
      .from('.hero-picker',{x:56,opacity:0,duration:.9},'-=.7')
      ;
    if(document.querySelector('.page-hero'))tl.from('.page-hero .kicker, .page-hero h1, .page-hero .lede',{y:34,opacity:0,stagger:.12,duration:.8},0);
  }

})();
