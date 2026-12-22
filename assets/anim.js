/* GSAP + Three.js enhancement layer. Everything degrades gracefully:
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
    // Gentle float on the picker card
    gsap.to('.hero-picker',{y:-8,duration:3.2,ease:'sine.inOut',yoyo:true,repeat:-1,delay:1.4});
    // Scroll reveals: cards, vehicle cards, images, CTA
    ScrollTrigger.batch('.card,.vcard,.img-slot,.logo-card,.faq details',{
      start:'top 88%',
      onEnter:els=>gsap.fromTo(els,{y:44,opacity:0,scale:.97},
        {y:0,opacity:1,scale:1,duration:.85,stagger:.09,ease:'power3.out',overwrite:true})
    });
    gsap.utils.toArray('.sec-head,.cta').forEach(el=>{
      gsap.from(el,{y:40,opacity:0,duration:.9,ease:'power3.out',immediateRender:false,clearProps:'opacity,transform',
        scrollTrigger:{trigger:el,start:'top 86%'}});
    });
    // Image parallax inside slots
    gsap.utils.toArray('.img-slot img').forEach(img=>{
      gsap.fromTo(img,{yPercent:-6},{yPercent:6,ease:'none',
        scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:true}});
    });
    // Hero background slow zoom-out on scroll
    gsap.to('.hero-bg',{scale:1.12,ease:'none',
      scrollTrigger:{trigger:'.hero-photo',start:'top top',end:'bottom top',scrub:true}});
    // Section numbers count feel: pop in
    gsap.utils.toArray('.card .num').forEach(n=>{
      gsap.from(n,{scale:.5,opacity:0,duration:.7,ease:'back.out(2)',immediateRender:false,clearProps:'opacity,transform',
        scrollTrigger:{trigger:n,start:'top 90%'}});
    });
  }

  /* ---------- Three.js hero: wireframe globe + route arc + particles ---------- */
  const host = document.getElementById('hero3d');
  if (!host || !window.THREE) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  } catch(e){ host.remove(); return; }
  if (!renderer.getContext()) { host.remove(); return; }

  const mobile = innerWidth < 860;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.75));
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, .1, 100);
  camera.position.set(0, 0, 9);

  const globe = new THREE.Group();
  const R = mobile ? 1.05 : 1.45;
  const wire = new THREE.Mesh(
    new THREE.SphereGeometry(R, 28, 20),
    new THREE.MeshBasicMaterial({color:0x7fd4de, wireframe:true, transparent:true, opacity:.24}));
  globe.add(wire);
  // Dots on the sphere surface
  const dotCount = mobile ? 260 : 520, pos = new Float32Array(dotCount*3);
  for (let i=0;i<dotCount;i++){
    const t = Math.acos(2*Math.random()-1), p = Math.random()*Math.PI*2;
    pos.set([R*Math.sin(t)*Math.cos(p), R*Math.cos(t), R*Math.sin(t)*Math.sin(p)], i*3);
  }
  const dotGeo = new THREE.BufferGeometry();
  dotGeo.setAttribute('position', new THREE.BufferAttribute(pos,3));
  globe.add(new THREE.Points(dotGeo,
    new THREE.PointsMaterial({color:0xe8c97a,size:.06,transparent:true,opacity:.85})));
  // Route arc between two points on the globe + travelling pulse
  const a = new THREE.Vector3(-1.5,1.15,1.55).normalize().multiplyScalar(R);
  const b = new THREE.Vector3(1.75,-.55,1.25).normalize().multiplyScalar(R);
  const mid = a.clone().add(b).multiplyScalar(.5).normalize().multiplyScalar(R*1.55);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const arc = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(curve.getPoints(72)),
    new THREE.LineBasicMaterial({color:0xe8c97a,transparent:true,opacity:.95}));
  globe.add(arc);
  const pulse = new THREE.Mesh(new THREE.SphereGeometry(.085,16,16),
    new THREE.MeshBasicMaterial({color:0xffffff}));
  globe.add(pulse);
  [a,b].forEach(p=>{
    const pin = new THREE.Mesh(new THREE.SphereGeometry(.07,16,16),
      new THREE.MeshBasicMaterial({color:0xe8c97a}));
    pin.position.copy(p); globe.add(pin);
  });
  globe.position.set(mobile ? 1.25 : 3.15, mobile ? 2.55 : 1.55, 0);
  scene.add(globe);

  // Ambient particles
  const pCount = mobile ? 130 : 300, pPos = new Float32Array(pCount*3);
  for (let i=0;i<pCount;i++) pPos.set([(Math.random()-.5)*15,(Math.random()-.5)*8,(Math.random()-.5)*4], i*3);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos,3));
  const particles = new THREE.Points(pGeo,
    new THREE.PointsMaterial({color:0xffffff,size:.035,transparent:true,opacity:.55}));
  scene.add(particles);

  let mx=0, my=0;
  addEventListener('pointermove', e=>{
    mx = (e.clientX/innerWidth - .5); my = (e.clientY/innerHeight - .5);
  }, {passive:true});

  function resize(){
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w/h; camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);

  let running = true, raf = 0;
  const clock = new THREE.Clock();
  function tick(){
    if (!running) return;
    raf = requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    globe.rotation.y = t*.14;
    globe.rotation.x = Math.sin(t*.25)*.14 + my*.35;
    globe.position.y = (mobile?2.55:1.55) + Math.sin(t*.8)*.12;
    pulse.position.copy(curve.getPoint((t*.16)%1));
    particles.rotation.y = t*.02;
    camera.position.x += (mx*1.1 - camera.position.x)*.04;
    camera.position.y += (-my*.7 - camera.position.y)*.04;
    camera.lookAt(0,0,0);
    renderer.render(scene, camera);
  }
  tick();
  // Pause when hero is off-screen or tab hidden (battery / performance)
  new IntersectionObserver(es=>es.forEach(e=>{
    const was = running; running = e.isIntersecting && !document.hidden;
    if (running && !was) { clock.getDelta(); tick(); }
    if (!running) cancelAnimationFrame(raf);
  }),{threshold:.02}).observe(host);
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden){ running=false; cancelAnimationFrame(raf); }
  });
})();
