import { pageMetadata } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { HowItWorksContent } from "./content";

export const metadata = pageMetadata("/how-it-works");

export default function HowItWorksPage() {
  return (
    <>
      <BreadcrumbSchema path="/how-it-works" />
      <HowItWorksContent />
    </>
  );
}
