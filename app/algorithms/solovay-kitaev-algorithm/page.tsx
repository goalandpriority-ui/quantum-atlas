import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("solovay-kitaev-algorithm");

export default function Page() {
  const algorithm = getAlgorithmBySlug("solovay-kitaev-algorithm");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
