import HardwarePage from "@/components/HardwarePage";
import { getProcessorBySlug } from "@/lib/content/hardware";
import { hardwareMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = hardwareMetadata("alice-bob-cat-qubit");

export default function Page() {
  const processor = getProcessorBySlug("alice-bob-cat-qubit");
  if (!processor) return notFound();
  return <HardwarePage processor={processor} />;
}
