// Homepage copy and numbers live here. Edit this file to update the pages.
// Service pages: src/data/services.ts. Articles: src/data/articles.ts. Privacy and legal notice: src/data/legal.ts.
import { audit } from './services';
import { prices } from './pricing';

export type Lang = 'en' | 'de';

export const person = {
  name: 'Enis Azemi',
  // Business address on the own domain. Namecheap forwards it to the Gmail inbox.
  email: 'enis@enisazemi.me',
  // Shown on the legal notice (Impressum) only.
  phone: '+1 786 840 0477',
  // Business address, the same one as in the directory listings. Shown in the footer, on the legal notice
  // and on the privacy page, and used in the business markup.
  address: { street: '1 Radisson Plaza', locality: 'New Rochelle', region: 'NY', postalCode: '10801', country: 'US', countryName: 'USA' },
  upwork: 'https://www.upwork.com/freelancers/~01da220b9fb2a543fb',
  linkedin: 'https://www.linkedin.com/in/enis-azemi/',
  // Public profiles that link back to this site. They are shown on the About page,
  // and search engines read them from the markup of every page (sameAs).
  profiles: [
    { name: 'GitHub', url: 'https://github.com/enisazemi-ea' },
    { name: 'Medium', url: 'https://medium.com/@azemiieniis' },
    { name: 'DEV', url: 'https://dev.to/enis_azemi' },
    { name: 'Product Hunt', url: 'https://www.producthunt.com/@enisazemi' },
    { name: 'Speaker Deck', url: 'https://speakerdeck.com/enisazemi' },
    { name: 'about.me', url: 'https://about.me/enisazemi' },
  ],
  // Left out until it opens for signed-out visitors (it answers 404): dribbble.com/enis-azemi.
  // More personal profiles. Only in the markup of the About page.
  moreProfiles: [
    'https://peerlist.io/enisazemi',
    'https://www.calameo.com/accounts/8367419',
    'https://gitlab.com/azemiieniis',
    'https://hashnode.com/@enisazemi',
    'https://www.indiehackers.com/enisazemi',
    'https://www.quora.com/profile/Enis-Azemi-5',
    'https://www.behance.net/enisazemi1',
    'https://contra.com/enis_azemi_3zwjboq3',
    'https://vimeo.com/enisazemi',
    'https://www.slideshare.net/azemiieniis',
    'https://luma.com/user/enisazemi',
    'https://slides.com/enisazemi',
    'https://devpost.com/azemiieniis',
    'https://me.developers.google.com/u/enisazemi',
    'https://www.blogger.com/profile/11926127903117680422',
    'https://gravatar.com/azemiieniis',
    'https://linktr.ee/enisazemi',
    'https://profiles.wordpress.org/enisazemi/',
    'https://substack.com/@enisazemi',
    'https://issuu.com/enisazemi',
    'https://www.figma.com/@enisazemi',
    'https://hub.docker.com/u/enisazemi',
    'https://codepen.io/enisazemi',
    'https://www.postman.com/enisazemi',
    'https://codesandbox.io/u/enisazemi',
    'https://flipboard.com/@enisazemiseo',
    'https://wakelet.com/@enisazemi',
    'https://observablehq.com/@enisazemi',
    'https://stackshare.io/azemiieniis',
    'https://daily.dev/enisazemi',
    'https://bsky.app/profile/enisazemi.bsky.social',
    'https://bio.site/enisazemi',
    'https://solo.to/enisazemi',
    'https://hoo.be/enisazemi',
  ],
  // Business listings. Only in the business markup of the homepage.
  // Clutch, Trustpilot and ProvenExpert can get a visible link once they show reviews.
  listings: [
    'https://clutch.co/profile/enis-azemi',
    'https://www.trustpilot.com/review/enisazemi.me',
    'https://www.provenexpert.com/enis-azemi/',
    'https://www.sortlist.com/agency/enis-azemi',
    'https://techbehemoths.com/company/enis-azemi',
    'https://www.brownbook.net/business/56503715/enis-azemi',
    'https://ezlocal.com/ny/new-rochelle/search-engine-optimization/0919995439',
    'https://www.hotfrog.com/company/AaKrhSQ6cqG6bFCZsaqnPA/enis-azemi/new-rochelle/sales-marketing-services',
    'https://www.find-us-here.com/businesses/Enis-Azemi-New-Rochelle-New-York-USA/34687867/',
    'https://enis-azemi.hub.biz/',
    'https://www.crunchbase.com/organization/enis-azemi',
    'https://www.semfirms.com/profile/enis-azemi',
    'https://www.pickanagency.com/agencies/enis-azemi',
    'https://citylocalpro.com/biz/enis-azemi',
    'https://agencyvista.com/agency/enis-azemi',
    'https://www.jayde.com/profiles/01908837',
    'https://new-york.bizhwy.com/enis-azemi-id63234.php',
    'https://www.10seos.com/company/enis-azemi/900000110',
    'https://www.connectively.us/p/enis-azemi',
    'https://theorg.com/org/enis-azemi',
    'https://www.rightfirms.co/company/enis-azemi',
    'https://www.businessfirms.co/company/enis-azemi',
    'https://yellowpagecity.com/US/NY/New+Rochelle/8246-Enis+Azemi/',
    'https://www.showmysites.com/enis-azemi/',
    'https://www.cylex.us.com/company/enis-azemi-40830568.html',
    'https://bizidex.com/en/enis-azemi-seo-1148929',
    'https://www.tupalo.co/new-rochelle-new-york/enis-azemi',
    'https://ny-new-rochelle.cataloxy.us/firms/enisazemi.me.htm',
  ],
  // Paste a scheduling link here (Calendly, Cal.com, Google Calendar) to show a "Book a call" button.
  // This is the full address behind the short link https://calendar.app.google/qEChxy3e1UtHcZAN9.
  // Linking to it directly avoids a redirect on every page.
  bookingUrl: 'https://calendar.google.com/appointments/schedules/AcZssZ3YvFiFUAkHwX1kkzYwriv09QtB5prOShrq_lUaq42wS-VB6dtNOopoMvuGp035JwgrnrINmOFc',
  // Free access key from web3forms.com (enter your email there, the key arrives by mail).
  // It is not a secret: it only lets the form deliver messages to your inbox.
  // If it is ever empty, the contact form opens the visitor's email app with the message filled in.
  // Ahrefs Web Analytics key for the enisazemi.me project. Public by design.
  ahrefsAnalyticsKey: 'psKFPYSxTtETm3tEdtBrUA',
  web3formsKey: '0860387f-6baa-41dd-9333-0acf3d174b3d',
};

// The address as lines of text, for the footer and the legal notice, and as one line, for the privacy page.
export const addressLines = [
  person.address.street,
  `${person.address.locality}, ${person.address.region} ${person.address.postalCode}`,
  person.address.countryName,
];
export const addressLine = addressLines.join(', ');

// Monthly Domain Rating for qrcodeveloper.com, from Ahrefs.
export const chart = {
  gain: '+47 DR',
  from: { en: 'Sep 2024', de: 'Sep. 2024' },
  to: { en: 'Oct 2025', de: 'Okt. 2025' },
  note: { en: '23+ links', de: '23+ Links' },
  start: '2024-09',
  values: [12, 14, 17, 21, 21, 27, 30, 33, 39, 44, 47, 55, 57, 59],
};

export const linkSheet = [
  { site: 'techbullion.com', dr: 81 },
  { site: 'analyticsinsight.net', dr: 80 },
  { site: 'educba.com', dr: 75 },
  { site: 'roboticsandautomationnews.com', dr: 74 },
  { site: 'businesscloud.co.uk', dr: 73 },
];

export const tools = ['Ahrefs', 'Semrush', 'Moz', 'Instantly', 'Hunter', 'Snov', 'Google Analytics', 'Google Search Console'];

type L = Record<Lang, string>;

// Second card on the first screen: the technical SEO project (case study "technical-seo-home-buyer").
export const taskSheet: { score: string; rows: { task: L; status: L }[] } = {
  score: '86 → 100',
  rows: [
    { task: { en: 'Pages with errors', de: 'Seiten mit Fehlern' }, status: { en: '63 → 1', de: '63 → 1' } },
    { task: { en: 'Broken internal links', de: 'Defekte interne Links' }, status: { en: 'Fixed', de: 'Behoben' } },
    { task: { en: 'Titles, descriptions and H1s', de: 'Titel, Beschreibungen, H1' }, status: { en: 'Rewritten', de: 'Überarbeitet' } },
    { task: { en: 'Schema and 301 redirects', de: 'Schema und 301-Weiterleitungen' }, status: { en: 'In place', de: 'Eingerichtet' } },
    { task: { en: 'GA4 conversion tracking', de: 'GA4-Conversion-Tracking' }, status: { en: 'Tested', de: 'Getestet' } },
  ],
};

export interface Campaign {
  slug: string;
  name: string;
  // Browser title, small line above the heading and first sentence of the case study page.
  // Search engines and AI tools often read only these, so each one says what was done, for whom and with what result.
  title: string;
  kicker: string;
  lead: string;
  tag: L;
  summary: L;
  stats: { value: string; label: L }[];
  note: L;
  // Domain Rating before and after, when the campaign moved it.
  dr?: { before: number; after: number };
  // Ahrefs Site Audit Health Score before and after, for technical projects.
  health?: { before: number; after: number };
  // Monthly Domain Rating from Ahrefs, for the chart on the case study page.
  series?: { start: string; values: number[]; gain: string; note: string; label: string; alt: string };
  // First published and last changed, as YYYY-MM-DD. Update `updated` when the case study text changes.
  published: string;
  updated: string;
  // Meta description. When left out, the page builds one from the result and the summary.
  seoDesc?: string;
  // Service pages this project belongs to (keys from services.ts). Link building when left out.
  services?: ('audit' | 'technical' | 'onpage' | 'links' | 'german')[];
  // Case study page (English).
  brief: string;
  approach: string[];
  result: string;
  placements: { site: string; dr?: number; detail?: string }[];
}

export const campaigns: Campaign[] = [
  {
    slug: 'qr-code-saas',
    name: 'QR code SaaS tool',
    title: 'QR code SaaS case study: DR 12 to 59 with 23+ links',
    kicker: 'SaaS link building case study',
    lead: 'A link building campaign for a QR code generator SaaS. With 23+ links placed in articles on SaaS, marketing and e-commerce blogs, its Domain Rating grew from 12 to 59 in 13 months.',
    published: '2026-12-16',
    updated: '2026-12-24',
    dr: { before: 12, after: 59 },
    series: {
      start: '2024-09',
      values: [12, 14, 17, 21, 21, 27, 30, 33, 39, 44, 47, 55, 57, 59],
      gain: '+47 DR',
      note: '23+ links',
      label: 'QR code SaaS tool · Domain Rating (Ahrefs)',
      alt: 'Line chart of Domain Rating rising from 12 in September 2024 to 59 in October 2025',
    },
    tag: { en: 'SaaS · Link insertions', de: 'SaaS · Link-Platzierungen' },
    summary: {
      en: 'Contextual link insertions on SaaS, marketing and e-commerce blogs.',
      de: 'Kontextuelle Link-Platzierungen auf SaaS-, Marketing- und E-Commerce-Blogs.',
    },
    stats: [
      { value: '12 → 59', label: { en: 'Domain Rating', de: 'Domain Rating' } },
      { value: '23+', label: { en: 'live links', de: 'Live-Links' } },
    ],
    note: {
      en: '13 months · educba.com · opencart.com · engagebay.com',
      de: '13 Monate · educba.com · opencart.com · engagebay.com',
    },
    brief:
      'A QR code generator SaaS needed authority in a competitive niche, with links from SaaS, marketing and e-commerce blogs to its homepage and use-case guides.',
    approach: [
      'Sourced, vetted and negotiated contextual link insertions.',
      'Checked every prospect in Ahrefs for real traffic, relevance and a clean link profile.',
      'Wrote each insertion sentence to fit the article and matched the anchor to the most relevant page.',
    ],
    result:
      'Domain Rating grew from 12 to 59 in 13 months, measured in Ahrefs, with 23+ live links.',
    placements: [
      { site: 'educba.com' },
      { site: 'webdew.com' },
      { site: 'cs-cart.com' },
      { site: 'opencart.com' },
      { site: 'engagebay.com' },
    ],
  },
  {
    slug: 'technical-seo-home-buyer',
    name: 'Cash home buyer site',
    title: 'Technical SEO case study: Health Score 86 to 100',
    kicker: 'Technical SEO case study',
    lead: 'A 30-day technical and on-page SEO project for a cash home buyer in Houston. The Ahrefs Health Score went from 86 to 100, and pages with errors went from 63 to 1.',
    published: '2026-12-22',
    updated: '2026-12-24',
    services: ['technical', 'onpage'],
    health: { before: 86, after: 100 },
    tag: { en: 'Technical SEO · Local services, Houston', de: 'Technisches SEO · Lokale Dienstleistung, Houston' },
    summary: {
      en: 'A 30-day technical project: audit, fixes verified on the live site, conversion tracking and an indexing diagnosis.',
      de: 'Ein technisches 30-Tage-Projekt: Audit, auf der Live-Website geprüfte Korrekturen, Conversion-Tracking und eine Indexierungsdiagnose.',
    },
    stats: [
      { value: '86 → 100', label: { en: 'Ahrefs Health Score', de: 'Ahrefs Health Score' } },
      { value: '63 → 1', label: { en: 'pages with errors', de: 'Seiten mit Fehlern' } },
    ],
    note: {
      en: '30 days · 200+ pages · recovered from a score of 28 after a theme change',
      de: '30 Tage · über 200 Seiten · nach einem Theme-Wechsel von 28 Punkten erholt',
    },
    brief:
      'A cash home buyer in Houston with more than 200 city and seller-situation pages, Domain Rating 0 and no ranking keywords. The owner wanted one specialist for the full scope instead of a link builder: technical SEO, on-page SEO, local SEO, outreach and tracking. The 30-day project had 13 agreed deliverables.',
    approach: [
      'Audited the site in Ahrefs Site Audit and Search Console, checked the findings by hand on the live pages, and agreed a prioritized action plan with the owner before any change was made.',
      'Reviewed a backlink profile of 1,863 referring domains, found that almost all were automated spam, and advised against a disavow after Search Console confirmed there was no manual action.',
      'Fixed broken internal links, rewrote titles, meta descriptions and H1s after the owner approved the new wording, added schema, and set up 301 redirects together with the site developer.',
      'When a theme change in the middle of the project dropped the Health Score to 28, listed every regression for the developer and verified each fix with a new crawl. The score was back at 98 two days later.',
      'Set up GA4 conversion tracking for phone clicks and lead form submissions, and tested both events on the live site.',
      'Ran an indexing test in Search Console. Google crawled nine of ten submitted pages the same day and declined to index them, which pointed to near-duplicate city pages and ruled out a crawling problem.',
      'Reviewed the Google Business Profile and delivered a 90-day roadmap with monthly priorities.',
    ],
    result:
      'The Ahrefs Health Score went from 86 to 100, and pages with errors went from 63 to 1. Conversion tracking works, and the owner has a written diagnosis of why most pages are not indexed, with a plan to fix it. Rankings and traffic had not moved by the end of the 30 days; the indexing work in the roadmap is the step that addresses that.',
    placements: [],
  },
  {
    slug: 'kiss-me-in-paris',
    name: 'Kiss Me in Paris',
    title: 'Kiss Me in Paris case study: DR 43 to 50, 20 links',
    kicker: 'Link building case study',
    lead: 'A link building campaign for a proposal and wedding planner in Paris. With 20 links from wedding, lifestyle and travel sites, its Domain Rating grew from 43 to 50 in four months.',
    published: '2026-12-16',
    updated: '2026-12-24',
    dr: { before: 43, after: 50 },
    // kissinparis.com, monthly, from Ahrefs.
    series: {
      start: '2025-04',
      values: [43, 42, 42, 49, 50, 50],
      gain: '+7 DR',
      note: '20 links',
      label: 'Kiss Me in Paris · Domain Rating (Ahrefs)',
      alt: 'Line chart of Domain Rating rising from 43 in April 2025 to 50 in September 2025',
    },
    tag: { en: 'Local business · Paris', de: 'Lokales Unternehmen · Paris' },
    summary: {
      en: 'Wedding, lifestyle and travel publications in English and French.',
      de: 'Hochzeits-, Lifestyle- und Reisemagazine auf Englisch und Französisch.',
    },
    stats: [
      { value: '43 → 50', label: { en: 'Domain Rating', de: 'Domain Rating' } },
      { value: '20', label: { en: 'live links', de: 'Live-Links' } },
    ],
    note: {
      en: '4 months · kulfiy.com DR 74 · anationofmoms.com DR 58',
      de: '4 Monate · kulfiy.com DR 74 · anationofmoms.com DR 58',
    },
    brief:
      'Kiss Me in Paris plans proposals and weddings. The goal was to raise authority for its proposal and wedding planner pages with links from lifestyle, wedding and travel sites.',
    approach: [
      'Targeted wedding, parenting, beauty and travel publications in English and French.',
      'Matched every link to the most relevant service page.',
    ],
    result:
      'Domain Rating grew from 43 to 50 in four months with 20 links. A sister site, photographer.paris, went from DR 0 to 15 with 8 links in one month.',
    placements: [
      { site: 'kulfiy.com', dr: 74 },
      { site: 'anationofmoms.com', dr: 58 },
      { site: 'daysofadomesticdad.com', dr: 51 },
      { site: 'valeurnette.fr', dr: 50 },
    ],
  },
  {
    slug: 'enterprise-software',
    name: 'Enterprise software company',
    title: 'Enterprise software case study: 13 dofollow links',
    kicker: 'B2B link building case study',
    lead: 'A link building campaign for an enterprise software company: 13 live dofollow links from B2B tech publications to its finance and manufacturing pages, 11 of them on DR 68+ sites.',
    published: '2026-12-16',
    updated: '2026-12-24',
    tag: { en: 'Enterprise software · Guest posts', de: 'Unternehmenssoftware · Gastbeiträge' },
    summary: {
      en: 'Dofollow links to finance and manufacturing pages.',
      de: 'Dofollow-Links auf Finanz- und Fertigungsseiten.',
    },
    stats: [
      { value: '13', label: { en: 'live links', de: 'Live-Links' } },
      { value: '11 of 13', label: { en: 'on DR 68+ sites', de: 'auf Seiten mit DR 68+' } },
    ],
    note: {
      en: 'techbullion.com DR 81 · analyticsinsight.net DR 80',
      de: 'techbullion.com DR 81 · analyticsinsight.net DR 80',
    },
    brief:
      'An enterprise software company needed dofollow links from high-authority B2B tech publications to its finance and manufacturing pages.',
    approach: [
      'Worked from the client keyword map of about 250 terms.',
      'Proposed every placement with the exact sentence, anchor and target page for client approval.',
      'Wrote guest articles where needed and spaced links over time.',
    ],
    result: '13 live dofollow links, 11 of them on DR 68+ sites.',
    placements: [
      { site: 'techbullion.com', dr: 81, detail: 'Anchor: "Banking software development"' },
      { site: 'analyticsinsight.net', dr: 80, detail: 'Anchor: "agentic AI in manufacturing"' },
      { site: 'educba.com', dr: 75, detail: 'Anchor: "financial software development"' },
      { site: 'roboticsandautomationnews.com', dr: 74, detail: 'Anchor: "predictive maintenance in automotive"' },
      { site: 'businesscloud.co.uk', dr: 73, detail: 'Anchor: "Custom banking software development"' },
    ],
  },
  {
    slug: 'wow-remote-teams',
    name: 'WOW Remote Teams',
    title: 'WOW Remote Teams case study: 11 links up to DR 76',
    kicker: 'Link building case study',
    lead: 'A link building campaign for a US nearshore staffing agency: 11 live links since July 2026 on HR, recruitment and business publications, up to DR 76.',
    published: '2026-12-16',
    updated: '2026-12-24',
    seoDesc:
      '11 live links since July 2026 for WOW Remote Teams, a US nearshore staffing agency: editorial placements on HR and recruitment sites up to DR 76.',
    tag: { en: 'Staffing · Editorial links', de: 'Personalvermittlung · Redaktionelle Links' },
    summary: {
      en: 'Editorial links on HR and recruitment publications.',
      de: 'Redaktionelle Links in HR- und Recruiting-Publikationen.',
    },
    stats: [
      { value: '11', label: { en: 'live links', de: 'Live-Links' } },
      { value: 'DR 76', label: { en: 'top placement', de: 'beste Platzierung' } },
    ],
    note: {
      en: 'Since July 2026 · thehrdirector.com · manatal.com DR 72',
      de: 'Seit Juli 2026 · thehrdirector.com · manatal.com DR 72',
    },
    brief:
      'WOW Remote Teams is a US nearshore staffing agency that helps companies hire talent in Latin America. The goal was to earn relevant links from HR, recruitment and business publications.',
    approach: [
      'Researched existing articles on staffing, hiring and remote work.',
      'Pitched editors a single sentence that fit naturally into each article.',
      'Tracked every pitch, placement and anchor in a shared Google Sheet.',
    ],
    result: '11 live links since July 2026.',
    placements: [
      { site: 'thehrdirector.com', dr: 76, detail: 'Anchor: "nearshore recruitment agency"' },
      { site: 'agilityportal.io', dr: 74, detail: 'Anchor: "hire virtual assistant"' },
      { site: 'manatal.com', dr: 72, detail: 'Anchor: "remote LATAM talent"' },
      { site: 'projectmanagers.net', dr: 70, detail: 'Anchor: "nearshore staffing"' },
      { site: 'peoplebox.ai', dr: 63, detail: 'Anchor: "hiring virtual assistants in LATAM"' },
    ],
  },
  {
    slug: 'flying-cat-marketing',
    name: 'Flying Cat Marketing',
    title: 'Flying Cat Marketing case study: 14 links in 2 months',
    kicker: 'B2B SaaS link building case study',
    lead: 'A link building campaign for a B2B SaaS SEO agency: 14 live links in two months from SaaS, marketing and SEO sites, with every target approved by the client before outreach.',
    published: '2026-12-16',
    updated: '2026-12-24',
    seoDesc:
      '14 live links in two months for Flying Cat Marketing, a B2B SaaS SEO agency: a monthly link quota, with every target approved before outreach.',
    tag: { en: 'B2B SaaS SEO agency', de: 'B2B-SaaS-SEO-Agentur' },
    summary: {
      en: 'A monthly link quota for a B2B SaaS SEO agency.',
      de: 'Ein monatliches Link-Kontingent für eine B2B-SaaS-SEO-Agentur.',
    },
    stats: [
      { value: '14', label: { en: 'live links', de: 'Live-Links' } },
      { value: '2 months', label: { en: 'to deliver', de: 'bis zur Lieferung' } },
    ],
    note: {
      en: 'raptorkit.com DR 77 · aicontentfy.com DR 73',
      de: 'raptorkit.com DR 77 · aicontentfy.com DR 73',
    },
    brief:
      'Flying Cat Marketing is a B2B SaaS SEO agency. The brief was a monthly link quota pointing to its "SaaS SEO agencies" page, from sites relevant to SaaS, marketing and SEO.',
    approach: [
      'Built a prospect list of SaaS and marketing blogs and pitched contextual placements.',
      'Had every target approved by the client before outreach.',
      'Logged all links with anchor, target page, DR and traffic.',
    ],
    result: '14 live links in two months.',
    placements: [
      { site: 'raptorkit.com', dr: 77, detail: 'Anchor: "SEO for SaaS article"' },
      { site: 'aicontentfy.com', dr: 73, detail: 'Anchor: "SEO guide"' },
      { site: 'webdew.com', dr: 70, detail: 'Anchor: "SaaS marketing agency"' },
      { site: 'leadgenapp.io', dr: 66, detail: 'Roundup: "12 best SaaS content marketing agencies"' },
    ],
  },
  {
    slug: 'western-pavers-amaalah',
    name: 'Western Pavers and Amaalah',
    title: 'Western Pavers and Amaalah case study: 73 listings',
    kicker: 'Local SEO case study',
    lead: 'Local citations and brand profiles for two companies: 25 live listings for Western Pavers, a contractor in San Marcos, California, and 48 for Amaalah, a jobs platform for expats in Jeddah.',
    published: '2026-12-16',
    updated: '2026-12-24',
    tag: { en: 'Local SEO · Citations', de: 'Lokale SEO · Verzeichniseinträge' },
    summary: {
      en: 'Consistent citations and profiles for two brands.',
      de: 'Einheitliche Verzeichniseinträge und Profile für zwei Marken.',
    },
    stats: [
      { value: '73', label: { en: 'live listings', de: 'Live-Einträge' } },
      { value: 'DR 91', label: { en: 'top placement', de: 'beste Platzierung' } },
    ],
    note: {
      en: 'producthunt.com DR 91 · hackernoon.com DR 88',
      de: 'producthunt.com DR 91 · hackernoon.com DR 88',
    },
    brief:
      'Western Pavers is a hardscape contractor in San Marcos, California. Amaalah is a jobs platform for expats in Jeddah, Saudi Arabia. Both needed a consistent presence on directories and high-authority profile sites.',
    approach: [
      'Built listings with the same name, address, phone and website for each brand.',
      'Placed Western Pavers on US directories such as Hotfrog and Brownbook.',
      'Created Amaalah profiles on Product Hunt, HackerNoon and Medium.',
    ],
    result: '73 live citations and profiles: 25 for Western Pavers and 48 for Amaalah.',
    placements: [
      { site: 'producthunt.com', dr: 91, detail: 'Amaalah product listing' },
      { site: 'provenexpert.com', dr: 91, detail: 'Business profiles for both brands' },
      { site: 'hackernoon.com', dr: 88, detail: 'Amaalah brand profile' },
      { site: 'brownbook.net', dr: 80, detail: 'Business listings for both brands' },
      { site: 'storeboard.com', dr: 78, detail: 'Business listings for both brands' },
    ],
  },
];

// Excerpts quoted word for word from Upwork client feedback.
// With a client's permission, add `name` and `company` to show them on the card.
export interface Review {
  quote: string;
  job: L;
  period: L;
  name?: string;
  company?: string;
}

export const reviews: Review[] = [
  {
    quote:
      'He broke down complex technical SEO issues into a clear, prioritized action plan so I know exactly what to fix first.',
    job: { en: '1-on-1 Ahrefs training', de: 'Ahrefs-Einzeltraining' },
    period: { en: 'Mar 2026', de: 'März 2026' },
  },
  {
    quote: 'He secured quality placements on relevant, real-traffic sites through genuine manual outreach.',
    job: { en: 'Off-page SEO and backlink building', de: 'Off-Page-SEO und Backlink-Aufbau' },
    period: { en: 'Nov 2025 to Aug 2026', de: 'Nov. 2025 bis Aug. 2026' },
  },
  {
    quote: 'He was reliable, communicated clearly, and delivered what he said he would without needing to be chased.',
    job: { en: 'Link building', de: 'Linkaufbau' },
    period: { en: 'Aug 2026', de: 'Aug. 2026' },
  },
  {
    quote:
      'Enis has been a tremendous help in setting up our backlink outreach strategy. He brings a wealth of outreach experience to the table.',
    job: {
      en: 'German-speaking outreach for a B2B SEO agency',
      de: 'Deutschsprachiges Outreach für eine B2B-SEO-Agentur',
    },
    period: { en: 'Mar to Apr 2026', de: 'März bis Apr. 2026' },
  },
  {
    quote:
      'He consistently delivered quality work on time, and his deep knowledge of SEO and off-page strategies really made a difference.',
    job: { en: 'SEO backlink manager', de: 'SEO-Backlink-Manager' },
    period: { en: 'Jan to Mar 2025', de: 'Jan. bis März 2025' },
  },
  {
    quote: 'Very much enjoyed the laughs and the backlinks and responsiveness. Merci',
    job: { en: 'Kiss Me in Paris', de: 'Kiss Me in Paris' },
    period: { en: 'Jul to Dec 2025', de: 'Juli bis Dez. 2025' },
  },
];

export const ui = {
  en: {
    seoTitle: 'Freelance SEO Consultant for SaaS and B2B | Enis Azemi',
    seoDesc: `Freelance SEO consultant for SaaS and B2B: technical SEO, on-page SEO and link building by manual outreach. Top Rated Plus on Upwork. Fixed-price audits from $${audit.publicPrice}.`,
    nav: { services: 'Services', audit: 'SEO audit', results: 'Results', reviews: 'Reviews', articles: 'Articles', tool: 'Free SEO check' },
    menu: 'Menu',
    cta: 'Send your website',
    // First line of the main heading. It carries the search term the homepage targets.
    kicker: 'Freelance SEO consultant for SaaS and B2B companies',
    eyebrow: 'Technical SEO · On-page SEO · Link building',
    h1: ['Fix the site.', 'Sharpen the pages.', 'Earn the links.'],
    lead: 'Full SEO for SaaS and B2B companies from one specialist: technical fixes, on-page optimization and link building by manual outreach. Measured in Ahrefs, with every task and every link logged in a sheet you can open at any time.',
    heroAudit: 'Fixed-price SEO audit',
    seeResults: 'See the results',
    tickerLabel: 'Sites where I have placed links',
    chartLabel: 'QR code SaaS tool · Domain Rating (Ahrefs)',
    chartAlt: 'Line chart of Domain Rating rising from 12 in September 2024 to 59 in October 2025',
    sheetLabel: 'Your task sheet',
    shared: 'Shared with you',
    sheetTitle: 'Technical SEO project · 30 days',
    sheetScore: 'Ahrefs Health Score',
    linkSheetLabel: 'Your link sheet',
    linkSheetTitle: 'Enterprise software campaign',
    live: 'Live',
    proofTitle: 'Top Rated Plus on Upwork, with a 100% Job Success Score.',
    proof: [
      { value: '19', label: 'jobs completed on Upwork' },
      { value: '4+ yrs', label: 'with SEO and marketing agencies' },
      { value: '1,650 h', label: 'for one US agency, both contracts rated 5.0' },
      { value: '526', label: 'links placed from 2022 to 2024, each one logged' },
      { value: '70', label: 'client websites in those campaigns' },
      { value: '243', label: 'of those links on sites rated DR 50 or higher' },
    ],
    resultsTitle: 'Seven projects, by the numbers.',
    portfolio: 'See the full portfolio →',
    readCase: 'Read the case study →',
    swipe: 'Swipe for more',
    nextTag: 'Your project',
    nextTitle: 'Start with an audit.',
    nextText: `Five slides on where your site stands and what to fix first. From $${audit.publicPrice}, delivered in ${audit.hours} hours.`,
    nextCta: 'Order an audit →',
    reviewsTitle: 'What clients say on Upwork.',
    verified: 'Verified Upwork contract',
    allReviews: 'Read every review on Upwork →',
    aboutLabel: 'About',
    aboutTitle: 'You work with me, not an account manager.',
    aboutText: [
      'I am Enis Azemi, an SEO specialist based in New York. I have spent more than four years with SEO and marketing agencies, and I now work with clients directly as a Top Rated Plus freelancer on Upwork.',
      'I do the audit, the fixes and the outreach myself, in English and German, and you can see every step in a shared sheet.',
    ],
    aboutAlt: 'Enis Azemi working at a laptop',
    howTitle: 'Approved by you. Built by hand.',
    steps: [
      { tag: 'Step 01', title: 'Audit and plan', text: 'A technical and on-page audit, keyword and competitor research, and a prioritized plan agreed before any work starts.' },
      { tag: 'Step 02', title: 'Fix the foundation', text: 'Crawl, indexing and speed issues resolved, then titles, headings, content structure and internal links, so the pages are ready to rank.' },
      { tag: 'Step 03', title: 'Build authority', text: 'Link prospects checked in Ahrefs and approved by you, then personal pitches to real editors, in English and German.' },
      { tag: 'Every week', title: 'Progress, logged', text: 'Each fix, page change and live link lands in your sheet, plus a weekly update.' },
    ],
    servicesTitle: 'What I can help with.',
    servicesLabel: 'Services',
    servicesIndexTitle: 'SEO Services for SaaS and B2B Companies | Enis Azemi',
    servicesIndexDesc: 'SEO services from one freelance consultant: a fixed-price audit, technical SEO, on-page SEO, link building and German link building.',
    servicesIndexH1: 'SEO services from one specialist.',
    servicesIndexLead: 'SEO audits, technical SEO, on-page SEO and link building for SaaS and B2B companies, all done by one consultant. Book one part or the full package. Most projects start with the audit.',
    serviceMore: 'See the details →',
    allServices: '← All services',
    otherServices: 'Other services',
    // The one service without its own page.
    coldEmail: { title: 'Cold email outreach', text: 'Campaigns and follow-up sequences in Instantly, contact sourcing with Hunter and Snov, and pipeline tracking.', cta: 'Ask about outreach →' },
    toolsLabel: 'Tools',
    waysTitle: 'Three ways to start.',
    ways: [
      { title: 'SEO audit', text: `Five slides on where your site stands and what to fix first. From $${audit.publicPrice}, delivered in ${audit.hours} hours.`, cta: 'Order an audit' },
      { title: 'Ongoing SEO', text: `Technical fixes, on-page work and link building, logged in your sheet every week. From $${prices.small} a month.`, cta: 'See the prices' },
      { title: 'A call first', text: 'Talk through your site and your goals before you decide anything.', cta: 'Book a call' },
    ],
    articlesLabel: 'Articles',
    articlesTitle: 'Notes from client work.',
    articlesText: 'What I found, what I advised and what the numbers did.',
    allArticles: 'All articles →',
    readArticle: 'Read the article →',
    articlesNote: '',
    promiseTitle: 'You approve every site. Every task and link accounted for.',
    promiseText: 'No shortcuts, no PBNs, no link farms or spam. Changes to your site are agreed with you first, and a site that would not pass my own Ahrefs check does not get pitched.',
    promises: [
      'Every task, prospect and live link in a shared Google Sheet',
      'Weekly updates without being asked',
      'Site changes and link targets approved by you first',
      'Outreach in English and German',
    ],
    faqTitle: 'Questions clients ask first.',
    faq: [
      {
        q: 'Do you only do link building?',
        a: 'No. I handle SEO end to end: [technical audits and fixes](/services/technical-seo/), [on-page optimization](/services/on-page-seo/) and [link building](/services/link-building/). You can book the full package or one part of it. Most projects start with an audit, so the work goes where it will move rankings most.',
      },
      {
        q: 'What does an SEO audit cover?',
        a: 'Crawling and indexing, broken links and redirects, page speed, titles and meta descriptions, heading and content structure, internal linking, and your backlink profile next to your competitors. You get a prioritized list of what to fix first, not a raw export. The [fixed-price audit](/services/seo-audit/) delivers this as five slides.',
      },
      {
        q: 'What kind of links do you build?',
        a: 'Guest posts, niche edits (link insertions in existing articles), resource page links, broken link building, expert quote placements, local citations and digital PR. Which mix fits depends on your niche and your target pages.',
      },
      {
        q: 'Do you use PBNs or link farms?',
        a: 'No. Every link comes from manual outreach to a real site with real traffic. If a site would not pass my own Ahrefs check for traffic, relevance and a clean link profile, it does not get pitched. Links built only to manipulate rankings are what Google calls [link spam](https://developers.google.com/search/docs/essentials/spam-policies#link-spam).',
      },
      {
        q: 'How do I know what I am paying for?',
        a: 'You approve the target sites before outreach starts. Every prospect, pitch and live link is logged in a shared Google Sheet with its anchor, target page and DR, and you get a weekly update.',
      },
      {
        q: 'How long until I see results?',
        a: 'It depends on your niche and where the site starts. In past campaigns, a new domain went from DR 0 to 15 in one month, an established site from DR 43 to 50 in four months, and a SaaS tool from DR 12 to 59 in 13 months.',
      },
      {
        q: 'Which niches have you worked in?',
        a: 'My strongest results are with SaaS and B2B companies. I have also worked in e-commerce, job portals and HR, higher education, travel and photography, and local services.',
      },
      {
        q: 'Do you work with agencies?',
        a: 'Yes. I work with business owners directly and with agencies that manage client accounts, from a few links a month to campaigns across several sites.',
      },
      {
        q: 'How does pricing work?',
        a: `Prices are fixed and on the [pricing page](/pricing/). The SEO audit is $${audit.publicPrice} for the public option and $${audit.privatePrice} for the private one, delivered within ${audit.hours} hours. Monthly SEO starts at $${prices.small}, and link building is $${prices.links} a month for about ${prices.linkCount} live links, plus any fee a publisher charges. If you need something else, send me your website and goals and I will reply with a quote and the first things I would fix or test.`,
      },
      {
        q: 'Which languages do you run outreach in?',
        a: 'English and German, including [campaigns for the DACH market](/services/german-link-building/).',
      },
    ],
    contactTitle: 'Stop renting authority. Start earning it.',
    contactText: 'Send me your website and your goals. I will reply with the first things I would fix or test.',
    form: {
      name: 'Your name',
      email: 'Your email',
      website: 'Your website',
      goal: 'What do you want to achieve?',
      send: 'Send message',
      subject: 'New enquiry from the website',
      sending: 'Sending your message.',
      sent: 'Thank you. Your message was sent and I will reply by email.',
      mailto: 'Your email app should now be open with the message filled in. Press send there to reach me.',
      failed: 'The form could not send right now. Your email app should open with the message filled in, or write to',
    },
    orEmail: 'Or write to',
    book: 'Book a call',
    hire: 'Hire me on Upwork',
    footer: 'Freelance SEO consultant for SaaS and B2B companies. Technical SEO, on-page SEO and link building.',
    footerPlace: 'US Eastern Time',
    footerCols: { services: 'Services', results: 'Results', resources: 'Resources', contact: 'Contact' },
    allProjects: 'All projects',
    privacy: 'Privacy',
    legal: 'Legal notice',
    thanksTitle: 'Thank you. Your message is on its way.',
    thanksText: 'I will read it and reply by email.',
    back: 'Back to the homepage',
    notFoundTitle: 'This page does not exist.',
    notFoundText: 'The address may be wrong, or the page may have moved. These pages do exist:',
    caseBrief: 'The brief',
    caseApproach: 'What I did',
    caseResult: 'The result',
    casePlacements: 'Selected placements',
    caseBack: '← All projects',
    caseCta: 'Want results like this for your site?',
  },
  de: {
    seoTitle: 'SEO-Freelancer für SaaS und B2B | Enis Azemi',
    seoDesc: `SEO-Freelancer für SaaS und B2B: technisches SEO, On-Page-SEO und Linkaufbau per Outreach. Top Rated Plus auf Upwork. SEO-Audit zum Festpreis ab ${audit.publicPrice} $.`,
    nav: { services: 'Leistungen', audit: 'SEO-Audit', results: 'Ergebnisse', reviews: 'Bewertungen', articles: 'Artikel', tool: 'Kostenloser SEO-Check' },
    menu: 'Menü',
    cta: 'Website senden',
    kicker: 'SEO-Freelancer für SaaS- und B2B-Unternehmen',
    eyebrow: 'Technisches SEO · On-Page-SEO · Linkaufbau',
    h1: ['Website reparieren.', 'Seiten schärfen.', 'Links verdienen.'],
    lead: 'SEO für SaaS- und B2B-Unternehmen aus einer Hand: technische Korrekturen, On-Page-Optimierung und Linkaufbau durch manuelles Outreach. Gemessen in Ahrefs, jede Aufgabe und jeder Link dokumentiert in einer Tabelle, die Sie jederzeit öffnen können.',
    heroAudit: 'SEO-Audit zum Festpreis',
    seeResults: 'Ergebnisse ansehen',
    tickerLabel: 'Websites, auf denen ich Links platziert habe',
    chartLabel: 'QR-Code-SaaS-Tool · Domain Rating (Ahrefs)',
    chartAlt: 'Liniendiagramm: Domain Rating steigt von 12 im September 2024 auf 59 im Oktober 2025',
    sheetLabel: 'Ihre Aufgaben-Tabelle',
    shared: 'Für Sie freigegeben',
    sheetTitle: 'Technisches SEO-Projekt · 30 Tage',
    sheetScore: 'Ahrefs Health Score',
    linkSheetLabel: 'Ihre Link-Tabelle',
    linkSheetTitle: 'Kampagne für Unternehmenssoftware',
    live: 'Live',
    proofTitle: 'Top Rated Plus auf Upwork, mit 100 % Job Success Score.',
    proof: [
      { value: '19', label: 'abgeschlossene Aufträge auf Upwork' },
      { value: '4+ J.', label: 'Erfahrung mit SEO- und Marketingagenturen' },
      { value: '1.650 h', label: 'für eine US-Agentur, beide Verträge mit 5,0 bewertet' },
      { value: '526', label: 'platzierte Links von 2022 bis 2024, jeder einzeln dokumentiert' },
      { value: '70', label: 'Kunden-Websites in diesen Kampagnen' },
      { value: '243', label: 'dieser Links auf Websites mit DR 50 oder höher' },
    ],
    resultsTitle: 'Sieben Projekte in Zahlen.',
    portfolio: 'Zum gesamten Portfolio →',
    readCase: 'Fallstudie lesen (Englisch) →',
    swipe: 'Wischen für mehr',
    nextTag: 'Ihr Projekt',
    nextTitle: 'Beginnen Sie mit einem Audit.',
    nextText: `Fünf Folien dazu, wo Ihre Website steht und was zuerst zu tun ist. Ab ${audit.publicPrice} $, Lieferung in ${audit.hours} Stunden.`,
    nextCta: 'Audit bestellen →',
    reviewsTitle: 'Was Kunden auf Upwork sagen.',
    verified: 'Verifizierter Upwork-Vertrag',
    allReviews: 'Alle Bewertungen auf Upwork lesen →',
    aboutLabel: 'Über mich',
    aboutTitle: 'Sie arbeiten mit mir, nicht mit einem Account-Manager.',
    aboutText: [
      'Ich bin Enis Azemi, SEO-Spezialist mit Sitz in New York. Ich habe mehr als vier Jahre für SEO- und Marketingagenturen gearbeitet und betreue Kunden heute direkt, als Top-Rated-Plus-Freelancer auf Upwork.',
      'Audit, Korrekturen und Outreach übernehme ich selbst, auf Englisch und Deutsch, und Sie sehen jeden Schritt in einer geteilten Tabelle.',
    ],
    aboutAlt: 'Enis Azemi bei der Arbeit am Laptop',
    howTitle: 'Von Ihnen freigegeben. Von Hand aufgebaut.',
    steps: [
      { tag: 'Schritt 01', title: 'Analyse und Plan', text: 'Technisches und On-Page-Audit, Keyword- und Wettbewerbsrecherche und ein priorisierter Plan, der vor Arbeitsbeginn mit Ihnen abgestimmt wird.' },
      { tag: 'Schritt 02', title: 'Das Fundament in Ordnung bringen', text: 'Probleme bei Crawling, Indexierung und Ladezeit werden behoben, danach Titel, Überschriften, Inhaltsstruktur und interne Links, damit die Seiten rankingbereit sind.' },
      { tag: 'Schritt 03', title: 'Autorität aufbauen', text: 'Link-Zielseiten werden in Ahrefs geprüft und von Ihnen freigegeben, dann folgen persönliche Anfragen an echte Redakteure, auf Englisch und Deutsch.' },
      { tag: 'Jede Woche', title: 'Fortschritt, dokumentiert', text: 'Jede Korrektur, jede Seitenänderung und jeder Live-Link landet in Ihrer Tabelle, dazu ein wöchentliches Update.' },
    ],
    servicesTitle: 'Wobei ich helfen kann.',
    servicesLabel: 'Leistungen',
    servicesIndexTitle: 'SEO-Leistungen für SaaS- und B2B-Unternehmen | Enis Azemi',
    servicesIndexDesc: 'SEO-Leistungen vom Freelancer: Audit zum Festpreis, technisches SEO, On-Page-SEO, Linkaufbau und Linkaufbau im DACH-Raum.',
    servicesIndexH1: 'SEO-Leistungen aus einer Hand.',
    servicesIndexLead: 'SEO-Audits, technisches SEO, On-Page-SEO und Linkaufbau für SaaS- und B2B-Unternehmen, alles von einer Person. Buchen Sie einzelne Teile oder das Gesamtpaket. Die meisten Projekte beginnen mit dem Audit.',
    serviceMore: 'Details ansehen →',
    allServices: '← Alle Leistungen',
    otherServices: 'Weitere Leistungen',
    coldEmail: { title: 'Cold-E-Mail-Outreach', text: 'Kampagnen und Follow-up-Sequenzen in Instantly, Kontaktrecherche mit Hunter und Snov sowie Pipeline-Tracking.', cta: 'Outreach anfragen →' },
    toolsLabel: 'Tools',
    waysTitle: 'Drei Wege zum Start.',
    ways: [
      { title: 'SEO-Audit', text: `Fünf Folien dazu, wo Ihre Website steht und was zuerst zu tun ist. Ab ${audit.publicPrice} $, Lieferung in ${audit.hours} Stunden.`, cta: 'Audit bestellen' },
      { title: 'Laufendes SEO', text: `Technische Korrekturen, On-Page-Arbeit und Linkaufbau, jede Woche in Ihrer Tabelle dokumentiert. Ab ${prices.small} $ im Monat.`, cta: 'Preise ansehen' },
      { title: 'Erst ein Gespräch', text: 'Sprechen Sie mit mir über Ihre Website und Ihre Ziele, bevor Sie etwas entscheiden.', cta: 'Gespräch buchen' },
    ],
    articlesLabel: 'Artikel',
    articlesTitle: 'Notizen aus Kundenprojekten.',
    articlesText: 'Was ich gefunden habe, was ich empfohlen habe und was die Zahlen gezeigt haben.',
    allArticles: 'Alle Artikel →',
    readArticle: 'Artikel lesen (Englisch) →',
    articlesNote: 'Die meisten Artikel sind auf Englisch.',
    promiseTitle: 'Sie geben jede Website frei. Jede Aufgabe und jeder Link nachvollziehbar.',
    promiseText: 'Keine Abkürzungen, keine PBNs, keine Linkfarmen, kein Spam. Änderungen an Ihrer Website werden vorher mit Ihnen abgestimmt, und eine Website, die meine eigene Ahrefs-Prüfung nicht besteht, wird nicht angeschrieben.',
    promises: [
      'Jede Aufgabe, jede Zielseite und jeder Live-Link in einer geteilten Google-Tabelle',
      'Wöchentliche Updates, ohne dass Sie nachfragen müssen',
      'Änderungen an der Website und Link-Ziele werden vorher von Ihnen freigegeben',
      'Outreach auf Englisch und Deutsch',
    ],
    faqTitle: 'Fragen, die Kunden zuerst stellen.',
    faq: [
      {
        q: 'Machen Sie nur Linkaufbau?',
        a: 'Nein. Ich betreue SEO vollständig: [technische Audits und Korrekturen](/de/leistungen/technisches-seo/), [On-Page-Optimierung](/de/leistungen/onpage-seo/) und [Linkaufbau](/de/leistungen/linkaufbau/). Sie können das Gesamtpaket oder einzelne Teile buchen. Die meisten Projekte beginnen mit einem Audit, damit die Arbeit dort ansetzt, wo sie die Rankings am stärksten bewegt.',
      },
      {
        q: 'Was umfasst ein SEO-Audit?',
        a: 'Crawling und Indexierung, defekte Links und Weiterleitungen, Ladezeit, Titel und Meta-Beschreibungen, Überschriften- und Inhaltsstruktur, interne Verlinkung sowie Ihr Backlink-Profil im Vergleich zu Ihren Wettbewerbern. Sie erhalten eine priorisierte Liste der wichtigsten Korrekturen, keinen Rohdaten-Export. Das [Audit zum Festpreis](/de/leistungen/seo-audit/) liefert das auf fünf Folien.',
      },
      {
        q: 'Welche Arten von Links bauen Sie auf?',
        a: 'Gastbeiträge, Niche Edits (Link-Platzierungen in bestehenden Artikeln), Links von Ressourcenseiten, Broken-Link-Building, Expertenzitate, lokale Verzeichniseinträge und digitale PR. Welche Mischung passt, hängt von Ihrer Nische und Ihren Zielseiten ab.',
      },
      {
        q: 'Nutzen Sie PBNs oder Linkfarmen?',
        a: 'Nein. Jeder Link entsteht durch manuelles Outreach an eine echte Website mit echtem Traffic. Besteht eine Website meine Ahrefs-Prüfung auf Traffic, Relevanz und ein sauberes Linkprofil nicht, wird sie nicht angeschrieben.',
      },
      {
        q: 'Woher weiß ich, wofür ich bezahle?',
        a: 'Sie geben die Zielseiten frei, bevor das Outreach beginnt. Jede Zielseite, jede Anfrage und jeder Live-Link wird mit Ankertext, Zielseite und DR in einer geteilten Google-Tabelle dokumentiert, dazu erhalten Sie ein wöchentliches Update.',
      },
      {
        q: 'Wie lange dauert es, bis Ergebnisse sichtbar sind?',
        a: 'Das hängt von Ihrer Nische und dem Ausgangspunkt der Website ab. In früheren Kampagnen stieg eine neue Domain in einem Monat von DR 0 auf 15, eine etablierte Website in vier Monaten von DR 43 auf 50 und ein SaaS-Tool in 13 Monaten von DR 12 auf 59.',
      },
      {
        q: 'In welchen Branchen haben Sie gearbeitet?',
        a: 'Meine stärksten Ergebnisse habe ich mit SaaS- und B2B-Unternehmen erzielt. Außerdem habe ich in den Bereichen E-Commerce, Jobportale und HR, Hochschulbildung, Reise und Fotografie sowie lokale Dienstleistungen gearbeitet.',
      },
      {
        q: 'Arbeiten Sie mit Agenturen zusammen?',
        a: 'Ja. Ich arbeite direkt mit Unternehmen und mit Agenturen, die Kundenkonten betreuen, von wenigen Links im Monat bis zu Kampagnen über mehrere Websites.',
      },
      {
        q: 'Wie funktioniert die Preisgestaltung?',
        a: `Die Preise sind fest und stehen auf der [Preisseite](/de/preise/). Das SEO-Audit kostet ${audit.publicPrice} $ in der öffentlichen und ${audit.privatePrice} $ in der privaten Variante, geliefert innerhalb von ${audit.hours} Stunden. Laufendes SEO beginnt bei ${prices.small} $ im Monat, Linkaufbau kostet ${prices.links} $ im Monat mit etwa ${prices.linkCount} Live-Links, zuzüglich einer Gebühr, falls eine Website sie verlangt. Brauchen Sie etwas anderes, senden Sie mir Ihre Website und Ihre Ziele, und ich antworte mit einem Angebot und den ersten Punkten, die ich korrigieren oder testen würde.`,
      },
      {
        q: 'In welchen Sprachen führen Sie Outreach durch?',
        a: 'Auf Englisch und Deutsch, einschließlich [Kampagnen für den DACH-Markt](/de/leistungen/linkaufbau-dach/).',
      },
    ],
    contactTitle: 'Autorität nicht mieten. Verdienen.',
    contactText: 'Senden Sie mir Ihre Website und Ihre Ziele. Ich antworte mit den ersten Punkten, die ich korrigieren oder testen würde.',
    form: {
      name: 'Ihr Name',
      email: 'Ihre E-Mail-Adresse',
      website: 'Ihre Website',
      goal: 'Was möchten Sie erreichen?',
      send: 'Nachricht senden',
      subject: 'Neue Anfrage über die Website',
      sending: 'Ihre Nachricht wird gesendet.',
      sent: 'Vielen Dank. Ihre Nachricht wurde gesendet, ich antworte per E-Mail.',
      mailto: 'Ihr E-Mail-Programm sollte jetzt mit der ausgefüllten Nachricht geöffnet sein. Senden Sie sie dort ab.',
      failed: 'Das Formular konnte gerade nicht senden. Ihr E-Mail-Programm sollte sich mit der ausgefüllten Nachricht öffnen, oder schreiben Sie an',
    },
    orEmail: 'Oder schreiben Sie an',
    book: 'Gespräch buchen',
    hire: 'Auf Upwork beauftragen',
    footer: 'SEO-Freelancer für SaaS- und B2B-Unternehmen. Technisches SEO, On-Page-SEO und Linkaufbau.',
    footerPlace: 'US Eastern Time',
    footerCols: { services: 'Leistungen', results: 'Ergebnisse', resources: 'Ressourcen', contact: 'Kontakt' },
    allProjects: 'Alle Projekte',
    privacy: 'Datenschutz',
    legal: 'Impressum',
    thanksTitle: 'Vielen Dank. Ihre Nachricht ist unterwegs.',
    thanksText: 'Ich lese sie und antworte per E-Mail.',
    back: 'Zurück zur Startseite',
    notFoundTitle: 'Diese Seite gibt es nicht.',
    notFoundText: 'Die Adresse ist möglicherweise falsch, oder die Seite wurde verschoben. Diese Seiten gibt es:',
    caseBrief: 'The brief',
    caseApproach: 'What I did',
    caseResult: 'The result',
    casePlacements: 'Selected placements',
    caseBack: '← All projects',
    caseCta: 'Want results like this for your site?',
  },
} as const;
