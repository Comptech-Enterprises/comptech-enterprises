/**
 * Real client case studies, written from the "Comptech: Case study briefs" doc (11 Dec 2026).
 * One entry here becomes a card on /case-studies and a page at /case-studies/<slug>.
 *
 * Only facts from the briefs belong here. The briefs give no results figures, so the
 * `highlights` tiles count what was delivered (websites, tools, modules) and never
 * claim savings, uplift or other outcomes.
 */

export type CaseCategory = "AI & software" | "AI training" | "SEO & GEO";

export interface CaseHighlight {
  /** A whole number counts up on scroll; any other text is shown as is. */
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  /** Client name as shown on cards and pages. */
  client: string;
  /** Filter group on /case-studies. */
  category: CaseCategory;
  /** Short industry label for cards and the badge. */
  sector: string;
  industry: string;
  location: string;
  /** Page H1. */
  title: string;
  /** One or two sentences for cards, the hero and the meta description. */
  excerpt: string;
  services: string[];
  challenge: string;
  built: string[];
  tech: string[];
  highlights: [CaseHighlight, CaseHighlight, CaseHighlight];
  related: { label: string; href: string }[];
  /** Hero visual: the Onward Workspaces dashboard mock, or the generic delivered-items panel. */
  visual: "dashboard" | "panel";
  /** Animated ad-to-CRM diagram, used on the Onward Workspaces page only. */
  leadFlow?: { title: string; sub: string }[];
  lastModified: string;
}

const AGENTS = { label: "AI Agent Development", href: "/ai-agent-development-services" };
const SOFTWARE = { label: "AI Software Development", href: "/ai-software-development-services" };
const AUTOMATION = { label: "AI Workflow Automation", href: "/ai-workflow-automation" };
const TRAINING = { label: "Corporate AI Training", href: "/corporate-ai-training" };
const GEO = { label: "GEO and AI search visibility", href: "/geo" };
const SOCIAL = { label: "Social Media AI Agent", href: "/social-media-ai-agent" };
const PRIVATE_LLM = { label: "Private LLM Deployment", href: "/private-llm-deployment" };

const UPDATED = "2026-12-15";

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "anthem",
    client: "Anthem (Digital Food Talk)",
    category: "AI & software",
    sector: "Event marketing",
    industry: "Event marketing and hospitality",
    location: "India",
    title: "How a Leading Event Marketing Agency Digitized Its Entire Operations with AI",
    excerpt:
      "Three websites, a team of around 30 and scattered spreadsheets became one managed system: a project tracker, WhatsApp reminders, an AI agent and a consolidated software stack.",
    services: [
      "Digital transformation",
      "Website maintenance (3 properties)",
      "AI agents",
      "Google and ChatGPT Ads",
      "Project management",
      "Software subscription audit and consolidation",
      "Team-plan migrations",
      "WhatsApp automation",
    ],
    challenge:
      "Anthem runs three web properties and a team of around 30 people, but was managing projects through scattered Excel sheets, paying for duplicate software subscriptions across employees, and had no AI integration in their workflow.",
    built: [
      "Monthly maintenance covering all three websites (theanthem.in, Food Talk India, Shuchir.com).",
      "An Excel-based project management system hosted on Google Sheets.",
      "An AI agent for internal operations.",
      "Google Ads and ChatGPT Ads management across all properties.",
      "A complete software subscription audit that found overlapping licenses and moved individual accounts into team plans (Canva, ChatGPT, Microsoft 365, Zoom, Fireflies, iStock, Adobe Creative Cloud, D5 Render).",
      "A WhatsApp notification system linked to the project tracker, with auto-reminders and escalation logic.",
      "A 6-month and 2-year AI integration roadmap across all three brands.",
      "An AI training workshop for the Anthem team.",
    ],
    tech: ["Google Sheets", "Google Apps Script", "Green API (WhatsApp)", "Claude", "Google Ads", "ChatGPT Ads", "Zoho Projects"],
    highlights: [
      { value: "3", label: "Websites maintained", detail: "theanthem.in, Food Talk India and Shuchir.com" },
      { value: "8", label: "Subscriptions consolidated", detail: "Individual accounts moved into team plans" },
      { value: "2", label: "Year AI roadmap", detail: "Plus a 6-month plan across all three brands" },
    ],
    related: [AGENTS, AUTOMATION],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "stark-partners",
    client: "Stark Partners",
    category: "AI & software",
    sector: "M&A advisory",
    industry: "M&A advisory and technology consulting",
    location: "Meerbusch, Germany",
    title: "Embedding an AI Engineering Team Inside a German M&A Advisory Firm",
    excerpt:
      "An embedded team of senior and junior AI engineers that handles AI development, IT administration and tool management for a German M&A advisory firm.",
    services: ["Embedded AI engineering team", "AI development", "IT administration"],
    challenge:
      "A German M&A advisory tech firm needed dedicated AI engineering capacity: an embedded team that could handle AI development, IT administration, and tool management on an ongoing basis.",
    built: [
      "An embedded AI engineering team made up of a senior and a junior engineer.",
      "AI development and automation projects.",
      "IT and admin support, including Jira management, Google Workspace admin, and Claude Business account management.",
      "Full IP assignment to the client.",
    ],
    tech: ["Jira", "Google Workspace", "Claude Business"],
    highlights: [
      { value: "2", label: "Engineers embedded", detail: "One senior and one junior" },
      { value: "3", label: "Tools administered", detail: "Jira, Google Workspace and Claude Business" },
      { value: "100%", label: "IP assigned", detail: "All work transfers to the client" },
    ],
    related: [SOFTWARE, AGENTS],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "onward-workspaces",
    client: "Onward Workspaces",
    category: "AI & software",
    sector: "Coworking",
    industry: "Coworking and commercial real estate",
    location: "India",
    title: "Building a Complete MIS Platform for a Coworking Chain, from Lead Capture to Leadership Dashboards",
    excerpt:
      "A complete MIS platform for a coworking chain: operations tracking, leadership dashboards, an AI assistant, and Meta leads flowing straight into Zoho CRM.",
    services: ["Custom MIS app", "CRM integration", "Website development", "Task management app"],
    challenge:
      "A growing coworking chain needed a centralized management information system to track consumption, equipment maintenance, occupancy, and member activity across centres, plus lead capture from Meta ads flowing directly into their CRM.",
    built: [
      "A full MIS app covering consumption logs, equipment maintenance (PPM schedules), occupancy and member tracking, centre report cards, leadership dashboards, and an AI assistant.",
      "A Meta Lead Ads to Google Sheets to Zoho CRM integration, built with Apps Script.",
      "A task management app for internal operations.",
      "A website revival, with hosting moved to DigitalOcean, DNS and SSL configured, and the domain mapped.",
      "Ongoing website maintenance and content management.",
    ],
    tech: ["DigitalOcean", "Zoho CRM", "Google Sheets", "Google Apps Script", "Meta Lead Ads API"],
    highlights: [
      { value: "4", label: "Products delivered", detail: "MIS app, CRM integration, task app and website" },
      { value: "7", label: "MIS modules", detail: "Consumption, maintenance, occupancy, members, report cards, dashboards and an AI assistant" },
      { value: "3", label: "Systems in the lead flow", detail: "Meta Lead Ads, Google Sheets and Zoho CRM" },
    ],
    related: [SOFTWARE, AUTOMATION],
    visual: "dashboard",
    leadFlow: [
      { title: "Meta Lead Ad", sub: "Prospect submits the form" },
      { title: "Google Sheets", sub: "Apps Script catches the row" },
      { title: "Zoho CRM", sub: "Lead lands with the sales team" },
    ],
    lastModified: UPDATED,
  },
  {
    slug: "apollo-interfabs",
    client: "Apollo Interfabs",
    category: "AI & software",
    sector: "Textiles",
    industry: "Textiles and fabric manufacturing",
    location: "India",
    title: "Digitizing Inventory for One of India's Leading Fabric Houses",
    excerpt:
      "A custom web portal that replaced manual tracking of fabric types, colours, patterns, rolls and warehouse locations.",
    services: ["Custom inventory management web portal"],
    challenge:
      "A large-scale cloth and fabric business needed to move from manual inventory tracking to a centralized digital system that could handle the complexity of fabric inventory: multiple fabric types, colors, patterns, roll measurements, and warehouse locations.",
    built: [
      "A full inventory management web portal tailored for the fabric industry.",
      "Digital cataloging of fabric inventory, with search, filter, and tracking.",
      "Role-based access for warehouse staff, sales teams, and management.",
      "Real-time stock visibility across locations.",
    ],
    tech: ["Custom web application"],
    highlights: [
      { value: "1", label: "Central portal", detail: "Replaces manual inventory tracking" },
      { value: "3", label: "Access roles", detail: "Warehouse staff, sales teams and management" },
      { value: "Real-time", label: "Stock visibility", detail: "Across every location" },
    ],
    related: [SOFTWARE, AUTOMATION],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "ashish-lalwani",
    client: "Ashish Lalwani",
    category: "SEO & GEO",
    sector: "Real estate",
    industry: "Real estate",
    location: "Dubai, UAE",
    title: "Building an AI-Powered Digital Presence for a Top Dubai Real Estate Agent",
    excerpt:
      "A portfolio website, SEO and GEO to show up in Google and in AI search, plus an AI system that keeps social media content consistent.",
    services: ["Portfolio website", "SEO", "GEO (Generative Engine Optimization)", "AI-powered social media content system"],
    challenge:
      "A Dubai-based real estate agent needed a professional digital presence that would rank in both traditional search and AI search engines, plus a system to consistently produce high-quality social media content without spending hours on it.",
    built: [
      "A professional portfolio website showcasing listings and the agent profile.",
      "Full SEO optimization for Google and local Dubai real estate searches.",
      "GEO (Generative Engine Optimization) so the agent is visible in AI-powered search tools like ChatGPT, Perplexity, and Google AI Overviews.",
      "An AI-powered social media content generation system for consistent, on-brand posting.",
    ],
    tech: ["Custom website", "SEO and GEO tooling", "AI content automation"],
    highlights: [
      { value: "3", label: "AI search tools targeted", detail: "ChatGPT, Perplexity and Google AI Overviews" },
      { value: "4", label: "Deliverables", detail: "Website, SEO, GEO and an AI content system" },
      { value: "2", label: "Kinds of search covered", detail: "Google local search and AI search engines" },
    ],
    related: [GEO, SOCIAL],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "summit-hotels-resorts",
    client: "Summit Hotels & Resorts",
    category: "AI training",
    sector: "Hospitality",
    industry: "Hospitality",
    location: "India (multi-property hotel chain)",
    title: "AI Training and Sales Automation for a Leading Indian Hotel Chain",
    excerpt:
      "AI training for hotel teams from the front desk to marketing, plus an AI Sales Agent that handles inbound booking enquiries and follow-ups.",
    services: ["AI training program for hotel staff", "AI Sales Agent development"],
    challenge:
      "A multi-property hotel chain needed to upskill its teams on AI tools for day-to-day operations, from front desk to marketing, and also wanted an AI-powered sales agent to handle inbound booking inquiries and follow-ups automatically.",
    built: [
      "A customized AI training program covering tools like ChatGPT, Claude, Canva AI, and automation platforms.",
      "Hands-on workshops tailored to hospitality use cases: guest communication, review responses, marketing content, and operational SOPs.",
      "An AI Sales Agent designed to handle inbound booking inquiries, qualify leads, and automate follow-up sequences.",
    ],
    tech: ["ChatGPT", "Claude", "Canva AI", "Automation platforms", "Custom AI Sales Agent"],
    highlights: [
      { value: "4", label: "Hospitality use cases", detail: "Guest communication, review responses, marketing content and SOPs" },
      { value: "3", label: "AI tools taught", detail: "ChatGPT, Claude and Canva AI" },
      { value: "1", label: "AI Sales Agent", detail: "Handles enquiries, qualification and follow-ups" },
    ],
    related: [TRAINING, AGENTS],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "hl-mando-softtech",
    client: "HL Mando SoftTech",
    category: "AI training",
    sector: "IT services",
    industry: "IT services and software development",
    location: "India",
    title: "AI Upskilling Workshop for a Software Services Company",
    excerpt:
      "A hands-on AI workshop for a software services team, mapped to their own service lines and covering development, testing and client delivery.",
    services: ["AI training workshop"],
    challenge:
      "A software services company wanted to upskill its team on the latest AI tools and workflows to integrate AI into their development and client delivery processes.",
    built: [
      "An AI training workshop covering practical applications of AI in software development, testing, and client delivery.",
      "Hands-on sessions with tools like ChatGPT, Claude, GitHub Copilot, and AI-assisted coding workflows.",
      "Custom use-case mapping for the company's specific service lines.",
    ],
    tech: ["ChatGPT", "Claude", "GitHub Copilot", "AI development tools"],
    highlights: [
      { value: "3", label: "Areas covered", detail: "Development, testing and client delivery" },
      { value: "3", label: "AI tools used", detail: "ChatGPT, Claude and GitHub Copilot" },
      { value: "Custom", label: "Use-case mapping", detail: "Built around their own service lines" },
    ],
    related: [TRAINING],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "srcc",
    client: "Shri Ram College of Commerce",
    category: "AI training",
    sector: "Higher education",
    industry: "Higher education",
    location: "Delhi, India",
    title: "AI Training for Students at One of India's Top Commerce Colleges",
    excerpt:
      "An AI session for commerce students at SRCC, University of Delhi, covering business, finance and analytics.",
    services: ["AI training session"],
    challenge:
      "One of India's most prestigious commerce colleges wanted to introduce its students to practical AI tools and workflows, preparing them for an AI-augmented job market.",
    built: [
      "An AI training session covering real-world applications of AI tools in business, finance, and analytics.",
      "Hands-on demonstrations of ChatGPT, Claude, and AI-powered productivity tools.",
      "Practical exercises tailored to commerce and business students.",
    ],
    tech: ["ChatGPT", "Claude", "AI productivity tools"],
    highlights: [
      { value: "3", label: "Domains covered", detail: "Business, finance and analytics" },
      { value: "2", label: "AI assistants demonstrated", detail: "ChatGPT and Claude" },
      { value: "Hands-on", label: "Format", detail: "Exercises tailored to commerce students" },
    ],
    related: [TRAINING],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "lbsim",
    client: "Lal Bahadur Shastri Institute of Management",
    category: "AI training",
    sector: "Higher education",
    industry: "Higher education (management)",
    location: "Delhi, India",
    title: "AI Training for MBA Students at a Leading Delhi Management Institute",
    excerpt:
      "An AI session for MBA students at LBSIM, covering case analysis, strategy, market research and presentations.",
    services: ["AI training session"],
    challenge:
      "A well-known management institute in Delhi wanted to equip its MBA students with practical AI skills applicable to management, strategy, and business operations.",
    built: [
      "An AI training session tailored to the MBA-level curriculum and management use cases.",
      "Practical workshops on using AI for case analysis, strategy development, market research, and presentations.",
      "Demonstrations of AI tools relevant to future managers and business leaders.",
    ],
    tech: ["ChatGPT", "Claude", "AI productivity and analysis tools"],
    highlights: [
      { value: "4", label: "Workshop themes", detail: "Case analysis, strategy, market research and presentations" },
      { value: "2", label: "AI assistants demonstrated", detail: "ChatGPT and Claude" },
      { value: "MBA", label: "Level", detail: "Tailored to the management curriculum" },
    ],
    related: [TRAINING],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "food-talk-india",
    client: "Food Talk India",
    category: "SEO & GEO",
    sector: "Food media",
    industry: "Food media and digital publishing",
    location: "India",
    title: "SEO and Content Optimization for India's Popular Food Media Platform",
    excerpt:
      "Ongoing maintenance, SEO and content support for a popular Indian food media brand, so it keeps its traffic and search visibility.",
    services: ["SEO", "Content optimization", "Website performance"],
    challenge:
      "A popular Indian food media brand needed SEO optimization, performance improvements, and content optimization support to maintain its traffic and search visibility in a competitive food content space.",
    built: [
      "Ongoing website maintenance and technical support.",
      "SEO strategy and execution to maintain and grow organic search traffic.",
      "Content management and publishing support.",
      "Performance monitoring and optimization.",
    ],
    tech: ["WordPress", "SEO tools", "Analytics platforms"],
    highlights: [
      { value: "4", label: "Ongoing services", detail: "Maintenance, SEO, content and performance monitoring" },
      { value: "WordPress", label: "Platform", detail: "Maintained and optimized by Comptech" },
      { value: "Ongoing", label: "Engagement", detail: "Part of the Anthem / Digital Food Talk group" },
    ],
    related: [GEO],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "fabstract-clothing",
    client: "Fabstract Clothing",
    category: "SEO & GEO",
    sector: "Fashion",
    industry: "Fashion and apparel",
    location: "India",
    title: "Website Management, Quality Control App, and SEO for a Premium Indian Clothing Brand",
    excerpt:
      "Website performance work, a custom garment quality-control app and SEO/GEO for a premium clothing brand.",
    services: ["QC mobile app", "SEO and GEO", "Website management"],
    challenge:
      "A premium clothing brand needed a technology partner to build a custom quality control app for garment inspection, improve its search visibility across both traditional and AI-powered search engines, and keep its e-commerce website running smoothly.",
    built: [
      "Website performance optimization and technical improvements.",
      "A custom QC (Quality Control) mobile app for garment inspection workflows.",
      "SEO and GEO optimization for improved visibility in Google and AI search results.",
    ],
    tech: ["E-commerce platform", "Custom mobile app", "SEO and GEO tooling"],
    highlights: [
      { value: "3", label: "Deliverables", detail: "Website performance, a QC app and SEO/GEO" },
      { value: "1", label: "Mobile QC app", detail: "Built for garment inspection workflows" },
      { value: "2", label: "Kinds of search covered", detail: "Google and AI search results" },
    ],
    related: [GEO, SOFTWARE],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "coreweave",
    client: "CoreWeave",
    category: "AI & software",
    sector: "Cloud computing",
    industry: "Cloud computing and GPU infrastructure",
    location: "United States",
    title: "Building an Internal AI HR Assistant for a Leading Cloud GPU Provider",
    excerpt:
      "AskHR, an AI assistant inside Slack that answers employee questions on policies, benefits, time off and onboarding.",
    services: ["Custom AI HR chatbot (AskHR Slack bot)"],
    challenge:
      "A fast-growing cloud GPU infrastructure company needed an internal AI assistant that employees could query directly in Slack for HR-related questions (policies, benefits, time-off procedures, onboarding info) without waiting for HR to respond manually.",
    built: [
      "The AskHR Slack bot: an AI-powered HR assistant integrated directly into the company's Slack workspace.",
      "Training on internal HR documentation, policies, and benefits information.",
      "A natural language interface, so employees can ask questions conversationally.",
      "Automated responses with source references for transparency.",
    ],
    tech: ["Slack API", "AI and LLM integration", "Internal knowledge base"],
    highlights: [
      { value: "1", label: "Slack-native bot", detail: "Lives where employees already work" },
      { value: "4", label: "HR topics answered", detail: "Policies, benefits, time off and onboarding" },
      { value: "Cited", label: "Answers", detail: "Responses carry source references" },
    ],
    related: [AGENTS, AUTOMATION],
    visual: "panel",
    lastModified: UPDATED,
  },
  {
    slug: "n1care",
    client: "N1Care",
    category: "AI & software",
    sector: "Healthcare",
    industry: "Healthcare and health-tech",
    location: "United States",
    title: "Building a White-Label AI Medical Report Summarizer for an American Healthcare Startup",
    excerpt:
      "A white-label AI module that reads patient reports and writes two summaries: a clinical one for the doctor and a plain-language one for the patient.",
    services: ["White-label AI product development"],
    challenge:
      "An American AI startup building tools for doctors needed a development partner to build a core AI module that could read patient reports and generate two types of summaries, a comprehensive clinical summary for the physician and a simplified plain-language version for the patient, accurately and at scale.",
    built: [
      "An AI-powered patient report analysis block that ingests clinical reports and lab results.",
      "Dual-summary generation: a detailed clinical summary for doctors and a plain-language summary for patients.",
      "White-label delivery, so the module ships under N1Care's own brand.",
    ],
    tech: ["AI and LLM integration", "Medical document parsing", "White-label architecture"],
    highlights: [
      { value: "2", label: "Summaries per report", detail: "Clinical for doctors, plain language for patients" },
      { value: "1", label: "White-label module", detail: "Ships under N1Care's own brand" },
      { value: "US", label: "Market", detail: "Built for an American healthcare startup" },
    ],
    related: [SOFTWARE, PRIVATE_LLM],
    visual: "panel",
    lastModified: UPDATED,
  },
];

export const CASE_CATEGORIES: CaseCategory[] = ["AI & software", "AI training", "SEO & GEO"];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

/** Other case studies for the "More case studies" strip: same category first, then the rest. */
export function relatedCaseStudies(slug: string, count = 3): CaseStudy[] {
  const self = getCaseStudy(slug);
  const others = CASE_STUDIES.filter((c) => c.slug !== slug);
  return [...others.filter((c) => c.category === self?.category), ...others.filter((c) => c.category !== self?.category)].slice(0, count);
}
