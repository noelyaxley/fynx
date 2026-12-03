import { pageMetadata } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { AboutContent } from "./content";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema path="/about" />
      <AboutContent />
    </>
  );
}
