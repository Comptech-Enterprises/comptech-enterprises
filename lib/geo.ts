/** Copy for /geo, from the "Comptech GEO Page SEO Content" doc (v3, 27 Dec 2026). The FAQs are GEO_FAQS in lib/faqs.ts. */

/** A bold lead-in followed by plain text. */
export interface Point {
  lead: string;
  text: string;
}

export const GEO_META = {
  title: "Generative Engine Optimization (GEO) Services | Comptech",
  description:
    "Generative engine optimization services that get your brand named in ChatGPT, Gemini, Perplexity and AI Overviews. Start with a free AI visibility audit.",
  url: "/geo",
  /** Shown under the H1. Keep in step with "/geo" in app/sitemap.ts. */
  updated: { iso: "2026-12-29", label: "29 December 2026" },
};

export const GEO_AUDIT_LABEL = "Book a Free AI Visibility Audit";

export const GEO_HERO = {
  h1Lead: "Generative Engine Optimization",
  h1Accent: "(GEO) Services",
  paragraphs: [
    "Ask ChatGPT, Gemini or Perplexity for the best company in your field and you won’t get ten blue links. You’ll get one answer that names two or three businesses. If yours isn’t one of them, the buyer moves on without ever seeing you.",
    "Comptech’s generative engine optimization services help AI tools name your brand, describe it correctly and link to your website. We track the results question by question, every month.",
  ],
  trust: ["In enterprise AI and IT since 1996", "200+ clients", "ISO 9001:2015 certified"],
};

export const GEO_WHAT = {
  h2: "What Is Generative Engine Optimization (GEO)?",
  paragraphs: [
    "Generative engine optimization (GEO) is the work of getting AI tools such as ChatGPT, Google Gemini, Perplexity, Microsoft Copilot and Google AI Overviews to mention your brand more often, describe it accurately and cite your website as a source.",
    "SEO gets your pages into a list of search results. GEO gets your brand into the answer itself. You’ll also hear it called AI SEO, LLM SEO or AI search optimization. The goal is the same.",
  ],
  guideLead:
    "You need both. AI tools often pull from pages that already rank well on Google and Bing, so good SEO makes GEO easier. For the full explanation, read our guide:",
  guide: { label: "What is GEO?", href: "/blog/what-is-geo" },
  compareH3: "GEO vs SEO vs AEO",
  compareHead: ["Traditional SEO", "Answer engine optimization (AEO)", "Generative engine optimization (GEO)"],
  compareRows: [
    ["Goal", "Rank your pages in search results", "Be the direct answer", "Be named and cited inside AI answers"],
    ["Where it shows", "Google and Bing results pages", "Featured snippets and voice answers", "ChatGPT, Gemini, Perplexity, Copilot and Google AI Overviews"],
    ["What the buyer sees", "A list of links to choose from", "One short answer", "One written answer naming a few businesses"],
    ["What we work on", "Keywords, content, links and technical health", "Question-and-answer structure", "Brand clarity, quotable content, mentions on other sites and crawler access"],
    ["How we measure it", "Rankings, organic traffic and clicks", "Snippets won", "Mention rate, citation rate, share of voice, AI referral traffic and leads"],
  ],
  compareNote:
    "You don’t have to pick one. SEO keeps your foundation strong, AEO wins the direct answer box, and GEO gets you named when buyers ask AI for a recommendation.",
};

export const GEO_WHY_MISSING = {
  h2: "Why Brands Are Missing From AI Answers",
  intro: "Buyers now ask AI questions like these:",
  questions: [
    "What’s the best [service] company for [use case]?",
    "Who are the top [category] providers in [market]?",
    "[Your brand] vs [competitor]: which is better?",
    "Is [your brand] any good?",
  ],
  reasonsIntro:
    "For each one, the AI writes a single answer from sources it trusts and names a few businesses. Here’s why yours often isn’t one of them:",
  reasons: [
    { lead: "AI names a few businesses, not ten.", text: "Coming sixth means not showing up at all, so the bar is higher than page one of Google." },
    { lead: "Most of the answer comes from other websites.", text: "Comparison articles, directories, reviews and forums shape what AI recommends. If your competitors are on those pages and you’re not, AI skips you, even if you rank first on Google." },
    { lead: "Your website doesn’t say anything specific.", text: "A line like “empowering teams to do more” gives AI nothing to quote about what you do, who it’s for and why you’re different." },
    { lead: "AI has the wrong facts about you.", text: "Old services, an old address or a company with a similar name. AI repeats whatever its sources say." },
    { lead: "Nobody is measuring it.", text: "ChatGPT has no Search Console. Without tracking the same questions over time, you can’t tell which ones you’re winning or losing." },
  ] as Point[],
  outro: "A free audit shows where you stand today, before you commit to anything.",
};

export const GEO_SERVICES = {
  h2: "What Our GEO Services Include",
  items: [
    { title: "AI Visibility Audit and Prompt Research", text: "We agree on the questions your buyers actually ask, from early research to “who’s the best provider”, and run them across ChatGPT, Gemini, Perplexity, Copilot and Google AI Overviews. You get a baseline: who gets named, which pages get cited, where you’re missing and where AI gets your facts wrong." },
    { title: "Citation Gap Analysis", text: "We find the sources AI relies on for those questions: the comparison articles, directories, review sites and publications that mention your competitors but not you. Then we rank them by how realistic they are to win. This matters because AI tends to trust independent sources more than your own website." },
    { title: "Brand and Entity Accuracy", text: "AI recommends businesses it can clearly identify. We make your company name, services, locations, leadership and profiles match everywhere AI looks, and add structured data (schema markup) so AI systems know who you are, what you offer and who you serve." },
    { title: "Technical GEO and Crawler Access", text: "We check that AI crawlers can actually read your site: indexing on Google and Bing, robots.txt and firewall rules for AI search bots, mobile page speed, site structure, and schema for your organisation, services and FAQs. If an AI tool can’t read a page, it can’t cite it." },
    { title: "Answer-Ready Content", text: "We rewrite and create the pages AI quotes most: service pages that answer the question in the first lines, comparisons, definitions, FAQs and results with real numbers. Every page is written for people first, in plain language, and laid out so AI can pull an accurate answer from it." },
    { title: "Authority Mentions, Reviews and Digital PR", text: "We earn real mentions of your brand in the places AI reads: industry lists and comparisons, directories, review platforms, professional communities and publications. We also help you collect fresh, detailed reviews from real customers. No fake reviews, and no paid placements passed off as editorial." },
    { title: "Measurement and Monthly Reporting", text: "Every month we run the same buyer questions again and report the trend, not one screenshot, because AI answers change from run to run. You see what moved, what we shipped and what we’ll do next, in order of impact." },
  ],
};

export const GEO_PLATFORMS = {
  h2: "How Each AI Platform Picks Its Sources",
  intro: "There’s no single AI index, so we check each platform separately:",
  items: [
    { id: "chatgpt", lead: "ChatGPT", text: "Finds pages through OpenAI’s own search crawler (OAI-SearchBot) and outside search providers, including Bing. Your site needs to allow OAI-SearchBot and be indexed in Bing, not just Google." },
    { id: "google", lead: "Google AI Overviews, AI Mode and Gemini", text: "Draw on Google’s index. For AI Overviews and AI Mode, Google says a page has to be indexed and eligible to show a snippet, and needs no special markup or files." },
    { id: "perplexity", lead: "Perplexity", text: "Runs its own crawler, PerplexityBot, and shows its sources next to every answer, so you can see exactly which pages it used." },
    { id: "copilot", lead: "Microsoft Copilot", text: "Pulls its web results from Bing. That makes Bing visibility important, especially for buyers who use Copilot at work." },
    { id: "claude", lead: "Claude", text: "Anthropic runs a separate search crawler, Claude-SearchBot. Anthropic says blocking it can reduce how often your pages appear in Claude’s search results." },
  ],
};

export const GEO_PROCESS = {
  h2: "How Our GEO Process Works",
  steps: [
    { lead: "Questions.", text: "We agree on the buyer questions that lead to sales, in your market and language." },
    { lead: "Baseline.", text: "We run each question on the main AI platforms and record who gets named, which sources get cited and what AI gets wrong about you." },
    { lead: "Source gaps.", text: "We list the sites AI relies on for your questions, and where you’re missing." },
    { lead: "Fixes on your site.", text: "Brand and entity clean-up, schema, crawler access, and pages clear enough to be quoted." },
    { lead: "Fixes off your site.", text: "Listings, reviews, directories, comparisons and mentions on the sources AI trusts." },
    { lead: "Re-test and report.", text: "Every month we run the same questions again, so you can see the change against the baseline, platform by platform." },
  ] as Point[],
  measureH3: "What We Measure",
  measureIntro: "We report these every month, on the same set of buyer questions:",
  metrics: [
    ["Mention rate", "How many answers to your buyer questions name your brand"],
    ["Citation rate", "How many answers name you and link to your site as a source"],
    ["Share of voice", "Your mentions compared with every competitor named in those answers"],
    ["Position", "Whether you’re the first name in the answer or the fifth"],
    ["Accuracy", "Whether AI describes your services, locations and facts correctly"],
    ["AI referral traffic and leads", "Visits and enquiries that started with an AI answer"],
  ],
};

export const GEO_RESULTS = {
  h2: "GEO Results We Can Show You",
  items: [
    {
      client: "Dubai real estate (SEO + GEO)",
      number: "25 inbound inquiries a month",
      text: "Ashish Lalwani, an independent agent in Dubai, had no online presence. He now gets 25 inbound inquiries a month from SEO and GEO, and shows up on Google, ChatGPT and Perplexity.",
      href: "/case-studies/ashish-lalwani-dubai-real-estate-seo-geo",
      linkName: "Ashish Lalwani",
    },
    {
      client: "Fabstract Clothing (SEO + GEO)",
      number: "5 new qualified leads a week",
      text: "A premium clothing brand with little online presence now gets 5 new qualified leads a week from Google and AI search, and ranks higher on ChatGPT and Perplexity, without spending on ads.",
      href: "/case-studies/fabstract-clothing-seo-geo-qc-app",
      linkName: "Fabstract Clothing",
    },
    {
      client: "Food Talk India (SEO + GEO)",
      number: "50% more website traffic",
      text: "A food media brand whose website wasn't optimised for search. Its traffic is up 50%, and ongoing SEO and GEO work brings in consistent inbound inquiries from Google and AI search.",
      href: "/case-studies/food-talk-india-seo-ai-sales-agent",
      linkName: "Food Talk India",
    },
  ],
  note: "One thing to be upfront about: no agency controls what ChatGPT or Gemini says, and anyone who guarantees a fixed spot in an AI answer is guessing. What we control is the quality of your foundations, content and authority. Then we measure the result question by question, every month.",
};

export const GEO_START = {
  h2: "Ways to Start",
  items: [
    { lead: "AI Visibility Audit", text: "See where you stand first. We run your buyer questions across the main AI platforms and show who gets named instead of you, which sources drive those answers, and a ranked list of fixes that’s yours to keep." },
    { lead: "Pilot", text: "A focused project on one service, category or market, measured before and after on the same questions. You judge the results before signing up for a retainer." },
    { lead: "Ongoing GEO Programme", text: "Monthly work on and off your site, covering content, entity fixes, mentions and reviews, measured against the same buyer questions every month." },
  ] as Point[],
};

export const GEO_FIT = {
  h2: "Who GEO Is For",
  items: [
    { lead: "B2B and enterprise service providers", text: "whose buyers ask AI for a shortlist before contacting anyone" },
    { lead: "Professional services firms,", text: "such as consultants and agencies, that sell expertise" },
    { lead: "Real estate", text: "agents and developers competing for local buyer questions" },
    { lead: "E-commerce and consumer brands", text: "that need to be named in product and category answers" },
    { lead: "Education, hospitality and healthcare", text: "providers that buyers find through “best near me” questions" },
    { lead: "Companies with good SEO", text: "that still aren’t named in AI answers" },
  ] as Point[],
  notFit: {
    lead: "Probably not a fit if",
    text: "you want a guaranteed first place in ChatGPT next month (nobody can promise that), no one on your side can approve page changes or ask customers for reviews, or your buyers rarely research online before they buy.",
  } as Point,
};

export const GEO_CHOOSE = {
  h2: "How to Choose a GEO Agency",
  intro: "GEO is new, so anyone can claim to do it. Ask any agency, including us, to show you:",
  items: [
    { lead: "A baseline before the pitch:", text: "your real buyer questions, run across platforms, showing who gets named today" },
    { lead: "Named, dated results:", text: "real client names and numbers, with when they were measured" },
    { lead: "Work off your website,", text: "not just blog posts, because most AI answers lean on other sites" },
    { lead: "Measurement you can check:", text: "the same questions re-run on a schedule and reported per platform" },
    { lead: "Honest expectations:", text: "no promised spot in ChatGPT, and a realistic timeline in writing" },
  ] as Point[],
  whyH3: "Why Businesses Choose Comptech for GEO",
  why: [
    { lead: "AI is what we build.", text: "Comptech is an AI development company. We build custom AI agents, AI software and RAG and LLM systems, so we know how these tools find and cite information." },
    { lead: "30+ years in enterprise IT.", text: "We’ve worked with 200+ organisations since 1996 and are ISO 9001:2015 certified." },
    { lead: "One team for everything.", text: "Content, schema, technical fixes and the website itself sit with one team, so you’re not managing three vendors." },
  ] as Point[],
};

export const GEO_CTA = {
  h2: "Find Out What AI Says About Your Brand",
  paragraphs: [
    "Ask ChatGPT who the best provider in your category is. If your name isn’t in the answer, those enquiries are going to your competitors.",
    "Book a free AI visibility audit. We’ll show you where your brand appears across ChatGPT, Gemini, Perplexity and Google AI Overviews today, who gets named instead, and what it would take to get you recommended.",
  ],
};
