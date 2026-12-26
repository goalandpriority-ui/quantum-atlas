import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("hallgren-pells-equation");

export default function Page() {
  const algorithm = getAlgorithmBySlug("hallgren-pells-equation");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
