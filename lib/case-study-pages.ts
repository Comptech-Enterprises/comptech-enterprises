/**
 * Detail pages for individual case studies (/case-studies/<slug>).
 *
 * Fields marked `sample: true` are illustrative placeholders. Replace them with
 * figures confirmed by the client before this page goes to `main`.
 */

export interface CaseStudyStat {
  /** Number to count up to, as a string ("12", "2.5"). */
  value: string;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  /** True while the figure is an invented placeholder awaiting client confirmation. */
  sample?: boolean;
}

import type { CaseStudyPage } from "@/lib/case-studies";

export interface CaseStudyStory {
  slug: string;
  client: string;
  industry: string;
  badge: string;
  title: string;
  summary: string;
  metaDescription: string;
  snapshot: { label: string; value: string; sample?: boolean }[];
  stats: CaseStudyStat[];
  problem: { body: string; costNote: string };
  solution: { intro: string; points: string[] };
  /** The three beats shown in the animated "lead flow" diagram. */
  leadFlow: { title: string; sub: string }[];
  outcome: { points: string[]; next: string };
  tools: string[];
  related: { label: string; href: string }[];
  quote: { text: string; name: string; role: string; sample?: boolean };
  lastModified: string;
}

export const CASE_STUDY_STORIES: CaseStudyStory[] = [
  {
    slug: "onward-workspaces",
    client: "Onward Workspaces",
    industry: "Coworking and commercial real estate",
    badge: "Coworking · Case study",
    title: "How Onward Workspaces runs its coworking centres from one MIS dashboard",
    summary:
      "Comptech built a custom MIS app for a growing coworking chain and connected its Meta ads straight into Zoho CRM.",
    metaDescription:
      "How Comptech built a custom MIS app for Onward Workspaces and wired Meta lead ads into Zoho CRM, so a growing coworking chain runs every centre from one dashboard.",
    snapshot: [
      { label: "Client", value: "Onward Workspaces" },
      { label: "Industry", value: "Coworking and commercial real estate" },
      { label: "Location", value: "India" },
      { label: "Services", value: "Custom MIS app, CRM integration, website, task app" },
      { label: "Project length", value: "About 4 months", sample: true },
    ],
    stats: [
      { value: "12", suffix: "+", label: "Centres", detail: "Managed from one MIS dashboard", sample: true },
      { value: "2", suffix: " min", label: "Lead to CRM", detail: "From Meta lead form to Zoho CRM, down from a day", sample: true },
      { value: "40", suffix: " hrs", label: "Saved each month", detail: "On centre reports", sample: true },
    ],
    problem: {
      body:
        "Onward Workspaces is a growing coworking chain. It had no central system to track what was happening across its centres: consumption, equipment maintenance, occupancy and member activity were all recorded separately. Leads from its Meta ads also weren't flowing straight into the sales team's CRM.",
      costNote:
        "Every centre report was assembled by hand, and new leads sat in a sheet until someone copied them across.",
    },
    solution: {
      intro: "Comptech built a custom MIS app and connected the chain's lead flow from ad to CRM.",
      points: [
        "Built an MIS app covering consumption logs, equipment maintenance (PPM schedules), occupancy and member tracking, centre report cards, leadership dashboards and an AI assistant.",
        "Connected Meta Lead Ads to Google Sheets and on to Zoho CRM through Apps Script, so new leads reach the sales team automatically.",
        "Built a task management app for internal operations.",
        "Revived the website: moved hosting to DigitalOcean, set up DNS and SSL, mapped the domain, and now handle ongoing maintenance and content.",
      ],
    },
    leadFlow: [
      { title: "Meta Lead Ad", sub: "Prospect submits the form" },
      { title: "Google Sheets", sub: "Apps Script catches the row" },
      { title: "Zoho CRM", sub: "Lead lands with the sales team" },
    ],
    outcome: {
      points: [
        "Every centre now reports through the same MIS, so leadership sees one set of numbers.",
        "New Meta leads reach the CRM in minutes, with no copy and paste.",
        "Monthly centre report cards are generated instead of assembled by hand.",
      ],
      next: "New centres are being added to the MIS as the chain grows.",
    },
    tools: ["DigitalOcean", "Zoho CRM", "Google Sheets", "Google Apps Script", "Meta Lead Ads API"],
    related: [
      { label: "AI Software Development", href: "/ai-software-development-services" },
      { label: "Enterprise AI Workflow Automation", href: "/ai-workflow-automation" },
    ],
    quote: {
      text: "One dashboard replaced a pile of spreadsheets, and our sales team now sees every lead the minute it comes in.",
      name: "Client name to be confirmed",
      role: "Role to be confirmed",
      sample: true,
    },
    lastModified: "2026-12-15",
  },
];

/** The story as a /case-studies grid card, so every case study is listed in one place. */
export function storyToCard(s: CaseStudyStory): CaseStudyPage {
  return {
    slug: s.slug,
    tag: s.badge.split(" · ")[0],
    title: `${s.client}: one MIS dashboard for every centre`,
    client: s.client,
    excerpt: s.summary,
    summary: s.summary,
    metrics: s.stats.map((x) => ({ value: `${x.value}${x.suffix ?? ""}`, label: x.label })),
    tags: s.tools.slice(0, 3),
    service: s.related[0],
    sample: s.stats.some((x) => x.sample),
  };
}

export function getCaseStudyStory(slug: string): CaseStudyStory | undefined {
  return CASE_STUDY_STORIES.find((c) => c.slug === slug);
}
