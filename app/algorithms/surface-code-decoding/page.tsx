import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("surface-code-decoding");

export default function Page() {
  const algorithm = getAlgorithmBySlug("surface-code-decoding");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
