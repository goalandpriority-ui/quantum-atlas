import Link from "next/link";
import { Company } from "@/lib/content/companies";
import { SITE_URL } from "@/lib/siteInfo";
import { companyDeep } from "@/lib/content/companyDeep";
import { Block, Bullets, Faq, FaqJsonLd, References, Timeline, Updated } from "@/components/LongForm";

export default function CompanyPage({ company }: { company: Company }) {
  const facts = [
    { label: "Founded", value: company.founded },
    { label: "CEO", value: company.ceo },
    { label: "Headquarters", value: company.headquarters },
    { label: "Technology", value: company.technology },
    { label: "Funding", value: company.funding },
  ];
  const deep = companyDeep[company.slug];
  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <FaqJsonLd items={company.faq} url={`${SITE_URL}/companies/${company.slug}`} headline={`${company.name}: quantum computing company profile`} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Quantum Companies Database</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-4">{company.name}</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-4">{company.summary}</p>
      <Updated date={company.lastUpdated} />

      <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mb-10">
        {facts.map((f) => (
          <div key={f.label} className="rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-quantum mb-1">{f.label}</p>
            <p className="text-ink">{f.value}</p>
          </div>
        ))}
        {company.website && (
          <div className="rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-quantum mb-1">Website</p>
            <p className="text-ink">{company.website}</p>
          </div>
        )}
      </div>

      <div className="prose-quantum max-w-2xl">
        <Block title={`What ${company.name} does`} items={company.overview} />
        <Block title="History" items={company.history} />
        <Block title="The technology" items={company.technologyDeepDive} />

        {deep &&
          deep.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul>
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

        <section>
          <h2>Products</h2>
          {company.productsDetail && company.productsDetail.length > 0 ? (
            company.productsDetail.map((p) => (
              <div key={p.name} className="mb-4">
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
            ))
          ) : (
            <ul>
              {company.products.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </section>

        <Timeline title="Milestones" items={company.milestones} />
        <Bullets title="Strengths" items={company.strengths} />
        <Bullets title="Challenges and open questions" items={company.challenges} />
        <Block title="Why it matters" items={company.whyItMatters} />

        <section>
          <h2>Latest news</h2>
          <ul>
            {company.latestNews.map((n) => (
              <li key={n.title}>
                {n.title} <span className="text-ink-soft">({n.date})</span>
              </li>
            ))}
          </ul>
        </section>

        <Faq items={company.faq} />
        {deep && deep.refs.length > 0 ? (
          <section>
            <h2>References and further reading</h2>
            <p className="text-sm text-ink-soft">Sources opened and checked on {deep.checkedOn}. Company plans and figures change, so check the originals.</p>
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
          <References refKey={`companies/${company.slug}`} />
        )}

        <p>
          <Link href="/companies" className="text-quantum hover:underline">← Back to Companies Database</Link>
        </p>
      </div>
    </article>
  );
}
