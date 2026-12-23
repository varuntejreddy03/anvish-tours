import { Backdrop } from '../components/Backdrop';
import { BriefcaseBusiness, Building2, Mail, MessageCircle, Phone, UserRound, UsersRound } from 'lucide-react';
import { Actions, Closing } from '../components/Actions';
import { Faq } from '../components/Info';
import { tours } from '../data/tours';
import { Enquiry, International as InternationalForm } from '../components/Forms';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { address, mapQuery, seatSizes, site, wa } from '../data/site';
import credits from '../../CREDITS.md?raw';
import { Steps } from './Home';

const directions = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export const Visit = () => (
  <section className="has-bg section">
<Backdrop img="visit" />
    <div className="wrap split even">
      <div>
        <h2 data-split>Visit the <em>office</em></h2>
        <address>{address}</address>
        <p>Opposite Gayathri Clinic. {site.hours}.</p>
        <Actions />
        <p><a className="btn ghost" href={directions} target="_blank" rel="noopener">Get directions</a></p>
      </div>
      <iframe className="map" loading="lazy" title="Map to the Anvish Tours office" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} />
    </div>
  </section>
);

const Title = ({ h1, children }: { h1: string; children: React.ReactNode }) => (
  <section className="title" data-reveal><div className="wrap"><h1>{h1}</h1><p>{children}</p></div></section>
);

const travellers = [
  ['people-family', 'Families', 'River and green hills', 'a family trip'],
  ['people-school', 'Schools', 'Colourful hillside town', 'a school trip'],
  ['people-company', 'Companies', 'City road at sunset', 'a corporate outing'],
  ['people-friends', 'Friends and communities', 'Sandy beach and sea', 'a group trip'],
];

export const About = () => (
  <>
    <Hero slides={[{ img: 'about-road', alt: 'Road through green hills under blue sky', place: 'Karnataka' }]} title="A tour office in" accent="Banashankari" />
    <section className="has-bg section">
<Backdrop img="intro" />
      <p className="wrap statement" data-words>{site.name} arranges tours for individuals, families, schools, companies and large groups, in vehicles from 5 to 60 seats.</p>
      <dl className="wrap numbers" data-stagger>
        <div><dt>Tour packages</dt><dd>{tours.length}</dd></div>
        <div><dt>Vehicle seats</dt><dd>{seatSizes[0]} to {seatSizes[seatSizes.length - 1]}</dd></div>
        <div><dt>Office hours</dt><dd>24 <small>hours</small></dd></div>
      </dl>
    </section>
    <section className="has-bg section tint">
<Backdrop img="people" />
      <div className="wrap">
        <h2 data-split>Who we <em>take</em></h2>
        <ul className="people" data-stagger>
          {travellers.map(([img, name, alt, trip]) => (
            <li key={name}>
              <img src={`/assets/images/real/${img}.webp`} alt={alt} loading="lazy" width="1100" height="800" />
              <h3>{name}</h3>
              <a className="btn small ghost" href={wa(`Hello Anvish Tours, I want to plan ${trip}.`)}>Plan {trip}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <Services />
    <Steps />
    <Visit />
    <Closing />
  </>
);

const abroad = [
  [UserRound, 'Individual and family', 'Planned around your dates and the people travelling.'],
  [UsersRound, 'Group', 'Friends and community groups travelling together.'],
  [BriefcaseBusiness, 'Corporate', 'Team trips and company groups.'],
] as const;

export const International = () => (
  <>
    <Hero slides={[{ img: 'international', alt: 'Ain Dubai wheel and towers at night', place: 'Dubai' }]} title="Trips beyond" accent="India">
      For individuals, families, friends and company teams, planned from Bengaluru.
    </Hero>
    <section className="has-bg section">
<Backdrop img="types" />
      <div className="wrap">
        <h2 data-split>Who is <em>travelling?</em></h2>
        <ul className="cards" data-stagger>
          {abroad.map(([Icon, name, detail]) => (
            <li key={name}><Icon size={28} aria-hidden /><h3>{name}</h3><p>{detail}</p></li>
          ))}
        </ul>
      </div>
    </section>
    <section className="has-bg section dark">
<Backdrop img="enquiry" />
      <div className="wrap split">
        <div><h2 data-split>Start your <em>enquiry</em></h2><p>Destination, dates, travellers and departure city are enough for a first quote.</p></div>
        <InternationalForm />
      </div>
    </section>
    <section className="has-bg section tint">
<Backdrop img="checklist" />
      <div className="wrap">
        <h2 data-split>Check before you <em>fly</em></h2>
        <ul className="cards four" data-stagger>
          <li><h3>Passport</h3><p>Many countries need it to be valid for six months after you travel.</p></li>
          <li><h3>Visa</h3><p>Rules differ by country and change often. Check them before you pick dates.</p></li>
          <li><h3>Group names</h3><p>Send every traveller's name exactly as printed on the passport.</p></li>
          <li><h3>Insurance</h3><p>Some countries ask for travel insurance with the visa application.</p></li>
        </ul>
      </div>
    </section>
    <Closing title="Ask about your destination" />
  </>
);

const contacts = [
  [Phone, 'Call', site.phone.display, `tel:${site.phone.tel}`, 'Call now'],
  [MessageCircle, 'WhatsApp', site.office.display, wa(), 'Open chat'],
  [Building2, 'Office line', site.office.display, `tel:${site.office.tel}`, 'Call office'],
  [Mail, 'Email', site.email, `mailto:${site.email}`, 'Write to us'],
] as const;

export const Contact = () => (
  <>
    <Hero slides={[{ img: 'contact', alt: 'Charmadi Ghat road in Chikkamagaluru district', place: 'Charmadi Ghat' }]} title="Call, WhatsApp or" accent="visit">
      {site.hours} in {site.area}.
    </Hero>
    <section className="has-bg section">
<Backdrop img="contacts" />
      <ul className="wrap cards four" data-stagger>
        {contacts.map(([Icon, label, value, href, action]) => (
          <li key={label}><Icon size={28} aria-hidden /><h2>{label}</h2><p>{value}</p><a className="btn small ghost" href={href}>{action}</a></li>
        ))}
      </ul>
    </section>
    <section className="has-bg section tint">
<Backdrop img="form" />
      <div className="wrap split even">
        <div>
          <h2 data-split>Send a <em>message</em></h2>
          <Enquiry />
        </div>
        <div className="find">
          <h2 data-split>Find the <em>office</em></h2>
          <address>{address}</address>
          <div className="actions" data-reveal>
            <a className="btn" href={directions} target="_blank" rel="noopener">Get directions</a>
            <a className="btn ghost" href={site.instagram} target="_blank" rel="noopener">Instagram</a>
          </div>
          <iframe className="map" loading="lazy" title="Map to the Anvish Tours office" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} />
        </div>
      </div>
    </section>
    <Faq />
  </>
);

// Table rows of CREDITS.md: place, [file](url), photographer, licence.
const rows = credits.split('\n').filter((l) => l.startsWith('| ') && l.includes('](http')).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));

export const Credits = () => (
  <>
    <Title h1="Photo credits">Real photographs from Pexels and Unsplash under their licences, resized and cropped.</Title>
    <section className="section">
      <ul className="wrap credits">
        {rows.map(([place, file, author, licence]) => (
          <li key={place}><b>{place}</b>: {author}, {licence} <a className="btn ghost small" href={file.slice(file.indexOf('](') + 2, -1)}>View photo</a></li>
        ))}
      </ul>
    </section>
  </>
);

export const NotFound = () => (
  <>
    <Title h1="This page is not here"><a className="btn" href="/">Go to the home page</a> <a className="btn ghost" href="/packages/">See the tours</a></Title>
    <Closing />
  </>
);
