import { renderToString } from 'react-dom/server';
import App from './App';
import { site } from './data/site';
export { pages } from './data/site';

export const render = (path: string) => renderToString(<App path={path} />);
export const jsonLd = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'TravelAgency', name: site.name, telephone: site.phone.tel, email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: 'Bengaluru', postalCode: '560085', addressCountry: 'IN' },
  openingHours: 'Mo-Su 00:00-24:00', sameAs: [site.instagram],
});
