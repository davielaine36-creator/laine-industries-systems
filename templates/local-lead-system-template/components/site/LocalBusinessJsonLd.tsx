import { business } from "@/config/business";
import { localBusinessJsonLd } from "@/lib/jsonld";

export function LocalBusinessJsonLd() {
  const json = localBusinessJsonLd(business);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
