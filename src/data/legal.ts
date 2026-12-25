// Privacy page and legal notice (Impressum), in English and German.
// These describe what the site actually does. Update them when a service changes (hosting, forms, analytics).
import { person, addressLine, type Lang } from './site';

export const legalPaths = {
  privacy: { en: '/privacy/', de: '/de/datenschutz/' },
  notice: { en: '/legal-notice/', de: '/de/impressum/' },
} as const;

export const legalUpdated = { en: '25 December 2026', de: '25. Dezember 2026' };

interface Section { h: string; p: string[] }
interface Page { title: string; seoTitle: string; description: string; intro: string; sections: Section[] }

export const privacy: Record<Lang, Page> = {
  en: {
    title: 'Privacy',
    seoTitle: 'Privacy | Enis Azemi',
    description: 'What data this website processes, why, and which services handle it.',
    intro: `This page explains what data this website processes, why, and who handles it. Last updated: ${legalUpdated.en}.`,
    sections: [
      {
        h: 'Who is responsible',
        p: [`${person.name}, ${addressLine}. Email: ${person.email}.`],
      },
      {
        h: 'Hosting',
        p: [
          'This website is hosted by Vercel Inc. in the United States. When you open a page, Vercel processes technical data such as your IP address, your browser type and the time of the request. This is needed to deliver the page and to keep the service secure.',
        ],
      },
      {
        h: 'Visitor statistics',
        p: [
          'I use Ahrefs Web Analytics to see how many people visit and which pages they read. It sets no cookies. According to Ahrefs, raw IP addresses are discarded and never stored, and visitors are not tracked across days.',
          'It records the page address, the referring site, browser and device type, screen size, language, and country and city.',
        ],
      },
      {
        h: 'Contact form and audit orders',
        p: [
          'When you send a form on this website, the details you enter go to Web3Forms, a service run by Web3Creative in India with infrastructure in the United States. These details are your name, your email address, your website, your message and, for an audit order, the option you chose. Web3Forms delivers them to my email inbox.',
          'According to Web3Forms, it stores submissions for up to three years by default, and may also store your IP address, your browser type, the time and the referring page.',
          'I use your details only to answer your enquiry or to deliver your audit.',
        ],
      },
      {
        h: 'Free SEO check',
        p: [
          'When you enter a website address in the free SEO check, that address is sent to a server function at Vercel. The function loads the page you entered and asks Ahrefs for the Domain Rating of the domain.',
          'I do not save the addresses you check. To prevent misuse, the function counts requests per IP address for one minute.',
        ],
      },
      {
        h: 'Email, calls and other websites',
        p: [
          'If you write to me by email, Namecheap, the provider of my domain, forwards your message to my Gmail inbox, where it is stored. The "Book a call" button opens a Google Calendar booking page, and the privacy policy of Google applies there.',
          'Links to Upwork, LinkedIn and my other profiles open those websites, which have their own privacy policies.',
        ],
      },
      {
        h: 'Cookies and fonts',
        p: [
          'This website sets no cookies and loads no advertising or social media trackers. The fonts are served from this website, not from a font service.',
        ],
      },
      {
        h: 'Your choices',
        p: [
          `You can ask me what data I hold about you, and ask me to correct or delete it. Write to ${person.email}.`,
          'If you live in the EU or the UK, you can also complain to your data protection authority.',
        ],
      },
    ],
  },
  de: {
    title: 'Datenschutz',
    seoTitle: 'Datenschutz | Enis Azemi',
    description: 'Welche Daten diese Website verarbeitet, wozu, und welche Dienste daran beteiligt sind.',
    intro: `Diese Seite erklärt, welche Daten diese Website verarbeitet, wozu, und wer daran beteiligt ist. Stand: ${legalUpdated.de}.`,
    sections: [
      {
        h: 'Verantwortlich',
        p: [`${person.name}, ${addressLine}. E-Mail: ${person.email}.`],
      },
      {
        h: 'Hosting',
        p: [
          'Diese Website wird von Vercel Inc. in den USA gehostet. Beim Aufruf einer Seite verarbeitet Vercel technische Daten wie Ihre IP-Adresse, Ihren Browsertyp und den Zeitpunkt der Anfrage. Das ist nötig, um die Seite auszuliefern und den Dienst abzusichern.',
        ],
      },
      {
        h: 'Besucherstatistik',
        p: [
          'Ich nutze Ahrefs Web Analytics, um zu sehen, wie viele Personen die Website besuchen und welche Seiten sie lesen. Der Dienst setzt keine Cookies. Nach Angaben von Ahrefs werden IP-Adressen verworfen und nie gespeichert, und Besucher werden nicht über mehrere Tage hinweg verfolgt.',
          'Erfasst werden die Adresse der Seite, die verweisende Website, Browser- und Gerätetyp, Bildschirmgröße, Sprache sowie Land und Stadt.',
        ],
      },
      {
        h: 'Kontaktformular und Audit-Bestellungen',
        p: [
          'Wenn Sie auf dieser Website ein Formular absenden, gehen Ihre Angaben an Web3Forms, einen Dienst von Web3Creative in Indien mit Infrastruktur in den USA. Das sind Ihr Name, Ihre E-Mail-Adresse, Ihre Website, Ihre Nachricht und bei einer Audit-Bestellung die gewählte Variante. Web3Forms stellt sie meinem E-Mail-Postfach zu.',
          'Nach Angaben von Web3Forms werden Einsendungen standardmäßig bis zu drei Jahre gespeichert. Dabei können auch Ihre IP-Adresse, Ihr Browsertyp, der Zeitpunkt und die verweisende Seite gespeichert werden.',
          'Ich verwende Ihre Angaben nur, um Ihre Anfrage zu beantworten oder Ihr Audit zu liefern.',
        ],
      },
      {
        h: 'Kostenloser SEO-Check',
        p: [
          'Wenn Sie im kostenlosen SEO-Check eine Website-Adresse eingeben, wird diese Adresse an eine Serverfunktion bei Vercel gesendet. Die Funktion lädt die eingegebene Seite und fragt bei Ahrefs das Domain Rating der Domain ab.',
          'Ich speichere die geprüften Adressen nicht. Zum Schutz vor Missbrauch zählt die Funktion die Anfragen pro IP-Adresse für eine Minute.',
        ],
      },
      {
        h: 'E-Mail, Gespräche und andere Websites',
        p: [
          'Wenn Sie mir eine E-Mail schreiben, leitet Namecheap, der Anbieter meiner Domain, Ihre Nachricht an mein Gmail-Postfach weiter. Dort wird sie gespeichert. Die Schaltfläche „Gespräch buchen“ öffnet eine Buchungsseite von Google Kalender, dort gilt die Datenschutzerklärung von Google.',
          'Links zu Upwork, LinkedIn und meinen anderen Profilen öffnen diese Websites, für die deren eigene Datenschutzerklärungen gelten.',
        ],
      },
      {
        h: 'Cookies und Schriften',
        p: [
          'Diese Website setzt keine Cookies und lädt keine Werbe- oder Social-Media-Tracker. Die Schriften werden von dieser Website ausgeliefert, nicht von einem Schriftendienst.',
        ],
      },
      {
        h: 'Ihre Möglichkeiten',
        p: [
          `Sie können mich fragen, welche Daten ich über Sie habe, und deren Berichtigung oder Löschung verlangen. Schreiben Sie an ${person.email}.`,
          'Wenn Sie in der EU oder im Vereinigten Königreich leben, können Sie sich außerdem bei Ihrer Datenschutzbehörde beschweren.',
        ],
      },
    ],
  },
};

export const notice: Record<Lang, { title: string; seoTitle: string; description: string; providerLabel: string; role: string; phoneLabel: string; emailLabel: string; contentLabel: string; linksTitle: string; linksText: string }> = {
  en: {
    title: 'Legal notice',
    seoTitle: 'Legal notice | Enis Azemi',
    description: 'Who runs this website and how to reach him.',
    providerLabel: 'Provider of this website',
    role: 'Freelance SEO consultant',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    contentLabel: 'Responsible for the content',
    linksTitle: 'External links',
    linksText: 'This website links to other websites. Their operators are responsible for their content.',
  },
  de: {
    title: 'Impressum',
    seoTitle: 'Impressum | Enis Azemi',
    description: 'Wer diese Website betreibt und wie Sie ihn erreichen.',
    providerLabel: 'Anbieter dieser Website',
    role: 'Freiberuflicher SEO-Berater',
    phoneLabel: 'Telefon',
    emailLabel: 'E-Mail',
    contentLabel: 'Verantwortlich für den Inhalt',
    linksTitle: 'Externe Links',
    linksText: 'Diese Website enthält Links zu anderen Websites. Für deren Inhalte sind die jeweiligen Betreiber verantwortlich.',
  },
};
