import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("iqp-sampling");

export default function Page() {
  const algorithm = getAlgorithmBySlug("iqp-sampling");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
