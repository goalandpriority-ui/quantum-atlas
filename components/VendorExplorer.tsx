"use client";

import { useState } from "react";
import Link from "next/link";

export type VendorRow = {
  slug: string;
  name: string;
  hq: string;
  technology: string;
  funding: string;
  kind: "hardware" | "software";
  modality: string;
  modalityLabel: string;
  tags: string[];
  access: string;
  scores: { maturity: number; ecosystem: number; learner: number; enterprise: number };
  chooseIf: string;
  skipIf: string;
  verify: string[];
  strengths: string[];
  challenges: string[];
};

const useFilters = [
  { v: "all", l: "All" },
  { v: "learning", l: "Learning" },
  { v: "research", l: "Research" },
  { v: "high-fidelity", l: "High-fidelity circuits" },
  { v: "optimization", l: "Optimisation" },
  { v: "quantum-ml", l: "Quantum ML" },
  { v: "simulation", l: "Simulation" },
  { v: "enterprise", l: "Enterprise pilot" },
  { v: "on-prem", l: "On-premises" },
  { v: "error-suppression", l: "Error suppression" },
  { v: "algorithms", l: "Algorithm design" },
];

const kinds = [
  { v: "all", l: "Hardware and software" },
  { v: "hardware", l: "Hardware only" },
  { v: "software", l: "Software only" },
];

const rowsDef = [
  ["maturity", "Maturity"],
  ["ecosystem", "Ecosystem"],
  ["learner", "Learner access"],
  ["enterprise", "Enterprise readiness"],
] as const;

function Dots({ n }: { n: number }) {
  return (
    <span aria-label={`${n} out of 5`} className="font-mono text-xs tracking-widest">
      <span className="text-quantum">{"●".repeat(n)}</span>
      <span className="text-line">{"●".repeat(5 - n)}</span>
    </span>
  );
}

export default function VendorExplorer({ rows }: { rows: VendorRow[] }) {
  const [use, setUse] = useState("all");
  const [kind, setKind] = useState("all");
  const [picked, setPicked] = useState<string[]>([]);

  const list = rows.filter(
    (r) => (use === "all" || r.tags.includes(use)) && (kind === "all" || r.kind === kind)
  );
  const compare = rows.filter((r) => picked.includes(r.slug));

  const toggle = (slug: string) =>
    setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : p.length >= 3 ? p : [...p, slug]));

  const chip = (a: boolean) =>
    `px-3 py-1.5 rounded-full text-xs border ${a ? "bg-quantum text-white border-quantum" : "border-line text-ink-muted hover:border-quantum"}`;

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Filter by use case">
        {useFilters.map((f) => (
          <button key={f.v} className={chip(use === f.v)} onClick={() => setUse(f.v)}>{f.l}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter by type">
        {kinds.map((f) => (
          <button key={f.v} className={chip(kind === f.v)} onClick={() => setKind(f.v)}>{f.l}</button>
        ))}
      </div>
      <p className="text-xs text-ink-soft mb-4" aria-live="polite">
        {list.length} of {rows.length} vendors. Tick up to three to compare side by side.
      </p>

      {compare.length >= 2 && (
        <div className="rounded-2xl border border-quantum bg-quantum-50 p-5 mb-8 overflow-x-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif text-lg font-semibold text-ink">Side by side</h3>
            <button className="text-xs text-quantum hover:underline" onClick={() => setPicked([])}>Clear</button>
          </div>
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="text-left">
                <th className="py-2 pr-3 w-36"></th>
                {compare.map((c) => (<th key={c.slug} className="py-2 pr-3 font-semibold text-ink">{c.name}</th>))}
              </tr>
            </thead>
            <tbody className="align-top text-ink-muted">
              <tr className="border-t border-line"><td className="py-2 pr-3 text-xs font-mono">Technology</td>{compare.map((c) => (<td key={c.slug} className="py-2 pr-3">{c.modalityLabel}</td>))}</tr>
              <tr className="border-t border-line"><td className="py-2 pr-3 text-xs font-mono">Based in</td>{compare.map((c) => (<td key={c.slug} className="py-2 pr-3">{c.hq.split("(")[0].trim()}</td>))}</tr>
              <tr className="border-t border-line"><td className="py-2 pr-3 text-xs font-mono">Access</td>{compare.map((c) => (<td key={c.slug} className="py-2 pr-3">{c.access}</td>))}</tr>
              {rowsDef.map(([k, l]) => (
                <tr key={k} className="border-t border-line">
                  <td className="py-2 pr-3 text-xs font-mono">{l}</td>
                  {compare.map((c) => (<td key={c.slug} className="py-2 pr-3"><Dots n={c.scores[k]} /></td>))}
                </tr>
              ))}
              <tr className="border-t border-line"><td className="py-2 pr-3 text-xs font-mono">Choose if</td>{compare.map((c) => (<td key={c.slug} className="py-2 pr-3">{c.chooseIf}</td>))}</tr>
              <tr className="border-t border-line"><td className="py-2 pr-3 text-xs font-mono">Skip if</td>{compare.map((c) => (<td key={c.slug} className="py-2 pr-3">{c.skipIf}</td>))}</tr>
              <tr className="border-t border-line"><td className="py-2 pr-3 text-xs font-mono">Funding</td>{compare.map((c) => (<td key={c.slug} className="py-2 pr-3">{c.funding}</td>))}</tr>
            </tbody>
          </table>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-5">
        {list.map((r) => (
          <article key={r.slug} className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-start justify-between gap-3 mb-1">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-quantum">{r.modalityLabel} · {r.kind === "hardware" ? "Hardware" : "Software"}</p>
                <h3 className="font-serif text-xl font-semibold text-ink">{r.name}</h3>
              </div>
              <label className="flex items-center gap-1.5 text-xs text-ink-muted shrink-0 cursor-pointer">
                <input type="checkbox" checked={picked.includes(r.slug)} onChange={() => toggle(r.slug)} disabled={!picked.includes(r.slug) && picked.length >= 3} />
                Compare
              </label>
            </div>
            <p className="text-xs text-ink-soft mb-3">{r.hq}</p>
            <p className="text-sm text-ink-muted leading-relaxed mb-3"><strong className="text-ink">Access:</strong> {r.access}</p>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs mb-4">
              {rowsDef.map(([k, l]) => (
                <div key={k} className="flex items-center justify-between">
                  <dt className="text-ink-muted">{l}</dt>
                  <dd><Dots n={r.scores[k]} /></dd>
                </div>
              ))}
            </dl>

            <p className="text-sm text-ink-muted leading-relaxed mb-1"><strong className="text-ink">Choose if:</strong> {r.chooseIf}</p>
            <p className="text-sm text-ink-muted leading-relaxed mb-3"><strong className="text-ink">Skip if:</strong> {r.skipIf}</p>

            {r.strengths.length > 0 && (
              <div className="mb-3">
                <p className="font-mono text-[11px] uppercase text-quantum mb-1">Strengths</p>
                <ul className="list-disc pl-4 text-xs text-ink-muted space-y-1">
                  {r.strengths.map((s) => (<li key={s}>{s}</li>))}
                </ul>
              </div>
            )}
            {r.challenges.length > 0 && (
              <div className="mb-3">
                <p className="font-mono text-[11px] uppercase text-collapse mb-1">Challenges</p>
                <ul className="list-disc pl-4 text-xs text-ink-muted space-y-1">
                  {r.challenges.map((s) => (<li key={s}>{s}</li>))}
                </ul>
              </div>
            )}
            <div className="mb-4">
              <p className="font-mono text-[11px] uppercase text-ink-soft mb-1">Verify before you commit</p>
              <ul className="list-disc pl-4 text-xs text-ink-muted space-y-1">
                {r.verify.map((s) => (<li key={s}>{s}</li>))}
              </ul>
            </div>
            <p className="text-xs text-ink-soft mb-3">{r.funding}</p>
            <Link href={`/companies/${r.slug}`} className="text-sm text-quantum hover:underline">→ Full {r.name} profile</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
