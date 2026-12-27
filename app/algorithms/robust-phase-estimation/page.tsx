import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("robust-phase-estimation");

export default function Page() {
  const algorithm = getAlgorithmBySlug("robust-phase-estimation");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
