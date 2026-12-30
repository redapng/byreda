import { site } from './site';

// One description of Reda, shared by every page, so search engines and AI assistants connect all the names to one person.
export const person = {
  '@type': 'Person',
  '@id': `${site.url}/#reda`,
  name: site.fullName,
  givenName: 'Reda',
  familyName: 'Ait Babaaziz',
  alternateName: ['Reda Badredine', 'Reda', 'redapng', 'Byreda', 'Reda Art'], // for search engines only: Reda does not want these on the pages
  description: `${site.fullName}, also known as Reda Badredine and @redapng, is a visual storyteller who makes YouTube thumbnails, branding, websites, cartoons and videos.`,
  jobTitle: ['Visual storyteller', 'YouTube thumbnail designer'],
  knowsAbout: ['YouTube thumbnail design', 'Visual storytelling', 'Branding', 'Website design', 'Animation', 'YouTube videos', 'Photography', 'Videography', 'AI creative tools'],
  knowsLanguage: ['en', 'fr', 'ar', 'zgh', 'es'],
  url: `${site.url}/`,
  image: `${site.url}/reda-ait-babaaziz.jpg`,
  email: site.email,
  sameAs: [site.instagram, site.x, site.youtube, site.behance, site.github],
  homeLocation: { '@type': 'Country', name: 'Morocco' },
};
