import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("trotter-suzuki-decomposition");

export default function Page() {
  const algorithm = getAlgorithmBySlug("trotter-suzuki-decomposition");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
