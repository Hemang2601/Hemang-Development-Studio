export const COMPANY = {
  name: "HEMANG DEVELOPMENT STUDIO",
  shortName: "HDS",
  email: "lakhadiyehemang@gmail.com",
  tagline: "Your Vision. Our Technology. Limitless Possibilities.",
  positioning:
    "A modern technology and software development studio helping businesses transform ideas into powerful digital solutions.",
  domain: "https://hemangdevelopmentstudio.com",
} as const;

export interface ProcessStep {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverable: string;
  illustrationKey:
    | "discovery"
    | "architecture"
    | "design"
    | "development"
    | "qa"
    | "deployment";
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Planning",
    shortTitle: "Discovery",
    description:
      "We align on business objectives, target users, functional scope, and technical requirements to establish a clear product roadmap.",
    deliverable: "Scope Blueprint & Milestone Plan",
    illustrationKey: "discovery",
  },
  {
    number: "02",
    title: "Strategy & Architecture",
    shortTitle: "Architecture",
    description:
      "We design scalable system architecture, database schemas, API contracts, and technology selections built for long-term maintainability.",
    deliverable: "System Architecture & Data Model",
    illustrationKey: "architecture",
  },
  {
    number: "03",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    description:
      "We craft intuitive wireframes, component systems, and high-fidelity interfaces in Figma centered on clarity, conversion, and accessibility.",
    deliverable: "Interactive Prototypes & Design System",
    illustrationKey: "design",
  },
  {
    number: "04",
    title: "Development",
    shortTitle: "Engineering",
    description:
      "Our engineers build clean, modular frontend and backend code using TypeScript, Next.js, React, Node.js, and proven database engines.",
    deliverable: "Production-Grade Full-Stack Codebase",
    illustrationKey: "development",
  },
  {
    number: "05",
    title: "Testing & Quality Assurance",
    shortTitle: "QA & Testing",
    description:
      "Every feature undergoes functional verification, API validation in Postman, cross-device responsiveness checks, and performance tuning.",
    deliverable: "Verified Release Candidate",
    illustrationKey: "qa",
  },
  {
    number: "06",
    title: "Deployment & Ongoing Support",
    shortTitle: "Launch & Care",
    description:
      "We manage production deployment on cloud platforms like Vercel, configure environments, and provide continuous enhancements and maintenance.",
    deliverable: "Live Launch & Dedicated Support",
    illustrationKey: "deployment",
  },
];

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName:
    | "Sliders"
    | "Cpu"
    | "ShieldCheck"
    | "Layers"
    | "MessageSquareCode"
    | "Sparkles"
    | "Headphones"
    | "Handshake";
}

export const WHY_CHOOSE_HDS: WhyChooseItem[] = [
  {
    title: "Tailored Solutions",
    description:
      "Every product is engineered around your specific operational workflows, market goals, and business model—never forced into rigid templates.",
    iconName: "Sliders",
  },
  {
    title: "Modern Technology",
    description:
      "We build with proven, actively maintained stacks including Next.js, React, TypeScript, Node.js, MongoDB, and MySQL for long-term reliability.",
    iconName: "Cpu",
  },
  {
    title: "Quality Engineering",
    description:
      "Clean TypeScript architecture, structured validation, thoughtful error handling, and disciplined code reviews keep systems dependable.",
    iconName: "ShieldCheck",
  },
  {
    title: "Scalable Architecture",
    description:
      "Modular codebases, normalized databases, and clean REST API boundaries allow your platform to grow smoothly as user demand expands.",
    iconName: "Layers",
  },
  {
    title: "Transparent Communication",
    description:
      "Direct collaboration, clear milestone visibility, and honest technical guidance ensure you always know where your project stands.",
    iconName: "MessageSquareCode",
  },
  {
    title: "User-Focused Design",
    description:
      "Interfaces are designed in Figma for real human clarity—minimizing friction, accelerating onboarding, and strengthening customer trust.",
    iconName: "Sparkles",
  },
  {
    title: "Reliable Support",
    description:
      "From post-launch monitoring to feature iterations and dependency updates, we stay ready to keep your digital products performing smoothly.",
    iconName: "Headphones",
  },
  {
    title: "Long-Term Partnership",
    description:
      "We treat every engagement as an ongoing technology partnership focused on measurable business readiness and sustainable digital growth.",
    iconName: "Handshake",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What services does HDS provide?",
    answer:
      "HEMANG DEVELOPMENT STUDIO provides end-to-end digital engineering including Custom Software Development, Website Development, Web Application Development, Mobile Application Development, AI & Intelligent Solutions, SaaS Product Development, UI/UX Design, E-Commerce Development, API & Backend Development, and Business Automation Solutions.",
  },
  {
    question: "How does the development process work?",
    answer:
      "We follow a structured six-stage methodology: Discovery & Planning, Strategy & Architecture, UI/UX Design, Full-Stack Development, Testing & Quality Assurance, and Deployment & Ongoing Support. You receive clear milestones and transparent progress updates at each stage.",
  },
  {
    question: "Can you build custom business applications?",
    answer:
      "Yes. We design and engineer bespoke internal portals, operations dashboards, client management systems, inventory platforms, and workflow tools tailored specifically to your organization's rules, roles, and reporting needs.",
  },
  {
    question: "Do you develop SaaS products?",
    answer:
      "Yes. We partner with founders and product teams to build SaaS applications from MVP to full-scale multi-tenant platforms—covering user authentication, role-based access control, billing-ready architecture, clean dashboards, and scalable REST APIs.",
  },
  {
    question: "Can you redesign existing websites?",
    answer:
      "Yes. We modernize outdated websites by upgrading visual design, mobile responsiveness, site speed, SEO structure, and underlying frontend architecture using Next.js, React, and Tailwind CSS while preserving core brand equity.",
  },
  {
    question: "How can I request a project quotation?",
    answer:
      "You can submit your project requirements through our Contact page inquiry form or email us directly at lakhadiyehemang@gmail.com. Include your goals, preferred timeline, and approximate budget range, and we will respond with a structured consultation plan.",
  },
  {
    question: "Do you provide maintenance and support?",
    answer:
      "Yes. After launch, we offer ongoing technical support, bug resolution, security and dependency updates, performance tuning, and iterative feature development to keep your software reliable as your business evolves.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "Our core technology stack includes React, Next.js, TypeScript, JavaScript, HTML, CSS, and Tailwind CSS for frontend engineering; Node.js, Express.js, and REST APIs for backend services; MongoDB and MySQL for data storage; and Git, GitHub, Postman, Figma, and Vercel across design, testing, and deployment.",
  },
];

export const ABOUT_CONTENT = {
  whoWeAre:
    "HEMANG DEVELOPMENT STUDIO (HDS) is a dedicated software development and digital engineering studio focused on helping startups, entrepreneurs, and established businesses turn complex ideas into dependable, high-performing digital products. We combine thoughtful UI/UX craftsmanship with modern full-stack software engineering to build websites, web applications, and bespoke business software designed for real-world reliability.",
  mission:
    "To empower growing businesses and visionary founders with clean, scalable, and user-centered software solutions that solve operational challenges, elevate brand credibility, and accelerate digital transformation.",
  vision:
    "To be a trusted long-term technology partner recognized for engineering integrity, refined digital design, and practical innovation that turns ambitious concepts into enduring software products.",
  values: [
    {
      title: "Engineering Honesty",
      description:
        "We recommend technologies and architectures based on what genuinely serves your product—never over-engineering or making unrealistic promises.",
    },
    {
      title: "Craft & Precision",
      description:
        "Every interface component, database query, and API endpoint is thoughtfully built for clarity, responsiveness, and maintainability.",
    },
    {
      title: "Client Alignment",
      description:
        "We listen closely to business goals before writing code, keeping communication transparent from initial discovery through deployment.",
    },
    {
      title: "Continuous Improvement",
      description:
        "Technology evolves rapidly. We refine our engineering practices continuously so clients benefit from modern, dependable standards.",
    },
  ],
  philosophy:
    "Great software balances three essentials: business clarity, human-centered usability, and resilient engineering. At HDS, we design systems from the inside out—starting with clean data modeling and secure API design, pairing them with intuitive Figma-crafted interfaces, and shipping production-tested TypeScript applications that remain easy to extend.",
  innovation:
    "We approach innovation practically. Rather than chasing hype, we adopt modern capabilities—such as Next.js App Router performance, structured TypeScript safety, automated business workflows, and practical AI API integrations—wherever they create tangible efficiency, faster customer experiences, or smarter decision-making for your business.",
} as const;
