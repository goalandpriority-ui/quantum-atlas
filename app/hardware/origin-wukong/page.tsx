import HardwarePage from "@/components/HardwarePage";
import { getProcessorBySlug } from "@/lib/content/hardware";
import { hardwareMetadata } from "@/lib/pageMeta";
import { notFound } from "next/navigation";

export const metadata = hardwareMetadata("origin-wukong");

export default function Page() {
  const processor = getProcessorBySlug("origin-wukong");
  if (!processor) return notFound();
  return <HardwarePage processor={processor} />;
}
