import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("swap-test");

export default function Page() {
  const algorithm = getAlgorithmBySlug("swap-test");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
