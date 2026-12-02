import HardwarePage from "@/components/HardwarePage";
import { getProcessorBySlug } from "@/lib/content/hardware";
import { hardwareMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = hardwareMetadata("diraq-core1");

export default function Page() {
  const processor = getProcessorBySlug("diraq-core1");
  if (!processor) return notFound();
  return <HardwarePage processor={processor} />;
}
