import type { Metadata } from "next";
import { pageMetadata } from "../lib/seo";
import Link from "next/link";
import { Projects } from "../components/Projects";
import { Icon } from "../components/ui/Icon";
import { featuredProject, projects } from "../data/projects";
import styles from "./page.module.scss";

export const metadata: Metadata = pageMetadata(
  "Web Development & SaaS Projects | Ranjeet Kumar",
  "Explore frontend and full-stack projects by Ranjeet Kumar: multi-tenant SaaS, healthcare apps, booking interfaces, and websites built with React, Next.js, Angular, and Vue.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <main>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          <Icon name="code" /> ranjeet.dev
        </Link>
        <Link href="/#projects">
          <Icon name="arrow-left" /> Back to portfolio
        </Link>
      </header>
      <Projects featured={featuredProject} projects={projects} archive />
    </main>
  );
}
