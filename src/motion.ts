import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

// All scroll motion, driven by data attributes. Nothing here runs for reduced-motion users.
export function startMotion() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis({ anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);

    // headings rise line by line
    gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'line',
        onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 85%', once: true } }),
      });
    });

    // paragraph lights up word by word as it is read
    gsap.utils.toArray<HTMLElement>('[data-words]').forEach((el) => {
      SplitText.create(el, {
        type: 'words',
        onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true } }),
      });
    });

    // body copy and buttons rise once, never hidden before JS runs
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, { y: 28, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });

    // hero photo drifts slower than the page; headline lifts gently away
    gsap.utils.toArray<HTMLElement>('.hero').forEach((hero) => {
      gsap.to(hero.querySelectorAll('figure img'), { yPercent: 10, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(hero.querySelector('.hero-text'), { y: -36, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 35%', scrub: true } });
    });

    gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((el) => {
      gsap.from(el.children, { y: 40, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });

    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // destination names slide against each other
    gsap.utils.toArray<HTMLElement>('[data-slide]').forEach((el) => {
      const dir = Number(el.dataset.slide);
      gsap.fromTo(el, { xPercent: dir > 0 ? -30 : 0 }, { xPercent: dir > 0 ? 0 : -30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });

    // plane flies the route as the booking steps scroll through
    gsap.utils.toArray<HTMLElement>('[data-route]').forEach((el) => {
      gsap.fromTo(el, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'top 30%', scrub: 0.5 } });
    });

    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  });

  // Desktop only: the tour rail pins and travels sideways. Phones swipe it natively.
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 900px)', () => {
    const rail = document.querySelector<HTMLElement>('[data-rail]');
    if (!rail) return;
    const track = rail.querySelector<HTMLElement>('.track')!;
    const distance = () => track.scrollWidth - document.documentElement.clientWidth;
    rail.classList.add('pinned');
    const tween = gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: rail, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true, refreshPriority: 1 } });
    // keyboard users: bring the focused card into view
    const focus = (e: FocusEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.card');
      const st = tween.scrollTrigger!;
      if (card) scrollTo({ top: st.start + Math.min(card.offsetLeft, distance()) });
    };
    track.addEventListener('focusin', focus);
    return () => { track.removeEventListener('focusin', focus); rail.classList.remove('pinned'); };
  });

  // Mouse only: a photo follows the pointer over the service list.
  mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (min-width: 900px)', () => {
    const list = document.querySelector<HTMLElement>('[data-preview-list]');
    const pic = list?.querySelector<HTMLImageElement>('.preview');
    if (!list || !pic) return;
    const x = gsap.quickTo(pic, 'x', { duration: 0.5, ease: 'power3' });
    const y = gsap.quickTo(pic, 'y', { duration: 0.5, ease: 'power3' });
    const move = (e: PointerEvent) => {
      const row = (e.target as HTMLElement).closest<HTMLElement>('[data-preview]');
      if (row) pic.src = row.dataset.preview!;
      const r = list.getBoundingClientRect();
      x(e.clientX - r.left); y(e.clientY - r.top);
      pic.style.opacity = row ? '1' : '0';
    };
    const leave = () => { pic.style.opacity = '0'; };
    list.addEventListener('pointermove', move);
    list.addEventListener('pointerleave', leave);
    return () => { list.removeEventListener('pointermove', move); list.removeEventListener('pointerleave', leave); };
  });

  // filters and accordions change page height, so trigger positions need recalculating
  const main = document.querySelector('main')!;
  let height = main.scrollHeight;
  const watch = new ResizeObserver(() => {
    if (Math.abs(main.scrollHeight - height) > 40) { height = main.scrollHeight; ScrollTrigger.refresh(); }
  });
  watch.observe(main);

  return () => { watch.disconnect(); mm.revert(); };
}
