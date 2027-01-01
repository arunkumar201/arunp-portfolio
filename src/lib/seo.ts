import type { Metadata } from "next";

import { site } from "@/content/site";

/** Per-page metadata with a canonical URL and matching social tags. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.title }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/opengraph-image"] },
  };
}

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        url: site.url,
        jobTitle: site.role,
        email: `mailto:${site.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
        sameAs: Object.values(site.social),
        knowsAbout: ["AI agents", "Retrieval-augmented generation", "Next.js", "Node.js", "Python", "AWS serverless"],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": `${site.url}/#person` },
      },
    ],
  };
}
