import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("recursive-qaoa");

export default function Page() {
  const algorithm = getAlgorithmBySlug("recursive-qaoa");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
