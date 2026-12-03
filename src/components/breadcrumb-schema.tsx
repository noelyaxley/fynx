import { pages, siteOrigin, type PagePath } from "@/lib/site";
import { JsonLd } from "./json-ld";

export function BreadcrumbSchema({ path }: { path: Exclude<PagePath, "/"> }) {
  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteOrigin}/` },
        { "@type": "ListItem", position: 2, name: pages[path].title, item: `${siteOrigin}${path}` },
      ],
    }} />
  );
}
