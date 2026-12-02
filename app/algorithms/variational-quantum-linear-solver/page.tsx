import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("variational-quantum-linear-solver");

export default function Page() {
  const algorithm = getAlgorithmBySlug("variational-quantum-linear-solver");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
