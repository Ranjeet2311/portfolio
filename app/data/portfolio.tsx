import type {
  ContactLink,
  ExperienceItem,
  NavItem,
  StackGroup,
  StatItem,
  StrengthItem,
} from "../types/portfolio";

export const navItems: NavItem[] = [
  { label: "About", href: "#about", icon: "user" },
  { label: "Projects", href: "#projects", icon: "folder" },
  { label: "Stack", href: "#stack", icon: "code" },
  { label: "Experience", href: "#experience", icon: "briefcase" },
  { label: "Blog", href: "#blog", icon: "pencil" },
  { label: "Contact", href: "#contact", icon: "mail" },
];

export const stats: StatItem[] = [
  { icon: "calendar", value: "10", suffix: "+", label: "Years" },
  { icon: "rocket", value: "30", suffix: "+", label: "Projects" },
  { icon: "language", value: "3", label: "Help centre languages" },
  { icon: "layers-subtract", value: "6", suffix: "+", label: "Stacks" },
];

export const strengths: StrengthItem[] = [
  {
    icon: "topology-star-3",
    title: "System design",
    description:
      "Define application boundaries and weigh trade-offs around access, state, and maintainability",
  },
  {
    icon: "layers-subtract",
    title: "Problem decomposition",
    description:
      "Turn complex requirements into clear decisions and manageable implementation steps",
  },
  {
    icon: "device-desktop-code",
    title: "Reliable user flows",
    description:
      "Work through loading states, validation, and failure cases so users can complete their tasks",
  },
  {
    icon: "database",
    title: "Data and access",
    description:
      "Connect data models, authentication, and permissions to the rules of the product",
  },
  {
    icon: "users",
    title: "Team collaboration",
    description:
      "Clarify requirements, explain technical decisions, and work through feedback with the team",
  },
  {
    icon: "rocket",
    title: "End-to-end ownership",
    description:
      "Follow solutions through implementation, testing, deployment, and production support",
  },
];

export const stackGroups: StackGroup[] = [
  {
    icon: "layout",
    label: "Frontend",
    items: [
      { label: "Next.js", level: "high" },
      { label: "React", level: "high" },
      { label: "TypeScript", level: "medium" },
      { label: "Angular", level: "high" },
      { label: "Vue.js", level: "high" },
      { label: "Redux Toolkit / RTK Query" },
      { label: "Zustand" },
      { label: "Tailwind CSS", level: "medium" },
      { label: "Bootstrap", level: "medium" },
      { label: "Material UI" },
      { label: "Hugo / Sass" },
    ],
  },
  {
    icon: "server",
    label: "Backend",
    items: [
      { label: "Node.js / Express.js", level: "high" },
      { label: "Django", level: "high" },
      { label: "TypeScript", level: "high" },
      { label: "REST APIs", level: "medium" },
      { label: "OAuth 2.0 / OIDC / RBAC", level: "medium" },
      // { label: "GraphQL" },
      // { label: "Backend-for-Frontend / PKCE" },
    ],
  },
  {
    icon: "database",
    label: "Data",
    items: [
      { label: "MySQL", level: "high" },
      { label: "MongoDB", level: "high" },
      { label: "SQL / PostgreSQL", level: "high" },
      { label: "Firebase", level: "medium" },
      { label: "Cloudflare D1 / Kysely" },
      { label: "Redis" },
    ],
  },
  {
    icon: "settings",
    label: "DevOps & Tools",
    items: [
      { label: "GitLab / Git", level: "high" },
      { label: "Docker", level: "high" },
      { label: "CI / CD pipelines", level: "medium" },
      { label: "Netlify / Vercel", level: "medium" },
      { label: "Linux / Bash" },
      { label: "Cloudflare Workers / OpenNext" },
      // { label: "Durable Objects" },
      { label: "Vitest / Storybook" },
      { label: "WordPress" },
      { label: "Figma" },
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "2025 - now",
    current: true,
    role: "Lead Frontend Engineer",
    roleIcon: "topology-star-3",
    company: "Gospodar zdravja d.o.o. | Soamed",
    dates: "May 2025 - present · Ljubljana",
    companyIcon: "building",
    note: "Lead frontend architecture and delivery across occupational health and patient-facing products, with ownership from requirements through production updates.",
    highlights: [
      "SOAPREVENT: Built and shipped the frontend from scratch as the sole frontend developer for a live, multilingual, multi-tenant occupational health platform. Employers use it to manage employee referrals, medical exams, certificates, and deadlines.",
      "Own the platform's frontend architecture, including organization switching, user invitations, organization-specific roles and permissions, and subscription-based features. Implemented authentication and authorization with secure session management, and added a server-side CRM gateway.",
      "Patient Recovery App: Independently built and shipped a full-stack hospital application with care guidance, exercise videos, and questionnaires. Built the frontend with Next.js, Bootstrap, and Sass CSS Modules, designed the Cloudflare D1 schema and SQL migrations, and implemented the backend APIs and key-protected staff Excel exports.",
      "Appointment Booking App: Built and shipped the frontend as the sole frontend developer for a live application serving multiple clinics from one deployment. Implemented the multi-step booking flow, held-slot countdowns, field-level validation, and confirmation handling, with Vitest unit tests.",
      "Work directly with the company owner to clarify requirements and turn them into features. Define API contracts with backend engineers so the UI gets the data it needs.",
      "Choose the frontend stack, define codebase structure and coding standards, and establish GitLab commit conventions that keep changes easy to review and history easy to follow.",
      "Implement supplied designs and independently design screens and user flows when needed. Maintain project repositories and support releases and production updates.",
      "Built a 10-page product help centre in Slovenian, English, and Croatian, with typed content dictionaries, generated navigation, static generation, and GitLab CI deployment to Cloudflare Workers.",
    ],
    tags: [
      "Multi-tenant SaaS",
      "Authentication layer",
      "Role-based invitations",
      "CRM integration",
      "Organization switching",
      "Per-organization roles",
      "Plan-based features",
      "Patient recovery app",
      "Online booking",
      "Next.js",
      "TypeScript",
      "Cloudflare Workers",
    ],
  },
  {
    period: "2023 - now",
    current: true,
    role: "Freelance Web Developer",
    roleIcon: "user-check",
    company: "Independent",
    dates: "Dec 2023 - present · Ljubljana",
    companyIcon: "briefcase",
    note: "New web apps, bug fixes, additional features, and small business websites. I work with clients to define the scope and choose a suitable stack, from custom applications to Hugo and WordPress sites.",
    tags: [
      "Full-stack projects",
      "Client discovery",
      "System architecture",
      "Frontend development",
      "Backend development",
      "Database design",
      "Deployment",
      "Production support",
    ],
  },
  {
    period: "2022 - 2023",
    role: "Frontend Developer",
    roleIcon: "layout",
    company: "XLAB",
    dates: "Jun 2022 - Dec 2023 · Ljubljana",
    companyIcon: "building",
    note: "Built frontend applications and maintained company websites within the research team, contributing to commercial, public-sector, and European projects.",
    highlights: [
      "Boot-X: Built the frontend for a Data Space-as-a-Service solution as its sole frontend developer.",
      "XLAB and Steampunk.si: Independently maintained both company websites. Migrated xlab.si from WordPress and PHP templates to Hugo and Go templates, integrating the required APIs.",
      "KRAKEN: Built responsive interfaces for an EU research and innovation project as its sole frontend developer.",
      "NIO: Implemented frontend features and accessibility improvements for Slovenia's National Interoperability Portal as part of a three-engineer team.",
      "B2B platform: Contributed to frontend development as part of a three-engineer team.",
      "Worked in Agile sprints with a project manager, UX/UI designers, and engineers to build responsive interfaces across React, Vue, Angular, and Hugo projects. Improved performance through code splitting and lazy loading, contributed to Django backend development, tested and reviewed code, resolved bugs with QA, and deployed releases through GitLab CI/CD.",
    ],
    tags: [
      "Vue",
      "Angular",
      "React",
      "Hugo",
      "Django",
      "GitLab CI/CD",
      "National projects",
      "European projects",
      "Web applications",
      "Reusable components",
      "Responsive UI",
    ],
  },
  {
    period: "2015 - 2021",
    role: "Web Developer",
    roleIcon: "stack-2",
    company: "Soft Smart Services",
    dates: "Aug 2015 - Dec 2021 · Gurugram, India",
    companyIcon: "building",
    note: "Delivered websites, online stores, and web applications as an independent contractor for clients primarily in India and the USA.",
    highlights: [
      "Built websites and applications using JavaScript, React, PHP, SQL, HTML, CSS, Bootstrap, and jQuery, working across user interfaces, backend functionality, and databases.",
      "Worked directly with clients to clarify requirements, propose website designs, and take projects from planning and implementation through launch.",
      "Handled hosting and deployment, implemented search engine optimisation, and integrated Google Analytics to support clients after launch.",
    ],
    tags: [
      "JavaScript",
      "React",
      "PHP",
      "SQL",
      "HTML / CSS",
      "Bootstrap",
      "jQuery",
      "Client collaboration",
      "Hosting / Deployment",
      "SEO",
      "Google Analytics",
    ],
  },
  {
    period: "2013 - 2014",
    role: "Software Support",
    roleIcon: "headset",
    company: "IN Technologies (P) Ltd",
    dates: "Apr 2013 - Jul 2014 · Gurugram, India",
    companyIcon: "building",
    note: "Software troubleshooting for clients in the US, Canada and the UK.",
    tags: [
      "Software support",
      "Troubleshooting",
      "Issue diagnosis",
      "Client communication",
      "US clients",
      "Canadian clients",
      "UK clients",
    ],
  },
];

export const marqueeItems = [
  "Next.js",
  "Angular",
  "React",
  "Vue.js",
  "TypeScript",
  "Django",
  "Node.js",
  "MongoDB",
  "MySQL",
  "Firebase",
  "Docker",
  "GitLab",
  "Tailwind",
  "OAuth 2.0",
];

export const contactLinks: ContactLink[] = [
  {
    href: "mailto:ranjeetkumar2311@gmail.com",
    icon: "mail",
    label: "Email - opens your mail app",
    value: "ranjeetkumar2311@gmail.com",
  },
  {
    href: "https://www.linkedin.com/in/ranjeet-dev/",
    icon: "brand-linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/ranjeet-dev",
  },
  {
    href: "https://github.com/ranjeet2311",
    icon: "brand-github",
    label: "GitHub",
    value: "github.com/ranjeet2311",
  },
  {
    icon: "map-pin",
    label: "Location",
    value: "Ljubljana, Slovenia / EU",
  },
];
