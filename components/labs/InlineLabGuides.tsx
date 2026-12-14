import type { ReactNode } from "react";
import Link from "next/link";
import type { Reference } from "@/lib/content/gatesGuide";

// Renders every guide of a lab on the lab's own page, one after another,
// each with an #anchor that matches its old URL slug. Used where a lab's
// separate guide pages were merged into the lab page (Dec 2026).

export type LabGuideCode = { title: string; code: string; note?: string };

export type LabGuideSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: string;
  code?: LabGuideCode[];
};

export type LabGuide = {
  slug: string;
  title: string;
  summary: string;
  sections: LabGuideSection[];
  faq: { q: string; a: string }[];
  tryIt?: { label: string; href: string }[];
};

function Code({ title, code, note }: LabGuideCode) {
  return (
    <div className="mb-4">
      <p className="text-xs font-semibold text-ink mb-1">{title}</p>
      <pre className="rounded-lg bg-paper border border-line p-4 font-mono text-xs text-ink whitespace-pre overflow-x-auto leading-relaxed">{code}</pre>
      {note && <p className="text-xs text-ink-soft mt-1 leading-relaxed whitespace-pre-line">{note}</p>}
    </div>
  );
}

export function LabGuideContents({ guides }: { guides: LabGuide[] }) {
  return (
    <nav aria-label="Guide contents" className="rounded-2xl border border-line bg-surface p-5 mb-10">
      <p className="text-sm font-semibold text-ink mb-2">In this guide</p>
      <ol className="list-decimal pl-5 grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
        {guides.map((g) => (
          <li key={g.slug}><a href={`#${g.slug}`} className="text-quantum hover:underline">{g.title}</a></li>
        ))}
      </ol>
    </nav>
  );
}

export function InlineLabGuides({ guides, tables = {}, labPath }: { guides: LabGuide[]; tables?: Record<string, ReactNode>; labPath: string }) {
  return (
    <>
      {guides.map((g) => (
        <article key={g.slug} id={g.slug} className="mb-14 scroll-mt-24 max-w-3xl">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-2">{g.title}</h2>
          <p className="text-ink-muted mb-6 leading-relaxed">{g.summary}</p>
          {g.sections.map((s) => (
            <section key={s.h} className="mb-6">
              <h3 className="font-serif text-lg font-semibold text-ink mb-2">{s.h}</h3>
              {s.p?.map((t, i) => <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{t}</p>)}
              {s.formula && <div className="rounded-lg bg-line/30 p-3 mb-3">{s.formula.map((x) => <p key={x} className="font-mono text-sm text-ink">{x}</p>)}</div>}
              {s.list && <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1.5 mb-3">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              {s.table && tables[s.table]}
              {s.code?.map((c) => <Code key={c.title} {...c} />)}
              {s.callout && <p className="rounded-xl border border-quantum bg-quantum-50 p-4 text-sm text-ink-muted">{s.callout}</p>}
            </section>
          ))}
          {g.faq.length > 0 && (
            <div className="mb-4">
              <h3 className="font-serif text-lg font-semibold text-ink mb-2">Questions</h3>
              {g.faq.map((f) => (
                <div key={f.q} className="mb-3">
                  <p className="text-sm font-semibold text-ink mb-1">{f.q}</p>
                  <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          )}
          {g.tryIt && g.tryIt.filter((t) => t.href !== labPath).length > 0 && (
            <p className="text-sm text-ink-muted">
              See also:{" "}
              {g.tryIt.filter((t) => t.href !== labPath).map((t, i, arr) => (
                <span key={t.href + t.label}><Link href={t.href} className="text-quantum hover:underline">{t.label}</Link>{i < arr.length - 1 ? ", " : ""}</span>
              ))}
            </p>
          )}
        </article>
      ))}
    </>
  );
}

export type { Reference };
