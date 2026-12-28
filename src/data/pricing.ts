// The pricing page, in English and German. Change the numbers in `prices` and every page follows.
// The audit prices live in services.ts (`audit`).
import type { Lang } from './site';
import { audit } from './services';

export const pricingPath: Record<Lang, string> = { en: '/pricing/', de: '/de/preise/' };

export const prices = {
  small: 500, // USD a month
  full: 1000, // USD a month
  links: 600, // USD a month
  linkCount: 4, // about this many live links a month
};

type L = Record<Lang, string>;
const usd = (n: number, lang: Lang) => (lang === 'de' ? `${n.toLocaleString('de-DE')} $` : `$${n.toLocaleString('en-US')}`);

export interface Plan {
  key: 'audit' | 'small' | 'full' | 'links';
  name: L;
  price: L;
  // Shown after the price.
  unit: L;
  text: L;
  points: L[];
  cta: L;
  featured?: boolean;
  // For the structured data.
  amount: number;
  monthly: boolean;
}

export const plans: Plan[] = [
  {
    key: 'audit',
    name: { en: 'SEO audit', de: 'SEO-Audit' },
    price: { en: `From ${usd(audit.publicPrice, 'en')}`, de: `Ab ${usd(audit.publicPrice, 'de')}` },
    unit: { en: 'once', de: 'einmalig' },
    text: { en: 'The place to start: where your site stands and what to fix first.', de: 'Der richtige Anfang: wo Ihre Website steht und was zuerst zu tun ist.' },
    points: [
      { en: `Up to ${audit.pages} pages checked by hand, plus an Ahrefs crawl`, de: `Bis zu ${audit.pages} Seiten von Hand geprüft, dazu ein Ahrefs-Crawl` },
      { en: 'Five slides with a prioritized action plan', de: 'Fünf Folien mit priorisiertem Maßnahmenplan' },
      { en: `Delivered in ${audit.hours} hours`, de: `Lieferung in ${audit.hours} Stunden` },
      { en: `${usd(audit.publicPrice, 'en')} public, ${usd(audit.privatePrice, 'en')} private`, de: `${usd(audit.publicPrice, 'de')} öffentlich, ${usd(audit.privatePrice, 'de')} privat` },
    ],
    cta: { en: 'Order an audit', de: 'Audit bestellen' },
    amount: audit.publicPrice,
    monthly: false,
  },
  {
    key: 'small',
    name: { en: 'Monthly SEO', de: 'Laufendes SEO' },
    price: { en: usd(prices.small, 'en'), de: usd(prices.small, 'de') },
    unit: { en: 'a month', de: 'im Monat' },
    text: { en: 'Steady work on the site itself, month after month.', de: 'Kontinuierliche Arbeit an der Website selbst, Monat für Monat.' },
    points: [
      { en: 'Technical fixes: crawling, indexing, broken links, redirects', de: 'Technische Korrekturen: Crawling, Indexierung, defekte Links, Weiterleitungen' },
      { en: 'On-page work: titles, headings, content structure, internal links', de: 'On-Page-Arbeit: Titel, Überschriften, Inhaltsstruktur, interne Links' },
      { en: 'Fixes verified with a new crawl', de: 'Korrekturen werden mit einem neuen Crawl geprüft' },
      { en: 'Every task in a shared sheet, plus a weekly update', de: 'Jede Aufgabe in einer geteilten Tabelle, dazu ein wöchentliches Update' },
    ],
    cta: { en: 'Send your website', de: 'Website senden' },
    amount: prices.small,
    monthly: true,
  },
  {
    key: 'full',
    name: { en: 'Full SEO', de: 'SEO komplett' },
    price: { en: usd(prices.full, 'en'), de: usd(prices.full, 'de') },
    unit: { en: 'a month', de: 'im Monat' },
    text: { en: 'The site and its authority, handled by one person.', de: 'Die Website und ihre Autorität, betreut von einer Person.' },
    points: [
      { en: 'Everything in Monthly SEO, with twice the working time', de: 'Alles aus dem laufenden SEO, mit doppelter Arbeitszeit' },
      { en: 'Link outreach in English or German on top', de: 'Zusätzlich Link-Outreach auf Englisch oder Deutsch' },
      { en: 'Keyword and competitor research', de: 'Keyword- und Wettbewerbsrecherche' },
      { en: 'Site changes and link targets approved by you first', de: 'Änderungen an der Website und Link-Ziele werden vorher von Ihnen freigegeben' },
    ],
    cta: { en: 'Send your website', de: 'Website senden' },
    featured: true,
    amount: prices.full,
    monthly: true,
  },
  {
    key: 'links',
    name: { en: 'Link building only', de: 'Nur Linkaufbau' },
    price: { en: usd(prices.links, 'en'), de: usd(prices.links, 'de') },
    unit: { en: 'a month', de: 'im Monat' },
    text: { en: `About ${prices.linkCount} live links a month from manual outreach.`, de: `Etwa ${prices.linkCount} Live-Links im Monat durch manuelles Outreach.` },
    points: [
      { en: 'Every site checked in Ahrefs for traffic, relevance and link profile', de: 'Jede Website in Ahrefs auf Traffic, Relevanz und Linkprofil geprüft' },
      { en: 'You approve the targets before outreach starts', de: 'Sie geben die Zielseiten frei, bevor das Outreach beginnt' },
      { en: 'No PBNs, no link farms', de: 'Keine PBNs, keine Linkfarmen' },
      { en: 'Each link logged with page, anchor, target and DR', de: 'Jeder Link dokumentiert mit Seite, Ankertext, Zielseite und DR' },
      { en: 'If a publisher charges a fee, it comes on top', de: 'Verlangt eine Website eine Gebühr, kommt sie hinzu' },
    ],
    cta: { en: 'Send your website', de: 'Website senden' },
    amount: prices.links,
    monthly: true,
  },
];

// The price line under the lead of a service page. Services without a line only link to the pricing page.
export const servicePrice: Partial<Record<string, { text: L; amount: number }>> = {
  technical: {
    text: { en: `Part of Monthly SEO, ${usd(prices.small, 'en')} a month.`, de: `Teil des laufenden SEO, ${usd(prices.small, 'de')} im Monat.` },
    amount: prices.small,
  },
  onpage: {
    text: { en: `Part of Monthly SEO, ${usd(prices.small, 'en')} a month.`, de: `Teil des laufenden SEO, ${usd(prices.small, 'de')} im Monat.` },
    amount: prices.small,
  },
  shop: {
    text: { en: `Part of Monthly SEO, ${usd(prices.small, 'en')} a month.`, de: `Teil des laufenden SEO, ${usd(prices.small, 'de')} im Monat.` },
    amount: prices.small,
  },
  links: {
    text: { en: `${usd(prices.links, 'en')} a month for about ${prices.linkCount} live links, plus any publisher fees.`, de: `${usd(prices.links, 'de')} im Monat mit etwa ${prices.linkCount} Live-Links, zuzüglich möglicher Gebühren der Websites.` },
    amount: prices.links,
  },
};

export const pricing = {
  en: {
    nav: 'Pricing',
    all: 'See all prices',
    seoTitle: `SEO Pricing: Affordable SEO Packages from $${prices.small} | Enis Azemi`,
    seoDesc: `Affordable SEO services with fixed prices: audits from $${audit.publicPrice}, monthly SEO from $${prices.small} and link building at $${prices.links} a month. One specialist, every task logged.`,
    kicker: 'SEO pricing',
    h1: 'Affordable SEO packages with fixed prices.',
    lead: `SEO audits from $${audit.publicPrice}, monthly SEO from $${prices.small} and link building at $${prices.links} a month for about ${prices.linkCount} live links. One specialist does the work, and you see every task in a shared sheet.`,
    more: 'What each service covers',
    faqTitle: 'Questions about pricing',
    faq: [
      {
        q: 'How much does SEO cost per month?',
        a: `Monthly SEO is $${prices.small} and full SEO with link outreach is ${usd(prices.full, 'en')}. Link building on its own is $${prices.links} a month for about ${prices.linkCount} live links.`,
      },
      {
        q: 'Why are the prices this low?',
        a: 'You [work with me](/about/), not with an account manager. I do the audit, the fixes and the outreach myself, so you pay for the work and nothing around it. Affordable does not mean cheap links: every link comes from manual outreach to a real site, and a site that would not pass my own Ahrefs check does not get pitched.',
      },
      {
        q: 'What is in the link building package?',
        a: `One package: about ${prices.linkCount} live links a month for $${prices.links}. Before outreach starts, I check every site in Ahrefs for traffic, relevance and link profile, and you approve the targets. Each live link is logged with its page, anchor, target and DR. The price covers the work: if a publisher charges a fee, it comes on top. For one SaaS client, about two links a month [moved the Domain Rating from 12 to 59 in 13 months](/articles/dr-12-to-59-saas-link-building/). I also compared [the prices of ten link building packages](/articles/link-building-packages-compared/).`,
      },
      {
        q: 'Do I have to start with an audit?',
        a: 'No, but most projects do, so the work goes where it will move rankings most. The [audit](/services/seo-audit/) is a one-time price, and there is no obligation to continue.',
      },
      {
        q: 'Which package fits my site?',
        a: 'If you do not know what is wrong, take the audit. If the site has technical or on-page problems, take Monthly SEO. If the site is in good shape and lacks authority, take [link building](/services/link-building/). Full SEO covers both sides.',
      },
      {
        q: 'What if I need something else?',
        a: 'Send me your website and your goals. I will reply with a quote and the first things I would fix or test. That also applies to agencies with several client sites.',
      },
    ],
  },
  de: {
    nav: 'Preise',
    all: 'Alle Preise ansehen',
    seoTitle: `SEO-Preise: SEO-Pakete ab ${prices.small} $ im Monat | Enis Azemi`,
    seoDesc: `Günstige SEO-Pakete mit festen Preisen: Audits ab ${audit.publicPrice} $, laufendes SEO ab ${prices.small} $ und Linkaufbau für ${prices.links} $ im Monat. Eine Person, jede Aufgabe dokumentiert.`,
    kicker: 'SEO-Preise',
    h1: 'Günstige SEO-Pakete mit festen Preisen.',
    lead: `SEO-Audits ab ${audit.publicPrice} $, laufendes SEO ab ${prices.small} $ im Monat und Linkaufbau für ${prices.links} $ im Monat mit etwa ${prices.linkCount} Live-Links. Die Arbeit macht eine Person, und Sie sehen jede Aufgabe in einer geteilten Tabelle.`,
    more: 'Was jede Leistung umfasst',
    faqTitle: 'Fragen zu den Preisen',
    faq: [
      {
        q: 'Was kostet SEO im Monat?',
        a: `Laufendes SEO kostet ${usd(prices.small, 'de')} im Monat, das Komplettpaket mit Link-Outreach ${usd(prices.full, 'de')}. Linkaufbau allein kostet ${usd(prices.links, 'de')} im Monat mit etwa ${prices.linkCount} Live-Links.`,
      },
      {
        q: 'Warum sind die Preise so günstig?',
        a: 'Sie [arbeiten mit mir](/de/ueber-mich/), nicht mit einem Account-Manager. Audit, Korrekturen und Outreach übernehme ich selbst, Sie zahlen also für die Arbeit und nichts drumherum. Günstig heißt nicht billige Links: Jeder Link entsteht durch manuelles Outreach an eine echte Website, und eine Website, die meine eigene Ahrefs-Prüfung nicht besteht, wird nicht angeschrieben.',
      },
      {
        q: 'Was ist im Linkaufbau-Paket enthalten?',
        a: `Ein Paket: etwa ${prices.linkCount} Live-Links im Monat für ${prices.links} $. Vor dem Outreach prüfe ich jede Website in Ahrefs auf Traffic, Relevanz und Linkprofil, und Sie geben die Zielseiten frei. Jeder Live-Link wird mit Seite, Ankertext, Zielseite und DR dokumentiert. Der Preis gilt für die Arbeit: Verlangt eine Website eine Gebühr, kommt sie hinzu. Bei einem SaaS-Kunden stieg das Domain Rating mit etwa zwei Links im Monat [in 13 Monaten von 12 auf 59 (EN)](/articles/dr-12-to-59-saas-link-building/). Dazu habe ich [die Preise von zehn Linkaufbau-Paketen verglichen (EN)](/articles/link-building-packages-compared/).`,
      },
      {
        q: 'Muss ich mit einem Audit beginnen?',
        a: 'Nein, aber die meisten Projekte beginnen damit, damit die Arbeit dort ansetzt, wo sie die Rankings am stärksten bewegt. Das [Audit](/de/leistungen/seo-audit/) hat einen einmaligen Preis, und es gibt keine Verpflichtung, danach weiterzumachen.',
      },
      {
        q: 'Welches Paket passt zu meiner Website?',
        a: 'Wenn Sie nicht wissen, wo das Problem liegt, nehmen Sie das Audit. Hat die Website technische oder inhaltliche Probleme, passt das laufende SEO. Ist die Website in gutem Zustand und es fehlt an Autorität, passt der [Linkaufbau](/de/leistungen/linkaufbau/). SEO komplett deckt beides ab.',
      },
      {
        q: 'Was, wenn ich etwas anderes brauche?',
        a: 'Senden Sie mir Ihre Website und Ihre Ziele. Ich antworte mit einem Angebot und den ersten Punkten, die ich korrigieren oder testen würde. Das gilt auch für Agenturen mit mehreren Kunden-Websites.',
      },
    ],
  },
} as const;
