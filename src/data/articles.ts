// Articles. Each one is drawn from a case study on this site, so every number here also appears there.
// Add a new article by adding an object to the list. The newest date shows first.
// Links inside the text are written as [link text](/path/) or [link text](https://...). See src/lib/inline.ts.
import type { Service } from './services';

export interface Block {
  h?: string;
  p?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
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
  // Show that case study's Domain Rating chart under the intro.
  chart?: boolean;
  // The service page that fits the topic.
  service: Service['key'];
  sources: { label: string; url: string }[];
}

export const articles: Article[] = [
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
    updated: '2026-12-24',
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
    updated: '2026-12-24',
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
          'The campaign placed 23+ links in 13 months. That is about two links a month.',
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
        ],
      },
    ],
    caseSlug: 'qr-code-saas',
    service: 'links',
    sources: [{ label: 'Ahrefs SEO Glossary: Domain Rating (DR)', url: 'https://ahrefs.com/seo/glossary/domain-rating' }],
  },
];

export const articlesByDate = [...articles].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
