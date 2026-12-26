// Articles in German. Each one is the counterpart of an English article: `en` is its slug.
// Same structure as in articles.ts. Links to pages that exist in English only get "(EN)" by themselves.
import type { Article } from './articles';

export interface GermanArticle extends Article { en: string }

export const articlesBaseDe = '/de/artikel/';

export const articlesDe: GermanArticle[] = [
  {
    "slug": "seo-verzeichnisse-test",
    "en": "seo-directories-tested",
    "title": "90 SEO- und Firmenverzeichnisse im Test: 17 Einträge live",
    "description": "Ich wollte meine eigene Website in 90 Verzeichnisse eintragen. Nach zwei Tagen waren 17 Einträge live, 4 davon mit Follow-Link. Alle Zahlen und Kosten.",
    "date": "2026-12-26",
    "tag": "Verzeichnisse",
    "minutes": 6,
    "share": "/articles/directory-test-share-de.png",
    "caseSlug": "western-pavers-amaalah",
    "caseLabel": "Verzeichniseinträge in einem Kundenprojekt",
    "service": "links",
    "sources": [
      {
        "label": "Google Search Central: Spamrichtlinien, Linkspam",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies?hl=de#link-spam"
      },
      {
        "label": "Google Search Central: Ausgehende Links kennzeichnen",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links?hl=de"
      },
      {
        "label": "Google Unternehmensprofil-Hilfe: Tipps für ein besseres lokales Ranking",
        "url": "https://support.google.com/business/answer/7091?hl=de"
      },
      {
        "label": "Ahrefs: Domain Rating (Englisch)",
        "url": "https://ahrefs.com/blog/domain-rating/"
      }
    ],
    "lead": "Die meisten kostenlosen SEO-Verzeichnisse sind nicht kostenlos, nicht offen oder setzen keinen Follow-Link. Ich habe es bei 90 SEO- und Firmenverzeichnissen für meine eigene Website versucht. Nach zwei Tagen waren 17 Einträge live, und 4 davon haben einen Follow-Link.",
    "intro": [
      "Meine Website war neu und hatte in Ahrefs keine Backlinks. Also habe ich die Arbeit gemacht, die viele auslassen: Ich bin die Verzeichnisse einzeln durchgegangen und habe notiert, was bei jedem passiert ist.",
      "Ein KI-Assistent hat die Formulare ausgefüllt. Ich habe ihm meine Geschäftsdaten gegeben, die Passwörter gesetzt und die Roboter-Prüfungen erledigt. Alle Zahlen stammen vom 24. und 25. Dezember 2026 und gelten für einen Freelancer in New York."
    ],
    "blocks": [
      {
        "h": "Das Ergebnis nach zwei Tagen",
        "image": {
          "src": "/articles/directory-test-results-de", "width": 2000, "height": 998, "phone": { "width": 1120, "height": 1280 },
          "alt": "Balkendiagramm der 90 Verzeichnisse nach Status: 17 live, 15 warten auf deren Prüfung, 24 warten auf mich, 2 später noch einmal, 32 nicht möglich oder nicht sinnvoll.",
          "caption": "Status aller 90 Verzeichnisse am 25. Dezember 2026."
        },
        "p": [
          "\"Wartet auf mich\" heißt nicht abgelehnt. 15 dieser 24 wollten ein neues Konto mit Passwort, 3 eine Roboter-Prüfung oder einen Bildcode und 2 einen Anruf oder ein bestätigtes Google-Profil. Bei den übrigen 4 musste ich etwas entscheiden, zum Beispiel weil meine Stadt in der Liste fehlte.",
          "Die Zahl der Live-Einträge kann also noch steigen. Von den 32 ausgeschiedenen erwarte ich nicht viel."
        ]
      },
      {
        "h": "Die 17 Verzeichnisse mit Live-Eintrag",
        "image": {
          "src": "/articles/directory-test-links-de", "width": 2000, "height": 1990, "phone": { "width": 1120, "height": 1732 },
          "alt": "Balkendiagramm der 17 Live-Verzeichnisse nach Domain Rating, von Trustpilot mit 94 bis SEMfirms mit 53. ProvenExpert, Brownbook, Find-Us-Here und SEMfirms geben einen Follow-Link.",
          "caption": "Domain Rating aus Ahrefs, gelesen am Tag des Eintrags."
        },
        "table": {
          "head": [
            "Verzeichnis",
            "Tarif und Details",
            "DR",
            "Link zur Website"
          ],
          "rows": [
            [
              "[Trustpilot](https://www.trustpilot.com/review/enisazemi.me)",
              "Kostenlos. Für Google gesperrt bis zur ersten Bewertung",
              "94",
              "Nofollow"
            ],
            [
              "[Cylex](https://www.cylex.us.com/company/enis-azemi-40830568.html)",
              "Kostenlos, volle Adresse",
              "92",
              "Nofollow"
            ],
            [
              "[Clutch](https://clutch.co/profile/enis-azemi)",
              "Kostenlos. Der verifizierte Tarif ist optional",
              "91",
              "Nofollow"
            ],
            [
              "[Crunchbase](https://www.crunchbase.com/organization/enis-azemi)",
              "Kostenloses Firmenprofil",
              "91",
              "Nofollow"
            ],
            [
              "[ProvenExpert](https://www.provenexpert.com/enis-azemi/)",
              "Kostenlos, volle Adresse",
              "91",
              "Follow"
            ],
            [
              "[Hotfrog](https://www.hotfrog.com/company/AaKrhSQ6cqG6bFCZsaqnPA/enis-azemi/new-rochelle/sales-marketing-services)",
              "Kostenlos, volle Adresse",
              "82",
              "Nofollow"
            ],
            [
              "[TechBehemoths](https://techbehemoths.com/company/enis-azemi)",
              "Kostenlos, mit Portfolio",
              "82",
              "Nofollow"
            ],
            [
              "[EZlocal](https://ezlocal.com/ny/new-rochelle/search-engine-optimization/0919995439)",
              "Kostenlos. Zeigt eine Telefonnummer",
              "81",
              "Nofollow"
            ],
            [
              "[Sortlist](https://www.sortlist.com/agency/enis-azemi)",
              "Kostenloser Tarif zeigt nur Name und Stadt",
              "81",
              "Kein Link"
            ],
            [
              "[Brownbook](https://www.brownbook.net/business/56503715/enis-azemi)",
              "Kostenlos, Eintrag kann übernommen werden",
              "80",
              "Follow"
            ],
            [
              "[Find-Us-Here](https://www.find-us-here.com/businesses/Enis-Azemi-New-Rochelle-New-York-USA/34687867/)",
              "Kostenlos, volle Adresse und Karte",
              "75",
              "Follow"
            ],
            [
              "[Hubbiz](https://enis-azemi.hub.biz/)",
              "Kostenlos, volle Adresse",
              "72",
              "Nofollow"
            ],
            [
              "[Tupalo](https://www.tupalo.co/new-rochelle-new-york/enis-azemi)",
              "Link zur Website nur kostenpflichtig",
              "71",
              "Kein Link"
            ],
            [
              "[Bizidex](https://bizidex.com/en/enis-azemi-seo-1148929)",
              "Kostenlos, volle Adresse",
              "65",
              "Nofollow"
            ],
            [
              "[Cataloxy](https://ny-new-rochelle.cataloxy.us/firms/enisazemi.me.htm)",
              "Website nur als Text",
              "65",
              "Kein Link"
            ],
            [
              "[Pick an Agency](https://www.pickanagency.com/agencies/enis-azemi)",
              "Kostenlos, für Agenturen",
              "59",
              "Nofollow"
            ],
            [
              "[SEMfirms](https://www.semfirms.com/profile/enis-azemi)",
              "Kostenlos, für SEO-Firmen. Telefon ist Pflicht",
              "53",
              "Follow"
            ]
          ],
          "wide": true
        },
        "p": [
          "Einen Follow-Link geben ProvenExpert (DR 91), Brownbook (DR 80), Find-Us-Here (DR 75) und SEMfirms (DR 53). 10 Einträge haben einen Nofollow-Link, 3 zeigen keinen Link.",
          "Die Art des Links habe ich im Code jeder Seite gelesen, ohne angemeldet zu sein. Was ein Dashboard verspricht und was Besucher sehen, ist nicht immer dasselbe."
        ]
      },
      {
        "h": "Warum 32 Verzeichnisse ausgeschieden sind",
        "image": {
          "src": "/articles/directory-test-refused-de", "width": 2000, "height": 1056, "phone": { "width": 1120, "height": 1330 },
          "alt": "Balkendiagramm der Gründe, warum 32 Verzeichnisse ausgeschieden sind: 10 defekt, offline oder blockiert, 9 kostenpflichtig, 8 geschlossen oder nicht für Freelancer, 3 wollten einen Link oder ein Siegel zurück, 2 verlangten Zustimmung zu Werbung.",
          "caption": "Ein Hauptgrund je Verzeichnis."
        },
        "p": [
          "Defekte Seiten waren der häufigste Grund. Formulare endeten in einem Serverfehler, ein Zertifikat war ungültig, eine Website war offline. Manche Listen der \"besten Verzeichnisse\" empfehlen sie noch immer.",
          "Drei wollten im Gegenzug einen Link oder ein Siegel auf meiner Website. Google nennt [übermäßigen Linktausch](https://developers.google.com/search/docs/essentials/spam-policies?hl=de#link-spam) als Beispiel für Linkspam. Deshalb habe ich sie ausgelassen.",
          "Zwei verlangten vor dem Absenden, dass ich Werbe-E-Mails oder automatischen Anrufen und SMS zustimme."
        ]
      },
      {
        "h": "Was \"kostenlos\" im letzten Schritt kostet",
        "p": [
          "Neun Verzeichnisse wollten Geld, einige erst nach dem vollständig ausgefüllten Formular. Diese sieben haben einen Preis gezeigt."
        ]
      },
      {
        "table": {
          "head": [
            "Verzeichnis",
            "Preis"
          ],
          "rows": [
            [
              "2FindLocal",
              "2,50 $ einmalig"
            ],
            [
              "Tuugo",
              "ab 12 $ im Jahr"
            ],
            [
              "iGlobal",
              "ab 24 $ im Jahr"
            ],
            [
              "USCity",
              "29,99 $ einmalig"
            ],
            [
              "JoeAnt",
              "39,99 $ einmalig"
            ],
            [
              "SoftwareWorld",
              "99 $ einmalig"
            ],
            [
              "Digital Agency Network",
              "ab 580 $ im Jahr"
            ]
          ]
        },
        "p": [
          "Ich habe für keines bezahlt. Google verlangt, dass [bezahlte Links gekennzeichnet](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links?hl=de) werden. Eine Gebühr sollte also keinen Link kaufen, der für Rankings zählt."
        ]
      },
      {
        "h": "Was ist ein SEO-Verzeichnis?",
        "p": [
          "Ein SEO-Verzeichnis ist eine Website, die andere Websites oder Unternehmen nach Thema oder Ort auflistet. Manche nehmen jede Branche auf, manche nur Agenturen und SEO-Berater, manche nur eine Stadt. Bei lokalen Unternehmen heißt so ein Eintrag auch Citation, weil er Name, Adresse und Telefonnummer wiederholt."
        ]
      },
      {
        "h": "Sind Verzeichnisse gut für SEO?",
        "p": [
          "Ein paar gute sind nützlich. Sie bestätigen, dass es ein Unternehmen gibt, und ein Kunde, der danach sucht, findet an mehreren Stellen denselben Namen und dieselbe Adresse. Für lokale Ergebnisse sagt Google, dass die [Bekanntheit](https://support.google.com/business/answer/7091?hl=de) auch davon abhängt, wie viele Websites auf ein Unternehmen verlinken.",
          "Als Weg, Links zu sammeln, taugen sie nicht. Google nennt Links aus minderwertigen Verzeichnissen unter den Beispielen für Linkspam. Außerdem sind 10 meiner 17 Einträge Nofollow, und solche Links [erhöhen auch kein Domain Rating](https://ahrefs.com/blog/domain-rating/).",
          "Ein Domain Rating bewegt sich durch Links von starken Websites, die zum Thema passen. Ein SaaS-Kunde kam mit etwa zwei Links im Monat [in 13 Monaten von DR 12 auf 59](/articles/dr-12-to-59-saas-link-building/). Das ist [Linkaufbau](/de/leistungen/linkaufbau/), und es dauert länger als ein Formular."
        ]
      },
      {
        "h": "So würde ich es wieder machen",
        "ordered": true,
        "list": [
          "Eine Fassung von Name, Adresse, Website und Beschreibung aufschreiben und überall dieselbe verwenden.",
          "Mit dem Google Unternehmensprofil und den Verzeichnissen beginnen, die Bewertungen zeigen. Dort schaut ein Kunde zuerst nach.",
          "Danach die Verzeichnisse der eigenen Branche und Stadt nehmen und prüfen, ob die neuesten Einträge aktuell sind.",
          "Den Tab schließen, wenn eine Seite Geld, einen Gegenlink oder Werbeanrufe verlangt.",
          "Jeden Eintrag ohne Anmeldung öffnen, bevor er zählt. Ein gespeichertes Formular ist keine Live-Seite.",
          "Nach den guten aufhören."
        ],
        "p": [
          "Welches Domain Rating ein Verzeichnis hat, zeigt mein [kostenloser SEO-Check](/tools/website-check/), bevor Sie das Formular ausfüllen."
        ]
      },
      {
        "h": "Was dieser Test nicht beweist",
        "p": [
          "Es ist eine Website, eine Person und zwei Tage. Ein Unternehmen mit Ladengeschäft und einer öffentlichen Telefonnummer kommt in mehr lokale Verzeichnisse als ich. Preise und Regeln können sich auch ändern.",
          "Über Rankings sagt der Test noch nichts. Neue Links brauchen Tage oder Wochen, bis sie in Ahrefs erscheinen. Nach 30 Tagen trage ich hier nach, wie sich verweisende Domains und Domain Rating verändert haben."
        ]
      }
    ]
  },
];

/** The German address of an English article, if there is one. */
export const germanPath = (en: string) => {
  const a = articlesDe.find((x) => x.en === en);
  return a && `${articlesBaseDe}${a.slug}/`;
};
