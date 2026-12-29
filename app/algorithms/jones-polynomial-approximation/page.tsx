import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("jones-polynomial-approximation");

export default function Page() {
  const algorithm = getAlgorithmBySlug("jones-polynomial-approximation");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
