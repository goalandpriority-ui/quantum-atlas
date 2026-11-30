"use client";

import { useMemo, useState } from "react";
import type { LiveJob } from "@/lib/adzuna";

const cats = [
  { key: "all", label: "All" },
  { key: "research", label: "Research" },
  { key: "software", label: "Software" },
  { key: "hardware", label: "Hardware" },
  { key: "internship", label: "Internships" },
];

const catStyles: Record<string, string> = {
  research: "text-quantum bg-quantum-50",
  software: "text-collapse bg-collapse-50",
  hardware: "text-ink bg-paper border border-line",
  internship: "text-ink-muted bg-paper border border-line",
};

function money(n: number, currency: string) {
  try {
    return new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
  } catch {
    return `${n} ${currency}`;
  }
}

function daysAgo(iso: string) {
  const t = Date.parse(iso);
  if (!t) return "";
  const d = Math.max(0, Math.floor((Date.now() - t) / 86400000));
  if (d === 0) return "today";
  if (d === 1) return "1 day ago";
  if (d < 30) return `${d} days ago`;
  return new Date(t).toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric" });
}

export default function JobsLiveList({ jobs, currency }: { jobs: LiveJob[]; currency: string }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("new");
  const [withSalary, setWithSalary] = useState(false);
  const [visible, setVisible] = useState(12);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = jobs.filter((j) => {
      if (cat !== "all" && j.category !== cat) return false;
      if (withSalary && !(j.salaryMin || j.salaryMax)) return false;
      if (needle && !`${j.title} ${j.company} ${j.location} ${j.snippet}`.toLowerCase().includes(needle)) return false;
      return true;
    });
    if (sort === "salary") list = [...list].sort((a, b) => (b.salaryMax ?? 0) - (a.salaryMax ?? 0));
    return list;
  }, [jobs, cat, q, sort, withSalary]);

  return (
    <div>
      <div className="rounded-xl border border-line bg-surface p-4 mb-5">
        <input
          type="search"
          value={q}
          onChange={(e) => { setQ(e.target.value); setVisible(12); }}
          placeholder="Search by title, company or city"
          className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-quantum focus:outline-none mb-3"
          aria-label="Search live jobs"
        />
        <div className="flex flex-wrap gap-2 mb-3">
          {cats.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => { setCat(c.key); setVisible(12); }}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                cat === c.key
                  ? "bg-quantum text-white border-quantum"
                  : "bg-surface text-ink-muted border-line hover:border-quantum hover:text-quantum"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-ink-muted">
          <label className="flex items-center gap-2">
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-line bg-surface px-2 py-1 text-sm text-ink">
              <option value="new">Newest</option>
              <option value="salary">Highest listed salary</option>
            </select>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={withSalary} onChange={(e) => setWithSalary(e.target.checked)} className="h-4 w-4 accent-[#3454d1]" />
            <span>Only with salary</span>
          </label>
          <span aria-live="polite">{rows.length} shown</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {rows.slice(0, visible).map((j) => (
          <a
            key={j.id}
            href={j.url}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="block rounded-xl border border-line bg-surface p-5 hover:border-quantum transition-colors"
          >
            <span className={`inline-block font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-1 mb-2 ${catStyles[j.category]}`}>
              {j.category}
            </span>
            <h3 className="font-serif text-lg font-semibold text-ink leading-snug mb-1">{j.title}</h3>
            <p className="text-sm text-quantum font-medium">{j.company}</p>
            <p className="text-xs text-ink-soft mb-2">
              {j.location}
              {j.created ? ` · ${daysAgo(j.created)}` : ""}
              {j.contractType ? ` · ${j.contractType.replace(/_/g, " ")}` : ""}
            </p>
            <p className="text-sm text-ink-muted leading-relaxed mb-2">{j.snippet}</p>
            {(j.salaryMin || j.salaryMax) && (
              <p className="text-xs font-mono text-ink-soft">
                {j.salaryMin && j.salaryMax && j.salaryMin !== j.salaryMax
                  ? `${money(j.salaryMin, currency)} to ${money(j.salaryMax, currency)}`
                  : money((j.salaryMax ?? j.salaryMin) as number, currency)}
                {j.salaryPredicted ? " (estimated by the job board, not stated by the employer)" : ""}
              </p>
            )}
          </a>
        ))}
      </div>
      {rows.length === 0 && <p className="text-ink-muted text-sm py-6">No openings match these filters. Try clearing them.</p>}
      {visible < rows.length && (
        <div className="text-center mt-6">
          <button type="button" onClick={() => setVisible((v) => v + 12)} className="px-5 py-2 rounded-full border border-quantum text-quantum text-sm font-medium hover:bg-quantum-50">
            Show more
          </button>
        </div>
      )}
    </div>
  );
}
