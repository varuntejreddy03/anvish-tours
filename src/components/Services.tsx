import { Backdrop } from './Backdrop';
import { services } from '../data/site';

const photos = ['family', 'corporate', 'school', 'goa-dandeli', 'kodaikanal', 'international'];

export const Services = () => (
  <section className="has-bg section dark">
<Backdrop img="services" />
    <div className="wrap split">
      <h2 data-split>What we <em>arrange</em></h2>
      <div className="services-box" data-preview-list>
        <dl className="services" data-stagger>
          {services.map(([name, detail], i) => (
            <div key={name} data-preview={`/assets/images/real/${photos[i]}.webp`}><dt>{name}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
        <img className="preview" src={`/assets/images/real/${photos[0]}.webp`} alt="" loading="lazy" />
      </div>
    </div>
  </section>
);
