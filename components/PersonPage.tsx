import Link from "next/link";
import { Person, people, eraInfo } from "@/lib/content/people";
import { SITE_URL } from "@/lib/siteInfo";

export default function PersonPage({ person }: { person: Person }) {
  const dates = person.born ? `${person.born}${person.died ? ` – ${person.died}` : " – present"}` : "";
  const related = person.relatedPeople
    .map((s) => people.find((p) => p.slug === s))
    .filter((p): p is Person => Boolean(p));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: person.name,
      description: person.shortBio,
      nationality: person.nationality,
      jobTitle: person.field,
      url: `${SITE_URL}/people/${person.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: person.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">
        Quantum Pioneers · {eraInfo[person.era].label}
      </p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-2">{person.name}</h1>
      <p className="font-mono text-sm text-ink-muted mb-2">
        {[dates, person.birthplace, person.nationality, person.field].filter(Boolean).join(" · ")}
      </p>
      <p className="text-sm text-ink-muted mb-6">{person.affiliations.join(" · ")}</p>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-8">{person.shortBio}</p>

      <nav className="max-w-2xl mb-10 rounded-xl border border-line bg-surface p-4 text-sm">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">On this page</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          <li><a href="#why" className="text-quantum hover:underline">Why they matter</a></li>
          <li><a href="#timeline" className="text-quantum hover:underline">Timeline</a></li>
          <li><a href="#story" className="text-quantum hover:underline">Their story</a></li>
          <li><a href="#contributions" className="text-quantum hover:underline">Contributions</a></li>
          {person.publications && <li><a href="#reading" className="text-quantum hover:underline">Key papers</a></li>}
          <li><a href="#legacy" className="text-quantum hover:underline">Legacy</a></li>
          <li><a href="#faq" className="text-quantum hover:underline">FAQ</a></li>
          {person.sources && person.sources.length > 0 && <li><a href="#sources" className="text-quantum hover:underline">Sources</a></li>}
        </ul>
      </nav>

      {person.famousQuote && (
        <blockquote className="border-l-4 border-quantum bg-quantum-50 rounded-r-xl px-6 py-4 max-w-2xl mb-10 italic text-ink">
          “{person.famousQuote.text}”
          <footer className="mt-2 text-sm not-italic text-quantum">
            <span className="font-semibold">{person.name}</span> · {person.famousQuote.source}
          </footer>
        </blockquote>
      )}

      <div className="prose-quantum max-w-2xl">
        <h2 id="why">Why {person.name.split(" ")[0]} matters</h2>
        <p>{person.whyTheyMatter}</p>
      </div>

      <section id="timeline" className="max-w-2xl mt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Timeline</h2>
        <ol className="border-l-2 border-quantum-100 space-y-4 pl-5">
          {person.life.map((l, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-quantum" />
              <p className="font-mono text-xs text-quantum">{l.year}</p>
              <p className="text-sm text-ink-muted leading-relaxed">{l.event}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="story" className="prose-quantum max-w-2xl mt-10">
        {person.story.map((s) => (
          <div key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {s.worked && (
              <div className="not-prose my-6 rounded-xl border border-quantum-100 bg-quantum-50 p-5">
                <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Worked example</p>
                <p className="font-semibold text-ink mb-3">{s.worked.title}</p>
                <ol className="list-decimal pl-5 space-y-2 text-sm text-ink-muted leading-relaxed">
                  {s.worked.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
            {s.table && (
              <div className="not-prose my-6 overflow-x-auto">
                <table className="w-full text-sm border border-line">
                  <caption className="text-left text-xs text-ink-muted mb-2">{s.table.caption}</caption>
                  <thead className="bg-surface">
                    <tr>
                      {s.table.head.map((h) => (
                        <th key={h} className="text-left font-semibold text-ink px-3 py-2 border-b border-line">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r, i) => (
                      <tr key={i} className="border-b border-line">
                        {r.map((c, j) => (
                          <td key={j} className="px-3 py-2 text-ink-muted align-top">{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </section>

      <section id="contributions" className="max-w-2xl mt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Key contributions</h2>
        <div className="space-y-4">
          {person.keyContributions.map((c) => (
            <div key={c.title} className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-serif text-base font-semibold text-ink leading-snug">{c.title}</h3>
                <span className="font-mono text-xs text-quantum shrink-0">{c.year}</span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{c.description}</p>
            </div>
          ))}
        </div>
      </section>

      {person.honors && (
        <section className="max-w-2xl mt-10">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Honours</h2>
          <ul className="text-sm text-ink-muted space-y-1">
            {person.honors.map((h) => (
              <li key={h.name}><span className="font-mono text-xs text-quantum mr-2">{h.year}</span>{h.name}</li>
            ))}
          </ul>
        </section>
      )}

      {person.publications && (
        <section id="reading" className="max-w-2xl mt-10">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Key papers and books</h2>
          <ul className="text-sm text-ink-muted space-y-2">
            {person.publications.map((p) => (
              <li key={p.title}>
                <span className="font-mono text-xs text-quantum mr-2">{p.year}</span>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">{p.title}</a>
                ) : (
                  p.title
                )}
                <span className="block text-xs ml-10">{p.venue}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="legacy" className="prose-quantum max-w-2xl mt-10">
        <h2>Legacy</h2>
        {person.legacy.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </section>

      {person.misconceptions && (
        <section className="max-w-2xl mt-10">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Common misunderstandings</h2>
          <div className="space-y-3">
            {person.misconceptions.map((m) => (
              <div key={m.myth} className="rounded-xl border border-line bg-surface p-5">
                <p className="text-sm font-semibold text-ink mb-1">Myth: {m.myth}</p>
                <p className="text-sm text-ink-muted leading-relaxed">Fact: {m.fact}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="faq" className="max-w-2xl mt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {person.faq.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-ink text-base mb-1">{f.q}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-2xl mt-10 rounded-2xl bg-quantum-50 border border-quantum-100 p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-3">Related on QuantumAtlas</p>
        <div className="flex flex-col gap-2 text-sm">
          {person.related.map((r) => (
            <Link key={r.href} href={r.href} className="text-quantum hover:underline">→ {r.label}</Link>
          ))}
        </div>
      </div>

      {related.length > 0 && (
        <section className="max-w-2xl mt-10">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Connected pioneers</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map((p) => (
              <Link key={p.slug} href={`/people/${p.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
                <p className="font-serif font-semibold text-ink">{p.name}</p>
                <p className="text-xs text-ink-muted mt-1">{p.field}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {person.sources && person.sources.length > 0 && (
        <section id="sources" className="max-w-2xl mt-10">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Sources we checked</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2">
            {person.sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">{src.title}</a>
                <span className="block text-xs mt-0.5">{src.note}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <p className="max-w-2xl mt-10 text-xs text-ink-muted">
        Reviewed {person.reviewed}. Biographical details are summarised from published papers, prize citations and
        university pages; see our <Link href="/editorial-policy" className="text-quantum hover:underline">editorial policy</Link> to
        report a correction.
      </p>

      <div className="mt-8 max-w-2xl">
        <Link href="/people" className="text-quantum hover:underline text-sm">← Back to Quantum Pioneers</Link>
      </div>
    </article>
  );
}
