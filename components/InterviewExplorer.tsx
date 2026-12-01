"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type ExplorerItem = {
  q: string;
  a: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  follow?: string;
  mistake?: string;
  links?: { href: string; label: string }[];
  topic: string;
  topicTitle: string;
};

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"] as const;

export default function InterviewExplorer({ items, topics }: { items: ExplorerItem[]; topics: { slug: string; title: string }[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("All");
  const [topic, setTopic] = useState("all");
  const [practice, setPractice] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);

  const filtered = useMemo(() => {
    const s = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (level === "All" || i.level === level) &&
        (topic === "all" || i.topic === topic) &&
        (s === "" || i.q.toLowerCase().includes(s) || i.a.toLowerCase().includes(s))
    );
  }, [items, query, level, topic]);

  const current = practice !== null && filtered.length > 0 ? filtered[practice % filtered.length] : null;

  function randomQuestion() {
    if (filtered.length === 0) return;
    setPractice(Math.floor(Math.random() * filtered.length));
    setReveal(false);
  }

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1 text-xs ${active ? "border-quantum bg-quantum-50 text-quantum" : "border-line text-ink-muted hover:border-quantum"}`;

  return (
    <div>
      <div className="rounded-xl border border-line bg-surface p-4 mb-5">
        <label htmlFor="iq-search" className="block text-xs font-mono uppercase tracking-widest text-ink-soft mb-2">Search all questions</label>
        <input
          id="iq-search"
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPractice(null); }}
          placeholder="Try: Grover, T gate, surface code, BB84"
          className="w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink"
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by level">
          {LEVELS.map((l) => (
            <button key={l} type="button" onClick={() => { setLevel(l); setPractice(null); }} className={chip(level === l)} aria-pressed={level === l}>{l}</button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          <button type="button" onClick={() => { setTopic("all"); setPractice(null); }} className={chip(topic === "all")} aria-pressed={topic === "all"}>All topics</button>
          {topics.map((t) => (
            <button key={t.slug} type="button" onClick={() => { setTopic(t.slug); setPractice(null); }} className={chip(topic === t.slug)} aria-pressed={topic === t.slug}>{t.title}</button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={randomQuestion} className="rounded-lg bg-quantum px-4 py-2 text-sm font-medium text-white">Practice: random question</button>
          <span className="text-xs text-ink-soft">{filtered.length} of {items.length} questions shown</span>
        </div>
      </div>

      {current && (
        <div className="rounded-xl border border-quantum bg-quantum-50 p-5 mb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">{current.topicTitle} · {current.level}</p>
          <p className="font-serif text-lg font-semibold text-ink mb-3">{current.q}</p>
          {reveal ? (
            <p className="text-sm text-ink-muted leading-relaxed mb-3">{current.a}</p>
          ) : (
            <p className="text-sm text-ink-soft mb-3">Answer out loud first, then reveal the model answer.</p>
          )}
          <div className="flex gap-3">
            <button type="button" onClick={() => setReveal((r) => !r)} className="rounded-lg border border-quantum px-3 py-1.5 text-sm text-quantum">{reveal ? "Hide answer" : "Reveal answer"}</button>
            <button type="button" onClick={randomQuestion} className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink-muted">Next random</button>
          </div>
        </div>
      )}

      {filtered.length === 0 && <p className="text-sm text-ink-muted">No questions match. Clear a filter or try another word.</p>}

      <ul className="space-y-3">
        {filtered.map((i) => (
          <li key={i.topic + i.q}>
            <details className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm font-medium text-ink">
                {i.q}
                <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-ink-soft">{i.level} · {i.topicTitle}</span>
              </summary>
              <div className="mt-3 text-sm text-ink-muted leading-relaxed space-y-2">
                <p>{i.a}</p>
                {i.follow && <p><span className="font-medium text-ink">Likely follow-up:</span> {i.follow}</p>}
                {i.mistake && <p><span className="font-medium text-collapse">Common mistake:</span> {i.mistake}</p>}
                {i.links && i.links.length > 0 && (
                  <p>
                    <span className="font-medium text-ink">Go deeper:</span>{" "}
                    {i.links.map((l, n) => (
                      <span key={l.href}>{n > 0 && " · "}<Link href={l.href} className="text-quantum underline">{l.label}</Link></span>
                    ))}
                  </p>
                )}
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
