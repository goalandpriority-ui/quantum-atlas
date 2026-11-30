"use client";

import { useState } from "react";
import Link from "next/link";

type Row = {
  slug: string;
  label: string;
  stage: "act-now" | "pilot" | "learn" | "watch";
  stageLabel: string;
  verdict: string;
  scores: { fit: number; hardware: number; evidence: number; urgency: number };
};

const stages = [
  { v: "all", l: "All" },
  { v: "act-now", l: "Act now" },
  { v: "pilot", l: "Pilot" },
  { v: "learn", l: "Learn" },
  { v: "watch", l: "Watch" },
] as const;

const sorts = [
  { v: "name", l: "A to Z" },
  { v: "fit", l: "Problem fit" },
  { v: "hardware", l: "Hardware readiness" },
  { v: "evidence", l: "Evidence" },
  { v: "urgency", l: "Cost of waiting" },
] as const;

export default function ReadinessExplorer({ rows }: { rows: Row[] }) {
  const [stage, setStage] = useState<string>("all");
  const [sort, setSort] = useState<string>("name");

  const list = rows
    .filter((r) => stage === "all" || r.stage === stage)
    .sort((a, b) => {
      if (sort === "name") return a.label.localeCompare(b.label);
      const k = sort as "fit" | "hardware" | "evidence" | "urgency";
      return b.scores[k] - a.scores[k] || a.label.localeCompare(b.label);
    });

  const btn = (active: boolean) =>
    `px-3 py-1.5 rounded-full text-xs border ${active ? "bg-quantum text-white border-quantum" : "border-line text-ink-muted hover:border-quantum"}`;

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Filter by stage">
        {stages.map((s) => (
          <button key={s.v} className={btn(stage === s.v)} onClick={() => setStage(s.v)}>{s.l}</button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-6" role="group" aria-label="Sort">
        <span className="text-xs text-ink-muted mr-1">Sort by</span>
        {sorts.map((s) => (
          <button key={s.v} className={btn(sort === s.v)} onClick={() => setSort(s.v)}>{s.l}</button>
        ))}
      </div>
      <p className="text-xs text-ink-soft mb-3" aria-live="polite">{list.length} industries</p>
      <div className="grid md:grid-cols-2 gap-4">
        {list.map((r) => (
          <Link key={r.slug} href={`/industry-readiness/${r.slug}`} className="rounded-xl border border-line bg-surface p-5 hover:border-quantum transition-colors">
            <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">{r.stageLabel}</p>
            <h3 className="font-serif text-lg font-semibold text-ink mb-2">{r.label}</h3>
            <p className="text-sm text-ink-muted leading-relaxed mb-3">{r.verdict}</p>
            <p className="font-mono text-[11px] text-ink-soft">
              Fit {r.scores.fit} · Hardware {r.scores.hardware} · Evidence {r.scores.evidence} · Waiting {r.scores.urgency}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
