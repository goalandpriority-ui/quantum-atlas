import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("adapt-vqe");

export default function Page() {
  const algorithm = getAlgorithmBySlug("adapt-vqe");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
