import { useState, type CSSProperties, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

export type Slide = { img: string; alt: string; place: string };
type Props = { slides: Slide[]; title: string; accent: string; children?: ReactNode; tall?: boolean };

const src = (img: string) => ({
  src: `/assets/images/hero/${img}.webp`,
  srcSet: `/assets/images/hero/${img}-s.webp 900w, /assets/images/hero/${img}.webp 1600w`,
  sizes: '100vw',
});

// Words rise one after another with CSS only, so nothing waits for JavaScript.
const words = (text: string, from: number) =>
  text.split(' ').map((w, i) => (
    <span key={i}><span className="word"><span style={{ '--i': from + i } as CSSProperties}>{w}</span></span>{' '}</span>
  ));

export function Hero({ slides, title, accent, children, tall }: Props) {
  const [paused, setPaused] = useState(false);
  const many = slides.length > 1;
  return (
    <section className={['hero', tall && 'tall', many && 'slides', paused && 'paused'].filter(Boolean).join(' ')}>
      {slides.map((s, i) => (
        <figure key={s.img} style={{ '--n': i } as CSSProperties}>
          <img {...src(s.img)} alt={s.alt} fetchPriority={i ? 'low' : 'high'} />
          {many && <figcaption>{s.place}</figcaption>}
        </figure>
      ))}
      <div className="wrap hero-text">
        <h1>{words(title, 0)}<em>{words(accent, title.split(' ').length)}</em></h1>
        {children && <p>{children}</p>}
      </div>
      {many && (
        <button className="pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
          {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
        </button>
      )}
    </section>
  );
}
