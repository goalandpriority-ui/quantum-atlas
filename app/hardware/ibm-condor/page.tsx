import HardwarePage from "@/components/HardwarePage";
import { getProcessorBySlug } from "@/lib/content/hardware";
import { hardwareMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = hardwareMetadata("ibm-condor");

export default function Page() {
  const processor = getProcessorBySlug("ibm-condor");
  if (!processor) return notFound();
  return <HardwarePage processor={processor} />;
}
