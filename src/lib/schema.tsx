import { site } from "@/data/site";

/** Renders one or more schema.org objects as JSON-LD. */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const orgId = site.url + "/#organization";
export const websiteId = site.url + "/#website";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": orgId,
  name: site.name,
  alternateName: site.domain,
  url: site.url,
  logo: site.url + "/logo.png",
  description: site.description,
  parentOrganization: { "@type": "Organization", name: site.parent.name, url: site.parent.url },
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", url: site.contactUrl },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  alternateName: site.domain,
  url: site.url,
  inLanguage: "en",
  publisher: { "@id": orgId },
};

export function faqSchema(faqs: { q: string; a: string }[], url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: site.url + it.path })),
  };
}
