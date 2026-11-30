import Link from "next/link";
import type { JobCountry } from "@/lib/content/jobCountries";
import { jobCountries } from "@/lib/content/jobCountries";
import type { LiveResult } from "@/lib/adzuna";
import { summarize, formatMoney } from "@/lib/adzuna";
import JobsLiveList from "@/components/JobsLiveList";
import { jobRoles } from "@/lib/content/jobs";

export default function JobCountryView({ country, live }: { country: JobCountry; live: LiveResult }) {
  const stats = live.ok ? summarize(live.jobs) : null;
  const q = "quantum";
  const linkedin = `https://www.linkedin.com/jobs/search/?keywords=${q}&location=${encodeURIComponent(country.linkedinLocation)}`;
  const indeed = `https://${country.indeedHost}/jobs?q=${q}`;
  const others = jobCountries.filter((c) => c.slug !== country.slug);
  const updated = new Date(live.fetchedAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

  const faqJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: country.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Quantum Jobs by Country</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-3">
        <span aria-hidden="true">{country.flag}</span> Quantum Computing Jobs in {country.name}
      </h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-4">{country.tagline}</p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        Live openings refresh automatically every few hours. Market context last reviewed {country.reviewed}.
        Programme figures come from the sources listed at the bottom.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mb-12">
        {country.snapshot.map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-surface p-4">
            <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">{s.label}</p>
            <p className="text-sm text-ink font-medium leading-snug">{s.value}</p>
          </div>
        ))}
      </div>

      {/* LIVE */}
      <section className="mb-14" id="live">
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <h2 className="font-serif text-2xl font-semibold text-ink">Live openings in {country.name}</h2>
          {live.ok && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide text-collapse bg-collapse-50 rounded-full px-2 py-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-collapse" /> Auto-updated
            </span>
          )}
        </div>

        {live.ok && live.jobs.length > 0 ? (
          <>
            <p className="text-sm text-ink-soft mb-5">
              Last refreshed {updated} UTC. Showing quantum-related postings found by our job data provider.
              {live.total > 0 ? ` The provider reports about ${live.total.toLocaleString()} matches for the broad search "quantum computing", and some may be only loosely related.` : ""}
            </p>
            {stats && (
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="rounded-xl border border-line bg-surface p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-2">Companies hiring now</p>
                  <ul className="text-sm text-ink-muted space-y-1">
                    {stats.companies.slice(0, 6).map(([c, n]) => (
                      <li key={c}>{c} <span className="text-ink-soft">({n})</span></li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-line bg-surface p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-2">Top locations</p>
                  <ul className="text-sm text-ink-muted space-y-1">
                    {stats.locations.slice(0, 6).map(([c, n]) => (
                      <li key={c}>{c} <span className="text-ink-soft">({n})</span></li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-line bg-surface p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-2">What the postings show</p>
                  <ul className="text-sm text-ink-muted space-y-1">
                    {stats.cats.map(([c, n]) => (
                      <li key={c} className="capitalize">{c}: {n}</li>
                    ))}
                    {stats.medianSalary ? (
                      <li className="pt-1">
                        Median listed pay: {formatMoney(stats.medianSalary, country.currency)}
                        <span className="text-ink-soft"> (from {stats.salaryN} postings that state a salary range)</span>
                      </li>
                    ) : (
                      <li className="pt-1 text-ink-soft">Too few postings state pay to show a median.</li>
                    )}
                  </ul>
                </div>
              </div>
            )}
            <JobsLiveList jobs={live.jobs} currency={country.currency} />
          </>
        ) : (
          <div className="rounded-xl border border-line bg-surface p-6">
            <p className="text-ink-muted mb-2">
              {live.configured
                ? "Live listings could not be loaded right now. They refresh automatically, so check back soon."
                : "Live listings are not switched on for this site yet."}{" "}
              In the meantime, search directly:
            </p>
          </div>
        )}

        <div className="mt-6 rounded-xl border border-line bg-paper p-5">
          <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-2">Search more openings</p>
          <div className="flex flex-wrap gap-3 text-sm">
            <a className="text-quantum hover:underline" href={linkedin} target="_blank" rel="noopener noreferrer nofollow">
              LinkedIn jobs: quantum in {country.name}
            </a>
            <a className="text-quantum hover:underline" href={indeed} target="_blank" rel="noopener noreferrer nofollow">
              Indeed: quantum jobs in {country.name}
            </a>
          </div>
          <p className="text-xs text-ink-soft mt-3">
            Job data from <a className="underline" href="https://www.adzuna.com" target="_blank" rel="noopener noreferrer nofollow">Adzuna</a>.
            Postings belong to the employers and job boards that publish them. We do not receive payment from employers and cannot confirm that a posting is still open. Salaries marked as estimated are
            predicted by the job board and are not stated by the employer.
          </p>
        </div>
      </section>

      <div className="prose-quantum max-w-2xl">
        <h2>The {country.name} quantum job market</h2>
        {country.overview.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <h2>Where the jobs are</h2>
        <ul>
          {country.hubs.map((h) => (
            <li key={h.place}>
              <strong>{h.place}:</strong> {h.note}
            </li>
          ))}
        </ul>

        <h2>Roles you will see</h2>
        <ul>
          {country.roles.map((r) => (
            <li key={r.title}>
              <strong>{r.title}:</strong> {r.note}
            </li>
          ))}
        </ul>
        <p>
          For detail on each role, see our role guides:{" "}
          {jobRoles.slice(0, 6).map((r, i) => (
            <span key={r.slug}>
              <Link href={`/jobs/roles/${r.slug}`}>{r.title}</Link>
              {i < 5 ? ", " : "."}
            </span>
          ))}{" "}
          <Link href="/jobs">See all roles</Link>.
        </p>

        <h2>Who hires</h2>
        <ul>
          {country.employers.map((e) => (
            <li key={e.name}>
              <strong>{e.name}:</strong> {e.note}
            </li>
          ))}
        </ul>

        <h2>How to get hired in {country.name}</h2>
        <ol>
          {country.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>

        <h2>Qualifications employers ask for</h2>
        <ul>
          {country.credentials.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <h2>Practical notes</h2>
        <ul>
          {country.practical.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <h2>Keep exploring</h2>
        <ul>
          {country.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>

        <h2>Frequently asked questions</h2>
        {country.faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2>Sources</h2>
        <ul>
          {country.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
            </li>
          ))}
        </ul>

        <blockquote>
          This page is for education, not immigration, legal or career advice. Funding, visa rules and
          postings change, so confirm details with the official source or employer. Company names are
          examples, not endorsements.
        </blockquote>

        <h2>Jobs in other countries</h2>
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/jobs/${o.slug}`}>
                {o.flag} {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
    </article>
  );
}
