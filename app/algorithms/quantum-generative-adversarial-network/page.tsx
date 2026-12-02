import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-generative-adversarial-network");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-generative-adversarial-network");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
