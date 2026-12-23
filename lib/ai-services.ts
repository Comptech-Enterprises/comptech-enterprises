import type { FAQItem } from "@/lib/faqs";

/**
 * The six AI service pages linked from the homepage services grid
 * ("Comptech.in Homepage Content" doc, section 4). Copy is written from the homepage card text;
 * it makes no price, timeline or client claims beyond what the homepage already says.
 */
export interface AIServicePageData {
  slug: string;
  name: string;
  /** Page H1 is `${h1Lead} ${h1Accent}`. */
  h1Lead: string;
  h1Accent: string;
  metaTitle: string;
  metaDescription: string;
  /** Short answer-first definition under the H1. */
  subtitle: string;
  build: { title: string; desc: string }[];
  fit: string[];
  costFactors: string[];
  faqs: FAQItem[];
  /** Other service pages to cross-link. */
  related: string[];
  lastModified: string;
}

export const AI_SERVICE_PAGES: AIServicePageData[] = [
  {
    slug: "ai-agent-development-services",
    name: "Custom AI Agent Development",
    h1Lead: "Custom AI Agent Development",
    h1Accent: "for Your Business",
    metaTitle: "Custom AI Agent Development Services",
    metaDescription:
      "Comptech builds custom AI agents that qualify leads, answer support tickets, read documents and update your systems, with a human sign-off wherever it matters.",
    subtitle:
      "A custom AI agent is software that does a job for your team: it reads the request, uses your tools and data, and finishes the task. We build agents on your data, connect them to your systems and keep a person in the loop wherever it matters.",
    build: [
      { title: "Lead qualification agents", desc: "Answer enquiries on WhatsApp and your website, score them and pass the good ones to your sales team." },
      { title: "Support ticket agents", desc: "Read incoming tickets, answer the routine ones from your documents and route the rest with context attached." },
      { title: "Document agents", desc: "Read invoices, orders, contracts or forms and enter the data into the system that needs it." },
      { title: "Multi-agent workflows", desc: "Several agents that hand work to each other, with clear rules on what each one may do." },
    ],
    fit: [
      "Your team copies data between tabs or spreadsheets every day.",
      "Enquiries or tickets wait in a queue because nobody can answer them fast enough.",
      "A process follows clear rules most of the time, with a few cases that need a person.",
    ],
    costFactors: [
      "How many systems the agent connects to",
      "The state and structure of your data",
      "How much the agent may do without approval",
      "Where it runs: managed cloud, private cloud or your own servers",
    ],
    faqs: [
      {
        q: "What is a custom AI agent?",
        a: "It is software that completes a task for your team, such as qualifying a lead or answering a ticket, using your tools and data. Unlike a simple chatbot, it can take actions in your systems and hand off to a person when a case needs one.",
      },
      {
        q: "Can the agent update our CRM or helpdesk?",
        a: "Yes, as long as the system lets other software read or write data, usually through an API. We check this during the free AI audit.",
      },
      {
        q: "Will a person still review the agent's work?",
        a: "You decide. We set which actions the agent takes alone and which need a person to approve first, and we can log every action for review.",
      },
    ],
    related: ["ai-workflow-automation", "rag-development-services", "private-llm-deployment"],
    lastModified: "2026-12-09",
  },
  {
    slug: "ai-software-development-services",
    name: "AI Software Development",
    h1Lead: "AI Software Development",
    h1Accent: "Services",
    metaTitle: "AI Software Development Services",
    metaDescription:
      "New AI-powered applications, or AI features added to software you already run. Comptech builds and maintains web, mobile and internal tools with AI built in.",
    subtitle:
      "We build new AI-powered applications, or add AI features to software you already run. Web, mobile and internal tools are built and maintained by the same team, so nothing is lost between design and support.",
    build: [
      { title: "AI features in existing software", desc: "Search, summaries, classification or drafting added to the product your team already uses." },
      { title: "New AI-powered applications", desc: "Web and mobile apps designed around an AI capability from the first screen." },
      { title: "Internal tools", desc: "Dashboards and assistants for your own staff, built around how your teams work." },
      { title: "Integrations and APIs", desc: "Connections to your CRM, ERP, helpdesk and messaging tools." },
    ],
    fit: [
      "You have a product or internal system and want AI inside it.",
      "You need a working first version quickly, to test with real users.",
      "You want one team to build the software and keep it running.",
    ],
    costFactors: [
      "How many screens, roles and integrations the app needs",
      "Whether it is web, mobile or both",
      "How much existing software has to be changed or connected",
      "The support and monitoring you need after launch",
    ],
    faqs: [
      {
        q: "Can you add AI to software we already use?",
        a: "Often yes. We look at how your software exposes data and where an AI feature would save time, then add it without replacing the whole system.",
      },
      {
        q: "Do you build mobile apps as well as web apps?",
        a: "Yes. We build web, mobile and internal tools, and the same team maintains them after launch.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The code, prompts and workflows we build belong to your business.",
      },
    ],
    related: ["ai-agent-development-services", "ai-workflow-automation", "rag-development-services"],
    lastModified: "2026-12-09",
  },
  {
    slug: "ai-workflow-automation",
    name: "Enterprise AI Workflow Automation",
    h1Lead: "Enterprise AI Workflow",
    h1Accent: "Automation",
    metaTitle: "Enterprise AI Workflow Automation",
    metaDescription:
      "Automate the repetitive steps between your apps with AI. You decide what the AI handles alone and what needs a person to approve. Built by Comptech.",
    subtitle:
      "We automate the repetitive steps between your apps, such as moving data, drafting replies, filing documents and sending updates. You decide what the AI handles on its own and what needs a person to approve.",
    build: [
      { title: "Approval-based workflows", desc: "The AI prepares the work and a person approves it, so you keep control of what goes out." },
      { title: "Data movement between apps", desc: "Information entered once and passed to the CRM, ERP, helpdesk or sheet that needs it." },
      { title: "Document and email handling", desc: "Reading, sorting and replying to routine messages and documents." },
      { title: "Alerts and reporting", desc: "Summaries and exceptions sent to Slack, Teams or email." },
    ],
    fit: [
      "A process has many repeated steps and a few decisions.",
      "Different teams use different tools and re-type the same data.",
      "You want to start with one process and prove the saving first.",
    ],
    costFactors: [
      "How many steps and apps the workflow covers",
      "How many exceptions need a person",
      "The condition of the data it reads",
      "Monitoring and support after launch",
    ],
    faqs: [
      {
        q: "Which processes are best to automate first?",
        a: "Pick one that is frequent, follows clear rules and wastes real time. In the free AI audit we look at how your work gets done and find the two or three best candidates.",
      },
      {
        q: "What if the AI makes a mistake?",
        a: "We set approval points where a mistake would cost you, track accuracy after launch and fix what breaks.",
      },
      {
        q: "Does it replace our current software?",
        a: "No. It connects the tools you already have and removes the manual steps between them.",
      },
    ],
    related: ["ai-agent-development-services", "ai-software-development-services", "private-llm-deployment"],
    lastModified: "2026-12-09",
  },
  {
    slug: "rag-development-services",
    name: "RAG and LLM Development",
    h1Lead: "RAG and LLM Development",
    h1Accent: "Services",
    metaTitle: "RAG and LLM Development Services",
    metaDescription:
      "Give your team answers from your own documents, policies and data, with the source shown for every answer. Comptech connects GPT, Claude, Gemini or open-source models.",
    subtitle:
      "Retrieval-augmented generation (RAG) lets an AI answer from your own documents, policies and data instead of guessing. Every answer shows its source, so your team can check it. We connect GPT, Claude, Gemini or open-source models to the systems you use.",
    build: [
      { title: "Enterprise knowledge assistants", desc: "One place where staff ask questions and get answers from policies, manuals and past projects." },
      { title: "RAG pipelines", desc: "Document ingestion, search and retrieval tuned to your content." },
      { title: "LLM integration and orchestration", desc: "The right model for each task, connected to your tools." },
      { title: "Accuracy and cost monitoring", desc: "Checks on answer quality and running costs after launch." },
    ],
    fit: [
      "Answers are spread across documents, drives and inboxes.",
      "Staff spend time searching for policies, specs or past work.",
      "You need answers that can be traced back to a source.",
    ],
    costFactors: [
      "How much content there is and how clean it is",
      "How many systems it must search",
      "Access rules: who may see which documents",
      "Which model you choose and where it runs",
    ],
    faqs: [
      {
        q: "What is RAG?",
        a: "Retrieval-augmented generation finds the relevant parts of your own documents and gives them to the AI, so the answer is based on your content and can link back to it.",
      },
      {
        q: "Does RAG need fine-tuning a model?",
        a: "Usually not. RAG changes what the model reads at answer time, which is faster and easier to keep current than training a model on your data.",
      },
      {
        q: "Can access follow our existing roles?",
        a: "Yes. We design the assistant so people only see the data they are already allowed to see.",
      },
    ],
    related: ["private-llm-deployment", "ai-agent-development-services", "ai-workflow-automation"],
    lastModified: "2026-12-09",
  },
  {
    slug: "private-llm-deployment",
    name: "Private LLM Deployment",
    h1Lead: "Private LLM Deployment",
    h1Accent: "on Your Own Infrastructure",
    metaTitle: "Private LLM Deployment on Your Servers",
    metaDescription:
      "Run AI on your own servers or private cloud when data cannot leave your network. Comptech can also supply and set up the hardware.",
    subtitle:
      "When data cannot leave your network, we run the AI on your own servers or private cloud. We can supply and set up the hardware as well, so one partner covers the software and the servers it runs on.",
    build: [
      { title: "Open-source model deployment", desc: "Models installed and tuned on your own servers or private cloud." },
      { title: "Hardware supply and setup", desc: "Servers and GPUs through our Dell, HP and NVIDIA partnerships." },
      { title: "Network and access design", desc: "Secure access that follows your roles and your security team's rules." },
      { title: "Monitoring and support", desc: "Uptime, accuracy and running-cost checks after go-live." },
    ],
    fit: [
      "Your security team will not allow data to go to an outside AI provider.",
      "You want to control where the model runs and who can reach it.",
      "You would rather have one partner for the AI and the hardware.",
    ],
    costFactors: [
      "The size of the model and the number of users",
      "Whether you already have suitable servers or need new hardware",
      "Integration with your identity and access systems",
      "Support level after launch",
    ],
    faqs: [
      {
        q: "Why run an LLM privately?",
        a: "So prompts and documents stay inside your own network. You choose where it runs: a managed cloud model, your own private cloud, or servers in your own building.",
      },
      {
        q: "Can you supply the hardware too?",
        a: "Yes. Alongside AI development, we design, supply, deploy and maintain servers, storage and networking.",
      },
      {
        q: "Is a private model as good as a cloud model?",
        a: "It depends on the task. We test options on your real data in a pilot, so the choice rests on results rather than assumptions.",
      },
    ],
    related: ["rag-development-services", "ai-agent-development-services", "ai-workflow-automation"],
    lastModified: "2026-12-09",
  },
  {
    slug: "corporate-ai-training",
    name: "Corporate AI Training and Workshops",
    h1Lead: "Corporate AI Training",
    h1Accent: "and Workshops",
    metaTitle: "Corporate AI Training and Workshops",
    metaDescription:
      "Hands-on AI workshops for leadership, business and technical teams, online or on-site. People leave with AI workflows they can use the next morning.",
    subtitle:
      "Hands-on sessions for leadership, business and technical teams, online or on-site, built around the tools you already use. People leave with AI workflows they can use the next morning, not a slide deck.",
    build: [
      { title: "Leadership sessions", desc: "What AI can and cannot do for the business, and where to start." },
      { title: "Business team workshops", desc: "Practical workflows for the tasks each team does every week." },
      { title: "Technical team training", desc: "Building with LLMs, RAG and agents on your own stack." },
      { title: "Adoption support", desc: "Follow-up so the new habits stick after the workshop." },
    ],
    fit: [
      "You bought or built AI tools and adoption is slow.",
      "Teams want to learn on their own tasks, not on generic examples.",
      "You want people trained alongside a rollout.",
    ],
    costFactors: [
      "Number of participants and sessions",
      "Online or on-site delivery",
      "How much is tailored to your tools and tasks",
      "Whether follow-up support is included",
    ],
    faqs: [
      {
        q: "Who are the workshops for?",
        a: "Leadership, business and technical teams. Each session is built for the group's role and the tools they already use.",
      },
      {
        q: "Have you trained corporate teams before?",
        a: "Yes. Teams at SRCC, HL Mando and Anthem have taken part in our workshops.",
      },
      {
        q: "Can the training be on-site?",
        a: "Yes. We run sessions online or on-site.",
      },
    ],
    related: ["ai-agent-development-services", "rag-development-services", "ai-workflow-automation"],
    lastModified: "2026-12-09",
  },
];

export function getAIServicePage(slug: string): AIServicePageData {
  const page = AI_SERVICE_PAGES.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown AI service page: ${slug}`);
  return page;
}
