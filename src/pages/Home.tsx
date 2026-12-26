import { Backdrop } from '../components/Backdrop';
import { ArrowUpRight, Plane } from 'lucide-react';
import { Closing } from '../components/Actions';
import { Hero } from '../components/Hero';
import { TripBuilder } from '../components/TripBuilder';
import { highlights } from '../components/TourCard';
import { Destinations, Faq } from '../components/Info';
import { Services } from '../components/Services';
import { Gallery } from '../components/Gallery';
import { Reviews } from '../components/Reviews';
import { site } from '../data/site';
import { tourSlug, tours } from '../data/tours';
import { Visit } from './Others';

const featured = ['Alleppey - Cochin - House Boat', 'Coorg', 'Ooty - Coonoor', 'Hampi - Badami', 'Goa - Dandeli', 'Kodaikanal', 'Rameshwaram - Madhurai', 'Shirdi - Ajantha - Ellora'].map((name) => tours.find((t) => t.name === name)!);

const slides = [
  { img: 'slide-kerala', alt: 'Houseboat on the palm-lined backwaters of Alappuzha, Kerala', place: 'Alappuzha' },
  { img: 'slide-palolem', alt: 'Sunset over Palolem Beach in Goa', place: 'Goa' },
  { img: 'slide-mysore', alt: 'Mysore Palace illuminated at night', place: 'Mysuru' },
  { img: 'slide-munnar', alt: 'Tea gardens and green mountains in Munnar', place: 'Munnar' },
];

export default function Home() {
  return (
    <>
      <Hero tall slides={slides} title="Group tours from" accent="Bengaluru">
        Package, school and corporate trips in vehicles from 5 to 60 seats. {site.hours}.
      </Hero>
      <div className="wrap dock"><TripBuilder /></div>

      <section className="has-bg section intro">
<Backdrop img="intro" />
        <p className="wrap statement" data-words>Coorg in the rain, Hampi at sunrise, a night on a Kerala houseboat. Tell us where your group wants to go and we arrange the vehicle, the route and the stay.</p>
      </section>

      <div className="names" aria-hidden="true">
        <p data-slide="-1">Coorg · Hampi · Ooty · Kodaikanal · Alleppey · Goa · Dandeli</p>
        <p data-slide="1">Sringeri · Badami · Pondicherry · Rameshwaram · Hyderabad · Shirdi</p>
      </div>

      <section className="has-bg rail" data-rail>
<Backdrop img="rail" />
        <div className="wrap head"><h2 data-split>Where we <em>go</em></h2><a className="btn" href="/packages/"><ArrowUpRight size={18} aria-hidden />All {tours.length} tours</a></div>
        <div className="track">
          {featured.map((t) => (
            <a className="card" key={t.name} href={`/packages/#${tourSlug(t)}`}>
              <img src={`/assets/images/real/${t.img}`} alt={t.alt} width="1100" height="733" loading="lazy" />
              <span className="card-text"><b>{t.name}</b><span>{t.duration}</span><span className="card-stops">{highlights(t)}</span></span>
            </a>
          ))}
        </div>
      </section>

      <Services />
      <Gallery />
      <Reviews />

      <Destinations />
      <Steps />
      <Faq />
      <Visit />
      <Closing />
    </>
  );
}

export const Steps = () => (
  <section className="has-bg section tint">
<Backdrop img="steps" />
    <div className="wrap">
      <h2 data-split>How booking <em>works</em></h2>
      <div className="flight" data-route aria-hidden="true"><i /><Plane size={28} /></div>
      <ol className="steps" data-stagger>
        <li><strong>Send your plan</strong>Date, pickup, destination and number of people.</li>
        <li><strong>Get the quote</strong>We confirm the vehicle size, stay and price.</li>
        <li><strong>Travel together</strong>The whole group boards at your pickup point.</li>
      </ol>
    </div>
  </section>
);
