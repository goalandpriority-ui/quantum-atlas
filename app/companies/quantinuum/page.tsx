import CompanyPage from "@/components/CompanyPage";
import { getCompanyBySlug } from "@/lib/content/companies";
import { companyMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = companyMetadata("quantinuum");

export default function Page() {
  const company = getCompanyBySlug("quantinuum");
  if (!company) return notFound();
  return <CompanyPage company={company} />;
}
