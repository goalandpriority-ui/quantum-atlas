import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("zero-noise-extrapolation");

export default function Page() {
  const algorithm = getAlgorithmBySlug("zero-noise-extrapolation");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
