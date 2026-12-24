/**
 * Copy for /ai-solutions, from the "Comptech.in AI Solutions Page Content" doc (11 Dec 2026).
 * Section numbers match the doc. Editorial notes in the doc (labels, approval notes) are not here.
 */

export const AI_SOLUTIONS_META = {
  title: "Enterprise AI Solutions & Automation Services",
  description:
    "Build custom AI agents, automate workflows and integrate LLMs with Comptech. Explore private AI deployment, enterprise software and team training.",
  url: "/ai-solutions",
};

/** 1. Hero */
export const AIS_HERO = {
  eyebrow: "AI Engineering for Business Operations",
  h1Lead: "Enterprise AI Solutions and",
  h1Accent: "Automation Services",
  intro:
    "Comptech helps enterprises turn manual processes into connected AI workflows. We develop custom AI agents, integrate large language models (LLMs) with business systems and build AI applications around how your teams work. From document processing and customer support to private AI deployment, we help turn your use case into a working solution.",
  points: ["Custom development", "Existing system integration", "Cloud or private deployment options", "Team enablement"],
  trust: ["30+ years in enterprise IT", "200+ clients", "Solutions built around your workflows", "Implementation and ongoing support"],
};

/** 3. Core services. Each links to its own page (the homepage and footer reuse this list). */
export const AIS_SERVICES = {
  h2: "Our Enterprise AI Solutions",
  intro:
    "Choose a focused implementation or combine several capabilities into one solution. Each service is scoped to your business requirements, existing technology and data access.",
  items: [
    {
      title: "Generative Engine Optimization (GEO)",
      desc: "Get your brand mentioned and cited in ChatGPT, Gemini, Perplexity and Google AI Overviews, alongside your regular SEO.",
      example: "Improve key pages so AI answers can cite them when buyers ask about your category.",
      href: "/geo",
    },
    {
      title: "Custom AI Agent Development",
      desc: "Build task-specific agents that interpret requests, retrieve information and perform approved actions. From lead qualification to service desk support, agents can work with your tools and escalate exceptions to the right person.",
      example: "Qualify inbound leads and create CRM records for sales follow-up.",
      href: "/ai-agent-development-services",
    },
    {
      title: "AI Software Development",
      desc: "Add AI features to existing applications or create new internal tools. We plan how the application interacts with your CRM, ERP, databases and APIs so AI becomes part of the workflow, not another disconnected interface.",
      example: "Reconcile records across systems and draft reports inside your finance tools.",
      href: "/ai-software-development-services",
    },
    {
      title: "Enterprise AI Workflow Automation",
      desc: "Connect the steps that are still being handled through spreadsheets, inboxes and manual handovers. Automate information intake, classification, routing and updates, while keeping approvals in place for sensitive actions.",
      example: "Read invoices and purchase orders, flag mismatches and send them to the right reviewer.",
      href: "/ai-workflow-automation",
    },
    {
      title: "RAG and LLM Development",
      desc: "Make internal information easier to find. Retrieval-augmented generation (RAG) retrieves relevant material from approved sources before generating an answer, helping knowledge assistants reference company documents, policies and product information. We connect GPT, Claude, Gemini or open-source models to the systems you use.",
      example: "Let staff ask questions across company policies, manuals and SOPs.",
      href: "/rag-development-services",
    },
    {
      title: "Private LLM Deployment",
      desc: "Evaluate running AI models in a controlled cloud environment or on your own infrastructure. We help scope model requirements, compute resources, access controls and integration with internal data.",
      example: "Run an internal assistant where sensitive data has to stay on your own infrastructure.",
      href: "/private-llm-deployment",
    },
    {
      title: "Corporate AI Training and Workshops",
      desc: "Hands-on sessions for leadership, business and technical teams, built around the tools you already use. People leave with AI workflows they can apply to their daily work.",
      example: "Run a workshop where each department practises AI on its own routine tasks.",
      href: "/corporate-ai-training",
    },
  ],
};

/** 5. Flagship agent offerings */
export const AIS_AGENTS = {
  h2: "Explore Comptech’s AI Agents",
  intro:
    "If you already know which function needs automation, start by exploring an existing agent offering. We can discuss how its workflows would fit your systems and business rules.",
  items: [
    {
      title: "Sales AI Agent",
      desc: "Engage inbound prospects, collect qualification details and pass relevant information into your CRM. Connect scheduling and follow-up steps to your existing sales process.",
      features: ["Multi-channel lead capture", "Qualification logic", "CRM updates", "Meeting scheduling"],
      cta: { label: "Explore Sales AI Agent", href: "/ai-agents" },
      status: null as string | null,
    },
    {
      title: "Social Media AI Agent",
      desc: "Support content planning, draft posts against brand guidelines and prepare scheduled publishing across selected channels. Your team can review content before publication.",
      features: ["Content calendars", "Brand-aligned drafts", "Publishing workflow", "Engagement monitoring"],
      cta: { label: "Explore Social Media AI Agent", href: "/ai-agents" },
      status: null,
    },
    {
      title: "Meeting AI Agent",
      desc: "Designed to help teams prepare for meetings, record agreed actions and share summaries with their collaboration tools. Ask us about planned capabilities, access and availability.",
      features: [],
      cta: { label: "Enquire About Meeting AI Agent", href: "/contact" },
      status: "In development",
    },
  ],
};

/** 6. Security and infrastructure */
export const AIS_SECURITY = {
  h2: "Deploy AI With the Right Level of Data Control",
  intro:
    "Enterprise AI needs to fit your security requirements as well as your workflow. During discovery, we review where data is stored, who should access it, how it is processed and what your organisation is permitted to send to external providers.",
  deploymentHeading: "Deployment options",
  deploymentIntro:
    "Choose an architecture based on your information sensitivity, budget, workload and operational requirements.",
  models: [
    {
      name: "Managed cloud / API-based AI",
      when: "For use cases where approved external model services are acceptable and fast integration or elastic capacity is valuable. Review provider retention and data-processing terms.",
    },
    {
      name: "Private cloud / dedicated environment",
      when: "For businesses that require isolated workloads, managed access, and more control over networking and infrastructure.",
    },
    {
      name: "On-premises AI",
      when: "For workloads that need models and data processing within the organisation’s infrastructure. Assess hardware, model quality, capacity and operational maintenance.",
    },
  ],
  controlsHeading: "Controls to consider",
  controls:
    "Access permissions, secure connectors, audit logs, sensitive-data handling, model output validation, human approvals and exception handling. The exact controls depend on the deployment design and your security review.",
  note: "Private deployment can reduce reliance on external model APIs, but it requires the right hardware and operations. We compare those requirements with the recurring API, hosting and support costs of cloud-based solutions before choosing an approach.",
  cta: { label: "Discuss Private AI Deployment", href: "/contact" },
};

/** 7. Delivery process */
export const AIS_PROCESS = {
  h2: "How We Design, Build and Implement AI Solutions",
  intro:
    "We break the project into manageable stages, so you know what is being built, how it will be evaluated and what is required to take it live.",
  steps: [
    {
      title: "Discover and scope",
      desc: "Agree the business objective, users, data sources and approval rules. Choose the model, integration and hosting, and define deliverables, budget and acceptance criteria.",
    },
    {
      title: "Prototype and test",
      desc: "Build a limited version with approved sample data. Check accuracy, exception handling and the effort it saves compared with the existing process.",
    },
    {
      title: "Roll out and support",
      desc: "Connect to approved production systems with access controls, run user acceptance checks, then hand over with documentation, training and a support plan.",
    },
  ],
};

/** 8. Business outcomes and evidence */
export const AIS_OUTCOMES = {
  h2: "Measure the Value of Your AI Implementation",
  intro:
    "Automation should deliver a result your team can see, not just a working demo. Before we build, we identify the current baseline and agree how to evaluate the new process. After testing, you can compare the results and decide whether to expand the solution.",
  items: [
    { title: "Operational efficiency", desc: "Time per task, volume handled and the amount of manual work still required." },
    { title: "Quality and reliability", desc: "Field extraction accuracy, grounded answers, exception rates and human review outcomes." },
    {
      title: "Adoption and cost",
      desc: "Usage by the intended team, cost per completed task and monthly operating costs, including model usage and infrastructure.",
    },
  ],
  /** Real AI projects from lib/case-studies.ts. They list what was delivered; no measured results exist yet. */
  caseHeading: "AI projects we have delivered",
  caseSlugs: ["anthem-ai-outreach-and-operations", "onward-workspaces-mis-app", "coreweave-data-centre-ai-alarm-system"],
  caseCta: { label: "View AI Case Studies", href: "/case-studies" },
};

/** 11. FAQs */
export const AIS_FAQS = [
  {
    q: "What are enterprise AI solutions?",
    a: "Enterprise AI solutions are applications and workflows designed to support business operations using artificial intelligence. They can include custom agents, document processing, knowledge assistants, workflow automation and integrations with existing applications. Comptech scopes these solutions around your business objective and approved data sources.",
  },
  {
    q: "What is the difference between an AI agent and workflow automation?",
    a: "Workflow automation connects repeatable steps and business rules. An AI agent can interpret unstructured inputs, choose from permitted tools and handle some variation within a defined task. Many enterprise systems combine both: automation handles predictable steps and AI handles language-based or variable inputs, with human review for exceptions.",
  },
  {
    q: "Can Comptech integrate AI with our existing CRM, ERP or SaaS platform?",
    a: "Yes, subject to the system’s available integration methods and permissions. During discovery we assess APIs, data access, authentication, existing business rules and any legacy system constraints. We then recommend how the AI should read data or perform approved actions.",
  },
  {
    q: "What is RAG, and when does an enterprise need it?",
    a: "Retrieval-augmented generation (RAG) retrieves relevant information from selected sources before an LLM generates an answer. It is useful when teams need answers based on company documents, policies or product information rather than general model knowledge. Retrieval quality, access permissions and source accuracy still need testing.",
  },
  {
    q: "Can we deploy an LLM without sending sensitive information to public AI services?",
    a: "Depending on the requirements, a privately hosted or on-premises model may be appropriate. We assess whether the selected model, retrieval system, connectors and supporting services can operate within the required environment. Data flows and provider terms should be reviewed before production deployment.",
  },
  {
    q: "How much does enterprise AI development cost?",
    a: "The cost depends on the number of workflows, integration complexity, data preparation, model usage and hosting requirements. Private deployments may also need hardware and ongoing maintenance. After an assessment, we can define the scope and the estimated development and operating costs.",
  },
  {
    q: "How long does an AI implementation take?",
    a: "A focused pilot can be scoped separately from a broader rollout. Timing depends on data readiness, integration access, security review and testing. We agree milestones after discovery rather than applying one timeline to every project.",
  },
  {
    q: "How can we control LLM usage and running costs?",
    a: "Model selection, context length, request volume and hosting affect cost. Depending on the project, usage monitoring, token tracking, model routing, caching or request limits can help manage it. We discuss the relevant controls and cost assumptions during technical scoping.",
  },
  {
    q: "Can we outsource AI engineering without an in-house AI team?",
    a: "Yes, a scoped engagement can cover solution design, development and agreed implementation support. Your business and IT stakeholders still need to provide workflow expertise, approve data access and validate the solution. Training and handover requirements can be included in the project scope.",
  },
  {
    q: "Can we begin with a single business process?",
    a: "Yes. A limited first implementation helps test the approach against your existing workflow and agreed metrics. You can use the results to decide whether to expand to other teams, systems or processes.",
  },
];

/** 12. Closing call to action */
export const AIS_CTA = {
  h2: "Start With One AI Opportunity",
  intro:
    "Tell us what your team is trying to improve. Whether you are evaluating a custom AI agent, planning an enterprise workflow integration or considering private LLM deployment, we can help you scope the right first step.",
  primary: { label: "Book a Free AI Audit", href: "/contact" },
  secondary: { label: "Talk to an AI Engineer", href: "/contact" },
  interests: ["AI development", "Workflow automation", "RAG / LLM", "Private AI", "Training", "GEO"],
};
