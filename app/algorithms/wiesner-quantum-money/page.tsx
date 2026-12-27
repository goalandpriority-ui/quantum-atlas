import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("wiesner-quantum-money");

export default function Page() {
  const algorithm = getAlgorithmBySlug("wiesner-quantum-money");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
