import { useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { address, destinations, nav, site, wa } from '../data/site';
import { Backdrop } from './Backdrop';

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={open ? 'header open' : 'header'} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="navbar">
        <a className="brand" href="/" aria-label={`${site.name}, home`}>
          <img src="/assets/logo-mark.webp" alt="" width="40" height="40" />
          <span>Anvish<small>Tours &amp; Travels</small></span>
        </a>
        <nav id="nav" className="nav" aria-label="Main">
          {nav.map(([href, label]) => <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>)}
          <div className="menu-actions">
            <a className="btn" href={wa()}><MessageCircle size={18} aria-hidden />WhatsApp us</a>
            <a className="btn light" href={`tel:${site.phone.tel}`}><Phone size={18} aria-hidden />{site.phone.display}</a>
          </div>
        </nav>
        <div className="nav-end">
          <a className="round" href={`tel:${site.phone.tel}`} aria-label={`Call ${site.phone.display}`}><Phone size={18} aria-hidden /><span>{site.phone.display}</span></a>
          <a className="btn small plan" href={wa()}><MessageCircle size={16} aria-hidden />Plan a trip</a>
          <button className="menu" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer has-bg dark">
      <Backdrop img="footer" />
      <div className="wrap footer-top">
        <p className="footer-line">Where is your group <em>going next?</em></p>
        <a className="btn" href={wa()}><MessageCircle size={18} aria-hidden />WhatsApp us</a>
      </div>
      <div className="wrap footer-cols">
        <div className="footer-about">
          <p className="footer-name">{site.name}</p>
          <address>{address}</address>
          <p>{site.hours}</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>{nav.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <nav aria-label="Island and international tours">
          <h2>More tours</h2>
          <ul>{destinations.map((d) => <li key={d.slug}><a href={`/international/#${d.slug}`}>{d.name}</a></li>)}</ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`tel:${site.phone.tel}`}>Call {site.phone.display}</a></li>
            {site.extraPhones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>Phone {p.display}</a></li>)}
            <li><a href={wa()}>WhatsApp {site.office.display}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.instagram} target="_blank" rel="noopener">Instagram</a></li>
            <li><a href={site.locationUrl} target="_blank" rel="noopener">Office location</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-legal">
        <span>© {site.name}. Website by StaffArc.</span>
        <a href="/credits/">Photo credits</a>
      </div>
    </footer>
  );
}

export const MobileBar = () => (
  <div className="bar">
    <a href={`tel:${site.phone.tel}`}><Phone size={20} aria-hidden />Call</a>
    <a href={wa()}><MessageCircle size={20} aria-hidden />WhatsApp</a>
  </div>
);
