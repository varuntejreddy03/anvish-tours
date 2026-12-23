import { Backdrop } from './Backdrop';
import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { services, wa } from '../data/site';

// No backend: each form opens WhatsApp with the filled lines. Empty fields are left out.
const send = (intro: string) => (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const lines = [...new FormData(e.currentTarget)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
  window.open(wa([intro, ...lines].join('\n')), '_blank', 'noopener');
};

const Submit = () => (
  <>
    <button className="btn" type="submit"><MessageCircle size={18} aria-hidden />Send on WhatsApp</button>
    <p className="hint">WhatsApp opens with your details filled in. Press send there.</p>
  </>
);

export function Enquiry() {
  return (
    <form className="form panel" onSubmit={send('Hello Anvish Tours, I want a trip quote.')}>
      <label>Name<input name="Name" required autoComplete="name" /></label>
      <label>Phone<input name="Phone" required type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9+ ]{10,}" title="At least 10 digits" /></label>
      <label>Trip type<select name="Trip">{services.map(([s]) => <option key={s}>{s}</option>)}</select></label>
      <label>People<input name="People" type="number" min="1" inputMode="numeric" /></label>
      <label className="wide">Destination, date and anything else<textarea name="Details" rows={3} required /></label>
      <Submit />
    </form>
  );
}

export function International() {
  return (
    <form className="form panel" onSubmit={send('Hello Anvish Tours, I want an international package.')}>
      <label>Destination<input name="Destination" required /></label>
      <label>Departure city<input name="Departure city" defaultValue="Bengaluru" required /></label>
      <label>Travel date<input name="Date" type="date" /></label>
      <label>Travellers<input name="Travellers" type="number" min="1" inputMode="numeric" required /></label>
      <label className="wide">Anything else (optional)<textarea name="Details" rows={3} /></label>
      <Submit />
    </form>
  );
}

export function CustomTour() {
  const [days, setDays] = useState(2);
  return (
    <section className="has-bg section" id="custom">
<Backdrop img="custom" />
      <div className="wrap split">
        <h2 data-split>Plan your <em>own tour</em></h2>
        <form className="form" onSubmit={send('Hello Anvish Tours, I want to customize my own tour.')}>
          <label>Destination<input name="Destination" required /></label>
          <label>People<input name="Total pax" type="number" min="1" inputMode="numeric" required /></label>
          <label>Vehicle class (optional)<input name="Vehicle class" /></label>
          <label>Room sharing (optional)<input name="Room sharing" /></label>
          <fieldset>
            <legend>Itinerary (optional)</legend>
            {Array.from({ length: days }, (_, i) => <label key={i} className="wide">Day {i + 1}<textarea name={`Day ${i + 1}`} rows={2} /></label>)}
            {days < 7 && <button type="button" className="add" onClick={() => setDays(days + 1)}>Add a day</button>}
          </fieldset>
          <fieldset>
            <legend>Food menu (optional)</legend>
            {['Breakfast', 'Lunch', 'Dinner'].map((m) => <label key={m}>{m}<input name={m} /></label>)}
          </fieldset>
          <Submit />
        </form>
      </div>
    </section>
  );
}
