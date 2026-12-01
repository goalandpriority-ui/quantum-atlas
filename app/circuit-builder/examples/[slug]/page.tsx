import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { examples, CIRCUITS_REVIEWED } from "@/lib/content/circuitLibrary";
import { gates } from "@/lib/content/gates";
import { toQiskit, stats } from "@/lib/quantum/sim";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const dynamicParams = false;

export function generateStaticParams() {
  return examples.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const e = examples.find((x) => x.slug === params.slug);
  if (!e) return {};
  return {
    title: `${e.title} | ${SITE_NAME}`,
    description: `${e.summary} Step-by-step explanation, expected result, Qiskit code and exercises.`,
    alternates: { canonical: `/circuit-builder/examples/${e.slug}` },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const idx = examples.findIndex((x) => x.slug === params.slug);
  if (idx < 0) return notFound();
  const e = examples[idx];
  const prev = examples[(idx - 1 + examples.length) % examples.length];
  const next = examples[(idx + 1) % examples.length];
  const info = stats(e.circuit);
  const used = Array.from(new Set(e.circuit.cols.flat().map((o) => o.id)));
  const usedGates = gates.filter((g) => used.includes(g.id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: e.title,
        description: e.summary,
        mainEntityOfPage: `${SITE_URL}/circuit-builder/examples/${e.slug}`,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      {
        "@type": "FAQPage",
        mainEntity: e.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4">
        <Link href="/circuit-builder" className="hover:underline">Circuit Builder</Link> / <Link href="/circuit-builder/examples" className="hover:underline">Examples</Link>
      </nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-2">{e.title}</h1>
      <p className="text-ink-muted mb-1 leading-relaxed">{e.summary}</p>
      <p className="text-xs text-ink-soft mb-6">{e.level} · {e.qubits} qubit{e.qubits === 1 ? "" : "s"} · {info.gates} gates · {info.twoQ} two-qubit · depth {info.depth} · reviewed {CIRCUITS_REVIEWED}</p>

      <Link href={`/circuit-builder?load=${e.slug}`} className="inline-block rounded-lg bg-quantum px-4 py-2 text-sm font-semibold text-white mb-8">Open in the Circuit Builder</Link>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">What is happening</h2>
        {e.explain.map((p, i) => <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{p}</p>)}
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Step by step</h2>
        <ol className="space-y-3">
          {e.steps.map((s, i) => (
            <li key={i} className="rounded-xl border border-line bg-surface p-4">
              <p className="text-sm font-semibold text-ink mb-1">{i + 1}. {s.title}</p>
              <p className="text-sm text-ink-muted leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-8 rounded-2xl border border-quantum bg-quantum-50 p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Expected result</h2>
        <p className="text-sm text-ink-muted leading-relaxed">{e.expected}</p>
        <p className="text-xs text-ink-soft mt-2">Qubit 0 is the leftmost bit. In Qiskit, bitstrings are printed in the reverse order.</p>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Qiskit code</h2>
        <pre className="rounded-lg bg-line/30 p-3 text-xs font-mono overflow-x-auto">{toQiskit(e.circuit)}</pre>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Try this</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{e.tryThis.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      {e.misconceptions && (
        <section className="mb-8">
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">Common misunderstanding</h2>
          {e.misconceptions.map((m) => (
            <div key={m.myth} className="rounded-xl border border-line bg-surface p-4 mb-2">
              <p className="text-sm text-ink"><span className="font-semibold">Myth:</span> {m.myth}</p>
              <p className="text-sm text-ink-muted mt-1"><span className="font-semibold text-ink">Fact:</span> {m.fact}</p>
            </div>
          ))}
        </section>
      )}

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Gates used</h2>
        <div className="flex flex-wrap gap-2">
          {usedGates.map((g) => <Link key={g.slug} href={`/circuit-builder/gates/${g.slug}`} className="rounded-full border border-line px-3 py-1 text-xs hover:border-quantum">{g.symbol} · {g.name}</Link>)}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Related reading</h2>
        <ul className="space-y-1 text-sm">
          {e.links.map((l) => <li key={l.href}><Link href={l.href} className="text-quantum hover:underline">{l.label}</Link></li>)}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-3">Questions</h2>
        {e.faq.map((f) => (
          <div key={f.q} className="mb-3">
            <h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3>
            <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
          </div>
        ))}
      </section>

      <div className="flex justify-between text-sm border-t border-line pt-4">
        <Link href={`/circuit-builder/examples/${prev.slug}`} className="text-quantum hover:underline">← {prev.title.split(":")[0]}</Link>
        <Link href={`/circuit-builder/examples/${next.slug}`} className="text-quantum hover:underline">{next.title.split(":")[0]} →</Link>
      </div>
    </div>
  );
}
