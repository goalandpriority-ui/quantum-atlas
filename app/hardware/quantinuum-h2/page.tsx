import HardwarePage from "@/components/HardwarePage";
import { getProcessorBySlug } from "@/lib/content/hardware";
import { hardwareMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = hardwareMetadata("quantinuum-h2");

export default function Page() {
  const processor = getProcessorBySlug("quantinuum-h2");
  if (!processor) return notFound();
  return <HardwarePage processor={processor} />;
}
