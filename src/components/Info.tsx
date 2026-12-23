import { Backdrop } from './Backdrop';
import { ArrowRight } from 'lucide-react';
import { seatSizes } from '../data/site';
import { tours } from '../data/tours';
import { highlights } from './TourCard';

// Everything here is counted from the client's brochure data, so it stays true when tours change.
const regions = [...new Set(tours.map((t) => t.region))].map((name) => {
  const list = tours.filter((t) => t.region === name);
  const nights = list.map((t) => t.nights);
  const [min, max] = [Math.min(...nights), Math.max(...nights)];
  return {
    name,
    count: list.length,
    length: min === max ? `${min} night${min > 1 ? 's' : ''}` : `${min} to ${max} nights`,
    places: list.map((t) => t.name).join(', '),
    sample: highlights(list[0]),
  };
});

export const Regions = () => (
  <section className="has-bg section">
<Backdrop img="regions" />
    <div className="wrap">
      <h2 data-split>Tours by <em>region</em></h2>
      <ul className="regions" data-stagger>
        {regions.map((r) => (
          <li key={r.name}>
            <h3>{r.name}</h3>
            <p className="facts">{r.count} {r.count > 1 ? 'tours' : 'tour'}, {r.length}</p>
            <p>{r.places}</p>
            <a className="btn ghost small" href={`/packages/?region=${encodeURIComponent(r.name)}`}>See {r.name} tours<ArrowRight size={16} aria-hidden /></a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const questions = [
  ['What do you need to quote a trip?', 'Date, pickup point, destination, number of people and when you want to be back.'],
  ['What vehicle sizes can we ask for?', `${seatSizes.join(', ')} seats. The exact vehicle is confirmed on enquiry.`],
  ['Can the route be changed?', 'Yes, write what you want for each day in the custom tour form, with your food menu and room sharing.'],
  ['Do tours run every day?', `Tour ${tours.filter((t) => t.weekdaysOnly).map((t) => t.no).join(' and ')} run on weekdays only. Ask us about dates for the others.`],
  ['Do you take school and corporate groups?', 'Yes. Send the group size and route.'],
  ['When can we call?', 'The office is open 24 hours.'],
];

export const Faq = () => (
  <section className="has-bg section tint">
<Backdrop img="faq" />
    <div className="wrap split">
      <h2 data-split>Before you <em>ask</em></h2>
      <div className="faq">
        {questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </div>
  </section>
);
