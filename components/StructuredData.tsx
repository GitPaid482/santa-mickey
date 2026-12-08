import { site } from "@/lib/site";
import { siteUrl } from "@/lib/siteUrl";

// Only facts that live in lib/site.ts go in here. No ratings, prices, address or hours
// until Mickey gives real ones.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EntertainmentBusiness",
  name: site.name,
  url: siteUrl,
  email: site.email,
  areaServed: site.area,
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
