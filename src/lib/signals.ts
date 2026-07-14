export type Difficulty = "Easy" | "Medium" | "Hard";

export type Signal = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  sourceTypes: string[];
  sourceUrls: string[];
  evidenceSummary: string;
  painPoint: string;
  opportunity: string;
  possibleMvp: string[];
  targetAudience: string[];
  monetization: string;
  difficulty: Difficulty;
  opportunityScore: number;
  competitionNotes: string;
  publishedAt: string;
  updatedAt: string;
  relatedSlugs: string[];
};

export const categories = [
  "AI Tools",
  "SaaS",
  "Developer Tools",
  "Creator Tools",
  "Marketing",
  "Productivity",
  "E-commerce",
  "No-Code",
];

export const signals: Signal[] = [
  {
    slug: "simpler-customer-feedback-tools",
    title: "Founders want simpler customer feedback tools",
    summary:
      "Small SaaS teams keep asking for a lightweight way to collect, rank, and close the loop on customer feedback without adopting a heavy product suite.",
    category: "SaaS",
    tags: ["feedback", "micro-saas", "b2b", "customer-success"],
    sourceTypes: ["Reddit", "Product reviews", "Founder communities"],
    sourceUrls: ["https://www.reddit.com/", "https://www.producthunt.com/"],
    evidenceSummary:
      "Repeated complaints mention expensive feedback platforms, messy spreadsheets, and difficulty tying requests back to paying customers.",
    painPoint:
      "Early-stage founders need feedback capture and prioritization, but enterprise tools feel too expensive and process-heavy.",
    opportunity:
      "Build a simple feedback inbox and public roadmap for teams under 10 people, with customer value attached to each request.",
    possibleMvp: [
      "Embeddable feedback widget",
      "Public feature board",
      "Email-to-feedback inbox",
      "Stripe customer tagging",
    ],
    targetAudience: ["Solo SaaS founders", "Small product teams", "Agencies"],
    monetization: "$9-$29/month SaaS",
    difficulty: "Medium",
    opportunityScore: 86,
    competitionNotes:
      "Large tools exist, but many are priced and packaged for teams with product managers.",
    publishedAt: "2026-07-14",
    updatedAt: "2026-07-14",
    relatedSlugs: ["affordable-user-onboarding", "simple-changelog-tools"],
  },
  {
    slug: "lightweight-analytics-for-content-sites",
    title: "Small content sites need lightweight analytics",
    summary:
      "Creators and indie publishers want traffic insights without cookie banners, dashboards built for ad teams, or analytics setups that take an afternoon.",
    category: "Creator Tools",
    tags: ["analytics", "content", "privacy", "newsletter"],
    sourceTypes: ["Hacker News", "Creator communities"],
    sourceUrls: ["https://news.ycombinator.com/"],
    evidenceSummary:
      "Discussions frequently compare privacy-friendly analytics and ask for simpler views focused on content decisions.",
    painPoint:
      "Existing analytics are either too complex, too expensive, or not designed around editorial and newsletter workflows.",
    opportunity:
      "Create an analytics layer that answers which pages, referrals, and newsletter issues actually drive loyal readers.",
    possibleMvp: ["One-line script", "Top pages dashboard", "Referrer quality score", "Weekly email report"],
    targetAudience: ["Newsletter writers", "Niche bloggers", "Indie media sites"],
    monetization: "$7-$19/month subscription",
    difficulty: "Medium",
    opportunityScore: 78,
    competitionNotes:
      "Privacy analytics is competitive, so positioning around creator decisions matters.",
    publishedAt: "2026-07-13",
    updatedAt: "2026-07-14",
    relatedSlugs: ["creator-sponsorship-crm", "ai-email-triage-consultants"],
  },
  {
    slug: "ai-email-triage-consultants",
    title: "Solo consultants need AI email triage",
    summary:
      "Independent consultants lose time sorting inbound leads, client updates, invoices, and low-value requests across overloaded inboxes.",
    category: "AI Tools",
    tags: ["email", "ai", "consultants", "productivity"],
    sourceTypes: ["X", "Reddit", "Consultant communities"],
    sourceUrls: ["https://www.reddit.com/"],
    evidenceSummary:
      "People ask for assistants that understand business context without turning their inbox into a full CRM migration.",
    painPoint:
      "Inbox overload causes missed leads and delayed client responses for solo operators.",
    opportunity:
      "Build an AI triage assistant that labels priority, drafts short replies, and extracts follow-up tasks.",
    possibleMvp: ["Gmail label automation", "Daily priority digest", "Reply draft snippets", "Lead follow-up reminders"],
    targetAudience: ["Solo consultants", "Freelancers", "Boutique agencies"],
    monetization: "$12-$39/month SaaS",
    difficulty: "Hard",
    opportunityScore: 81,
    competitionNotes:
      "Broad AI inbox tools exist; focus on consultants and revenue workflows gives this a sharper wedge.",
    publishedAt: "2026-07-12",
    updatedAt: "2026-07-14",
    relatedSlugs: ["productized-service-tracking", "no-code-client-portals"],
  },
  {
    slug: "screenshot-management-for-builders",
    title: "Builders need better screenshot management",
    summary:
      "Designers, developers, and indie makers collect hundreds of screenshots but struggle to find examples, annotate context, and share references later.",
    category: "Productivity",
    tags: ["screenshots", "design", "research", "workflow"],
    sourceTypes: ["Designer communities", "Product forums"],
    sourceUrls: ["https://www.producthunt.com/"],
    evidenceSummary:
      "Repeated discussions mention screenshots buried in desktop folders, Slack threads, and browser downloads.",
    painPoint:
      "Visual references are easy to capture but hard to organize, search, and turn into product decisions.",
    opportunity:
      "Create a screenshot inbox with OCR search, tags, source URLs, and quick share collections.",
    possibleMvp: ["Desktop drop folder sync", "OCR text search", "Tagging and boards", "Shareable reference collections"],
    targetAudience: ["Product designers", "Frontend developers", "Indie makers"],
    monetization: "$5-$15/month prosumer tool",
    difficulty: "Medium",
    opportunityScore: 74,
    competitionNotes:
      "General asset managers exist, but most are not optimized for fast product research capture.",
    publishedAt: "2026-07-11",
    updatedAt: "2026-07-14",
    relatedSlugs: ["github-issue-summarization", "lightweight-analytics-for-content-sites"],
  },
  {
    slug: "simple-changelog-tools",
    title: "Micro-SaaS products need simple changelog tools",
    summary:
      "Small SaaS teams ship often but do not have a painless way to turn commits, tickets, and customer-facing updates into a polished changelog.",
    category: "SaaS",
    tags: ["changelog", "release-notes", "product", "saas"],
    sourceTypes: ["GitHub", "Founder communities"],
    sourceUrls: ["https://github.com/"],
    evidenceSummary:
      "Founders ask how to communicate updates without writing a full newsletter every time they ship.",
    painPoint:
      "Teams under-communicate product progress because release note workflows are manual and easy to forget.",
    opportunity:
      "Build a changelog tool that drafts updates from GitHub labels and lets founders publish in minutes.",
    possibleMvp: ["GitHub issue import", "AI release note draft", "Hosted changelog page", "Email update export"],
    targetAudience: ["Micro-SaaS founders", "Open-source maintainers", "Dev tool startups"],
    monetization: "$9-$25/month SaaS",
    difficulty: "Easy",
    opportunityScore: 76,
    competitionNotes:
      "Changelog products exist; a very small-team GitHub-first workflow can still be a narrow wedge.",
    publishedAt: "2026-07-10",
    updatedAt: "2026-07-14",
    relatedSlugs: ["github-issue-summarization", "simpler-customer-feedback-tools"],
  },
  {
    slug: "affordable-user-onboarding",
    title: "Indie products need affordable user onboarding",
    summary:
      "Founders want guided onboarding and product tours, but popular tools are priced for funded SaaS teams rather than bootstrapped products.",
    category: "SaaS",
    tags: ["onboarding", "activation", "product-led-growth", "saas"],
    sourceTypes: ["Product reviews", "Founder forums"],
    sourceUrls: ["https://www.producthunt.com/"],
    evidenceSummary:
      "Reviews and forum posts often mention pricing cliffs, implementation complexity, and too many enterprise features.",
    painPoint:
      "Small teams need onboarding experiments but cannot justify heavyweight product adoption platforms.",
    opportunity:
      "Offer simple tours, checklists, and activation analytics for products with fewer than 5,000 users.",
    possibleMvp: ["No-code tour builder", "Onboarding checklist", "Activation metric dashboard", "Segment-based tips"],
    targetAudience: ["Bootstrapped SaaS", "No-code founders", "Early-stage startups"],
    monetization: "$15-$49/month SaaS",
    difficulty: "Hard",
    opportunityScore: 83,
    competitionNotes:
      "Competition is strong, but indie-friendly pricing and narrow activation workflows can differentiate.",
    publishedAt: "2026-07-09",
    updatedAt: "2026-07-14",
    relatedSlugs: ["simpler-customer-feedback-tools", "simple-changelog-tools"],
  },
  {
    slug: "github-issue-summarization",
    title: "Open-source maintainers need GitHub issue summaries",
    summary:
      "Maintainers are overwhelmed by duplicate issues, unclear bug reports, and long threads that are hard to convert into next actions.",
    category: "Developer Tools",
    tags: ["github", "open-source", "ai", "developer-tools"],
    sourceTypes: ["GitHub Issues", "Hacker News"],
    sourceUrls: ["https://github.com/", "https://news.ycombinator.com/"],
    evidenceSummary:
      "Maintainers repeatedly ask for ways to cluster duplicates and summarize what a thread actually needs.",
    painPoint:
      "Issue management burns maintainer time and slows product quality work.",
    opportunity:
      "Build a GitHub app that summarizes issue threads, flags duplicates, and suggests labels and next actions.",
    possibleMvp: ["GitHub app install", "Issue summary comment", "Duplicate detection", "Label suggestions"],
    targetAudience: ["Open-source maintainers", "Dev tool teams", "Platform engineering teams"],
    monetization: "Free for public repos, $19+/month for private repos",
    difficulty: "Hard",
    opportunityScore: 84,
    competitionNotes:
      "AI coding platforms touch this area, but a maintainer-first GitHub workflow can stay focused.",
    publishedAt: "2026-07-08",
    updatedAt: "2026-07-14",
    relatedSlugs: ["simple-changelog-tools", "screenshot-management-for-builders"],
  },
  {
    slug: "productized-service-tracking",
    title: "Agencies need productized service tracking",
    summary:
      "Small agencies selling fixed-scope services need a cleaner way to track deliverables, client status, and recurring fulfillment without adopting enterprise PM tools.",
    category: "No-Code",
    tags: ["agency", "operations", "client-work", "no-code"],
    sourceTypes: ["Agency communities", "Reddit"],
    sourceUrls: ["https://www.reddit.com/"],
    evidenceSummary:
      "Operators patch together Notion, Trello, forms, and spreadsheets, then complain about client visibility and handoffs.",
    painPoint:
      "Productized service delivery breaks when client requests, deadlines, and recurring tasks live across disconnected tools.",
    opportunity:
      "Create a lightweight ops dashboard for repeatable service packages and client status updates.",
    possibleMvp: ["Service package templates", "Client status dashboard", "Recurring task checklist", "Weekly client update email"],
    targetAudience: ["Small agencies", "Productized service founders", "Freelance teams"],
    monetization: "$19-$79/month SaaS",
    difficulty: "Medium",
    opportunityScore: 79,
    competitionNotes:
      "Project management tools are broad; service package workflows can be narrower and faster.",
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-14",
    relatedSlugs: ["no-code-client-portals", "ai-email-triage-consultants"],
  },
  {
    slug: "creator-sponsorship-crm",
    title: "Small newsletters need a sponsorship CRM",
    summary:
      "Newsletter operators often manage sponsors in email threads and spreadsheets, losing renewal timing, creative assets, and performance history.",
    category: "Marketing",
    tags: ["newsletter", "sponsorship", "crm", "creator-economy"],
    sourceTypes: ["Creator communities", "X"],
    sourceUrls: ["https://www.producthunt.com/"],
    evidenceSummary:
      "Creators ask how to price, track, and renew sponsors once they move beyond ad-hoc deals.",
    painPoint:
      "Sponsorship operations are too small for Salesforce but too valuable for a messy spreadsheet.",
    opportunity:
      "Build a simple CRM for sponsorship pipeline, inventory, creative deadlines, and renewal reminders.",
    possibleMvp: ["Sponsor pipeline", "Inventory calendar", "Creative asset checklist", "Renewal reminders"],
    targetAudience: ["Newsletter creators", "Podcast hosts", "Niche media operators"],
    monetization: "$12-$39/month SaaS",
    difficulty: "Easy",
    opportunityScore: 77,
    competitionNotes:
      "Generic CRMs are flexible but not built around ad inventory and creator sponsorship cycles.",
    publishedAt: "2026-07-06",
    updatedAt: "2026-07-14",
    relatedSlugs: ["lightweight-analytics-for-content-sites", "productized-service-tracking"],
  },
  {
    slug: "no-code-client-portals",
    title: "Freelancers want no-code client portals",
    summary:
      "Freelancers want a professional place for files, updates, approvals, and invoices, but full client portal platforms often feel bloated.",
    category: "No-Code",
    tags: ["client-portal", "freelance", "no-code", "agency"],
    sourceTypes: ["Freelancer forums", "Product reviews"],
    sourceUrls: ["https://www.reddit.com/"],
    evidenceSummary:
      "Freelancers describe stitching together Google Drive, email, forms, and payment links for every client.",
    painPoint:
      "Client communication gets scattered, making solo freelancers look less organized than they are.",
    opportunity:
      "Create a no-code portal builder with templates for common freelance services.",
    possibleMvp: ["Portal templates", "File and link hub", "Approval requests", "Invoice/payment links"],
    targetAudience: ["Freelancers", "Solo agencies", "Consultants"],
    monetization: "$10-$29/month SaaS",
    difficulty: "Medium",
    opportunityScore: 75,
    competitionNotes:
      "Broad portal tools exist, but template-driven freelance workflows can reduce setup friction.",
    publishedAt: "2026-07-05",
    updatedAt: "2026-07-14",
    relatedSlugs: ["productized-service-tracking", "ai-email-triage-consultants"],
  },
];

export function slugifyCategory(category: string) {
  return category.toLowerCase().replace(/&/g, "and").replace(/\s+/g, "-");
}

export function getSignal(slug: string) {
  return signals.find((signal) => signal.slug === slug);
}

export function getSignalsByCategory(categorySlug: string) {
  return signals.filter((signal) => slugifyCategory(signal.category) === categorySlug);
}

export function getRelatedSignals(signal: Signal) {
  return signal.relatedSlugs
    .map((slug) => getSignal(slug))
    .filter((item): item is Signal => Boolean(item));
}

export function searchSignals(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return signals;

  return signals.filter((signal) => {
    const haystack = [
      signal.title,
      signal.summary,
      signal.category,
      signal.tags.join(" "),
      signal.targetAudience.join(" "),
      signal.painPoint,
      signal.opportunity,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function scoreLabel(score: number) {
  if (score >= 80) return "Strong signal";
  if (score >= 60) return "Promising";
  if (score >= 40) return "Needs validation";
  return "Weak signal";
}
