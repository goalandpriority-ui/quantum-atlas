import CompanyPage from "@/components/CompanyPage";
import { getCompanyBySlug } from "@/lib/content/companies";
import { companyMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = companyMetadata("quantum-computing-inc");

export default function Page() {
  const company = getCompanyBySlug("quantum-computing-inc");
  if (!company) return notFound();
  return <CompanyPage company={company} />;
}
