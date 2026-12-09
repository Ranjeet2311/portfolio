import type { Metadata } from "next";

export const SITE_URL = "https://www.ranjeet.dev";
export const SITE_NAME = "Ranjeet Kumar";
export const HOME_TITLE = "Frontend & Full-Stack Developer in Ljubljana | Ranjeet Kumar";
export const HOME_DESCRIPTION =
  "Frontend and full-stack development in Ljubljana and remotely across Europe. React, Next.js, SaaS architecture, API integration, and website maintenance.";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = new URL(path, SITE_URL).href;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      url,
    },
    twitter: { card: "summary", title, description },
  };
}
