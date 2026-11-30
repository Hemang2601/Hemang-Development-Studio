export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  iconName:
    | "Code2"
    | "Globe"
    | "AppWindow"
    | "Smartphone"
    | "Sparkles"
    | "Layers"
    | "Palette"
    | "ShoppingBag"
    | "Server"
    | "Workflow";
  tagline: string;
  description: string;
  detailedOverview: string;
  deliverables: string[];
  technologies: string[];
  businessOutcomes: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    iconName: "Code2",
    tagline: "Purpose-built software engineered around your unique operational workflows.",
    description:
      "We architect and develop bespoke software systems tailored to your business rules, internal processes, and long-term scalability objectives.",
    detailedOverview:
      "Off-the-shelf software often forces teams into awkward workarounds. HEMANG DEVELOPMENT STUDIO designs custom software platforms built specifically around how your organization operates—streamlining data management, automating repetitive tasks, and connecting departments in one cohesive system.",
    deliverables: [
      "Requirements analysis & technical architecture blueprint",
      "Role-based user portals & administrative dashboards",
      "Modular full-stack codebase in TypeScript & Node.js",
      "Structured MongoDB or MySQL database architecture",
      "Documentation, QA verification & production deployment",
    ],
    technologies: ["TypeScript", "React", "Next.js", "Node.js", "Express.js", "MongoDB", "MySQL"],
    businessOutcomes: [
      "Eliminate manual spreadsheet bottlenecks and disconnected tools",
      "Full ownership of software tailored to your competitive advantage",
      "Clean codebase ready for future modules and integrations",
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    iconName: "Globe",
    tagline: "High-credibility corporate websites engineered for speed, SEO, and conversion.",
    description:
      "We build modern, responsive, search-optimized business websites that establish immediate authority and convert visitors into qualified inquiries.",
    detailedOverview:
      "Your website is often the first impression prospective clients have of your company. We craft fast, accessible, mobile-first corporate and marketing websites using Next.js and Tailwind CSS—combining crisp typography, structured storytelling, and technical SEO best practices.",
    deliverables: [
      "Responsive multi-page architecture for desktop, tablet & mobile",
      "Technical SEO setup (metadata, sitemap, semantic HTML)",
      "Lead capture & validated inquiry forms with email delivery",
      "Performance-optimized assets & smooth UI interactions",
      "Vercel deployment & custom domain configuration guidance",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS", "Vercel"],
    businessOutcomes: [
      "Strengthen brand perception with a polished corporate presence",
      "Improve search discoverability and Core Web Vitals performance",
      "Turn website traffic into actionable business leads",
    ],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    iconName: "AppWindow",
    tagline: "Interactive, data-driven browser applications built for daily reliability.",
    description:
      "From customer portals to operational command centers, we develop fast, secure web applications with intuitive user interfaces and robust backends.",
    detailedOverview:
      "Modern businesses rely on browser-based applications for customer self-service, internal operations, and real-time visibility. We engineer full-stack web applications featuring clean state management, responsive data tables, secure authentication flows, and well-structured REST APIs.",
    deliverables: [
      "Interactive frontend application with React & Next.js",
      "Secure RESTful backend APIs with validation & error handling",
      "Authentication, session management & role permissions",
      "Relational or document database integration",
      "Automated build checks & responsive cross-browser QA",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "REST APIs", "MongoDB"],
    businessOutcomes: [
      "Deliver seamless access to business tools from any modern browser",
      "Reduce support overhead with intuitive self-service workflows",
      "Scale reliably with structured frontend and backend separation",
    ],
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    iconName: "Smartphone",
    tagline: "Mobile-first experiences and cross-platform app architectures for modern users.",
    description:
      "We design and engineer mobile-friendly applications, progressive web apps, and React-driven mobile experiences backed by unified APIs.",
    detailedOverview:
      "Customers and teams expect seamless functionality on smartphones and tablets. Using modern React architectures, responsive mobile-first design systems, and unified Node.js/Express REST backends, we deliver fast mobile app experiences that stay synchronized with your web platform.",
    deliverables: [
      "Mobile-first UX architecture & touch-optimized Figma prototypes",
      "Cross-platform / PWA-ready React application interfaces",
      "Unified REST API backend shared across web and mobile",
      "Offline-resilient UI states & responsive navigation patterns",
      "End-to-end API testing with Postman",
    ],
    technologies: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js", "REST APIs", "Figma"],
    businessOutcomes: [
      "Reach users seamlessly on iOS and Android browsers or app shells",
      "Maintain a single unified backend for web and mobile clients",
      "Accelerate launch timelines without duplicating business logic",
    ],
  },
  {
    slug: "ai-intelligent-solutions",
    title: "AI & Intelligent Solutions",
    shortTitle: "AI Solutions",
    iconName: "Sparkles",
    tagline: "Practical AI API integrations that automate workflows and enhance user experiences.",
    description:
      "We integrate proven AI APIs into web applications—enabling smart document assistance, intelligent search, automated classification, and conversational support.",
    detailedOverview:
      "We focus on practical, dependable AI adoption rather than hype. HDS integrates established AI model APIs directly into your existing web platforms and business workflows—helping teams summarize content, structure unstructured inputs, assist users through contextual interfaces, and reduce repetitive manual review.",
    deliverables: [
      "Practical AI capability scoping & workflow integration plan",
      "Secure backend API integration with rate-limiting & validation",
      "Structured prompt & response formatting for predictable UI",
      "Human-in-the-loop review interfaces & audit-friendly logs",
      "Graceful fallback states & clear error handling",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "Express.js", "REST APIs", "MongoDB"],
    businessOutcomes: [
      "Save team hours on repetitive text, intake, and triage workflows",
      "Enhance customer portals with guided, intelligent assistance",
      "Adopt AI safely with structured validation and human oversight",
    ],
  },
  {
    slug: "saas-product-development",
    title: "SaaS Product Development",
    shortTitle: "SaaS Products",
    iconName: "Layers",
    tagline: "End-to-end engineering for subscription software products from MVP to growth.",
    description:
      "We help founders and product teams architect, design, and launch scalable SaaS platforms with clean multi-user workflows and modern UX.",
    detailedOverview:
      "Launching a Software-as-a-Service product requires careful balance between speed to market and sound engineering. We partner with founders to define core MVP scope, design polished product interfaces in Figma, and build multi-user web platforms with clean tenant isolation and extensible APIs.",
    deliverables: [
      "Product scoping & phased MVP-to-v1 roadmap",
      "SaaS dashboard UI/UX design system & onboarding flows",
      "Multi-user workspace, authentication & role architecture",
      "Scalable REST APIs & MongoDB / MySQL data layer",
      "Production deployment setup & iteration support",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "MySQL", "Vercel"],
    businessOutcomes: [
      "Move from concept to a launch-ready product with clear milestones",
      "Present a trustworthy, enterprise-grade interface to early adopters",
      "Build on a clean TypeScript foundation that investors and teams trust",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    iconName: "Palette",
    tagline: "Clarity-driven product interfaces designed for usability, trust, and brand consistency.",
    description:
      "We design intuitive user journeys, wireframes, design systems, and high-fidelity web and application interfaces in Figma before engineering begins.",
    detailedOverview:
      "Thoughtful design reduces engineering rework and drives higher user adoption. At HDS, we map user flows, establish clear visual hierarchy, build reusable component libraries in Figma, and design responsive layouts that translate cleanly into production Tailwind CSS and React code.",
    deliverables: [
      "User flow mapping & low-fidelity wireframes",
      "High-fidelity responsive UI mockups in Figma",
      "Reusable design tokens, typography & component guidelines",
      "Interactive clickable prototypes for stakeholder validation",
      "Developer-ready handoff aligned with Tailwind CSS",
    ],
    technologies: ["Figma", "Tailwind CSS", "HTML", "CSS", "React"],
    businessOutcomes: [
      "Increase user clarity and reduce onboarding friction",
      "Maintain visual consistency across every product screen",
      "Validate product usability early before full development spend",
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce Development",
    shortTitle: "E-Commerce",
    iconName: "ShoppingBag",
    tagline: "Fast, conversion-focused digital storefronts and custom commerce platforms.",
    description:
      "We build modern e-commerce websites and custom ordering portals featuring intuitive product discovery, responsive carts, and structured inventory workflows.",
    detailedOverview:
      "Digital commerce succeeds on speed, trust, and frictionless checkout journeys. We engineer sleek product catalogs, smart filtering experiences, order management dashboards, and RESTful backend integrations tailored to B2C brands and B2B wholesale portals alike.",
    deliverables: [
      "Responsive storefront UI with fast catalog filtering & search",
      "Product, inventory & order management database schemas",
      "Custom cart, checkout & customer account workflows",
      "Admin portal for catalog updates & order fulfillment tracking",
      "SEO-friendly product pages & mobile optimization",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "MongoDB"],
    businessOutcomes: [
      "Deliver fast mobile shopping experiences that minimize drop-off",
      "Streamline catalog and order operations from a unified backend",
      "Customize commerce workflows beyond rigid storefront templates",
    ],
  },
  {
    slug: "api-backend-development",
    title: "API & Backend Development",
    shortTitle: "API & Backend",
    iconName: "Server",
    tagline: "Clean, reliable server architectures, REST APIs, and database engineering.",
    description:
      "We engineer secure Node.js and Express.js backends, well-documented REST APIs, and optimized MongoDB or MySQL data layers.",
    detailedOverview:
      "A reliable user experience depends on resilient backend engineering. HDS designs clean server architectures with strict schema validation, predictable JSON contracts, thorough Postman test collections, and thoughtfully indexed MongoDB or MySQL databases.",
    deliverables: [
      "RESTful API design & structured endpoint implementation",
      "Input validation, error handling & security middleware",
      "MongoDB or MySQL schema modeling & query optimization",
      "Third-party service & email/webhook integrations",
      "Verified Postman collections & endpoint documentation",
    ],
    technologies: ["Node.js", "Express.js", "REST APIs", "TypeScript", "MongoDB", "MySQL", "Postman"],
    businessOutcomes: [
      "Ensure predictable, fast data exchange across applications",
      "Protect data integrity with validated schemas and clean error paths",
      "Simplify future integrations with documented API endpoints",
    ],
  },
  {
    slug: "business-automation-solutions",
    title: "Business Automation Solutions",
    shortTitle: "Business Automation",
    iconName: "Workflow",
    tagline: "Digital workflow systems that replace manual bottlenecks with automated precision.",
    description:
      "We build custom workflow portals, automated notification pipelines, and internal tools that save operational hours and reduce human error.",
    detailedOverview:
      "Manual data entry, fragmented approvals, and disconnected status tracking slow down growing organizations. We build tailored business automation tools—connecting web forms, approval dashboards, automated email notifications, and structured database reporting into seamless daily workflows.",
    deliverables: [
      "Operational bottleneck audit & automation workflow design",
      "Custom internal web dashboards & approval queues",
      "Automated email alerts, status triggers & API sync jobs",
      "Structured audit logs & export-ready operational records",
      "Team onboarding documentation & post-launch adjustments",
    ],
    technologies: ["Node.js", "Express.js", "REST APIs", "Next.js", "TypeScript", "MongoDB", "MySQL"],
    businessOutcomes: [
      "Reclaim hours lost to repetitive copy-paste administrative work",
      "Improve response speed across customer and internal approvals",
      "Maintain reliable records across every operational step",
    ],
  },
];
