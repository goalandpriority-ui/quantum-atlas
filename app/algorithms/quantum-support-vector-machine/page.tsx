import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-support-vector-machine");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-support-vector-machine");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
