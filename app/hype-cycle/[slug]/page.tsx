import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  hypeItems,
  phaseInfo,
  categoryLabels,
  HYPE_REVIEWED,
} from "@/lib/content/hypeCycle";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const dynamicParams = false;

export function generateStaticParams() {
  return hypeItems.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = hypeItems.find((i) => i.slug === params.slug);
  if (!item) return {};
  return {
    title: `${item.name}: Hype or Real? | ${SITE_NAME}`,
    description: item.summary,
    alternates: { canonical: `/hype-cycle/${item.slug}` },
  };
}

function Bar({ label, v }: { label: string; v: number }) {
  return (
    <div>
      <p className="text-xs text-ink-muted mb-1">{label}</p>
      <div className="h-2 rounded bg-line">
        <div className="h-2 rounded bg-quantum" style={{ width: `${(v / 5) * 100}%` }} />
      </div>
      <p className="font-mono text-xs mt-1 text-ink">{v}/5</p>
    </div>
  );
}

export default function Page({ params }: { params: { slug: string } }) {
  const idx = hypeItems.findIndex((i) => i.slug === params.slug);
  if (idx < 0) return notFound();
  const item = hypeItems[idx];
  const prev = hypeItems[(idx - 1 + hypeItems.length) % hypeItems.length];
  const next = hypeItems[(idx + 1) % hypeItems.length];
  const sameCat = hypeItems.filter((i) => i.category === item.category && i.slug !== item.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${item.name}: hype or real?`,
    description: item.summary,
    author: { "@type": "Person", name: "Ajithkumar Eswaran" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/hype-cycle/${item.slug}`,
  };

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">
        Hype Cycle Tracker · {categoryLabels[item.category]}
      </p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">{item.name}</h1>
      <p className={`font-mono text-xs uppercase tracking-wide mb-4 ${phaseInfo[item.phase].tone}`}>
        Our placement: {phaseInfo[item.phase].label}
      </p>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-8">{item.summary}</p>

      <div className="grid grid-cols-3 gap-4 max-w-md mb-10">
        <Bar label="Evidence" v={item.scores.evidence} />
        <Bar label="Readiness" v={item.scores.readiness} />
        <Bar label="Hype" v={item.scores.hype} />
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2>Our assessment</h2>
        {item.assessment.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p>
          <strong>What this phase means:</strong> {phaseInfo[item.phase].meaning}
        </p>
      </div>

      <section className="max-w-2xl mt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Claims versus evidence</h2>
        <div className="space-y-3">
          {item.claims.map((c) => (
            <div key={c.claim} className="rounded-xl border border-line bg-surface p-5">
              <p className="text-sm font-semibold text-ink mb-1">Claim: {c.claim}</p>
              <p className="text-sm text-ink-muted leading-relaxed">Evidence: {c.reality}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-2xl mt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">What would change our view</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs uppercase text-quantum mb-1">Would raise confidence</p>
            <p className="text-sm text-ink-muted leading-relaxed">{item.moves.up}</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs uppercase text-collapse mb-1">Would lower confidence</p>
            <p className="text-sm text-ink-muted leading-relaxed">{item.moves.down}</p>
          </div>
        </div>
        <p className="text-sm text-ink-muted mt-4">
          <strong>Time horizon:</strong> {item.timeframe}
        </p>
      </section>

      <section className="max-w-2xl mt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="text-sm text-ink-muted space-y-1 list-disc pl-5">
          {item.sources.map((s) => (
            <li key={s.label}>
              {s.url ? (
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">{s.label}</a>
              ) : (
                s.label
              )}
            </li>
          ))}
        </ul>
        <p className="text-xs text-ink-soft mt-3">
          Reviewed {HYPE_REVIEWED}. Placements are our editorial judgement. Read the primary sources and see our{" "}
          <Link href="/editorial-policy" className="text-quantum hover:underline">editorial policy</Link> to request a correction.
        </p>
      </section>

      <div className="max-w-2xl mt-10 rounded-2xl bg-quantum-50 border border-quantum-100 p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-3">Learn more on QuantumAtlas</p>
        <div className="flex flex-col gap-2 text-sm">
          {item.links.map((l) => (
            <Link key={l.href + l.label} href={l.href} className="text-quantum hover:underline">→ {l.label}</Link>
          ))}
        </div>
      </div>

      {sameCat.length > 0 && (
        <section className="max-w-2xl mt-10">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">More in {categoryLabels[item.category]}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {sameCat.map((s) => (
              <Link key={s.slug} href={`/hype-cycle/${s.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
                <p className="text-sm font-medium text-ink">{s.name}</p>
                <p className="text-[11px] font-mono text-ink-soft mt-1">{phaseInfo[s.phase].short}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav className="max-w-2xl mt-10 flex justify-between gap-4 text-sm">
        <Link href={`/hype-cycle/${prev.slug}`} className="text-quantum hover:underline">← {prev.name}</Link>
        <Link href={`/hype-cycle/${next.slug}`} className="text-quantum hover:underline text-right">{next.name} →</Link>
      </nav>
      <div className="mt-8">
        <Link href="/hype-cycle" className="text-quantum hover:underline text-sm">← Back to the hype cycle tracker</Link>
      </div>
    </article>
  );
}
