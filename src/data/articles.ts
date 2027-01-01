// Articles. Most are drawn from a case study on this site, so every number there also appears here.
// The directory test uses the backlink sheet of this site (24 and 25 December 2026).
// Add a new article by adding an object to the list. The newest date shows first.
// Links inside the text are written as [link text](/path/) or [link text](https://...). See src/lib/inline.ts.
import type { Service } from './services';
import { held } from './hold';

export interface Block {
  h?: string;
  p?: string[];
  list?: string[];
  ordered?: boolean;
  // Cells may contain [text](url) links. `wide` is for tables with more than two columns.
  table?: { head: string[]; rows: string[][]; wide?: boolean };
  // Path without extension: <src>.webp (full width) and <src>-1000.webp must both exist in public/.
  // With `phone`, <src>-phone.webp is shown on small screens.
  image?: { src: string; width: number; height: number; phone?: { width: number; height: number }; alt: string; caption: string };
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  // First sentence under the headline: the answer, not a teaser. Search engines and AI tools often read only this.
  lead: string;
  date: string; // YYYY-MM-DD
  // Set this when the text changes after publishing, as YYYY-MM-DD.
  updated?: string;
  tag: string;
  minutes: number;
  intro: string[];
  blocks: Block[];
  // Slug of the case study this article comes from.
  caseSlug: string;
  // Small heading above that case study. Defaults to "The project behind this article".
  caseLabel?: string;
  // Preview image for links to this article, 1200 x 630. Defaults to the card of the site.
  share?: string;
  // Show that case study's Domain Rating chart under the intro.
  chart?: boolean;
  // The service page that fits the topic.
  service: Service['key'];
  // A data file that readers can download. Adds Dataset markup for Google Dataset Search.
  dataset?: { name: string; description: string; file: string; type: string; fields: string[]; period: string };
  sources: { label: string; url: string }[];
}

const allArticles: Article[] = [
  {
    "slug": "ahrefs-domain-rating-drop-dr4",
    "title": "Ahrefs Domain Rating Drop? What DR4 Does to Page One",
    "description": "169 of 177 websites on page one of Google score lower in DR4, the new Ahrefs Domain Rating. How to check yours and what a drop really tells you.",
    "date": "2027-01-01",
    "tag": "Link building",
    "minutes": 6,
    "share": "/articles/dr4-page-one-share.png",
    "caseSlug": "qr-code-saas",
    "caseLabel": "A client campaign: Domain Rating 12 to 59 in 13 months",
    "service": "links",
    "sources": [
      {
        "label": "Ahrefs: DR4, the next version of Domain Rating",
        "url": "https://ahrefs.com/blog/domain-rating-dr4/"
      },
      {
        "label": "Ahrefs: Domain Rating, how it is calculated",
        "url": "https://ahrefs.com/blog/domain-rating/"
      },
      {
        "label": "SaneChoice: both versions for 11,800 websites",
        "url": "https://www.sanechoice.cloud/seo/ahrefs-dr4-domain-rating-study/"
      }
    ],
    "lead": "A lower Domain Rating in DR4 does not mean that your website is in trouble. I looked up 177 websites that stood on page one of Google in the last weeks. In the new version of the rating, 169 of them score lower than today. The middle one falls by 6 points. So compare your number with your competitors, and not with your own number of last month.",
    "intro": [
      "DR4 is the next version of [Domain Rating by Ahrefs](https://ahrefs.com/), the number from 0 to 100 for the links of a website. It was planned for 1 December 2026, then Ahrefs [delayed it](https://ahrefs.com/blog/domain-rating-dr4/) and has not named a new date. The dashboard still shows the old version, but the new scores can already be looked up.",
      "An AI assistant read the numbers on 1 January 2027 and did the arithmetic. I sell link building, so I have an interest in the topic. My own new website has a rating of 16 today and 0 in DR4."
    ],
    "blocks": [
      {
        "h": "How to Check Your DR4 Now",
        "p": [
          "You do not find it in the Ahrefs dashboard yet. These are the ways I tried on 1 January:"
        ]
      },
      {
        "list": [
          "A free checker: the [DR4 checker by Alberto Murillo](https://albertomurillo.pro/en/tools/dr4-checker/) takes up to 100 domains and shows both versions next to each other. No account needed. For three websites it showed the same numbers that I had from Ahrefs.",
          "The source: Ahrefs has a free data feed for Domain Rating. It gives the old version unless the request says version=dr4. This is the way for a longer list, and it is how I got the numbers below.",
          "The [demo page](https://detailed.com/dr-v4/) that Ahrefs names in its article shows examples, but I found no search field there any more."
        ]
      },
      {
        "p": [
          "Write down the date and the version next to every number. Until the switch, two people can look at the same website and both be right with different ratings."
        ]
      },
      {
        "h": "Almost Every Website on Page One Falls",
        "image": {
          "src": "/articles/dr4-page-one",
          "width": 2000,
          "height": 1474,
          "phone": {
            "width": 1120,
            "height": 1720
          },
          "alt": "Bar chart of middle ratings, DR today and DR4. Websites on page one of Google: 4 to 0 with a rating below 10, 41.5 to 27 with 10 to 69, 79 to 72 with 70 to 89, 92 to 90.5 with 90 or more. 72 small pages on free hosts: 77 to 0.",
          "caption": "Middle rating today and in DR4. Domain Rating by Ahrefs, read on 1 January 2027."
        }
      },
      {
        "p": [
          "The websites come from my [count of 217 ranking pages](/articles/how-many-backlinks-do-i-need/): the normal results on page one for 30 keywords, ten local searches in New York, ten business services and ten types of software. The positions are from 18 November to 26 December 2026. Without the doubles, 177 websites are left."
        ]
      },
      {
        "table": {
          "wide": true,
          "head": [
            "Rating today",
            "Websites",
            "DR today",
            "DR4",
            "Middle change"
          ],
          "rows": [
            [
              "Below 10",
              "15",
              "4",
              "0",
              "-4"
            ],
            [
              "10 to 69",
              "66",
              "41.5",
              "27",
              "-14"
            ],
            [
              "70 to 89",
              "56",
              "79",
              "72",
              "-6"
            ],
            [
              "90 or more",
              "40",
              "92",
              "90.5",
              "-1"
            ],
            [
              "All",
              "177",
              "73",
              "65",
              "-6"
            ]
          ]
        }
      },
      {
        "p": [
          "169 websites score lower, six stay the same and two gain. 60 of them lose 10 points or more. All ratings on this page are [Domain Rating by Ahrefs](https://ahrefs.com/).",
          "The very strong names hardly move. The middle of the field pays the most, and that is where most small and medium companies are. A roofing company in New York goes from 51 to 7. It stood on page one for a search for roofers when I took the positions."
        ]
      },
      {
        "h": "15 Websites Rank With a DR4 Below 1",
        "p": [
          "This is the part I would show to a worried client. Fifteen of the 177 websites have a DR4 below 1, and twelve of them have exactly 0. They still stood on page one, for searches such as \"electrician nyc\", \"roofing company nyc\" and \"document translation services\". Ten of the 15 are small companies with a local search.",
          "Then I compared the order. For every keyword I took each pair of results and asked whether the higher one also has the higher rating. With the rating of today that is true for 56 of 100 pairs. With DR4 it is also 56 of 100. A coin would get 50. So once a website is on page one, neither version says much about who stands above whom.",
          "Ahrefs tested this on a far larger scale, with 10 million hosts. There DR4 fits the number of ranking positions better than the old version across all hosts, and worse for main domains alone. My small test does not contradict that, because it only looks inside page one."
        ]
      },
      {
        "h": "The Scores Are Still Moving",
        "p": [
          "Many articles about DR4 repeat the examples that Ahrefs published on 5 November. I looked up the same websites again, and several are clearly lower on 1 January. The last two columns are DR4:"
        ]
      },
      {
        "table": {
          "wide": true,
          "head": [
            "Website",
            "DR today",
            "5 Nov",
            "1 Jan"
          ],
          "rows": [
            [
              "play.google.com",
              "100",
              "96",
              "96"
            ],
            [
              "airtable.com",
              "91",
              "92",
              "91"
            ],
            [
              "zoho.com",
              "92",
              "91",
              "90"
            ],
            [
              "monday.com",
              "91",
              "90",
              "85"
            ],
            [
              "blogs.microsoft.com",
              "96",
              "89",
              "82"
            ],
            [
              "help.ahrefs.com",
              "92",
              "75",
              "72"
            ],
            [
              "teamwork.com",
              "81",
              "82",
              "73"
            ],
            [
              "insights.samsung.com",
              "93",
              "74",
              "69"
            ]
          ]
        }
      },
      {
        "p": [
          "I am not the first to see this. SaneChoice read both versions for almost 11,800 websites on 22 November and again on 29 December. In their largest group, 8,440 ordinary websites, the typical DR4 [went from 37 to 27](https://www.sanechoice.cloud/seo/ahrefs-dr4-domain-rating-study/) while the old rating stayed at 37.",
          "Ahrefs wrote on 1 December that the changes should be small on average. That average counts every host they know. So do not promise anybody a DR4 number yet, mine included."
        ]
      },
      {
        "h": "A DR 90 Link From a Free Page Is Now a 0",
        "p": [
          "The biggest change is for subdomains. Today a page on a free website builder shows the rating of the builder. In DR4 it gets its own, based on the links to that one address.",
          "I can test this on myself. In the last week of December I put small tools, guides and profiles on free hosts, most of them built by the AI assistant. The first ones are in my [Domain Rating log](/articles/increase-domain-rating/). 72 of them have their own subdomain. Today they show a middle rating of 77, and 16 of them show 90 or more. In DR4 all 72 have a 0. They are new and hardly anybody besides me links to them, so the 0 is fair.",
          "Remember this when somebody offers you \"DR 90 backlinks\". Ask for the exact address of the page and look up the DR4 of that host. With a page on a free host, the 90 belongs to the host and not to the page that links to you."
        ]
      },
      {
        "h": "Your Rating Dropped and DR4 Is Not Live Yet?",
        "p": [
          "Then it has another reason. These are the usual ones, and Ahrefs [explains how the number works](https://ahrefs.com/blog/domain-rating/):"
        ]
      },
      {
        "ordered": true,
        "list": [
          "A website that linked to you removed the link or became weaker itself.",
          "A website that links to you now links to more other websites, so your share is smaller.",
          "The websites at the top got stronger. The scale ends at 100, so everybody else is pushed down."
        ]
      },
      {
        "p": [
          "One or two points are normal. For more than that, open the list of lost links in Ahrefs and sort it by the strongest websites. If one good link is gone, write to the owner of the page and ask. That is a better hour than ordering 50 new directory links."
        ]
      },
      {
        "h": "What I Would Do Before the Switch",
        "ordered": true,
        "list": [
          "Look up both versions for your website and for three competitors, and save them with the date.",
          "If you report to a client or a boss, tell them now that the scale is going to change.",
          "Look at your clicks in Search Console next to the rating. If the clicks are stable, nothing happened to your website.",
          "Stop buying links by rating alone. Ask how many visitors the linking page has. My [test of two launch directories](/articles/directory-backlinks-dr4/) shows what links without visitors are worth in DR4.",
          "Do not react with a pile of quick links. They moved my own rating from 0 to 16 in nine days, and DR4 is still 0."
        ]
      },
      {
        "h": "What This Does Not Prove",
        "p": [
          "It is one day, 30 keywords and only websites that already rank. It says nothing about websites that never reach page one. The positions are up to six weeks older than the ratings. Small differences between two ratings can also be rounding.",
          "Google does not use Domain Rating. It is useful for comparing websites, and after the switch it will probably be harder to inflate. That part is good news for everybody with links from pages that people visit."
        ]
      }
    ]
  },
  {
    "slug": "increase-domain-rating",
    "title": "How to Increase Domain Rating: 0 to 11 in One Week",
    "description": "My new website went from Domain Rating 0 to 11 in one week. The full log of 51 linking websites: which links counted, which did not, and what it is worth.",
    "date": "2027-01-01",
    "tag": "Link building",
    "minutes": 6,
    "share": "/articles/dr-log-share.png",
    "caseSlug": "qr-code-saas",
    "caseLabel": "A client campaign: Domain Rating 12 to 59 in 13 months",
    "service": "links",
    "dataset": {
      "name": "Domain Rating log of a new website, December 2026",
      "description": "51 websites that link to a new website, with the Domain Rating, the DR4 preview, the type of link, the estimated search visits, the number of websites each one links to and the day Ahrefs first saw the link.",
      "file": "/data/domain-rating-log-2026-12.csv",
      "type": "text/csv",
      "fields": [
        "website",
        "domain_rating",
        "dr4_preview",
        "followed_link",
        "estimated_search_visits_a_month",
        "websites_it_links_to",
        "first_seen",
        "date_read"
      ],
      "period": "2026-12-24/2026-12-30"
    },
    "sources": [
      {
        "label": "Ahrefs: Domain Rating, how it is calculated",
        "url": "https://ahrefs.com/blog/domain-rating/"
      },
      {
        "label": "Ahrefs: DR4, the next version of Domain Rating",
        "url": "https://ahrefs.com/blog/domain-rating-dr4/"
      }
    ],
    "lead": "A Domain Rating rises when more websites link to you with followed links. My own new website went from 0 to 11 in one week, with free listings and with small pages that I built myself on free hosts. Below is the full log. The same website still has a 0 in the next version of the rating, and it got one click from Google. So the number is easy to move and says little.",
    "intro": [
      "[Domain Rating](https://ahrefs.com/blog/domain-rating/) is a number by Ahrefs from 0 to 100 for the links of a whole website. Clients ask for it, directories demand it, and sellers of links advertise with it. I wanted to see what moves it at the very beginning.",
      "An AI assistant filled in most of the forms, built most of the small pages and read the numbers. I made the decisions and passed the robot checks. All numbers are from 24 to 30 December 2026 and from one website."
    ],
    "blocks": [
      {
        "h": "The Log: 28 Websites Did Nothing, Then It Moved",
        "image": {
          "src": "/articles/dr-log",
          "width": 2000,
          "height": 1476,
          "phone": {
            "width": 1120,
            "height": 1396
          },
          "alt": "Bar chart of linking websites at seven checks. 26 December: 3, then 9. 27 December: 18, then 21. 28 December: 28 in the morning with a Domain Rating of 0, and 35 in the evening with a Domain Rating of 4. 30 December: 51 with a Domain Rating of 11. The followed ones are 1, 5, 11, 13, 19, 25 and 37.",
          "caption": "Websites that link to enisazemi.me according to Ahrefs, at seven checks. Times are New York time."
        }
      },
      {
        "p": [
          "On the morning of 28 December, 28 websites linked to me and 19 of them with a followed link. The rating was 0. In the evening it was 35 and 25, and the rating was 4. On the morning of 30 December it was 51 and 37, and the rating was 11.",
          "By then 167 listings, profiles and small pages were live. Ahrefs had found less than a third of them. A new link needs time before a tool can count it, so do not judge a campaign in its first week."
        ]
      },
      {
        "h": "Which Links Count the Most",
        "p": [
          "Ahrefs explains the rule in its own article. Only followed links count, and only the first one from each website. What a website passes on is roughly its own rating, divided by the number of websites it links to.",
          "The second half of that rule is the part that most people forget. I calculated the share of each of my 37 followed links:"
        ]
      },
      {
        "table": {
          "wide": true,
          "head": [
            "Website",
            "Rating",
            "Sites it links to",
            "Share"
          ],
          "rows": [
            [
              "Bolt (free pages)",
              "78",
              "3,480",
              "11%"
            ],
            [
              "FreeStartupDirectories",
              "54",
              "2,486",
              "11%"
            ],
            [
              "LaunchUp Club",
              "13",
              "608",
              "11%"
            ],
            [
              "CitableHub",
              "18",
              "1,644",
              "6%"
            ],
            [
              "twelve.tools",
              "86",
              "10,707",
              "4%"
            ],
            [
              "Testimonial",
              "77",
              "10,596",
              "4%"
            ],
            [
              "Base44 (free pages)",
              "90",
              "51,790",
              "0.9%"
            ],
            [
              "SideProjectors",
              "72",
              "42,325",
              "0.9%"
            ],
            [
              "Google Sites",
              "100",
              "696,876",
              "0.07%"
            ],
            [
              "ProvenExpert",
              "91",
              "1,388,467",
              "0.03%"
            ]
          ]
        }
      },
      {
        "p": [
          "These are ten of the 37. The share is my own simple calculation and not a number from Ahrefs.",
          "By this rule the best names bring next to nothing. A page on Google Sites comes from a website with a rating of 100, but it shares that strength with almost 700,000 others. A small list with a rating of 13 counts more than a hundred times as much."
        ]
      },
      {
        "h": "Where the Simple Rule Stops",
        "p": [
          "Between 4 and 11, 12 new websites with a followed link came in. Ten of them are hosts where I built a small page myself, such as Google Sites, Notion, GitHub and Netlify. Nine of the 12 have a rating of 90 or more.",
          "By the simple rule these 12 add only a fifth to the strength of the 25 before them. The rating still went from 4 to 11. Either Ahrefs counted the links of 28 December with a delay, or strong websites weigh more than the simple rule says. I cannot see from the outside which one it is."
        ]
      },
      {
        "h": "The Part That Looks Bad",
        "list": [
          "A link from a page that I built is a link that I gave to myself. Nobody recommended me. The rating does not see that difference, but a person does.",
          "15 of the 37 websites with a followed link have no visitors from search at all, according to Ahrefs.",
          "Ahrefs marks 15 of the 51 linking websites as spam in its own report. The label comes from a computer model, it is not from Google, and it can be wrong. But a client who opens the report will see it."
        ]
      },
      {
        "h": "The Same Website in DR4: Still 0",
        "p": [
          "Ahrefs is working on a new version of the rating. [DR4](https://ahrefs.com/blog/domain-rating-dr4/) gives more weight to links from websites with visitors from search. It is not the default yet, but the values can be looked up.",
          "I looked up mine on the same morning: 0. The middle rating of my 37 followed websites falls from 53 to 13 in the new version. This fits with my [test of 177 listed websites](/articles/directory-backlinks-dr4/), where the middle value fell from 19 to 0."
        ]
      },
      {
        "h": "What Google Made of It",
        "p": [
          "Nothing that I can show. In the same days my pages came into the index, but only after I [asked for it in Search Console](/articles/new-site-indexing-test/). They appear in more searches every day, on average far behind page five. Until 30 December there was one click from Google.",
          "Google does not use Domain Rating. It is a number for people who compare websites."
        ]
      },
      {
        "h": "How I Would Increase a Domain Rating Today",
        "ordered": true,
        "list": [
          "Look at the visitors of a website first. No visitors means no customers now and little weight in the next version.",
          "Look at how many websites it links to. A profile on a platform with a million others is good for your name, hardly for the rating.",
          "Take the few listings where a customer could really look for you, and do not fill in forms for the number alone. Which ones are open and free is in my [test of 90 directories](/articles/seo-directories-tested/).",
          "Build a page on a free host only when it would be useful without the link, for example a small tool.",
          "Publish one thing with your own numbers that somebody wants to quote. This page is my try.",
          "Then ask for links in articles that people read. A software client of mine went [from 12 to 59 in 13 months](/articles/dr-12-to-59-saas-link-building/) with about two such links a month."
        ]
      },
      {
        "h": "Is a Domain Rating of 11 Good?",
        "p": [
          "It is a start and not a result. The scale is logarithmic, so the first steps are the cheapest and each further one needs more. Many websites with a small rating rank well: in my [count of 217 ranking pages](/articles/how-many-backlinks-do-i-need/), 73 of 162 subpages had five linking websites or fewer."
        ]
      },
      {
        "h": "What This Log Does Not Prove",
        "p": [
          "It is one website and one week. I cannot say which single link moved the rating, only which ones were new. The rating can fall again when Ahrefs removes websites or switches to the new version.",
          "All 51 websites with their numbers are in one file: [Domain Rating log as CSV](/data/domain-rating-log-2026-12.csv). You can use the numbers in your own article. Please name this page as the source with a link."
        ]
      }
    ]
  },
  {
    "slug": "seo-proposal",
    "title": "SEO Proposal Template: 10 Compared, Free Word File",
    "description": "What belongs in an SEO proposal? I compared ten public templates. All have a price, three count the work, none mentions publisher fees. With a free Word file.",
    "date": "2026-12-28",
    "tag": "SEO costs",
    "minutes": 6,
    "share": "/articles/seo-proposal-share.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "A client project that started with an audit",
    "service": "audit",
    "sources": [
      {
        "label": "Google Search Central: Do you need an SEO?",
        "url": "https://developers.google.com/search/docs/fundamentals/do-i-need-seo"
      }
    ],
    "lead": "An SEO proposal has to say what is wrong with this one website, what will be done about it each month in numbers, what is not included, what it costs and how you can leave. I compared ten public templates. All ten have a section for the price. Only three ask for work that you can count, and none mentions the fees of publishers for links.",
    "intro": [
      "A template is made for the person who sells. So I read ten of them with the eyes of the person who has to say yes, on 28 December 2026. An AI assistant helped to sort the sections.",
      "I am an SEO freelancer and sell this work myself, so I am not neutral. Below you find the comparison, a two-page template and an example with the real numbers of this website."
    ],
    "blocks": [
      {
        "h": "Ten SEO Proposal Templates Side by Side",
        "table": {
          "wide": true,
          "head": [
            "Template",
            "Type",
            "Findings",
            "Numbers",
            "Exit"
          ],
          "rows": [
            [
              "[Shila](https://shila.so/blog/seo-proposal)",
              "Guide with a text to copy",
              "Yes",
              "Yes",
              "Yes"
            ],
            [
              "[PNext](https://performnext.com/usa/blog/seo-proposal-template/)",
              "Guide with a Word file",
              "Yes",
              "Yes",
              "Yes"
            ],
            [
              "[SE Ranking](https://seranking.com/blog/seo-proposal/)",
              "Guide with a file",
              "Yes",
              "Yes",
              "Yes"
            ],
            [
              "[AgencyAnalytics](https://agencyanalytics.com/templates/proposals/seo-proposal)",
              "Software",
              "Yes",
              "No",
              "Yes"
            ],
            [
              "[SEOHive](https://theadminbar.com/seo-weekly/my-tried-and-tested-seo-proposal-template/)",
              "Guide with slides",
              "Yes",
              "No",
              "Yes"
            ],
            [
              "[Ahrefs](https://ahrefs.com/blog/seo-proposal/)",
              "Guide with slides",
              "Yes",
              "No",
              "No"
            ],
            [
              "[OneSuite](https://onesuite.io/blog/seo-proposal-template/)",
              "Software",
              "Yes",
              "No",
              "No"
            ],
            [
              "[PandaDoc](https://www.pandadoc.com/templates/proposals/seo-proposal/)",
              "Software",
              "No",
              "No",
              "Yes"
            ],
            [
              "[Better Proposals](https://betterproposals.io/proposal-templates/seo-proposal-template)",
              "Software",
              "No",
              "No",
              "?"
            ],
            [
              "[Proposify](https://www.proposify.com/proposal-templates/seo-proposal-template)",
              "Software",
              "No",
              "No",
              "No"
            ]
          ]
        }
      },
      {
        "list": [
          "Findings: the template has a place for problems of this one website, before the client signs.",
          "Numbers: it asks for something you can count, such as pages, links or fixes.",
          "Exit: it has a minimum term, a notice period or a rule for the end."
        ]
      },
      {
        "p": [
          "I read the page of each template and did not open every file behind it. The question mark: Better Proposals includes a contract, but the page does not show what it says. The template of SEOHive is described in an article on The Admin Bar."
        ]
      },
      {
        "h": "What Is in the Templates, and What Is Missing"
      },
      {
        "image": {
          "src": "/articles/seo-proposal",
          "width": 2000,
          "height": 1474,
          "phone": {
            "width": 1120,
            "height": 2078
          },
          "alt": "Bar chart, how many of ten SEO proposal templates have a place for: price 10, timeline 10, about the provider 9, findings about the website 7, a way out 6, work in numbers 3, no promise of rankings 3, what is not included 2, who owns the texts 2, fees of publishers 0, links that disappear 0.",
          "caption": "Ten public SEO proposal templates, read on 28 December 2026. Counted is what the page of the template names."
        }
      },
      {
        "p": [
          "The upper half of the chart helps to sell. The lower half helps after the sale, when both sides remember the call differently.",
          "Two gaps matter most for the bill. No template mentions what publishers charge for a link, although several of them list link building as a service. And no template says what happens when a link disappears. In [ten real SEO contracts](/articles/seo-contract/) I found a rule for that only once."
        ]
      },
      {
        "h": "One Template Contradicts Itself",
        "p": [
          "The template of PandaDoc says in its introduction that the agency makes sure your business is \"consistently at the top\" of the results. Further down, in the terms, the company says that it cannot guarantee a precise position.",
          "The second sentence is the true one. Google writes that [no one can guarantee a #1 ranking](https://developers.google.com/search/docs/fundamentals/do-i-need-seo). If you use a template, delete the first kind of sentence. If you receive a proposal, read the terms first and then the introduction."
        ]
      },
      {
        "h": "Eight Sections Are Enough",
        "ordered": true,
        "list": [
          "Your goal, in the words of the client. One or two sentences.",
          "What I found. Three findings about this website, each with an address or a number and the date.",
          "What I will do each month. Only things that can be counted.",
          "What is not included, and what it costs if you want it.",
          "Links, if they are part of it: how many, who chooses the websites, who pays the publishers, what happens when one disappears.",
          "Timeline. What is done after 30, 60 and 90 days, and what the client has to deliver.",
          "Price, minimum term and notice, in one place.",
          "Next step. One action and the date until which the offer is valid."
        ]
      },
      {
        "p": [
          "What I leave out on purpose: a lesson on what SEO is, a page of logos and a list of tools. The client has already decided to talk to you. Put your best similar project into section two, next to the finding it fits."
        ]
      },
      {
        "h": "A Free SEO Proposal Template",
        "p": [
          "The file has two pages and the eight sections above. The fields to fill in are marked, and gray notes say what belongs into the first five sections.",
          "[Download the SEO proposal template (Word)](/downloads/seo-proposal-template.docx)",
          "You can change it and use it for your own business, free and without a link. The proposal is not the contract. When the client says yes, use the [contract template](/articles/seo-contract/) and copy sections three to seven into it."
        ]
      },
      {
        "h": "An Example With Real Numbers",
        "p": [
          "Most examples are about a plumber who does not exist. Here is a short one for my own new website, with its weak numbers of 28 December 2026."
        ]
      },
      {
        "list": [
          "Goal: The first enquiry that comes from a Google search.",
          "Finding 1: 35 websites link to it in Ahrefs, and the Domain Rating is 4 out of 100. Most of the links are profiles and directories.",
          "Finding 2: 30 of 36 pages are on Google. The technical side does not hold it back.",
          "Finding 3: 32 impressions and one click so far. Hardly anybody has seen it.",
          "Each month: Two articles with own data, two links from articles on other websites, one report.",
          "Not included: More directory entries. They were a start, and one click shows their limit.",
          "After 90 days: Six articles online, six links, and a check of which article gets impressions."
        ]
      },
      {
        "p": [
          "Notice what is missing: a promise of traffic. The numbers say what will be done, and finding three says how to see whether it works. More about the start of this website is in the [test of 90 SEO directories](/articles/seo-directories-tested/) and in the [link building report](/articles/link-building-report/)."
        ]
      },
      {
        "h": "How to Read a Proposal in Five Minutes",
        "p": [
          "You have three proposals on the desk. Take a pen and mark each of them:"
        ]
      },
      {
        "list": [
          "Cover the name of your company. Could the text be about any other business? Then it is a brochure.",
          "Circle every number that describes work, not results. No circles means that you do not know what you buy.",
          "Find the sentence that says what is not included.",
          "Write down the last month you would pay for if you gave notice on the first day.",
          "If links are part of it: ask who pays the publishers, and ask for three links from last month."
        ]
      },
      {
        "p": [
          "Then compare the prices. A proposal for $900 with four counted pieces can be cheaper than one for $500 with none. What small plans contain is in the comparison of [13 SEO packages](/articles/seo-packages-small-business/)."
        ]
      },
      {
        "h": "Who Pays for the Findings?",
        "p": [
          "Three real findings take time. SEOHive advises agencies to charge for this work before the proposal, and names £250 to £500. Others do a short check for free and keep the full list for later.",
          "Both are fair if it is said openly. As a client you can take the shortcut: buy a [single audit](/services/seo-audit/) from one person and send the result to everybody who wants to make an offer. Then all of them answer the same problem, and you can compare. What an audit costs is in the [table of eleven prices](/articles/seo-audit-cost/)."
        ]
      },
      {
        "h": "Proposal, Contract or Quote?"
      },
      {
        "table": {
          "head": [
            "Document",
            "What it answers"
          ],
          "rows": [
            [
              "Quote",
              "What does it cost?"
            ],
            [
              "Proposal",
              "What is wrong, what will be done, for how much?"
            ],
            [
              "Contract",
              "What are both sides bound to, and how does it end?"
            ]
          ]
        }
      },
      {
        "p": [
          "For a single audit, a quote by email is enough. For monthly work you want all three answers in writing, and the last one signed."
        ]
      },
      {
        "h": "What This Comparison Does Not Show",
        "list": [
          "Ten templates are a small sample. I took those that came up in a Google search for SEO proposal templates and could be read without an account.",
          "Counted is what the page names. A file behind a sign-up can contain more.",
          "A missing section does not make a template bad. You can add it.",
          "Nobody measured which template wins more clients. Claims about that come from the companies that sell the software."
        ]
      }
    ]
  },
  {
    "slug": "saas-link-building",
    "title": "SaaS Link Building: 300 Links of 12 Small Tools",
    "description": "SaaS link building with real data: I sorted 300 links of 12 small tools. Quoted guides bring 25%, tool lists 17% and integration pages 12%. With a plan.",
    "date": "2026-12-28",
    "tag": "Link building",
    "minutes": 7,
    "share": "/articles/saas-links-share.png",
    "caseSlug": "qr-code-saas",
    "caseLabel": "A client campaign for a SaaS tool",
    "service": "links",
    "dataset": {
      "name": "Link types of 12 small SaaS tools, December 2026",
      "description": "The 25 strongest followed content links of 12 small software tools, counted by type of page (quoted guide, tool list, integration page, customer page and others) and by target (homepage, product or help page, article). 300 links in total.",
      "file": "/data/saas-links-2026-12.csv",
      "type": "text/csv",
      "fields": [
        "tool",
        "link_type",
        "links",
        "to_homepage",
        "to_product_help_or_app_page",
        "to_article_or_guide",
        "date_read"
      ],
      "period": "2026-12-28"
    },
    "sources": [
      {
        "label": "Ahrefs Site Explorer, where the links come from",
        "url": "https://ahrefs.com/site-explorer"
      }
    ],
    "lead": "Small SaaS tools get their strongest links from guides that others quote (25%), tool lists and reviews (17%), articles that name the tool (15%) and integration pages (12%). That is the result for 300 links of 12 tools. Integration pages are the part that most link building plans leave out.",
    "intro": [
      "Guides on SaaS link building tend to name tactics and big brands. I wanted to know what small tools really have. So I took 12 of them, for holiday planning, backups, time tracking, forms, HR, video meetings and similar work. Their Domain Rating is between 51 and 70.",
      "For each tool I read the 25 strongest websites in Ahrefs that link to it with a followed link inside the main content. An AI assistant sorted the 300 links by the title, the address and the type of the page. I sell link building myself, so I am not neutral."
    ],
    "blocks": [
      {
        "h": "Where the Links Come From"
      },
      {
        "image": {
          "src": "/articles/saas-links",
          "width": 2000,
          "height": 1198,
          "phone": {
            "width": 1120,
            "height": 1584
          },
          "alt": "Bar chart, 300 links of 12 small SaaS tools by type of page: quoted guides and numbers 74, tool lists and reviews 50, articles that name the tool 46, integration and partner pages 37, customers in public 29, developer pages 16, own pages 12, everything else 36.",
          "caption": "300 followed links of 12 small SaaS tools by type of page, 28 December 2026. Everything else: copies, spam and links meant for another tool 18, links that are not about the tool 10, news about the company 5, podcasts 3."
        }
      },
      {
        "h": "Which Page Gets the Link",
        "table": {
          "head": [
            "Type of page",
            "Links",
            "Homepage",
            "Product or help",
            "Article"
          ],
          "rows": [
            [
              "Quoted guides",
              "74",
              "0%",
              "4%",
              "96%"
            ],
            [
              "Tool lists",
              "50",
              "64%",
              "32%",
              "4%"
            ],
            [
              "Articles",
              "46",
              "96%",
              "4%",
              "0%"
            ],
            [
              "Integrations",
              "37",
              "24%",
              "73%",
              "3%"
            ],
            [
              "Customers",
              "29",
              "14%",
              "79%",
              "7%"
            ]
          ],
          "wide": true
        },
        "p": [
          "Overall 42% of the links go to the homepage, 31% to a product, help or app page and 27% to an article. For [20 small online shops](/articles/ecommerce-link-building/) the last number was 17%. Software gives more to explain than a product in a shop."
        ]
      },
      {
        "h": "Quoted Guides: 74 Links",
        "p": [
          "Ten of the 12 tools have such links. What gets quoted is narrow:"
        ]
      },
      {
        "list": [
          "Laws, one country per page. Vacation Tracker has pages on the leave laws of many countries, one page per country. UN Women, Workday and four others quote one of them.",
          "Numbers with a date. The statistics on annual leave by Timetastic are quoted by BambooHR, Personio, the HuffPost and Lancaster University.",
          "One subject, explained in many small parts. Teamdeck gets 12 of its 25 links to its articles on project management, among them from the websites of two universities.",
          "An honest experiment. CharlieHR tried unlimited holiday and wrote down why it failed. A psychology journal quotes it."
        ]
      },
      {
        "p": [
          "One example shows the limit. Papertrail makes software for checking safety equipment. Four of its links go to an article about the business model of a clothing brand, and most of them come from pages about fashion. The links are real, but nobody there needs the product. Choose a subject that your customers ask about, not only one that many people quote."
        ]
      },
      {
        "h": "Integration Pages: 37 Links",
        "p": [
          "Eleven of the 12 tools have them. They are also the easiest to plan, because the other company wants the page too.",
          "SimpleBackups is the best example. Backblaze, Wasabi, MEGA and UpCloud sell storage, and each has a help page that explains how to use SimpleBackups with it. That is four strong links from companies that can win a customer with that page.",
          "Go through these places for your own tool:"
        ]
      },
      {
        "list": [
          "App stores and marketplaces: Slack, Microsoft Teams, Xero, ADP, Webflow, Linear.",
          "Automation tools: Zapier, n8n, Pipedream and Tray have pages for the apps they connect.",
          "Help centers of partners. Offer to write the instructions yourself, with screenshots.",
          "Catalogs for AI assistants. Seven of the 300 links come from lists of skills, MCP servers and documentation for AI tools. This kind of page is new. Context7 and ClawHub list projects for free, MCP Market and MCP.so asked for $29 and $69 on the day I looked."
        ]
      },
      {
        "h": "Tool Lists, Alternatives and Reviews: 50 Links",
        "p": [
          "This is the only type that all 12 tools have. Three kinds repeat:"
        ]
      },
      {
        "list": [
          "Profiles on review websites such as TrustRadius, F6S, Product Hunt and AppSumo. You can create most of them in an afternoon.",
          "\"Best tools for\" lists. Many are written by other software companies that sell to the same people but do something else.",
          "\"Alternatives to\" pages for a bigger tool. Buddy Punch is on the pages of Jobber and Housecall Pro as an alternative to Connecteam."
        ]
      },
      {
        "p": [
          "Search for \"best\" plus your category and for the name of your biggest competitor plus \"alternatives\". Write to the author with one fact that is missing in the list: a price, a platform or a limit of the tools that are named."
        ]
      },
      {
        "h": "Articles That Name the Tool: 46 Links",
        "p": [
          "A magazine names a tool in one sentence as an example, and 44 of the 46 links go to the homepage. This is also the type I place for clients: one sentence in an article that already exists and has readers. It is 15% of this list, so it is a part of the plan and not the plan.",
          "My [campaign for a QR code tool](/articles/dr-12-to-59-saas-link-building/) shows what this type can do on its own: two links a month, and the Domain Rating went from 12 to 59 in 13 months. A rating is not traffic, and I say so there."
        ]
      },
      {
        "h": "Customers in Public: 29 Links",
        "p": [
          "Nobody built these links. They exist because customers show the product: an event page made with Sessions, a job ad on the recruiting pages of CharlieHR, a privacy page that names Formcarry as the service behind a form.",
          "If your tool creates something that others can see, let it carry a small link to your website, and let paying customers switch it off. At Sessions, 9 of the 25 strongest links come from customers."
        ]
      },
      {
        "h": "What Not to Copy",
        "p": [
          "28 of the 300 links are worthless for a plan: 18 are copies, spam or meant for another tool with a similar name, and 10 have nothing to do with the tool. Several of the strongest links of Wavebox come from pages of 2012 and 2014 about e-books. They are older than the product, so the address must have had another use before.",
          "That is why I would never copy the link list of a competitor from top to bottom. Read the page behind each link first."
        ]
      },
      {
        "h": "A Plan for the First Six Months",
        "ordered": true,
        "list": [
          "Month 1: list every product yours works with. Ask for an entry in each directory and offer to write the help page.",
          "Month 1: create the free profiles on review websites and in the catalogs for AI assistants.",
          "Month 2: write one page that others need as a source. A law, a number or a comparison, with a date and its sources.",
          "Month 3: collect 30 lists and \"alternatives\" pages for your category and write to the ones where you really fit.",
          "Months 4 to 6: ask for links to the page from month 2, and add articles that name tools like yours.",
          "Every month: note each link with its page, target and date in a [link building report](/articles/link-building-report/), and check whether the old ones are still there."
        ]
      },
      {
        "h": "What This Study Does Not Show",
        "list": [
          "Twelve tools are a small sample, and I chose them by hand.",
          "I looked at the 25 strongest websites per tool, not at all links. Weaker links can have another mix.",
          "Strong means a high Domain Rating here. That is a number from Ahrefs and not from Google.",
          "I cannot see how a link came about, or whether somebody paid for it.",
          "Where one link fits two types, I chose the main purpose of the page. Another person would sort some of them differently."
        ]
      },
      {
        "p": [
          "The counts for each tool are in a [CSV file](/data/saas-links-2026-12.csv). You can use the numbers in your own article. Please name this page as the source with a link."
        ]
      }
    ]
  },
  {
    "slug": "white-label-link-building",
    "title": "White Label Link Building: 7 Price Lists Compared",
    "description": "What does white label link building cost? Seven public price lists side by side, from $41 to $600 a link, what traffic does to the price, and ten questions.",
    "date": "2026-12-28",
    "tag": "Link building prices",
    "minutes": 6,
    "share": "/articles/white-label-share.png",
    "caseSlug": "flying-cat-marketing",
    "caseLabel": "Link building for a B2B SaaS SEO agency",
    "service": "links",
    "sources": [
      {
        "label": "Google Search Central: Spam policies, link spam",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies#link-spam"
      },
      {
        "label": "Google Search Central: Qualify your outbound links",
        "url": "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links"
      }
    ],
    "lead": "White label link building means that somebody else builds the links and your agency delivers them under its own name. In seven public price lists a link costs between $41 and $600. The rating of the website explains a part of that. How many visitors the website must have explains another.",
    "intro": [
      "I read the pages of seven providers that sell to agencies on 28 December 2026. An AI assistant collected the prices.",
      "I sell this service myself, as one person, so I am not neutral. My own price is below, with what it leaves out."
    ],
    "blocks": [
      {
        "h": "Seven White Label Price Lists",
        "table": {
          "wide": true,
          "head": [
            "Provider",
            "If a link disappears",
            "DR 30+",
            "DR 40+",
            "DR 50+"
          ],
          "rows": [
            [
              "[Stan Ventures](https://www.stanventures.com/white-label-link-building-agency/)",
              "Replaced for 12 months",
              "$41",
              "$74",
              "$272"
            ],
            [
              "[LinkBuildingHQ](https://www.linkbuildinghq.com/pricing/)",
              "Replaced for 12 months",
              "$110",
              "$180",
              "$255"
            ],
            [
              "[SEOReseller](https://www.seoreseller.com/guest-posting-services/)",
              "Not found on the page",
              "$119",
              "$219",
              "$319"
            ],
            [
              "[FATJOE](https://fatjoe.com/blogger-outreach/)",
              "Lifetime guarantee",
              "$130",
              "$234",
              "$364"
            ],
            [
              "[Rhino Rank](https://www.rhinorank.io/pricing/)",
              "Replaced for 12 months",
              "$130",
              "$215",
              "$315"
            ],
            [
              "[The HOTH](https://www.thehoth.com/link-outreach/)",
              "Replaced for 6 months",
              "$200",
              "$315",
              "$375"
            ],
            [
              "[Stellar SEO](https://stellarseo.com/white-label-link-building/)",
              "Replaced for 6 months",
              "$297",
              "$397",
              "$600"
            ]
          ]
        },
        "p": [
          "Prices are for one guest post with one link, text included, at the normal price. Stan Ventures and The HOTH had sales on that day, which I left out. SEOReseller and Stellar SEO use the Domain Authority from Moz, The HOTH lets you choose between the two ratings.",
          "Two providers do not fit into the table. [Loganix](https://loganix.com/link-building/) takes $400 for a link in an existing article, whatever the rating, and shows you the page first. [Outreach Monks](https://outreachmonks.com/white-label-link-building-services/) starts at $99 and gives agencies its other prices on request."
        ]
      },
      {
        "h": "Same Rating, Three Times the Price"
      },
      {
        "image": {
          "src": "/articles/white-label",
          "width": 2000,
          "height": 1198,
          "phone": {
            "width": 1120,
            "height": 1664
          },
          "alt": "Bar chart, price of one link on a website with a rating of 40 or higher: Stan Ventures with 100 visits a month 74 dollars, LinkBuildingHQ 180, Rhino Rank with 500 visits 215, SEOReseller 219, Stan Ventures with 500 visits 228, FATJOE with 500 visits 234, The HOTH 315, Stellar SEO with 1,000 visits 397.",
          "caption": "One link on a website with a rating of 40 or higher. The number in brackets is the smallest number of search visits a month that the provider promises. For three providers I found no such number on the page."
        }
      },
      {
        "p": [
          "Look at Stan Ventures, because it sells the same rating twice. A website with DR 40 and 100 visits a month costs $74. With 500 visits it costs $228. The price list names no other difference.",
          "The three offers that promise at least 500 visits lie close together: $215, $228 and $234. That is the nearest thing to a market price I have found in link building. When an offer is far below it, ask how many people visit the website. When it is far above, ask what you get for the difference. Stellar SEO answers that: at least 1,000 visits.",
          "For your client the visits matter more than the rating. A rating can be collected with links from other weak websites. How fast it can disappear again is in my [test of 177 sites from launch directories](/articles/directory-backlinks-dr4/)."
        ]
      },
      {
        "h": "What Stays for the Agency",
        "p": [
          "Outreach Monks writes that most of its agencies resell at 1.8 to 2.5 times the price they pay. With the $215 to $234 from above, your client would pay between $390 and $585 for such a link.",
          "Your client can compare. In my list of [ten link building packages](/articles/link-building-packages-compared/) for end customers the middle price is $350 per link. So a high margin needs a reason that your client can see: the choice of the pages, the check of each website, the report and somebody who answers when a link disappears.",
          "Count your own hours as well. If you check five websites, write to the client twice and build a report, two hours are gone before the first link is live."
        ]
      },
      {
        "h": "Three Ways to Outsource Link Building",
        "list": [
          "Order single links. You choose rating and page, a team delivers in one to six weeks. Good for a few links and for peaks. You often see the website only when the link is live: The HOTH, for example, does not allow approval before publication for this product.",
          "Hand over the campaign. A provider plans and delivers each month, from $500 a month at Rhino Rank up to $2,999 at Stan Ventures for a plan that includes digital PR. Good when link building is a fixed part of what you sell.",
          "Work with one freelancer. You talk to the person who writes the emails, and you approve each website. It is slower, and one person can be ill or full. Good for clients in a narrow field, or in a second language."
        ]
      },
      {
        "p": [
          "I am the third kind. $600 a month covers the work for about four live links in English or German, and if a publisher charges a fee, it comes on top. Your client does not hear my name, and every website, email and link is in a sheet that you can copy into your report. A B2B SaaS agency [hired me for links to its own page](/work/flying-cat-marketing/): 14 live links in two months, each website approved before I wrote to it."
        ]
      },
      {
        "h": "The Risk You Should Not Hide From Your Client",
        "p": [
          "Google counts [buying links for ranking purposes](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) as link spam, and that includes money for a post with a link. Paid links should carry the tag \"sponsored\" or \"nofollow\". The offers in the table are sold as followed links. Stellar SEO even lists \"No Sponsored Tags\" as a feature, and Rhino Rank offers the tag as an option.",
          "The same is true for my work when a publisher asks for a fee. Many websites that take guest posts do, and you know the amount before the money is spent. You decide for your client, but do not promise links that are \"100% safe\". Nobody can keep that promise."
        ]
      },
      {
        "h": "Ten Questions Before the First Order",
        "ordered": true,
        "list": [
          "How many search visits does the website have at least, and in which country?",
          "Can I see and refuse the website before the link goes live?",
          "Which three links did you place last month?",
          "Does the price include the text and the fee of the publisher?",
          "How long do you replace a link that disappears?",
          "Is that longer than the contract with my client?",
          "Do you use the same website for two of my clients, or for their competitors?",
          "Who sees the name of my client, and do you sign a confidentiality agreement?",
          "Do you ever write to my client directly?",
          "Is the report free of your name, also in the file name and in the link to the sheet?"
        ]
      },
      {
        "p": [
          "Question six is easy to forget. If you promise your client twelve months and your provider replaces a link for six, you pay for the second half yourself."
        ]
      },
      {
        "h": "Start With Three Links",
        "p": [
          "Order three links for your own website, not for a client. Four of the seven say on their page that there is no contract or no minimum, so the test costs a few hundred dollars.",
          "Then look at each page with one question: would I show this to my best client without explaining it? Write the links into a list with date, page, target and visits. The [free template for a link building report](/articles/link-building-report/) has the 13 columns I use. Check it again after six months, and you know more about the provider than any review can tell you."
        ]
      },
      {
        "h": "What This Comparison Does Not Show",
        "list": [
          "I did not order from any of the seven. The table is not a ranking.",
          "I took providers that appear in the search for white label link building and publish a price. Many ask you to call.",
          "Prices and sales change. What counts is the page of the provider on the day you order.",
          "The numbers of visits are the promises of the providers. I did not check them."
        ]
      }
    ]
  },
  {
    "slug": "link-building-report",
    "title": "Link Building Report: 13 Columns and a Free Template",
    "description": "What belongs in a link building report? 13 columns for the link list, one page for the client, and the report of my own website as an example. Free Excel file.",
    "date": "2026-12-30",
    "tag": "Link building",
    "minutes": 6,
    "share": "/articles/link-report-share.png",
    "caseSlug": "qr-code-saas",
    "caseLabel": "A client campaign with about two links a month",
    "service": "links",
    "sources": [
      {
        "label": "Google: Search Console, performance report",
        "url": "https://support.google.com/webmasters/answer/7576553"
      }
    ],
    "lead": "A good link building report has two parts: a list with one row for each link, and one page that says what the links did. The list needs 13 columns, and the most useful one is missing in most reports: is the link still there? Below you find the columns, a real example with weak numbers, and a free Excel template.",
    "intro": [
      "Many reports list new links with their Domain Rating and stop there. That tells a client what was bought, not whether it still exists or helped.",
      "I build links for a living and keep such lists myself, so I know the temptation: a high number looks better than a true one."
    ],
    "blocks": [
      {
        "h": "Page One: What the Client Reads",
        "p": [
          "The first page answers five questions, each with one number or one sentence."
        ]
      },
      {
        "list": [
          "How many links were placed this month, and how many of all links are live today?",
          "What did a live link cost, with all publisher fees?",
          "Which pages of the website got the links?",
          "Did those pages get more clicks from Google than the month before?",
          "What did not work, and what happens next month?"
        ]
      },
      {
        "p": [
          "The fourth question is the reason for the whole report. Take the clicks from the [performance report in Search Console](https://support.google.com/webmasters/answer/7576553) and filter by the pages that got links. The number for the whole website hides the effect, because one good article or a holiday moves it more than three links do."
        ]
      },
      {
        "h": "The 13 Columns of the Link List"
      },
      {
        "table": {
          "wide": true,
          "head": [
            "Column",
            "Filled in",
            "What it shows"
          ],
          "rows": [
            [
              "Date placed",
              "Once",
              "Work done this month"
            ],
            [
              "Website",
              "Once",
              "Who links"
            ],
            [
              "Page with the link",
              "Once",
              "So anyone can check"
            ],
            [
              "Target page",
              "Once",
              "Which page should gain"
            ],
            [
              "Anchor text",
              "Once",
              "Too many equal texts"
            ],
            [
              "Link type",
              "At each check",
              "Followed or not"
            ],
            [
              "How it was placed",
              "Once",
              "Article, directory, partner"
            ],
            [
              "Cost with fees",
              "Once",
              "Price of a live link"
            ],
            [
              "Visitors a month",
              "Once",
              "If anybody reads it"
            ],
            [
              "Domain Rating",
              "Once",
              "Only for comparison"
            ],
            [
              "On Google",
              "At each check",
              "If Google knows it"
            ],
            [
              "Status",
              "At each check",
              "Live, changed or gone"
            ],
            [
              "Last check",
              "At each check",
              "How old the status is"
            ]
          ]
        }
      },
      {
        "p": [
          "Nine columns are filled in once and take a minute for each link. The other four are the reason why a list stays honest: link type, Google, status and the day of the last check."
        ]
      },
      {
        "h": "A Real Example With Weak Numbers",
        "p": [
          "Most examples in articles like this are invented and look great. So here is the report for my own website, four days after I started to list it."
        ]
      },
      {
        "table": {
          "head": [
            "enisazemi.me, morning of 28 December 2026",
            "Number"
          ],
          "rows": [
            [
              "Pages with a link, live",
              "154"
            ],
            [
              "Of them followed",
              "81"
            ],
            [
              "Linking websites that Ahrefs knows",
              "28"
            ],
            [
              "Domain Rating",
              "0"
            ],
            [
              "Own pages on Google",
              "30 of 36"
            ],
            [
              "Impressions on Google in seven days",
              "32"
            ],
            [
              "Clicks on Google so far",
              "1"
            ]
          ]
        }
      },
      {
        "p": [
          "A report that shows only the first row sounds like success: 154 links in four days. The other rows say what is true. They are profiles, directories and free pages, almost half of them pass no strength, because they are nofollow or only a mention, Ahrefs has found less than a fifth, and the Domain Rating has not moved.",
          "On the evening of the same day, Ahrefs showed 35 linking websites and a Domain Rating of 4. Two days later it was 51 and 11. So write the date next to every number, and do not call a zero final in the first week. An 11 is still near the bottom of a scale that ends at 100, and it says nothing about visitors.",
          "The right sentence below this table is not \"great start\". It is: \"The base is done and it brought one click. The next month goes into links from articles.\" A client can work with that sentence. More about the first links is in the [test of 90 SEO directories](/articles/seo-directories-tested/)."
        ]
      },
      {
        "h": "Count Live Links, Not Placed Links",
        "p": [
          "Websites change. A text gets rewritten, a blog moves, a company closes, and your link is gone without a message. A report that adds up all links ever placed grows every month, even when the real number falls.",
          "So do not delete the row when a link disappears. Set it to \"gone\" and keep it in the sum of the costs. The price of a live link then rises, and that is the number that matters. If you paid for ten links at $150 and two are gone, a live link has cost $188, not $150.",
          "Check new links after a month and all links twice a year. If you work with a provider, agree on a time in which a lost link is replaced. In [ten public SEO contracts](/articles/seo-contract/) I found such a rule only once."
        ]
      },
      {
        "h": "Numbers That Look Good and Say Little",
        "list": [
          "Domain Rating as the headline. It is a number from Ahrefs, not from Google, and free pages on large hosts show the rating of the host. In a [study of 500 shop links](/articles/ecommerce-link-building/) the worthless pages had a higher middle value than the good articles.",
          "The number of all backlinks. One link in a footer can count a thousand times. Count websites.",
          "Average positions for the whole website. They move when new keywords appear.",
          "A screenshot without a date or a source.",
          "Traffic of the linking website as if it were yours. Look at the visitors that came through the link, for example under referrals in your analytics."
        ]
      },
      {
        "h": "The Free Template",
        "p": [
          "The file has three sheets: the report for the client, the link list and a short guide. You fill in the list and the yellow cells. The template counts the live links, the costs and the checks that are too old."
        ]
      },
      {
        "image": {
          "src": "/articles/link-report",
          "width": 2000,
          "height": 1362,
          "phone": {
            "width": 1120,
            "height": 1508
          },
          "alt": "First page of the template with example values: links placed 3 this month and 4 in total, live today 3 and 3, live and followed 2 and 2, on Google 2 and 2, gone or changed 0 and 1, cost 470, cost per live link 157.",
          "caption": "The first table of the template with example values. The lost link stays in the total, so the cost for each live link is honest."
        }
      },
      {
        "p": [
          "[Download the link building report template (Excel)](/downloads/link-building-report-template.xlsx)",
          "It also opens in Google Sheets: upload it to Drive and open it there. Use it and change it as you like, also for clients."
        ]
      },
      {
        "h": "How Often to Report",
        "p": [
          "Once a month is enough. Links need weeks until Google and the tools find them, so weekly numbers are mostly noise. A short weekly note on the work itself is a different thing and useful. For small budgets with one or two links a month, a report every two months says more.",
          "If you are the client, ask for the list as a file and not only as a PDF. The list belongs to you, and you will need it when you change the provider."
        ]
      },
      {
        "h": "What a Report Cannot Prove",
        "p": [
          "When clicks rise after new links, the links can be the reason, and so can a better text, a season or a weaker competitor. A single month proves nothing in either direction. Compare pages with new links to similar pages without them, and look at three months at least.",
          "What a realistic number of links is, I explain in [how many backlinks do I need](/articles/how-many-backlinks-do-i-need/). If you want a report like this without the work, see [link building](/services/link-building/)."
        ]
      }
    ]
  },
  {
    "slug": "seo-contract",
    "title": "SEO Contract: 10 Real Terms Compared, Free Template",
    "description": "What belongs in an SEO contract? I read the public terms of ten SEO providers: minimum term, notice, ownership, links. With a free two-page Word template.",
    "date": "2026-12-28",
    "updated": "2026-12-30",
    "tag": "SEO costs",
    "minutes": 7,
    "share": "/articles/seo-contract-share.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "A client project with the full scope",
    "service": "technical",
    "sources": [
      {
        "label": "Google Search Central: Do you need an SEO?",
        "url": "https://developers.google.com/search/docs/fundamentals/do-i-need-seo"
      }
    ],
    "lead": "An SEO contract has to answer six questions: what is delivered each month, what it costs, how you get out, who owns the texts and accounts, what happens to the links, and who is liable for what. I read the public terms of ten SEO providers. With four of them you can leave after about a month. With one, a large client is bound for a year.",
    "intro": [
      "Most providers show their price before their contract. The contract often costs more than the price, because it decides how long you pay. So I read the terms that ten providers from the US, Canada, the UK and Australia publish on their websites, on 28 December 2026. An AI assistant collected the clauses.",
      "I am an SEO freelancer, so I sit on the other side of the table. I am not a lawyer, and this is not legal advice."
    ],
    "blocks": [
      {
        "h": "Ten SEO Contracts Side by Side",
        "table": {
          "wide": true,
          "head": [
            "Provider",
            "Country",
            "Minimum term",
            "Notice",
            "Owner"
          ],
          "rows": [
            [
              "[Complete SEO](https://completeseo.com/terms/)",
              "US",
              "None",
              "End of the paid month",
              "Not said"
            ],
            [
              "[SEO.co](https://seo.co/services-agreement/)",
              "US",
              "None",
              "30 days",
              "Provider"
            ],
            [
              "[Visionary Marketing](https://visionary-marketing.co.uk/terms-and-conditions)",
              "UK",
              "None",
              "30 days",
              "You"
            ],
            [
              "[Merged Media](https://merged.ca/terms/)",
              "Canada",
              "None",
              "30 days",
              "Not said"
            ],
            [
              "[Whitehat](https://whitehat-seo.co.uk/terms-of-service)",
              "UK",
              "3 months",
              "60 days",
              "You"
            ],
            [
              "[Ignite SEO](https://www.igniteseo.co.uk/terms-of-service/)",
              "UK",
              "3 months",
              "3 months",
              "Not said"
            ],
            [
              "[WebFX](https://www.webfx.com/marketing-terms-conditions/)",
              "US",
              "6 months",
              "15 days",
              "You"
            ],
            [
              "[LocaliQ](https://localiq.com/au/legal/terms-and-conditions/seo-product-terms/)",
              "Australia",
              "6 cycles",
              "7 days before the end",
              "Provider"
            ],
            [
              "[Quantum Web](https://www.quantumweb.com.au/dm-terms-and-conditions)",
              "Australia",
              "6 months",
              "30, 90 or 180 days",
              "You"
            ],
            [
              "[The SEO Works](https://www.seoworks.co.uk/terms-and-conditions/)",
              "UK",
              "In the proposal",
              "30 days before the term ends",
              "Provider"
            ]
          ]
        },
        "p": [
          "Owner means who owns the finished texts. These are the standard terms on the website. A signed proposal can say something else. LocaliQ counts in payment cycles, not in months. Quantum Web asks for 30 days up to a monthly budget of A$4,999, for 90 days up to A$14,999 and for 180 days above that."
        ]
      },
      {
        "h": "The Earliest Way Out"
      },
      {
        "image": {
          "src": "/articles/seo-contract",
          "width": 2000,
          "height": 1382,
          "phone": {
            "width": 1120,
            "height": 1988
          },
          "alt": "Bar chart, months until the first possible end of the contract: Complete SEO 1, SEO.co 1, Visionary Marketing 1, Merged Media 1, Whitehat 3, WebFX 6, LocaliQ 6 cycles, Ignite SEO 6, Quantum Web 7 to 12 depending on the budget.",
          "caption": "First possible end if you give notice as early as the terms allow. The SEO Works is not in the chart, because its term is set in each proposal. For Quantum Web the bar shows the smallest budget."
        }
      },
      {
        "p": [
          "The minimum term is only half of the answer. What counts is the first day on which you can really be out."
        ]
      },
      {
        "list": [
          "Notice inside the minimum term. At Whitehat you can give notice during the first three months, and the contract ends with them. At WebFX the notice has to arrive 15 days before the last month of the first six.",
          "Notice on top of the minimum term. At Ignite SEO the right to give notice starts when the three months are over, and then the notice runs for three more. Three months become six.",
          "Notice by budget. At Quantum Web a large client pays for six months plus 180 days of notice, so about a year.",
          "Renewal for the same length. At The SEO Works the contract renews for as long as the first term. Miss the date with a 12-month term, and you have signed another 12 months."
        ]
      },
      {
        "p": [
          "One question settles all of this: \"If I sign today and want to leave as soon as I can, what is the last month I pay for?\" Ask for the answer as a date, by email."
        ]
      },
      {
        "h": "Who Owns the Texts You Paid For",
        "p": [
          "Four of the ten contracts give the finished work to the client, three of them once everything is paid. Three keep rights with the provider, and three do not mention the question at all.",
          "The wording matters. In the terms of SEO.co, the client gets a license to use the finished texts for normal business. At The SEO Works, everything that arises from the work belongs to the company, and the client gets a license for the changes on the website. That can work well for years. It becomes a problem when you sell the business, or when you move the texts to a new website.",
          "If the contract is silent, add one sentence: \"All texts, images and code made for the client belong to the client once the invoice is paid.\" The same goes for accounts. Search Console, Analytics and the Business Profile should be registered to you from the first day, with the provider as a user."
        ]
      },
      {
        "h": "Nobody Guarantees a Ranking, and That Is a Good Sign",
        "p": [
          "None of the ten promises a position in Google, and nine say so directly. Google puts it like this: \"[No one can guarantee a #1 ranking on Google](https://developers.google.com/search/docs/fundamentals/do-i-need-seo).\" If a provider does promise one, the promise is the warning.",
          "What a contract can guarantee is the work: four pages improved, two links placed, one report by day five. The weakest contracts are not the ones without a ranking guarantee. They are the ones without a number of anything."
        ]
      },
      {
        "h": "The Clause That Is Usually Missing: Links",
        "p": [
          "Links are often the largest part of the bill, and the contracts say the least about them. In only one of the ten I found a rule for links that disappear: SEO.co replaces or refunds a link that is removed within 90 days.",
          "Four sentences are enough to close the gap:"
        ]
      },
      {
        "list": [
          "The provider sends a list with every link, the page it is on, the page it points to and the date.",
          "Fees for publishers are agreed before they arise.",
          "A link that disappears within an agreed time is replaced.",
          "Links stay in place when the contract ends."
        ]
      },
      {
        "p": [
          "The last one sounds obvious. Ask anyway, because some offers on the market are rented links that vanish with the last payment. More on what a price for links includes is in the [comparison of ten link building packages](/articles/link-building-packages-compared/). A list for the check is in the [link building report template](/articles/link-building-report/)."
        ]
      },
      {
        "h": "How Much You Get Back When Something Goes Wrong",
        "p": [
          "In eight of the ten contracts I found a limit for damages. It runs from the fees of the last 30 days (Merged Media) and three months (WebFX, Visionary Marketing) to twelve months (Whitehat, LocaliQ, Quantum Web, The SEO Works). Ignite SEO is in the middle with six.",
          "For a small website that is usually fine. If most of your sales come from search, a limit of one month does not cover a failed website move. Then a backup and a written approval before each large change are worth more than a higher limit."
        ]
      },
      {
        "h": "Before You Sign: Seven Checks",
        "ordered": true,
        "list": [
          "Find the numbers. How many pages, links or hours do you get each month?",
          "Write down the last month you would pay for if you gave notice as early as possible.",
          "Look for \"renew\". Does the contract continue month by month or for a whole new term?",
          "Check who owns texts and accounts.",
          "Check what happens to links and who pays the publishers.",
          "Ask what you get in the last week: list of links, list of changes, access.",
          "Send your changes by email and wait for a yes. A friendly answer on the phone is not part of the contract."
        ]
      },
      {
        "h": "A Free SEO Contract Template",
        "p": [
          "I wrote a template in plain language: two pages, 16 short sections, the fields to fill in are marked. It runs from month to month, gives the finished work to the client and has a section for links. Both sides can use it.",
          "[Download the SEO contract template (Word)](/downloads/seo-contract-template.docx)",
          "You can change it and use it for your own business, free and without a link. It is a starting point and not legal advice. Laws differ between states and countries, so let a lawyer read it before you sign, above all for the sections on liability and the end of the contract."
        ]
      },
      {
        "h": "Do You Need a Contract at All?",
        "p": [
          "For a single audit, an email with the scope, the price and the date is often enough. For monthly work, write it down, also with a freelancer you like. A contract is not a sign of distrust. It is the list of answers to questions that are easy today and hard in month seven.",
          "If a provider has no contract, use the template above and offer to fill it in yourself. The reaction tells you a lot. Before the contract comes the [SEO proposal](/articles/seo-proposal/), which explains the plan and the price."
        ]
      },
      {
        "h": "What This Comparison Does Not Show",
        "list": [
          "Ten contracts are a small sample. I took providers whose terms are public and mention SEO. Many send their contract only with the offer.",
          "I read the terms on one day. Providers change them, so read the current version.",
          "I describe the clauses that matter to a client and leave out many others.",
          "Terms say nothing about the quality of the work. A strict contract can come with good work, and a friendly one with none."
        ]
      },
      {
        "p": [
          "What the monthly fee itself looks like is in the comparison of [SEO packages for small business](/articles/seo-packages-small-business/), and all prices are in the [SEO price list](/articles/seo-price-list/). My own prices are on the [pricing page](/pricing/)."
        ]
      }
    ]
  },
  {
    "slug": "ecommerce-link-building",
    "title": "Ecommerce Link Building: 500 Links of 20 Small Shops",
    "description": "Ecommerce link building with real data: I sorted 500 links of 20 small online shops. Topic articles, gift guides and shop guides bring half of them.",
    "date": "2026-12-28",
    "tag": "Link building",
    "minutes": 7,
    "share": "/articles/ecommerce-links-share.png",
    "caseSlug": "qr-code-saas",
    "caseLabel": "A client campaign with about two links a month",
    "service": "links",
    "dataset": {
      "name": "Link types of 20 small online shops, December 2026",
      "description": "The 25 strongest followed content links of 20 small online shops, counted by type of page (gift guide, review, podcast, directory and others) and by target (homepage, product or category, guide). 500 links in total.",
      "file": "/data/ecommerce-links-2026-12.csv",
      "type": "text/csv",
      "fields": [
        "shop",
        "link_type",
        "links",
        "to_homepage",
        "to_product_or_category",
        "to_guide_or_info_page",
        "date_read"
      ],
      "period": "2026-12-28"
    },
    "sources": [
      {
        "label": "PR Newswire: when to pitch holiday gift guides",
        "url": "https://www.prnewswire.com/resources/articles/gift-guide-press-release-strategy/"
      },
      {
        "label": "Etsy Seller Handbook: getting your products into gift guides",
        "url": "https://www.etsy.com/seller-handbook/article/28525490099"
      }
    ],
    "lead": "Small online shops get their strongest links from articles about their topic (29%), gift guides and deal pages (12%), pages that quote a guide on the shop (12%) and product roundups or tests (9%). That is the result for 500 links of 20 shops. Press releases brought 4 of the 500.",
    "intro": [
      "Most guides on ecommerce link building list tactics. I wanted to know which links small shops really have. So I took 20 independent shops from the US, for candles, tea, pens, climbing holds, fishing flies, plants, hot sauce, toys, leather goods, dog collars, socks and knives. Their Domain Rating is between 26 and 50.",
      "For each shop I read the 25 strongest websites in Ahrefs that link to it with a followed link inside the main content. An AI assistant sorted the 500 links by the title, the address and the type of the page. I sell link building and [SEO for online shops](/services/ecommerce-seo/) myself, so I am not neutral."
    ],
    "blocks": [
      {
        "h": "Where the Links Come From"
      },
      {
        "image": {
          "src": "/articles/ecommerce-links",
          "width": 2000,
          "height": 1382,
          "phone": {
            "width": 1120,
            "height": 1864
          },
          "alt": "Bar chart of 500 links by type: articles on the topic 146, gift guides and deal pages 62, pages that quote a guide of the shop 59, roundups and tests 46, directories and company profiles 35, podcast pages 26, forums and social posts 26, stories about the shop 22, partners and events 20, everything else 58.",
          "caption": "500 followed links of 20 small online shops by type of page, 28 December 2026. Everything else: copies and image collections 27, own profiles 16, public documents and personal pages 11, press releases 4."
        }
      },
      {
        "p": [
          "Three things stand out. About two of three links are in articles, not on lists of businesses. More than one in five comes from pages that recommend products. And the classic press release hardly appears."
        ]
      },
      {
        "h": "Which Page of the Shop Gets the Link",
        "p": [
          "46% of all links go to the homepage, 37% to a product or a category and 17% to a guide or an information page. The type of the link decides it:"
        ]
      },
      {
        "table": {
          "wide": true,
          "head": [
            "Type of page",
            "Links",
            "Homepage",
            "Product or category",
            "Guide"
          ],
          "rows": [
            [
              "Articles on the topic",
              "146",
              "53%",
              "45%",
              "2%"
            ],
            [
              "Gift guides and deals",
              "62",
              "29%",
              "69%",
              "2%"
            ],
            [
              "Pages that quote a guide",
              "59",
              "0%",
              "0%",
              "100%"
            ],
            [
              "Roundups and tests",
              "46",
              "37%",
              "54%",
              "9%"
            ],
            [
              "Stories about the shop",
              "22",
              "95%",
              "0%",
              "5%"
            ],
            [
              "Directories and profiles",
              "35",
              "94%",
              "6%",
              "0%"
            ]
          ]
        }
      },
      {
        "p": [
          "If you want links to product pages, gift guides and roundups are the way. For software the picture is different: I did the same count for [300 links of 12 SaaS tools](/articles/saas-link-building/). If a category page needs help and nobody links to categories in your market, write the guide and link from the guide to the category."
        ]
      },
      {
        "h": "Articles on Your Topic: 146 Links",
        "p": [
          "This is the largest group, and 19 of the 20 shops have such links. A newspaper explains how to make candles and names a shop for the material. A cooking website explains three kinds of breakfast tea and names a tea shop. The shop is a source or an example, not the subject.",
          "You cannot order these links, but you can make them likely. Offer facts that a writer needs: how long something lasts, what beginners get wrong, what sells in which month. Put your name, a photo and a direct email address on the page about you. And answer the question of a journalist on the same day."
        ]
      },
      {
        "h": "Gift Guides and Deal Pages: 62 Links",
        "p": [
          "15 of the 20 shops are in at least one of them. The hot sauce shop has 13 of its 25 links from there: gifts for fathers, for nurses, for people who love food. The product is not in \"the best hot sauces\", it is in a list for a kind of person.",
          "Timing decides. [PR Newswire](https://www.prnewswire.com/resources/articles/gift-guide-press-release-strategy/) names July or August for print magazines and late September to October for websites. [Etsy](https://www.etsy.com/seller-handbook/article/28525490099) tells its sellers that smaller regional magazines work on their guides from August to October. In December you are too late for this year, but it is the best month to collect names: search for \"gifts for\" plus your kind of customer and write down who published a list."
        ]
      },
      {
        "h": "Guides on Your Own Shop: 59 Links",
        "p": [
          "13 shops have links to a guide, but two of them hold 23 of the 59. The tea shop has 13, the shop for climbing holds has 10. Both answer questions that come up long before somebody buys."
        ]
      },
      {
        "list": [
          "How to build a climbing wall: quoted by a blog for parents and by four radio stations that ran the same article.",
          "Seven areas of early childhood development, on a toy shop: quoted by a publisher of university textbooks, an association of librarians and a news website.",
          "How to measure loose leaf tea: quoted in a report of the Canadian government.",
          "How to tighten a climbing hold: quoted in a university study on the screws of climbing holds.",
          "Should a dog wear a collar or a harness: quoted by another pet shop."
        ]
      },
      {
        "p": [
          "None of these guides is about a product. They explain a measure, a comparison or a step that other writers need and do not want to explain themselves. Of all 84 links to guides and information pages, only one goes to the announcement of a sale.",
          "Before you write one, ask in how many articles on other websites your page could be the footnote. If the answer is zero, write a different one."
        ]
      },
      {
        "h": "Roundups and Tests: 46 Links",
        "p": [
          "\"The 13 best places to buy houseplants online\", \"The best 25 tackle shops in America\", \"The 9 best beeswax candles\": 16 of 20 shops are in lists like these. Their titles are the words that customers type before they buy, so such a page can bring orders and not only a link.",
          "Search for \"best\" plus your product and \"where to buy\" plus your product, and open the first 20 results. Write to the author only when you can say what is missing: \"Your list has no shop that ships plants in winter. We do, with a heat pack.\" Leave out the sentence about how much you love the blog."
        ]
      },
      {
        "h": "Stories and Podcasts: 48 Links",
        "p": [
          "22 links come from stories about the shop or its owner, mostly in local media: a company in Seattle that makes candles by hand, a new hot sauce shop in Berkeley, a pet shop from Fargo on national television. The reason is usually the place or the owner. A paper from your own region is the first address, not the last.",
          "26 links are podcast pages. One episode counts several times, because players such as iHeart, Podimo and Poddtoppen copy the show notes with their links. Five of the 26 belong to a podcast that a plant shop makes itself."
        ]
      },
      {
        "h": "The Easy Part: Directories, Partners and Events",
        "p": [
          "35 links come from directories, company profiles and coupon pages, 20 from partners, suppliers and events. They seldom move a ranking on their own, but most need one form or one email:"
        ]
      },
      {
        "list": [
          "Suppliers that show a list of dealers or stockists.",
          "Trade fairs with a page for each exhibitor.",
          "Lists such as \"made in\" plus your state, and the chamber of commerce.",
          "Charities and clubs that you support anyway.",
          "Customers who use your product and like to say so, for example a café with your tea."
        ]
      },
      {
        "p": [
          "How much general directories bring is a separate question. I tested it with my own website: [SEO directories tested](/articles/seo-directories-tested/)."
        ]
      },
      {
        "h": "Do Not Sort by Domain Rating Alone",
        "p": [
          "27 of the 500 links are worthless: copied product photos, automatic pages without an author, articles on hacked websites. Their middle Domain Rating is 87. For gift guides it is 78.5, for articles 78.",
          "The reason is simple. Junk likes to sit on free addresses of large hosts, and tools show the rating of the host. If you sort a list of prospects by Domain Rating, the worst pages are at the top. Look at the page first, then at its visitors, then at the rating. More on this in [directory backlinks and the new Domain Rating](/articles/directory-backlinks-dr4/)."
        ]
      },
      {
        "h": "A Plan for the First Six Months",
        "ordered": true,
        "list": [
          "Week 1: write to all suppliers, trade fairs and clubs that already know you. Ask for the link on the page where they list others.",
          "Weeks 2 to 4: write one guide that other writers can quote. One is enough, but with own photos, numbers and a clear answer in the first lines.",
          "Month 2: make a list of 30 roundups and tests in your market, and write to the ten that miss something you have.",
          "Month 3: offer your local paper one story, with a reason why now.",
          "Months 4 to 6: collect gift guides of the last season and prepare a short text, a price and good photos for each product. Send them in the window of each publication."
        ]
      },
      {
        "p": [
          "How many links you need depends on the pages that already rank. The count is explained in [how many backlinks do I need](/articles/how-many-backlinks-do-i-need/), and what providers charge is in the [comparison of link building packages](/articles/link-building-packages-compared/)."
        ]
      },
      {
        "h": "What These Numbers Do Not Show",
        "list": [
          "20 shops are a small sample, and I chose them. All of them sell something with a story. For phone cases or printer ink the picture is different.",
          "I took the 25 strongest websites per shop. Among the weaker ones, directories and copies are probably more common.",
          "I sorted by title, address and page type and did not open all 500 pages. Some links would fit into two groups.",
          "I cannot see how a link came about, or whether somebody paid for it or sent a free product.",
          "One of the 20 shops has announced its closure in the meantime. Its links are still there.",
          "The same article on several websites counts several times, for example a report on Darjeeling tea on five public radio websites."
        ]
      },
      {
        "h": "Use the Data",
        "p": [
          "The counts for each shop, by type of page and target, are in one file: [link types of 20 shops as CSV](/data/ecommerce-links-2026-12.csv). You can use the numbers in your own article. Please name this page as the source with a link."
        ]
      },
      {
        "p": [
          "If you would rather hand this over: I build links for small businesses, with a public monthly price. See [link building](/services/link-building/) and [prices](/pricing/)."
        ]
      }
    ]
  },
  {
    "slug": "seo-price-list",
    "title": "SEO Price List: 89 Public Prices for Five Services",
    "description": "What does SEO cost? 89 public prices in one list: packages, local SEO, audits, hours and links, with the lowest, middle and highest price and a free CSV.",
    "date": "2026-12-30",
    "tag": "SEO costs",
    "minutes": 5,
    "share": "/articles/seo-price-list-share.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "A client project with the full scope",
    "service": "technical",
    "dataset": {"name": "SEO price list, December 2026", "description": "89 public prices of 84 SEO providers in US dollars, euros and pounds: monthly packages, local SEO plans, audits, freelance time and single links. Each row has the provider, the address of the price page, the price, the currency, the unit, a note and the day it was read.", "file": "/data/seo-price-list-2026-12.csv", "type": "text/csv", "fields": ["service", "provider", "source_url", "price", "currency", "unit", "note", "date_read"], "period": "2026-12-26/2026-12-28"},
    "sources": [
      {
        "label": "Ahrefs: SEO pricing, survey of 439 people",
        "url": "https://ahrefs.com/blog/seo-pricing/"
      }
    ],
    "lead": "The smallest monthly SEO package costs $299 in the middle, a local SEO plan $448, an SEO audit $500, one hour of a freelancer $249 and one link $350. These are the middle values of 55 public prices in US dollars. With the prices in euros and pounds the list has 89 prices from 84 providers, and you can download all of them.",
    "intro": [
      "I read the price pages for seven comparisons between 26 and 28 December 2026. This page puts them into one list. An AI assistant collected the prices from the pages of the providers.",
      "I sell SEO myself, so I am not neutral. [My own prices](/pricing/) are public too, but they are not part of the numbers below."
    ],
    "blocks": [
      {
        "h": "The Price List",
        "table": {
          "wide": true,
          "head": [
            "Service",
            "Prices",
            "Lowest",
            "Middle",
            "Highest"
          ],
          "rows": [
            [
              "[One link](/articles/link-building-packages-compared/), smallest package",
              "10",
              "$131",
              "$350",
              "$440"
            ],
            [
              "[Local SEO](/articles/local-seo-cost/), a month",
              "12",
              "$199",
              "$448",
              "$750"
            ],
            [
              "[SEO audit](/articles/seo-audit-cost/), once",
              "11",
              "$349",
              "$500",
              "$2,500"
            ],
            [
              "[One hour](/articles/seo-freelance-rates/) of a freelancer",
              "9",
              "$45",
              "$249",
              "$400"
            ],
            [
              "[SEO package](/articles/seo-packages-small-business/), a month",
              "13",
              "$149",
              "$299",
              "$2,900"
            ],
            [
              "SEO audit in Germany and Austria",
              "15",
              "€299",
              "€500",
              "€2,500"
            ],
            [
              "SEO package in Germany, a month",
              "14",
              "€150",
              "€495",
              "€2,490"
            ]
          ]
        },
        "p": [
          "Middle means the median: half of the providers charge less, half charge more. Every price is the smallest size that the provider sells. Prices in euros stay in euros. Five more prices for freelance time are in pounds or euros and are only in the file, because five are too few for a middle value."
        ]
      },
      {
        "h": "The Clearer the Unit, the Smaller the Gap",
        "image": {
          "src": "/articles/seo-price-list",
          "width": 2000,
          "height": 1192,
          "phone": {
            "width": 1120,
            "height": 1488
          },
          "alt": "Bar chart, highest price divided by lowest price: one link 3.4 times, local SEO 3.8, audit 7.2, audit in Germany and Austria 8.4, one hour 8.9, SEO package in Germany 16.6, SEO package in US dollars 19.5.",
          "caption": "Highest price divided by the lowest price for the same kind of service. 84 public prices, without the five hourly and day rates in pounds and euros, December 2026."
        }
      },
      {
        "p": [
          "The most useful number in this list is not a price. It is the gap between the cheapest and the most expensive provider.",
          "One link is one link, and the prices stay within a factor of 3.4. A local SEO plan covers one location, and the factor is 3.8. An \"SEO package\" can be ten keywords and one blog post for $189, or two pieces of content or links a month for $2,900. The word is the same, the work is not, and the factor is 19.5.",
          "So a price comparison works well for links and audits, and badly for packages. Before you compare two packages, write down what each one delivers in a month. If you cannot count it, you cannot compare it."
        ]
      },
      {
        "h": "What $500 Buys",
        "p": [
          "The same budget, at the middle price of each service:"
        ]
      },
      {
        "table": {
          "head": [
            "You buy",
            "For $500"
          ],
          "rows": [
            [
              "Monthly package",
              "One month, with $201 left"
            ],
            [
              "Local SEO plan",
              "One month, with $52 left"
            ],
            [
              "SEO audit",
              "One audit"
            ],
            [
              "Freelancer",
              "Two hours"
            ],
            [
              "Links",
              "One link, with $150 left"
            ]
          ]
        }
      },
      {
        "p": [
          "For a new website, this table speaks against starting with a monthly plan. An audit costs about as much as one month and tells you which of the other four you need. If the audit finds three technical problems, two hours can be the better purchase than twelve months of a package."
        ]
      },
      {
        "h": "How Much Does SEO Usually Cost a Month?",
        "p": [
          "19 of the 25 monthly plans in US dollars start at $499 or less. Over a year, the middle package comes to $3,588 and the middle local plan to $5,376.",
          "That is the entry price, not the average bill. Many providers sell larger sizes as well, and the price pages say little about which size a normal customer ends up with. Ask for that directly: \"Which plan do customers like me have after six months?\""
        ]
      },
      {
        "h": "What the List Does Not Show",
        "list": [
          "Only providers with a public price are in it. Many agencies name a price only after a call, so the whole market can look different.",
          "It shows the smallest size. A provider with a cheap start can have expensive larger sizes.",
          "The hourly prices come from people who sell a single hour of advice. In a [survey by Ahrefs](https://ahrefs.com/blog/seo-pricing/) with 439 answers, the average hour costs $111.",
          "Ten to fifteen prices per service are a small sample. One more provider can move the middle.",
          "It says nothing about quality. I read price pages, not results."
        ]
      },
      {
        "h": "Download the Data",
        "p": [
          "All 89 prices are in one file, with provider, link to the price page, price, currency, unit, what is included and the day of reading: [SEO price list as CSV](/data/seo-price-list-2026-12.csv).",
          "You can use the file and the numbers for your own article, table or chart. Please name this page as the source with a link, so that readers can check how the prices were collected."
        ]
      },
      {
        "h": "The Comparisons Behind the List",
        "p": [
          "Each service has its own page with the full table of providers:"
        ]
      },
      {
        "list": [
          "[Link building packages: 10 providers](/articles/link-building-packages-compared/)",
          "[Local SEO cost: 12 smallest monthly plans](/articles/local-seo-cost/)",
          "[SEO audit cost: 11 public prices](/articles/seo-audit-cost/)",
          "[SEO freelance rates: 14 hour and day prices](/articles/seo-freelance-rates/)",
          "[SEO packages for small business: 13 providers](/articles/seo-packages-small-business/)"
        ]
      },
      {
        "p": [
          "The German prices are explained in German, for [packages](/de/artikel/seo-pakete-preise/) and for [audits](/de/artikel/seo-audit-kosten/). If you want to know what a price brings back, put your own numbers into the [SEO ROI calculator](/tools/seo-roi-calculator/)."
        ]
      }
    ]
  },
  {
    "slug": "local-seo-cost",
    "title": "Local SEO Cost: 12 Smallest Monthly Plans Compared",
    "description": "What does local SEO cost? The smallest plan at 12 providers with a public price, what you can count in it, and which part you only need to pay for once.",
    "date": "2026-12-28",
    "updated": "2026-12-30",
    "tag": "SEO costs",
    "minutes": 6,
    "share": "/articles/local-seo-cost-share.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "A client project with city pages",
    "service": "technical",
    "sources": [
      {
        "label": "Google Business Profile Help: Tips to improve your local ranking",
        "url": "https://support.google.com/business/answer/7091"
      },
      {
        "label": "BrightLocal: price of single citations",
        "url": "https://www.brightlocal.com/citation-builder/"
      },
      {
        "label": "Ahrefs: SEO pricing, survey of 439 people",
        "url": "https://ahrefs.com/blog/seo-pricing/"
      },
      {
        "label": "SEO Bandwagon: price pages of 653 local SEO agencies in the US",
        "url": "https://seobandwagon.com/seo-services/local-seo-monthly-service-packages"
      }
    ],
    "lead": "The smallest monthly local SEO plan costs between $199 and $750 at twelve providers that publish a price. Six of them ask less than $400, the other six ask $497 or more. I read all twelve pages on one day, 28 December 2026.",
    "intro": [
      "Part of the work in these plans is done once. That is the point most price pages leave out, and further down there is a sum that shows how much it is worth.",
      "I sell monthly SEO myself, so I am not neutral. My own plan covers technical and on-page work for a website and not the Google Business Profile, so it is not in this table. An AI assistant collected the prices from the pages of the providers."
    ],
    "blocks": [
      {
        "h": "What the Smallest Local SEO Plan Costs",
        "image": {
          "src": "/articles/local-seo-cost",
          "width": 2000,
          "height": 1678,
          "phone": {
            "width": 1120,
            "height": 2198
          },
          "alt": "Bar chart of the smallest monthly local SEO plan at twelve providers: Your Firm Growth 199 dollars, SEO Bandwagon 249 dollars, Affordable SEO Services 299 dollars, Mainstreethost 299 dollars, Nexalit 350 dollars, W3era 399 dollars, SEOTechPro 497 dollars, BrightLocal 499 dollars, Contractor SEO 499 dollars, SEO Ninja 499 dollars, SEO Monthly Package 649 dollars, HouseCall SEO 750 dollars.",
          "caption": "List prices for one location, 28 December 2026. Mainstreethost shows its price for yearly billing."
        }
      },
      {
        "h": "12 Local SEO Packages Compared",
        "table": {
          "wide": true,
          "head": [
            "Provider",
            "Contract",
            "What you can count",
            "Price"
          ],
          "rows": [
            [
              "[Your Firm Growth](https://yourfirmgrowth.com/local-seo-packages/)",
              "No yearly contract",
              "20 citations, 5 pages improved",
              "$199"
            ],
            [
              "[SEO Bandwagon](https://seobandwagon.com/seo-services/local-seo-monthly-service-packages)",
              "Month to month",
              "Software agents do the work, you approve it",
              "$249"
            ],
            [
              "[Affordable SEO Services](https://theaffordableseoservices.com/local-seo-services/)",
              "Month to month, 30 days notice",
              "No number next to the price",
              "$299"
            ],
            [
              "[Mainstreethost](https://mainstreethost.com/marketing/local-seo-service/)",
              "Billed yearly",
              "No number next to the price",
              "$299"
            ],
            [
              "[Nexalit](https://nexalitservices.com/local-seo-packages)",
              "Not stated",
              "2 posts, 2 pages improved, 5 citations a month",
              "$350"
            ],
            [
              "[W3era](https://www.w3era.com/seo/pricing/local-seo-packages/)",
              "Monthly, quarterly or yearly",
              "No number next to the price",
              "$399"
            ],
            [
              "[SEOTechPro](https://seotechpro.com/pricing/)",
              "Month to month",
              "4 posts a month, 25 citations, 2 pages improved",
              "$497"
            ],
            [
              "[BrightLocal](https://www.brightlocal.com/local-seo-services/)",
              "Not stated",
              "Profile and content plan, your own team builds the pages",
              "$499"
            ],
            [
              "[Contractor SEO](https://www.contractor-seo.com/pricing/)",
              "Month to month",
              "2 new pages a month",
              "$499"
            ],
            [
              "[SEO Ninja](https://www.seoninja.com/pricing-plans/local-seo-pricing/)",
              "Month to month",
              "6 posts a month, 25 citations",
              "$499"
            ],
            [
              "[SEO Monthly Package](https://seomonthlypackage.com/)",
              "3 months, then monthly",
              "1 article and 3 pages improved a month, 10 citations",
              "$649"
            ],
            [
              "[HouseCall SEO](https://housecallseo.com/affordable-seo-for-contractors/)",
              "Month to month",
              "2 articles or 1 page, and 5 links a month",
              "$750"
            ]
          ]
        },
        "p": [
          "A citation is an entry with your name, address and phone number in a directory. A post is a short update in your Google Business Profile. \"Not stated\" means that I did not find it on the page with the price."
        ]
      },
      {
        "h": "Why Averages Show a Higher Price",
        "p": [
          "The survey by Ahrefs puts local SEO at $1,557 a month on average, and at about $1,150 for freelancers. SEO Bandwagon looked at the price pages of 653 local SEO agencies in August 2026. About nine in ten publish no price. Among the 33 with a monthly SEO price, the middle one is $1,199.",
          "My twelve numbers are lower for two reasons. I only took the smallest plan of each provider, and these pages are written for small businesses with one location. If you get an offer for $1,200 a month, it is not unusual. It should just contain more than the plans in this table."
        ]
      },
      {
        "h": "Citations Are Paid Once, Not Every Month",
        "p": [
          "Five of the twelve plans name a number of citations. BrightLocal sells single citations from $3.20 each, paid once. So 25 citations are worth about $80, and 10 are worth $32.",
          "The same is true for the first set-up of the profile. SEOTechPro sells it on its own for $297, once. Both together come to $377:"
        ]
      },
      {
        "table": {
          "head": [
            "What you buy",
            "First year"
          ],
          "rows": [
            [
              "Profile set-up and 25 citations, once",
              "$377"
            ],
            [
              "Smallest plan in the table, $199 a month",
              "$2,388"
            ],
            [
              "Plan for $499 a month",
              "$5,988"
            ],
            [
              "Plan for $750 a month",
              "$9,000"
            ]
          ]
        },
        "p": [
          "This does not make the plans a bad deal. They also contain work that repeats: posts, new pages, articles, links and reviews. But it gives you the most useful question of all: what exactly happens in month six, when the profile is finished and the citations are placed?"
        ]
      },
      {
        "h": "What 90 Directories Taught Me",
        "p": [
          "In December I tried to list my own website in [90 directories](/articles/seo-directories-tested/). After two days, 17 entries were live, and 4 of them had a followed link. The rest wanted a review, a password, a phone call or money.",
          "So 25 finished citations are real work, and a much higher number within a month deserves a second look. Ask for the list of addresses at the end, not for the number."
        ]
      },
      {
        "h": "What No Local SEO Plan Can Sell You",
        "p": [
          "Google names three factors for local results: relevance, distance and prominence. Distance is how far your business is from the person who searches. Nobody can change that with a monthly fee.",
          "Google also writes that there is no way to request or pay for a better local ranking. A plan pays for the work of a person. It does not buy a place on the map, so a guaranteed position is a reason to stop reading."
        ]
      },
      {
        "h": "What You Can Do Yourself for Free",
        "ordered": true,
        "list": [
          "Claim and verify your Google Business Profile, and choose the main category that fits best.",
          "Fill in every field: hours, holidays, services, phone number, website.",
          "Add your own photos, and new ones a few times a year.",
          "Ask every customer for a review, with a direct link, and answer all of them.",
          "Write the same name, address and phone number on your website.",
          "Give every service its own page on your website."
        ],
        "p": [
          "None of this needs an agency. I made a [checklist with 12 points for the profile](https://business-profile-checklist.simdif.com/). For the pages on your website, the [free SEO check](/tools/website-check/) tests 15 points without a sign-up."
        ]
      },
      {
        "h": "Which Budget Fits",
        "table": {
          "wide": true,
          "head": [
            "Your situation",
            "Reason",
            "Start with"
          ],
          "rows": [
            [
              "Profile is empty or not verified",
              "It costs nothing but time",
              "Do it yourself"
            ],
            [
              "Profile is good, website is not",
              "The problem is not local",
              "One audit"
            ],
            [
              "One location, few competitors",
              "Little work repeats",
              "Set-up once"
            ],
            [
              "Several services or cities",
              "New pages are needed each month",
              "Monthly plan"
            ],
            [
              "Strong competitors with many reviews",
              "Links and content take months",
              "Monthly plan"
            ]
          ]
        },
        "p": [
          "If you do not know where the problem is, a [single audit](/services/seo-audit/) is cheaper than the first month of most plans here. If you sell outside one town, compare the [general SEO packages](/articles/seo-packages-small-business/) too."
        ]
      },
      {
        "h": "How Many Customers Pay for It?",
        "p": [
          "Divide the monthly price by what you earn with one order, after your costs. An example: a plan for $499 and a profit of $80 for each order. You need seven extra orders a month before the plan earns anything.",
          "For a roofer, one order can pay for several months. For a barber it takes many haircuts, so the free list above should come first. The [ROI calculator](/tools/seo-roi-calculator/) does the sum month by month."
        ]
      },
      {
        "h": "Questions to Ask Before You Sign",
        "ordered": true,
        "list": [
          "What happens in month one, and what happens in month six?",
          "Which directories do you use, and do I get the addresses?",
          "Who owns the Google Business Profile and the new pages when I leave?",
          "How many new pages do you write, and who approves them?",
          "How do you ask for reviews? Paid or invented reviews break the rules of Google.",
          "What is the price for a second location?",
          "How do you measure calls and requests, not only positions?"
        ]
      },
      {
        "h": "What This Comparison Does Not Prove",
        "p": [
          "I did not buy any of the plans, and I do not rank them. The providers came up in web searches for local SEO prices. A number of posts or pages says nothing about their quality. What other SEO services cost is in my [SEO price list](/articles/seo-price-list/).",
          "Prices change, so read the page of the provider on the day you decide. For links alone, I compared [ten link building packages](/articles/link-building-packages-compared/) in the same way. And before you sign, read [what ten SEO contracts say](/articles/seo-contract/) about notice and ownership."
        ]
      }
    ]
  },
  {
    "slug": "seo-packages-small-business",
    "title": "SEO Packages for Small Business: 13 Smallest Plans",
    "description": "I read the smallest monthly SEO package at 13 providers. The table shows price, contract and what you can count, and one simple division shows the rest.",
    "date": "2026-12-30",
    "tag": "SEO costs",
    "minutes": 6,
    "share": "/articles/seo-packages-share.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "A client project with the full scope",
    "service": "technical",
    "sources": [
      {
        "label": "WebFX: SEO pricing, hourly rates for consulting",
        "url": "https://www.webfx.com/seo/pricing/"
      },
      {
        "label": "Google Search Central: Spam policies, link spam",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies#link-spam"
      }
    ],
    "lead": "The smallest monthly SEO package costs between $149 and $2,900 at thirteen providers that publish their price, and the middle price is $299. I read all pages on one day, 28 December 2026. What stands behind the price differs far more than the price itself.",
    "intro": [
      "I sell monthly SEO myself, so I am not neutral. Every price below links to its source, and my own plan stands in the same table, including one thing that my page does not say either.",
      "An AI assistant collected the prices from the pages of the providers. They are list prices for one website, and I only compared the smallest monthly plan of each provider."
    ],
    "blocks": [
      {
        "h": "The Price of the Smallest Package",
        "image": {
          "src": "/articles/seo-packages",
          "width": 2000,
          "height": 1780,
          "phone": {
            "width": 1120,
            "height": 2340
          },
          "alt": "Bar chart of the smallest monthly SEO package at thirteen providers: Mainstreethost 149 dollars, SEOTonic 189, WebSEOTrends 199, Affordable SEO Services, Expert SEO Freelance, SEO Specialist USA and The Ranking Store 299 each, Aazz Agency and Third Marble Marketing 499 each, SEO Ninja 599, Elsner 749, ECOSIRE 1,499, WebFX 2,900.",
          "caption": "List prices from the provider pages, 28 December 2026. Mainstreethost shows its price for yearly billing."
        }
      },
      {
        "h": "13 SEO Packages Compared",
        "table": {
          "wide": true,
          "head": [
            "Provider",
            "Contract",
            "What you can count",
            "Price"
          ],
          "rows": [
            [
              "[Mainstreethost](https://www.mainstreethost.com/seo-packages/)",
              "Billed yearly",
              "No number on the page",
              "$149"
            ],
            [
              "[SEOTonic](https://www.seotonic.com/packages/)",
              "Not stated",
              "10 keywords, 1 blog post",
              "$189"
            ],
            [
              "[WebSEOTrends](https://webseotrends.com/seo-packages/)",
              "Month to month",
              "Up to 15 keywords",
              "$199"
            ],
            [
              "[Affordable SEO Services](https://theaffordableseoservices.com/affordable-seo-packages/)",
              "Month to month, 30 days notice",
              "Up to 5 pages, 5 to 8 keywords",
              "$299"
            ],
            [
              "[Expert SEO Freelance](https://expertseofreelance.com/fixed-price-seo-packages)",
              "Month to month",
              "5 to 10 pages, 1 post, 5 citations, 15 links",
              "$299"
            ],
            [
              "[SEO Specialist USA](https://www.seospecialistusa.com/seo-packages/)",
              "Not stated",
              "4 articles, 2 to 3 new pages, 5 to 10 page updates, 30 to 40 links",
              "$299"
            ],
            [
              "[The Ranking Store](https://therankingstore.com/affordable-seo-packages/)",
              "Month to month",
              "Up to 10 keywords",
              "$299"
            ],
            [
              "[Aazz Agency](https://aazzagency.com/pricing/seo-pricing)",
              "Not stated",
              "Up to 10 keywords",
              "$499"
            ],
            [
              "[Third Marble Marketing](https://www.thirdmarblemarketing.com/seo-packages)",
              "No long contract",
              "No number on the page",
              "$499"
            ],
            [
              "[SEO Ninja](https://www.seoninja.com/pricing-plans/)",
              "Cancel anytime",
              "15 pages, 4 posts, 15 links, 10 keywords",
              "$599"
            ],
            [
              "[Elsner](https://www.elsner.com/seo-packages/)",
              "Not stated",
              "2 blog posts, 2 guest posts, 4 other texts, 15 keywords",
              "$749"
            ],
            [
              "[ECOSIRE](https://ecosire.com/services/seo/pricing)",
              "Month to month",
              "Up to 30 pages a month",
              "$1,499"
            ],
            [
              "[WebFX](https://www.webfx.com/seo/services/)",
              "6 months",
              "2 pieces of content or links a month",
              "$2,900"
            ],
            [
              "[My own plan](/pricing/)",
              "Not stated",
              "Every task in a shared sheet",
              "$500"
            ]
          ]
        },
        "p": [
          "\"Not stated\" means that I did not find it on the page with the price. It can stand somewhere else or in the contract.",
          "My plan has the same gap that I found at four others: my page does not say how long you are bound. It also gives no number of pages. It pays for technical fixes and on-page work, and [links are a separate package](/services/link-building/)."
        ]
      },
      {
        "h": "Keywords Are Not Work",
        "p": [
          "Eight of the thirteen describe their smallest plan with a number of keywords, from 5 to 100. For three of them it is the only number.",
          "A keyword is a word somebody watches. It does not say how many pages are changed, who writes the text or how many hours go into it. Ten keywords can mean ten rewritten pages or one report with ten lines.",
          "So ask what happens on the website each month. \"Up to 5 pages\" is a small promise, but you can check it. That makes it worth more than \"15 keywords\"."
        ]
      },
      {
        "h": "Divide the Price by the Work",
        "table": {
          "head": [
            "Smallest plan",
            "Pieces a month",
            "Per piece"
          ],
          "rows": [
            [
              "SEO Specialist USA, $299",
              "41 to 57",
              "$5 to $7"
            ],
            [
              "Expert SEO Freelance, $299",
              "21",
              "$14"
            ],
            [
              "SEO Ninja, $599",
              "19",
              "$32"
            ],
            [
              "WebFX, $2,900",
              "2",
              "$750"
            ]
          ]
        },
        "p": [
          "A piece is one article, page, page update, directory entry or link. For WebFX, the $750 is the value that its own page gives for one piece. The other three are the price divided by the pieces, and they come out too high, because the same price also has to pay for research, technical work and the report.",
          "I left the 15 optimized pages of SEO Ninja and the 5 to 10 of Expert SEO Freelance out of the division, because the pages do not say clearly whether that is a monthly number.",
          "Now compare that with the market for links alone. In [ten link building packages](/articles/link-building-packages-compared/) that I read two days earlier, the cheapest link cost $131. A link for $7 is a different product. Directory entries and profile pages can cost that little. A link in an article on a website with real readers does not."
        ]
      },
      {
        "h": "What $299 Pays For in Hours",
        "p": [
          "WebFX writes that SEO consulting costs $75 to $200 an hour. I collected [the public hourly rates of SEO freelancers](/articles/seo-freelance-rates/) separately. At that rate, $299 buys between one and a half and four hours a month.",
          "That is enough for a small job done well: fix the titles on a few pages, repair broken links, look at Search Console and write down what changed. It is not enough for four articles, three new pages and forty links.",
          "When a plan promises that much for that price, there are three explanations: the hours cost far less than in the United States, software does the work, or the pieces are very small. None of the three is a secret you should have to guess, so ask."
        ]
      },
      {
        "h": "When Software Builds the Links",
        "p": [
          "One of the thirteen describes packages in which software automates the texts and \"Tier 1 and Tier 2 link networks\". Google lists \"using automated programs or services to create links to your site\" as an example of link spam in its policies.",
          "I do not know what that does to a single website. I do know that the owner carries the risk, not the seller. If a plan includes links, ask for the addresses of the links from last month before you sign."
        ]
      },
      {
        "h": "What a Small Business Package Should Contain",
        "list": [
          "A first check of the website, so that the work starts with real problems.",
          "Technical fixes that are done, not only listed.",
          "A named number of pages that change each month.",
          "Access to Search Console in your own account.",
          "A list of finished tasks, not only a chart.",
          "One person you can ask."
        ],
        "p": [
          "Links and new articles can wait until the first five are in place. If you do not know yet whether you need a monthly plan at all, a [single audit](/services/seo-audit/) is cheaper: it shows whether there is work for one week or for one year. What an [SEO audit costs](/articles/seo-audit-cost/) at eleven providers is in its own table. And the [ROI calculator](/tools/seo-roi-calculator/) shows how many extra orders a monthly price needs before it pays off."
        ]
      },
      {
        "h": "Package, Retainer or Single Project?",
        "table": {
          "head": [
            "You buy",
            "What is fixed",
            "Fits when"
          ],
          "rows": [
            [
              "Package",
              "Price and list of work",
              "Small site"
            ],
            [
              "SEO retainer",
              "Price and time, the work changes",
              "Site keeps changing"
            ],
            [
              "Project",
              "Price and end date",
              "One known problem"
            ]
          ]
        },
        "p": [
          "An SEO retainer is a monthly fee for a person's time and attention. The list of work is agreed on each month and not on a price page. Many providers use both words for the same thing, so read what is fixed and not what it is called.",
          "The risk is different. With a package you may get pages you do not need. With a retainer you may pay for a quiet month. A short list of finished tasks every month protects you in both cases."
        ]
      },
      {
        "h": "Questions to Ask Before You Sign",
        "ordered": true,
        "list": [
          "Which pages will you change in the first month?",
          "Who does the work, and how many hours is that?",
          "What do you count as a link, and can I see five from last month?",
          "How long am I bound, and what is the notice period?",
          "Do the texts, the accounts and the links stay with me when I leave?",
          "Which costs come on top?"
        ]
      },
      {
        "h": "What This Comparison Does Not Prove",
        "p": [
          "A price page says nothing about the quality of the work. I did not buy any of the thirteen plans, and I do not rank them. I picked them because they came up in web searches about SEO packages and because they publish a price.",
          "Agencies with large clients rarely publish prices, so they are missing here. Prices change as well. Check the page of the provider on the day you buy. For audits, single hours and links, see the [list of 89 SEO prices](/articles/seo-price-list/)."
        ]
      }
    ]
  },
  {
    "slug": "seo-audit-cost",
    "title": "SEO Audit Cost: 11 Public Prices from $349 to $2,500",
    "description": "I read the prices of 11 SEO audits on one day. The table shows price, delivery time and call for each, and what you pay when the site gets larger.",
    "date": "2026-12-28",
    "tag": "SEO costs",
    "minutes": 6,
    "share": "/articles/audit-share.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "A client project that started with an audit",
    "service": "audit",
    "sources": [
      {
        "label": "WebFX: SEO audit pricing, survey of 250 US businesses",
        "url": "https://www.webfx.com/seo/pricing/how-much-does-seo-audit-cost/"
      },
      {
        "label": "Neil Patel: SEO audit pricing",
        "url": "https://neilpatel.com/blog/seo-audit-pricing/"
      },
      {
        "label": "Expert Market: SEO audit cost",
        "url": "https://www.expertmarket.com/seo-services/seo-audit-cost"
      }
    ],
    "lead": "The smallest SEO audit costs between $349 and $2,500 at eleven providers that publish their price, and the middle price is $500. I read all pages on one day, 27 December 2026. What you pay above that depends mostly on the size of the website.",
    "intro": [
      "I sell audits myself, so I am not neutral. Every price below links to its source, and my own offer stands in the same table, with what it leaves out.",
      "An AI assistant collected the prices from the pages of the providers. They are list prices for one website, paid once."
    ],
    "blocks": [
      {
        "h": "The Price of the Smallest Audit",
        "image": {
          "src": "/articles/audit-prices",
          "width": 2000,
          "height": 1576,
          "phone": {
            "width": 1120,
            "height": 1982
          },
          "alt": "Bar chart of the smallest SEO audit at eleven providers: QC Webworks 349 dollars, SEO Freelancer Guru 499, Loganix, Mohsin Ali, WDC Tampa and Reliablesoft 500 each, CRO.media 699, Sarhan Digital 750, Audit Content 997, SEOSkit 999, Corey Fox 2,500.",
          "caption": "List prices from the provider pages, 27 December 2026. CRO.media and Corey Fox audit Shopify shops."
        }
      },
      {
        "h": "11 SEO Audits Compared",
        "table": {
          "wide": true,
          "head": [
            "Provider",
            "Next size",
            "Smallest audit",
            "Delivery in days"
          ],
          "rows": [
            [
              "[QC Webworks](https://qcwebworks.com/services-seo-audit/)",
              "$1,200 with fixes",
              "$349",
              "5"
            ],
            [
              "[SEO Freelancer Guru](https://seofreelancerguru.com/seo-audit-consultant/)",
              "$999, 500 URLs",
              "$499, 100 URLs",
              "Not stated"
            ],
            [
              "[Loganix](https://loganix.com/seo-audits/)",
              "$750",
              "$500",
              "10"
            ],
            [
              "[Mohsin Ali](https://mohsinali.co/audits/)",
              "One size",
              "$500",
              "7"
            ],
            [
              "[WDC Tampa](https://webdesigncompanytampa.org/services/seo-audit/)",
              "One size",
              "$500",
              "5"
            ],
            [
              "[Reliablesoft](https://www.reliablesoft.net/seo-audit-services/)",
              "Quote",
              "From $500",
              "About 14"
            ],
            [
              "[CRO.media](https://cro.media/shopify-seo-audit/)",
              "One size",
              "$699, Shopify",
              "1"
            ],
            [
              "[Sarhan Digital](https://sarhandigital.com/services/seo-audit/)",
              "One size",
              "$750",
              "7 to 10"
            ],
            [
              "[Audit Content](https://audit-content.com/services/seo-audit)",
              "One size",
              "$997",
              "14"
            ],
            [
              "[SEOSkit](https://seoskit.com/packages/seo-audit)",
              "$1,999, 500 pages",
              "$999, 100 pages",
              "5 to 7"
            ],
            [
              "[Corey Fox](https://coreyfox.com/shopify-seo-services/)",
              "One size",
              "$2,500, Shopify",
              "10"
            ],
            [
              "[My own audit](/services/seo-audit/)",
              "One size",
              "$150 public, $300 private",
              "2"
            ]
          ]
        },
        "p": [
          "Most providers count business days. \"One size\" means that the page shows one audit. A larger one may still exist on request. CRO.media shows its $699 next to a higher price of $1,899.",
          "My audit is cheaper because it is smaller: up to 25 pages checked by hand, a crawl of the whole site in Ahrefs, and five slides with an action plan. It does not contain a list of every problem on every page. The $150 version may be published on this site as an example, the $300 version stays private."
        ]
      },
      {
        "h": "What a Larger Website Costs",
        "p": [
          "Two of the eleven publish a price for each size, and the difference is large. SEO Freelancer Guru charges $499 for 100 URLs, $999 for 500 and $2,500 for 2,500. SEOSkit charges $999 for up to 100 pages, $1,999 for up to 500 and $5,999 for up to 1,000.",
          "So the same website with 100 pages costs $499 at one and $999 at the other. The larger package also contains more than a longer list: backlinks, competitors, log files or months of support. Compare the contents before you compare the price per page.",
          "Before you pay for size, count the templates and not the pages. A shop with 5,000 products often has five or six page types, and a mistake in one of them shows up on all of its pages."
        ]
      },
      {
        "h": "What the Price Guides Say",
        "table": {
          "head": [
            "Guide",
            "Price range"
          ],
          "rows": [
            [
              "[WebFX](https://www.webfx.com/seo/pricing/how-much-does-seo-audit-cost/)",
              "$101 to $750 for 43% of 250 US businesses"
            ],
            [
              "[Neil Patel](https://neilpatel.com/blog/seo-audit-pricing/)",
              "$500 to $7,500 for most"
            ],
            [
              "[Expert Market](https://www.expertmarket.com/seo-services/seo-audit-cost)",
              "$500 to $30,000"
            ]
          ]
        },
        "p": [
          "The guides reach much higher than the price pages. One reason is simple: agencies with large clients rarely publish a price, so they are missing in my table. The eleven providers here work mostly for small websites.",
          "Neil Patel also writes that an audit under $500 is usually automated. That is a fair warning, and it applies to me as well. So ask for a sample and look for sentences that could only be about that one website. A tool export does not have any."
        ]
      },
      {
        "h": "The Call and the Credit",
        "table": {
          "head": [
            "Provider",
            "Walkthrough call",
            "Price credited later"
          ],
          "rows": [
            [
              "QC Webworks",
              "30 minutes",
              "Toward any project"
            ],
            [
              "Mohsin Ali",
              "45 minutes",
              "Not stated"
            ],
            [
              "WDC Tampa",
              "15 minutes",
              "Refund with a website project"
            ],
            [
              "Reliablesoft",
              "Yes",
              "Not stated"
            ],
            [
              "CRO.media",
              "Yes",
              "Not stated"
            ],
            [
              "Sarhan Digital",
              "Yes",
              "First month of a plan"
            ],
            [
              "Audit Content",
              "Yes",
              "Not stated"
            ],
            [
              "SEOSkit",
              "From $1,999",
              "Not stated"
            ],
            [
              "Corey Fox",
              "Not stated",
              "Yes, within 30 days"
            ],
            [
              "Loganix",
              "Not stated",
              "Not stated"
            ],
            [
              "SEO Freelancer Guru",
              "$75 before the order",
              "Not stated"
            ]
          ]
        },
        "p": [
          "\"Not stated\" means that I did not find it on the page with the price. A credit is useful if you want to stay with the provider anyway. It is also a reason for them to find work, so ask which findings you could fix without them."
        ]
      },
      {
        "h": "Six Questions Before You Order",
        "ordered": true,
        "list": [
          "Can I see a sample from a website of my size?",
          "How many pages does a person look at, and how many does only a tool see?",
          "Is the list sorted by effect, or do I get 200 warnings?",
          "Who explains the findings to my developer?",
          "Do you need access to Search Console? An audit without it cannot see which pages Google left out, and why.",
          "What happens after the audit, and what does it cost if I do nothing with you?"
        ]
      },
      {
        "h": "When You Do Not Need to Pay",
        "p": [
          "If your website has ten pages, start with the free checks. Search Console shows which pages are indexed, and [a free SEO check](/tools/website-check/) reads a single page and names what is missing. Pay for an audit when you do not know why traffic fell, before a relaunch, or when you are about to sign a monthly contract. What such a contract costs is in my comparison of [13 SEO packages for small business](/articles/seo-packages-small-business/).",
          "An audit alone changes nothing. If you want to know whether the work after it can pay off, put the numbers into the [SEO ROI calculator](/tools/seo-roi-calculator/)."
        ]
      },
      {
        "h": "What This Comparison Does Not Prove",
        "p": [
          "A price page says nothing about the quality of an audit. I did not order from any of the eleven, and I do not rank them. They are here because they show up in a search for audits with a fixed price and because they publish one.",
          "Prices change. Check the page of the provider on the day you buy. How an audit compares with the other services is in my [SEO price list](/articles/seo-price-list/)."
        ]
      }
    ]
  },
  {
    "slug": "seo-freelance-rates",
    "title": "SEO Freelance Rates: 14 Public Hour and Day Prices",
    "description": "I read the hourly and day rates that 14 SEO freelancers and small consultancies publish. The table shows price, smallest booking and what comes with the hour.",
    "date": "2026-12-28",
    "tag": "SEO costs",
    "minutes": 6,
    "share": "/articles/seo-freelance-rates-share.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "A client project with the full scope",
    "service": "technical",
    "sources": [
      {
        "label": "Ahrefs: SEO pricing, survey of 439 people",
        "url": "https://ahrefs.com/blog/seo-pricing/"
      },
      {
        "label": "Nathan Ojaokomo: SEO consultant rates, 186 consultants checked in November 2026",
        "url": "https://nathanojaokomo.com/blog/seo-consultant-rates"
      }
    ],
    "lead": "An hour of freelance SEO costs between $45 and $400 at nine providers that publish a price in US dollars, and the middle price is $249. Five more publish in pounds or euros, from €50 an hour to £450 a day. I read all fourteen pages on one day, 28 December 2026.",
    "intro": [
      "I work as an SEO freelancer myself, so I am not neutral. My own website lists [fixed prices](/pricing/) and no hourly rate, and further down I explain when that helps the buyer and when it does not.",
      "An AI assistant collected the prices from the websites of the providers. Some of the fourteen are one person, some are small consultancies that sell single hours."
    ],
    "blocks": [
      {
        "h": "Nine Hourly Rates in US Dollars",
        "image": {
          "src": "/articles/seo-freelance-rates",
          "width": 2000,
          "height": 1372,
          "phone": {
            "width": 1120,
            "height": 1698
          },
          "alt": "Bar chart of the lowest price for one hour of SEO work at nine providers: Eljo SEO Web 45 dollars, SEO Freelancer Guru 75, The OAG SEO 100, TM Blast 175, Workmatix 249, Assertive Media 250, SEO Optimizers 250, Michal Sieroslawski 398, SEOFrancisco 400.",
          "caption": "Lowest price for one hour without a volume discount, 28 December 2026. The two highest values are single calls, converted to one hour."
        }
      },
      {
        "h": "14 SEO Freelance Rates Compared",
        "table": {
          "wide": true,
          "head": [
            "Provider",
            "Smallest booking",
            "Price"
          ],
          "rows": [
            [
              "[Eljo SEO Web](https://eljoseoweb.com/en/seo-consultant/)",
              "1 hour, first 30 minutes free",
              "$45 an hour"
            ],
            [
              "[SEO Freelancer Guru](https://seofreelancerguru.com/pricing/)",
              "1 hour, with a brief and a written summary",
              "$75 an hour"
            ],
            [
              "[The OAG SEO](https://www.theoagseo.com/on-demand-seo-consulting/)",
              "1 hour, price depends on the task",
              "$100 to $225 an hour"
            ],
            [
              "[TM Blast](https://tmblast.com/services/hourly-seo-consulting/)",
              "Agreed before the start, most projects 1 to 4 hours",
              "$175 an hour"
            ],
            [
              "[Workmatix](https://www.workmatix.com/one-on-one-seo-sem-coaching-sessions-in-minneapolis/)",
              "Coaching session, a strategy session costs $350",
              "$249 an hour"
            ],
            [
              "[Assertive Media](https://www.assertive-media.com/seo-consultancy)",
              "1 hour, $200 an hour from 10 hours",
              "$250 an hour"
            ],
            [
              "[SEO Optimizers](https://seooptimizers.com/seo/consulting/)",
              "Strategy session, implementation costs $150 an hour",
              "$250 an hour"
            ],
            [
              "[SEOFrancisco](https://seofrancisco.com/consultation/)",
              "30 minutes, one decision",
              "$200 a call"
            ],
            [
              "[Michal Sieroslawski](https://michalsieroslawski.com/work-with-me/)",
              "90 minutes, with a check before and a plan after",
              "$597 a call"
            ],
            [
              "[HB Freelance](https://www.hbfreelance.com/pricing)",
              "1 hour, a full day costs £400",
              "£60 an hour"
            ],
            [
              "[Jason Burns](https://jasonburns.co.uk/freelance-seo-consultant)",
              "Half a day for £225",
              "£450 a day"
            ],
            [
              "[Joe Johnson](https://www.joejohnsonseo.com/pricing)",
              "Half a day for £225, VAT included",
              "£450 a day"
            ],
            [
              "[SEO Audits](https://seo-audits.io/seo-consulting-hourly)",
              "1 hour, £150 an hour from 10 hours",
              "£200 an hour"
            ],
            [
              "[Viktor Pasztor](https://viktorpasztor.de/en/seo-costs/)",
              "By the hour, or €400 a month",
              "€50 an hour"
            ]
          ]
        },
        "p": [
          "The table keeps every price in the currency of its page. I did not convert them, because the exchange rate changes and the price on the page does not."
        ]
      },
      {
        "h": "Why the Middle Price Is Higher Than in Surveys",
        "p": [
          "Two larger collections show lower numbers. Ahrefs asked 439 people and found an average of $111 an hour, and nine out of ten charge $150 or less. Nathan Ojaokomo checked 186 consultants in November 2026, and those who publish an hourly price start at a median of $104.",
          "My nine dollar prices are a small and special group. They come from people who sell a single hour of advice to strangers. An hour inside a longer project can cost less, because the first hour with a new client includes getting to know the website.",
          "SEO Optimizers shows this on one page: advice costs $250 an hour, and the same company does the work for $150 an hour."
        ]
      },
      {
        "h": "One Provider, Several Rates",
        "p": [
          "These are the five hourly rates of The OAG SEO, one for each kind of task."
        ],
        "table": {
          "head": [
            "Task",
            "Rate"
          ],
          "rows": [
            [
              "SEO strategy",
              "$225"
            ],
            [
              "Technical SEO",
              "$200"
            ],
            [
              "Keyword analysis",
              "$175"
            ],
            [
              "Local SEO",
              "$150"
            ],
            [
              "Website remediation",
              "$100"
            ]
          ]
        }
      },
      {
        "p": [
          "Deciding costs more than doing. If you already know what has to be fixed, do not pay the strategy rate for it. Ask which rate applies to which part of the work."
        ]
      },
      {
        "h": "The Hour on the Invoice Is Not the Whole Hour",
        "p": [
          "Two of the calls look expensive when you convert them. SEOFrancisco costs $200 for 30 minutes, which is $400 an hour. Michal Sieroslawski charges $597 for 90 minutes, which is $398 an hour.",
          "The second price also pays for a manual check of the store before the call, a one-page briefing and a 30-day plan afterwards. The work outside the call can easily take longer than the call. SEO Freelancer Guru includes a brief and a written summary in the $75 as well.",
          "So the first question is not the rate. It is this: does the clock also run while you prepare, and do I get something in writing?"
        ]
      },
      {
        "h": "Day Rates and Packs",
        "p": [
          "A day is cheaper than eight single hours. HB Freelance charges £60 an hour and £400 a day. Eight single hours would cost £480, so the day saves 17 percent.",
          "Packs work the same way. Assertive Media goes from $250 to $200 an hour when you buy ten hours, and SEO Audits from £200 to £150. That is 20 and 25 percent less. The discount only helps when you use all the hours, so ask when they expire and whether you get money back for the rest.",
          "At £450 a day, an eight hour day comes to about £56 an hour. The two pages with that day rate do not say how many hours their day has, so ask that too."
        ]
      },
      {
        "h": "How Many Hours Does a Problem Need?",
        "p": [
          "TM Blast describes a real case on its page: Bing did not index the main services of a client. The client bought two hours, and that was enough to find and fix the cause. At $175 an hour that is $350.",
          "That is what hours are good for: one clear problem, one question, a second opinion before you sign a contract. SEO Optimizers writes that most websites need about three hours of advice for the major problems.",
          "Hours are a bad way to buy open work. \"Improve my rankings\" has no last hour. For that you need a list of tasks with a price, or a monthly fee with a list of finished tasks. [Thirteen monthly packages](/articles/seo-packages-small-business/) show what that looks like."
        ]
      },
      {
        "h": "Hourly Rate or Fixed Price?",
        "table": {
          "wide": true,
          "head": [
            "You need",
            "Reason",
            "Better choice"
          ],
          "rows": [
            [
              "An answer to one question",
              "You pay for one hour and not for a report",
              "Hourly"
            ],
            [
              "A second opinion",
              "The size is small and known",
              "Hourly"
            ],
            [
              "A check of the whole website",
              "You know the price before the work starts",
              "Fixed"
            ],
            [
              "Repairs from a finished list",
              "Ask for the estimated hours first",
              "Either"
            ],
            [
              "New articles or links",
              "You can count what you get",
              "Fixed per piece"
            ]
          ]
        },
        "p": [
          "I sell fixed prices. My [SEO audit](/services/seo-audit/) costs $150 for up to 25 pages. That is less than one hour at six of the nine dollar prices above, but it is a different product: you get a document of a fixed size, and not my time for any question you like.",
          "A fixed price has a weakness too. It does not tell you how many hours you get, and a provider who works faster earns more. You are paying for the result, so the result has to be described well."
        ]
      },
      {
        "h": "If You Are the Freelancer",
        "p": [
          "Other people's rates tell you what is possible, not what you need. This sum tells you what you need:",
          "Income you want plus costs, divided by the hours you can sell. Here is an example with invented numbers: $60,000 income plus $10,000 for tools, insurance and tax advice is $70,000. If you can sell 20 hours a week in 46 weeks, that is 920 hours. The rate is $76 an hour, before income tax.",
          "The number that is easy to get wrong is the 20. Offers, invoices, learning and looking for clients are work, but nobody pays for those hours."
        ]
      },
      {
        "h": "Questions to Ask Before You Book an Hour",
        "ordered": true,
        "list": [
          "What is the smallest number of hours I can buy?",
          "Does preparation count, or only the call?",
          "Do I get a written summary?",
          "How many hours do you expect for my problem?",
          "Will you ask me before you go over that number?",
          "Who does the work: you or somebody else?",
          "Is tax included in the price?"
        ]
      },
      {
        "h": "What These Rates Do Not Prove",
        "p": [
          "A high rate is not proof of good work, and a low one is not proof of bad work. I did not book any of the fourteen, and I do not rank them. They came up in web searches and publish a price. Many do not: in the count by Nathan Ojaokomo, 83 of 186 consultants had public prices. So this list is not the market. What packages, audits and links cost is in my [SEO price list](/articles/seo-price-list/).",
          "For links, hours are the wrong unit altogether, because you buy pieces. I compared [ten link building packages](/articles/link-building-packages-compared/) by the price of one link. And if you want to know how much you can spend before SEO pays off, the [ROI calculator](/tools/seo-roi-calculator/) does that sum with your own numbers."
        ]
      }
    ]
  },
  {
    "slug": "seo-roi-formula-and-example",
    "title": "SEO ROI: Formula, Example and a Quoted Table Checked",
    "description": "How to calculate SEO ROI with a worked example, and why a table that 936 websites link to shows returns that its own numbers do not allow.",
    "date": "2026-12-28",
    "updated": "2026-12-30",
    "tag": "SEO costs",
    "minutes": 6,
    "share": "/articles/seo-roi-share.png",
    "caseSlug": "flying-cat-marketing",
    "service": "audit",
    "sources": [
      {
        "label": "First Page Sage: SEO ROI Statistics, last updated 25 September 2025",
        "url": "https://firstpagesage.com/reports/seo-roi-statistics-fc/"
      },
      {
        "label": "Aswath Damodaran, NYU Stern: Margins by Sector (US), January 2026",
        "url": "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html"
      }
    ],
    "lead": "SEO ROI is the profit from the extra visitors minus the cost of SEO, divided by the cost of SEO. Two mistakes make the number look better than it is: counting revenue instead of profit, and leaving out the first months. A table that 936 websites link to shows how easily this happens. In 6 of its 19 industries, the ROI is higher than the revenue and the cost next to it allow.",
    "intro": [
      "Search for the return on SEO and you find percentages between 317 and 1,389. Both ends of that range are from [a table by First Page Sage](https://firstpagesage.com/reports/seo-roi-statistics-fc/), an American SEO agency. Ahrefs counted 936 websites with a link to it on 27 December 2026. This article starts with the formula and a small example, so that you can calculate your own number. After that comes the check of the table.",
      "I sell SEO myself, so a high percentage would suit me. An AI assistant collected both tables used here and did the arithmetic on 27 December 2026."
    ],
    "blocks": [
      {
        "h": "The SEO ROI Formula",
        "p": [
          "SEO ROI = (profit from extra visitors − SEO cost) ÷ SEO cost × 100",
          "The profit is what stays after you have paid for the goods or the work: revenue times your margin. You need four numbers for it, and each one has a place where you can look it up."
        ]
      },
      {
        "list": [
          "Extra visitors from Google: clicks in Search Console, without the searches for your own name. Those people were looking for you anyway.",
          "Customers per 100 visitors: key events in Google Analytics, or the number of enquiries you count by hand.",
          "Revenue per customer and margin: your own accounts.",
          "Cost of SEO: the monthly fee, one-time work such as an audit, content, fees of publishers, and the hours of your own team."
        ]
      },
      {
        "h": "A Worked Example With Small Numbers",
        "p": [
          "A business pays $500 a month and $150 once for an audit. SEO brings 150 extra visitors a month when it has its full effect. Two of 100 buy, each spends $800, and the margin is 40 percent. Nothing happens in the first three months, and the full effect is there after twelve."
        ]
      },
      {
        "table": {
          "wide": true,
          "head": ["After", "SEO cost and profit", "SEO ROI", "With revenue"],
          "rows": [
            ["12 months", "$6,150 and $4,800", "−22%", "+95%"],
            ["24 months", "$12,150 and $16,320", "+34%", "+236%"],
            ["36 months", "$18,150 and $27,840", "+53%", "+283%"]
          ]
        }
      },
      {
        "p": [
          "Both columns on the right describe the same business. The SEO ROI says that year one was a loss. The last column counts revenue instead of profit, and it says that the money almost doubled. The month in which cost and profit meet is month 15.",
          "You can put in your own numbers in the [SEO ROI calculator](/tools/seo-roi-calculator/). It shows the break-even month and a table for all 36 months."
        ]
      },
      {
        "h": "The Quoted Table Does Not Add Up",
        "p": [
          "First Page Sage gives two figures for each industry. The first is the return on spend: gross revenue divided by the cost of the campaign. The second is the ROI: net profit divided by the same cost.",
          "For eCommerce the first figure is 3.65. One dollar of SEO brings $3.65 in revenue. Take the dollar away and $2.65 is left, before anybody has paid for the goods. So the ROI cannot be higher than 265 percent. The table says 317 percent. Five other industries have the same problem."
        ]
      },
      {
        "table": {
          "wide": true,
          "head": [
            "Industry",
            "Revenue per $1 of SEO",
            "Highest possible ROI",
            "ROI in the table"
          ],
          "rows": [
            [
              "eCommerce",
              "$3.65",
              "265%",
              "317%"
            ],
            [
              "Higher education",
              "$10.40",
              "940%",
              "994%"
            ],
            [
              "Construction",
              "$7.40",
              "640%",
              "681%"
            ],
            [
              "Financial services",
              "$11.10",
              "1,010%",
              "1,031%"
            ],
            [
              "IT staffing",
              "$7.00",
              "600%",
              "612%"
            ],
            [
              "Legal services",
              "$6.15",
              "515%",
              "526%"
            ]
          ]
        }
      },
      {
        "p": [
          "The highest possible ROI in this table belongs to a company without any other cost. The remaining 13 industries stay below that line, but only just: their numbers only fit when about 92 percent of the revenue or more is profit.",
          "The page also has a row for technical SEO as a service. There, $1.35 of revenue per dollar becomes an ROI of 117 percent. The limit would be 35 percent.",
          "The page does not show the campaigns behind the numbers. Perhaps the two columns come from different campaigns, or the cost of SEO was not taken off. I cannot tell from the outside, and the revenue figures may well be right."
        ]
      },
      {
        "h": "The Same Table With Real Margins",
        "p": [
          "What happens if you keep the revenue and use a normal margin? Aswath Damodaran of NYU Stern publishes [the average gross margin by sector](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html) for listed companies in the US. I multiplied the revenue figure by that margin and took off the cost of SEO."
        ],
        "image": {
          "src": "/articles/seo-roi-margins",
          "width": 2000,
          "height": 1574,
          "phone": {
            "width": 1120,
            "height": 2050
          },
          "alt": "Bar chart of SEO ROI in the First Page Sage table and after the usual gross margin. Real estate 1,389 to 386 percent, medical device 1,183 to 594, manufacturing 813 to 256, B2B SaaS 702 to 528, construction 681 to 14, IT staffing 612 to 70, eCommerce 317 to 21.",
          "caption": "ROI as published, and the same revenue with the average gross margin of the sector. Sources: First Page Sage, Damodaran."
        }
      },
      {
        "p": [
          "Software keeps most of its return, because a new customer costs little to serve. A shop keeps 21 percent instead of 317. In construction, where 15 cents of each dollar are left after the work is paid, 681 percent becomes 14.",
          "So the same SEO result can be excellent for one company and barely worth it for another. The margin decides, and a table of averages does not know yours."
        ]
      },
      {
        "h": "Who These Numbers Are About",
        "p": [
          "The page is open about its sample: campaigns that cost about $120,000 a year, and customers who are worth $10,000 or more over time. A company that spends $500 a month on SEO is not in it.",
          "The same is true for the break-even times of 5 to 14 months in the table. They can be right for those campaigns. For a small budget, calculate with your own waiting time and see whether you can carry the cost until then. If not, a one-time [SEO audit](/services/seo-audit/) is the smaller risk. My own prices, including what I charge a month, are on [the pricing page](/pricing/)."
        ]
      },
      {
        "h": "Five Questions for Any SEO ROI",
        "ordered": true,
        "list": [
          "Is it revenue or profit? Ask for the margin that was used.",
          "Which costs are in it? The fee, content, fees of publishers and your own hours all count. For the fee, see [what small SEO packages cost](/articles/seo-packages-small-business/). For links, compare [what packages really include](/articles/link-building-packages-compared/).",
          "When does the calculation start? It has to include the months in which you paid and nothing happened.",
          "Are searches for the company name taken out?",
          "What happens with half the visitors? If the plan only works in the best case, the price is too high or the keyword is too small."
        ]
      },
      {
        "h": "What This Does Not Prove",
        "p": [
          "It does not prove that SEO is a bad investment. The numbers with real margins are still positive in all seven industries, if the revenue figures are right. I could not check those.",
          "The margins are averages of listed companies, and I had to choose the closest sector: general retail for eCommerce, computer services for IT staffing, engineering and construction for construction, machinery for manufacturing. A small shop can be far away from them. Please do not quote the green bars as the ROI of your industry. Use them as a reason to calculate your own."
        ]
      }
    ]
  },
  {
    "slug": "directory-backlinks-dr4",
    "title": "Directory Backlinks: What 177 Listed Sites Show",
    "description": "I compared 177 sites from launch directories with 109 local businesses. Same Domain Rating today, very different under the new Ahrefs DR4.",
    "date": "2026-12-27",
    "tag": "Directories",
    "minutes": 5,
    "share": "/articles/dr4-share.png",
    "caseSlug": "qr-code-saas",
    "caseLabel": "A client campaign with about two links a month",
    "service": "links",
    "sources": [
      {
        "label": "Ahrefs: DR4, the next version of Domain Rating",
        "url": "https://ahrefs.com/blog/domain-rating-dr4/"
      },
      {
        "label": "Botmonster: DR4 and 359 launch directories",
        "url": "https://botmonster.com/web-dev/new-dr4-from-ahrefs-crushes-93-of-359-saas-launch-directories/"
      },
      {
        "label": "Stan Ventures: DR4 and 1,000 guest post sites",
        "url": "https://www.stanventures.com/research/data-proves-high-dr-no-traffic-sites-hit-hard-by-ahrefs-dr4-update/"
      }
    ],
    "lead": "Launch directories raise a Domain Rating, and most of that gain disappears in the new version of the metric. I compared 177 websites with links from two launch directories with 109 local businesses that got links from two regional magazines. Both groups have about the same Domain Rating today, 19 and 20 in the median. Under the new DR4, the directory group falls to 0 and the local businesses keep 11.",
    "intro": [
      "DR4 is the next version of [Domain Rating by Ahrefs](https://ahrefs.com/blog/domain-rating-dr4/). It gives more weight to links from sites that Ahrefs believes have visitors from search. Ahrefs planned to make it the default on 1 December 2026 and then delayed it without a new date. The new scores can already be looked up.",
      "Two studies came before this one. Botmonster looked at [359 launch directories](https://botmonster.com/web-dev/new-dr4-from-ahrefs-crushes-93-of-359-saas-launch-directories/) and found that 335 of them score lower. Stan Ventures looked at [1,000 guest post sites](https://www.stanventures.com/research/data-proves-high-dr-no-traffic-sites-hit-hard-by-ahrefs-dr4-update/). Both measured the sites that give links. I wanted to know what happens to the sites that receive them."
    ],
    "blocks": [
      {
        "h": "The Two Groups",
        "p": [
          "An AI assistant collected the numbers from Ahrefs on 26 December 2026, and I set the rules."
        ]
      },
      {
        "list": [
          "Directory group: 177 websites with a followed link from Twelve Tools or Findly.tools, two launch directories. Most are small software products.",
          "Local group: 109 websites with a followed link from Westchester Magazine or New Jersey Monthly. Most are restaurants, shops, hotels and local associations. I removed four gambling sites from the original 113."
        ]
      },
      {
        "p": [
          "Both groups follow the same limits: a Domain Rating from 10 to 45 today, and 20 to 200 domains with followed links."
        ]
      },
      {
        "h": "The Result",
        "image": {
          "src": "/articles/dr4-test-results",
          "width": 2000,
          "height": 1474,
          "phone": {
            "width": 1120,
            "height": 1770
          },
          "alt": "Bar chart of median ratings, DR today and DR4. Sites with directory links: 15 to 0 with 20 to 39 linking domains, 19 to 0 with 40 to 79, 29 to 6.5 with 80 to 200. Local businesses: 20 to 4.7 with 40 to 79 linking domains, 19 to 12 with 80 to 200.",
          "caption": "Median DR today and DR4 for both groups, by number of domains with followed links. Ahrefs data, read on 26 December 2026."
        }
      },
      {
        "table": {
          "wide": true,
          "head": [
            "Group, by linking domains",
            "Sites",
            "DR today",
            "DR4",
            "DR4 below 1"
          ],
          "rows": [
            [
              "Directories, 20 to 39",
              "76",
              "15",
              "0",
              "76%"
            ],
            [
              "Directories, 40 to 79",
              "63",
              "19",
              "0",
              "68%"
            ],
            [
              "Local, 40 to 79",
              "29",
              "20",
              "4.7",
              "24%"
            ],
            [
              "Directories, 80 to 200",
              "38",
              "29",
              "6.5",
              "37%"
            ],
            [
              "Local, 80 to 200",
              "78",
              "19",
              "12",
              "5%"
            ]
          ]
        }
      },
      {
        "p": [
          "All ratings are medians. The local group has only two sites with fewer than 40 domains, so that row is missing.",
          "The last two rows say the most. With 80 to 200 linking domains, the directory sites look stronger today, 29 against 19. In DR4 the order turns around, 6.5 against 12.",
          "Of the 177 directory sites, 115 end below 1. In the local group it is 11 of 109."
        ]
      },
      {
        "h": "Why the Same Number of Links Counts Less",
        "p": [
          "This part is my explanation and not a measurement. Most of the small launch directories I checked in Ahrefs have close to zero visitors from search. If the sites that link to you have no visitors, DR4 gives those links little weight. Local businesses tend to collect links from newspapers, tourism pages and event calendars, and people do look those up.",
          "It is not the word \"directory\" that decides. It is whether anybody visits the page."
        ]
      },
      {
        "h": "Seventeen Directory Sites Kept 15 or More",
        "p": [
          "Some sites in the directory group did well: 17 of 177 keep a DR4 of 15 or more, and nine sites in the group even gain. I looked at the links of several of the winners. They had followed links from places with real search traffic next to their directory links. The directories did not hurt them. They were just not what carried them."
        ]
      },
      {
        "h": "What I Do Differently Now",
        "p": [
          "I should say where I stand. My own site is new, and I have submitted it and [my free SEO check](/tools/website-check/) to many directories, including both launch directories in this test. More than 100 listings and profiles are live. In [my first directory test](/articles/seo-directories-tested/) I counted which ones follow the link and which ones Google may index. I did not look at their visitors. Now I do:"
        ]
      },
      {
        "ordered": true,
        "list": [
          "Look up the search traffic of a directory before you fill in the form. With almost none, expect almost nothing from the link.",
          "Take the listings that your customers could really use: review sites, business profiles, a directory for your trade or your town.",
          "Do not pay for a package of 100 submissions. The sites in this test show what such a link profile is worth in DR4.",
          "Do not put a badge on every page to get one more followed link from a site without visitors.",
          "Spend the saved hours on one thing that a visited site wants to link to. Own numbers work well for that. More on this in [how many backlinks you need](/articles/how-many-backlinks-do-i-need/)."
        ]
      },
      {
        "h": "What This Does Not Prove",
        "p": [
          "It does not prove that directory links hurt. Nothing in the numbers says that a site ranks worse because of them. Domain Rating is a metric by Ahrefs, not by Google, and a lower number does not change your position in the results.",
          "The groups also differ in more than their links. The median local business has links from 114 domains, the median directory site from 44, so compare the rows of the table and not only the totals. Many local businesses are also decades old, while many of the software products are new. Two directories and two magazines are a small choice of sources. And Ahrefs was still adjusting DR4 when I took the numbers, so the final scores can be different.",
          "What it does show is that the number of linking domains alone says little. If a report celebrates 100 new referring domains, ask how many of them have visitors. That is also the first thing I check when I [plan link building](/services/link-building/) for a client."
        ]
      }
    ]
  },
  {
    "slug": "how-many-backlinks-do-i-need",
    "title": "How Many Backlinks Do I Need? 217 Ranking Pages Counted",
    "description": "I counted the links behind 217 first page results for 30 keywords. 73 of 162 subpages had five linking websites or fewer. How to find your own number.",
    "date": "2026-12-26",
    "updated": "2026-12-29",
    "tag": "Link building",
    "minutes": 6,
    "share": "/articles/backlinks-share.png",
    "caseSlug": "qr-code-saas",
    "caseLabel": "A client campaign with about two links a month",
    "service": "links",
    "sources": [
      {
        "label": "Ahrefs: Domain Rating, what it is and what it is good for",
        "url": "https://ahrefs.com/blog/domain-rating/"
      }
    ],
    "lead": "For one page, often fewer than you think. I counted the linking websites behind 217 pages on the first page of Google for 30 keywords. The middle subpage had nine of them, and 73 of 162 subpages had five or fewer. The catch is the website around the page: most of those subpages sit on strong domains.",
    "intro": [
      "The usual answers to this question run from \"a few\" to \"300 to 500\". Both can be true, because they count different things. A homepage collects every link a business ever gets. The page that ranks for one service often has almost none of its own.",
      "An AI assistant pulled the numbers from Ahrefs and did the arithmetic. I sell link building, so I have an interest in the answer. The full list of keywords is at the end, so you can check it."
    ],
    "blocks": [
      {
        "h": "What I Counted",
        "p": [
          "The list of 30 keywords was fixed before any link count was read: ten local searches in New York, ten business services and ten types of software. For each one I took the normal results on page one, without ads, maps and AI answers. That left 217 pages, six to eight per keyword.",
          "For every page I noted two things from Ahrefs. Referring domains are the different websites that link to that exact address. [Domain Rating](https://ahrefs.com/blog/domain-rating/), or DR, is the strength of the links to the whole website, from 0 to 100."
        ]
      },
      {
        "h": "Subpages Need Few Links of Their Own",
        "image": {
          "src": "/articles/backlinks-needed-results",
          "width": 2000,
          "height": 1004,
          "phone": {
            "width": 1120,
            "height": 1352
          },
          "alt": "Stacked bars of 162 ranking subpages by number of referring domains. Local searches: 29 of 39 have five or fewer. Business services: 32 of 60. Software: 12 of 63, and 27 of 63 have more than 100.",
          "caption": "162 subpages on the first page of Google for 30 keywords, by number of referring domains. Ahrefs data, read on 26 December 2026."
        },
        "table": {
          "head": [
            "Type of search",
            "Subpages",
            "Middle number of referring domains",
            "Five or fewer"
          ],
          "rows": [
            [
              "Local, New York",
              "39",
              "2",
              "29"
            ],
            [
              "Business services",
              "60",
              "4.5",
              "32"
            ],
            [
              "Software",
              "63",
              "59",
              "12"
            ],
            [
              "All",
              "162",
              "9",
              "73"
            ]
          ],
          "wide": true
        },
        "p": [
          "The type of search changes the answer more than anything else. A page for a local service ranks with a handful of links or none. For software keywords, 27 of 63 subpages have more than 100 linking websites.",
          "Yelp alone holds 16 of the 162 places, with almost no links to the single pages. Without Yelp, the middle number for all subpages rises from 9 to 14."
        ]
      },
      {
        "h": "The Website Around the Page Does the Work",
        "p": [
          "Of the 73 subpages with five or fewer linking websites, 47 sit on a domain with DR 70 or more. Yelp, Reddit and large companies seem to need almost no links to the single page. The links to the rest of the website probably help it.",
          "Only 15 of the 73 are on a website with DR 50 or less. They are the interesting ones for a small business. They show up for 10 of the 30 keywords, among them \"tax accountant nyc\", \"technical seo services\" and \"dental billing services\". So a small website can reach page one with a good subpage and hardly any links to it. It does not happen for every keyword."
        ]
      },
      {
        "h": "A Thousand Links Can Mean Very Little",
        "p": [
          "55 of the 217 results are homepages. The middle homepage has 1,025 referring domains, which sounds like a reason to order a thousand links. Look at the strength and the picture changes.",
          "20 of these homepages have a DR below 20, and 16 of those 20 still have more than 500 linking websites. One plumber has 1,014 linking websites and DR 4. Small sites often collect hundreds of junk links without doing anything. A client of mine had [1,863 linking domains and DR 0](/articles/why-i-did-not-disavow-1863-spam-domains/).",
          "So the number alone says little. A handful of links from [real websites on your topic](/services/link-building/) is a different thing from a thousand scraped directories."
        ]
      },
      {
        "h": "Where a Small Website Can Compete",
        "table": {
          "head": [
            "Type of search",
            "Keywords with a DR 50 or lower website on page one"
          ],
          "rows": [
            [
              "Local, New York",
              "10 of 10"
            ],
            [
              "Business services",
              "7 of 10"
            ],
            [
              "Software",
              "3 of 10"
            ]
          ]
        },
        "p": [
          "If the whole first page is above DR 70, a few links to one page will probably not close the gap. Pick a narrower keyword first. For \"law firm billing software\", a vendor with DR 38 is on page one. For the broader \"help desk software\", the weakest website has DR 55."
        ]
      },
      {
        "h": "How to Find Your Own Number",
        "ordered": true,
        "list": [
          "Search your keyword in a private window and copy the normal results.",
          "Cross out Yelp, Reddit, marketplaces and big brands. You are not competing with their links.",
          "Look up the rest in a backlink checker, by exact page and not by domain. Write down referring domains and DR.",
          "Find the weakest website of your type on that page. Its numbers are your first goal, not the average.",
          "Compare it with your own site. My [free SEO check](/tools/website-check/) shows the Domain Rating of any domain."
        ],
        "p": [
          "If your DR is close and your page is not on page one, the page is the more likely problem, not the links. Then [on-page work](/services/on-page-seo/) comes first."
        ]
      },
      {
        "h": "How to See How Many Backlinks a Site Has",
        "p": [
          "Two free places answer this, one for your own website and one for any other."
        ]
      },
      {
        "list": [
          "Your own website: open the [Links report](https://support.google.com/webmasters/answer/9049606) in Google Search Console. It shows which websites link to you and which of your pages they link to.",
          "Any website: enter the domain in a free backlink checker, for example [the one by Ahrefs](https://ahrefs.com/backlink-checker/). Read the number of linking websites, often called referring domains."
        ],
        "p": [
          "Do not be surprised when the two do not match. On 29 December 2026, Ahrefs knew 35 websites that link to my own new website, and Search Console showed zero. No tool sees every link.",
          "Compare linking websites, not links. One website can link to you a thousand times from its footer, and it is still one website."
        ]
      },
      {
        "h": "How Many Links a Month That Means",
        "p": [
          "For most small sites the useful goal is a few good links each month over a long time. One of my clients, a SaaS tool, got about two checked links a month and [went from DR 12 to 59 in 13 months](/articles/dr-12-to-59-saas-link-building/). If you want to know what that costs, I compared [the prices of ten link building packages](/articles/link-building-packages-compared/). If you run an online shop, see [where 20 small shops got 500 links](/articles/ecommerce-link-building/)."
        ]
      },
      {
        "h": "What This Does Not Prove",
        "p": [
          "The count shows which links ranking pages have. It does not show that the links are the reason they rank. Content, age, location and the searcher all play a part, and Google does not use Domain Rating.",
          "Thirty keywords are a small sample, and they were chosen by hand. Ahrefs saved these result pages between 18 November and 26 December 2026, and some show local results from one city. For 20 pages Ahrefs had no number of links, and I counted those as zero. Ahrefs also does not find every link."
        ]
      },
      {
        "h": "The 30 Keywords",
        "list": [
          "Local: emergency plumber nyc, electrician nyc, divorce lawyer nyc, roofing company nyc, locksmith nyc, tax accountant nyc, moving company nyc, house cleaning nyc, interior designer nyc, commercial photographer nyc.",
          "Business services: bookkeeping services, payroll services for small business, dental billing services, fractional cfo services, data entry services, link building services, technical seo services, video production services, document translation services, managed it services.",
          "Software: field service management software, employee scheduling software, invoicing software, property management software, help desk software, applicant tracking software, law firm billing software, construction estimating software, inventory management software, appointment scheduling software."
        ]
      }
    ]
  },
  {
    "slug": "new-site-indexing-test",
    "title": "New Site Indexing Test: 16 of 17 Pages in One Day",
    "description": "17 pages of my new site were unknown to Google. One day later, 16 were indexed: 9 of 9 with an indexing request and 7 of 8 without one. What that proves.",
    "date": "2026-12-26",
    "tag": "Indexing",
    "minutes": 4,
    "share": "/articles/indexing-share.png",
    "caseSlug": "technical-seo-home-buyer",
    "caseLabel": "A client project where the pages stayed out",
    "service": "technical",
    "sources": [
      {
        "label": "Google Search Central: Ask Google to recrawl your URLs",
        "url": "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl"
      },
      {
        "label": "Google Search Console Help: URL Inspection tool",
        "url": "https://support.google.com/webmasters/answer/9012289"
      }
    ],
    "lead": "Google indexed 16 of 17 unknown pages of my new site within one day. Nine of them had an indexing request and all nine came in. Eight had no request, and seven of those came in as well. A request is worth a click for your most important pages, but a new page does not need one to get indexed.",
    "intro": [
      "Search for this topic and you find two kinds of advice: request indexing for every page, or do nothing and wait. My own site was new in December 2026, so I could count what happened.",
      "An AI assistant checked each address in URL Inspection and kept the notes. I run the site and the Search Console account. This is one small site with pages in English and German, so read it as one measured case and not as a rule."
    ],
    "blocks": [
      {
        "h": "The Timeline",
        "table": {
          "head": [
            "When",
            "Pages in the sitemap",
            "Indexed"
          ],
          "rows": [
            [
              "23 December, evening",
              "26",
              "9"
            ],
            [
              "24 December, 8:30 PM",
              "26",
              "25"
            ],
            [
              "25 December, 1:00 AM",
              "30",
              "30"
            ]
          ],
          "wide": true
        },
        "p": [
          "The site moved to its own domain on 22 December, and I submitted the sitemap the same day. Most of the 17 unknown pages were new: 16 went live on 23 December. The last missing page was a German service page. It was in Google when I looked again after midnight, together with four pages that had gone live only hours before.",
          "\"Indexed\" here means that [URL Inspection](https://support.google.com/webmasters/answer/9012289) said \"URL is on Google\". Google adds that this makes a page eligible for the search results and does not guarantee that it appears there."
        ]
      },
      {
        "h": "With a Request and Without",
        "image": {
          "src": "/articles/indexing-test-results",
          "width": 2000,
          "height": 852,
          "phone": {
            "width": 1120,
            "height": 1102
          },
          "alt": "Bar chart of 17 pages that Google did not know on 23 December. With an indexing request: 9 of 9 indexed a day later. Without a request: 7 of 8 indexed a day later.",
          "caption": "17 pages that Google did not know on 23 December, checked again on 24 December at 8:30 PM."
        },
        "p": [
          "Nine of nine against seven of eight looks like a small win for the request button. It is one page of difference, and that is too little to prove anything.",
          "The two groups were also not equal. I requested the pages that mattered most, such as the services overview. Those pages link to the others. So a request for one page may have helped Google find its neighbours. The test cannot separate the two effects."
        ]
      },
      {
        "h": "The Daily Limit Was 11 Requests",
        "p": [
          "Search Console accepted 11 requests on 23 December and refused the 12th with \"Quota Exceeded\". The next night it stopped after 11 again. Google confirms [that there is a quota](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) without naming the number. It also says that asking several times for the same address does not make the crawl faster.",
          "Two of my 11 requests went to pages that were already indexed, because their text had changed. On a day with new pages, I would now use every request on an address that Google does not know yet."
        ]
      },
      {
        "h": "Why the Report Says 0 While the Pages Are Indexed",
        "p": [
          "On 26 December the Page indexing report of my site still showed 0 indexed pages. Its label said \"Last update: 12/20/26\". URL Inspection had shown all 30 pages in the index a day earlier.",
          "Both tools are right about different days. For a new site, check single addresses in URL Inspection and ignore the report until its date is newer than your pages. The Sitemaps report was behind as well: status \"Success\", with 0 discovered pages."
        ]
      },
      {
        "h": "When a Request Does Not Help",
        "p": [
          "A request asks Google to look. It does not decide what Google thinks of the page. In [another test on a client site](/articles/crawled-not-indexed-ten-page-test/), I requested ten city pages. Google crawled nine of them on the same day and indexed none, because the pages were near-duplicates of each other.",
          "So the status tells you what to do next. \"URL is unknown to Google\" and \"Discovered - currently not indexed\" are about finding and crawling the page. \"Crawled - currently not indexed\" is about the page itself, and another request will not change it."
        ]
      },
      {
        "h": "What I Do on Day One Now",
        "ordered": true,
        "list": [
          "Submit the sitemap in Search Console and check that every address in it opens without a redirect.",
          "Link every new page from a page that Google already knows, best from the homepage or an overview page.",
          "Inspect the most important new addresses and request indexing, up to the daily limit.",
          "Check again after a day in URL Inspection, not in the report.",
          "If a page was crawled and left out, [work on the page](/services/on-page-seo/) and not on the request."
        ]
      },
      {
        "h": "What This Does Not Prove",
        "p": [
          "Seventeen pages on one site are a small sample. The site had moved to its domain only a day earlier, and Google may treat an older or a larger site differently. Google itself says that crawling can take a few days to a few weeks. And the speed was not the same every day: an article that I published late on 25 December was still unknown to Google ten hours later.",
          "Indexed is also not ranked. In its first four days with data, the site had 20 impressions and no click from Google. Getting into the index took a day. Earning a place on the first page is [the longer part of the work](/services/technical-seo/)."
        ]
      }
    ]
  },
  {
    "slug": "link-building-packages-compared",
    "title": "Link Building Packages: 10 Providers, $131 to $440 a Link",
    "description": "I read the public prices of 10 link building packages on one day. The full table with price per link, site approval, replacement terms and contract length.",
    "date": "2026-12-26",
    "updated": "2026-12-30",
    "tag": "Link building prices",
    "minutes": 5,
    "share": "/articles/packages-share.png",
    "caseSlug": "qr-code-saas",
    "caseLabel": "A client campaign with about two links a month",
    "service": "links",
    "sources": [
      {
        "label": "Google Search Central: Spam policies, link spam",
        "url": "https://developers.google.com/search/docs/essentials/spam-policies#link-spam"
      }
    ],
    "lead": "Link building packages cost between $131 and $440 per link if you take the smallest one on offer. I read the public prices of ten providers on one day, 26 December 2026. The middle price is $350 per link.",
    "intro": [
      "I sell link building myself, so I am not neutral. That is why every price below links to its source, and why my own offer stands in the table as well, with what it leaves out.",
      "An AI assistant collected the prices from the pages of the providers. They are list prices."
    ],
    "blocks": [
      {
        "h": "Price per Link of the Smallest Package",
        "image": {
          "src": "/articles/packages-price", "width": 2000, "height": 1538, "phone": { "width": 1120, "height": 2066 },
          "alt": "Bar chart of the price per link in the smallest package: FATJOE 131 dollars, GoPeak 190, SaaSy Links 250, Link Fish Media 350, Editorial.Link 350, Outreach Desk 350, LinkBuilder.io 375, Sure Oak 389, OneLittleWeb 428, LinkPanda 440.",
          "caption": "List prices from the provider pages, 26 December 2026. GoPeak sells single placements, from $190 on a longer term."
        }
      },
      {
        "h": "10 Link Building Packages Compared",
        "table": {
          "head": [
            "Provider",
            "Smallest package",
            "Per link",
            "Largest package"
          ],
          "rows": [
            [
              "[FATJOE](https://fatjoe.com/grow/)",
              "$655 per campaign, 5 links",
              "$131",
              "$262 (15 links)"
            ],
            [
              "[GoPeak](https://www.gopeak.io/link-building-packages)",
              "Single placements, $250 on a monthly term",
              "$190",
              "Not listed"
            ],
            [
              "[SaaSy Links](https://saasylinks.com/link-building-packages/)",
              "$1,250 a month, 5 links",
              "$250",
              "$350 (15 links)"
            ],
            [
              "[Link Fish Media](https://www.linkfishmedia.com/link-building-services/link-building-packages/)",
              "$1,050 a month, 3 links",
              "$350",
              "Not listed"
            ],
            [
              "[Editorial.Link](https://editorial.link/pricing/)",
              "$1,750, 5 links",
              "$350",
              "$300 (20 links)"
            ],
            [
              "[Outreach Desk](https://outreachdesk.com/pricing-plan/)",
              "$3,500 a month, 10 links",
              "$350",
              "$300 (20 links)"
            ],
            [
              "[LinkBuilder.io](https://linkbuilder.io/pricing/)",
              "$2,999 a month, 8 links",
              "$375",
              "$377 (53 links)"
            ],
            [
              "[Sure Oak](https://sureoak.com/plans)",
              "$3,500 a month, 9 links",
              "$389",
              "$357 (28 links)"
            ],
            [
              "[OneLittleWeb](https://onelittleweb.com/pricing/)",
              "$2,999 a month, 7 links",
              "$428",
              "$370 (27 links)"
            ],
            [
              "[LinkPanda](https://linkpanda.com/pricing/)",
              "$4,400 a month, 10 links",
              "$440",
              "$456 (20 links)"
            ],
          ["[My own package](/pricing/)", "$600 a month, about 4 links", "$150 plus fees", "One package"]
          ],
          "wide": true
        },
        "p": [
          "FATJOE shows its dollar prices as an approximate conversion from pounds. OneLittleWeb also sells a trial with 3 links for $999, and GoPeak one with 3 links and 2 brand mentions for $990.",
          "My $150 is for the work only: if a publisher charges a fee, it comes on top. The other pages do not all say whether their price covers such fees, so ask before you compare."
        ]
      },
      {
        "h": "Three Things the Prices Show",
        "p": [
          "A bigger package is not always cheaper per link. At Sure Oak, OneLittleWeb, Editorial.Link and Outreach Desk the price per link falls by 8 to 14 percent from the smallest to the largest package. At LinkBuilder.io it stays the same. At SaaSy Links, FATJOE and LinkPanda it rises, because the larger packages contain sites with a higher Domain Rating.",
          "The metric sets the price. FATJOE starts with sites from DR 20, SaaSy Links and LinkPanda with DR 50. A price per link means little without the kind of site behind it.",
          "The entry price decides who can buy. Three of the ten providers have a fixed package below $1,500: FATJOE, Link Fish Media and SaaSy Links. Five start at $2,999 a month or more."
        ]
      },
      {
        "h": "Affordable Link Building Packages: What the Low Prices Buy",
        "p": [
          "With a small budget, look at three numbers in the table and not only at one."
        ]
      },
      {
        "list": [
          "Lowest price per link: FATJOE with about $131. Its sites start at DR 20.",
          "Lowest first payment: one single link at GoPeak for $250 on a monthly term.",
          "Lowest price for a fixed package: FATJOE with $655 for five links, paid per campaign. After that come two trials with three links, GoPeak for $990 and OneLittleWeb for $999, and Link Fish Media with $1,050 a month for three links."
        ],
        "p": [
          "My own package is $600 a month for about four links, and fees for publishers come on top.",
          "A lower price often means a lower minimum for the sites: SaaSy Links and LinkPanda start at DR 50. That can be fine for a young website. Ask for three live links from last month before you pay, and open them. If you would not read the article, the link is too expensive at any price."
        ]
      },
      {
        "h": "Link Approval and Lost Links",
        "table": {
          "head": [
            "Provider",
            "If a link is removed",
            "You approve the sites"
          ],
          "rows": [
            [
              "OneLittleWeb",
              "Not stated",
              "Yes"
            ],
            [
              "Editorial.Link",
              "Not stated",
              "Yes"
            ],
            [
              "LinkPanda",
              "Replaced within 12 months",
              "Optional"
            ],
            [
              "GoPeak",
              "Restored or replaced within 12 months",
              "Live links, on the trial"
            ],
            [
              "Sure Oak",
              "Not stated",
              "Not at list price"
            ],
            [
              "SaaSy Links",
              "One year of insurance",
              "Not stated"
            ],
            [
              "FATJOE",
              "Lifetime guarantee",
              "Not stated"
            ],
            [
              "Outreach Desk",
              "Not stated",
              "Not stated"
            ],
            [
              "Link Fish Media",
              "Not stated",
              "Not stated"
            ],
            [
              "LinkBuilder.io",
              "Not stated",
              "Not stated"
            ]
          ]
        },
        "p": [
          "\"Not stated\" means that I did not find it on the page with the prices. It can stand somewhere else or in the contract.",
          "The term differs as well. SaaSy Links works month to month, LinkPanda has a minimum of three months for most plans, and LinkBuilder.io has a six-month contract with a 90-day window to leave."
        ]
      },
      {
        "h": "Questions to Ask Before You Buy",
        "ordered": true,
        "list": [
          "Which sites did you place links on last month? Ask for three live examples.",
          "Do I see and approve each site before anything goes live?",
          "How much organic traffic does the site have, and to which pages?",
          "How do you get the links, and which costs come on top of the package?",
          "What happens if a link is removed after four months?",
          "What is the total for the shortest term I can sign?"
        ]
      },
      {
        "h": "How Many Links Does a Site Need?",
        "p": [
          "Often fewer than a package contains. One of my clients, a SaaS tool, went [from DR 12 to 59 in 13 months](/articles/dr-12-to-59-saas-link-building/) with about two links a month. Each site had to show real traffic, relevance and a clean link profile first.",
          "That is one site, and Domain Rating is not a Google metric. But it is a reason to start small, look at the first links, and only then pay for more.",
          "If your site has technical problems, [fix those first](/services/technical-seo/). A link cannot help a page that [Google has not indexed](/articles/crawled-not-indexed-ten-page-test/)."
        ]
      },
      {
        "h": "What This Comparison Does Not Prove",
        "p": [
          "A price list says nothing about the quality of the links. I did not order from any of the ten, and I do not rank them. I picked them because they show up in Google for searches about link building packages and prices, or are named on those pages, and because they publish a price.",
          "Prices change. Check the page of the provider on the day you buy. What agencies pay is in the comparison of [white label link building](/articles/white-label-link-building/). What the rest of SEO costs is in my [SEO price list](/articles/seo-price-list/)."
        ]
      }
    ]
  },
  {
    "slug": "profile-creation-sites-tested",
    "title": "42 Profile Creation Sites Tested: 2 Useful Links",
    "description": "I created 42 free profiles for my own site and checked each one signed out. 5 had a followed link, and 3 of those 5 pages are closed to Google. The full list.",
    "date": "2026-12-26",
    "tag": "Profile backlinks",
    "minutes": 6,
    "share": "/articles/profile-test-share.png",
    "caseSlug": "western-pavers-amaalah",
    "caseLabel": "Profiles and listings in a client project",
    "service": "links",
    "sources": [
      {
        "label": "Google Search Central: Robots meta tag and X-Robots-Tag",
        "url": "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag"
      },
      {
        "label": "Ahrefs: Domain Rating, what it is and what it is good for",
        "url": "https://ahrefs.com/blog/domain-rating/"
      }
    ],
    "lead": "Most profile creation sites give you a nofollow link. I created 42 free profiles for my own site and opened each one without signing in. Five had a followed link that I could confirm, and three of those five pages tell Google to stay away. Two are left.",
    "intro": [
      "Lists of profile creation sites promise free followed backlinks. My site was new, so I could test that promise from zero.",
      "An AI assistant filled in the profiles and read the code of each page. I gave it my business details and signed in where a site needed me. All numbers are from 26 December 2026, when the profiles were one to two days old."
    ],
    "blocks": [
      {
        "h": "The Result",
        "image": {
          "src": "/articles/profile-test-results", "width": 2000, "height": 1164, "phone": { "width": 1120, "height": 1488 },
          "alt": "Bar chart of 42 profiles: 2 with a followed link on a page open to Google, 18 with a nofollow link on an open page, 3 with the website as text only, 3 with a followed link on a page closed to Google, 14 other pages closed to Google, 2 not visible or not measurable.",
          "caption": "What visitors and Google get on each of the 42 profile pages, 26 December 2026."
        },
        "p": [
          "\"Closed\" means that the page carries a noindex rule, in its code or in the header that the server sends. \"Open\" means that I found no such rule. It does not mean that Google has indexed the page."
        ]
      },
      {
        "h": "Why a Followed Link Is Not Always a Followed Link",
        "p": [
          "Most checks look only at the link. If it has no nofollow, it goes on the list of followed backlinks. That is half of the check.",
          "Linktree, SlideShare and Product Hunt gave me a link without nofollow. But all three pages carry a robots rule with \"noindex, nofollow\". According to [Google](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), nofollow in that place covers every link on the page. So the link looks followed, and it is not.",
          "I expect that some of these rules go away when a profile is older or more active. That is an assumption. I will check again after 30 days."
        ]
      },
      {
        "h": "The 42 Profile Creation Sites",
        "table": {
          "head": [
            "Site",
            "Page for Google",
            "DR",
            "Website link"
          ],
          "rows": [
            [
              "Beacons",
              "Open",
              "91",
              "Followed"
            ],
            [
              "Raindrop",
              "Open. Only the homepage link is followed",
              "69",
              "Followed"
            ],
            [
              "Linktree",
              "Closed (noindex)",
              "94",
              "Followed, closed"
            ],
            [
              "Product Hunt",
              "Closed (noindex)",
              "92",
              "Followed, closed"
            ],
            [
              "SlideShare",
              "Closed (noindex)",
              "92",
              "Followed, closed"
            ],
            [
              "GitHub",
              "Open",
              "97",
              "Nofollow"
            ],
            [
              "Gravatar",
              "Open",
              "97",
              "Nofollow"
            ],
            [
              "Medium",
              "Open",
              "94",
              "Nofollow"
            ],
            [
              "Behance",
              "Open",
              "94",
              "UGC"
            ],
            [
              "Blogger",
              "Open",
              "94",
              "Nofollow"
            ],
            [
              "Issuu",
              "Open",
              "93",
              "Nofollow"
            ],
            [
              "GitLab",
              "Open",
              "92",
              "Nofollow"
            ],
            [
              "Docker Hub",
              "Open",
              "92",
              "Nofollow"
            ],
            [
              "DEV",
              "Open",
              "91",
              "UGC"
            ],
            [
              "Luma",
              "Open",
              "91",
              "Nofollow"
            ],
            [
              "CodePen",
              "Open",
              "91",
              "Nofollow"
            ],
            [
              "about.me",
              "Open",
              "90",
              "Nofollow"
            ],
            [
              "Devpost",
              "Open",
              "89",
              "Nofollow"
            ],
            [
              "Speaker Deck",
              "Open",
              "88",
              "Nofollow"
            ],
            [
              "Flipboard",
              "Open",
              "88",
              "Nofollow"
            ],
            [
              "Lnk.Bio",
              "Open",
              "84",
              "Nofollow"
            ],
            [
              "Hashnode",
              "Open",
              "83",
              "Nofollow"
            ],
            [
              "Peerlist",
              "Open since the profile is 40% complete",
              "78",
              "Nofollow"
            ],
            [
              "Google Developer profile",
              "Open",
              "99",
              "Text only"
            ],
            [
              "Padlet",
              "Open",
              "90",
              "Text only"
            ],
            [
              "StackShare",
              "Open",
              "78",
              "Text only"
            ],
            [
              "WordPress.org",
              "Closed (noindex)",
              "97",
              "Nofollow"
            ],
            [
              "Vimeo",
              "Closed (noindex)",
              "96",
              "Nofollow"
            ],
            [
              "Substack",
              "Closed (noindex)",
              "94",
              "Nofollow"
            ],
            [
              "Quora",
              "Closed (noindex)",
              "92",
              "Nofollow"
            ],
            [
              "Figma",
              "Closed (noindex)",
              "92",
              "Nofollow"
            ],
            [
              "Moz",
              "Closed (noindex)",
              "91",
              "Nofollow"
            ],
            [
              "Postman",
              "Closed (noindex)",
              "90",
              "Nofollow"
            ],
            [
              "Taplink",
              "Closed (noindex)",
              "87",
              "Nofollow"
            ],
            [
              "Contra",
              "Closed (noindex)",
              "84",
              "Nofollow"
            ],
            [
              "Indie Hackers",
              "Closed (noindex)",
              "82",
              "Nofollow"
            ],
            [
              "Slides",
              "Closed (noindex)",
              "82",
              "Nofollow"
            ],
            [
              "Observable",
              "Closed (noindex)",
              "82",
              "Nofollow"
            ],
            [
              "daily.dev",
              "Closed (noindex)",
              "77",
              "Nofollow"
            ],
            [
              "Wakelet",
              "Closed (noindex)",
              "85",
              "No link"
            ],
            [
              "Dribbble",
              "Page not found for visitors",
              "93",
              "No link"
            ],
            [
              "CodeSandbox",
              "A robot check stands in front of the page",
              "87",
              "Not measurable"
            ]
          ],
          "wide": true
        },
        "p": [
          "DR is the Domain Rating of the whole site from Ahrefs, not of my profile page."
        ]
      },
      {
        "h": "Two Profiles That Nobody Could See",
        "p": [
          "Signed in, everything looked fine. Signed out, two of my 42 profiles were a \"page not found\".",
          "Peerlist hides a profile until it is 40% complete. I added three skills, and the page was public a moment later. On Dribbble the profile was still hidden on the day of the test. A shot I uploaded there was not public either: Dribbble asks for a Designer Account first.",
          "I had already linked the Peerlist profile from my [about page](/about/). Without this check, visitors would still land on an error."
        ]
      },
      {
        "h": "What Are Profile Backlinks Good For?",
        "p": [
          "Profile backlinks are links from your own profile on another website. They are useful for one thing: when someone searches your name, there are more pages that say the same about you. That needs correct profiles, not many.",
          "For rankings I do not expect anything from them. A nofollow link [does not raise a Domain Rating](https://ahrefs.com/blog/domain-rating/). A link that everybody can create in five minutes does not prove much either. My [test of 90 SEO directories](/articles/seo-directories-tested/) ended in a similar way: 4 of 17 live listings had a followed link.",
          "What moved a Domain Rating in my work were links inside relevant articles: one SaaS client went [from DR 12 to 59 in 13 months](/articles/dr-12-to-59-saas-link-building/). That is [link building](/services/link-building/), not form filling."
        ]
      },
      {
        "h": "How to Check a Profile Link in Two Minutes",
        "ordered": true,
        "list": [
          "Open the profile in a private window. If it is not there, stop.",
          "Find the link to your website and look at its code. Look for nofollow or ugc.",
          "Search the page code for \"noindex\" and \"nofollow\" in the robots line.",
          "Look at the server header \"X-Robots-Tag\". Slides and Vimeo put their rule only there."
        ],
        "p": [
          "Most lists of profile creation sites stop at step two."
        ]
      },
      {
        "h": "What This Test Does Not Prove",
        "p": [
          "It is one person, with new and mostly quiet profiles. An old account with followers and posts can get other rules than mine. Sites also change their rules without telling anyone.",
          "I did not test rankings, and I did not check whether Google has indexed the open pages."
        ]
      }
    ]
  },
  {
    slug: 'seo-directories-tested',
    title: '90 SEO and Business Directories Tested: 17 Went Live',
    description:
      'I tried to list my own site in 90 SEO and business directories. 17 were live after two days, 4 with a followed link. The full table, the costs and the traps.',
    lead: 'Most free SEO directories are not free, not open or not followed. I tried 90 SEO and business directories for my own site. After two days 17 listings were live, and 4 of them carry a followed link.',
    date: '2026-12-25',
    updated: '2026-12-30',
    dataset: { name: 'Directory listing attempts, December 2026', description: 'Outcome of 99 attempts to list one new freelance website in business, agency, SEO and web directories. Each row has the directory, its Domain Rating, the group, the outcome on 30 December 2026, the type of website link, the main reason and the price or condition.', file: '/data/directory-listing-attempts-2026-12.csv', type: 'text/csv', fields: ['directory', 'domain_rating', 'group', 'outcome_2026_12_30', 'website_link', 'main_reason', 'price_or_condition'], period: '2026-12-24/2026-12-30' },
    tag: 'Directories',
    minutes: 6,
    share: '/articles/directory-test-share.png',
    intro: [
      'My site was new and had no backlinks in Ahrefs. So I did the job that most people skip: I went through the directories one by one and wrote down what happened at each of them.',
      'An AI assistant filled in the forms. I gave it my business details, set the passwords and passed the robot checks. All numbers are from 24 and 25 December 2026, for one freelancer in New York.',
    ],
    blocks: [
      {
        h: 'The Result After Two Days',
        image: {
          src: '/articles/directory-test-results',
          width: 2000,
          height: 1014,
          phone: { width: 1120, height: 1280 },
          alt: 'Bar chart of 90 directories by status: 17 live, 15 waiting for their review, 24 waiting for me, 2 to try again later, 32 not possible or not worth it.',
          caption: 'Status of all 90 directories on 25 December 2026.',
        },
        p: [
          '"Waiting for me" does not mean refused. 15 of those 24 wanted a new account with a password, 3 a robot check or a picture code, and 2 a phone call or a verified Google profile. The other 4 were a decision for me, such as a city that is missing from their list.',
          'So the count of live listings can still rise. From the 32 that dropped out I do not expect much.',
        ],
      },
      {
        h: 'The 17 Directories That Went Live',
        image: {
          src: '/articles/directory-test-links',
          width: 2000,
          height: 1990,
          phone: { width: 1120, height: 1732 },
          alt: 'Bar chart of the 17 live directories by Domain Rating, from Trustpilot at 94 to SEMfirms at 53. ProvenExpert, Brownbook, Find-Us-Here and SEMfirms give a followed link.',
          caption: 'Domain Rating from Ahrefs, read on the day of the listing.',
        },
      },
      {
        table: {
          wide: true,
          head: ['Directory', 'Plan and details', 'DR', 'Website link'],
          rows: [
            ['[Trustpilot](https://www.trustpilot.com/review/enisazemi.me)', 'Free. Closed to Google until the first review', '94', 'Nofollow'],
            ['[Cylex](https://www.cylex.us.com/company/enis-azemi-40830568.html)', 'Free, full address', '92', 'Nofollow'],
            ['[Clutch](https://clutch.co/profile/enis-azemi)', 'Free. The verified plan is optional', '91', 'Nofollow'],
            ['[Crunchbase](https://www.crunchbase.com/organization/enis-azemi)', 'Free company profile', '91', 'Nofollow'],
            ['[ProvenExpert](https://www.provenexpert.com/enis-azemi/)', 'Free, full address', '91', 'Followed'],
            ['[Hotfrog](https://www.hotfrog.com/company/AaKrhSQ6cqG6bFCZsaqnPA/enis-azemi/new-rochelle/sales-marketing-services)', 'Free, full address', '82', 'Nofollow'],
            ['[TechBehemoths](https://techbehemoths.com/company/enis-azemi)', 'Free, with a portfolio', '82', 'Nofollow'],
            ['[EZlocal](https://ezlocal.com/ny/new-rochelle/search-engine-optimization/0919995439)', 'Free. Shows a phone number', '81', 'Nofollow'],
            ['[Sortlist](https://www.sortlist.com/agency/enis-azemi)', 'Free plan shows name and city only', '81', 'No link'],
            ['[Brownbook](https://www.brownbook.net/business/56503715/enis-azemi)', 'Free, can be claimed', '80', 'Followed'],
            ['[Find-Us-Here](https://www.find-us-here.com/businesses/Enis-Azemi-New-Rochelle-New-York-USA/34687867/)', 'Free, full address and map', '75', 'Followed'],
            ['[Hubbiz](https://enis-azemi.hub.biz/)', 'Free, full address', '72', 'Nofollow'],
            ['[Tupalo](https://www.tupalo.co/new-rochelle-new-york/enis-azemi)', 'A website link needs a paid claim', '71', 'No link'],
            ['[Bizidex](https://bizidex.com/en/enis-azemi-seo-1148929)', 'Free, full address', '65', 'Nofollow'],
            ['[Cataloxy](https://ny-new-rochelle.cataloxy.us/firms/enisazemi.me.htm)', 'Website shown as text', '65', 'No link'],
            ['[Pick an Agency](https://www.pickanagency.com/agencies/enis-azemi)', 'Free, for agencies', '59', 'Nofollow'],
            ['[SEMfirms](https://www.semfirms.com/profile/enis-azemi)', 'Free, for SEO firms. Phone required', '53', 'Followed'],
          ],
        },
        p: ['I read the link type in the code of each live page while signed out. What a dashboard promises and what visitors get are not always the same.'],
      },
      {
        h: 'Why 32 Directories Dropped Out',
        image: {
          src: '/articles/directory-test-refused',
          width: 2000,
          height: 1014,
          phone: { width: 1120, height: 1206 },
          alt: 'Bar chart of why 32 directories dropped out: 10 broken, offline or blocked, 9 cost money, 8 closed or not for a freelancer, 3 want a link or badge back, 2 require marketing contact.',
          caption: 'One main reason per directory.',
        },
        p: [
          'Broken pages were the most common reason. Forms ended in a server error, a certificate was invalid, a site was offline. Some "best directories" lists still recommend them.',
          'Three wanted a link or a badge on my site in return. Google names [excessive link exchanges](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) as an example of link spam, so I left those out.',
          'Two required me to accept marketing emails, or automated calls and texts, before I could submit.',
        ],
      },
      {
        h: 'What "Free" Cost at the Last Step',
        p: ['Nine directories asked for money, some of them only after the whole form was filled in. These are the seven that showed a price.'],
      },
      {
        table: {
          head: ['Directory', 'Price'],
          rows: [
            ['2FindLocal', '$2.50 once'],
            ['Tuugo', 'from $12 a year'],
            ['iGlobal', 'from $24 a year'],
            ['USCity', '$29.99 once'],
            ['JoeAnt', '$39.99 once'],
            ['SoftwareWorld', '$99 once'],
            ['Digital Agency Network', 'from $580 a year'],
          ],
        },
      },
      {
        p: ['I paid for none of them. Google asks sites to mark [paid placements as sponsored](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links), so a fee should not buy a link that counts for rankings.'],
      },
      {
        h: 'Update on December 30: 24 of 99 Are Live',
        p: [
          'Five days later some reviews had ended, and I had tried a few more directories. Of 99 in total, 24 are live, 14 are still in review, 13 wait for a step from me and 48 did not work out. Of the 24 live listings, 6 have a followed link, 14 a nofollow link and 4 show no link.',
          'All 99 names with their outcome and the main reason are in one file: [directory listing attempts as CSV](/data/directory-listing-attempts-2026-12.csv). You can use it to skip the ones that did not work. Please name this page as the source with a link.',
        ],
      },
      {
        h: 'What Is a Directory in SEO?',
        p: [
          'An SEO directory is a website that lists other websites or companies by topic or place. Some cover every kind of business, some only agencies and SEO consultants, some only one city. For local companies the listing is also called a citation, because it repeats the name, address and phone number.',
        ],
      },
      {
        h: 'Are Directories Good for SEO?',
        p: [
          'A few good ones are useful. They confirm that a business exists, and a client who looks you up finds the same name and address in more than one place. For local results, Google says that [prominence](https://support.google.com/business/answer/7091) also depends on how many websites link to a business.',
          'The next version of Domain Rating is also stricter with them. In [my comparison of 177 listed sites](/articles/directory-backlinks-dr4/), the median rating of sites with links from launch directories falls from 19 to 0.',
          'As a way to collect links, no. Google lists [low-quality directory links](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) among its examples of link spam. And 10 of my 17 listings are nofollow, which [does not raise a Domain Rating](https://ahrefs.com/blog/domain-rating/) either.',
          'What moves a Domain Rating is links from strong sites on the same topic. One SaaS client went [from DR 12 to 59 in 13 months](/articles/dr-12-to-59-saas-link-building/) with about two links a month, on SaaS, marketing and e-commerce blogs. That is [link building](/services/link-building/), and it takes longer than a form.',
        ],
      },
      {
        h: 'How I Would Do It Again',
        ordered: true,
        list: [
          'Write down one version of the name, address, website and description, and use it everywhere.',
          'Start with Google Business Profile and the directories that show reviews. A client will look there first.',
          'Then take the directories of your own industry and city, and check that their newest listings are recent.',
          'Close the tab when a site asks for a fee, a link back or marketing calls.',
          'Open every listing signed out before you count it. A saved form is not a live page.',
          'Stop after the good ones. Spam directories that list you without asking are [no reason to disavow](/articles/why-i-did-not-disavow-1863-spam-domains/) either.',
        ],
      },
      {
        h: 'What This Test Does Not Prove',
        p: [
          'It is one site, one person and two days. A company with a shop and a phone number that it wants to publish will get into more local directories than I did. Prices and rules can also change.',
          'It says nothing about rankings yet. New links take days or weeks to show up in Ahrefs, and I had none there on 25 December. I will add the change in referring domains and Domain Rating here after 30 days.',
          'You can check the Domain Rating of any directory before you fill in its form with my [free SEO check](/tools/website-check/).',
        ],
      },
    ],
    caseSlug: 'western-pavers-amaalah',
    caseLabel: 'Directory listings in a client project',
    service: 'links',
    sources: [
      { label: 'Google Search Central: Spam policies, link spam', url: 'https://developers.google.com/search/docs/essentials/spam-policies#link-spam' },
      { label: 'Google Search Central: Qualify your outbound links', url: 'https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links' },
      { label: 'Google Business Profile Help: Tips to improve your local ranking', url: 'https://support.google.com/business/answer/7091' },
      { label: 'Ahrefs: Domain Rating, what it is and what it is good for', url: 'https://ahrefs.com/blog/domain-rating/' },
    ],
  },
  {
    slug: 'why-i-did-not-disavow-1863-spam-domains',
    title: 'Why I Did Not Disavow 1,863 Spam Domains',
    description:
      'A site had 1,863 referring domains, almost all spam. The one check that decided against a disavow, what Google says about the tool, and when I would use it.',
    lead: 'Should you disavow spam backlinks? Usually not. Google says most sites do not need the tool, and this site had no manual action in Search Console, so I left 1,863 mostly spam domains alone.',
    date: '2026-12-23',
    updated: '2026-12-24',
    tag: 'Backlink audit',
    minutes: 3,
    intro: [
      '[A cash home buyer site in Houston](/work/technical-seo-home-buyer/) had [Domain Rating 0](/articles/dr-12-to-59-saas-link-building/) and no ranking keywords when I started. Ahrefs showed 1,863 referring domains pointing at it. Almost all of them were automated spam.',
      'The obvious move would have been a disavow file. I advised against it. This article covers the one check that decided it, what Google says about the tool, and when I would give the opposite advice.',
    ],
    blocks: [
      {
        h: 'The Check That Decided It',
        p: [
          'A disavow file answers one risk: a manual action from Google for [unnatural links](https://developers.google.com/search/docs/essentials/spam-policies#link-spam). So the first place to look is not Ahrefs. It is Google Search Console, under [Manual actions](https://support.google.com/webmasters/answer/9044175).',
          'This site had none. Search Console confirmed that there was no manual action.',
        ],
      },
      {
        h: 'What Google Says About the Tool',
        p: [
          'Google is direct about this. [Its documentation](https://support.google.com/webmasters/answer/2648487) says to disavow only when two things are true at once: the site has a considerable number of spammy, artificial or low-quality links, and those links have caused a manual action or are likely to cause one.',
          'The same page says that most sites do not need the tool, because Google can usually tell which links to trust without help. It also warns that the tool can harm a site in search when it is used incorrectly.',
        ],
      },
      {
        h: 'Why Leaving the Links Alone Was Safer',
        p: [
          'There was no manual action. Automated spam of this kind is what Google says it handles on its own. A disavow file would have cost time and changed nothing I could measure.',
          'It would also have added a risk. A disavow file lists one link or domain per line, and one wrong line tells Google to ignore a link that helps.',
        ],
      },
      {
        h: 'What This Decision Does Not Prove',
        p: [
          'It does not prove that the links are good. They are worthless. It proves only that they are not the problem.',
          'The site had Domain Rating 0 with 1,863 referring domains. Spam links had not lifted it. What it lacked was [real links from real sites](/services/link-building/), and the reason it had no rankings was somewhere else: [most of its pages were not indexed](/articles/crawled-not-indexed-ten-page-test/).',
        ],
      },
      {
        h: 'When I Would Disavow',
        list: [
          'A manual action for unnatural links is already showing in Search Console.',
          'The site, or someone working for it, built or bought links at scale, those links are likely to cause a manual action, and they cannot be removed at the source.',
        ],
      },
      {
        p: [
          'In both cases the order matters: try to get the links removed first, then disavow what is left. That is also what Google recommends.',
        ],
      },
      {
        h: 'What I Did Instead',
        p: [
          'The time went into what was holding the site back: [broken internal links, titles and H1s, redirects](/services/technical-seo/), conversion tracking and an indexing diagnosis. The [Ahrefs Health Score](https://help.ahrefs.com/en/articles/1424673-what-is-health-score-and-how-is-it-calculated-in-ahrefs-site-audit) went from 86 to 100 in 30 days, and pages with errors went from 63 to 1.',
        ],
      },
    ],
    caseSlug: 'technical-seo-home-buyer',
    service: 'audit',
    sources: [{ label: 'Google Search Console Help: Disavow links to your site', url: 'https://support.google.com/webmasters/answer/2648487' }],
  },
  {
    slug: 'crawled-not-indexed-ten-page-test',
    title: 'Nine of Ten Pages Crawled, None Indexed: What the Test Told Me',
    description:
      'A site with 200+ city pages had most of them missing from Google. A ten-page test in Search Console showed whether the cause was crawling or the pages.',
    lead: '"Crawled - currently not indexed" means that Google read the page and decided against it. Here, Google crawled nine of ten test pages in a day and indexed none. The cause was near-duplicate pages, not crawling.',
    date: '2026-12-23',
    updated: '2026-12-26',
    tag: 'Indexing',
    minutes: 4,
    intro: [
      '[A cash home buyer site in Houston](/work/technical-seo-home-buyer/) had more than 200 city and seller-situation pages. Most of them were not in the Google index.',
      'Before changing anything, I needed to know which problem I was looking at. Could Google not reach the pages, or did it reach them and decide against them? This article covers the test I ran, what the result proves and what it does not.',
    ],
    blocks: [
      {
        h: 'Two Problems That Look the Same',
        p: [
          'A page can be missing from the index for two very different reasons. Google has not crawled it yet, which is a technical question: links, sitemap, server. Or Google has crawled it and chosen not to index it, which is a question about the page itself.',
          'Search Console has a status for each. "Discovered - currently not indexed" means Google found the address but has not crawled it. "[Crawled - currently not indexed](https://support.google.com/webmasters/answer/7440203)" means Google crawled the page and did not index it. The fix for one does nothing for the other.',
        ],
      },
      {
        h: 'The Test',
        p: [
          'I picked ten pages that were not indexed and submitted each one for indexing in Search Console. Then I watched what Google did.',
          'Google crawled nine of the ten on the same day. It indexed none of them.',
        ],
      },
      {
        h: 'What the Result Proves',
        p: [
          'Crawling works. Google can reach the pages, and it came within a day when asked. So [the sitemap, the internal links and the server](/services/technical-seo/) were not the cause.',
          'That left the pages themselves. The city pages were near-duplicates of each other. Google read them and chose not to index them.',
        ],
      },
      {
        h: 'What It Does Not Prove',
        p: [
          'Ten pages are a sample, not the whole site. The test does not say which pages Google would index after a rewrite, and it does not say how long that would take.',
          'What it does say is where to stop looking. Resubmitting the sitemap or requesting indexing again will not help a page that Google has already read and declined.',
          'On a new site with pages that differ from each other, the picture was the opposite: [16 of 17 pages were indexed within a day](/articles/new-site-indexing-test/), with or without a request.',
        ],
      },
      {
        h: 'What Comes Next',
        p: [
          'Near-duplicate pages are a content problem. The way out is fewer pages, or [pages that each say something the others do not](/services/on-page-seo/). That work sits in the 90-day roadmap I delivered at the end of the project.',
          'It is also why I reported the result the way I did: the Health Score reached 100, and rankings and traffic had not moved after 30 days. A clean crawl does not get a page indexed. [A page worth indexing](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) does.',
        ],
      },
      {
        h: 'How to Run the Same Test',
        ordered: true,
        list: [
          'Open the Page indexing report in Search Console and pick ten important pages that are not indexed.',
          'Inspect each address with [URL Inspection](https://support.google.com/webmasters/answer/9012289) and request indexing.',
          'Check again after a day or two. Note for each page whether it was crawled and whether it was indexed.',
          'Read the result. Not crawled points to a technical cause. Crawled and not indexed points to the page.',
        ],
      },
    ],
    caseSlug: 'technical-seo-home-buyer',
    service: 'technical',
    sources: [{ label: 'Google Search Console Help: Page indexing report', url: 'https://support.google.com/webmasters/answer/7440203' }],
  },
  {
    slug: 'dr-12-to-59-saas-link-building',
    title: 'DR 12 to 59 in 13 Months: A SaaS Link Campaign, Month by Month',
    description:
      'The monthly Domain Rating of a QR code SaaS tool over 13 months, the three rules behind every link, and what a rising DR does and does not prove.',
    lead: 'Two checked links a month were enough to move a SaaS tool from Domain Rating 12 to 59 in 13 months. Every linking site had to show real traffic, relevance and a clean link profile first.',
    date: '2026-12-23',
    updated: '2026-12-26',
    tag: 'Link building',
    minutes: 3,
    intro: [
      '[A QR code generator SaaS](/work/qr-code-saas/) stood at Domain Rating 12 in September 2024. Thirteen months later it stood at 59, with 23+ live links from the campaign.',
      'This article shows the curve month by month, the three rules behind every link, and what a rising Domain Rating does and does not prove.',
    ],
    chart: true,
    blocks: [
      {
        h: 'The Curve Was Not a Straight Line',
        table: {
          head: ['Month', 'Domain Rating'],
          rows: [
            ['Sep 2024', '12'],
            ['Oct 2024', '14'],
            ['Nov 2024', '17'],
            ['Dec 2024', '21'],
            ['Jan 2025', '21'],
            ['Feb 2025', '27'],
            ['Mar 2025', '30'],
            ['Apr 2025', '33'],
            ['May 2025', '39'],
            ['Jun 2025', '44'],
            ['Jul 2025', '47'],
            ['Aug 2025', '55'],
            ['Sep 2025', '57'],
            ['Oct 2025', '59'],
          ],
        },
        p: [
          'Domain Rating stood still from December to January, then rose every month after that. The biggest single step came between July and August 2025, from 47 to 55.',
          'The campaign placed 23+ links in 13 months. That is about two links a month. For other types of websites, I [counted the links behind 217 ranking pages](/articles/how-many-backlinks-do-i-need/).',
        ],
      },
      {
        h: 'Three Rules Behind Every Link',
        list: [
          'Every prospect was checked in Ahrefs for real traffic, relevance and [a clean link profile](/articles/why-i-did-not-disavow-1863-spam-domains/). A site that failed one of the three was not pitched.',
          'Every insertion sentence was written to fit the article it went into.',
          'Every anchor was matched to the most relevant page: the homepage or one of the use-case guides.',
        ],
      },
      {
        p: ['The links sit on SaaS, marketing and e-commerce blogs, among them educba.com, opencart.com and engagebay.com.'],
      },
      {
        h: 'What a Rising DR Proves',
        p: [
          'Domain Rating is [a proprietary Ahrefs metric](https://ahrefs.com/seo/glossary/domain-rating). It scores the strength of the backlink profile of a site on a scale from 0 to 100. A move from 12 to 59 proves one thing: stronger sites link to the tool now than 13 months earlier. You can look up the Domain Rating of any site with my [free SEO check](/tools/website-check/).',
        ],
      },
      {
        h: 'What It Does Not Prove',
        p: [
          'Domain Rating is not a Google metric. It does not measure traffic, and it does not promise rankings.',
          'It also depends on the sites that link to you: their own rating, and [how many other sites they link to](https://ahrefs.com/blog/domain-rating/). So the number can fall when a linking page is removed or a linking site changes, without any change on your side. That is why I report DR next to the links themselves, each one with its page, anchor and target.',
        ],
      },
      {
        h: 'What I Would Repeat',
        p: [
          'Slow and checked. Two links a month, each from [a site that passed the check](/services/link-building/), was enough to move this profile by 47 points.',
          'The same checks apply to every link I place today. What a month of that work costs is on my [pricing page](/pricing/).',
          'Links in articles are one of several types. Which ones small tools really have is in my count of [300 links of 12 SaaS tools](/articles/saas-link-building/).',
        ],
      },
    ],
    caseSlug: 'qr-code-saas',
    service: 'links',
    sources: [{ label: 'Ahrefs SEO Glossary: Domain Rating (DR)', url: 'https://ahrefs.com/seo/glossary/domain-rating' }],
  },
];

// Finished articles that wait for their day are in hold.ts.
export const articles: Article[] = allArticles.filter((a) => !held(`/articles/${a.slug}/`));

export const articlesByDate = [...articles].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string, lang: 'en' | 'de' = 'en') =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
