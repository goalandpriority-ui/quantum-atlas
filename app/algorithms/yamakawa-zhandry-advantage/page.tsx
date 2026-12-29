import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("yamakawa-zhandry-advantage");

export default function Page() {
  const algorithm = getAlgorithmBySlug("yamakawa-zhandry-advantage");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
