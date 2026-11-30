"use client";

import { useState } from "react";
import Link from "next/link";
import { CountryTrack, TRACKS_REVIEWED, tracks } from "@/lib/content/tracks";
import { courses } from "@/lib/content/courses";

function Badge({ check }: { check: boolean }) {
  return (
    <span
      className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-1 ${
        check ? "text-collapse bg-collapse-50" : "text-quantum bg-quantum-50"
      }`}
    >
      {check ? "Check current details" : "Confirmed at review"}
    </span>
  );
}

export default function TrackPage({ track }: { track: CountryTrack }) {
  const [stage, setStage] = useState(track.stages[0].key);
  const [done, setDone] = useState<number[]>([]);
  const toggle = (i: number) =>
    setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  const active = track.stages.find((s) => s.key === stage) ?? track.stages[0];
  const recommended = track.courseSlugs
    .map((s) => courses.find((c) => c.slug === s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const others = tracks.filter((t) => t.slug !== track.slug);

  const faqJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: track.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">
        Country Learning Track
      </p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-3">
        <span aria-hidden="true">{track.flag}</span> Quantum Computing Track: {track.name}
      </h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-4">{track.tagline}</p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        Last reviewed: {track.reviewed}. Policy numbers come from the official or news sources listed at the
        bottom. Items marked &quot;Check current details&quot; change often or could not be fully confirmed, so
        verify them on the official page before you act.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mb-12">
        {track.snapshot.map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-surface p-4">
            <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">{s.label}</p>
            <p className="text-sm text-ink font-medium leading-snug">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2>Why {track.name} matters for quantum learners</h2>
        {track.whyHere.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <section className="max-w-3xl my-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">Where do you start?</h2>
        <p className="text-ink-muted mb-4">Pick the stage that fits you. The steps change with it.</p>
        <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="Choose your stage">
          {track.stages.map((s) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={stage === s.key}
              onClick={() => setStage(s.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                stage === s.key
                  ? "bg-quantum text-white border-quantum"
                  : "bg-surface text-ink-muted border-line hover:border-quantum hover:text-quantum"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-line bg-surface p-6" role="tabpanel">
          <p className="font-serif text-lg text-ink mb-3">{active.intro}</p>
          <ol className="list-decimal pl-5 space-y-2 text-ink-muted leading-relaxed">
            {active.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="max-w-3xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Programmes and institutions</h2>
        <div className="space-y-4">
          {track.programs.map((p) => (
            <div key={p.name} className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
                <h3 className="font-serif text-lg font-semibold text-ink">{p.name}</h3>
                <Badge check={p.check} />
              </div>
              <p className="text-sm text-ink-muted leading-relaxed mb-2">{p.what}</p>
              <p className="text-sm text-ink leading-relaxed">
                <strong>How to join:</strong> {p.howToJoin}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="prose-quantum max-w-2xl mb-12">
        {track.deepDives.map((d) => (
          <section key={d.title}>
            <h2>{d.title}</h2>
            {d.paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {d.bullets && (
              <ul>
                {d.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <section className="max-w-3xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">Your 12-week starter plan</h2>
        <p className="text-ink-muted mb-4">
          About 6 to 8 hours a week. Every link is free content on this site. Open each phase for the tasks.
        </p>
        <div className="space-y-3">
          {track.plan.map((ph, i) => (
            <details key={ph.weeks} className="rounded-xl border border-line bg-surface p-5" open={i === 0}>
              <summary className="cursor-pointer font-serif text-lg font-semibold text-ink">
                {ph.weeks}: {ph.focus}
              </summary>
              <ul className="list-disc pl-5 mt-3 space-y-1 text-sm text-ink-muted leading-relaxed">
                {ph.do.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="text-sm text-ink mt-3">
                <strong>Local tip:</strong> {ph.local}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {ph.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="text-sm text-quantum border border-line rounded-full px-3 py-1 hover:border-quantum"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">Are you ready? Self-check</h2>
        <p className="text-ink-muted mb-4">
          Tick what you have done. Your progress is not saved, so screenshot it if you want to keep it.
        </p>
        <div className="rounded-xl border border-line bg-surface p-5">
          <div className="h-2 rounded-full bg-paper border border-line mb-4 overflow-hidden">
            <div
              className="h-full bg-quantum transition-all"
              style={{ width: `${Math.round((done.length / track.checklist.length) * 100)}%` }}
            />
          </div>
          <p className="text-sm text-ink-muted mb-3" aria-live="polite">
            {done.length} of {track.checklist.length} done
          </p>
          <ul className="space-y-2">
            {track.checklist.map((c, i) => (
              <li key={c}>
                <label className="flex items-start gap-3 text-sm text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={done.includes(i)}
                    onChange={() => toggle(i)}
                    className="mt-0.5 h-4 w-4 accent-[#3454d1]"
                  />
                  <span>{c}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-3xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Funding and scholarships</h2>
        <div className="space-y-3">
          {track.funding.map((f) => (
            <div key={f.name} className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-start justify-between gap-3 flex-wrap mb-1">
                <h3 className="font-serif text-base font-semibold text-ink">{f.name}</h3>
                <Badge check={f.check} />
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{f.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="prose-quantum max-w-2xl">
        <h2>Careers and employers</h2>
        {track.careers.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <ul>
          {track.employers.map((e) => (
            <li key={e.name}>
              <strong>{e.name}:</strong> {e.note}
            </li>
          ))}
        </ul>
        <p>
          More on roles and pay: <Link href="/jobs">Quantum jobs</Link> and <Link href="/salary">salary guide</Link>.
        </p>

        <h2>Practical things to know</h2>
        <ul>
          {track.practical.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <h2>Common mistakes to avoid</h2>
        <ul>
          {track.mistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>

      {recommended.length > 0 && (
        <section className="max-w-3xl my-12">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Courses we suggest for this track</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {recommended.map((c) => (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                className="block rounded-xl border border-line bg-surface p-4 hover:border-quantum transition-colors"
              >
                <p className="font-serif text-base font-semibold text-ink mb-1">{c.title}</p>
                <p className="font-mono text-xs text-quantum mb-2">
                  {c.provider} · {c.cost} · {c.level}
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">{c.description.slice(0, 140)}…</p>
              </Link>
            ))}
          </div>
          <p className="text-sm text-ink-soft mt-3">
            Each course page has our honest review and a prerequisite check. <Link href="/courses" className="text-quantum hover:underline">See all courses</Link>.
          </p>
        </section>
      )}

      <div className="prose-quantum max-w-2xl">
        <h2>Frequently asked questions</h2>
        {track.faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2>Sources</h2>
        <ul>
          {track.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <blockquote>
          This guide is for education, not immigration, legal or admissions advice. Programmes, deadlines,
          funding and visa rules change, so confirm everything with the official source. Last reviewed{" "}
          {track.reviewed || TRACKS_REVIEWED}. We receive no payment from any institution or course provider.
        </blockquote>

        <h2>Other country tracks</h2>
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/tracks/${o.slug}`}>
                {o.flag} {o.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/countries">Global comparison of quantum programmes</Link>
          </li>
        </ul>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
    </article>
  );
}
