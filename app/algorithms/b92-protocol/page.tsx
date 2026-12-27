import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("b92-protocol");

export default function Page() {
  const algorithm = getAlgorithmBySlug("b92-protocol");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
