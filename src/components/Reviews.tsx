import { Star } from 'lucide-react';
import { site } from '../data/site';

// Real Google reviews shared by the client (26 Dec 2026), text kept as written.
const reviews = [
  {
    name: 'Janani Jaishankar', when: 'a week ago', colour: '#e8710a', tag: 'Rajasthan · 7-day trip · group of 4',
    text: 'We are a group of 4 people who travelled to Rajasthan with Anvish Tours, and it was truly a wonderful experience! We thoroughly enjoyed every moment of our 7-day trip. The service was excellent, the hotels were very well arranged, and everything was organised perfectly. The overall arrangements and hospitality made our trip smooth, comfortable, and memorable. A big thank you to the entire Anvish Tours team for making our Rajasthan trip so special. We really appreciate your efforts and excellent service. Highly recommended! Looking forward to travelling with you again! 😊',
  },
  {
    name: 'Hamsa T', when: 'a month ago', colour: '#7b1fa2', tag: 'Group tour',
    text: 'Had a wonderful experience! The tour was amazing, well-organized, and truly enjoyable. Everything was arranged perfectly, and the service was excellent. The team was very friendly, helpful, and supportive throughout the trip. We really enjoyed every moment. Highly recommended to everyone.',
  },
  {
    name: 'Jayanth Bp', when: '3 weeks ago', colour: '#e64a19', tag: 'Tour duration 4+ hr',
    text: 'Had a wonderful experience with [Anvish of Tours & Travels]! Everything was well-organized, punctual, and smooth from start to finish. Thank you for making our trip so enjoyable and hassle-free. Wishing the entire team continued success—keep up the great work!"',
  },
  {
    name: 'soujanya jinjarawad', when: '2 weeks ago', colour: '#2e7d32', tag: 'Tour duration 4+ hr · Pilikula',
    text: 'It was so great experience with Anvish tours and travels,',
    photo: '/assets/images/groups/review-pilikula.webp',
    alt: 'Large student group at the Pilikula Development Authority arch on an Anvish Tours trip',
  },
  {
    name: 'Akilesh Akilesh', when: '2 months ago', colour: '#00695c', tag: 'Package tour',
    text: 'Best Package Tour , well maintained buses and good service',
  },
  {
    name: 'Anitha Satish', when: 'a month ago', colour: '#ec407a', tag: 'Package tour',
    text: 'Package Was Good and Very Flexible Tour and Nice Service',
  },
] as const;

const Stars = () => (
  <span className="review-stars" role="img" aria-label="Rated 5 out of 5 stars">
    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden />)}
  </span>
);

export const Reviews = () => (
  <section className="section dark reviews" id="reviews">
    <div className="wrap">
      <div className="reviews-head">
        <div>
          <h2 data-split>Travellers rate us <em>five stars</em></h2>
          <p>Real Google reviews from groups who travelled with Anvish Tours.</p>
        </div>
        <a className="btn light" href={site.locationUrl} target="_blank" rel="noreferrer">Read on Google</a>
      </div>
      <ul className="review-grid" data-stagger>
        {reviews.map((r, i) => (
          <li key={r.name} className={i === 0 ? 'review featured' : 'review'}>
            {'photo' in r && r.photo ? <img className="review-photo" src={r.photo} alt={r.alt} width="716" height="549" loading="lazy" /> : null}
            <Stars />
            <blockquote>{r.text}</blockquote>
            <footer>
              <span className="review-avatar" style={{ background: r.colour }} aria-hidden>{r.name.charAt(0).toUpperCase()}</span>
              <span><b>{r.name}</b><small>Google review · {r.when}</small></span>
            </footer>
            <p className="review-tag">{r.tag}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
