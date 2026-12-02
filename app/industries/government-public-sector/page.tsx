import IndustryPage from "@/components/IndustryPage";
import { industries } from "@/lib/content/industries";
import { industryMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = industryMetadata("government-public-sector");

export default function Page() {
  const industry = industries.find((i) => i.slug === "government-public-sector");
  if (!industry) return notFound();
  return <IndustryPage industry={industry} />;
}
