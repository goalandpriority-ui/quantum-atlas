import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-imaginary-time-evolution");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-imaginary-time-evolution");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
