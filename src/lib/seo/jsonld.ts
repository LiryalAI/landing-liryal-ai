import { COMPANY } from "@/content/company";
import { WHATSAPP_E164 } from "@/lib/whatsapp";

import { BRAND_NAME, DEFAULT_DESCRIPTION, SITE_URL } from "./constants";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: BRAND_NAME,
    alternateName: `${BRAND_NAME} AI`,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/liryal-logo.png` },
    description: DEFAULT_DESCRIPTION,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_E164}`,
      contactType: "sales",
      availableLanguage: ["es", "en"],
    },
    sameAs: [COMPANY.social.linkedin],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: BRAND_NAME,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "es",
    publisher: { "@id": ORG_ID },
  };
}

export function serviceJsonLd({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    provider: { "@id": ORG_ID, "@type": "Organization", name: BRAND_NAME, url: SITE_URL },
    url: `${SITE_URL}${url}`,
  };
}

export function softwareProductJsonLd({
  name,
  description,
  url,
  category,
  image,
}: {
  name: string;
  description: string;
  url: string;
  category: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory: category,
    operatingSystem: "Web",
    url: `${SITE_URL}${url}`,
    ...(image ? { image: `${SITE_URL}${image}` } : {}),
    publisher: { "@id": ORG_ID, "@type": "Organization", name: BRAND_NAME, url: SITE_URL },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
