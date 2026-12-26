import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-differential-equation-solvers");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-differential-equation-solvers");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
