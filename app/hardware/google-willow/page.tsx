import HardwarePage from "@/components/HardwarePage";
import { getProcessorBySlug } from "@/lib/content/hardware";
import { hardwareMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = hardwareMetadata("google-willow");

export default function Page() {
  const processor = getProcessorBySlug("google-willow");
  if (!processor) return notFound();
  return <HardwarePage processor={processor} />;
}
