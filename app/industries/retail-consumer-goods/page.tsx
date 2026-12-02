import IndustryPage from "@/components/IndustryPage";
import { industries } from "@/lib/content/industries";
import { industryMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = industryMetadata("retail-consumer-goods");

export default function Page() {
  const industry = industries.find((i) => i.slug === "retail-consumer-goods");
  if (!industry) return notFound();
  return <IndustryPage industry={industry} />;
                                   }
