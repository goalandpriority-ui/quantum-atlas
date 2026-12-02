import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("linear-combination-of-unitaries");

export default function Page() {
  const algorithm = getAlgorithmBySlug("linear-combination-of-unitaries");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
