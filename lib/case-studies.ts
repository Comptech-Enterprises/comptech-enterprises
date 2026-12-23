/**
 * Client case studies, from the "Comptech Case Study Page Prototype" (Dec 2026).
 * One entry here becomes a card on /case-studies and a page at /case-studies/<slug>.
 *
 * Text in square brackets, "[CLIENT: ...]" or "[X]", is a placeholder from the prototype. It shows
 * as a yellow dashed tag on the page. Replace each one with the confirmed figure before launch.
 * The drawn illustrations for each page live in lib/case-study-art.ts.
 */

export type CaseCategory = "AI agents and automation" | "AI software" | "AI training" | "SEO and GEO";

export interface CaseResult {
  /** A whole number counts up on scroll; any other text is shown as is. */
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  /** Client name as shown on cards and pages. */
  client: string;
  /** Filter group on /case-studies. */
  category: CaseCategory;
  /** Short industry label, for example "Event marketing". */
  sector: string;
  location: string;
  /** Card headline and the one-line result under it. */
  cardTitle: string;
  cardStat: string;
  /** SEO title and description (used as written, without the site suffix). */
  metaTitle: string;
  metaDescription: string;
  /** Small label above the H1. */
  eyebrow: string;
  /** Page H1. */
  title: string;
  /** Short intro under the H1; also the card copy on the home and AI pages. */
  lead: string;
  /** Client, industry, location, services and dates. */
  snapshot: { label: string; value: string }[];
  /** The services line from the snapshot, split into items. */
  services: string[];
  results: CaseResult[];
  problem: string[];
  helped: { intro: string[]; steps: string[] };
  outcome: { points: string[]; next: string | null };
  tools: string[];
  related: { label: string; href: string }[];
  asideCta: { h: string; p: string; btn: string };
  quote: { text: string; by: string };
  more: string[];
  finalCta: { h: string; p: string };
  lastModified: string;
}

export const CASE_CATEGORIES: CaseCategory[] = ["AI agents and automation", "AI software", "AI training", "SEO and GEO"];

export const CASE_STUDIES: CaseStudy[] = [
  {
    "slug": "anthem-ai-outreach-and-operations",
    "client": "Anthem",
    "category": "AI agents and automation",
    "sector": "Event marketing",
    "location": "India",
    "cardTitle": "An AI agent that runs outreach for a 30-person event agency",
    "cardStat": "100% of outreach automated",
    "metaTitle": "Anthem Case Study: AI Outreach Agent and Automation",
    "metaDescription": "How Comptech built an AI agent that finds and contacts new clients for Anthem, a 30-person event agency, and moved its projects and tools onto one system.",
    "eyebrow": "Event marketing · Case study",
    "title": "How Anthem Automated Its Outreach and Digitised Daily Operations with AI",
    "lead": "Comptech gave a 30-person event marketing agency an AI agent that finds and contacts new clients, plus a simpler way to run its projects, tools and websites.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Anthem (Digital Food Talk)"
      },
      {
        "label": "Industry",
        "value": "Event marketing and hospitality"
      },
      {
        "label": "Location",
        "value": "India"
      },
      {
        "label": "Services",
        "value": "AI outreach agent, operations automation, website maintenance, Google and ChatGPT Ads, AI training"
      },
      {
        "label": "Project dates",
        "value": "February to March 2026"
      }
    ],
    "services": [
      "AI outreach agent",
      "operations automation",
      "website maintenance",
      "Google and ChatGPT Ads",
      "AI training"
    ],
    "results": [
      {
        "value": "100%",
        "label": "Of outbound outreach now run by the AI agent"
      },
      {
        "value": "25",
        "label": "New client deals won through the automated pipeline"
      },
      {
        "value": "8",
        "label": "Software tools moved from individual accounts to team plans"
      }
    ],
    "problem": [
      "Anthem is an event marketing and hospitality agency with around 30 people and three websites. Its team was so busy delivering events that nobody had time for outbound outreach. Almost all its business came from one anchor client, which left the agency exposed if that client cut back.",
      "Day-to-day work was scattered too. Projects lived in separate Excel sheets, employees paid for duplicate software subscriptions, and AI wasn't part of any workflow."
    ],
    "helped": {
      "intro": [
        "Comptech started with new business, then simplified how the agency runs."
      ],
      "steps": [
        "Built an AI outreach agent that finds prospects, researches them and contacts them, so outreach runs without the team.",
        "Set up a project management system in Google Sheets, linked to WhatsApp reminders that chase overdue tasks and escalate them.",
        "Audited every software subscription and moved individual accounts to team plans for Canva, ChatGPT, Microsoft 365, Zoom, Fireflies, iStock, Adobe Creative Cloud and D5 Render.",
        "Took over monthly maintenance of all three websites: theanthem.in, Food Talk India and Shuchir.com.",
        "Ran Google Ads and ChatGPT Ads across the three brands.",
        "Wrote a 6-month and a 2-year AI roadmap for all three brands, and trained the team in an AI workshop."
      ]
    },
    "outcome": {
      "points": [
        "No manual time spent on outreach or lead replies: the AI agent handles both.",
        "25 new client deals won through the fully automated outbound pipeline.",
        "Software subscriptions moved to team plans across 8 tools, saving ₹50,000 per month."
      ],
      "next": "<strong>What's next:</strong> The 6-month and 2-year AI roadmap sets out the next steps for all three brands."
    },
    "tools": [
      "Claude",
      "Google Sheets",
      "Google Apps Script",
      "Green API (WhatsApp)",
      "Zoho Projects",
      "Google Ads",
      "ChatGPT Ads"
    ],
    "related": [
      {
        "label": "AI Agent Development",
        "href": "/ai-agent-development-services"
      },
      {
        "label": "AI Workflow Automation",
        "href": "/ai-workflow-automation"
      }
    ],
    "asideCta": {
      "h": "Need an AI agent for outreach?",
      "p": "Tell us where new business comes from today. We'll show you what an agent could take over.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "We knew we needed to grow beyond our anchor client, but the team was always buried in delivery. Comptech's AI agent started doing the outreach we never had time for, and it actually landed us new deals.",
      "by": "Anthem team"
    },
    "more": [
      "food-talk-india-seo-ai-sales-agent",
      "ashish-lalwani-dubai-real-estate-seo-geo",
      "onward-workspaces-mis-app"
    ],
    "finalCta": {
      "h": "Want an AI agent to find your next clients?",
      "p": "Tell us how your team wins new business today. In a free AI audit, we'll show you which parts an agent could run."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "stark-partners-embedded-ai-team",
    "client": "Stark Partners",
    "category": "AI software",
    "sector": "M&A advisory",
    "location": "Germany",
    "cardTitle": "An embedded AI team for a German M&A advisory firm",
    "cardStat": "2× AI development productivity",
    "metaTitle": "Stark Partners Case Study: Embedded AI Engineering Team",
    "metaDescription": "How Comptech embedded an AI engineering team in a German M&A advisory firm, doubling AI development productivity and cutting 80 hours of admin a month.",
    "eyebrow": "M&A advisory · Case study",
    "title": "How Stark Partners Doubled AI Productivity with an Embedded Team",
    "lead": "A German M&A advisory firm couldn't find the right AI engineers locally. Comptech embedded a team from Delhi that also took over IT administration.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Stark Partners consulting GmbH"
      },
      {
        "label": "Industry",
        "value": "M&A advisory and technology consulting"
      },
      {
        "label": "Location",
        "value": "Meerbusch, Germany"
      },
      {
        "label": "Services",
        "value": "Embedded AI engineering team, AI development, IT administration"
      },
      {
        "label": "Project dates",
        "value": "August 2026 to now (ongoing)"
      }
    ],
    "services": [
      "Embedded AI engineering team",
      "AI development",
      "IT administration"
    ],
    "results": [
      {
        "value": "2×",
        "label": "AI development productivity with Comptech's embedded engineers"
      },
      {
        "value": "80 hrs",
        "label": "Of admin work taken off the firm each month"
      },
      {
        "value": "12 hrs",
        "label": "Maximum time to resolve any IT issue"
      }
    ],
    "problem": [
      "Stark Partners is an M&A advisory and technology consulting firm in Meerbusch, Germany. It needed dedicated AI engineering capacity, but struggled for months to find the right AI talent in Germany.",
      "At the same time, the firm ran all its IT administration in-house. That work kept pulling time away from its core advisory business."
    ],
    "helped": {
      "intro": [
        "Comptech set up an embedded team that works as part of Stark Partners, from Delhi."
      ],
      "steps": [
        "Embedded a senior and a junior AI engineer in the firm's team.",
        "Took on AI development and automation projects on an ongoing basis.",
        "Took over IT and admin support, including Jira management, Google Workspace administration and Claude Business account management.",
        "Assigned full intellectual property for all work to the client."
      ]
    },
    "outcome": {
      "points": [
        "AI development productivity doubled with Comptech's embedded engineers.",
        "80 fewer hours of admin work each month for the firm's own team.",
        "Every IT issue now resolved within 12 hours."
      ],
      "next": "<strong>What's next:</strong> The embedded team continues to work with Stark Partners on AI development and IT support."
    },
    "tools": [
      "Jira",
      "Google Workspace",
      "Claude Business"
    ],
    "related": [
      {
        "label": "AI Software Development",
        "href": "/ai-software-development-services"
      },
      {
        "label": "IT Infrastructure Services",
        "href": "/services"
      }
    ],
    "asideCta": {
      "h": "Need AI engineers without hiring?",
      "p": "Tell us what you're trying to build. We'll show you how an embedded team would work.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "We spent months trying to find the right AI engineers in Germany. Comptech embedded a team that hit the ground running. Our admin backlog cleared up within weeks and our AI development finally has momentum.",
      "by": "Stark Partners team"
    },
    "more": [
      "coreweave-data-centre-ai-alarm-system",
      "hl-mando-softtech-on-premise-ai",
      "anthem-ai-outreach-and-operations"
    ],
    "finalCta": {
      "h": "Need an AI team that works like your own?",
      "p": "Tell us about your projects and the skills you're missing. In a free AI audit, we'll show you how an embedded team would fit."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "onward-workspaces-mis-app",
    "client": "Onward Workspaces",
    "category": "AI software",
    "sector": "Coworking",
    "location": "India",
    "cardTitle": "One MIS app for every centre, task and report",
    "cardStat": "0 hrs spent compiling reports",
    "metaTitle": "Onward Workspaces Case Study: Custom MIS App | Comptech",
    "metaDescription": "How Comptech built a custom MIS app for coworking chain Onward Workspaces, with automatic reports, issues fixed within 2 hours and leads sent to Zoho CRM.",
    "eyebrow": "Coworking · Case study",
    "title": "How Onward Workspaces Cut Reporting Time to Zero with a Custom MIS App",
    "lead": "Comptech built one app to track every task, issue and consumable across a coworking chain's centres, and connected its Meta ads straight into Zoho CRM.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Onward Workspaces"
      },
      {
        "label": "Industry",
        "value": "Coworking and commercial real estate"
      },
      {
        "label": "Location",
        "value": "India"
      },
      {
        "label": "Services",
        "value": "Custom MIS app, CRM integration, website, task management app"
      },
      {
        "label": "Project dates",
        "value": "June to August 2026"
      }
    ],
    "services": [
      "Custom MIS app",
      "CRM integration",
      "website",
      "task management app"
    ],
    "results": [
      {
        "value": "250 hrs",
        "label": "Saved each month from manual checking and following up with employees"
      },
      {
        "value": "2 hrs",
        "label": "Maximum time to resolve a daily issue, through the in-app issues tab"
      },
      {
        "value": "7",
        "label": "Centres tracked in one MIS app"
      }
    ],
    "problem": [
      "Onward Workspaces is a growing coworking chain. Its centre managers did everything by hand, on paper and in Google Sheets, with no system for tracking daily tasks.",
      "Leadership had no view of what was happening at each centre. There was no central record of consumption, equipment maintenance, occupancy or member activity. Leads from Meta ads also weren't flowing straight into the CRM."
    ],
    "helped": {
      "intro": [
        "Comptech built a custom MIS app and connected the chain's lead flow from ad to CRM."
      ],
      "steps": [
        "Built an MIS app covering consumption logs, equipment maintenance (PPM schedules), occupancy and member tracking, centre report cards, leadership dashboards and an AI assistant.",
        "Added an issues tab, so managers log problems and track them until they're fixed.",
        "Set the app to email weekly and monthly reports to leadership automatically.",
        "Connected Meta Lead Ads to Google Sheets and on to Zoho CRM through Apps Script, so new leads reach the sales team automatically.",
        "Built a task management app for internal operations.",
        "Built an AI agent that helps the founders understand team productivity, and custom MCPs that connect with Claude.",
        "Revived the website: moved hosting to DigitalOcean, set up DNS and SSL, mapped the domain, and now handle maintenance and content."
      ]
    },
    "outcome": {
      "points": [
        "Reporting time cut to zero: the app emails weekly and monthly reports on its own.",
        "Every daily issue resolved within 2 hours through the in-app issues tab.",
        "Managers can now see every task and how each centre is performing."
      ],
      "next": "<strong>What's next:</strong> Development finished in August 2026. Comptech now maintains the app and keeps adding new AI features."
    },
    "tools": [
      "DigitalOcean",
      "Zoho CRM",
      "Google Sheets",
      "Google Apps Script",
      "Meta Lead Ads API"
    ],
    "related": [
      {
        "label": "AI Software Development",
        "href": "/ai-software-development-services"
      },
      {
        "label": "AI Workflow Automation",
        "href": "/ai-workflow-automation"
      }
    ],
    "asideCta": {
      "h": "Need a system like this?",
      "p": "Tell us what your team tracks by hand today. We'll show you what we'd build.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "Before, we had no idea what was happening at each centre until someone called. Now every task, every issue, every consumable is tracked, and we get weekly and monthly reports straight to our inbox without asking.",
      "by": "Onward Workspaces management"
    },
    "more": [
      "apollo-interfabs-inventory-portal",
      "anthem-ai-outreach-and-operations",
      "fabstract-clothing-seo-geo-qc-app"
    ],
    "finalCta": {
      "h": "Want a system like this for your business?",
      "p": "Tell us which process your team still runs on paper or spreadsheets. In a free AI audit, we'll show you what we'd build and how long it would take."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "apollo-interfabs-inventory-portal",
    "client": "Apollo Interfabs",
    "category": "AI software",
    "sector": "Textiles",
    "location": "India",
    "cardTitle": "Six fabric warehouses moved from paper to one portal",
    "cardStat": "0 inventory losses",
    "metaTitle": "Apollo Interfabs Case Study: Fabric Inventory Portal",
    "metaDescription": "How Comptech built a fabric inventory portal for Apollo Interfabs: six warehouses in one system, zero stock losses and 100 hours a month saved.",
    "eyebrow": "Textiles · Case study",
    "title": "How Apollo Interfabs Stopped Stock Losses Across Six Warehouses",
    "lead": "Comptech replaced pen-and-paper records with one inventory portal built for fabric, so every roll, colour and pattern is tracked in every warehouse.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Apollo Interfabs"
      },
      {
        "label": "Industry",
        "value": "Textiles and fabric"
      },
      {
        "label": "Location",
        "value": "India"
      },
      {
        "label": "Services",
        "value": "Custom inventory management web portal"
      },
      {
        "label": "Project dates",
        "value": "October to November 2026"
      }
    ],
    "services": [
      "Custom inventory management web portal"
    ],
    "results": [
      {
        "value": "100,000",
        "label": "Products tracked"
      },
      {
        "value": "100 hrs",
        "label": "Saved each month on stock checks"
      },
      {
        "value": "6",
        "label": "Warehouses tracked in a single portal"
      }
    ],
    "problem": [
      "Apollo Interfabs is a large cloth and fabric business. Its founder was managing inventory across six warehouses with pen and paper.",
      "Fabric is hard to track by hand. Every item has a type, colour, pattern, roll measurement and warehouse location. Stock went missing, there was no audit trail and nobody could see stock levels in real time."
    ],
    "helped": {
      "intro": [
        "Comptech built a web portal designed around how fabric inventory actually works."
      ],
      "steps": [
        "Built a full inventory management portal for the fabric industry.",
        "Digitised the fabric catalogue, with search, filters and tracking.",
        "Set up role-based access for warehouse staff, sales teams and management.",
        "Gave the team real-time stock visibility across all six warehouses."
      ]
    },
    "outcome": {
      "points": [
        "Inventory losses reduced to zero.",
        "100 hours saved every month on stock checks.",
        "All six warehouses now tracked in a single portal."
      ],
      "next": "<strong>What's next:</strong> Building custom MCPs so the client can directly use the portal via ChatGPT and Claude."
    },
    "tools": [
      "Custom web application"
    ],
    "related": [
      {
        "label": "AI Software Development",
        "href": "/ai-software-development-services"
      },
      {
        "label": "AI Workflow Automation",
        "href": "/ai-workflow-automation"
      }
    ],
    "asideCta": {
      "h": "Still tracking stock on paper?",
      "p": "Tell us how your inventory works today. We'll show you what a portal built for it would look like.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "We were losing stock and had no way to prove it. Now every piece of fabric is tracked across all six warehouses. No more guesswork, no more losses.",
      "by": "Apollo Interfabs team"
    },
    "more": [
      "onward-workspaces-mis-app",
      "fabstract-clothing-seo-geo-qc-app",
      "anthem-ai-outreach-and-operations"
    ],
    "finalCta": {
      "h": "Want to see every item in every warehouse?",
      "p": "Tell us what your team still tracks on paper or in spreadsheets. In a free AI audit, we'll show you what we'd build."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "ashish-lalwani-dubai-real-estate-seo-geo",
    "client": "Ashish Lalwani",
    "category": "SEO and GEO",
    "sector": "Real estate",
    "location": "Dubai, UAE",
    "cardTitle": "From no inquiries to 10 qualified leads a week",
    "cardStat": "10 qualified leads a week",
    "metaTitle": "Dubai Real Estate SEO and GEO Case Study | Comptech",
    "metaDescription": "How Comptech helped Dubai real estate agent Ashish Lalwani get 10 qualified leads a week and 25 inquiries a month with a website, SEO, GEO and AI outbound.",
    "eyebrow": "Real estate · Case study",
    "title": "How Ashish Lalwani Went from No Inquiries to 10 Qualified Leads a Week",
    "lead": "Comptech built a Dubai real estate agent's website, made him visible on Google and in AI search, and set up an AI sales agent for outbound leads.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Ashish Lalwani, independent real estate agent"
      },
      {
        "label": "Industry",
        "value": "Real estate"
      },
      {
        "label": "Location",
        "value": "Dubai, UAE"
      },
      {
        "label": "Services",
        "value": "Portfolio website, SEO, GEO, AI sales agent, AI social media content"
      },
      {
        "label": "Project dates",
        "value": "August to September 2026 (AI sales agent); SEO and GEO ongoing"
      }
    ],
    "services": [
      "Portfolio website",
      "SEO",
      "GEO",
      "AI sales agent",
      "AI social media content"
    ],
    "results": [
      {
        "value": "10",
        "label": "Qualified leads a week through AI outbound"
      },
      {
        "value": "25",
        "label": "Inbound inquiries a month from SEO and GEO"
      },
      {
        "value": "Google + AI",
        "label": "Visible on Google, ChatGPT and Perplexity"
      }
    ],
    "problem": [
      "Ashish Lalwani is an independent real estate agent in Dubai. He hadn't had a new client inquiry for a long time.",
      "He had no online presence, so buyers and sellers had no way to find him through Google or AI search tools."
    ],
    "helped": {
      "intro": [
        "Comptech built his presence from scratch, for both traditional and AI search, and added outbound."
      ],
      "steps": [
        "Built a professional portfolio website with his listings and agent profile.",
        "Optimised the site for Google and for local Dubai real estate searches.",
        "Added GEO (Generative Engine Optimization), so he shows up in AI tools like ChatGPT, Perplexity and Google AI Overviews.",
        "Built an AI sales agent for outbound, which brings in qualified leads every week.",
        "Set up an AI system that produces on-brand social media content without taking hours of his time."
      ]
    },
    "outcome": {
      "points": [
        "10 qualified leads a week through AI outbound.",
        "25 inbound inquiries a month from SEO and GEO.",
        "Visible on Google and on AI search engines like ChatGPT and Perplexity."
      ],
      "next": "<strong>What's next:</strong> SEO and GEO work continues every month."
    },
    "tools": [
      "Custom website",
      "SEO and GEO tools",
      "AI content automation",
      "AI sales agent"
    ],
    "related": [
      {
        "label": "GEO (Generative Engine Optimization)",
        "href": "/geo"
      },
      {
        "label": "AI Agent Development",
        "href": "/ai-agent-development-services"
      }
    ],
    "asideCta": {
      "h": "Want buyers to find you in AI search?",
      "p": "Ask ChatGPT about your service in your city. If you're not in the answer, let's talk.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "I hadn't had a new client inquiry in months. Within weeks of going live, I was getting 10 qualified leads a week, with people actually finding me on Google and even ChatGPT.",
      "by": "Ashish Lalwani, independent real estate agent, Dubai"
    },
    "more": [
      "fabstract-clothing-seo-geo-qc-app",
      "food-talk-india-seo-ai-sales-agent",
      "anthem-ai-outreach-and-operations"
    ],
    "finalCta": {
      "h": "Want to show up when buyers ask AI?",
      "p": "Find out where your business appears on Google and in AI answers today. In a free audit, we'll show you what would get you recommended."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "summit-hotels-ai-training",
    "client": "Summit Hotels & Resorts",
    "category": "AI training",
    "sector": "Hospitality",
    "location": "India",
    "cardTitle": "30 hotel staff trained to work with AI",
    "cardStat": "100 hrs saved a month",
    "metaTitle": "Summit Hotels & Resorts Case Study: AI Staff Training",
    "metaDescription": "How Comptech trained 30 Summit Hotels & Resorts staff on AI, lifting productivity 28% and saving 100 hours a month, plus an AI sales agent for bookings.",
    "eyebrow": "Hospitality · Case study",
    "title": "How Summit Hotels & Resorts Saves 100 Hours a Month with AI Training",
    "lead": "Comptech trained 30 hotel staff to use AI in daily work and connect it to their own software, and built an AI sales agent for booking inquiries.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Summit Hotels & Resorts"
      },
      {
        "label": "Industry",
        "value": "Hospitality"
      },
      {
        "label": "Location",
        "value": "India (multi-property hotel chain)"
      },
      {
        "label": "Services",
        "value": "AI training for hotel staff, AI sales agent"
      },
      {
        "label": "Project dates",
        "value": "August 2026"
      }
    ],
    "services": [
      "AI training for hotel staff",
      "AI sales agent"
    ],
    "results": [
      {
        "value": "30",
        "label": "Staff trained on AI tools and workflows"
      },
      {
        "value": "28%",
        "label": "Productivity increase across trained staff"
      },
      {
        "value": "100 hrs",
        "label": "Saved each month on work tracking"
      }
    ],
    "problem": [
      "Summit Hotels & Resorts is a multi-property hotel chain in India. Its staff did everything manually and had no understanding of how to use AI tools.",
      "Productivity was low, and tracking tasks across properties relied entirely on manual processes. The chain also wanted booking inquiries and follow-ups handled automatically."
    ],
    "helped": {
      "intro": [
        "Comptech ran a training programme built around hotel work, and built a sales agent for bookings."
      ],
      "steps": [
        "Designed a custom AI training programme covering ChatGPT, Claude, Canva AI and automation platforms.",
        "Ran hands-on workshops on hospitality tasks: guest communication, review responses, marketing content and operational SOPs.",
        "Showed staff how to connect AI models to the software they already use, to automate work tracking.",
        "Built an AI sales agent that handles inbound booking inquiries, qualifies leads and sends follow-ups automatically."
      ]
    },
    "outcome": {
      "points": [
        "30 staff trained on AI tools and workflows.",
        "28% productivity increase across trained staff.",
        "100 hours saved every month on work tracking, after staff learnt to connect AI models to their existing software."
      ],
      "next": "<strong>What's next:</strong> Integrating and connecting the client's Claude with their social media channels (Instagram and LinkedIn) for automated posting and higher engagement."
    },
    "tools": [
      "ChatGPT",
      "Claude",
      "Canva AI",
      "Automation platforms",
      "Custom AI sales agent"
    ],
    "related": [
      {
        "label": "Corporate AI Training",
        "href": "/corporate-ai-training"
      },
      {
        "label": "AI Agent Development",
        "href": "/ai-agent-development-services"
      }
    ],
    "asideCta": {
      "h": "Want your team using AI like this?",
      "p": "Tell us what your staff spend most time on. We'll design training around it.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "Our staff went from not knowing what AI is to connecting it to our daily tools. We're saving over 100 hours a month on work that used to be completely manual.",
      "by": "Summit Hotels & Resorts team"
    },
    "more": [
      "hl-mando-softtech-on-premise-ai",
      "coreweave-data-centre-ai-alarm-system",
      "anthem-ai-outreach-and-operations"
    ],
    "finalCta": {
      "h": "Want your team saving hours with AI?",
      "p": "Tell us about your team and the work that takes up their time. We'll plan hands-on AI training around it."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "hl-mando-softtech-on-premise-ai",
    "client": "HL Mando SoftTech",
    "category": "AI training",
    "sector": "IT services",
    "location": "India",
    "cardTitle": "AI adoption with models that run on-premise",
    "cardStat": "200 hrs saved a week",
    "metaTitle": "HL Mando SoftTech Case Study: On-Premise AI Training",
    "metaDescription": "How Comptech trained 50 people at HL Mando SoftTech and deployed small AI models on-premise, saving 200 hours a week without data leaving the company.",
    "eyebrow": "IT services · Case study",
    "title": "How HL Mando SoftTech Saves 200 Hours a Week with Private, On-Premise AI",
    "lead": "Comptech trained 50 people on AI tools and deployed small models on the company's own systems, so sensitive data never leaves its environment.",
    "snapshot": [
      {
        "label": "Client",
        "value": "HL Mando SoftTech"
      },
      {
        "label": "Industry",
        "value": "IT services and software development"
      },
      {
        "label": "Location",
        "value": "India"
      },
      {
        "label": "Services",
        "value": "AI training workshop, on-premise AI deployment"
      },
      {
        "label": "Project dates",
        "value": "July 2026"
      }
    ],
    "services": [
      "AI training workshop",
      "on-premise AI deployment"
    ],
    "results": [
      {
        "value": "200 hrs",
        "label": "Saved every week across the team"
      },
      {
        "value": "30%",
        "label": "Productivity increase"
      },
      {
        "value": "50",
        "label": "People trained on AI tools and on-premise deployment"
      }
    ],
    "problem": [
      "HL Mando SoftTech is a software services company in India. It wanted to bring AI into its development and client delivery work.",
      "Data privacy was the sticking point. The company couldn't send sensitive data to external AI providers, so staff kept doing everything manually, with no AI help."
    ],
    "helped": {
      "intro": [
        "Comptech trained the team and gave it a way to use AI on its own systems."
      ],
      "steps": [
        "Ran an AI workshop on practical uses of AI in software development, testing and client delivery.",
        "Held hands-on sessions with ChatGPT, Claude, GitHub Copilot and AI-assisted coding workflows.",
        "Mapped AI use cases to each of the company's service lines.",
        "Deployed small AI models on-premise, so sensitive data never leaves the company's environment.",
        "Trained the team to run and use those on-premise models."
      ]
    },
    "outcome": {
      "points": [
        "200 hours saved every week across the team.",
        "30% increase in productivity.",
        "50 people trained on AI tools and on-premise deployment.",
        "Small models deployed on-premise, so data never leaves the company's environment."
      ],
      "next": "<strong>What's next:</strong> Fine-tuning an open-source AI model on HL Mando data and building an enterprise-wide knowledge base."
    },
    "tools": [
      "ChatGPT",
      "Claude",
      "GitHub Copilot",
      "On-premise small models"
    ],
    "related": [
      {
        "label": "Corporate AI Training",
        "href": "/corporate-ai-training"
      },
      {
        "label": "AI Software Development",
        "href": "/ai-software-development-services"
      }
    ],
    "asideCta": {
      "h": "Worried about AI and data privacy?",
      "p": "Tell us what data can't leave your systems. We'll show you how AI can still work for you.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "Data privacy was our biggest concern with AI. Comptech showed us how to deploy small models on our own systems. We got the productivity gains without any data leaving our environment.",
      "by": "HL Mando SoftTech team"
    },
    "more": [
      "summit-hotels-ai-training",
      "coreweave-data-centre-ai-alarm-system",
      "lbsim-mba-ai-engineering-training"
    ],
    "finalCta": {
      "h": "Want AI without sending your data outside?",
      "p": "Tell us which data has to stay in-house. In a free AI audit, we'll show you how to use AI on your own systems."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "srcc-faculty-ai-training",
    "client": "SRCC",
    "category": "AI training",
    "sector": "Higher education",
    "location": "Delhi",
    "cardTitle": "30 faculty trained to use AI ethically and keep data private",
    "cardStat": "30 teachers trained",
    "metaTitle": "SRCC Case Study: Ethical AI Training for Faculty | Comptech",
    "metaDescription": "How Comptech trained 30 SRCC faculty members to use AI ethically in teaching and administration, while keeping student data private.",
    "eyebrow": "Higher education · Case study",
    "title": "How SRCC Faculty Learnt to Use AI Ethically and Keep Student Data Private",
    "lead": "Comptech trained 30 teachers at one of India's best-known commerce colleges to bring AI tools into teaching and administration, beyond the hype.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Shri Ram College of Commerce (SRCC), University of Delhi"
      },
      {
        "label": "Industry",
        "value": "Higher education"
      },
      {
        "label": "Location",
        "value": "Delhi, India"
      },
      {
        "label": "Services",
        "value": "AI training session for faculty"
      },
      {
        "label": "Project dates",
        "value": "March 2026"
      }
    ],
    "services": [
      "AI training session for faculty"
    ],
    "results": [
      {
        "value": "30",
        "label": "Teachers trained on ethical AI use and data privacy"
      },
      {
        "value": "Teaching + admin",
        "label": "Where faculty can now put AI tools to work"
      }
    ],
    "problem": [
      "Shri Ram College of Commerce (SRCC), part of the University of Delhi, is one of India's best-known commerce colleges. Its faculty needed to understand AI properly, not just the hype.",
      "They needed to know how to use AI ethically in an educational setting, while keeping student data private."
    ],
    "helped": {
      "intro": [
        "Comptech ran a practical AI session for the college's faculty."
      ],
      "steps": [
        "Covered ethical AI use in teaching, and how to keep student data private when using AI tools.",
        "Demonstrated ChatGPT, Claude and AI productivity tools, live.",
        "Showed real-world uses of AI in business, finance and analytics.",
        "Ran practical exercises on bringing AI tools into teaching and administration."
      ]
    },
    "outcome": {
      "points": [
        "30 teachers trained on ethical AI use and data privacy.",
        "Faculty now equipped to bring AI tools into teaching and administration."
      ],
      "next": "<strong>What's next:</strong> Monthly AI sessions to keep the faculty and students up to date with the latest AI developments."
    },
    "tools": [
      "ChatGPT",
      "Claude",
      "AI productivity tools"
    ],
    "related": [
      {
        "label": "Corporate AI Training",
        "href": "/corporate-ai-training"
      },
      {
        "label": "Free AI Audit",
        "href": "/contact"
      }
    ],
    "asideCta": {
      "h": "Planning AI training for your faculty?",
      "p": "Tell us who needs training and what worries them about AI. We'll shape the session around it.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "We needed our faculty to understand AI, not just the hype, but how to use it ethically and keep student data private. Comptech delivered exactly that.",
      "by": "SRCC faculty"
    },
    "more": [
      "lbsim-mba-ai-engineering-training",
      "summit-hotels-ai-training",
      "hl-mando-softtech-on-premise-ai"
    ],
    "finalCta": {
      "h": "Want practical AI training for your institution?",
      "p": "Tell us about your faculty or students and what you want them to learn. We'll plan a hands-on session around it."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "lbsim-mba-ai-engineering-training",
    "client": "LBSIM",
    "category": "AI training",
    "sector": "Management education",
    "location": "Delhi",
    "cardTitle": "50 MBA students built working AI projects",
    "cardStat": "50 students trained",
    "metaTitle": "LBSIM Case Study: Hands-On AI Training for MBA Students",
    "metaDescription": "How Comptech trained 50 LBSIM MBA students on tokens, LLMs, RAG and MCP, with students building working AI projects during the training.",
    "eyebrow": "Management education · Case study",
    "title": "How LBSIM MBA Students Went from AI Theory to Building Working AI Projects",
    "lead": "Comptech trained 50 students at a Delhi management institute on AI engineering fundamentals, and they built working projects during the training.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Lal Bahadur Shastri Institute of Management (LBSIM)"
      },
      {
        "label": "Industry",
        "value": "Higher education (management)"
      },
      {
        "label": "Location",
        "value": "Delhi, India"
      },
      {
        "label": "Services",
        "value": "AI training session"
      },
      {
        "label": "Project dates",
        "value": "June 2025"
      }
    ],
    "services": [
      "AI training session"
    ],
    "results": [
      {
        "value": "50",
        "label": "Students trained on AI engineering fundamentals"
      },
      {
        "value": "4",
        "label": "Core topics: tokens, LLMs, RAG and MCP"
      },
      {
        "value": "[X]",
        "label": "Working AI projects built during the training"
      }
    ],
    "problem": [
      "LBSIM is a well-known management institute in Delhi. It wanted its MBA students to be industry-ready with AI.",
      "That meant practical skills, not theory. Students needed hands-on experience building with modern AI tools."
    ],
    "helped": {
      "intro": [
        "Comptech ran a hands-on training that took students from the basics to working projects."
      ],
      "steps": [
        "Explained the fundamentals: tokens, large language models (LLMs), RAG and MCP.",
        "Had students build working AI projects during the training, including RAG pipelines and MCP integrations.",
        "Showed how AI applies to management work like case analysis, strategy, market research and presentations.",
        "Demonstrated AI tools for future managers and business leaders, including ChatGPT and Claude."
      ]
    },
    "outcome": {
      "points": [
        "50 students trained on AI engineering fundamentals.",
        "Tokens, LLMs, RAG and MCP covered through hands-on learning.",
        "Students built working AI projects during the training."
      ],
      "next": "<strong>What's next:</strong> New AI training session for students covering AI use cases in financial management and predictive analysis."
    },
    "tools": [
      "ChatGPT",
      "Claude",
      "AI productivity and analysis tools"
    ],
    "related": [
      {
        "label": "Corporate AI Training",
        "href": "/corporate-ai-training"
      },
      {
        "label": "Free AI Audit",
        "href": "/contact"
      }
    ],
    "asideCta": {
      "h": "Want students building with AI?",
      "p": "Tell us about your programme and your students' level. We'll plan a hands-on session.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "The students didn't just learn what AI is. They built things with it: RAG pipelines, MCP integrations, real engineering concepts, not just theory.",
      "by": "LBSIM faculty"
    },
    "more": [
      "srcc-faculty-ai-training",
      "hl-mando-softtech-on-premise-ai",
      "summit-hotels-ai-training"
    ],
    "finalCta": {
      "h": "Want your students building with AI?",
      "p": "Tell us about your programme and what you want students to learn. We'll plan a hands-on session around it."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "food-talk-india-seo-ai-sales-agent",
    "client": "Food Talk India",
    "category": "SEO and GEO",
    "sector": "Food media",
    "location": "India",
    "cardTitle": "50% more traffic and 4 new clients in two months",
    "cardStat": "+50% website traffic",
    "metaTitle": "Food Talk India Case Study: SEO, GEO and AI Sales Agent",
    "metaDescription": "How Comptech grew Food Talk India's website traffic 50% with SEO and GEO, and built an AI sales agent that won 4 new clients in two months.",
    "eyebrow": "Food media · Case study",
    "title": "How Food Talk India Grew Traffic 50% and Won 4 New Clients in Two Months",
    "lead": "Comptech built an AI sales agent to find new clients and took over SEO, GEO and website upkeep for the food media brand.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Food Talk India (part of the Anthem group)"
      },
      {
        "label": "Industry",
        "value": "Food media and digital publishing"
      },
      {
        "label": "Location",
        "value": "India"
      },
      {
        "label": "Services",
        "value": "AI sales agent, SEO, GEO, website maintenance, content support"
      },
      {
        "label": "Project dates",
        "value": "June 2026 (AI sales agent); SEO and GEO ongoing"
      }
    ],
    "services": [
      "AI sales agent",
      "SEO",
      "GEO",
      "website maintenance",
      "content support"
    ],
    "results": [
      {
        "value": "+50%",
        "label": "Website traffic"
      },
      {
        "value": "4",
        "label": "New clients in the first 2 months"
      },
      {
        "value": "SEO + GEO",
        "label": "Bringing in consistent inbound inquiries"
      }
    ],
    "problem": [
      "Food Talk India is a popular Indian food media brand, part of the Anthem group. Like Anthem, its team was too busy with delivery to go and find new clients.",
      "The website wasn't optimised for search either. In a crowded food content space, that put its traffic and visibility at risk."
    ],
    "helped": {
      "intro": [
        "Comptech added an AI sales agent for new business and took over the website's search and upkeep."
      ],
      "steps": [
        "Built an AI sales agent to bring in new clients while the team focuses on delivery.",
        "Set an SEO strategy and carried it out to grow organic search traffic.",
        "Added GEO, so the brand shows up in AI search tools as well as Google.",
        "Handle website maintenance, technical support and performance monitoring.",
        "Support content management and publishing."
      ]
    },
    "outcome": {
      "points": [
        "Website traffic up 50%.",
        "4 new clients won in the first 2 months.",
        "Ongoing SEO and GEO bringing in consistent inbound inquiries."
      ],
      "next": "<strong>What's next:</strong> SEO and GEO work continues every month."
    },
    "tools": [
      "WordPress",
      "SEO tools",
      "Analytics platforms",
      "AI sales agent"
    ],
    "related": [
      {
        "label": "GEO (Generative Engine Optimization)",
        "href": "/geo"
      },
      {
        "label": "AI Agent Development",
        "href": "/ai-agent-development-services"
      }
    ],
    "asideCta": {
      "h": "Is your website bringing in clients?",
      "p": "Tell us where your leads come from now. We'll show you what SEO, GEO and an AI agent could add.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "We were in the same boat, too busy delivering to go find new clients. The AI agent brought us 4 new deals in two months, and our website traffic is up 50% thanks to the SEO work.",
      "by": "Food Talk India team"
    },
    "more": [
      "anthem-ai-outreach-and-operations",
      "ashish-lalwani-dubai-real-estate-seo-geo",
      "fabstract-clothing-seo-geo-qc-app"
    ],
    "finalCta": {
      "h": "Want more traffic and more clients?",
      "p": "Find out where your site stands on Google and in AI answers. In a free audit, we'll show you what would bring in more inquiries."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "fabstract-clothing-seo-geo-qc-app",
    "client": "Fabstract Clothing",
    "category": "SEO and GEO",
    "sector": "Fashion",
    "location": "India",
    "cardTitle": "5 qualified leads a week, plus a garment QC app",
    "cardStat": "5 qualified leads a week",
    "metaTitle": "Fabstract Clothing Case Study: SEO, GEO and QC App",
    "metaDescription": "How Comptech helped premium clothing brand Fabstract get 5 qualified leads a week from Google and AI search, and built a custom QC app for garment checks.",
    "eyebrow": "Fashion · Case study",
    "title": "How Fabstract Clothing Gets 5 Qualified Leads a Week from Search and AI",
    "lead": "Comptech improved the premium clothing brand's website, got it ranking on Google and in AI search, and built a custom app for garment quality checks.",
    "snapshot": [
      {
        "label": "Client",
        "value": "Fabstract Clothing Pvt Limited"
      },
      {
        "label": "Industry",
        "value": "Fashion and apparel"
      },
      {
        "label": "Location",
        "value": "India"
      },
      {
        "label": "Services",
        "value": "QC mobile app, SEO and GEO, website management"
      },
      {
        "label": "Project dates",
        "value": "August 2026; SEO and GEO ongoing"
      }
    ],
    "services": [
      "QC mobile app",
      "SEO and GEO",
      "website management"
    ],
    "results": [
      {
        "value": "5",
        "label": "New qualified leads a week"
      },
      {
        "value": "Google + AI",
        "label": "Higher rankings on ChatGPT and Perplexity"
      },
      {
        "value": "QC app",
        "label": "Garment inspection on a custom mobile app"
      }
    ],
    "problem": [
      "Fabstract Clothing is a premium Indian clothing brand. Its digital presence was limited: it wasn't visible online and had no steady way to attract new customers through search or AI tools.",
      "The brand also needed a custom app for garment quality checks, and a partner to keep its e-commerce website running smoothly."
    ],
    "helped": {
      "intro": [
        "Comptech took on the website, search visibility and quality control in one engagement."
      ],
      "steps": [
        "Improved the website's performance and fixed technical issues.",
        "Ran SEO for Google, and GEO for AI search tools like ChatGPT and Perplexity.",
        "Built a custom quality control (QC) mobile app for garment inspection.",
        "Manage the website on an ongoing basis."
      ]
    },
    "outcome": {
      "points": [
        "5 new qualified leads every week.",
        "Higher rankings on AI search engines like ChatGPT and Perplexity.",
        "Stronger digital presence across search and AI platforms.",
        "[CLIENT: a result from the QC app, such as inspection time or defects caught]"
      ],
      "next": "<strong>What's next:</strong> SEO and GEO work continues every month."
    },
    "tools": [
      "E-commerce platform",
      "Custom mobile app",
      "SEO and GEO tools"
    ],
    "related": [
      {
        "label": "GEO (Generative Engine Optimization)",
        "href": "/geo"
      },
      {
        "label": "AI Software Development",
        "href": "/ai-software-development-services"
      }
    ],
    "asideCta": {
      "h": "Is your brand visible in AI search?",
      "p": "Ask ChatGPT for the best brands in your category. If you're missing, let's fix that.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "We had no real digital presence. Comptech built our website and got us ranking on Google and even AI search engines. Now we're getting 5 qualified leads every week without spending on ads.",
      "by": "Fabstract Clothing team"
    },
    "more": [
      "ashish-lalwani-dubai-real-estate-seo-geo",
      "food-talk-india-seo-ai-sales-agent",
      "apollo-interfabs-inventory-portal"
    ],
    "finalCta": {
      "h": "Want your brand recommended by AI search?",
      "p": "Find out where your brand appears on Google and in AI answers. In a free audit, we'll show you what would get you found."
    },
    "lastModified": "2026-12-22"
  },
  {
    "slug": "coreweave-data-centre-ai-alarm-system",
    "client": "CoreWeave",
    "category": "AI agents and automation",
    "sector": "Cloud infrastructure",
    "location": "US",
    "cardTitle": "An AI alarm system that cut response time by 70%",
    "cardStat": "70% faster time-to-action",
    "metaTitle": "CoreWeave Case Study: AI Data Centre Alarm System",
    "metaDescription": "How Comptech trained CoreWeave's teams on AI and built an AI alarm system that cut data centre time-to-action by 70% and has flagged 50+ incidents.",
    "eyebrow": "Cloud infrastructure · Case study",
    "title": "How CoreWeave Cut Data Centre Response Time by 70% with an AI Alarm System",
    "lead": "Comptech trained a global cloud GPU provider's teams to use AI on operations problems and built an AI system that detects and prioritises data centre incidents.",
    "snapshot": [
      {
        "label": "Client",
        "value": "CoreWeave"
      },
      {
        "label": "Industry",
        "value": "Cloud computing and GPU infrastructure"
      },
      {
        "label": "Location",
        "value": "United States"
      },
      {
        "label": "Services",
        "value": "AI consulting, employee training, data centre process automation"
      },
      {
        "label": "Project dates",
        "value": "June 2026 to now (ongoing)"
      }
    ],
    "services": [
      "AI consulting",
      "employee training",
      "data centre process automation"
    ],
    "results": [
      {
        "value": "70%",
        "label": "Faster time-to-action on data centre incidents"
      },
      {
        "value": "50+",
        "label": "Incidents flagged by the AI alarm system so far"
      },
      {
        "value": "Ongoing",
        "label": "Consulting on new automation opportunities"
      }
    ],
    "problem": [
      "CoreWeave is a global cloud GPU infrastructure company. Its data centre teams relied on manual monitoring and slow escalation to detect and respond to incidents.",
      "That meant delayed action and losses that could have been prevented. The company also wanted its teams trained to use AI on internal operational issues."
    ],
    "helped": {
      "intro": [
        "Comptech combined consulting, training and a custom AI system."
      ],
      "steps": [
        "Ran an AI consulting engagement on data centre operations and internal process automation.",
        "Trained employees to use AI tools to work more efficiently and resolve issues.",
        "Built a custom AI alarm system that detects, alerts on and prioritises data centre incidents.",
        "Covered alarm monitoring, incident response and loss prevention in the system's design.",
        "Provide ongoing advice on AI adoption across internal teams."
      ]
    },
    "outcome": {
      "points": [
        "Time-to-action down 70%.",
        "50+ incidents flagged by the AI alarm system, reducing losses and speeding up recovery.",
        "Ongoing consulting continues to uncover new automation opportunities."
      ],
      "next": "<strong>What's next:</strong> Comptech continues to advise CoreWeave's teams on AI adoption."
    },
    "tools": [
      "AI and LLM integration",
      "Custom alerting system",
      "Data centre monitoring tools"
    ],
    "related": [
      {
        "label": "AI Workflow Automation",
        "href": "/ai-workflow-automation"
      },
      {
        "label": "Corporate AI Training",
        "href": "/corporate-ai-training"
      }
    ],
    "asideCta": {
      "h": "Still monitoring incidents by hand?",
      "p": "Tell us how alerts reach your team today. We'll show you where AI could speed it up.",
      "btn": "Discuss a similar project"
    },
    "quote": {
      "text": "Comptech trained our team and built an AI alarm system that catches issues we used to miss. Response time is down 70%, and we've already prevented dozens of incidents from becoming real problems.",
      "by": "CoreWeave team"
    },
    "more": [
      "stark-partners-embedded-ai-team",
      "hl-mando-softtech-on-premise-ai",
      "anthem-ai-outreach-and-operations"
    ],
    "finalCta": {
      "h": "Want faster response to operational incidents?",
      "p": "Tell us how your team spots and escalates problems today. In a free AI audit, we'll show you where AI could act faster."
    },
    "lastModified": "2026-12-22"
  }
];


export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

/** The "More case studies" strip: the three named on the page, in order. */
export function relatedCaseStudies(slug: string): CaseStudy[] {
  const self = getCaseStudy(slug);
  return (self?.more ?? []).map((s) => getCaseStudy(s)).filter((c): c is CaseStudy => Boolean(c));
}
