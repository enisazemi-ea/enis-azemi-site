// Articles. Most are drawn from a case study on this site, so every number there also appears here.
// The directory test uses the backlink sheet of this site (24 and 25 December 2026).
// Add a new article by adding an object to the list. The newest date shows first.
// Links inside the text are written as [link text](/path/) or [link text](https://...). See src/lib/inline.ts.
import type { Service } from './services';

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
  sources: { label: string; url: string }[];
}

export const articles: Article[] = [
  {
    "slug": "local-seo-cost",
    "title": "Local SEO Cost: 12 Smallest Monthly Plans Compared",
    "description": "What does local SEO cost? The smallest plan at 12 providers with a public price, what you can count in it, and which part you only need to pay for once.",
    "date": "2026-12-28",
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
          "If you do not know where the problem is, a [single audit](/services/seo-audit/) is cheaper than the first month of most plans here."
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
          "I did not buy any of the plans, and I do not rank them. The providers came up in web searches for local SEO prices. A number of posts or pages says nothing about their quality.",
          "Prices change, so read the page of the provider on the day you decide. For links alone, I compared [ten link building packages](/articles/link-building-packages-compared/) in the same way."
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
        "h": "How Many Links a Month That Means",
        "p": [
          "For most small sites the useful goal is a few good links each month over a long time. One of my clients, a SaaS tool, got about two checked links a month and [went from DR 12 to 59 in 13 months](/articles/dr-12-to-59-saas-link-building/). If you want to know what that costs, I compared [the prices of ten link building packages](/articles/link-building-packages-compared/)."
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
          "Prices change. Check the page of the provider on the day you buy."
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
    updated: '2026-12-27',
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
        ],
      },
    ],
    caseSlug: 'qr-code-saas',
    service: 'links',
    sources: [{ label: 'Ahrefs SEO Glossary: Domain Rating (DR)', url: 'https://ahrefs.com/seo/glossary/domain-rating' }],
  },
];

export const articlesByDate = [...articles].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string, lang: 'en' | 'de' = 'en') =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
