import { Backdrop } from '../components/Backdrop';
import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Closing } from '../components/Actions';
import { TourCard } from '../components/TourCard';
import { Hero } from '../components/Hero';
import { seatSizes, wa } from '../data/site';
import { tours } from '../data/tours';
import { Faq } from '../components/Info';
import { CustomTour } from '../components/Forms';

const regions = ['All', ...new Set(tours.map((t) => t.region))];
const lengths = [0, ...new Set(tours.map((t) => t.nights))].sort();

export default function Packages() {
  const [region, setRegion] = useState('All');
  const [nights, setNights] = useState(0);
  // read after mount so the prerendered HTML and the first client render match
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get('region');
    if (wanted && regions.includes(wanted)) {
      setRegion(wanted);
      document.querySelector('.filters')?.scrollIntoView();
    }
  }, []);
  const shown = tours.filter((t) => (region === 'All' || t.region === region) && (!nights || t.nights === nights));

  return (
    <>
      <Hero slides={[{ img: 'packages', alt: 'Ancient stone ruins at Hampi', place: 'Hampi' }]} title={`${tours.length} tours from`} accent="Bengaluru">
        Prices on request.<br /><a className="btn" href="#custom"><ArrowUpRight size={18} aria-hidden />Plan your own route</a>
      </Hero>

      <section className="has-bg section listing">
<Backdrop img="listing" />
        <div className="wrap">
          <div className="filters">
            <div role="group" aria-label="Region">
              {regions.map((r) => (
                <button key={r} aria-pressed={r === region} onClick={() => setRegion(r)}>
                  {r}<small>{r === 'All' ? tours.length : tours.filter((t) => t.region === r).length}</small>
                </button>
              ))}
            </div>
            <label>Length
              <select value={nights} onChange={(e) => setNights(+e.target.value)}>
                {lengths.map((n) => <option key={n} value={n}>{n ? `${n} night${n > 1 ? 's' : ''}` : 'Any'}</option>)}
              </select>
            </label>
          </div>
          <p className="count" aria-live="polite">{shown.length} {shown.length === 1 ? 'tour' : 'tours'}</p>
          <div className="tour-grid">{shown.map((t) => <TourCard key={t.name} tour={t} />)}</div>
          {!shown.length && <p>No fixed tour matches. <a className="btn small" href="#custom"><ArrowUpRight size={16} aria-hidden />Send us your own route</a></p>}
        </div>
      </section>

      <section className="has-bg section tint">
<Backdrop img="sizes" />
        <div className="wrap">
          <h2 data-split>Vehicle <em>sizes</em></h2>
          <ul className="sizes" data-stagger>
            {seatSizes.map((s) => <li key={s}><a href={wa(`Hello Anvish Tours, I need a ${s} seater vehicle.`)} aria-label={`Ask about the ${s} seater on WhatsApp`}><b>{s}</b> seats</a></li>)}
          </ul>
        </div>
      </section>

      <CustomTour />

      <Faq />
      <Closing />
    </>
  );
}
