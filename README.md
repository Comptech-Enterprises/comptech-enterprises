# Comptech Enterprises — Corporate Website

Marketing site for Comptech Enterprises (comptech.in): custom AI agents, AI software, GEO, AI training and enterprise IT infrastructure. Built with Next.js 15, TypeScript, Tailwind CSS and Framer Motion.

## Tech stack

- **Framework:** Next.js 15 (App Router, `output: "standalone"`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Backend bits:** Google Sheets (contact and careers forms), SMTP (notification email), AWS S3 (résumé uploads)

## Getting started

```bash
npm install
cp .env.example .env     # fill in the values you need
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is busy, Next.js picks the next free one.

### Environment variables

See `.env.example`. The contact form needs `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `GOOGLE_PRIVATE_KEY`. Notification email needs the `SMTP_*` values, and the careers form needs the `AWS_*` values. In development, the contact form returns success without Google credentials.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run indexnow` | Ping IndexNow with the sitemap URLs |

## Branches and deployment

- `main` is production. A push to `main` runs `.github/workflows/deploy.yml`, which builds and deploys to the EC2 server.
- Other branches are not deployed to production. Vercel builds a **preview** for each branch and pull request. Use the full branch name, for example `feat/homepage-content-update`.
- `development` carries unreleased work. Do not merge it into `main` as a whole.
- Work on a change in its own branch made from `main`, and check it locally before pushing.

### Checking a Vercel preview

- Vercel is **not** used for production. `comptech.in` is served from EC2, so a Vercel result never changes the live site.
- Each push shows a **Vercel** status on the commit or pull request in GitHub. Open the project's **Deployments** list in the Vercel dashboard (team `comptech1`) and find the deployment for your branch.
- Preview links are protected by Vercel login, so the person opening one must be a member of the Vercel team.
- If a Vercel build fails, open its build log. The same code should also pass `npm run build` locally.

## Where the content lives

Most copy is data, not markup. Edit these files rather than the components:

| File | Content |
|---|---|
| `lib/homepage.ts` | Homepage copy from the "Comptech.in Homepage Content" doc: hero, positioning, services, AI agents, results, security, process, capabilities, industries, why Comptech, IT infrastructure, FAQs, case study picks |
| `lib/constants.ts` | Company details (phone, address, hours, WhatsApp), nav links, shared lists |
| `lib/faqs.ts` | FAQ sets for the other pages, plus the FAQPage JSON-LD builder |
| `lib/blog-data.ts` | Blog posts (HTML content, covers, FAQs, dates) |
| `lib/ai-services.ts` | The six AI service pages linked from the homepage services grid (`/ai-agent-development-services`, `/ai-software-development-services`, `/ai-workflow-automation`, `/rag-development-services`, `/private-llm-deployment`, `/corporate-ai-training`) |
| `lib/case-studies.ts` | The 13 real case studies from the "Case study briefs" doc. Each entry becomes a card on `/case-studies` and a page at `/case-studies/[slug]`; the homepage cards (`HOME_CASES`) pick three slugs from it |
| `lib/breadcrumbs.ts` | Breadcrumb trail per route |
| `lib/seo.ts` | Site URL, canonical and hreflang helpers, service schema |

Items marked `[CLIENT]` in the content doc are left out of the site until Comptech confirms them, with these exceptions.

**Placeholders to replace before this reaches `main`:**

- Case studies are real, but the briefs give no results figures, so the stat tiles only count what was delivered. Add measured results (time saved, cost cut) to `lib/case-studies.ts` once the clients approve them. Check with Comptech that each client is happy to be named, including N1Care.
- The audit length (45 minutes), AI agent setup time (about 2 weeks), larger-project timeline (2 to 4 months) and the "250 hours saved per client, each month" stat use the doc's example values. Confirm them with Comptech.

Still not on the site because they need real input: an AI client testimonial, security standards, pilot pricing, partner tiers and the contact hours.

## Homepage structure

`app/page.tsx` renders the sections in doc order:

1. `Hero` (static: all text visible on first paint, no video)
2. `ClientLogos`
3. `PositioningSection`
4. `AISection` (seven services in a `CardCarousel`)
5. `HomeAIAgentsSection`
6. `WhatWeDelivered` (stats), `CaseStudyCardsSection`, `Testimonials`
7. `DataSecuritySection`
8. `ProcessSection`
9. `CapabilitiesSection`
10. `IndustriesSection`
11. `WhyComptechSection`
12. `ITInfraSection`
13. `FAQSection`, then `ContactSection` (closing call to action)

The new sections are in `components/home/HomeSections.tsx`.

## Project structure

```
app/
├── page.tsx                      # Home
├── layout.tsx                    # Root layout, site-wide JSON-LD, analytics
├── not-found.tsx                 # Custom 404 (menu and key links)
├── sitemap.ts, robots.ts         # Sitemap with real lastmod dates, robots rules
├── ai-solutions/, ai-agents/, social-media-ai-agent/, geo/
├── services/, hardware/          # /hardware is noindex and not in the sitemap
├── case-studies/ and [slug]/     # Listing plus one static page per case study
├── blog/ and [slug]/
├── faq/, careers/, contact/, partners/, privacy/, terms/
├── ai-solutions-<country>/       # Country copies of the old homepage, noindex
└── api/contact/route.ts          # Contact form: validation, Google Sheets, email
components/
├── home/            # Homepage sections
├── layout/          # Navbar, Footer, Breadcrumbs
├── faq/             # FAQSection, FAQList (answers stay in the HTML)
├── case-studies/    # Filterable case study grid
├── blog/, ai-agents/, ai-solutions/, social-media-ai-agent/, geo/
├── sections/        # PageHero
├── ui/              # Small shared pieces (RevealWrapper, SectionLabel, Logo, FreeAuditButton)
└── reactbits/       # Animated effects used on a few pages
lib/                 # Content data and helpers (see above)
public/              # Images, logos, videos, llms.txt
```

## SEO notes

- Each page sets its own title, description and canonical URL through `metadata` and `pageAlternates()`.
- Structured data: LocalBusiness, ProfessionalService, Organization and WebSite (in `app/layout.tsx`), plus BreadcrumbList, FAQPage, BlogPosting and Service where they apply.
- FAQ schema is built from the same data as the visible answers, so the two always match. Each page has one FAQPage block.
- Update the dates in `app/sitemap.ts` when a page's content changes. Do not use the build time.
- Closed FAQ answers stay in the HTML (collapsed with CSS), so crawlers can read them.
- Microsoft Clarity loads after a visitor's first interaction, so it does not set third-party cookies on load.

## Pages

- **Home:** AI development company overview, services, agents, results, process, FAQs
- **AI Solutions / AI Agents / Social Media AI Agent, plus six service pages:** AI service pages
- **GEO:** Generative Engine Optimization services
- **Services:** IT infrastructure, networking, cloud and AMC
- **Case Studies:** Listing and one page per project
- **Blog:** Articles and guides
- **FAQ, Careers, Contact, Partners:** Supporting pages
- **Privacy, Terms:** Legal pages
