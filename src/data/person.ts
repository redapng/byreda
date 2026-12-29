import { site } from './site';

// One description of Reda, shared by every page, so search engines and AI assistants connect all the names to one person.
export const person = {
  '@type': 'Person',
  '@id': `${site.url}/#reda`,
  name: site.fullName,
  givenName: 'Reda',
  familyName: 'Ait Babaaziz',
  alternateName: ['Reda Badredine', 'Reda', 'redapng', 'Byreda', 'Reda Art'],
  description: `${site.fullName}, also known as Reda Badredine and @redapng, is a digital creator who designs YouTube thumbnails, short videos, websites and brand identities.`,
  jobTitle: ['Digital creator', 'YouTube thumbnail designer'],
  knowsAbout: ['YouTube thumbnail design', 'Short-form video', 'Web design', 'Brand identity', 'AI creative tools'],
  url: `${site.url}/`,
  image: `${site.url}/reda-ait-babaaziz.jpg`,
  email: site.email,
  sameAs: [site.instagram, site.x, site.youtube, site.github],
  homeLocation: { '@type': 'Country', name: 'Morocco' },
};
