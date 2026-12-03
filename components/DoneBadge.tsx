"use client";

import { useDone } from "@/lib/progress";

export default function DoneBadge({ slug }: { slug: string }) {
  const done = useDone().has(slug);
  if (!done) return null;
  return (
    <span
      className="absolute right-3 top-3 rounded-full bg-quantum-50 border border-quantum px-2 py-0.5 font-mono text-[11px] text-quantum"
      aria-label="Completed"
    >
      ✓ Done
    </span>
  );
}
