import { PhoneIcon, WhatsAppIcon } from './Icons';
import { site, wa } from '../data/site';

export const Actions = ({ text, label = 'WhatsApp us' }: { text?: string; label?: string }) => (
  <div className="actions" data-reveal>
    <a className="btn" href={wa(text)}><WhatsAppIcon size={18} aria-hidden />{label}</a>
    <a className="btn ghost" href={`tel:${site.phone.tel}`}><PhoneIcon size={18} aria-hidden />Call {site.phone.display}</a>
  </div>
);

export const Closing = ({ title = 'Send us your date and head count' }: { title?: string }) => (
  <section className="closing">
    <img src="/assets/images/hero/closing.webp" srcSet="/assets/images/hero/closing-s.webp 900w, /assets/images/hero/closing.webp 1600w" sizes="100vw" alt="Anvish Tours group on monastery steps" loading="lazy" data-parallax />
    <div className="wrap closing-in"><h2 data-split>{title}</h2><Actions /></div>
  </section>
);
