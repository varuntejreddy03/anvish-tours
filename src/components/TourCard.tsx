import { useRef } from 'react';
import { CalendarDays, X } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { wa } from '../data/site';
import { tourSlug, type Tour } from '../data/tours';

// Sightseeing stops only: itinerary lines can hold several, mixed with meals, halts and travel.
const skip = /departure|arrival|^reach|fresh|breakfast|lunch|dinner|return|journey|night|campfire|shopping|on the way|check|sight ?seeing|^after|^visit to beach/i;
export const highlights = (t: Tour) =>
  [...new Set(t.days.flat().flatMap((line) => line.split(/,(?![^(]*\))/)).map((s) => s.trim()
    .replace(/^(Sightseeing by Jeep:|Visit to the|Visit to|visit to|Visit)\s+/i, ''))
    .filter((s) => s && !skip.test(s)))].slice(0, 3).join(', ');

export function TourCard({ tour: t }: { tour: Tour }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const ask = wa(`Hello Anvish Tours, I want details for the ${t.name} tour.`);
  return (
    <article className="tour" id={tourSlug(t)}>
      <div className="tour-photo">
        <img src={`/assets/images/real/${t.img}`} alt={t.alt} width="1100" height="733" loading="lazy" />
      </div>
      <div className="tour-body">
        <p className="tour-meta">{t.region} · {t.duration}{t.weekdaysOnly && ' · weekdays only'}</p>
        <h2>{t.name}</h2>
        <p className="tour-stops">{highlights(t)}</p>
        <div className="tour-actions">
          <button className="btn small ghost" type="button" onClick={() => dialog.current?.showModal()}><CalendarDays size={16} aria-hidden />{t.placesOnly ? 'Tourist places' : 'Day by day'}</button>
          <a className="btn small" href={ask}><WhatsAppIcon size={16} aria-hidden />Ask price</a>
        </div>
      </div>
      <dialog ref={dialog} className="drawer" aria-label={`${t.name} itinerary`} data-lenis-prevent onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        <div className="drawer-in">
          <form method="dialog"><button className="round close" aria-label="Close itinerary"><X size={20} aria-hidden /></button></form>
          <p className="tour-meta">{t.region} · {t.duration}</p>
          <h3>{t.name}</h3>
          <ol className="route">
            {t.days.map((stops, d) => (
              <li key={d}><strong>{t.placesOnly ? 'Tourist places' : `Day ${d + 1}`}</strong><ul>{stops.map((stop, n) => <li key={n}>{stop}</li>)}</ul></li>
            ))}
          </ol>
          <a className="btn" href={ask}><WhatsAppIcon size={18} aria-hidden />Ask for price</a>
        </div>
      </dialog>
    </article>
  );
}
