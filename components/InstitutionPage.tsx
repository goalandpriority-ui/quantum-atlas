import Link from "next/link";
import { Faq, FaqJsonLd, Related, Updated } from "@/components/LongForm";
import { Institution, institutions } from "@/lib/content/institutions";
import { SITE_URL } from "@/lib/siteInfo";

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function InstitutionPage({ programme }: { programme: Institution }) {
  const others = institutions.filter((p) => p.slug !== programme.slug && p.country === programme.country);
  const url = `${SITE_URL}/institutions/${programme.slug}`;

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <FaqJsonLd items={programme.faq} url={url} headline={programme.name} />

      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">
        <Link href="/institutions" className="hover:underline">Universities and Labs</Link> · {programme.country}
      </p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3 max-w-3xl">{programme.name}</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-3">{programme.tagline}</p>
      <p className="text-ink-muted leading-relaxed max-w-2xl mb-8">{programme.summary}</p>

      <section className="max-w-3xl mb-10 rounded-xl border border-line bg-surface p-5">
        <h2 className="font-mono text-xs uppercase tracking-widest text-quantum mb-3">At a glance</h2>
        <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {programme.snapshot.map((s) => (
            <div key={s.label}>
              <dt className="text-xs font-mono uppercase tracking-wide text-ink-soft">{s.label}</dt>
              <dd className="text-sm text-ink leading-snug">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav className="max-w-3xl mb-10 rounded-xl border border-line bg-surface p-4 text-sm" aria-label="On this page">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">On this page</p>
        <ol className="grid gap-x-6 gap-y-1 sm:grid-cols-2 list-decimal pl-5">
          {programme.sections.map((s) => (
            <li key={s.heading}>
              <a href={`#${slugify(s.heading)}`} className="text-quantum hover:underline">
                {s.heading}
              </a>
            </li>
          ))}
          <li><a href="#timeline" className="text-quantum hover:underline">Timeline</a></li>
          <li><a href="#watch" className="text-quantum hover:underline">What to watch next</a></li>
          <li><a href="#faq" className="text-quantum hover:underline">Frequently asked questions</a></li>
          <li><a href="#sources" className="text-quantum hover:underline">Sources</a></li>
        </ol>
      </nav>

      <div className="prose-quantum max-w-2xl">
        {programme.sections.map((s) => (
          <section key={s.heading}>
            <h2 id={slugify(s.heading)}>{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {s.bullets && s.bullets.length > 0 ? (
              <ul>
                {s.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <section id="timeline">
          <h2>Timeline</h2>
          <ul>
            {programme.timeline.map((t) => (
              <li key={t.year + t.event}>
                <strong>{t.year}:</strong> {t.event}
              </li>
            ))}
          </ul>
        </section>

        <section id="watch">
          <h2>What to watch next</h2>
          <ul>
            {programme.watch.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </section>

        <div id="faq">
          <Faq items={programme.faq} />
        </div>

        <section id="sources">
          <h2>Sources</h2>
          <p>
            Sources opened for this page. Where a source is secondary, the note says so. Figures can change, so check the original before relying on them.
          </p>
          <ol>
            {programme.refs.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">
                  {r.title}
                </a>{" "}
                <span className="text-ink-soft">({r.publisher})</span>
                {r.note ? <span className="text-ink-soft"> {r.note}</span> : null}
              </li>
            ))}
          </ol>
        </section>

        <Related title="Related on QuantumAtlas" links={programme.links.map((l) => ({ href: l.href, label: l.label }))} />
        <Related
          title="Other institutions in this country"
          links={others.map((o) => ({ href: `/institutions/${o.slug}`, label: o.name }))}
        />
      </div>

      <div className="max-w-2xl mt-8">
        <Updated date={programme.checkedOn} />
      </div>
    </article>
  );
}
