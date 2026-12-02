import Link from "next/link";
import { QuantumProcessor, processors } from "@/lib/content/hardware";
import { hardwareDeep } from "@/lib/content/hardwareDeep";
import { getCompanyBySlug } from "@/lib/content/companies";
import { SITE_URL } from "@/lib/siteInfo";
import { Block, Bullets, Faq, FaqJsonLd, References, Related, Timeline, Updated } from "@/components/LongForm";

export default function HardwarePage({ processor }: { processor: QuantumProcessor }) {
  const specs = [
    { label: "Qubit Count", value: processor.qubitCount.toLocaleString() },
    { label: "Qubit Type", value: processor.qubitType },
    { label: "Architecture", value: processor.architecture },
    { label: "Released", value: processor.releaseYear },
    { label: "Gate Error (2Q)", value: processor.gateError },
    { label: "Coherence Time", value: processor.coherenceTime },
    { label: "Operating Temp", value: processor.operatingTemp },
    { label: "Cloud Access", value: processor.cloudAccess ? `Yes: ${processor.cloudPlatform}` : "Not publicly available" },
    { label: "Company", value: processor.company },
    ...(processor.extraSpecs ?? []),
  ];
  const deep = hardwareDeep[processor.slug];
  const related = (processor.related ?? [])
    .map((s) => processors.find((p) => p.slug === s))
    .filter((p): p is QuantumProcessor => Boolean(p))
    .map((p) => ({ href: `/hardware/${p.slug}`, label: p.name }));
  const company = getCompanyBySlug(processor.companySlug);
  if (company) related.push({ href: `/companies/${company.slug}`, label: `${company.name} company profile` });

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <FaqJsonLd items={processor.faq} url={`${SITE_URL}/hardware/${processor.slug}`} headline={`${processor.name}: specs and architecture`} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Quantum Hardware Database</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-3">{processor.name}</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-4">{processor.summary}</p>
      <Updated date={processor.lastUpdated} />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mb-12">
        {specs.map((spec) => (
          <div key={spec.label} className="rounded-xl border border-line bg-surface p-4">
            <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">{spec.label}</p>
            <p className="text-sm text-ink font-medium leading-snug">{spec.value}</p>
          </div>
        ))}
      </div>

      <div className="prose-quantum max-w-2xl">
        <Block title="Overview" items={processor.overview} />
        <Block title="History and background" items={processor.history} />
        <Block title="How it works" items={processor.howItWorks} />

        <section>
          <h2>Connectivity</h2>
          <p>{processor.connectivity}</p>
        </section>

        <Bullets title="Key features" items={processor.keyFeatures} />
        <Bullets title="Limitations" items={processor.limitations} />

        <section>
          <h2>Technical notes</h2>
          <p>{processor.technicalNotes}</p>
        </section>

        <Timeline title="Milestones" items={processor.milestones} />
        <Block title="What it is used for" items={processor.applications} />
        <Block title="How it compares" items={processor.howItCompares} />
        <Block title="Why it matters" items={processor.whyItMatters} />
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
        <Faq items={processor.faq} />
        <Related title="Related hardware and companies" links={related} />
        {deep && deep.refs.length > 0 ? (
          <section>
            <h2>References and further reading</h2>
            <p className="text-sm text-ink-soft">Sources opened and checked on {deep.checkedOn}. Vendor specifications change often, so check the manufacturer for current figures.</p>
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
          <References refKey={`hardware/${processor.slug}`} />
        )}

        <p>
          <Link href="/hardware" className="text-quantum hover:underline">← Back to Hardware Database</Link>
        </p>
      </div>
    </article>
  );
}
