// Business details. Fill these in and every page updates.
export const site = {
  name: 'Vanire',
  phone: '', // e.g. '020 0000 0000'
  whatsapp: '', // international format, digits only, e.g. '447000000000'
  email: '',
};

export const links = {
  phone: site.phone ? `tel:${site.phone.replace(/\s/g, '')}` : undefined,
  whatsapp: site.whatsapp ? `https://wa.me/${site.whatsapp}` : undefined,
  email: site.email ? `mailto:${site.email}` : undefined,
};

export const services = [
  { name: 'Small flat and student moves', text: 'For studios, rooms and one-bed flats.' },
  { name: 'Furniture and single items', text: 'A sofa, bed or wardrobe moved from one address to another.' },
  { name: 'Marketplace and store collections', text: "Bought it but can't carry it? We collect it and bring it to you." },
  { name: 'Parcel deliveries', text: 'Local and same-day parcel runs, subject to availability.' },
  { name: 'End-of-tenancy moves', text: 'Get your things to the new place before you hand back the keys.' },
  { name: 'Delivery driver for businesses', text: 'Freelance driver support for shops and local firms, one-off or regular.' },
];

export const areas = ['Barking', 'Dagenham', 'Ilford', 'East Ham', 'Stratford', 'Nearby East London'];

export const steps = [
  { title: 'Tell us the job', text: 'Postcodes, date, items and access, with photos if you have them.' },
  { title: 'Get your quote', text: 'We check the details and reply with a price.' },
  { title: 'Book and relax', text: 'Confirm the time and we collect and deliver.' },
];

export const faqs = [
  { q: 'Can I book now?', a: "Not yet. We're launching soon." },
  { q: 'How is the price worked out?', a: 'It depends on distance, items, floors, lift access and date.' },
  { q: 'Can you carry items up stairs?', a: "Tell us the floor and whether there's a lift, and we'll confirm before quoting." },
  { q: 'Do you offer same-day delivery?', a: "It will depend on availability once we've launched." },
  { q: "What can't you carry?", a: "Hazardous goods. Ask us if you're unsure about an item." },
];
