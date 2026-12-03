import { pageMetadata } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { ContactContent } from "./content";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema path="/contact" />
      <ContactContent />
    </>
  );
}
