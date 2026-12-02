import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-anomaly-detection");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-anomaly-detection");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
