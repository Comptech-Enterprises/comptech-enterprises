import type { FAQItem } from "@/lib/faqs";

/** Homepage copy from the "Comptech.in Homepage Content" doc (Dec 2026). Items marked [CLIENT] in the doc are left out. */

export const HOME_HERO = {
  eyebrow: "Enterprise AI and IT, under one roof since 1996",
  h1Lead: "AI Development Company for",
  h1Accent: "Modern Enterprises",
  intro:
    "Comptech Enterprises is an AI development company that builds custom AI agents, AI software and automated workflows for mid-size and large businesses. We connect them to the systems you already use, run them in the cloud or on your own servers, and train your people to work with them.",
  trust: ["200+ clients", "30+ years in enterprise IT", "100+ live AI deployments", "ISO 9001:2015 certified"],
};

export const HOME_POSITIONING = {
  h2: "Your AI Engineering and Development Partner",
  paragraphs: [
    "Most AI projects don't fail because the model is weak. They stall because the workflow behind them is messy, the data sits in five different places, or nobody on the team knows how to use what was built.",
    "So that's where we start. We look at how the work actually gets done and find the step where AI will save the most time. Then we build for that step, connect it to your CRM, ERP or helpdesk, and test it on your real data.",
    "When it goes live, your team gets trained on it too. That's how a pilot turns into something people use every day.",
  ],
};

export const HOME_SERVICES = {
  h2: "Our AI Development Services and Solutions",
  intro: "Seven services, one team. Each card links to its own page with scope, examples and what affects the cost.",
  items: [
    {
      icon: "bot",
      title: "Custom AI Agent Development",
      desc: "Agents that qualify leads, answer support tickets, read documents and update your systems, so nobody has to copy data between tabs. Built on your data, with a human sign-off wherever it matters.",
      href: "/ai-agent-development-services",
    },
    {
      icon: "code",
      title: "AI Software Development",
      desc: "New AI-powered applications, or AI features added to software you already run. Web, mobile and internal tools, built and maintained by the same team.",
      href: "/ai-software-development-services",
    },
    {
      icon: "workflow",
      title: "Enterprise AI Workflow Automation",
      desc: "Automate the repetitive steps between your apps. You decide what the AI handles alone and what needs a person to approve.",
      href: "/ai-workflow-automation",
    },
    {
      icon: "database",
      title: "RAG and LLM Development",
      desc: "Give your team answers from your own documents, policies and data, with the source shown for every answer. We connect GPT, Claude, Gemini or open-source models to the systems you use.",
      href: "/rag-development-services",
    },
    {
      icon: "lock",
      title: "Private LLM Deployment",
      desc: "Run AI on your own servers or private cloud when the data can't leave your network. We can supply and set up the hardware as well, through our Dell, HP and NVIDIA partnerships.",
      href: "/private-llm-deployment",
    },
    {
      icon: "graduation",
      title: "Corporate AI Training and Workshops",
      desc: "Hands-on sessions for leadership, business and technical teams. People leave with AI workflows they can use the next morning, not a slide deck.",
      href: "/corporate-ai-training",
    },
    {
      icon: "globe",
      title: "Generative Engine Optimization (GEO)",
      desc: "Get your brand mentioned and cited in ChatGPT, Gemini, Perplexity and Google AI Overviews, alongside your regular SEO.",
      href: "/geo",
    },
  ],
};

export const HOME_AGENTS = {
  label: "AI Agents",
  h2Lead: "AI Agents",
  h2Accent: "Built for Real Business Workflows",
  intro:
    "Not every business needs something built from scratch. Our AI agents come ready to work, and we set them up around your tools and process in about 2 weeks.",
  descriptions: {
    "sales-agent":
      "Qualifies leads on WhatsApp and your website, updates HubSpot or Zoho, and books demos straight into your sales team's calendars.",
    "social-media-agent":
      "Plans a monthly content calendar, writes posts in your brand voice and publishes them to LinkedIn, X and Instagram.",
    "meeting-agent":
      "Joins Zoom, Google Meet and Microsoft Teams calls, answers questions live, then sends notes and action items to Slack, Jira or your CRM.",
  } as Record<string, string>,
};

export const HOME_RESULTS = {
  label: "Proven Enterprise Results",
  h2: "Real Business Results from AI Implementation",
  stats: [
    { value: "30", suffix: " days", label: "Average time to a live AI system" },
    { value: "100", suffix: "+", label: "Live deployments" },
    { value: "50", suffix: "+", label: "AI agents deployed" },
    { value: "250", suffix: " hours", label: "Of work saved per client, each month" },
  ],
};

export const HOME_SECURITY = {
  h2: "Your Data Stays Under Your Control",
  intro: "AI only helps if your security team signs off on it. We design every system with that review in mind.",
  items: [
    { title: "You choose where it runs", desc: "A managed cloud model, your own private cloud, or servers in your own building.", icon: "cloud" },
    { title: "Access follows your roles", desc: "People only see the data they're already allowed to see.", icon: "key" },
    { title: "Answers show their source", desc: "Anything drawn from your documents links back to where it came from, so it can be checked.", icon: "search" },
    { title: "You own what we build", desc: "The code, prompts and workflows belong to you.", icon: "badge" },
  ],
};

export const HOME_PROCESS = {
  h2: "How We Build and Deploy AI Solutions",
  steps: [
    { title: "Free AI audit", desc: "We spend 45 minutes with your team, look at how the work gets done and find the two or three tasks where AI would save the most time." },
    { title: "Plan and quote", desc: "You get a written plan covering what we'll build first, which systems it connects to, the timeline and the cost." },
    { title: "Pilot on real data", desc: "We build the first version for one process and measure it against how that process runs today." },
    { title: "Roll out and train", desc: "Once the pilot proves itself, we connect it to your wider systems and train the people who'll use it." },
    { title: "Support and improve", desc: "We track accuracy and usage, fix what breaks and add new tasks when you're ready." },
  ],
  footnote: "Most first systems go live in about 30 days.",
};

export const HOME_CAPABILITIES = {
  h2: "Our AI Engineering Capabilities",
  build:
    "Single and multi-agent systems, LLM integration and orchestration, RAG pipelines, enterprise knowledge assistants, document processing, API integrations, private deployments, and monitoring for accuracy and running costs.",
  platforms: [
    { name: "OpenAI", logo: "/logos/openai.svg" },
    { name: "Anthropic Claude", logo: "/logos/claude.svg" },
    { name: "Google Gemini", logo: "/logos/gemini.svg" },
    { name: "AWS", logo: "/logos/aws.svg" },
    { name: "Microsoft Azure", logo: "/logos/azure.svg" },
    { name: "NVIDIA", logo: "/logos/nvidia.svg" },
    { name: "Open-source models", logo: null as string | null },
  ],
  systems: ["HubSpot", "Zoho", "Slack", "Jira", "WhatsApp", "Microsoft Teams", "Google Workspace", "Your ERP"],
};

export const HOME_INDUSTRIES = {
  h2: "AI Solutions for Your Industry",
  items: [
    { icon: "hotel", name: "Hospitality", desc: "Guest enquiry and booking assistants, review replies, and AI training for hotel teams." },
    { icon: "education", name: "Education", desc: "AI workshops for faculty and students, and assistants that answer admission and course questions." },
    { icon: "factory", name: "Manufacturing", desc: "Order and invoice processing, and knowledge assistants built on maintenance manuals." },
    { icon: "retail", name: "Retail and e-commerce", desc: "Product descriptions at scale, customer support agents and sales reports on demand." },
    { icon: "car", name: "Automotive", desc: "Lead qualification and service booking for dealerships." },
    { icon: "briefcase", name: "Professional services", desc: "Proposal drafting and search across past projects and documents." },
  ],
};

export const HOME_WHY = {
  h2: "Why Businesses Choose Comptech",
  items: [
    { title: "One partner, software to servers", desc: "We build the AI, supply the hardware it runs on and support both. You don't have to manage three vendors." },
    { title: "30 years in enterprise IT", desc: "We've kept business systems running for 200+ organisations since 1996, long before AI arrived." },
    { title: "Your people get trained", desc: "Our workshops have run for teams at SRCC, HL Mando and Anthem, so adoption doesn't stall after launch." },
    { title: "Proof before scale", desc: "Every project starts with a pilot on one process and a number to beat." },
  ],
};

export const HOME_IT = {
  h2: "Enterprise IT Infrastructure Solutions",
  body:
    "AI is only as reliable as the systems underneath it. Alongside AI development, we design, supply, deploy and maintain servers and storage, desktops and workstations, networking, CCTV, cloud and annual maintenance (AMC).",
  partnersLabel: "Authorised partner",
  partners: [
    { name: "Dell", logo: "/logo's/dell.webp" },
    { name: "HP", logo: "/logo's/hp.webp" },
    { name: "Lenovo", logo: "/logo's/lenvo.webp" },
    { name: "NVIDIA", logo: "/logo's/nvida.webp" },
    { name: "Cisco", logo: null as string | null },
  ],
  caseLabel: "Infrastructure case",
  caseStats: [
    { value: "47 → 6", label: "servers" },
    { value: "60%", label: "lower costs" },
    { value: "99.98%", label: "uptime" },
  ],
  caseText:
    "For one three-hospital group, we consolidated 47 physical servers into 6 Dell PowerEdge nodes. Costs fell by 60%, with 99.98% uptime.",
};

export const HOME_FAQ_INTRO =
  "The questions buyers ask before booking a call, including cost, data and ownership.";

export const HOME_PAGE_FAQS: FAQItem[] = [
  {
    q: "What AI development services does Comptech provide?",
    a: "We build custom AI agents, AI software, automated workflows, and RAG and LLM solutions. We also deploy private LLMs on your own infrastructure, run corporate AI training and offer Generative Engine Optimization. Alongside AI, we supply and maintain enterprise IT, from servers to networking.",
  },
  {
    q: "How much does custom AI development cost?",
    a: "It depends on how many systems the AI connects to, the state of your data, where it runs and whether new hardware is needed. After the free AI audit, you get a written quote before any work begins.",
  },
  {
    q: "How long does it take to build and launch an AI solution?",
    a: "Most first systems go live in about 30 days. Larger projects that connect several systems take 2 to 4 months. The biggest factors are how ready your data is and how quickly integrations and approvals move.",
  },
  {
    q: "Is our data safe? Do you send it to OpenAI or other providers?",
    a: "You decide. We can use cloud models from providers such as OpenAI, Anthropic or Google, or run open-source models on your own servers so the data never leaves your network. Before anything is built, we tell you which provider handles the data and on what terms.",
  },
  {
    q: "Can AI solutions work with our existing software?",
    a: "Yes, as long as the software lets other systems read or write data, usually through an API. We regularly connect to HubSpot, Zoho, ERPs, Slack, Microsoft Teams and WhatsApp. We check your systems during the audit, so there are no surprises later.",
  },
  {
    q: "Who owns the AI system you build?",
    a: "You do. The code, prompts, workflows and your data belong to your business.",
  },
  {
    q: "Do we need a technical team to adopt AI?",
    a: "No. We handle the design, build and support. We also train the people who'll use the system day to day, so your business teams can run it without needing developers in-house.",
  },
  {
    q: "Do you provide AI training for corporate teams?",
    a: "Yes. We run hands-on workshops for leadership, business and technical teams, online or on-site, built around the tools you already use. Teams at SRCC, HL Mando and Anthem have taken part.",
  },
  {
    q: "What is Generative Engine Optimization (GEO), and how is it different from SEO?",
    a: "SEO helps your pages rank in search results. GEO helps your brand get mentioned and cited in AI answers from ChatGPT, Gemini, Perplexity and Google AI Overviews. The two work best together, because AI tools often draw on pages that already rank well.",
  },
  {
    q: "Do you work with businesses outside India?",
    a: "Yes. We work with clients in India, the UAE, the UK, Canada, Australia, Germany and across Europe. Most projects run remotely, with on-site visits when a project needs them.",
  },
  {
    q: "What happens in the free AI audit?",
    a: "It's a 45-minute call with someone who builds AI systems, not a salesperson. We look at how your team works, find two or three tasks AI could take over, and give you a rough idea of time saved and cost. There's no obligation to go further.",
  },
];

/**
 * PLACEHOLDER CONTENT. The doc asks for three AI case study cards but supplies only [CLIENT] blanks.
 * These are anonymous sample cards so the layout can be reviewed. Every name, problem and number below is
 * invented: replace each card with a real, client-approved AI case study (and point `href` at its
 * /case-studies/[slug] page) before this goes live. Cards show a visible "Sample" badge until then.
 */
export const HOME_CASES = {
  label: "AI case studies",
  isPlaceholder: true,
  cards: [
    {
      tag: "Retail",
      client: "Mid-size retail group",
      problem: "Support enquiries piled up across WhatsApp and email.",
      built: "a support AI agent connected to the helpdesk and product catalogue.",
      result: "62% of enquiries answered without a person, in the first 60 days",
    },
    {
      tag: "Manufacturing",
      client: "Industrial components maker",
      problem: "Staff re-typed purchase orders and invoices into the ERP by hand.",
      built: "a document-processing workflow with a person approving exceptions.",
      result: "70% less manual entry time, in the first 45 days",
    },
    {
      tag: "Education",
      client: "Business school",
      problem: "Faculty and students were unsure how to use AI in daily work.",
      built: "a hands-on AI training programme plus a course-questions assistant.",
      result: "300+ people trained in the first term",
    },
  ],
  href: "/case-studies",
};
