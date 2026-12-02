import HardwarePage from "@/components/HardwarePage";
import { getProcessorBySlug } from "@/lib/content/hardware";
import { hardwareMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = hardwareMetadata("riken-h60");

export default function Page() {
  const processor = getProcessorBySlug("riken-h60");
  if (!processor) return notFound();
  return <HardwarePage processor={processor} />;
}
