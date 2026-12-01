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
  { label: "Stack", href: "#stack", icon: "code" },
  { label: "Experience", href: "#experience", icon: "briefcase" },
  { label: "Projects", href: "#projects", icon: "folder" },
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
    note: "Own SOAPREVENT's frontend architecture for a multilingual, multi-tenant occupational health platform, including organization switching, role-based invitations, plan-gated features, employee and examination workflows, reports, and admin onboarding. Built the original OIDC integration and route protection, contributed BFF authentication and session updates, and added a server-side CRM gateway. Independently delivered a full-stack patient recovery app, built a multi-clinic booking frontend with 19 unit tests, and created a 10-page help centre in three languages. Maintain project repositories and support releases and production updates.",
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
    role: "Freelance Web Developer | Parental Leave (finished) ",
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
    note: "Built Vue, Angular, and React interfaces in the research team for businesses, public institutions, and European projects. Delivered Hugo website frontends with the design team, improved performance, and deployed approved releases through GitLab CI/CD.",
    tags: [
      "Vue",
      "Angular",
      "React",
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
    dates: "Aug 2015 - Dec 2021",
    companyIcon: "building",
    note: "Independent contractor building websites, online stores, and web apps, mostly for clients in India and the USA. Worked directly with clients from requirements to launch, including hosting, SEO, and Google Analytics.",
    tags: [
      "Client websites",
      "Web applications",
      "Requirements",
      "Frontend",
      "Backend",
      "Database",
      "Launch",
      "Global clients",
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
