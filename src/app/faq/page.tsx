import { pageMetadata } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { JsonLd } from "@/components/json-ld";
import { faqs } from "./questions";
import { FAQContent } from "./content";

export const metadata = pageMetadata("/faq");

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.flatMap(({ questions }) =>
    questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  ),
};

export default function FAQPage() {
  return (
    <>
      <BreadcrumbSchema path="/faq" />
      <JsonLd data={faqSchema} />
      <FAQContent />
    </>
  );
}
