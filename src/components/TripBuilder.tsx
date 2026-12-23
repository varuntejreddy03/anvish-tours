import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { seatSizes, wa } from '../data/site';
import { tours } from '../data/tours';

// Signature: real tour numbers + real vehicle sizes, ending in a filled-in WhatsApp message.
export function TripBuilder() {
  const [tour, setTour] = useState('');
  const [seats, setSeats] = useState(20);
  const [date, setDate] = useState('');
  const [pickup, setPickup] = useState('');
  const chosen = tours.find((t) => String(t.no) === tour);
  const message = [
    'Hello Anvish Tours, I want a trip quote.',
    `Tour: ${chosen ? `No. ${chosen.no} ${chosen.name}` : 'My own route'}`,
    `Vehicle: ${seats} seater`,
    `Date: ${date.split('-').reverse().join('-')}`,
    `Pickup: ${pickup}`,
  ].join('\n');

  return (
    <form className="booking" aria-label="Plan your trip" onSubmit={(e) => { e.preventDefault(); window.open(wa(message), '_blank', 'noopener'); }}>
      <div className="booking-fields">
        <label className="grow">Tour
          <select value={tour} onChange={(e) => setTour(e.target.value)}>
            <option value="">My own route</option>
            {tours.map((t) => <option key={t.no} value={t.no}>{t.no}. {t.name} ({t.duration})</option>)}
          </select>
        </label>
        <label>Vehicle
          <select value={seats} onChange={(e) => setSeats(+e.target.value)}>
            {seatSizes.map((n) => <option key={n} value={n}>{n} seater</option>)}
          </select>
        </label>
        <label>Travel date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label>Pickup area<input value={pickup} onChange={(e) => setPickup(e.target.value)} autoComplete="address-level2" /></label>
        <button className="btn" type="submit"><MessageCircle size={18} aria-hidden />Send on WhatsApp</button>
      </div>
      <div className="seatline" aria-hidden="true">{Array.from({ length: 60 }, (_, n) => <i key={n} className={n < seats ? 'on' : ''} />)}</div>
    </form>
  );
}
