export const services = [
  {
    id: "frontend-development",
    title: "Frontend development with React, Next.js, Angular, and Vue",
    type: "Frontend development",
    description:
      "Build a new application interface or extend an existing product with responsive screens, reusable components, and reliable user flows. I work from supplied designs and design screens and interactions when requirements need more detail.",
    work: [
      "React and Next.js applications, alongside Angular and Vue development",
      "State management, form validation, API integration, and accessibility improvements",
      "Performance optimisation, debugging, unit testing, and code reviews",
    ],
    evidence: "Built the complete frontend for a live appointment-booking application serving multiple clinics.",
    projectHref: "/projects#online-appointment-booking",
    projectLabel: "Appointment booking project",
  },
  {
    id: "full-stack-development",
    title: "Full-stack web application development",
    type: "Full-stack web development",
    description:
      "Take a web application from requirements through interface development, backend APIs, database design, and deployment. I connect the user experience to the data and business rules behind it, including work on existing applications.",
    work: [
      "Next.js applications and Node.js / Express APIs",
      "SQL database schemas, migrations, and API integration",
      "Reporting, data exports, deployment, and production updates",
    ],
    evidence: "Independently built a patient recovery application across the frontend, API routes, Cloudflare D1 schema, migrations, and staff Excel exports.",
    projectHref: "/projects#patient-recovery-app",
    projectLabel: "Patient recovery project",
  },
  {
    id: "saas-architecture",
    title: "SaaS frontend architecture and secure access",
    type: "SaaS frontend architecture",
    description:
      "Structure interfaces for products used by multiple organizations, with clear boundaries around organization switching, permissions, and subscription-based features. I work with backend engineers to define API contracts and implement authentication and session flows.",
    work: [
      "Multi-tenant frontend architecture and organization-specific roles",
      "User invitations, plan-gated features, and multilingual interfaces",
      "OIDC / PKCE integration, Backend-for-Frontend patterns, and secure sessions",
    ],
    evidence: "Built SOAPREVENT's frontend from scratch and continue to own its architecture, with contributions to authentication, session handling, and CRM integration.",
    projectHref: "/projects#soaprevent",
    projectLabel: "SOAPREVENT project",
  },
  {
    id: "website-maintenance",
    title: "Business websites, maintenance, and bug fixes",
    type: "Website development and maintenance",
    description:
      "Build or improve a business website, resolve bugs, and add features to an existing application. I choose an approach suited to the content, maintenance needs, and budget, including Hugo and WordPress when a simpler website is appropriate.",
    work: [
      "Responsive business websites and reusable page layouts",
      "Website migrations, maintenance, and performance improvements",
      "Search-friendly page structure, hosting, and analytics integration",
    ],
    evidence: "Maintained company websites at XLAB and Steampunk.si, migrated xlab.si from WordPress to Hugo, and delivered client websites from requirements to launch.",
    projectHref: "/#experience",
    projectLabel: "Website development experience",
  },
  {
    id: "cloudflare-delivery",
    title: "Cloudflare deployment and delivery workflows",
    type: "Web application deployment",
    description:
      "Deploy web applications to Cloudflare Workers and keep delivery repeatable through version control, CI/CD, and database migrations. I support application releases and production updates as part of the development work.",
    work: [
      "Next.js deployment with OpenNext and Cloudflare Workers",
      "Cloudflare D1 databases, SQL migrations, and Durable Objects integration",
      "GitLab CI/CD, staging and production environments, and release workflows",
    ],
    evidence: "Delivered a multilingual product help centre through GitLab CI to Cloudflare Workers and worked on Cloudflare-hosted healthcare applications.",
    projectHref: "/projects#multilingual-help-centre",
    projectLabel: "Help centre project",
  },
] as const;
