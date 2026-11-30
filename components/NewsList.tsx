"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { NewsEntry } from "@/lib/newsFeeds";
import { newsTopics } from "@/lib/content/newsTopics";

const cats = [
  { key: "all", label: "All" },
  { key: "hardware", label: "Hardware" },
  { key: "research", label: "Research" },
  { key: "industry", label: "Industry" },
  { key: "policy", label: "Policy" },
  { key: "security", label: "Security" },
];

const catStyles: Record<string, string> = {
  hardware: "text-quantum bg-quantum-50",
  research: "text-collapse bg-collapse-50",
  industry: "text-ink bg-paper border border-line",
  policy: "text-ink-muted bg-paper border border-line",
  security: "text-collapse bg-collapse-50",
};

function ago(iso: string) {
  const t = Date.parse(iso);
  if (!t) return "";
  const h = Math.floor((Date.now() - t) / 3600000);
  if (h < 1) return "just now";
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 14) return `${d}d ago`;
  return new Date(t).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });
}

export default function NewsList({ items, showFilters = true, pageSize = 14 }: { items: NewsEntry[]; showFilters?: boolean; pageSize?: number }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [visible, setVisible] = useState(pageSize);

  const rows = useMemo(() => {
    const n = q.trim().toLowerCase();
    return items.filter((i) => {
      if (cat !== "all" && i.category !== cat) return false;
      if (n && !`${i.title} ${i.snippet} ${i.source}`.toLowerCase().includes(n)) return false;
      return true;
    });
  }, [items, cat, q]);

  return (
    <div>
      {showFilters && (
        <div className="rounded-xl border border-line bg-surface p-4 mb-5">
          <input
            type="search"
            value={q}
            onChange={(e) => { setQ(e.target.value); setVisible(pageSize); }}
            placeholder="Search headlines, companies or sources"
            aria-label="Search news"
            className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-quantum focus:outline-none mb-3"
          />
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => { setCat(c.key); setVisible(pageSize); }}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  cat === c.key ? "bg-quantum text-white border-quantum" : "bg-surface text-ink-muted border-line hover:border-quantum hover:text-quantum"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-ink-soft mt-3" aria-live="polite">{rows.length} stories</p>
        </div>
      )}

      <ul className="space-y-3">
        {rows.slice(0, visible).map((i) => {
          const topic = i.topics.map((t) => newsTopics.find((x) => x.slug === t)).find(Boolean);
          return (
            <li key={i.id} className="rounded-xl border border-line bg-surface p-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-0.5 ${catStyles[i.category]}`}>
                  {i.kind === "preprint" ? "preprint" : i.category}
                </span>
                <span className="text-xs text-ink-soft">{i.source} · {ago(i.published)}</span>
              </div>
              <a
                href={i.url}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="font-serif text-lg font-semibold text-ink leading-snug hover:text-quantum"
              >
                {i.title}
              </a>
              {i.snippet && <p className="text-sm text-ink-muted leading-relaxed mt-1">{i.snippet}</p>}
              <div className="flex flex-wrap items-center gap-2 mt-2">
                {i.companies.slice(0, 3).map((c) =>
                  c.slug ? (
                    <Link key={c.name} href={`/companies/${c.slug}`} className="text-xs text-quantum border border-line rounded-full px-2 py-0.5 hover:border-quantum">
                      {c.name}
                    </Link>
                  ) : (
                    <span key={c.name} className="text-xs text-ink-soft border border-line rounded-full px-2 py-0.5">{c.name}</span>
                  )
                )}
                {topic && (
                  <Link href={`/news/topic/${topic.slug}`} className="text-xs text-ink-soft hover:text-quantum underline">
                    Background: {topic.title.replace(" news", "")}
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {rows.length === 0 && <p className="text-ink-muted text-sm py-6">No stories match. Try clearing the filters.</p>}
      {visible < rows.length && (
        <div className="text-center mt-6">
          <button type="button" onClick={() => setVisible((v) => v + pageSize)} className="px-5 py-2 rounded-full border border-quantum text-quantum text-sm font-medium hover:bg-quantum-50">
            Show more
          </button>
        </div>
      )}
    </div>
  );
}
