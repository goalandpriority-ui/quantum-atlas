import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-matrix-product-verification");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-matrix-product-verification");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
