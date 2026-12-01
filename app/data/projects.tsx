import type { FeaturedProject, ProjectItem } from "../types/portfolio";
import { personalProjects } from "./personal-projects";

export const featuredProject: FeaturedProject = {
  name: (
    <>
      SOAPREVENT <i>SaaS platform</i>
    </>
  ),
  label: "SOAMED / 2025 - present",
  description:
    "Own the frontend architecture of a multilingual, multi-tenant B2B SaaS platform for occupational health, used by multiple organizations. Built organization switching, role-based user invitations, plan-gated features, employee and examination workflows, reports, and an admin onboarding flow in Slovenian, English, and Croatian.\n\nWorked on OIDC authentication and the Backend-for-Frontend that keeps tokens server-side in Cloudflare Durable Objects while the browser holds an HttpOnly session cookie. Built the original OIDC integration and middleware route protection, contributed authentication fixes and local-development session handling, and added a server-side CRM gateway.",
  note: "// Frontend architecture / Authentication / Tenant-aware access",
  icon: "shield-lock",
  tags: [
    "Next.js",
    "React",
    "TypeScript",
    "Redux Toolkit",
    "RTK Query",
    "Tailwind CSS",
    "daisyUI",
    "SCSS Modules",
    "next-intl (SL / EN / HR)",
    "Cloudflare Workers",
    "Durable Objects",
    "OIDC / PKCE",
    "Backend-for-Frontend",
    "ECharts",
    "FullCalendar",
    "PDF viewer",
    "CRM integration",
    "Role-based invitations",
  ],
};

export const projects: ProjectItem[] = [
  {
    icon: "building-hospital",
    type: "SOAMED / Hospital project / 2025",
    name: "Patient Recovery App",
    description:
      "Designed and built a mobile-first, full-stack patient recovery application from scratch, owning the frontend, API routes, Cloudflare D1 database schema, and versioned SQL migrations. Delivered care guidance, exercise videos, medical-device information, config-driven PROM and PREM questionnaires, page ratings, and browser-generated Excel exports for staff. Implemented Basic Auth and separate download-key protection, with staging and production databases.",
    note: "// Full-stack ownership / PROM & PREM questionnaires / Staff Excel exports",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Bootstrap",
      "Sass Modules",
      "Cloudflare D1",
      "Kysely",
      "API routes",
      "SQL migrations",
      "Config-driven forms",
      "SheetJS / Excel export",
      "Basic Auth",
      "Cloudflare Workers",
      "OpenNext",
      "GitLab CI/CD",
    ],
  },
  {
    icon: "calendar-event",
    type: "SOAMED / Multi-clinic product / 2026",
    name: "Online Appointment Booking",
    description:
      "Built the complete frontend of a booking app serving multiple clinics from one deployment. Patients choose a service, location, and time before entering their details. Integrated the booking REST APIs through typed fetch services and custom hooks, with Zustand managing application state. Built a custom date picker and countdown for server-held slots, surfaced backend validation errors beside the relevant fields, and wrote unit tests across files with Vitest.",
    note: "// Multi-step flow / Slot locking / Multiple clinics",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Zustand",
      "Tailwind CSS",
      "daisyUI",
      "SCSS Modules",
      "Vitest",
      "Unit testing",
      "REST API integration",
      "Custom date picker",
      "Slot countdown",
      "Cloudflare Workers",
    ],
  },
  {
    icon: "book",
    type: "SOAMED / Product documentation / 2026",
    name: "Multilingual Help Centre",
    description:
      "Built a product guide in Slovenian, English, and Croatian. Typed content dictionaries keep content separate from layout, with generated navigation, an expandable sidebar, breadcrumbs, and an on-page table of contents. Language preferences persist in the browser and update the document language. Pages are statically generated and deployed through GitLab CI to Cloudflare Workers. Added product-entry access restrictions and noindex directives to keep the guide out of search results.",
    note: "// Ten pages / Three languages / Typed content model",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Static generation",
      "i18n (SL / EN / HR)",
      "Typed content blocks",
      "CSS variables",
      "GitLab CI/CD",
      "Cloudflare Workers",
      "OpenNext",
      "Generated navigation",
      "Access restriction",
    ],
  },
  // {
  //   "icon": "browser",
  //   "type": "XLAB / Company websites",
  //   "name": "Company Website Frontends",
  //   "description": "Implemented and maintained two company website frontends in Hugo. Worked directly with the design team, turned approved designs into responsive pages, improved performance, and deployed releases through GitLab CI/CD.",
  //   "note": "// Frontend implementation / Design collaboration",
  //   "tags": [
  //     "Hugo",
  //     "Go templates",
  //     "SCSS",
  //     "GitLab CI/CD"
  //   ]
  // },
  // {
  //   "icon": "building-bank",
  //   "type": "XLAB / Public-sector project",
  //   "name": "National Government Portal",
  //   "description": "Added features to an existing Slovenian government portal using Angular. Contributed frontend development to a service used by public-sector institutions, businesses, and individuals.",
  //   "note": "// Angular feature development / Existing platform",
  //   "tags": [
  //     "Angular",
  //     "TypeScript",
  //     "SCSS"
  //   ]
  // },
  // {
  //   "icon": "users",
  //   "type": "XLAB / B2B platform",
  //   "name": "B2B Platform Features",
  //   "description": "Built new pages and features and integrated backend APIs for a B2B platform. Worked in a team of three engineers, contributing to the Vue frontend.",
  //   "note": "// Team contribution / Pages and API integration",
  //   "tags": [
  //     "Vue",
  //     "JavaScript",
  //     "REST APIs",
  //     "SCSS"
  //   ]
  // },
  // {
  //   "icon": "device-desktop-code",
  //   "type": "XLAB / Technology client project",
  //   "name": "React Application Frontend",
  //   "description": "Independently built the complete frontend of a technology client project serving customers in Germany, translating requirements into a React interface.",
  //   "note": "// Independent frontend delivery",
  //   "tags": [
  //     "React",
  //     "JavaScript",
  //     "SCSS"
  //   ]
  // },
  // {
  //   "icon": "shield-lock",
  //   "type": "XLAB / EU research project",
  //   "name": "Privacy-focused Data Platform",
  //   "description": "Contributed to the frontend of an EU Horizon 2020 research platform for privacy-preserving personal data sharing. Worked within the research team on the application interface.",
  //   "note": "// Frontend contribution / EU research",
  //   "tags": [
  //     "Frontend development",
  //     "Data sharing",
  //     "Privacy"
  //   ]
  // },
  ...personalProjects,
];
