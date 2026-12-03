import { pageMetadata } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { DeveloperFinanceContent } from "./content";

export const metadata = pageMetadata("/developer-finance");

export default function DeveloperFinancePage() {
  return (
    <>
      <BreadcrumbSchema path="/developer-finance" />
      <DeveloperFinanceContent />
    </>
  );
}
