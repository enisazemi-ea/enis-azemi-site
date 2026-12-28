// Service pages. Each service has an English and a German page built from this file.
// Links inside list items, steps, proof, extra text and FAQ answers are written as [link text](/path/). See src/lib/inline.ts.
// The fixed-price audit has its own layout (src/components/AuditPage.astro) and reads `audit` below.
import type { Lang } from './site';

type L = Record<Lang, string>;

// Fixed-price SEO audit. Change the numbers here and every page follows.
export const audit = {
  publicPrice: 150, // USD. The audit may be published on this site as an example.
  privatePrice: 300, // USD. The audit stays between Enis and the client.
  hours: 48, // Delivery time, counted from the confirmation email.
  pages: 25, // Pages checked by hand on the live site. The Ahrefs crawl is not limited to these.
};

export const servicesBase: L = { en: '/services/', de: '/de/leistungen/' };

export interface Service {
  key: 'audit' | 'technical' | 'onpage' | 'links' | 'german';
  slug: L;
  name: L;
  // Short text for the cards on the homepage and the services overview.
  card: L;
  seoTitle: L;
  seoDesc: L;
  kicker: L;
  h1: L;
  lead: L;
  stats?: { value: string; label: L }[];
  getTitle: L;
  get: L[];
  stepsTitle: L;
  steps: { title: L; text: L }[];
  proofTitle: L;
  proof: L;
  // Case studies to link from the proof section (slugs from site.ts).
  cases: string[];
  // Index into `reviews` in site.ts for the quote on the page.
  review?: number;
  extra?: { title: L; text: L[] };
  faq: { q: L; a: L }[];
  ctaTitle: L;
  ctaText: L;
}

export const servicePath = (s: Service, lang: Lang) => `${servicesBase[lang]}${s.slug[lang]}/`;

export const services: Service[] = [
  {
    key: 'audit',
    slug: { en: 'seo-audit', de: 'seo-audit' },
    name: { en: 'SEO audit', de: 'SEO-Audit' },
    card: {
      en: `Five slides on where your site stands and what to fix first. Up to ${audit.pages} pages checked by hand. Fixed price from $${audit.publicPrice}, delivered in ${audit.hours} hours.`,
      de: `Fünf Folien dazu, wo Ihre Website steht und was zuerst zu tun ist. Bis zu ${audit.pages} Seiten von Hand geprüft. Festpreis ab ${audit.publicPrice} $, Lieferung in ${audit.hours} Stunden.`,
    },
    seoTitle: {
      en: `SEO Audit Service: Fixed Price from $${audit.publicPrice}, ${audit.hours} Hours | Enis Azemi`,
      de: `SEO-Audit zum Festpreis: ab ${audit.publicPrice} $, in ${audit.hours} Stunden | Enis Azemi`,
    },
    seoDesc: {
      en: `A fixed-price SEO audit from $${audit.publicPrice}: five slides built from Ahrefs data and live page checks, with backlinks, technical findings and an action plan.`,
      de: `SEO-Audit zum Festpreis ab ${audit.publicPrice} $: fünf Folien aus Ahrefs-Daten und Prüfungen der Live-Seiten, mit Backlinks, technischen Befunden und Maßnahmenplan.`,
    },
    kicker: { en: 'SEO audit service', de: 'SEO-Audit zum Festpreis' },
    h1: { en: 'Your SEO audit in five slides.', de: 'Ihr SEO-Audit auf fünf Folien.' },
    lead: {
      en: 'I am Enis Azemi. I check your site in Ahrefs and by hand on the live pages, then send you five slides: where you stand, your backlinks, the technical findings and what to fix first.',
      de: 'Ich bin Enis Azemi. Ich prüfe Ihre Website in Ahrefs und von Hand auf den Live-Seiten und sende Ihnen fünf Folien: wo Sie stehen, Ihre Backlinks, die technischen Befunde und was zuerst zu tun ist.',
    },
    getTitle: { en: 'What the audit checks', de: 'Was das Audit prüft' },
    get: [
      { en: 'Crawling and indexing', de: 'Crawling und Indexierung' },
      { en: 'Broken links and redirects', de: 'Defekte Links und Weiterleitungen' },
      { en: 'Page speed', de: 'Ladezeit' },
      { en: 'Titles and meta descriptions', de: 'Titel und Meta-Beschreibungen' },
      { en: 'Heading and content structure', de: 'Überschriften- und Inhaltsstruktur' },
      { en: 'Internal linking', de: 'Interne Verlinkung' },
      {
        en: '[Your backlink profile next to your competitors](/articles/why-i-did-not-disavow-1863-spam-domains/)',
        de: '[Ihr Backlink-Profil im Vergleich zu Ihren Wettbewerbern](/articles/why-i-did-not-disavow-1863-spam-domains/)',
      },
    ],
    stepsTitle: { en: 'How it works', de: 'So läuft es ab' },
    steps: [],
    proofTitle: { en: 'From a past audit', de: 'Aus einem früheren Audit' },
    proof: { en: '', de: '' },
    cases: ['technical-seo-home-buyer'],
    review: 0,
    faq: [
      {
        q: { en: 'How much does an SEO audit cost?', de: 'Was kostet ein SEO-Audit?' },
        a: {
          en: `$${audit.publicPrice} for a public audit and $${audit.privatePrice} for a private one. You pay once, for one website. Both include the same five slides and the action plan. There is no subscription, and no obligation to hire me for the fixes.`,
          de: `${audit.publicPrice} $ für die öffentliche und ${audit.privatePrice} $ für die private Variante. Sie zahlen einmal, für eine Website. Beide enthalten dieselben fünf Folien und den Maßnahmenplan. Es gibt kein Abo und keine Verpflichtung, mich mit den Korrekturen zu beauftragen.`,
        },
      },
      {
        q: { en: 'How many pages does the audit cover?', de: 'Wie viele Seiten umfasst das Audit?' },
        a: {
          en: `I check up to ${audit.pages} pages by hand on the live site. The Ahrefs crawl looks at the site as a whole, so problems that affect many pages show up too. If your site is larger, tell me in the order form which pages matter most, and I start with those.`,
          de: `Ich prüfe bis zu ${audit.pages} Seiten von Hand auf der Live-Website. Der Ahrefs-Crawl betrachtet die Website als Ganzes, daher werden auch Probleme sichtbar, die viele Seiten betreffen. Ist Ihre Website größer, nennen Sie mir im Bestellformular die wichtigsten Seiten, und ich beginne mit diesen.`,
        },
      },
      {
        q: { en: 'When do I get the audit?', de: 'Wann erhalte ich das Audit?' },
        a: {
          en: `Within ${audit.hours} hours of my confirmation email.`,
          de: `Innerhalb von ${audit.hours} Stunden nach meiner Bestätigungs-E-Mail.`,
        },
      },
      {
        q: { en: 'What do you need from me?', de: 'Was brauchen Sie von mir?' },
        a: {
          en: 'Your website address. Access to Google Search Console helps, but it is not required: the audit is built from Ahrefs data and live page checks.',
          de: 'Die Adresse Ihrer Website. Zugriff auf die Google Search Console hilft, ist aber nicht nötig: Das Audit entsteht aus Ahrefs-Daten und Prüfungen der Live-Seiten.',
        },
      },
      {
        q: { en: 'What is the difference between public and private?', de: 'Worin unterscheiden sich öffentlich und privat?' },
        a: {
          en: 'The audit itself is the same. With the public option I may publish it on this site as an example, with a link to your website. With the private option it stays between us.',
          de: 'Das Audit selbst ist dasselbe. Bei der öffentlichen Variante darf ich es als Beispiel auf dieser Website veröffentlichen, mit einem Link zu Ihrer Website. Bei der privaten Variante bleibt es zwischen uns.',
        },
      },
      {
        q: { en: 'Is this an automated report?', de: 'Ist das ein automatischer Bericht?' },
        a: {
          en: 'No. The numbers come from Ahrefs, and I check the findings by hand on your live pages. You get five slides with my reading of them, not a tool export.',
          de: 'Nein. Die Zahlen stammen aus Ahrefs, die Befunde prüfe ich von Hand auf Ihren Live-Seiten. Sie erhalten fünf Folien mit meiner Einschätzung, keinen Export aus einem Tool.',
        },
      },
      {
        q: { en: 'What happens after the audit?', de: 'Was passiert nach dem Audit?' },
        a: {
          en: 'That is up to you. You can fix the items yourself, pass them to your developer, or hire me to do the work. There is no obligation.',
          de: 'Das entscheiden Sie. Sie können die Punkte selbst umsetzen, an Ihren Entwickler geben oder mich damit beauftragen. Es gibt keine Verpflichtung.',
        },
      },
      {
        q: { en: 'How do I pay?', de: 'Wie bezahle ich?' },
        a: {
          en: 'No payment is taken on this page. I confirm your order by email and send the payment details with it.',
          de: 'Auf dieser Seite wird nichts bezahlt. Ich bestätige Ihre Bestellung per E-Mail und sende die Zahlungsdetails mit.',
        },
      },
    ],
    ctaTitle: { en: 'Send me your website.', de: 'Senden Sie mir Ihre Website.' },
    ctaText: {
      en: `I send your audit within ${audit.hours} hours of my confirmation email.`,
      de: `Sie erhalten Ihr Audit innerhalb von ${audit.hours} Stunden nach meiner Bestätigungs-E-Mail.`,
    },
  },
  {
    key: 'technical',
    slug: { en: 'technical-seo', de: 'technisches-seo' },
    name: { en: 'Technical SEO', de: 'Technisches SEO' },
    card: {
      en: 'Audits in Ahrefs, crawl and indexing checks, broken links, redirects and tracking. Every fix is verified with a new crawl.',
      de: 'Audits in Ahrefs, Crawling und Indexierung, defekte Links, Weiterleitungen und Tracking. Jede Korrektur wird mit einem neuen Crawl geprüft.',
    },
    seoTitle: {
      en: 'Technical SEO Consultant for SaaS and B2B Sites | Enis Azemi',
      de: 'Technisches SEO vom Freelancer für SaaS und B2B | Enis Azemi',
    },
    seoDesc: {
      en: 'Freelance technical SEO: audits in Ahrefs and Search Console, crawl and indexing fixes, redirects, schema and tracking. Every fix is verified with a new crawl.',
      de: 'Technisches SEO vom Freelancer: Audits in Ahrefs und Search Console, Crawling und Indexierung, Weiterleitungen und Tracking. Jede Korrektur per Crawl geprüft.',
    },
    kicker: { en: 'Freelance technical SEO consultant', de: 'Freelancer für technisches SEO' },
    h1: { en: 'Find what blocks your pages. Fix it. Verify it.', de: 'Finden, was Ihre Seiten bremst. Beheben. Nachprüfen.' },
    lead: {
      en: 'I audit your site in Ahrefs and Google Search Console, check each finding by hand on the live pages, and agree a prioritized plan with you before anything changes. Every fix is verified with a new crawl.',
      de: 'Ich prüfe Ihre Website in Ahrefs und der Google Search Console, kontrolliere jeden Befund von Hand auf den Live-Seiten und stimme einen priorisierten Plan mit Ihnen ab, bevor sich etwas ändert. Jede Korrektur wird mit einem neuen Crawl geprüft.',
    },
    stats: [
      { value: '86 → 100', label: { en: 'Ahrefs Health Score', de: 'Ahrefs Health Score' } },
      { value: '63 → 1', label: { en: 'pages with errors', de: 'Seiten mit Fehlern' } },
      { value: '30', label: { en: 'days, on a site with 200+ pages', de: 'Tage, bei über 200 Seiten' } },
    ],
    getTitle: { en: 'What the work covers', de: 'Was die Arbeit umfasst' },
    get: [
      {
        en: 'A full crawl in Ahrefs Site Audit, with every finding checked by hand on the live page',
        de: 'Ein vollständiger Crawl in Ahrefs Site Audit, jeder Befund von Hand auf der Live-Seite geprüft',
      },
      {
        en: 'Crawling and indexing: what Google can reach, what it indexes and what it leaves out',
        de: 'Crawling und Indexierung: was Google erreicht, was es indexiert und was es auslässt',
      },
      { en: 'Broken links, redirects and 301 setup', de: 'Defekte Links, Weiterleitungen und 301-Redirects' },
      {
        en: 'Titles, meta descriptions, H1s and [schema markup](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)',
        de: 'Titel, Meta-Beschreibungen, H1 und Schema-Markup',
      },
      { en: 'A page speed review', de: 'Eine Analyse der Ladezeit' },
      { en: 'GA4 conversion tracking, tested on the live site', de: 'GA4-Conversion-Tracking, auf der Live-Website getestet' },
      {
        en: 'A prioritized action plan, agreed with you before any change is made',
        de: 'Ein priorisierter Maßnahmenplan, vor jeder Änderung mit Ihnen abgestimmt',
      },
    ],
    stepsTitle: { en: 'How it works', de: 'So läuft es ab' },
    steps: [
      {
        title: { en: 'Audit', de: 'Audit' },
        text: {
          en: 'I crawl the site in Ahrefs Site Audit, read Google Search Console and check the findings by hand. You get a prioritized list, not a raw export.',
          de: 'Ich crawle die Website in Ahrefs Site Audit, werte die Google Search Console aus und prüfe die Befunde von Hand. Sie erhalten eine priorisierte Liste, keinen Rohdaten-Export.',
        },
      },
      {
        title: { en: 'Plan', de: 'Plan' },
        text: {
          en: 'You get a prioritized action plan. Nothing changes on your site until you approve it.',
          de: 'Sie erhalten einen priorisierten Maßnahmenplan. An Ihrer Website ändert sich nichts, bevor Sie ihn freigegeben haben.',
        },
      },
      {
        title: { en: 'Fix', de: 'Umsetzung' },
        text: {
          en: 'I make the changes where I have access, or work through them with your developer.',
          de: 'Ich setze die Änderungen um, wo ich Zugriff habe, oder gehe sie mit Ihrem Entwickler durch.',
        },
      },
      {
        title: { en: 'Verify', de: 'Kontrolle' },
        text: {
          en: 'After each round of fixes I run a new crawl. A fix only counts when the crawl confirms it.',
          de: 'Nach jeder Runde starte ich einen neuen Crawl. Eine Korrektur zählt erst, wenn der Crawl sie bestätigt.',
        },
      },
    ],
    proofTitle: { en: 'What it looked like on a real site', de: 'So sah es bei einer echten Website aus' },
    proof: {
      en: 'A cash home buyer site in Houston with more than 200 pages went from a Health Score of 86 to 100 in 30 days, and pages with errors went from 63 to 1. A theme change in the middle of the project dropped the score to 28. I listed every regression for the developer, and the score was back at 98 two days later.',
      de: 'Die Website eines Immobilienankäufers in Houston mit über 200 Seiten stieg in 30 Tagen von einem Health Score von 86 auf 100, die Zahl der Seiten mit Fehlern sank von 63 auf 1. Ein Theme-Wechsel mitten im Projekt ließ den Wert auf 28 fallen. Ich habe dem Entwickler jede Regression aufgelistet, zwei Tage später stand der Wert wieder bei 98.',
    },
    cases: ['technical-seo-home-buyer'],
    review: 0,
    extra: {
      title: { en: 'What technical SEO does not do', de: 'Was technisches SEO nicht leistet' },
      text: [
        {
          en: 'Technical fixes remove what holds a site back. They do not replace content and links.',
          de: 'Technische Korrekturen beseitigen, was eine Website bremst. Inhalte und Links ersetzen sie nicht.',
        },
        {
          en: 'On the project above the Health Score reached 100, and rankings had not moved after 30 days, because most pages were [near-duplicates that Google chose not to index](/articles/crawled-not-indexed-ten-page-test/). The audit found that too, and the roadmap I delivered starts there.',
          de: 'Im Projekt oben erreichte der Health Score 100, und die Rankings hatten sich nach 30 Tagen nicht bewegt, weil die meisten Seiten [Beinahe-Duplikate waren, die Google nicht indexiert hat](/articles/crawled-not-indexed-ten-page-test/). Auch das hat das Audit gezeigt, und die Roadmap, die ich übergeben habe, setzt dort an.',
        },
      ],
    },
    faq: [
      {
        q: { en: 'Do you make the changes yourself?', de: 'Setzen Sie die Änderungen selbst um?' },
        a: {
          en: 'Yes, where I have access to the site. On the project above I fixed the broken internal links and rewrote the titles, meta descriptions and H1s myself, and set up the 301 redirects together with the site developer.',
          de: 'Ja, wo ich Zugriff auf die Website habe. Im Projekt oben habe ich die defekten internen Links behoben und Titel, Meta-Beschreibungen und H1 selbst überarbeitet. Die 301-Weiterleitungen habe ich gemeinsam mit dem Entwickler der Website eingerichtet.',
        },
      },
      {
        q: { en: 'What is the Ahrefs Health Score?', de: 'Was ist der Ahrefs Health Score?' },
        a: {
          en: 'It is [the share of crawled internal pages that have no errors](https://help.ahrefs.com/en/articles/1424673-what-is-health-score-and-how-is-it-calculated-in-ahrefs-site-audit). A score of 100 means Ahrefs found no errors on any internal page. It does not measure rankings or traffic.',
          de: 'Der Anteil der gecrawlten internen Seiten ohne Fehler. Ein Wert von 100 bedeutet, dass Ahrefs auf keiner internen Seite einen Fehler gefunden hat. Rankings oder Traffic misst der Wert nicht.',
        },
      },
      {
        q: { en: 'Will technical fixes alone raise my rankings?', de: 'Verbessern technische Korrekturen allein meine Rankings?' },
        a: {
          en: 'Not always. They remove what blocks your pages, and that is the first step. Whether rankings follow depends on your content and your links, so the audit covers those as well.',
          de: 'Nicht immer. Sie beseitigen, was Ihre Seiten blockiert, und das ist der erste Schritt. Ob die Rankings folgen, hängt von Ihren Inhalten und Ihren Links ab. Deshalb deckt das Audit auch diese ab.',
        },
      },
      {
        q: { en: 'Do you need access to my site?', de: 'Brauchen Sie Zugriff auf meine Website?' },
        a: {
          en: 'For the audit, no: Ahrefs and the live pages are enough. Read access to Google Search Console helps. To make the changes I need access to the CMS, or a developer on your side who applies them.',
          de: 'Für das Audit nicht: Ahrefs und die Live-Seiten genügen. Lesezugriff auf die Google Search Console hilft. Für die Umsetzung brauche ich Zugriff auf das CMS oder einen Entwickler auf Ihrer Seite, der die Änderungen einspielt.',
        },
      },
    ],
    ctaTitle: { en: 'Want to know what blocks your site?', de: 'Möchten Sie wissen, was Ihre Website bremst?' },
    ctaText: {
      en: 'Send me your website, or start with the fixed-price audit.',
      de: 'Senden Sie mir Ihre Website, oder beginnen Sie mit dem Audit zum Festpreis.',
    },
  },
  {
    key: 'onpage',
    slug: { en: 'on-page-seo', de: 'onpage-seo' },
    name: { en: 'On-page SEO', de: 'On-Page-SEO' },
    card: {
      en: 'Keyword research and mapping, title and meta description rewrites, headings, content structure and internal links.',
      de: 'Keyword-Recherche und Keyword-Mapping, neue Titel und Meta-Beschreibungen, Überschriften, Inhaltsstruktur und interne Links.',
    },
    seoTitle: {
      en: 'On-Page SEO Services for SaaS and B2B Sites | Enis Azemi',
      de: 'On-Page-SEO für SaaS- und B2B-Websites | Enis Azemi',
    },
    seoDesc: {
      en: 'Freelance on-page SEO: keyword research and mapping, title and meta description rewrites, headings and internal links. You approve every change.',
      de: 'On-Page-SEO vom Freelancer: Keyword-Recherche und Mapping, Titel und Meta-Beschreibungen, Überschriften und interne Links. Sie geben jede Änderung frei.',
    },
    kicker: { en: 'On-page SEO services', de: 'On-Page-SEO' },
    h1: { en: 'One search, one page, one clear answer.', de: 'Eine Suche, eine Seite, eine klare Antwort.' },
    lead: {
      en: 'I map each keyword to one page, then rewrite titles, meta descriptions and headings, and plan the content structure and internal links. You approve the wording before it goes live.',
      de: 'Ich ordne jedem Keyword eine Seite zu, überarbeite Titel, Meta-Beschreibungen und Überschriften und plane Inhaltsstruktur und interne Links. Sie geben die Formulierungen frei, bevor sie live gehen.',
    },
    getTitle: { en: 'What you get', de: 'Was Sie erhalten' },
    get: [
      { en: 'Keyword research and a keyword map: one main topic per page', de: 'Keyword-Recherche und ein Keyword-Mapping: ein Hauptthema pro Seite' },
      {
        en: 'Title and meta description rewrites ([Google on title links](https://developers.google.com/search/docs/appearance/title-link))',
        de: 'Neue Titel und Meta-Beschreibungen',
      },
      { en: 'H1 and heading structure for each page', de: 'H1 und Überschriftenstruktur für jede Seite' },
      { en: 'Content structure recommendations for each page', de: 'Empfehlungen zur Inhaltsstruktur jeder Seite' },
      { en: 'An internal linking plan', de: 'Ein Plan für die interne Verlinkung' },
      { en: 'Schema markup where it fits the page', de: 'Schema-Markup, wo es zur Seite passt' },
      { en: 'Every proposed change listed in your sheet, for your approval', de: 'Jede vorgeschlagene Änderung in Ihrer Tabelle, zur Freigabe' },
    ],
    stepsTitle: { en: 'How it works', de: 'So läuft es ab' },
    steps: [
      {
        title: { en: 'Research', de: 'Recherche' },
        text: {
          en: 'Keyword and competitor research in Ahrefs: what your pages rank for today, what competitors rank for, and where the gaps are.',
          de: 'Keyword- und Wettbewerbsrecherche in Ahrefs: wofür Ihre Seiten heute ranken, wofür Ihre Wettbewerber ranken und wo die Lücken liegen.',
        },
      },
      {
        title: { en: 'Map', de: 'Mapping' },
        text: {
          en: 'Each keyword gets one page. [Pages that compete with each other](/articles/crawled-not-indexed-ten-page-test/) for the same search are sorted out here.',
          de: 'Jedes Keyword erhält eine Seite. [Seiten, die sich bei derselben Suche gegenseitig Konkurrenz machen](/articles/crawled-not-indexed-ten-page-test/), werden hier geordnet.',
        },
      },
      {
        title: { en: 'Rewrite', de: 'Überarbeitung' },
        text: {
          en: 'New titles, meta descriptions and headings, plus a structure and internal links for each page. You approve the wording first.',
          de: 'Neue Titel, Meta-Beschreibungen und Überschriften, dazu Struktur und interne Links für jede Seite. Sie geben die Formulierungen vorher frei.',
        },
      },
      {
        title: { en: 'Log', de: 'Dokumentation' },
        text: {
          en: 'Each page change lands in your sheet, and you get a weekly update.',
          de: 'Jede Seitenänderung landet in Ihrer Tabelle, dazu erhalten Sie ein wöchentliches Update.',
        },
      },
    ],
    proofTitle: { en: 'From past projects', de: 'Aus früheren Projekten' },
    proof: {
      en: 'On a cash home buyer site with more than 200 pages, I rewrote titles, meta descriptions and H1s after the owner approved the new wording, and added schema. For an enterprise software company I worked from a keyword map of about 250 terms.',
      de: 'Bei der Website eines Immobilienankäufers mit über 200 Seiten habe ich Titel, Meta-Beschreibungen und H1 überarbeitet, nachdem der Inhaber die neuen Formulierungen freigegeben hatte, und Schema ergänzt. Für ein Unternehmen aus dem Bereich Unternehmenssoftware habe ich mit einem Keyword-Mapping von rund 250 Begriffen gearbeitet.',
    },
    cases: ['technical-seo-home-buyer', 'enterprise-software'],
    review: 0,
    faq: [
      {
        q: { en: 'Do you change pages without asking?', de: 'Ändern Sie Seiten, ohne zu fragen?' },
        a: {
          en: 'No. You see the proposed wording first and approve it. Nothing goes live before that.',
          de: 'Nein. Sie sehen die vorgeschlagenen Formulierungen zuerst und geben sie frei. Vorher geht nichts live.',
        },
      },
      {
        q: { en: 'How do you pick keywords?', de: 'Wie wählen Sie Keywords aus?' },
        a: {
          en: 'From Ahrefs data: search volume, difficulty, what the page already ranks for and what competitors rank for. Then I match each keyword to the page that can answer it best.',
          de: 'Anhand von Ahrefs-Daten: Suchvolumen, Schwierigkeit, bestehende Rankings der Seite und Rankings der Wettbewerber. Danach ordne ich jedes Keyword der Seite zu, die es am besten beantwortet.',
        },
      },
      {
        q: { en: 'Can I book on-page SEO without link building?', de: 'Kann ich On-Page-SEO ohne Linkaufbau buchen?' },
        a: {
          en: 'Yes. You can book one part or the full package. Most projects start with an audit, so the work goes where it will move rankings most.',
          de: 'Ja. Sie können einzelne Teile oder das Gesamtpaket buchen. Die meisten Projekte beginnen mit einem Audit, damit die Arbeit dort ansetzt, wo sie die Rankings am stärksten bewegt.',
        },
      },
    ],
    ctaTitle: { en: 'Not sure which pages need work?', de: 'Nicht sicher, welche Seiten Arbeit brauchen?' },
    ctaText: {
      en: 'Send me your website, or start with the fixed-price audit.',
      de: 'Senden Sie mir Ihre Website, oder beginnen Sie mit dem Audit zum Festpreis.',
    },
  },
  {
    key: 'links',
    slug: { en: 'link-building', de: 'linkaufbau' },
    name: { en: 'Link building', de: 'Linkaufbau' },
    card: {
      en: 'Guest posts, link insertions, resource pages, expert quotes and digital PR. You approve every site, and every link is logged.',
      de: 'Gastbeiträge, Link-Platzierungen, Ressourcenseiten, Expertenzitate und digitale PR. Sie geben jede Website frei, jeder Link wird dokumentiert.',
    },
    seoTitle: {
      en: 'Link Building Services for SaaS, B2B and Agencies | Enis Azemi',
      de: 'Linkaufbau für SaaS, B2B und Agenturen | Enis Azemi',
    },
    seoDesc: {
      en: 'Manual link building by one specialist: guest posts, link insertions, resource pages and digital PR. You approve every site, and every link is logged.',
      de: 'Manueller Linkaufbau aus einer Hand: Gastbeiträge, Link-Platzierungen und digitale PR. Sie geben jede Website frei, jeder Link wird dokumentiert.',
    },
    kicker: { en: 'Link building services', de: 'Linkaufbau (Linkbuilding)' },
    h1: { en: 'Links from real sites, approved by you first.', de: 'Links von echten Websites, vorher von Ihnen freigegeben.' },
    lead: {
      en: 'Manual outreach to real editors, in English and German. I check every prospect in Ahrefs, you approve the list, and every pitch and live link lands in a sheet you can open at any time.',
      de: 'Manuelles Outreach an echte Redakteure, auf Englisch und Deutsch. Ich prüfe jede Zielseite in Ahrefs, Sie geben die Liste frei, und jede Anfrage und jeder Live-Link landet in einer Tabelle, die Sie jederzeit öffnen können.',
    },
    stats: [
      { value: '526', label: { en: 'links placed from 2022 to 2024', de: 'platzierte Links von 2022 bis 2024' } },
      { value: '243', label: { en: 'of them on sites rated DR 50 or higher', de: 'davon auf Websites mit DR 50 oder höher' } },
      { value: '12 → 59', label: { en: 'Domain Rating for a SaaS tool in 13 months', de: 'Domain Rating eines SaaS-Tools in 13 Monaten' } },
    ],
    getTitle: { en: 'What I build', de: 'Was ich aufbaue' },
    get: [
      { en: 'Guest posts on sites in your niche', de: 'Gastbeiträge auf Websites Ihrer Nische' },
      { en: 'Link insertions in existing articles (niche edits)', de: 'Link-Platzierungen in bestehenden Artikeln (Niche Edits)' },
      { en: 'Resource page links and broken link building', de: 'Links von Ressourcenseiten und Broken-Link-Building' },
      { en: 'Expert quote placements and digital PR', de: 'Expertenzitate und digitale PR' },
      {
        en: '[Local citations and business profiles](/work/western-pavers-amaalah/)',
        de: '[Lokale Verzeichniseinträge und Unternehmensprofile](/work/western-pavers-amaalah/)',
      },
      {
        en: 'A shared Google Sheet with every prospect, pitch, anchor, target page and DR',
        de: 'Eine geteilte Google-Tabelle mit jeder Zielseite, jeder Anfrage, Ankertext, Zielseite und DR',
      },
    ],
    stepsTitle: { en: 'How it works', de: 'So läuft es ab' },
    steps: [
      {
        title: { en: 'Prospect', de: 'Recherche' },
        text: {
          en: 'I build a list of sites in your niche and check each one in Ahrefs for real traffic, relevance and a clean link profile.',
          de: 'Ich stelle eine Liste von Websites Ihrer Nische zusammen und prüfe jede in Ahrefs auf echten Traffic, Relevanz und ein sauberes Linkprofil.',
        },
      },
      {
        title: { en: 'Approve', de: 'Freigabe' },
        text: {
          en: 'You approve the target sites before outreach starts.',
          de: 'Sie geben die Zielseiten frei, bevor das Outreach beginnt.',
        },
      },
      {
        title: { en: 'Pitch', de: 'Anfrage' },
        text: {
          en: 'I write to editors personally, with a sentence that fits the article and an anchor that matches your target page.',
          de: 'Ich schreibe Redakteure persönlich an, mit einem Satz, der zum Artikel passt, und einem Ankertext, der zu Ihrer Zielseite passt.',
        },
      },
      {
        title: { en: 'Log', de: 'Dokumentation' },
        text: {
          en: 'Every live link goes into your sheet with its anchor, target page and DR, and you get a weekly update.',
          de: 'Jeder Live-Link kommt mit Ankertext, Zielseite und DR in Ihre Tabelle, dazu erhalten Sie ein wöchentliches Update.',
        },
      },
    ],
    proofTitle: { en: 'Results from past campaigns', de: 'Ergebnisse aus früheren Kampagnen' },
    proof: {
      en: 'A QR code SaaS tool went [from Domain Rating 12 to 59 in 13 months](/articles/dr-12-to-59-saas-link-building/) with 23+ links. An enterprise software company got 13 dofollow links, 11 of them on DR 68+ sites.',
      de: 'Ein QR-Code-SaaS-Tool stieg mit 23+ Links [in 13 Monaten von Domain Rating 12 auf 59](/articles/dr-12-to-59-saas-link-building/). Ein Unternehmen aus dem Bereich Unternehmenssoftware erhielt 13 Dofollow-Links, 11 davon auf Websites mit DR 68+.',
    },
    cases: ['qr-code-saas', 'enterprise-software', 'wow-remote-teams'],
    review: 1,
    extra: {
      title: { en: 'Link building for agencies', de: 'Linkaufbau für Agenturen' },
      text: [
        {
          en: 'I work with agencies that manage client accounts, from a few links a month to campaigns across several sites. If you need [white label link building](/articles/white-label-link-building/), I work in the background: you keep the client relationship, and I deliver the links and the log.',
          de: 'Ich arbeite mit Agenturen, die Kundenkonten betreuen, von wenigen Links im Monat bis zu Kampagnen über mehrere Websites. Wenn Sie White-Label-Linkaufbau brauchen, arbeite ich im Hintergrund: Die Kundenbeziehung bleibt bei Ihnen, ich liefere die Links und die Dokumentation.',
        },
        {
          en: '[Flying Cat Marketing, a B2B SaaS SEO agency](/work/flying-cat-marketing/), set a monthly link quota for one of its own pages. I delivered 14 live links in two months, with every target approved before outreach.',
          de: '[Flying Cat Marketing, eine B2B-SaaS-SEO-Agentur](/work/flying-cat-marketing/), hat ein monatliches Link-Kontingent für eine ihrer eigenen Seiten vorgegeben. Ich habe in zwei Monaten 14 Live-Links geliefert, jede Zielseite wurde vor dem Outreach freigegeben.',
        },
      ],
    },
    faq: [
      {
        q: { en: 'What kind of links do you build?', de: 'Welche Arten von Links bauen Sie auf?' },
        a: {
          en: 'Guest posts, niche edits (link insertions in existing articles), resource page links, broken link building, expert quote placements, [local citations](/articles/seo-directories-tested/) and digital PR. Which mix fits depends on your niche and your target pages.',
          de: 'Gastbeiträge, Niche Edits (Link-Platzierungen in bestehenden Artikeln), Links von Ressourcenseiten, Broken-Link-Building, Expertenzitate, [lokale Verzeichniseinträge](/de/artikel/seo-verzeichnisse-test/) und digitale PR. Welche Mischung passt, hängt von Ihrer Nische und Ihren Zielseiten ab.',
        },
      },
      {
        q: { en: 'Do you use PBNs or link farms?', de: 'Nutzen Sie PBNs oder Linkfarmen?' },
        a: {
          en: 'No. Every link comes from manual outreach to a real site with real traffic. If a site would not pass my own Ahrefs check for traffic, relevance and a clean link profile, it does not get pitched. Links built only to manipulate rankings are what Google calls [link spam](https://developers.google.com/search/docs/essentials/spam-policies#link-spam).',
          de: 'Nein. Jeder Link entsteht durch manuelles Outreach an eine echte Website mit echtem Traffic. Besteht eine Website meine Ahrefs-Prüfung auf Traffic, Relevanz und ein sauberes Linkprofil nicht, wird sie nicht angeschrieben.',
        },
      },
      {
        q: { en: 'How do I know what I am paying for?', de: 'Woher weiß ich, wofür ich bezahle?' },
        a: {
          en: 'You approve the target sites before outreach starts. Every prospect, pitch and live link is logged in a shared Google Sheet with its anchor, target page and DR, and you get a weekly update. To compare prices, see [what ten link building packages cost](/articles/link-building-packages-compared/).',
          de: 'Sie geben die Zielseiten frei, bevor das Outreach beginnt. Jede Zielseite, jede Anfrage und jeder Live-Link wird mit Ankertext, Zielseite und DR in einer geteilten Google-Tabelle dokumentiert, dazu erhalten Sie ein wöchentliches Update. Zum Vergleich: [was zehn Linkaufbau-Pakete kosten (EN)](/articles/link-building-packages-compared/).',
        },
      },
      {
        q: { en: 'How long until I see results?', de: 'Wie lange dauert es, bis Ergebnisse sichtbar sind?' },
        a: {
          en: 'It depends on your niche and where the site starts. In past campaigns, a new domain went from DR 0 to 15 in one month, an established site [from DR 43 to 50 in four months](/work/kiss-me-in-paris/), and a SaaS tool from DR 12 to 59 in 13 months. How many links one page needs depends on the search: I [counted the links behind 217 ranking pages](/articles/how-many-backlinks-do-i-need/).',
          de: 'Das hängt von Ihrer Nische und dem Ausgangspunkt der Website ab. In früheren Kampagnen stieg eine neue Domain in einem Monat von DR 0 auf 15, eine etablierte Website [in vier Monaten von DR 43 auf 50](/work/kiss-me-in-paris/) und ein SaaS-Tool in 13 Monaten von DR 12 auf 59. Wie viele Links eine Seite braucht, hängt von der Suchanfrage ab: Ich habe [die Links von 217 rankenden Seiten gezählt (EN)](/articles/how-many-backlinks-do-i-need/).',
        },
      },
    ],
    ctaTitle: { en: 'Stop renting authority. Start earning it.', de: 'Autorität nicht mieten. Verdienen.' },
    ctaText: {
      en: 'Send me your website and your target pages. I will reply with the first sites I would pitch.',
      de: 'Senden Sie mir Ihre Website und Ihre Zielseiten. Ich antworte mit den ersten Websites, die ich anschreiben würde.',
    },
  },
  {
    key: 'german',
    slug: { en: 'german-link-building', de: 'linkaufbau-dach' },
    name: { en: 'German link building', de: 'Linkaufbau im DACH-Raum' },
    card: {
      en: 'Outreach written in German for Germany, Austria and Switzerland. Prospects checked in Ahrefs and approved by you.',
      de: 'Outreach auf Deutsch für Deutschland, Österreich und die Schweiz. Zielseiten in Ahrefs geprüft und von Ihnen freigegeben.',
    },
    seoTitle: {
      en: 'German Link Building: DACH Outreach in German | Enis Azemi',
      de: 'Linkbuilding im DACH-Raum: Outreach auf Deutsch | Enis Azemi',
    },
    seoDesc: {
      en: 'Link building for Germany, Austria and Switzerland. Outreach written in German, prospects checked in Ahrefs and approved by you, every link logged.',
      de: 'Linkaufbau im DACH-Raum vom Freelancer: Outreach auf Deutsch, Zielseiten in Ahrefs geprüft und von Ihnen freigegeben, jeder Link dokumentiert.',
    },
    kicker: { en: 'German link building', de: 'Linkbuilding im DACH-Raum' },
    h1: {
      en: 'Links from German-language sites, pitched in German.',
      de: 'Links von deutschsprachigen Websites, auf Deutsch angefragt.',
    },
    lead: {
      en: 'I run outreach in German for the DACH market: Germany, Austria and Switzerland. You approve the target sites, and every pitch and live link is logged in a shared sheet.',
      de: 'Ich führe Outreach auf Deutsch für den DACH-Raum durch: Deutschland, Österreich und die Schweiz. Sie geben die Zielseiten frei, und jede Anfrage und jeder Live-Link wird in einer geteilten Tabelle dokumentiert.',
    },
    getTitle: { en: 'What you get', de: 'Was Sie erhalten' },
    get: [
      {
        en: 'Prospect lists of German-language sites, checked in Ahrefs for traffic, relevance and a clean link profile',
        de: 'Listen deutschsprachiger Websites, in Ahrefs auf Traffic, Relevanz und ein sauberes Linkprofil geprüft',
      },
      { en: 'Pitches written in German', de: 'Anfragen auf Deutsch' },
      { en: 'Guest posts and link insertions on German-language sites', de: 'Gastbeiträge und Link-Platzierungen auf deutschsprachigen Websites' },
      { en: 'Anchors and target pages matched to your German pages', de: 'Ankertexte und Zielseiten passend zu Ihren deutschen Seiten' },
      { en: 'The same shared sheet and weekly update as every other campaign', de: 'Dieselbe geteilte Tabelle und dasselbe wöchentliche Update wie bei jeder anderen Kampagne' },
    ],
    stepsTitle: { en: 'How it works', de: 'So läuft es ab' },
    steps: [
      {
        title: { en: 'Prospect', de: 'Recherche' },
        text: {
          en: 'I find German-language sites in your niche and check each one in Ahrefs.',
          de: 'Ich suche deutschsprachige Websites Ihrer Nische und prüfe jede in Ahrefs.',
        },
      },
      {
        title: { en: 'Approve', de: 'Freigabe' },
        text: { en: 'You approve the list before outreach starts.', de: 'Sie geben die Liste frei, bevor das Outreach beginnt.' },
      },
      {
        title: { en: 'Pitch', de: 'Anfrage' },
        text: {
          en: 'I write to the editor in German. Most German sites name a responsible contact in their [Impressum](https://www.gesetze-im-internet.de/ddg/__5.html), and that is where I start.',
          de: 'Ich schreibe die Redaktion auf Deutsch an. Die meisten deutschen Websites nennen im [Impressum](https://www.gesetze-im-internet.de/ddg/__5.html) eine verantwortliche Person, und dort beginne ich.',
        },
      },
      {
        title: { en: 'Log', de: 'Dokumentation' },
        text: {
          en: 'Every pitch and live link is logged, and you get a weekly update.',
          de: 'Jede Anfrage und jeder Live-Link wird dokumentiert, dazu erhalten Sie ein wöchentliches Update.',
        },
      },
    ],
    proofTitle: { en: 'From a past contract', de: 'Aus einem früheren Auftrag' },
    proof: {
      en: 'In 2026 a B2B SEO agency hired me to set up its German-speaking outreach. Their feedback on Upwork is below.',
      de: '2026 hat mich eine B2B-SEO-Agentur beauftragt, ihr deutschsprachiges Outreach aufzubauen. Ihr Feedback auf Upwork steht unten.',
    },
    cases: [],
    review: 3,
    faq: [
      {
        q: { en: 'Which countries do you cover?', de: 'Welche Länder decken Sie ab?' },
        a: {
          en: 'Germany, Austria and Switzerland. The outreach is written in German.',
          de: 'Deutschland, Österreich und die Schweiz. Das Outreach erfolgt auf Deutsch.',
        },
      },
      {
        q: { en: 'Do you run the German outreach yourself?', de: 'Führen Sie das deutsche Outreach selbst durch?' },
        a: {
          en: 'Yes. I run the outreach myself, in English and German.',
          de: 'Ja. Ich führe das Outreach selbst durch, auf Englisch und Deutsch.',
        },
      },
      {
        q: { en: 'Can one campaign cover German and English pages?', de: 'Kann eine Kampagne deutsche und englische Seiten abdecken?' },
        a: {
          en: 'Yes. I run outreach in both languages, so one campaign can cover your German and your English pages.',
          de: 'Ja. Ich führe Outreach in beiden Sprachen durch, eine Kampagne kann also Ihre deutschen und Ihre englischen Seiten abdecken.',
        },
      },
    ],
    ctaTitle: { en: 'Need links in the German market?', de: 'Sie brauchen Links im deutschsprachigen Markt?' },
    ctaText: {
      en: 'Send me your website and your German target pages.',
      de: 'Senden Sie mir Ihre Website und Ihre deutschen Zielseiten.',
    },
  },
];

export const serviceByKey = (key: Service['key']) => services.find((s) => s.key === key) as Service;
