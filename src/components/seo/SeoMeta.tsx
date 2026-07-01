import { useEffect } from "react";

const TITLE = "L’Étoile | Fine Dining Restaurant in Cape Town";
const DESCRIPTION =
  "Discover L’Étoile, a fine dining restaurant in Cape Town offering a seasonal tasting menu, chef's table atmosphere, and elegant reservations for intimate evenings.";
const CANONICAL = "https://example.com/";

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["Restaurant", "LocalBusiness"],
  name: "L’Étoile",
  image: "https://c.animaapp.com/mqj8sfvyTgjT5x/img/ai_3.png",
  description: DESCRIPTION,
  priceRange: "$$$$",
  telephone: "+27 (21) 555-0148",
  address: {
    "@type": "PostalAddress",
    streetAddress: "18 Bree Street",
    addressLocality: "Cape Town",
    addressRegion: "Western Cape",
    postalCode: "8001",
    addressCountry: "ZA",
  },
  openingHours: ["Tu-Sa 18:00-23:00", "Su 17:00-21:00"],
  url: CANONICAL,
  hasMenu: `${CANONICAL}#menu`,
};

export function SeoMeta() {
  useEffect(() => {
    document.title = TITLE;

    const ensureMeta = (
      selector: string,
      attributes: Record<string, string>,
    ) => {
      let element = document.head.querySelector(selector) as
        | HTMLMetaElement
        | HTMLLinkElement
        | null;
      if (!element) {
        element = document.createElement(
          selector.startsWith("link") ? "link" : "meta",
        ) as HTMLMetaElement | HTMLLinkElement;
        document.head.appendChild(element);
      }
      Object.entries(attributes).forEach(([key, value]) => {
        element?.setAttribute(key, value);
      });
    };

    ensureMeta('meta[name="description"]', {
      name: "description",
      content: DESCRIPTION,
    });
    ensureMeta('meta[property="og:title"]', {
      property: "og:title",
      content: TITLE,
    });
    ensureMeta('meta[property="og:description"]', {
      property: "og:description",
      content: DESCRIPTION,
    });
    ensureMeta('meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });
    ensureMeta('meta[property="og:image"]', {
      property: "og:image",
      content: "https://c.animaapp.com/mqj8sfvyTgjT5x/img/ai_3.png",
    });
    ensureMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    ensureMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: TITLE,
    });
    ensureMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: DESCRIPTION,
    });
    ensureMeta('link[rel="canonical"]', { rel: "canonical", href: CANONICAL });

    let script = document.getElementById(
      "ld-restaurant-schema",
    ) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "ld-restaurant-schema";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, []);

  return null;
}
