// Articles in German. Each one is the counterpart of an English article: `en` is its slug.
// Same structure as in articles.ts. Links to pages that exist in English only get "(EN)" by themselves.
import type { Article } from './articles';
import { held } from './hold';

export interface GermanArticle extends Article { en: string }

export const articlesBaseDe = '/de/artikel/';

const allArticlesDe: GermanArticle[] = [
  {
    "slug": "seo-pakete-preise",
    "en": "seo-packages-small-business",
    "title": "SEO-Pakete: 14 Preise im Vergleich, mit Stundensatz",
    "description": "Was kosten SEO-Pakete? Das kleinste Paket von 14 Anbietern mit Preis, Laufzeit und Umfang. Vier Anbieter nennen Stunden: das ergibt 60 bis 123 € pro Stunde.",
    "date": "2026-12-30",
    "tag": "SEO-Kosten",
    "minutes": 6,
    "share": "/articles/seo-pakete-share-de.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "Ein Kundenprojekt mit dem vollen Umfang",
    "service": "technical",
    "sources": [
      {
        "label": "Viktor Pasztor: SEO-Kosten, Stundensätze von Freelancern und Agenturen",
        "url": "https://viktorpasztor.de/seo-kosten/"
      },
      {
        "label": "Google Search Central: Spamrichtlinien, Missbrauch durch massenhaft erstellte Inhalte",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies?hl=de#scaled-content"
      },
      {
        "label": "Google Search Central: Brauchen Sie einen SEO?",
        "url": "https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=de"
      }
    ],
    "lead": "Das kleinste SEO-Paket kostet bei 14 Anbietern im deutschsprachigen Markt zwischen 150 € und 2.490 € im Monat. Sieben liegen unter 495 €, sieben darüber. Alle Seiten habe ich an einem Tag gelesen, am 28. Dezember 2026.",
    "intro": [
      "Ich verkaufe selbst laufendes SEO und bin deshalb nicht neutral. Jeder Preis führt zu seiner Quelle, und mein eigenes Angebot steht in derselben Tabelle, mit der Lücke, die es dort hat.",
      "Ein KI-Assistent hat die Preise auf den Seiten der Anbieter gesammelt. Verglichen ist immer nur das kleinste Paket, und fast alle Preise sind netto."
    ],
    "blocks": [
      {
        "h": "Was das kleinste SEO-Paket kostet",
        "image": {
          "src": "/articles/seo-pakete-de",
          "width": 2000,
          "height": 1882,
          "phone": {
            "width": 1120,
            "height": 2482
          },
          "alt": "Balkendiagramm der kleinsten SEO-Pakete pro Monat bei 14 Anbietern: Jovica Cicic 150 Euro, TheSite24 199 Euro, dogado 260 Euro, SEOaufstieg 300 Euro, Viktor Pasztor 400 Euro, Olaf Battermann 490 Euro, pixelegg 490 Euro, SEO Pakete 499 Euro, Neuroseiten 500 Euro, DTILE 549 Euro, SEO Agentur 799 Euro, Parya Golpaygani 990 Euro, State Interactive 1400 Euro, SEO Effekt 2490 Euro.",
          "caption": "Listenpreise der Anbieter, 28. Dezember 2026. SEOaufstieg nennt 300 € statt 400 €. Bei SEO Agentur und Parya Golpaygani gab es an diesem Tag Rabatte, hier steht der reguläre Preis."
        }
      },
      {
        "h": "14 SEO-Pakete im Vergleich",
        "table": {
          "wide": true,
          "head": [
            "Anbieter",
            "Laufzeit",
            "Was im Paket steht",
            "Preis"
          ],
          "rows": [
            [
              "[Jovica Cicic](https://jovicacicic.com/seo-de/)",
              "30 Tage Kündigungsfrist",
              "Lokales SEO für kleine Städte",
              "150 €"
            ],
            [
              "[TheSite24](https://www.the-site24.de/was-kostet-seo/)",
              "3, 6 oder 12 Monate",
              "Etwa 3 Stunden, 1 Ratgeber",
              "199 €"
            ],
            [
              "[dogado](https://www.dogado.de/marketing/suchmaschinen-optimierung-seo)",
              "Jährliche Zahlung, dazu einmalig 499 €",
              "4 SEO-Checks",
              "260 €"
            ],
            [
              "[SEOaufstieg](https://seoaufstieg.de/preise/)",
              "Nicht beim Preis genannt",
              "4 Stunden",
              "300 €"
            ],
            [
              "[Viktor Pasztor](https://viktorpasztor.de/seo-kosten/)",
              "Monatlich kündbar",
              "Laufende Betreuung, keine Zahl",
              "400 €"
            ],
            [
              "[Olaf Battermann](https://olafbattermann.de/seo-pakete/)",
              "Nicht beim Preis genannt",
              "4 Stunden",
              "490 €"
            ],
            [
              "[pixelegg](https://www.pixelegg.de/leistungen/seo-pakete.html)",
              "Keine Mindestlaufzeit, dazu einmalig 490 €",
              "Lokales Paket für einen Standort",
              "490 €"
            ],
            [
              "[SEO Pakete](https://seopakete.de/)",
              "Monatlich kündbar",
              "Keine Zahl",
              "499 €"
            ],
            [
              "[Neuroseiten](https://neuroseiten.de/seo-paket)",
              "3 Monate, dann monatlich",
              "Umfang nach der Analyse",
              "500 €"
            ],
            [
              "[DTILE](https://dtile-marketing.de/seo/seo-pakete/)",
              "Monatlich kündbar",
              "Keine Zahl beim Preis",
              "549 €"
            ],
            [
              "[SEO Agentur](https://www.seoagentur.de/seo-pakete/)",
              "\"Flexible Laufzeit\"",
              "60 KI-gestützte Texte und bis zu 5 Links pro Halbjahr",
              "799 €"
            ],
            [
              "[Parya Golpaygani](https://paryagolpaygani.com/seo-pakete/)",
              "3 Monate, dann monatlich",
              "Briefings, Ihr Team schreibt die Texte",
              "990 €"
            ],
            [
              "[State Interactive](https://www.stateinteractive.de/seo-kosten/)",
              "3 Monate",
              "Keine Zahl beim Preis",
              "1.400 €"
            ],
            [
              "[SEO Effekt](https://seoeffekt.de/pakete/)",
              "Keine Mindestlaufzeit",
              "Keine Zahl beim Preis",
              "2.490 €"
            ],
            [
              "[Mein Angebot](/de/preise/)",
              "Nicht genannt",
              "Jede Aufgabe in einer geteilten Tabelle",
              "500 $"
            ]
          ]
        },
        "p": [
          "\"Nicht genannt\" heißt, dass ich es auf der Seite mit dem Preis nicht gefunden habe. Es kann an anderer Stelle oder im Vertrag stehen.",
          "Auch mein eigenes Angebot nennt auf der Preisseite weder Stunden noch Laufzeit. Fragen Sie mich danach genauso wie alle anderen."
        ]
      },
      {
        "h": "Vier Anbieter nennen Stunden",
        "p": [
          "Ein Monatspreis allein sagt wenig. Mit den Stunden dahinter lassen sich zwei Pakete vergleichen, auch wenn sie ganz verschieden beschrieben sind."
        ],
        "table": {
          "wide": true,
          "head": [
            "Paket",
            "Stunden im Monat",
            "Pro Stunde"
          ],
          "rows": [
            [
              "pixelegg, SEO Basis für 899 €",
              "15",
              "60 €"
            ],
            [
              "TheSite24, Einstieg für 199 €",
              "etwa 3",
              "66 €"
            ],
            [
              "SEOaufstieg, Paket S für 300 €",
              "4",
              "75 €"
            ],
            [
              "Olaf Battermann, Starter für 490 €",
              "4",
              "123 €"
            ]
          ]
        }
      },
      {
        "p": [
          "Der letzte Preis ist doppelt so hoch wie der erste, und trotzdem kann er der bessere sein. Eine Stunde von jemandem, der das Problem schon kennt, ist mehr wert als zwei Stunden Suche. Die Zahl ersetzt kein Gespräch. Sie zeigt nur, wonach Sie fragen müssen."
        ]
      },
      {
        "h": "Wie viele Stunden stecken in Ihrem Budget?",
        "p": [
          "Der Freelancer Viktor Pasztor hat Stundensätze gesammelt. Der mittlere Satz von SEO-Freelancern auf der Plattform freelancermap liegt danach bei 80 €. Mit diesem Satz habe ich die Tabelle gerechnet."
        ],
        "table": {
          "head": [
            "Budget im Monat",
            "Stunden bei 80 €"
          ],
          "rows": [
            [
              "200 €",
              "2,5"
            ],
            [
              "300 €",
              "3,8"
            ],
            [
              "500 €",
              "6,3"
            ],
            [
              "1.000 €",
              "12,5"
            ]
          ]
        }
      },
      {
        "p": [
          "Mit vier Stunden im Monat kann man Titel und Überschriften auf einigen Seiten verbessern, defekte Links reparieren und die Search Console auswerten. Vier neue Fachartikel und zehn gute Links passen nicht in diese Zeit. Verspricht ein Paket das trotzdem, erledigt ein Programm die Arbeit, oder die Stunden kosten sehr viel weniger."
        ]
      },
      {
        "h": "Viele Texte sind kein Qualitätsmerkmal",
        "p": [
          "Ein Paket in der Tabelle enthält 60 KI-gestützte Texte pro Halbjahr, also zehn im Monat. Das muss nicht schlecht sein. Google verbietet KI-Texte nicht, wohl aber Seiten, die massenhaft und ohne Nutzen für Leser entstehen.",
          "Entscheidend ist deshalb eine Frage: Wer liest jeden Text, bevor er online geht, und kennt diese Person Ihr Geschäft? Zehn Texte, die niemand geprüft hat, können mehr Arbeit machen als einer, der stimmt."
        ]
      },
      {
        "h": "Einrichtung, Rabatt und Mehrwertsteuer",
        "ordered": false,
        "list": [
          "Zwei Anbieter verlangen zum Start eine einmalige Gebühr. Bei dogado kostet das erste Jahr damit 3.619 € und nicht 3.120 €, beim lokalen Paket von pixelegg 6.370 € und nicht 5.880 €.",
          "Rabatte gelten oft nur bis zum Monatsende. Fragen Sie, was das Paket im zweiten Jahr kostet.",
          "Netto ist nicht brutto: Aus 500 € werden mit 19 % Umsatzsteuer 595 €. Unternehmen holen sich das zurück, Kleinunternehmer und Vereine meist nicht."
        ]
      },
      {
        "h": "Paket, Audit oder einzelner Auftrag?",
        "table": {
          "wide": true,
          "head": [
            "Ihre Lage",
            "Grund",
            "Passt"
          ],
          "rows": [
            [
              "Sie wissen nicht, wo das Problem liegt",
              "Erst prüfen, dann kaufen",
              "Audit"
            ],
            [
              "Ein bekannter Fehler",
              "Hat ein Ende und einen Preis",
              "Einzelauftrag"
            ],
            [
              "Kleine Website, wenig Zeit",
              "Jeden Monat ein paar Verbesserungen",
              "Kleines Paket"
            ],
            [
              "Starke Konkurrenz",
              "Inhalte und Links brauchen Monate",
              "Größeres Paket"
            ]
          ]
        },
        "p": [
          "Mein [SEO-Audit](/de/leistungen/seo-audit/) kostet einmalig 150 $ und zeigt, ob die Arbeit für eine Woche oder für ein Jahr reicht. Was andere verlangen, steht im Vergleich der [SEO-Audit-Kosten](/de/artikel/seo-audit-kosten/). Wie viele zusätzliche Aufträge ein Monatspreis braucht, rechnet der [ROI-Rechner](/tools/seo-roi-calculator/) aus."
        ]
      },
      {
        "h": "Was in ein SEO-Angebot gehört",
        "p": [
          "Ein Angebot können Sie erst vergleichen, wenn diese acht Punkte darin stehen. Fehlt einer, fragen Sie vor der Unterschrift nach."
        ]
      },
      {
        "ordered": true,
        "list": [
          "Die Domain und die Bereiche der Website, um die es geht.",
          "Die Aufgaben im ersten Monat, mit den Adressen der Seiten.",
          "Der Umfang danach, in Stunden oder in Stückzahlen.",
          "Wer die Texte schreibt und wer die Änderungen einbaut.",
          "Der Preis netto und brutto, mit einmaligen Kosten und Fremdkosten wie Veröffentlichungsgebühren.",
          "Laufzeit und Kündigungsfrist.",
          "Was Sie jeden Monat bekommen: eine Liste der Arbeiten und die Zahlen aus der Search Console.",
          "Was nicht enthalten ist."
        ]
      },
      {
        "h": "Acht Fragen vor der Unterschrift",
        "ordered": true,
        "list": [
          "Wie viele Stunden arbeitet jemand im Monat an meiner Website?",
          "Wer macht die Arbeit?",
          "Welche Seiten ändern Sie im ersten Monat?",
          "Was zählen Sie als Link, und darf ich fünf aus dem letzten Monat sehen?",
          "Wie lange bin ich gebunden, und wie lang ist die Kündigungsfrist?",
          "Gehören mir Texte, Konten und Zugänge, wenn ich gehe?",
          "Welche Kosten kommen dazu?",
          "Bekomme ich eine Liste der erledigten Aufgaben, nicht nur Kurven?"
        ],
        "p": [
          "Eine Garantie für Platz 1 ist keine gute Antwort. Google schreibt selbst, dass niemand sie geben kann."
        ]
      },
      {
        "h": "Was dieser Vergleich nicht beweist",
        "p": [
          "Eine Preisliste sagt nichts über die Qualität der Arbeit. Ich habe keines der 14 Pakete gekauft, und die Reihenfolge ist keine Rangliste. Ausgewählt habe ich Anbieter, die in der Websuche nach SEO-Paketen und SEO-Preisen erscheinen und einen Preis nennen.",
          "Große Agenturen veröffentlichen selten Preise und fehlen deshalb. Auch ändern sich Preise: Es gilt, was heute auf der Seite des Anbieters steht. Für Links allein habe ich [zehn Linkaufbau-Pakete](/articles/link-building-packages-compared/) auf dieselbe Weise verglichen."
        ]
      }
    ]
  },
  {
    "slug": "seo-audit-kosten",
    "en": "seo-audit-cost",
    "title": "SEO-Audit-Kosten: 15 Festpreise von 299 € bis 2.500 €",
    "description": "Was kostet ein SEO-Audit? Die Preise von 15 Anbietern, an einem Tag gelesen: mit Lieferzeit, nächster Größe, Besprechung und dem Preis pro geprüfter Seite.",
    "date": "2026-12-28",
    "tag": "SEO-Kosten",
    "minutes": 6,
    "share": "/articles/audit-kosten-share-de.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "Ein Kundenprojekt, das mit einem Audit begann",
    "service": "audit",
    "sources": [
      {
        "label": "Brigl Consulting: SEO-Audit-Kosten",
        "url": "https://www.brigl-consulting.de/leistungen/seo-audit-kosten/"
      },
      {
        "label": "cyberscale: SEO-Kosten in Österreich, 15 Preisseiten",
        "url": "https://www.cyberscale.dev/seo/seo-kosten-oesterreich/"
      },
      {
        "label": "Küstermann Media: SEO-Audit-Kosten",
        "url": "https://kuestermann-media.de/seo-audit-kosten/"
      }
    ],
    "lead": "Das kleinste SEO-Audit kostet bei 15 Anbietern im deutschsprachigen Raum zwischen 299 € und 2.500 €. Der mittlere Preis liegt bei 500 €. Alle Seiten habe ich an einem Tag gelesen, am 28. Dezember 2026.",
    "intro": [
      "Ich verkaufe selbst Audits und bin deshalb nicht neutral. Jeder Preis führt zu seiner Quelle, und mein eigenes Angebot steht in derselben Tabelle.",
      "Ein KI-Assistent hat die Preise auf den Seiten der Anbieter gesammelt. Es sind Listenpreise für eine Website, einmal bezahlt. 13 der 15 Preise sind netto oder ohne Hinweis zur Steuer, zwei enthalten die Steuer schon."
    ],
    "blocks": [
      {
        "h": "Was das kleinste SEO-Audit kostet",
        "image": {
          "src": "/articles/audit-kosten-de",
          "width": 2000,
          "height": 1984,
          "phone": {
            "width": 1120,
            "height": 2550
          },
          "alt": "Balkendiagramm der kleinsten SEO-Audits bei 15 Anbietern: Webwerk am Meer 299 Euro, PromeSEO 349 Euro, Sascha Fix 390 Euro, cyberscale 390 Euro, Dan Pardella 399 Euro, rankingMax 490 Euro, seo1fach 490 Euro, SEOsoon 500 Euro, Dennis Nunn 690 Euro, Visgenix 690 Euro, Waterproof Web Wizard 960 Euro, SEO Agentur Audit 1000 Euro, inventivo 1500 Euro, SEO Guideline 2400 Euro, Just Denis 2500 Euro.",
          "caption": "Listenpreise der Anbieter, 28. Dezember 2026. Dan Pardella und Dennis Nunn hatten an diesem Tag Aktionspreise von 199 € und 590 €, hier steht der reguläre Preis."
        }
      },
      {
        "h": "15 SEO-Audits im Vergleich",
        "table": {
          "wide": true,
          "head": [
            "Anbieter",
            "Nächste Größe",
            "Werktage",
            "Preis"
          ],
          "rows": [
            [
              "[Webwerk am Meer](https://webwerk-am-meer.de/seo-check)",
              "899 €",
              "5",
              "299 € brutto"
            ],
            [
              "[PromeSEO](https://promeseo.com/seo-audit-wien/)",
              "Angebot",
              "5 bis 10",
              "ab 349 €"
            ],
            [
              "[Sascha Fix](https://saschafix.de/leistungen/seo-analyse/)",
              "690 €",
              "3 bis 5",
              "390 €"
            ],
            [
              "[cyberscale](https://www.cyberscale.dev/seo/seo-audit/)",
              "Eine Größe",
              "5",
              "390 € brutto"
            ],
            [
              "[Dan Pardella](https://www.danpardella.de/produkt/seo-audit/)",
              "999 €",
              "Nicht genannt",
              "399 €"
            ],
            [
              "[rankingMax](https://www.rankingmax.de/seo-audit/)",
              "990 €",
              "5 bis 10",
              "490 €"
            ],
            [
              "[seo1fach](https://seo1fach.com/preise)",
              "Eine Größe",
              "Nicht genannt",
              "490 €"
            ],
            [
              "[SEOsoon](https://seosoon.de/seo-check/)",
              "Ohne Preis",
              "5",
              "500 €"
            ],
            [
              "[Dennis Nunn](https://dennisnunn.de/seo-audit/)",
              "1.390 €",
              "5",
              "690 €"
            ],
            [
              "[Visgenix](https://www.visgenix.com/leistungen/seo/seo-audit)",
              "1.990 €",
              "5",
              "690 €"
            ],
            [
              "[Waterproof Web Wizard](https://waterproof-web-wizard.de/seo/audit)",
              "1.800 € in 3 Tagen",
              "5 bis 10",
              "ab 960 €"
            ],
            [
              "[SEO Agentur Audit](https://seoagenturaudit.de/kosten/)",
              "2.500 €",
              "1 bis 3",
              "1.000 €"
            ],
            [
              "[inventivo](https://www.inventivo.de/seo/seo-audit)",
              "Eine Größe",
              "Nicht genannt",
              "etwa 1.500 €"
            ],
            [
              "[SEO Guideline](https://www.seoguideline.de/was-kostet-seo/)",
              "Nicht genannt",
              "Nicht genannt",
              "ab 2.400 €"
            ],
            [
              "[Just Denis](https://www.justdenis.de/seo-audit/)",
              "Nicht genannt",
              "Nicht genannt",
              "ab 2.500 €"
            ],
            [
              "[Mein Audit](/de/leistungen/seo-audit/)",
              "Eine Größe",
              "2",
              "150 $"
            ]
          ]
        },
        "p": [
          "\"Eine Größe\" heißt, dass die Seite ein Audit mit Preis zeigt. Ein größeres kann es auf Anfrage trotzdem geben. \"Nicht genannt\" heißt, dass ich es auf der Seite mit dem Preis nicht gefunden habe.",
          "Mein Audit ist billiger, weil es kleiner ist: bis zu 25 Seiten von Hand geprüft, dazu ein Crawl der ganzen Website in Ahrefs und fünf Folien mit einem Maßnahmenplan. Eine Liste aller Fehler auf allen Seiten ist nicht dabei. Für 150 $ darf ich das Ergebnis als Beispiel zeigen, für 300 $ bleibt es privat."
        ]
      },
      {
        "h": "Der Preis pro Seite fällt schnell",
        "p": [
          "Drei Anbieter nennen eine Obergrenze für ihre Pakete. Damit lässt sich der Preis pro Seite ausrechnen, wenn man die Grenze ganz ausnutzt."
        ],
        "table": {
          "wide": true,
          "head": [
            "Paket",
            "Obergrenze",
            "Pro Seite"
          ],
          "rows": [
            [
              "Sascha Fix, 390 €",
              "30 Seiten",
              "13,00 €"
            ],
            [
              "rankingMax, 490 €",
              "etwa 50 Seiten",
              "9,80 €"
            ],
            [
              "Sascha Fix, 690 €",
              "150 Seiten",
              "4,60 €"
            ],
            [
              "rankingMax, 990 €",
              "etwa 250 Seiten",
              "3,96 €"
            ],
            [
              "Dennis Nunn, 690 €",
              "500 URLs",
              "1,38 €"
            ],
            [
              "Dennis Nunn, 1.390 €",
              "10.000 URLs",
              "0,14 €"
            ]
          ]
        }
      },
      {
        "p": [
          "Niemand liest 10.000 Seiten von Hand. Bei großen Websites prüft ein Programm die Masse, und ein Mensch prüft die Vorlagen: Startseite, Kategorie, Produkt, Artikel. Ein Fehler in einer Vorlage steht auf allen ihren Seiten.",
          "Zählen Sie deshalb vor dem Kauf nicht Ihre Seiten, sondern Ihre Seitentypen. Ein Shop mit 5.000 Produkten hat oft nur fünf oder sechs."
        ]
      },
      {
        "h": "Netto oder brutto?",
        "p": [
          "Webwerk am Meer und cyberscale nennen Endpreise. Bei den meisten anderen kommt die Umsatzsteuer dazu: Aus 490 € werden mit 19 % 583,10 €, aus 500 € werden 595 €. Der Endpreis von 390 € ist also fast 200 € günstiger als ein Nettopreis von 490 €.",
          "Unternehmen holen sich die Steuer zurück. Für Vereine und Kleinunternehmer ist der Endpreis der richtige Vergleich."
        ]
      },
      {
        "h": "Was nach dem Bericht passiert",
        "table": {
          "wide": true,
          "head": [
            "Anbieter",
            "Preis später angerechnet",
            "Gespräch"
          ],
          "rows": [
            [
              "Webwerk am Meer",
              "Ja, auf den nächsten Auftrag",
              "Per Mail"
            ],
            [
              "PromeSEO",
              "Nicht genannt",
              "30 Min."
            ],
            [
              "Sascha Fix",
              "Ja, auf den ersten Monat",
              "30 Min."
            ],
            [
              "cyberscale",
              "Nicht genannt",
              "45 Min."
            ],
            [
              "rankingMax",
              "Nicht genannt",
              "30 Min."
            ],
            [
              "seo1fach",
              "Ja, innerhalb von 30 Tagen",
              "45 Min."
            ],
            [
              "SEOsoon",
              "Nicht genannt",
              "Video"
            ],
            [
              "Dennis Nunn",
              "Ja, bei einer Betreuung",
              "45 Min."
            ],
            [
              "Waterproof Web Wizard",
              "Nicht genannt",
              "60 Min."
            ],
            [
              "SEO Agentur Audit",
              "Nicht genannt",
              "30 Min."
            ]
          ]
        },
        "p": [
          "Fünf Anbieter fehlen in dieser Tabelle, weil ihre Preisseite dazu beim kleinsten Paket zu wenig sagt. Ein Gespräch ist mehr wert als zehn weitere Seiten Bericht: Dort zeigt sich, ob jemand Ihre Website gelesen hat.",
          "Eine Anrechnung hilft, wenn Sie ohnehin bleiben wollen. Sie ist aber auch ein Grund, Arbeit zu finden. Fragen Sie, welche Punkte Sie ohne den Anbieter lösen können."
        ]
      },
      {
        "h": "Was die Ratgeber sagen",
        "table": {
          "head": [
            "Ratgeber",
            "Spanne"
          ],
          "rows": [
            [
              "[Brigl Consulting](https://www.brigl-consulting.de/leistungen/seo-audit-kosten/)",
              "500 bis 5.000 €"
            ],
            [
              "[Küstermann Media](https://kuestermann-media.de/seo-audit-kosten/)",
              "1.500 bis 5.000 €"
            ],
            [
              "[cyberscale, 15 Preisseiten](https://www.cyberscale.dev/seo/seo-kosten-oesterreich/)",
              "199 bis 5.999 €"
            ]
          ]
        },
        "p": [
          "Die Ratgeber reichen höher als meine Tabelle. Ein Grund ist einfach: Agenturen mit großen Kunden nennen selten einen Preis, deshalb fehlen sie hier. Bei cyberscale liegen die meisten der 15 österreichischen Preise zwischen 349 € und 499 €, das passt gut zu meiner Mitte von 500 €."
        ]
      },
      {
        "h": "Und das kostenlose Audit?",
        "p": [
          "Viele Agenturen bieten eine Analyse für 0 € an. Das ist nicht unseriös, aber es ist ein Verkaufsgespräch: Am Ende steht ein Angebot. Nehmen Sie es an, wenn Sie einen Anbieter für die laufende Arbeit suchen. Wenn Sie nur wissen wollen, was kaputt ist, ist eine bezahlte Prüfung der geradere Weg.",
          "Für zehn Seiten brauchen Sie beides nicht. Die Search Console zeigt, welche Seiten im Index sind, und der [kostenlose SEO-Check](/tools/website-check/) liest eine einzelne Seite und nennt, was fehlt."
        ]
      },
      {
        "h": "Sechs Fragen vor der Bestellung",
        "ordered": true,
        "list": [
          "Darf ich ein Beispiel von einer Website meiner Größe sehen?",
          "Wie viele Seiten liest ein Mensch, und wie viele nur ein Programm?",
          "Ist die Liste nach Wirkung sortiert, oder bekomme ich 200 Warnungen?",
          "Wer erklärt die Punkte meinem Entwickler?",
          "Brauchen Sie Zugang zur Search Console? Ohne sie sieht niemand, welche Seiten Google ausgelassen hat und warum.",
          "Was passiert nach dem Audit, wenn ich nicht bei Ihnen bleibe?"
        ]
      },
      {
        "h": "Was dieser Vergleich nicht beweist",
        "p": [
          "Ein Preis sagt nichts über die Qualität. Ich habe bei keinem der 15 bestellt, und die Reihenfolge ist keine Rangliste. In der Tabelle stehen Anbieter, die in der Websuche nach SEO-Audits mit Festpreis erscheinen und einen Preis nennen.",
          "Preise ändern sich. Es gilt, was heute auf der Seite des Anbieters steht. Für die laufende Arbeit habe ich [14 SEO-Pakete](/de/artikel/seo-pakete-preise/) verglichen. Ob sich die Arbeit nach dem Audit rechnet, zeigt der [ROI-Rechner](/tools/seo-roi-calculator/) mit Ihren eigenen Zahlen."
        ]
      }
    ]
  },
  {
    "slug": "seo-verzeichnisse-test",
    "en": "seo-directories-tested",
    "title": "90 SEO- und Firmenverzeichnisse im Test: 17 Einträge live",
    "description": "Ich wollte meine eigene Website in 90 Verzeichnisse eintragen. Nach zwei Tagen waren 17 Einträge live, 4 davon mit Follow-Link. Alle Zahlen und Kosten.",
    "date": "2026-12-26",
    "updated": "2026-12-30",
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
        "h": "Stand 30. Dezember: 24 von 99 sind live",
        "p": [
          "Fünf Tage später waren einige Prüfungen abgeschlossen, und ich hatte es bei ein paar weiteren Verzeichnissen versucht. Von insgesamt 99 sind 24 live, 14 noch in Prüfung, 13 warten auf einen Schritt von mir und 48 haben nicht geklappt. Von den 24 Live-Einträgen haben 6 einen Follow-Link, 14 einen Nofollow-Link und 4 keinen Link.",
          "Alle 99 Namen mit Ergebnis und Hauptgrund stehen in einer Datei: [Verzeichnisse als CSV, auf Englisch](/data/directory-listing-attempts-2026-12.csv). Damit können Sie sich die sparen, die nicht funktioniert haben."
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

// Finished articles that wait for their day are in hold.ts.
export const articlesDe: GermanArticle[] = allArticlesDe.filter((a) => !held(`${articlesBaseDe}${a.slug}/`));

/** The German address of an English article, if there is one. */
export const germanPath = (en: string) => {
  const a = articlesDe.find((x) => x.en === en);
  return a && `${articlesBaseDe}${a.slug}/`;
};
