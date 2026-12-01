import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pairs, getFramework, CRITERIA, FRAMEWORKS_REVIEWED } from "@/lib/content/frameworks";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const dynamicParams = false;
export function generateStaticParams() { return pairs.map((p) => ({ pair: p.slug })); }

export function generateMetadata({ params }: { params: { pair: string } }): Metadata {
  const p = pairs.find((x) => x.slug === params.pair);
  if (!p) return {};
  return { title: `${p.title} | ${SITE_NAME}`, description: p.summary, alternates: { canonical: `/frameworks/compare/${p.slug}` } };
}

export default function Page({ params }: { params: { pair: string } }) {
  const p = pairs.find((x) => x.slug === params.pair);
  if (!p) return notFound();
  const a = getFramework(p.a)!, b = getFramework(p.b)!;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.summary,
    mainEntityOfPage: `${SITE_URL}/frameworks/compare/${p.slug}`,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
  };
  const rows: [string, string, string][] = [
    ["Maker", a.maker, b.maker],
    ["Language", a.language, b.language],
    ["Difficulty", a.difficulty, b.difficulty],
    ["License", a.license, b.license],
    ["Hardware", a.hardware, b.hardware],
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/frameworks" className="hover:underline">Frameworks Compared</Link> / {a.short} vs {b.short}</nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-2">{p.title}</h1>
      <p className="text-xs text-ink-soft mb-8">Reviewed {FRAMEWORKS_REVIEWED}</p>
      <section className="mb-8">{p.intro.map((t) => <p key={t} className="text-sm text-ink-muted leading-relaxed mb-3">{t}</p>)}</section>

      <section className="mb-8 grid md:grid-cols-2 gap-5">
        <div className="rounded-xl border border-line bg-surface p-4"><h2 className="font-serif text-lg font-semibold text-ink mb-2">Choose <Link href={`/frameworks/${a.slug}`} className="text-quantum hover:underline">{a.short}</Link> if</h2><ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{p.chooseA.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="rounded-xl border border-line bg-surface p-4"><h2 className="font-serif text-lg font-semibold text-ink mb-2">Choose <Link href={`/frameworks/${b.slug}`} className="text-quantum hover:underline">{b.short}</Link> if</h2><ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{p.chooseB.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Side by side</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth: 560 }}>
            <thead><tr><th className="py-1 pr-3 text-left text-xs text-ink-soft font-normal"> </th><th className="py-1 pr-3 text-left text-xs text-ink">{a.short}</th><th className="py-1 pr-3 text-left text-xs text-ink">{b.short}</th></tr></thead>
            <tbody>
              {rows.map(([k, x, y]) => <tr key={k} className="border-t border-line align-top"><td className="py-1.5 pr-3 text-xs text-ink-soft">{k}</td><td className="py-1.5 pr-3 text-xs text-ink-muted">{x}</td><td className="py-1.5 pr-3 text-xs text-ink-muted">{y}</td></tr>)}
              {CRITERIA.map((c) => <tr key={c.id} className="border-t border-line"><td className="py-1.5 pr-3 text-xs text-ink-soft">{c.label} (0–3)</td><td className="py-1.5 pr-3 font-mono text-xs text-ink-muted">{a.scores[c.id]}</td><td className="py-1.5 pr-3 font-mono text-xs text-ink-muted">{b.scores[c.id]}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-ink-soft mt-2">Ratings are editorial, not benchmarks.</p>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">The same Bell state</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[a, b].map((f) => (
            <div key={f.slug}><p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft mb-1">{f.short}</p><pre className="rounded-lg bg-paper border border-line p-3 font-mono text-[11px] text-ink whitespace-pre overflow-x-auto leading-relaxed">{f.bell}</pre></div>
          ))}
        </div>
        <p className="text-xs text-ink-soft mt-2">Written from documentation and not executed in this site’s build environment. Check against the versions you install.</p>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Can you use both?</h2>
        <p className="text-sm text-ink-muted leading-relaxed">{p.together}</p>
      </section>

      <section className="mb-8 rounded-xl border border-quantum bg-quantum-50 p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-1">Bottom line</h2>
        <p className="text-sm text-ink-muted leading-relaxed">{p.verdict}</p>
      </section>

      <section className="mb-8 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Related</h2>
        <ul className="space-y-1 text-sm">
          <li><Link href={`/frameworks/${a.slug}`} className="text-quantum hover:underline">Full guide: {a.name}</Link></li>
          <li><Link href={`/frameworks/${b.slug}`} className="text-quantum hover:underline">Full guide: {b.name}</Link></li>
          <li><Link href="/quantum-circuit-converter" className="text-quantum hover:underline">Circuit Converter</Link></li>
          <li><Link href="/frameworks" className="text-quantum hover:underline">All frameworks and the picker</Link></li>
        </ul>
      </section>
      <p className="text-xs text-ink-soft">Other comparisons: {pairs.filter((x) => x.slug !== p.slug).map((x, i) => <span key={x.slug}>{i > 0 ? " · " : ""}<Link href={`/frameworks/compare/${x.slug}`} className="text-quantum hover:underline">{x.title}</Link></span>)}</p>
    </div>
  );
      }
