import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("shors-algorithm");

export default function Page() {
  const algorithm = getAlgorithmBySlug("shors-algorithm");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
