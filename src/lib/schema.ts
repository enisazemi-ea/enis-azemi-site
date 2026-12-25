// One identity for structured data. Every page points to the same person, described in full on the About page.
import { person } from '../data/site';
import { aboutPath } from '../data/about';

type Abs = (path: string) => string;

export const personId = (abs: Abs) => `${abs(aboutPath.en)}#enis-azemi`;

// Short form: author of an article, provider of a service, founder of the business.
export const personNode = (abs: Abs) => ({
  '@type': 'Person',
  '@id': personId(abs),
  name: person.name,
  url: abs(aboutPath.en),
  sameAs: [person.linkedin, person.upwork, ...person.profiles.map((p) => p.url)],
});

export const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: person.address.street,
  addressLocality: person.address.locality,
  addressRegion: person.address.region,
  postalCode: person.address.postalCode,
  addressCountry: person.address.country,
};
