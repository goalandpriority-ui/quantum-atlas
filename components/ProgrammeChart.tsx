"use client";

import { useState } from "react";
import { programmes } from "@/lib/content/investment";

type Mode = "total" | "perYear";

export default function ProgrammeChart() {
  const [mode, setMode] = useState<Mode>("total");

  const rows = programmes
    .map((p) => ({
      p,
      value: mode === "total" ? p.approxUsdB : p.years ? p.approxUsdB / p.years : null,
    }))
    .filter((r): r is { p: (typeof programmes)[number]; value: number } => r.value !== null)
    .sort((a, b) => b.value - a.value);

  const max = Math.max(...rows.map((r) => r.value));

  return (
    <div className="rounded-2xl border border-line bg-surface p-6">
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Chart mode">
        <button
          onClick={() => setMode("total")}
          className={`px-3 py-1.5 rounded-full text-xs border ${mode === "total" ? "bg-quantum text-white border-quantum" : "border-line text-ink-muted hover:border-quantum"}`}
        >
          Total announced
        </button>
        <button
          onClick={() => setMode("perYear")}
          className={`px-3 py-1.5 rounded-full text-xs border ${mode === "perYear" ? "bg-quantum text-white border-quantum" : "border-line text-ink-muted hover:border-quantum"}`}
        >
          Average per year
        </button>
      </div>
      <ul className="space-y-3">
        {rows.map(({ p, value }) => (
          <li key={p.id}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-ink">
                {p.country}
                {p.confidence === "check" && <span className="ml-2 text-[10px] font-mono text-collapse">verify</span>}
              </span>
              <span className="font-mono text-ink-muted">
                ${value < 1 ? value.toFixed(2) : value.toFixed(1)}B
              </span>
            </div>
            <div className="h-2.5 rounded bg-line">
              <div className="h-2.5 rounded bg-quantum" style={{ width: `${(value / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="text-xs text-ink-soft mt-5 leading-relaxed">
        Approximate US dollars at the time of announcement, rounded. Amounts are announced budgets, not money spent.
        {mode === "perYear" && " Programmes that do not state a length are left out of this view."}
        {" "}Programmes differ in what they include, so treat the comparison as a rough guide.
      </p>
    </div>
  );
}
