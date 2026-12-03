import { pageMetadata } from "@/lib/site";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { PrefabHomeFinanceContent } from "./content";

export const metadata = pageMetadata("/prefab-home-finance");

export default function PrefabHomeFinancePage() {
  return (
    <>
      <BreadcrumbSchema path="/prefab-home-finance" />
      <PrefabHomeFinanceContent />
    </>
  );
}
