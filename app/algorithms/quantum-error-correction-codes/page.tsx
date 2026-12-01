import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-error-correction-codes");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-error-correction-codes");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
