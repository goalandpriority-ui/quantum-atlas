import Link from "next/link";
import { ReactNode } from "react";
import { DictionaryTerm } from "@/lib/content/dictionary";
import { algorithms } from "@/lib/content/algorithms";
import { processors } from "@/lib/content/hardware";
import { industries } from "@/lib/content/industries";
import { lessonsForTerm } from "@/lib/content/glossaryLinks";

export default function TermPage({
  term,
  diagram,
}: {
  term: DictionaryTerm;
  diagram?: ReactNode;
}) {
  const lessonLinks = lessonsForTerm(term.slug);
  const relAlgos = (term.relatedAlgorithms ?? [])
    .map((x) => algorithms.find((a) => a.slug === x))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const relHw = (term.relatedHardware ?? [])
    .map((x) => processors.find((p) => p.slug === x))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const relInd = (term.relatedIndustries ?? [])
    .map((x) => industries.find((i) => i.slug === x))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  const faqJsonLd =
    term.faq && term.faq.length > 0
      ? JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: term.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }).replace(/</g, "\\u003c")
      : null;

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">
        {term.category}
      </p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-6">
        {term.term}
      </h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-10">
        {term.shortDefinition}
      </p>
      {term.lastUpdated && (
        <p className="font-mono text-xs text-ink-soft -mt-6 mb-10">Last reviewed {term.lastUpdated}</p>
      )}

      <div className="prose-quantum max-w-2xl">
        <h2>Definition</h2>
        <p>{term.definition}</p>

        {term.inDepth && term.inDepth.length > 0 && (
          <>
            <h2>In depth</h2>
            {term.inDepth.map((p, i) => (
              <p key={`depth-${i}`}>{p}</p>
            ))}
          </>
        )}

        <h2>Technical Definition</h2>
        <p className="font-mono text-sm bg-surface border border-line rounded-lg p-4">
          {term.technicalDefinition}
        </p>

        {term.article?.map((sec) => (
          <section key={sec.h}>
            <h2>{sec.h}</h2>
            {sec.p?.map((para, i) => <p key={i}>{para}</p>)}
            {sec.formula && sec.formula.length > 0 && (
              <div className="font-mono text-sm bg-surface border border-line rounded-lg p-4 my-4 space-y-1 overflow-x-auto">
                {sec.formula.map((f) => <div key={f}>{f}</div>)}
              </div>
            )}
            {sec.list && <ul>{sec.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            {sec.table && (
              <div className="overflow-x-auto -mx-2 px-2">
              <table className="min-w-[560px]">
                {sec.table.caption && <caption className="text-xs text-ink-soft text-left mb-2">{sec.table.caption}</caption>}
                <thead><tr>{sec.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>{sec.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
              </table>
              </div>
            )}
          </section>
        ))}

        {term.workedExamples && term.workedExamples.length > 0 && (
          <>
            <h2>Worked examples</h2>
            {term.workedExamples.map((ex, i) => (
              <div key={ex.title} className="rounded-xl border border-line bg-surface p-5 my-5 not-prose">
                <h3 className="font-serif text-lg font-semibold text-ink mb-2">Example {i + 1}: {ex.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-3">{ex.setup}</p>
                <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-1.5 leading-relaxed mb-3">
                  {ex.steps.map((st) => <li key={st} className="font-mono text-[13px]">{st}</li>)}
                </ol>
                <p className="text-sm text-ink leading-relaxed"><strong>Result:</strong> {ex.result}</p>
              </div>
            ))}
          </>
        )}

        {diagram && (
          <div className="rounded-xl border border-line bg-surface p-6 my-8">
            {diagram}
          </div>
        )}

        <h2>Visual Explanation: An Analogy</h2>
        <blockquote>{term.analogy}</blockquote>

        {term.keyFacts && term.keyFacts.length > 0 && (
          <>
            <h2>Key facts</h2>
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Detail</th>
                </tr>
              </thead>
              <tbody>
                {term.keyFacts.map((k) => (
                  <tr key={k.label}>
                    <td>{k.label}</td>
                    <td>{k.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {term.history && (
          <>
            <h2>Where the idea comes from</h2>
            <p>{term.history}</p>
          </>
        )}

        <h2>Real-World Use Cases</h2>
        <ul>
          {term.useCases.map((use) => (
            <li key={use}>{use}</li>
          ))}
        </ul>

        {term.comparison && term.comparison.length > 0 && (
          <>
            <h2>How it differs from related ideas</h2>
            <ul>
              {term.comparison.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </>
        )}

        {term.misconceptions && (
          <>
            <h2>Common Misconceptions</h2>
            <ul>
              {term.misconceptions.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </>
        )}

        {term.practice && term.practice.length > 0 && (
          <>
            <h2>Practice questions</h2>
            <p>Work each one out before opening the answer.</p>
            {term.practice.map((item, i) => (
              <details key={item.q} className="rounded-xl border border-line bg-surface p-4 my-3 not-prose">
                <summary className="cursor-pointer text-sm text-ink">{i + 1}. {item.q}</summary>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </>
        )}

        {term.tryIt && term.tryIt.length > 0 && (
          <>
            <h2>Try it yourself</h2>
            <ul>
              {term.tryIt.map((t) => (
                <li key={t.href}><Link href={t.href} className="text-quantum hover:underline">{t.label}</Link></li>
              ))}
            </ul>
          </>
        )}

        {term.faq && term.faq.length > 0 && (
          <>
            <h2>Frequently asked questions</h2>
            {term.faq.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </>
        )}

        <h2>Related Terms</h2>
        <ul>
          {term.relatedTerms.map((rt) => (
            <li key={rt.slug}>
              <Link href={`/dictionary/${rt.slug}`} className="text-quantum hover:underline">
                {rt.term}
              </Link>
            </li>
          ))}
        </ul>

        {lessonLinks.length > 0 && (
          <>
            <h2>Learn it in a lesson</h2>
            <ul>
              {lessonLinks.map((l) => (
                <li key={l.slug}>
                  <Link href={`/learn/${l.slug}`} className="text-quantum hover:underline">
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {(relAlgos.length > 0 || relHw.length > 0 || relInd.length > 0) && (
          <>
            <h2>Keep exploring</h2>
            <ul>
              {relAlgos.map((a) => (
                <li key={a.slug}>
                  Algorithm:{" "}
                  <Link href={`/algorithms/${a.slug}`} className="text-quantum hover:underline">
                    {a.name}
                  </Link>
                </li>
              ))}
              {relHw.map((p) => (
                <li key={p.slug}>
                  Hardware:{" "}
                  <Link href={`/hardware/${p.slug}`} className="text-quantum hover:underline">
                    {p.name}
                  </Link>
                </li>
              ))}
              {relInd.map((i) => (
                <li key={i.slug}>
                  Industry:{" "}
                  <Link href={`/industries/${i.slug}`} className="text-quantum hover:underline">
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {term.sources && term.sources.length > 0 && (
          <>
            <h2>Sources and further reading</h2>
            <ul>
              {term.sources.map((r) => (
                <li key={r.label}>
                  {r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}
                </li>
              ))}
            </ul>
          </>
        )}

        <p>
          <Link href="/dictionary" className="text-quantum hover:underline">
            ← Back to the dictionary
          </Link>
        </p>
      </div>

      {faqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
      ) : null}
    </article>
  );
}
