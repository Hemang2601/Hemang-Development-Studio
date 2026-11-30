export type TechCategory = "Frontend" | "Backend" | "Database" | "Tools";

export interface TechnologyItem {
  name: string;
  category: TechCategory;
  role: string;
  description: string;
  badgeColor: string;
}

export const TECH_CATEGORIES: TechCategory[] = [
  "Frontend",
  "Backend",
  "Database",
  "Tools",
];

export const TECHNOLOGIES: TechnologyItem[] = [
  // Frontend
  {
    name: "React",
    category: "Frontend",
    role: "Component UI Library",
    description: "Modular, reusable user interfaces engineered for responsive web applications.",
    badgeColor: "#0284C7",
  },
  {
    name: "Next.js",
    category: "Frontend",
    role: "Full-Stack React Framework",
    description: "Server-rendered pages, App Router architecture, SEO optimization, and edge-ready speed.",
    badgeColor: "#0F172A",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    role: "Type-Safe Engineering",
    description: "End-to-end static type safety that prevents runtime bugs and improves maintainability.",
    badgeColor: "#2563EB",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    role: "Core Web Language",
    description: "Modern ES6+ client and server logic powering dynamic digital experiences.",
    badgeColor: "#CA8A04",
  },
  {
    name: "HTML",
    category: "Frontend",
    role: "Semantic Markup",
    description: "Accessible, SEO-friendly document structure built to modern W3C standards.",
    badgeColor: "#EA580C",
  },
  {
    name: "CSS",
    category: "Frontend",
    role: "Precision Styling",
    description: "Responsive layouts, fluid grid systems, and refined visual polish across devices.",
    badgeColor: "#1D4ED8",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    role: "Design System Styling",
    description: "Consistent, high-velocity UI styling with cohesive spacing, color tokens, and typography.",
    badgeColor: "#0EA5E9",
  },
  // Backend
  {
    name: "Node.js",
    category: "Backend",
    role: "Server Runtime",
    description: "Event-driven JavaScript runtime powering scalable APIs and business logic services.",
    badgeColor: "#16A34A",
  },
  {
    name: "Express.js",
    category: "Backend",
    role: "Backend Web Framework",
    description: "Lightweight, structured routing and middleware for clean backend application servers.",
    badgeColor: "#334155",
  },
  {
    name: "REST APIs",
    category: "Backend",
    role: "Service Architecture",
    description: "Predictable, documented HTTP endpoints connecting web clients, databases, and third-party tools.",
    badgeColor: "#1D4ED8",
  },
  // Database
  {
    name: "MongoDB",
    category: "Database",
    role: "Document Database",
    description: "Flexible schema modeling ideal for rapidly evolving SaaS products and dynamic records.",
    badgeColor: "#15803D",
  },
  {
    name: "MySQL",
    category: "Database",
    role: "Relational Database",
    description: "Structured, ACID-compliant relational storage for transactional and reporting workloads.",
    badgeColor: "#0369A1",
  },
  // Tools
  {
    name: "Git",
    category: "Tools",
    role: "Version Control",
    description: "Disciplined branching, clean commit history, and safe collaborative code management.",
    badgeColor: "#DC2626",
  },
  {
    name: "GitHub",
    category: "Tools",
    role: "Code Collaboration & CI",
    description: "Structured repositories, pull request reviews, and automated deployment pipelines.",
    badgeColor: "#0F172A",
  },
  {
    name: "Postman",
    category: "Tools",
    role: "API Testing & Verification",
    description: "Automated endpoint validation, payload verification, and shared API documentation.",
    badgeColor: "#EA580C",
  },
  {
    name: "Figma",
    category: "Tools",
    role: "UI/UX & Prototyping",
    description: "Collaborative wireframing, design systems, and interactive prototypes prior to build.",
    badgeColor: "#1D4ED8",
  },
  {
    name: "Vercel",
    category: "Tools",
    role: "Cloud Deployment",
    description: "Zero-downtime preview builds, global edge caching, and reliable Next.js production hosting.",
    badgeColor: "#0F172A",
  },
];
