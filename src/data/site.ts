export const site = {
  name: 'Reda',
  fullName: 'Reda Ait Babaaziz',
  url: 'https://byreda.art',
  email: 'redaa.badredine@gmail.com',
  whatsapp: 'https://wa.me/212656452537',
  instagram: 'https://www.instagram.com/redapng/',
  x: 'https://x.com/redapng',
  youtube: 'https://www.youtube.com/@Byredha',
  behance: 'https://www.behance.net/devreda',
  github: 'https://github.com/redhapng',
  ga: import.meta.env?.PUBLIC_GA_ID ?? '', // from site/.env, e.g. G-ABC123XYZ; empty keeps analytics and the banner off (optional chain: tests run outside Astro)
};

// Facts only Reda can supply. While a value is null, the legal pages show a marked placeholder.
export const legal: Record<'name' | 'address' | 'cndp' | 'retention' | 'payment' | 'refund' | 'rights' | 'law', string | null> = {
  name: 'Reda Ait Babaaziz', // full legal name or registered business name
  address: null, // postal address for legal notices
  cndp: null, // CNDP declaration or authorisation number
  retention: null, // e.g. "12 months after our last message"
  payment: null, // e.g. "50% up front, 50% on delivery, by bank transfer"
  refund: null, // what happens when a client cancels, per stage
  rights: null, // what the client may do with the design, and when that starts
  law: null, // governing law and courts
};

export const updated = '29 December 2026';

// `shown` lights up one slot per thumbnail in the package on the price cards.
export const packages = [
  {
    name: 'Single Thumbnail', price: 20,
    items: ['1 custom YouTube thumbnail', '2 revisions', 'High-quality, attention-grabbing design', 'YouTube-ready resolution'],
    ideal: 'Ideal for creators who need one thumbnail.',
    shown: ['teapot'],
  },
  {
    name: 'Creator Pack', price: 70, recommended: true,
    items: ['4 custom YouTube thumbnails', '2 revisions per thumbnail', 'Consistent visual identity across all thumbnails', 'Priority workflow'],
    ideal: 'Ideal for creators who upload regularly.',
    shown: ['eighteen-governorates', 'desert-lookout', 'planting-day', 'who-won-the-car'],
  },
  {
    name: 'Growth Pack', price: 130,
    items: ['8 custom YouTube thumbnails', '2 revisions per thumbnail', 'Consistent branding and visual direction', 'Priority delivery and communication'],
    ideal: 'Ideal for established creators who need consistent thumbnail production.',
    shown: ['the-matrix', '500-days-left', 'saad-lamjarred', 'nice-guys', 'ai-wont-save-you', 'she-couldnt-quit', 'one-dm', 'eminem-lawsuit'],
  },
];
