export type PortfolioCategory =
  | "All"
  | "Web Development"
  | "Software Applications"
  | "SaaS Platforms"
  | "Business Solutions"
  | "Custom Applications";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Web Development",
  "Software Applications",
  "SaaS Platforms",
  "Business Solutions",
  "Custom Applications",
];

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<PortfolioCategory, "All">;
  badge: string;
  summary: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  keyFeatures: string[];
  technologies: string[];
  mockupType:
    | "trustdoc"
    | "nexus-saas"
    | "meridian-commerce"
    | "pulse-ops"
    | "vertex-portal";
  architectureNotes: string;
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    slug: "trustdoc-verification-platform",
    title: "TrustDoc",
    subtitle: "Digital Document Verification & Structured Approval Workflow Platform",
    category: "Software Applications",
    badge: "Flagship Studio Showcase",
    summary:
      "A clean, security-minded document submission, verification queue, and audit-trail web application engineered to replace fragmented email approvals.",
    overview:
      "TrustDoc is an HDS flagship engineering showcase designed for organizations that handle recurring document reviews, compliance checklists, and stakeholder approvals. Built with a focus on clarity and accountability, it unifies structured uploads, status progression, and reviewer commentary in one intuitive workspace.",
    challenges: [
      "Manual email-based document collection frequently leads to lost versions, unclear approval states, and missing audit context.",
      "Reviewers need a distraction-free interface to inspect submission metadata, verify required fields, and record clear decisions.",
    ],
    solutions: [
      "Engineered a role-separated submission and review workflow built on Next.js, TypeScript, and structured REST APIs.",
      "Designed a clean, status-driven dashboard with instant queue filtering, deterministic validation rules, and immutable activity logs.",
    ],
    keyFeatures: [
      "Structured multi-step document intake with Zod schema validation",
      "Reviewer verification queue with status filters (Pending, Verified, Needs Revision)",
      "Chronological verification timeline & reviewer feedback notes",
      "Responsive corporate UI engineered for desktop and tablet workflows",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    mockupType: "trustdoc",
    architectureNotes:
      "Studio Reference Architecture demonstrating HDS standards for role-based dashboards, document workflows, and REST API state transitions.",
  },
  {
    slug: "cloudledger-saas-workspace",
    title: "CloudLedger Workspace",
    subtitle: "Multi-Workspace SaaS Operations & Client Billing Readiness Hub",
    category: "SaaS Platforms",
    badge: "SaaS Architecture Showcase",
    summary:
      "A multi-tenant SaaS application blueprint featuring team workspaces, subscription tier controls, usage visibility, and clean executive analytics.",
    overview:
      "CloudLedger Workspace demonstrates HDS's SaaS Product Development engineering standards—bringing together clean onboarding, workspace role management, structured client records, and responsive analytics cards in a calm white corporate interface.",
    challenges: [
      "Early-stage SaaS platforms often suffer from cluttered dashboards and tightly coupled frontend/backend logic that slows iteration.",
      "Team administrators require predictable permission boundaries across workspaces without sacrificing fast navigation.",
    ],
    solutions: [
      "Architected modular React UI primitives paired with TypeScript-validated REST APIs and normalized relational tables in MySQL.",
      "Implemented clear workspace switching, structured role checks, and progressive data loading states.",
    ],
    keyFeatures: [
      "Multi-workspace navigation with clean role & permission views",
      "Interactive plan & usage overview module",
      "Filterable client & invoice records table with export-ready structure",
      "Accessible, responsive layout crafted in Figma & Tailwind CSS",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "REST APIs"],
    mockupType: "nexus-saas",
    architectureNotes:
      "Studio SaaS Blueprint showcasing multi-tenant UI patterns, clean data tables, and scalable TypeScript architecture.",
  },
  {
    slug: "meridian-b2b-commerce",
    title: "Meridian Commerce Portal",
    subtitle: "High-Speed B2B Catalog & Custom Corporate Ordering Platform",
    category: "Web Development",
    badge: "Web & Commerce Showcase",
    summary:
      "A modern corporate storefront and B2B ordering portal built for rapid product discovery, structured bulk requests, and mobile responsiveness.",
    overview:
      "Meridian Commerce Portal illustrates how HDS builds fast, conversion-focused web experiences. Combining Next.js server rendering for SEO visibility with snappy client-side category filtering and custom quote workflows, it bridges brand storytelling and digital ordering.",
    challenges: [
      "B2B buyers need fast filtering across technical specifications rather than bloated consumer themes.",
      "Mobile decision-makers require clean quote requests and instant catalog navigation.",
    ],
    solutions: [
      "Built a custom Next.js App Router storefront with Tailwind CSS design tokens and instant specification filtering.",
      "Integrated a validated quote-and-order intake pipeline backed by Node.js and Express.js.",
    ],
    keyFeatures: [
      "Multi-attribute catalog filtering with clean product cards",
      "Slide-over quote & order summary drawer",
      "SEO-optimized product & category architecture",
      "Sub-second page transitions and mobile-first ergonomics",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "Vercel"],
    mockupType: "meridian-commerce",
    architectureNotes:
      "Studio Web Development Showcase highlighting fast SSR storefronts, SEO structure, and conversion-oriented UX.",
  },
  {
    slug: "flowbridge-automation-suite",
    title: "FlowBridge Operations",
    subtitle: "Internal Workflow Automation & Request Routing Control Center",
    category: "Business Solutions",
    badge: "Automation Showcase",
    summary:
      "A centralized business automation dashboard designed to streamline client onboarding, internal approvals, and automated email notifications.",
    overview:
      "FlowBridge Operations showcases HDS's Business Automation Solutions—turning fragmented manual handoffs into structured queues with automated status notifications, clear ownership assignment, and real-time operational visibility.",
    challenges: [
      "Growing teams lose track of incoming service requests, internal sign-offs, and client follow-ups across spreadsheets.",
      "Managers lack a single view of active bottlenecks and pending team actions.",
    ],
    solutions: [
      "Developed a stage-based operational pipeline backed by Express.js REST APIs and MongoDB.",
      "Automated status-change email dispatches and validation rules to eliminate missed handoffs.",
    ],
    keyFeatures: [
      "Stage-by-stage request routing & ownership assignment",
      "Automated transactional email notification triggers",
      "Structured audit log of approvals and status updates",
      "Clean, low-cognitive-load workspace layout",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Postman"],
    mockupType: "pulse-ops",
    architectureNotes:
      "Studio Business Solution Showcase demonstrating practical workflow automation and REST API orchestration.",
  },
  {
    slug: "vertex-client-portal",
    title: "Vertex Client Hub",
    subtitle: "Custom Enterprise Client Collaboration & Milestone Portal",
    category: "Custom Applications",
    badge: "Custom App Showcase",
    summary:
      "A bespoke client-facing software portal built for transparent milestone tracking, deliverable reviews, and centralized project communication.",
    overview:
      "Vertex Client Hub exemplifies HDS Custom Application Development—providing service businesses with a white-labeled portal where clients can track project phases, inspect shared deliverables, and submit structured feedback without digging through long email threads.",
    challenges: [
      "Service organizations struggle to present project milestones and deliverables cleanly to non-technical stakeholders.",
      "Scattered feedback across chat and email slows down review cycles.",
    ],
    solutions: [
      "Crafted a dedicated client portal in Next.js and TypeScript with structured phase timelines and deliverable sign-off controls.",
      "Backed the interface with a clean REST API and relational MySQL storage for predictable record keeping.",
    ],
    keyFeatures: [
      "Interactive phase progress tracker & milestone cards",
      "Deliverable review panel with structured approval actions",
      "Unified project brief & technical specification repository",
      "Responsive interface crafted for executive clarity",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "Figma"],
    mockupType: "vertex-portal",
    architectureNotes:
      "Studio Custom Application Showcase built for transparent client delivery and structured milestone management.",
  },
];
