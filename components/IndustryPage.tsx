import Link from "next/link";
import { Industry, industries } from "@/lib/content/industries";
import { algorithms } from "@/lib/content/algorithms";
import { processors } from "@/lib/content/hardware";
import { companies } from "@/lib/content/companies";
import { industryDeep } from "@/lib/content/industryDeep";
import { SITE_URL } from "@/lib/siteInfo";
import { Block, Bullets, Faq, FaqJsonLd, References, Related, Updated } from "@/components/LongForm";

const maturityLabel: Record<Industry["maturity"], string> = {
  exploratory: "Exploratory",
  "early-pilots": "Early pilots",
  "active-deployment": "Active deployment",
};

export default function IndustryPage({ industry }: { industry: Industry }) {
  const deep = industryDeep[industry.slug];
  const links = (slugs: string[] | undefined, base: string, pool: { slug: string; name: string }[]) =>
    (slugs ?? [])
      .map((s) => pool.find((p) => p.slug === s))
      .filter((p): p is { slug: string; name: string } => Boolean(p))
      .map((p) => ({ href: `${base}/${p.slug}`, label: p.name }));

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <FaqJsonLd items={industry.faq} url={`${SITE_URL}/industries/${industry.slug}`} headline={industry.name} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Industry · {maturityLabel[industry.maturity]}</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-4 max-w-3xl">{industry.name}</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-4">{industry.tagline}. {industry.summary}</p>
      <Updated date={industry.lastUpdated} />

      {industry.atAGlance && industry.atAGlance.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mb-10">
          {industry.atAGlance.map((g) => (
            <div key={g.label} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">{g.label}</p>
              <p className="text-sm text-ink leading-snug">{g.value}</p>
            </div>
          ))}
        </div>
      )}

      <div className="prose-quantum max-w-2xl">
        <Block title="Overview" items={industry.overview} />
        <Block title="Why quantum computing" items={industry.whyQuantum} />

        {industry.keyNumbers && industry.keyNumbers.length > 0 && (
          <section>
            <h2>Key numbers</h2>
            <ul>
              {industry.keyNumbers.map((k) => (
                <li key={k.label}>
                  <strong>{k.label}:</strong> {k.value}
                </li>
              ))}
            </ul>
          </section>
        )}

        {industry.useCases && industry.useCases.length > 0 && (
          <section>
            <h2>Use cases</h2>
            {industry.useCases.map((u) => (
              <div key={u.title} className="mb-6">
                <h3>{u.title}</h3>
                <p><strong>The problem.</strong> {u.problem}</p>
                <p><strong>The quantum approach.</strong> {u.approach}</p>
                <p><strong>Reality check.</strong> {u.reality}</p>
              </div>
            ))}
          </section>
        )}

        <Block title="Who is working on it" items={industry.whoIsWorking} />

        {industry.timeline && industry.timeline.length > 0 && (
          <section>
            <h2>Outlook by time horizon</h2>
            <ul>
              {industry.timeline.map((t) => (
                <li key={t.horizon}>
                  <strong>{t.horizon}:</strong> {t.outlook}
                </li>
              ))}
            </ul>
          </section>
        )}

        <Block title="Deep dive" items={industry.deepDive} />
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
            </section>
          ))}
        <Bullets title="Obstacles" items={industry.obstacles} />
        <Block title="Getting started" items={industry.gettingStarted} />
        <Bullets title="Myths versus reality" items={industry.mythsVsReality} />
        <Block title="Bottom line" items={industry.bottomLine} />
        <Faq items={industry.faq} />

        <Related title="Related algorithms" links={links(industry.relatedAlgorithms, "/algorithms", algorithms)} />
        <Related title="Related hardware" links={links(industry.relatedHardware, "/hardware", processors)} />
        <Related title="Related companies" links={links(industry.relatedCompanies, "/companies", companies)} />
        <Related title="Related industries" links={links(industry.relatedIndustries, "/industries", industries)} />
        {deep && deep.refs.length > 0 ? (
          <section>
            <h2>References and further reading</h2>
            <p className="text-sm text-ink-soft">Sources opened and checked on {deep.checkedOn}. Figures from vendors, press releases and preprints are reported as those sources state them. Policy and market figures change, so check the original.</p>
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
          <References refKey={`industries/${industry.slug}`} />
        )}

        <p>
          <Link href="/industries" className="text-quantum hover:underline">← Back to Industries</Link>
        </p>
      </div>
    </article>
  );
}
