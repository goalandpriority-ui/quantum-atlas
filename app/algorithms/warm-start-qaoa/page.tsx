import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("warm-start-qaoa");

export default function Page() {
  const algorithm = getAlgorithmBySlug("warm-start-qaoa");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
