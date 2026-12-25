// The About page, in English and German. It is the page that says who Enis is, for readers and for AI tools.
// Facts only. The promises and the projects come from src/data/site.ts.
// The numbers below also appear in `proof` in site.ts. Change them in both places.
import type { Lang } from './site';

export const aboutPath: Record<Lang, string> = { en: '/about/', de: '/de/ueber-mich/' };

interface AboutCopy {
  seoTitle: string;
  seoDesc: string;
  jobTitle: string;
  kicker: string;
  h1: string;
  lead: string;
  photoAlt: string;
  // Alt text of the small portrait at the top of the homepage.
  avatarAlt: string;
  factsTitle: string;
  // `links` fills a row with links instead of text.
  facts: { label: string; text?: string; links?: 'services' | 'profiles' | 'contact' }[];
  storyTitle: string;
  story: string[];
  projectsTitle: string;
  workTitle: string;
  articlesTitle: string;
  nameTitle: string;
  // Text before and after the two profile links.
  name: [string, string, string];
  more: string;
}

export const about: Record<Lang, AboutCopy> = {
  en: {
    seoTitle: 'Enis Azemi, Freelance SEO Consultant in New York',
    seoDesc: 'Enis Azemi is a freelance SEO consultant in New York for SaaS and B2B companies: technical SEO, on-page SEO and link building. Top Rated Plus on Upwork.',
    jobTitle: 'Freelance SEO consultant',
    kicker: 'About Enis Azemi',
    h1: 'Freelance SEO consultant in New\u00a0York.',
    lead: 'I am Enis Azemi, a freelance SEO consultant and link builder in New York. I work with SaaS and B2B companies in English and German, and I do the audit, the fixes and the outreach myself.',
    photoAlt: 'Enis Azemi, freelance SEO consultant, at his desk with a laptop',
    avatarAlt: 'Enis Azemi, freelance SEO consultant',
    factsTitle: 'At a glance',
    facts: [
      { label: 'Name', text: 'Enis Azemi' },
      { label: 'Work', text: 'Freelance SEO consultant and link builder' },
      { label: 'Based in', text: 'New Rochelle, New York, USA (US Eastern Time)' },
      { label: 'Clients', text: 'SaaS and B2B companies, and agencies that manage client accounts' },
      { label: 'Services', links: 'services' },
      { label: 'Languages', text: 'English, German and Albanian. Outreach in English and German.' },
      { label: 'Experience', text: 'More than four years with SEO and marketing agencies' },
      { label: 'On Upwork', text: 'Top Rated Plus, 100% Job Success Score, 19 jobs completed' },
      { label: 'Profiles', links: 'profiles' },
      { label: 'Contact', links: 'contact' },
    ],
    storyTitle: 'From agencies to working with clients directly',
    story: [
      'I have spent more than four years with SEO and marketing agencies. From 2022 to 2024 I placed 526 links for 70 client websites, 243 of them on sites rated DR 50 or higher, and each one is logged in a sheet. For one US agency I worked 1,650 hours across two contracts, both rated 5.0.',
      'Today I work with clients directly. I check every site in Ahrefs before I pitch it, and I read a client website the same way: first in Ahrefs, then by hand on the live pages. You get one person who finds the problem, fixes it and shows you the result.',
    ],
    projectsTitle: 'Projects to look at first',
    workTitle: 'What you can expect from me',
    articlesTitle: 'Articles I have written',
    nameTitle: 'Several people are called Enis Azemi',
    name: ['This page is about the SEO consultant in New York. My work profiles are on ', ' and ', '.'],
    more: 'More about me',
  },
  de: {
    seoTitle: 'Enis Azemi, SEO-Freelancer für SaaS und B2B in New York',
    seoDesc: 'Enis Azemi ist SEO-Freelancer in New York für SaaS- und B2B-Unternehmen: technisches SEO, On-Page-SEO und Linkaufbau. Top Rated Plus auf Upwork.',
    jobTitle: 'SEO-Freelancer',
    kicker: 'Über Enis Azemi',
    h1: 'SEO-Freelancer in New\u00a0York.',
    lead: 'Ich bin Enis Azemi, SEO-Freelancer und Linkbuilder in New York. Ich arbeite auf Englisch und Deutsch für SaaS- und B2B-Unternehmen und übernehme Audit, Korrekturen und Outreach selbst.',
    photoAlt: 'Enis Azemi, SEO-Freelancer, am Schreibtisch mit Laptop',
    avatarAlt: 'Enis Azemi, SEO-Freelancer',
    factsTitle: 'Auf einen Blick',
    facts: [
      { label: 'Name', text: 'Enis Azemi' },
      { label: 'Tätigkeit', text: 'SEO-Freelancer und Linkbuilder' },
      { label: 'Standort', text: 'New Rochelle, New York, USA (US Eastern Time)' },
      { label: 'Kunden', text: 'SaaS- und B2B-Unternehmen sowie Agenturen, die Kundenkonten betreuen' },
      { label: 'Leistungen', links: 'services' },
      { label: 'Sprachen', text: 'Englisch, Deutsch und Albanisch. Outreach auf Englisch und Deutsch.' },
      { label: 'Erfahrung', text: 'Mehr als vier Jahre in SEO- und Marketingagenturen' },
      { label: 'Auf Upwork', text: 'Top Rated Plus, 100 % Job Success Score, 19 abgeschlossene Aufträge' },
      { label: 'Profile', links: 'profiles' },
      { label: 'Kontakt', links: 'contact' },
    ],
    storyTitle: 'Von Agenturen zur direkten Arbeit mit Kunden',
    story: [
      'Ich habe mehr als vier Jahre für SEO- und Marketingagenturen gearbeitet. Von 2022 bis 2024 habe ich 526 Links für 70 Kunden-Websites platziert, 243 davon auf Websites mit DR 50 oder höher, und jeder einzelne ist in einer Tabelle dokumentiert. Für eine US-Agentur habe ich in zwei Verträgen 1.650 Stunden gearbeitet, beide wurden mit 5,0 bewertet.',
      'Heute betreue ich Kunden direkt. Ich prüfe jede Website in Ahrefs, bevor ich sie anschreibe, und genauso lese ich die Website eines Kunden: zuerst in Ahrefs, dann von Hand auf den Live-Seiten. Sie haben eine Person, die das Problem findet, es behebt und Ihnen das Ergebnis zeigt.',
    ],
    projectsTitle: 'Projekte zum Einstieg',
    workTitle: 'Was Sie von mir erwarten können',
    articlesTitle: 'Artikel von mir (Englisch)',
    nameTitle: 'Mehrere Personen heißen Enis Azemi',
    name: ['Auf dieser Seite geht es um den SEO-Freelancer in New York. Meine beruflichen Profile finden Sie auf ', ' und ', '.'],
    more: 'Mehr über mich',
  },
};
