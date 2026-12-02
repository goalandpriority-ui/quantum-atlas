import HardwarePage from "@/components/HardwarePage";
import { getProcessorBySlug } from "@/lib/content/hardware";
import { hardwareMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = hardwareMetadata("ibm-eagle");

export default function Page() {
  const processor = getProcessorBySlug("ibm-eagle");
  if (!processor) return notFound();
  return <HardwarePage processor={processor} />;
}
