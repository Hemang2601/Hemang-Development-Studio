export interface IndustrySolution {
  id: string;
  industry: string;
  iconName:
    | "HeartPulse"
    | "GraduationCap"
    | "ShoppingCart"
    | "Landmark"
    | "Building2"
    | "Factory"
    | "Rocket"
    | "Briefcase";
  headline: string;
  description: string;
  capabilities: string[];
  recommendedServices: string[];
}

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: "healthcare",
    industry: "Healthcare",
    iconName: "HeartPulse",
    headline: "Secure digital portals & structured patient workflows.",
    description:
      "Clean, accessible web platforms for appointment scheduling, patient intake portals, clinic administration dashboards, and organized medical document workflows.",
    capabilities: [
      "Role-based staff & patient portal architectures",
      "Digital intake forms & structured record management",
      "Automated appointment reminders & notification pipelines",
    ],
    recommendedServices: ["Web Application Development", "Custom Software Development", "UI/UX Design"],
  },
  {
    id: "education",
    industry: "Education",
    iconName: "GraduationCap",
    headline: "Intuitive learning platforms & academic administration.",
    description:
      "Modern student portals, course catalogs, institutional websites, and digital assessment or resource-sharing web applications designed for effortless access.",
    capabilities: [
      "Course & content organization portals",
      "Student & faculty dashboard interfaces",
      "Responsive mobile-friendly learning experiences",
    ],
    recommendedServices: ["SaaS Product Development", "Website Development", "Web Application Development"],
  },
  {
    id: "ecommerce",
    industry: "E-Commerce",
    iconName: "ShoppingCart",
    headline: "Conversion-engineered storefronts & order systems.",
    description:
      "High-speed product catalogs, custom B2B/B2C ordering experiences, inventory dashboards, and streamlined checkout journeys built to maximize conversion.",
    capabilities: [
      "Fast filterable catalogs & responsive storefronts",
      "Custom order tracking & inventory management portals",
      "SEO-structured product pages for organic discovery",
    ],
    recommendedServices: ["E-Commerce Development", "UI/UX Design", "API & Backend Development"],
  },
  {
    id: "finance",
    industry: "Finance",
    iconName: "Landmark",
    headline: "High-trust client dashboards & reporting portals.",
    description:
      "Structured financial advisory websites, client document portals, invoice tracking dashboards, and data-driven reporting tools built with clarity and precision.",
    capabilities: [
      "Validated input forms & audit-ready data workflows",
      "Clean executive dashboards & statement views",
      "Document verification & structured approval flows",
    ],
    recommendedServices: ["Custom Software Development", "API & Backend Development", "Web Application Development"],
  },
  {
    id: "real-estate",
    industry: "Real Estate",
    iconName: "Building2",
    headline: "Property discovery platforms & lead management.",
    description:
      "Interactive property showcase websites, advanced location and budget filtering, inquiry routing pipelines, and agent listing management portals.",
    capabilities: [
      "Dynamic property listing & search experiences",
      "Automated buyer inquiry routing & CRM-ready exports",
      "High-resolution gallery presentation & mobile speed",
    ],
    recommendedServices: ["Website Development", "Web Application Development", "Business Automation Solutions"],
  },
  {
    id: "manufacturing",
    industry: "Manufacturing",
    iconName: "Factory",
    headline: "Operational visibility & B2B dealer portals.",
    description:
      "B2B corporate presence websites, distributor order portals, production tracking dashboards, and digitized quality-check or inventory workflows.",
    capabilities: [
      "Custom B2B catalog & quotation request systems",
      "Internal operations & dispatch status dashboards",
      "Digitized checklists replacing paper-based tracking",
    ],
    recommendedServices: ["Custom Software Development", "Business Automation Solutions", "API & Backend Development"],
  },
  {
    id: "startups",
    industry: "Startups",
    iconName: "Rocket",
    headline: "Rapid MVP engineering built on scalable foundations.",
    description:
      "From product validation prototypes to launch-ready SaaS MVPs, we help founders ship refined digital products quickly without accumulating messy technical debt.",
    capabilities: [
      "Focused MVP scoping & interactive Figma prototypes",
      "Full-stack Next.js + Node.js product launches",
      "Clean architecture ready for future feature expansion",
    ],
    recommendedServices: ["SaaS Product Development", "UI/UX Design", "AI & Intelligent Solutions"],
  },
  {
    id: "smb",
    industry: "Small & Medium Businesses",
    iconName: "Briefcase",
    headline: "Practical digital modernization & brand elevation.",
    description:
      "Professional corporate websites, custom client inquiry systems, and internal workflow automation that help growing businesses operate like market leaders.",
    capabilities: [
      "Modern corporate website redesigns & SEO upgrades",
      "Tailored internal tools for quotes, tasks & clients",
      "Dependable ongoing maintenance & technical guidance",
    ],
    recommendedServices: ["Website Development", "Business Automation Solutions", "Custom Software Development"],
  },
];
