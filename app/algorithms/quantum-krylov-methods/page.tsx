import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-krylov-methods");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-krylov-methods");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
