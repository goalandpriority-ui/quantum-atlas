import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { gates, GATES_REVIEWED } from "@/lib/content/gates";
import { examples } from "@/lib/content/circuitLibrary";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const dynamicParams = false;

export function generateStaticParams() {
  return gates.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = gates.find((x) => x.slug === params.slug);
  if (!g) return {};
  return {
    title: `${g.name}: Matrix, Effect and Code | ${SITE_NAME}`,
    description: `${g.oneLine} Matrix, what it does to basis states, identities, uses, and Qiskit and OpenQASM code.`,
    alternates: { canonical: `/circuit-builder/gates/${g.slug}` },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const g = gates.find((x) => x.slug === params.slug);
  if (!g) return notFound();
  const related = g.related.map((s) => gates.find((x) => x.slug === s)).filter((x): x is (typeof gates)[number] => !!x);
  const usedIn = examples.filter((e) => e.circuit.cols.some((c) => c.some((o) => o.id === g.id)));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: g.name,
        description: g.oneLine,
        mainEntityOfPage: `${SITE_URL}/circuit-builder/gates/${g.slug}`,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      {
        "@type": "FAQPage",
        mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4">
        <Link href="/circuit-builder" className="hover:underline">Circuit Builder</Link> / <Link href="/circuit-builder/gates" className="hover:underline">Gates</Link> / {g.symbol}
      </nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-2">{g.name}</h1>
      <p className="text-ink-muted mb-1 leading-relaxed">{g.oneLine}</p>
      <p className="text-xs text-ink-soft mb-8">{g.kind} · {g.qubits} qubit{g.qubits === 1 ? "" : "s"} · reviewed {GATES_REVIEWED}</p>

      <section className="grid md:grid-cols-2 gap-5 mb-8">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">Matrix</h2>
          <pre className="font-mono text-sm text-ink overflow-x-auto">{g.matrix.join("\n")}</pre>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">What it does</h2>
          <table className="w-full text-sm">
            <tbody>
              {g.effects.map((e) => (
                <tr key={e.input} className="border-t border-line first:border-0">
                  <td className="py-1.5 pr-3 font-mono text-ink">{e.input}</td>
                  <td className="py-1.5 pr-3 text-ink-soft">→</td>
                  <td className="py-1.5 font-mono text-ink-muted">{e.output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">In plain words</h2>
        {g.explain.map((p, i) => <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{p}</p>)}
      </section>

      <section className="grid md:grid-cols-2 gap-5 mb-8">
        <div>
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">Identities</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{g.identities.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">Where it is used</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{g.uses.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Code</h2>
        <pre className="rounded-lg bg-line/30 p-3 text-xs font-mono overflow-x-auto">{`# Qiskit\n${g.qiskit}\n\n// OpenQASM 2.0\n${g.qasm}`}</pre>
        <p className="text-xs text-ink-soft mt-2">Qiskit prints qubit 0 on the right of a bitstring. The builder prints it on the left.</p>
      </section>

      {usedIn.length > 0 && (
        <section className="mb-8">
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">See it in an example</h2>
          <ul className="space-y-1 text-sm">
            {usedIn.map((e) => <li key={e.slug}><Link href={`/circuit-builder/examples/${e.slug}`} className="text-quantum hover:underline">{e.title}</Link></li>)}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="mb-8">
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">Related gates</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => <Link key={r.slug} href={`/circuit-builder/gates/${r.slug}`} className="rounded-full border border-line px-3 py-1 text-xs hover:border-quantum">{r.symbol} · {r.name}</Link>)}
          </div>
        </section>
      )}

      <section className="mb-8">
        <h2 className="font-serif text-lg font-semibold text-ink mb-3">Questions</h2>
        {g.faq.map((f) => (
          <div key={f.q} className="mb-3">
            <h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3>
            <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
          </div>
        ))}
      </section>

      <p className="text-sm"><Link href="/circuit-builder" className="text-quantum hover:underline">Try the {g.symbol} gate in the Circuit Builder →</Link></p>
    </div>
  );
                  }
