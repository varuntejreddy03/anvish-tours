// Every business fact on the site lives here.
export const site = {
  name: 'Anvish Tours & Travels',
  phone: { display: '90716 56655', tel: '+919071656655' },
  office: { display: '90716 56656', tel: '+919071656656', wa: '919071656656' },
  extraPhones: [
    { display: '81479 67210', tel: '+918147967210' },
    { display: '83102 70198', tel: '+918310270198' },
  ],
  locationUrl: 'https://maps.app.goo.gl/oEmchXYsTHBTCPtd6',
  email: 'anvishtours@gmail.com',
  instagram: 'https://www.instagram.com/_anvish_tours_official_/',
  street: 'No 42, Vinayaka Sadana, Ittmadu Main Road, Opposite Gayathri Clinic, Banashankari 3rd Stage',
  city: 'Bengaluru 560085',
  area: 'Banashankari, Bengaluru',
  hours: 'Open 24 hours',
};

export const address = `${site.street}, ${site.city}`;
export const mapQuery = encodeURIComponent(`${site.name}, ${address}`);
// Embedded map of the client's Google listing (resolved from locationUrl).
export const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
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

// Island and international destinations the client asked to add (2026-12-23). No prices or timings.
export const destinations = [
  { slug: 'dubai', name: 'Dubai', img: 'dest-dubai.webp', alt: 'Burj Khalifa and the Dubai skyline at night', places: 'Burj Khalifa, Dubai Mall, Marina, desert safari and old Dubai.' },
  { slug: 'sri-lanka', name: 'Sri Lanka', img: 'dest-sri-lanka.webp', alt: 'Sigiriya Rock Fortress above the forest in Sri Lanka', places: 'Sigiriya, Kandy, Ella, tea country and the south coast.' },
  { slug: 'andaman-nicobar', name: 'Andaman & Nicobar', img: 'dest-andaman.webp', alt: 'White sand beach and turquoise water in the Andaman Islands', places: 'Port Blair, Havelock and Neil Island beaches and reefs.' },
  { slug: 'lakshadweep', name: 'Lakshadweep', img: 'dest-lakshadweep.webp', alt: 'Kayaks on a white sand beach at Minicoy, Lakshadweep', places: 'Agatti, Bangaram, Kavaratti and Minicoy lagoons.' },
  { slug: 'thailand', name: 'Thailand', img: 'dest-thailand.webp', alt: 'Phi Phi Islands and turquoise bay in Thailand', places: 'Bangkok, Pattaya, Phuket, Krabi and the Phi Phi Islands.' },
] as const;

const t = (page: string) => `${page} | ${site.name} Bengaluru`;
export const pages: Record<string, { title: string; description: string }> = {
  '/': { title: t('Tours for groups from Bengaluru'), description: '18 tour packages from Bengaluru, Dubai, Sri Lanka, Andaman, Lakshadweep and Thailand trips, and vehicles from 5 to 60 seater. Call 90716 56655.' },
  '/packages/': { title: t('Tour packages and itineraries'), description: 'Coorg, Chikkamagaluru, Hampi, Ooty, Kodaikanal, Kerala, Goa, Hyderabad and Shirdi tours with day by day itineraries.' },
  '/international/': { title: t('International packages'), description: 'Dubai, Sri Lanka, Andaman & Nicobar, Lakshadweep and Thailand trip enquiries from Bengaluru for individuals, families, groups and corporate teams.' },
  '/about/': { title: t('About us'), description: 'Anvish Tours & Travels, Banashankari 3rd Stage, Bengaluru. Package, school, corporate and group tours.' },
  '/contact/': { title: t('Contact'), description: `Call, WhatsApp or visit ${site.name}. ${address}. Open 24 hours.` },
  '/404/': { title: t('Page not found'), description: 'This page does not exist.' },
};
