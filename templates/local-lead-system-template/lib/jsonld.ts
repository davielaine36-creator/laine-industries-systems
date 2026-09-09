import type { BusinessConfig } from "@/config/business";

/** LocalBusiness / Electrician JSON-LD — verified brief fields only. No place_id. */
export function localBusinessJsonLd(business: BusinessConfig) {
  const node: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    name: business.name,
    telephone: business.phoneTel,
    areaServed: business.serviceArea,
  };

  if (business.email) node.email = business.email;

  if (business.address?.source === "brief") {
    node.address = {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: "US",
    };
  }

  if (business.hoursSpec) {
    node.openingHoursSpecification = business.hoursSpec;
  }

  if (business.proof?.showStars) {
    node.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: String(business.proof.rating),
      reviewCount: String(business.proof.count),
      bestRating: "5",
      description: business.proof.source,
    };
  }

  return node;
}
