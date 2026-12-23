import Link from "next/link";
import { Algorithm, algorithms } from "@/lib/content/algorithms";
import { algorithmDeep } from "@/lib/content/algorithmDeep";
import { SITE_URL } from "@/lib/siteInfo";
import { Block, Bullets, Faq, FaqJsonLd, References, Related, Updated } from "@/components/LongForm";

const speedupLabels: Record<string, string> = {
  exponential: "Exponential Speedup",
  quadratic: "Quadratic Speedup",
  polynomial: "Polynomial Speedup",
  heuristic: "Heuristic (No Proven Speedup)",
  "none-proven": "No Speedup Claimed",
};

export default function AlgorithmPage({ algorithm }: { algorithm: Algorithm }) {
  const deep = algorithmDeep[algorithm.slug];
  const related = (algorithm.related ?? [])
    .map((s) => algorithms.find((a) => a.slug === s))
    .filter((a): a is Algorithm => Boolean(a))
    .map((a) => ({ href: `/algorithms/${a.slug}`, label: a.name }));

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <FaqJsonLd items={algorithm.faq} url={`${SITE_URL}/algorithms/${algorithm.slug}`} headline={`${algorithm.name}: how it works`} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Quantum Algorithms Database</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-3">{algorithm.name}</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-4">{algorithm.summary}</p>
      <Updated date={algorithm.lastUpdated} />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mb-12">
        <div className="rounded-xl border border-line bg-surface p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">Year</p>
          <p className="text-sm text-ink font-medium">{algorithm.year}</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">Inventor(s)</p>
          <p className="text-sm text-ink font-medium">{algorithm.inventor}</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">Speedup Type</p>
          <p className="text-sm text-ink font-medium">{speedupLabels[algorithm.speedupType]}</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">Difficulty</p>
          <p className="text-sm text-ink font-medium">{"★".repeat(algorithm.difficulty)}{"☆".repeat(5 - algorithm.difficulty)}</p>
        </div>
      </div>

      <div className="prose-quantum max-w-2xl">
        <Block title="Overview" items={algorithm.overview} />

        <section>
          <h2>The problem</h2>
          <p>{algorithm.problem}</p>
        </section>

        <Block title="History" items={algorithm.history} />
        <Block title="Intuition" items={algorithm.intuition} />

        <section>
          <h2>How it works</h2>
          <p>{algorithm.howItWorks}</p>
          {algorithm.steps && algorithm.steps.length > 0 && (
            <ol>
              {algorithm.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          )}
        </section>

        <Block title="Worked example" items={algorithm.workedExample} />

        {algorithm.complexity && algorithm.complexity.length > 0 && (
          <section>
            <h2>Complexity and resources</h2>
            <div className="overflow-x-auto">
              <table>
                <tbody>
                  {algorithm.complexity.map((c) => (
                    <tr key={c.label}>
                      <th scope="row" className="text-left pr-4">{c.label}</th>
                      <td>{c.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <Block title="Hardware needs" items={algorithm.hardwareNeeds} />

        <section>
          <h2>Real-world impact</h2>
          <p>{algorithm.realWorldImpact}</p>
        </section>

        <Block title="Applications" items={algorithm.applications} />
        <Bullets title="Limitations" items={algorithm.limitations} />
        <Bullets title="Common misconceptions" items={algorithm.misconceptions} />
        <Block title="How it compares" items={algorithm.howItCompares} />
        <Block title="Why it matters" items={algorithm.whyItMatters} />
        {deep &&
          deep.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {sec.bullets && sec.bullets.length > 0 ? (
                <ul>
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {sec.table ? (
                <div className="rounded-xl border border-line overflow-x-auto not-prose my-4">
                  <table className="w-full text-sm">
                    <caption className="text-left text-xs text-ink-soft p-2">{sec.table.caption}</caption>
                    <thead>
                      <tr>
                        {sec.table.headers.map((h, i) => (
                          <th key={i} className="text-left font-normal text-ink-soft py-1 px-2">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((r, i) => (
                        <tr key={i}>
                          {r.map((c, j) => (
                            <td key={j} className="py-1 px-2 border-t border-line">{c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              {sec.code ? (
                <figure className="not-prose my-4">
                  <pre className="rounded-xl border border-line bg-line/30 p-3 text-xs text-ink overflow-x-auto whitespace-pre font-mono">{sec.code.lines.join("\n")}</pre>
                  <figcaption className="text-xs text-ink-soft mt-1">{sec.code.caption}</figcaption>
                </figure>
              ) : null}
              {sec.after
                ? sec.after.map((p, i) => (
                    <p key={`a${i}`}>{p}</p>
                  ))
                : null}
            </section>
          ))}
        <Faq items={algorithm.faq} />
        <Related title="Related algorithms" links={related} />
        <Related
          title="Lessons that go further"
          links={(algorithm.lessonLinks ?? []).map((l) => ({ href: `/learn/${l.slug}`, label: l.title }))}
        />
        <Related
          title="Dictionary entries"
          links={(algorithm.termLinks ?? []).map((l) => ({ href: `/dictionary/${l.slug}`, label: l.title }))}
        />
        {deep && deep.refs.length > 0 ? (
          <section>
            <h2>References and further reading</h2>
            <p className="text-sm text-ink-soft">Sources opened and checked on {deep.checkedOn}. Resource estimates and claims change, so check the originals.</p>
            <ol>
              {deep.refs.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">{r.title}</a>{" "}
                  <span className="text-ink-soft">({r.publisher})</span>
                  {r.note ? <span className="text-ink-soft"> {r.note}</span> : null}
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <References refKey={`algorithms/${algorithm.slug}`} />
        )}

        {algorithm.relatedLearnSlug && (
          <p>
            <Link href={`/learn/${algorithm.relatedLearnSlug}`} className="text-quantum hover:underline">
              → Read the full deep-dive in our Learning Center
            </Link>
          </p>
        )}
        <p>
          <Link href="/algorithms" className="text-quantum hover:underline">← Back to Algorithms Database</Link>
        </p>
      </div>
    </article>
  );
}
