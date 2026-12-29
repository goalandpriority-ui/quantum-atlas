import AlgorithmPage from "@/components/AlgorithmPage";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { algorithmMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = algorithmMetadata("bravyi-gosset-koenig-shallow-circuits");

export default function Page() {
  const algorithm = getAlgorithmBySlug("bravyi-gosset-koenig-shallow-circuits");
  if (!algorithm) return notFound();
  return <AlgorithmPage algorithm={algorithm} />;
}
