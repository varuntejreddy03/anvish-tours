// Every business fact on the site lives here.
export const site = {
  name: 'Anvish Tours & Travels',
  phone: { display: '81479 67210', tel: '+918147967210' },
  office: { display: '90716 56656', tel: '+919071656656', wa: '919071656656' },
  email: 'anvishtours@gmail.com',
  instagram: 'https://www.instagram.com/_anvish_tours_official_/',
  street: 'No 42, Vinayaka Sadana, Ittmadu Main Road, Opposite Gayathri Clinic, Banashankari 3rd Stage',
  city: 'Bengaluru 560085',
  area: 'Banashankari, Bengaluru',
  hours: 'Open 24 hours',
};

export const address = `${site.street}, ${site.city}`;
export const mapQuery = encodeURIComponent(address);
export const wa = (text = 'Hello Anvish Tours, I want a trip quote.') => `https://wa.me/${site.office.wa}?text=${encodeURIComponent(text)}`;

export const seatSizes = [5, 7, 8, 9, 12, 14, 17, 20, 21, 22, 25, 26, 30, 32, 35, 40, 45, 49, 50, 60];

export const services = [
  ['Package tours', 'Fixed routes from our brochure, or your own route and dates.'],
  ['Corporate outings', 'One vehicle for the whole team, from your pickup point.'],
  ['School packages', 'Student trips with pickup and drop planned in advance.'],
  ['Group packages', 'Friends, family functions and community groups, 5 to 60 seater.'],
  ['Individual packages', 'Your own schedule, pickup and destination.'],
  ['International packages', 'Trips outside India for individuals, families and teams.'],
] as const;

export const nav = [['/', 'Home'], ['/packages/', 'Tours'], ['/international/', 'International'], ['/about/', 'About'], ['/contact/', 'Contact']] as const;

const t = (page: string) => `${page} | ${site.name} Bengaluru`;
export const pages: Record<string, { title: string; description: string }> = {
  '/': { title: t('Tours for groups from Bengaluru'), description: '18 tour packages from Bengaluru, and vehicles from 5 to 60 seater for family, school and corporate trips. Call 81479 67210.' },
  '/packages/': { title: t('Tour packages and itineraries'), description: 'Coorg, Chikkamagaluru, Hampi, Ooty, Kodaikanal, Kerala, Goa, Hyderabad and Shirdi tours with day by day itineraries.' },
  '/international/': { title: t('International packages'), description: 'International trip enquiries from Bengaluru for individuals, families, groups and corporate teams.' },
  '/about/': { title: t('About us'), description: 'Anvish Tours & Travels, Banashankari 3rd Stage, Bengaluru. Package, school, corporate and group tours.' },
  '/contact/': { title: t('Contact'), description: `Call, WhatsApp or visit ${site.name}. ${address}. Open 24 hours.` },
  '/credits/': { title: t('Photo credits'), description: 'Credits and licences for the photographs on this site.' },
  '/404/': { title: t('Page not found'), description: 'This page does not exist.' },
};
