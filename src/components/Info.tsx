import { Backdrop } from './Backdrop';
import { ChevronDown } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { destinations, seatSizes, wa } from '../data/site';
import { tours } from '../data/tours';

export const Destinations = () => (
  <section className="section" id="destinations">
    <div className="wrap">
      <h2 data-split>Island &amp; international <em>tours</em></h2>
      <p className="destinations-intro">Dubai, Sri Lanka, Andaman &amp; Nicobar, Lakshadweep and Thailand, planned from Bengaluru for families, friends and company teams.</p>
      <ul className="destinations" data-stagger>
        {destinations.map((d) => (
          <li key={d.slug} id={d.slug}>
            <img src={`/assets/images/real/${d.img}`} alt={d.alt} width="1200" height="800" loading="lazy" />
            <h3>{d.name}</h3>
            <p>{d.places}</p>
            <a className="btn small" href={wa(`Hello Anvish Tours, I want details for the ${d.name} tour.`)}><WhatsAppIcon size={16} aria-hidden />Ask on WhatsApp</a>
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
  ['Do tours run every day?', `${tours.filter((t) => t.weekdaysOnly).map((t) => t.name).join(' and ')} run on weekdays only. Ask us about dates for the others.`],
  ['Do you take school and corporate groups?', 'Yes. Send the group size and route.'],
  ['When can we call?', 'The office is open 24 hours.'],
];

export const Faq = () => (
  <section className="has-bg section tint">
<Backdrop img="faq" />
    <div className="wrap split">
      <h2 data-split>Before you <em>ask</em></h2>
      <div className="faq">
        {questions.map(([q, a]) => <details key={q}><summary>{q}<ChevronDown size={20} aria-hidden /></summary><p>{a}</p></details>)}
      </div>
    </div>
  </section>
);
