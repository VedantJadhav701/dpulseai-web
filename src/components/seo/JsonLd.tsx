import React from "react";
import { siteConfig } from "@/content/site";

/** Renders structured data (schema.org JSON-LD) for search engines. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const ORG_ID = `${siteConfig.url}/#organization`;

/** Organization + WebSite — tells Google who DPULSE AI is, its logo, location and name variants. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "DPULSE AI",
      legalName: siteConfig.legalName,
      alternateName: ["Dpulse AI", "DPulseAi", "DPULSE AI Private Limited", "dpulsai"],
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo-dark.png`,
      description:
        "DPULSE AI is an AI startup from Pune, India, building physical AI robots, AI solutions (RAG, Gen AI, agentic AI) and digital systems for government.",
      email: siteConfig.email.general,
      telephone: siteConfig.phone.replace(/\s/g, ""),
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.state,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.countryCode,
      },
      areaServed: "IN",
      knowsAbout: [
        "Physical AI",
        "Robotics",
        "Agricultural robots",
        "Generative AI",
        "Retrieval-augmented generation",
        "Agentic AI",
        "Government digital systems",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://vidya.dpulsai.com/#app",
      name: "Vidya",
      url: "https://vidya.dpulsai.com",
      description: "AI tutor for Indian students: step-by-step NCERT Maths and Science answers in 11 Indian languages.",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      publisher: { "@id": ORG_ID },
      sameAs: ["https://huggingface.co/vedantjadhav701/Vidya-4B-v1"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: "DPULSE AI",
      publisher: { "@id": ORG_ID },
      inLanguage: "en-IN",
    },
  ],
};

export const orgRef = { "@id": ORG_ID };
