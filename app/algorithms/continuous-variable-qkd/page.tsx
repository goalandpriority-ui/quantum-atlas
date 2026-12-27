import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("continuous-variable-qkd");

export default function Page() {
  const algorithm = getAlgorithmBySlug("continuous-variable-qkd");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
