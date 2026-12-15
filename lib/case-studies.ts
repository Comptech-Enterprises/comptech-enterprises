/** Case studies shown on /case-studies and on their own /case-studies/[slug] pages. */
export interface CaseStudyPage {
  slug: string;
  tag: string;
  title: string;
  client: string;
  /** One or two sentences, used on cards and as the meta description. */
  excerpt: string;
  /** Longer overview shown on the detail page. */
  summary: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  /** The related service section on /services. */
  service: { label: string; href: string };
  /** True while the card's figures are placeholders awaiting client confirmation. */
  sample?: boolean;
}

export const CASE_STUDY_PAGES: CaseStudyPage[] = [
  {
    slug: "multi-hospital-server-consolidation",
    tag: "Healthcare",
    title: "Multi-hospital Server Consolidation",
    client: "3-hospital Group",
    excerpt:
      "Consolidated 47 physical servers into 6 Dell PowerEdge nodes with VMware virtualization, eliminating hardware sprawl and cutting capex by 60%.",
    summary:
      "Comptech consolidated 47 physical servers into 6 Dell PowerEdge nodes with VMware virtualization for a 3-hospital group — eliminating hardware sprawl, cutting costs by 60%, and achieving 99.98% uptime with zero-downtime migration in 3 weeks.",
    metrics: [
      { value: "60%", label: "Cost reduction" },
      { value: "99.98%", label: "Uptime" },
      { value: "3 wks", label: "Migration" },
    ],
    tags: ["Dell PowerEdge", "VMware vSphere", "Infrastructure"],
    service: { label: "Data centre and server solutions", href: "/services#datacenter" },
  },
  {
    slug: "university-wifi-6e-rollout",
    tag: "Education",
    title: "University Wi-Fi 6E Rollout",
    client: "Mumbai University",
    excerpt:
      "Deployed campus-wide Wi-Fi 6E across 8 buildings supporting 5,000+ concurrent users with centralized Aruba management.",
    summary:
      "Deployed campus-wide Wi-Fi 6E across 8 buildings supporting 5,000+ concurrent users with centralized Aruba management, in 4 weeks.",
    metrics: [
      { value: "5,000+", label: "Concurrent users" },
      { value: "8 bldgs", label: "Coverage" },
      { value: "4 wks", label: "Deployment" },
    ],
    tags: ["Wi-Fi 6E", "Aruba", "Networking"],
    service: { label: "Enterprise networking", href: "/services#networking" },
  },
  {
    slug: "municipal-cctv-surveillance",
    tag: "Government",
    title: "Municipal CCTV Surveillance",
    client: "Municipal Corporation",
    excerpt:
      "500+ IP cameras with AI video analytics and a central command centre for 24/7 smart city surveillance operations.",
    summary:
      "Delivered 500+ IP cameras with AI video analytics and a central command centre for 24/7 smart city surveillance operations, with 99.5% uptime.",
    metrics: [
      { value: "500+", label: "IP cameras" },
      { value: "24/7", label: "AI monitoring" },
      { value: "99.5%", label: "Uptime" },
    ],
    tags: ["IP CCTV", "AI Analytics", "Security"],
    service: { label: "Security and surveillance", href: "/services#security" },
  },
  {
    slug: "factory-cloud-migration",
    tag: "Manufacturing",
    title: "Factory Cloud Migration",
    client: "Auto Parts Manufacturer",
    excerpt:
      "Lifted and shifted ERP and manufacturing workloads to Azure, cutting infrastructure costs by 40% and tripling performance.",
    summary:
      "Lifted and shifted ERP and manufacturing workloads to Azure in 6 weeks, cutting infrastructure costs by 40% and tripling performance.",
    metrics: [
      { value: "40%", label: "Cost reduction" },
      { value: "3×", label: "Performance gain" },
      { value: "6 wks", label: "Migration" },
    ],
    tags: ["Azure", "Cloud Migration", "ERP"],
    service: { label: "Cloud solutions", href: "/services#cloud" },
  },
  {
    slug: "nbfc-core-banking-infrastructure",
    tag: "Finance",
    title: "NBFC Core Banking Infrastructure",
    client: "Mid-size NBFC",
    excerpt:
      "High-availability server cluster across 2 sites with 99.99% uptime SLA for core banking operations, saving ₹2Cr in legacy costs.",
    summary:
      "Built a high-availability server cluster across 2 sites with a 99.99% uptime SLA for core banking operations, saving ₹2Cr in legacy costs.",
    metrics: [
      { value: "99.99%", label: "Uptime" },
      { value: "₹2Cr", label: "Cost saved" },
      { value: "2 sites", label: "Coverage" },
    ],
    tags: ["HPE ProLiant", "HA Cluster", "Finance"],
    service: { label: "Data centre and server solutions", href: "/services#datacenter" },
  },
  {
    slug: "school-device-rollout",
    tag: "Education",
    title: "School Device Rollout",
    client: "12-school Network",
    excerpt:
      "Deployed 3,000 Lenovo ThinkPads and HP EliteDesks across 12 schools in 2 months with zero downtime during term.",
    summary:
      "Deployed 3,000 Lenovo ThinkPads and HP EliteDesks across 12 schools in 2 months, with zero downtime during term.",
    metrics: [
      { value: "3,000", label: "Devices" },
      { value: "2 months", label: "Timeline" },
      { value: "0", label: "Downtime" },
    ],
    tags: ["EUC", "Lenovo", "HP"],
    service: { label: "End-user computing", href: "/services#euc" },
  },
];

/** The study shown as the large featured block on /case-studies. */
export const FEATURED_CASE_STUDY = CASE_STUDY_PAGES[0];

export function getCaseStudy(slug: string): CaseStudyPage | undefined {
  return CASE_STUDY_PAGES.find((c) => c.slug === slug);
}
