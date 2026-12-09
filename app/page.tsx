import PortfolioClient from "./portfolio-client";
import { services } from "./data/services";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, SITE_URL, pageMetadata } from "./lib/seo";

export const metadata = pageMetadata(HOME_TITLE, HOME_DESCRIPTION, "/");

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/images/new-logo.png`,
      jobTitle: "Senior Full-Stack Engineer",
      description: HOME_DESCRIPTION,
      knowsAbout: services.map((service) => service.type),
      sameAs: [
        "https://www.linkedin.com/in/ranjeet-dev/",
        "https://github.com/ranjeet2311",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: HOME_TITLE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioClient />
    </>
  );
}
