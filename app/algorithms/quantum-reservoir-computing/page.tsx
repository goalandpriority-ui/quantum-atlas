import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("quantum-reservoir-computing");

export default function Page() {
  const algorithm = getAlgorithmBySlug("quantum-reservoir-computing");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
