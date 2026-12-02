import IndustryPage from "@/components/IndustryPage";
import { industries } from "@/lib/content/industries";
import { industryMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = industryMetadata("manufacturing");

export default function Page() {
  const industry = industries.find((i) => i.slug === "manufacturing");
  if (!industry) return notFound();
  return <IndustryPage industry={industry} />;
}
