import Link from "next/link";
import { Footer } from "../components/Footer";
import { services } from "../data/services";
import { SITE_NAME, SITE_URL, pageMetadata } from "../lib/seo";
import styles from "./page.module.scss";

const title = "Web Development Services in Ljubljana | Ranjeet Kumar";
const description =
  "Frontend and full-stack web development, SaaS architecture, website maintenance, and Cloudflare deployment. Based in Ljubljana, working remotely across Europe.";

export const metadata = pageMetadata(title, description, "/services");

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/services#page`,
      name: title,
      description,
      url: `${SITE_URL}/services`,
      mainEntity: services.map((service) => ({
        "@id": `${SITE_URL}/services#${service.id}`,
      })),
    },
    ...services.map((service) => ({
      "@type": "Service",
      "@id": `${SITE_URL}/services#${service.id}`,
      name: service.title,
      serviceType: service.type,
      description: service.description,
      url: `${SITE_URL}/services#${service.id}`,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: ["Slovenia", "Europe"],
    })),
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main className={styles.page}>
        <header className={styles.navigation}>
          <Link className={styles.brand} href="/">ranjeet.dev</Link>
          <nav aria-label="Services page navigation">
            <Link href="/">Portfolio</Link>
            <Link href="/projects">Projects</Link>
          </nav>
        </header>

        <section className={styles.intro}>
          <p className={styles.eyebrow}>Ranjeet Kumar / Ljubljana, Slovenia</p>
          <h1>Frontend and full-stack <i>web development services</i></h1>
          <p>
            I help businesses build web applications, extend existing products,
            and solve engineering problems across interfaces, APIs, and databases.
            I bring 10+ years of experience, with a focus on frontend architecture
            and responsibility for getting working software into production.
          </p>
          <p>
            Based in Ljubljana, I work remotely with clients and engineering teams
            across Europe. My work ranges from business websites and targeted fixes
            to multilingual SaaS platforms and full-stack applications.
          </p>
          <nav className={styles.topics} aria-label="Development services">
            {services.map((service) => (
              <a href={`#${service.id}`} key={service.id}>{service.type}</a>
            ))}
          </nav>
        </section>

        <div className={styles.services}>
          {services.map((service) => (
            <section className={styles.service} id={service.id} key={service.id}>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <ul>
                {service.work.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className={styles.evidence}>
                <h3>Relevant experience</h3>
                <p>{service.evidence}</p>
                <Link href={service.projectHref}>{service.projectLabel}</Link>
              </div>
            </section>
          ))}
        </div>

        <section className={styles.process}>
          <h2>How I approach the work</h2>
          <p>
            I start by clarifying the problem, the users, and the constraints.
            From there, I define a manageable scope and choose a technical approach
            that fits the existing product and budget. I work with designers,
            stakeholders, and backend engineers through implementation, testing,
            and release.
          </p>
          <p>
            For examples of what I have delivered, explore my <Link href="/projects">software projects</Link>.
            You can also read about my <Link href="/#experience">engineering experience</Link> or
            find my details in the <Link href="/#contact">contact section</Link>.
          </p>
        </section>
      </main>
      <Footer year={new Date().getUTCFullYear()} />
    </>
  );
}
