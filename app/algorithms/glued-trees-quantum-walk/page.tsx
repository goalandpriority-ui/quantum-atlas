import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("glued-trees-quantum-walk");

export default function Page() {
  const algorithm = getAlgorithmBySlug("glued-trees-quantum-walk");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
