import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { frameworks, pairs, CRITERIA, FRAMEWORKS_REVIEWED } from "@/lib/content/frameworks";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { frameworkGuides } from "@/lib/content/frameworkGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const dynamicParams = false;
export function generateStaticParams() { return frameworks.map((f) => ({ slug: f.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const f = frameworks.find((x) => x.slug === params.slug);
  if (!f) return {};
  return {
    title: `${f.name}: Guide, Strengths, Weaknesses and Code`,
    description: `${f.name} by ${f.maker}: what it is, who it is for, install and Bell state code, pitfalls, hardware access and how it compares. ${f.tagline}`,
    alternates: { canonical: `/frameworks/${f.slug}` },
  };
}

function Code({ title, code, note }: { title: string; code: string; note?: string }) {
  return (
    <div className="mb-5">
      <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft mb-1">{title}</p>
      <pre className="rounded-lg bg-paper border border-line p-4 font-mono text-xs text-ink whitespace-pre overflow-x-auto leading-relaxed">{code}</pre>
      {note && <p className="text-xs text-ink-soft mt-1.5">{note}</p>}
    </div>
  );
}

export default function Page({ params }: { params: { slug: string } }) {
  const f = frameworks.find((x) => x.slug === params.slug);
  if (!f) return notFound();
  const idx = frameworks.indexOf(f);
  const prev = frameworks[(idx - 1 + frameworks.length) % frameworks.length];
  const next = frameworks[(idx + 1) % frameworks.length];
  const guide = frameworkGuides[f.slug];
  const myPairs = pairs.filter((p) => p.a === f.slug || p.b === f.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: `${f.name}: guide and comparison`, description: f.tagline, mainEntityOfPage: `${SITE_URL}/frameworks/${f.slug}`, author: { "@type": "Organization", name: SITE_NAME }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: f.faq.map((q) => ({ "@type": "Question", name: q.q, acceptedAnswer: { "@type": "Answer", text: q.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/frameworks" className="hover:underline">Frameworks Compared</Link> / {f.short}</nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-2">{f.name}</h1>
      <p className="text-ink-muted mb-1 leading-relaxed">{f.tagline}</p>
      <p className="text-xs text-ink-soft mb-8">by {f.maker} · {f.language} · {f.difficulty} · {f.license} · reviewed {FRAMEWORKS_REVIEWED}</p>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">What it is</h2>
        {f.overview.map((p) => <p key={p} className="text-sm text-ink-muted leading-relaxed mb-3">{p}</p>)}
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1.5">{f.philosophy.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Core ideas</h2>
        <dl className="grid sm:grid-cols-2 gap-3">{f.concepts.map((c) => <div key={c.term} className="rounded-xl border border-line bg-surface p-3"><dt className="text-sm font-semibold text-ink">{c.term}</dt><dd className="text-xs text-ink-muted mt-1 leading-relaxed">{c.text}</dd></div>)}</dl>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Install and first program</h2>
        <Code title="Install" code={f.install} />
        <Code title="Bell state" code={f.bell} note={f.bellNote} />
        <Code title={f.extraTitle} code={f.extra} note={f.extraNote} />
      </section>

      <section className="mb-8 grid md:grid-cols-2 gap-5">
        <div>
          <h2 className="font-serif text-lg font-semibold text-quantum mb-2">Strengths</h2>
          <ul className="space-y-1.5 text-sm text-ink-muted">{f.strengths.map((s) => <li key={s} className="flex gap-2"><span className="text-quantum shrink-0">→</span>{s}</li>)}</ul>
        </div>
        <div>
          <h2 className="font-serif text-lg font-semibold text-collapse mb-2">Weaknesses</h2>
          <ul className="space-y-1.5 text-sm text-ink-muted">{f.weaknesses.map((s) => <li key={s} className="flex gap-2"><span className="text-collapse shrink-0">→</span>{s}</li>)}</ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Hardware access</h2>
        <p className="text-sm text-ink-muted leading-relaxed">{f.hardware}</p>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Ecosystem</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1.5">{f.ecosystem.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <section className="mb-8 grid md:grid-cols-2 gap-5">
        <div className="rounded-xl border border-line bg-surface p-4"><h2 className="text-sm font-semibold text-ink mb-2">Choose it when</h2><ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{f.bestFor.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="rounded-xl border border-line bg-surface p-4"><h2 className="text-sm font-semibold text-ink mb-2">Look elsewhere when</h2><ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{f.notFor.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Common pitfalls</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1.5">{f.pitfalls.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">A learning path</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-1.5">{f.path.map((x) => <li key={x}>{x}</li>)}</ol>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Ratings</h2>
        <p className="text-xs text-ink-soft mb-2">Editorial ratings from 0 to 3, not benchmarks.</p>
        <table className="w-full text-sm"><tbody>{CRITERIA.map((c) => (
          <tr key={c.id} className="border-t border-line"><td className="py-1.5 pr-3 text-xs text-ink">{c.label}</td><td className="py-1.5 w-32"><div className="h-2 rounded bg-quantum-50"><div className="h-2 rounded bg-quantum" style={{ width: `${(f.scores[c.id] / 3) * 100}%` }} /></div></td><td className="py-1.5 pl-3 font-mono text-xs text-ink-muted">{f.scores[c.id]}</td></tr>
        ))}</tbody></table>
      </section>

      {guide && (
        <section className="mb-8 border-t border-line pt-8">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The full {f.short} guide</h2>
          <p className="text-xs text-ink-soft mb-6">Every example below was run for this page on {guide.testedOn} with {guide.tested}. Each documentation page cited was opened and read.</p>
          <nav className="mb-8 rounded-xl border border-line bg-surface p-4">
            <p className="text-xs font-semibold text-ink mb-2">On this page</p>
            <ol className="list-decimal pl-5 space-y-1 text-sm">{guide.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-quantum hover:underline">{s.heading}</a></li>)}</ol>
          </nav>
          {guide.sections.map((s) => (
            <section key={s.id} id={s.id} className="mb-10 scroll-mt-24">
              <h3 className="font-serif text-xl font-semibold text-ink mb-3">{s.heading}</h3>
              {s.paragraphs.map((p, i) => <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{p}</p>)}
              {s.code?.map((c) => <Code key={c.title} title={c.title} code={c.code} note={c.note} />)}
            </section>
          ))}
          <ReferenceList refs={guide.refs} />
        </section>
      )}

      {myPairs.length > 0 && (
        <section className="mb-8">
          <h2 className="font-serif text-xl font-semibold text-ink mb-2">Compared with others</h2>
          <ul className="space-y-1 text-sm">{myPairs.map((p) => <li key={p.slug}><Link href={`/frameworks/compare#${p.slug}`} className="text-quantum hover:underline">{p.title}</Link></li>)}</ul>
        </section>
      )}

      <section className="mb-8 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Learn more on QuantumAtlas</h2>
        <ul className="space-y-1 text-sm">{f.learn.map((l) => <li key={l.href}><Link href={l.href} className="text-quantum hover:underline">{l.label}</Link></li>)}</ul>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-3">Questions</h2>
        {f.faq.map((q) => <div key={q.q} className="mb-3"><h3 className="text-sm font-semibold text-ink mb-1">{q.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{q.a}</p></div>)}
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Sources</h2>
        <ul className="space-y-1.5 text-xs text-ink-muted">{f.sources.map((s) => <li key={s.label}>{s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">{s.label}</a> : s.label}</li>)}</ul>
        <p className="text-xs text-ink-soft mt-2">Frameworks change often. The official documentation is the final word on versions, devices and prices.</p>
      </section>

      <div className="flex justify-between text-sm border-t border-line pt-4">
        <Link href={`/frameworks/${prev.slug}`} className="text-quantum hover:underline">← {prev.short}</Link>
        <Link href={`/frameworks/${next.slug}`} className="text-quantum hover:underline">{next.short} →</Link>
      </div>
    </div>
  );
}
