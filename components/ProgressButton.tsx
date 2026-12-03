"use client";

import { toggleDone, useDone } from "@/lib/progress";

export default function ProgressButton({ slug }: { slug: string }) {
  const done = useDone().has(slug);
  return (
    <div className="mt-10 max-w-2xl rounded-xl border border-line bg-surface p-5 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-ink-muted !mb-0">
        {done
          ? "Marked as done. Your progress is saved in this browser only."
          : "Finished this lesson? Mark it done to track your progress. No login needed; it is saved in this browser."}
      </p>
      <button
        type="button"
        onClick={() => toggleDone(slug)}
        aria-pressed={done}
        className={
          done
            ? "rounded-lg border border-quantum bg-quantum-50 px-4 py-2 text-sm font-medium text-quantum"
            : "rounded-lg bg-quantum px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        }
      >
        {done ? "✓ Done (click to undo)" : "Mark as done"}
      </button>
    </div>
  );
}
