"use client";

import { resetProgress, useDone } from "@/lib/progress";

export default function ProgressSummary({ slugs }: { slugs: string[] }) {
  const done = useDone();
  const total = slugs.length;
  const count = slugs.filter((s) => done.has(s)).length;
  const pct = total === 0 ? 0 : Math.round((count / total) * 100);
  return (
    <div className="mb-10 max-w-2xl rounded-xl border border-line bg-surface p-5">
      <div className="flex items-baseline justify-between gap-3 mb-2">
        <p className="font-semibold text-ink !mb-0">
          Your progress: {count} of {total} lessons done
        </p>
        <span className="font-mono text-xs text-ink-soft">{pct}%</span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-quantum-50"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full bg-quantum" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 text-xs text-ink-soft !mb-0">
        Saved in this browser only; no account needed.
        {count > 0 ? (
          <>
            {" "}
            <button type="button" onClick={resetProgress} className="underline hover:text-ink">
              Reset
            </button>
          </>
        ) : null}
      </p>
    </div>
  );
}
