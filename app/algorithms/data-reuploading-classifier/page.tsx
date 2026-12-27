import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("data-reuploading-classifier");

export default function Page() {
  const algorithm = getAlgorithmBySlug("data-reuploading-classifier");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
