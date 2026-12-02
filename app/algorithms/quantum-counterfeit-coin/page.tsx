import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-counterfeit-coin");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-counterfeit-coin");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
