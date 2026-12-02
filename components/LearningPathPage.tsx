import Link from "next/link";
import {
  LEARNING_PATHS_REVIEWED,
  formatMinutes,
  learningPaths,
  pathMinutes,
  pathStepCount,
} from "@/lib/content/learningPaths";
import type { LearningPathData, StepKind } from "@/lib/content/learningPathTypes";

const KIND_LABEL: Record<StepKind, string> = {
  lesson: "Lesson",
  lab: "Interactive lab",
  reference: "Reference",
  paper: "Research summary",
  algorithm: "Algorithm page",
  course: "External course",
  tool: "Tool",
  page: "Page",
};

export default function LearningPathPage({ path }: { path: LearningPathData }) {
  const total = pathMinutes(path);
  const count = pathStepCount(path);
  const others = learningPaths.filter((p) => p.id !== path.id);
  let n = 0;

  const faqJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: path.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">
        <Link href="/learning-paths" className="hover:underline">Learning Paths</Link> / Guided path
      </p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-3">
        <span aria-hidden="true">{path.icon}</span> {path.title}
      </h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-4">{path.description}</p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        Last reviewed: {LEARNING_PATHS_REVIEWED}. Lesson times are the word count divided by 230 words per minute, so
        they cover reading only. Working the examples and problems usually takes longer. Times for labs, papers and
        outside courses are my estimates.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mb-12">
        {[
          { label: "Steps", value: String(count) },
          { label: "Reading and lab time", value: formatMinutes(total) },
          { label: "Difficulty", value: path.difficulty },
          { label: "Stages", value: String(path.stages.length) },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-surface p-4">
            <p className="font-mono text-[11px] uppercase tracking-wide text-quantum mb-1">{s.label}</p>
            <p className="text-sm text-ink font-medium leading-snug">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2>What this path is for</h2>
        {path.intro.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        <p>
          <strong>Outcome:</strong> {path.outcome}
        </p>
      </div>

      <section className="grid md:grid-cols-2 gap-6 max-w-4xl my-12">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">This path fits you if</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-ink-muted leading-relaxed">
            {path.fits.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">Choose another path if</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-ink-muted leading-relaxed">
            {path.notFor.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-3xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">Before you start: a five-minute self-check</h2>
        <p className="text-ink-muted mb-4">
          You do not need to answer everything. If most of these feel unfamiliar, begin at the first stage and do not skip ahead.
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-sm text-ink-muted leading-relaxed">
          {path.selfCheck.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </section>

      <nav aria-label="Stages in this path" className="max-w-3xl mb-10">
        <p className="font-mono text-xs uppercase tracking-wide text-quantum mb-3">Stages</p>
        <ol className="space-y-1.5 text-sm">
          {path.stages.map((s, i) => (
            <li key={s.title}>
              <a href={`#stage-${i + 1}`} className="text-quantum hover:underline">
                Stage {i + 1}: {s.title}
              </a>{" "}
              <span className="text-ink-soft">
                ({s.steps.length} steps, {formatMinutes(s.steps.reduce((a, x) => a + x.minutes, 0))})
              </span>
            </li>
          ))}
        </ol>
      </nav>

      {path.stages.map((stage, si) => (
        <section key={stage.title} id={`stage-${si + 1}`} className="max-w-3xl mb-14 scroll-mt-24">
          <p className="font-mono text-xs uppercase tracking-wide text-quantum mb-1">Stage {si + 1}</p>
          <h2 className="font-serif text-2xl font-semibold text-ink mb-2">{stage.title}</h2>
          <p className="text-ink-muted leading-relaxed mb-6">{stage.goal}</p>

          <ol className="space-y-5 mb-6">
            {stage.steps.map((step) => {
              n += 1;
              return (
                <li key={step.href} className="rounded-2xl border border-line bg-surface p-5">
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs text-ink-soft w-7 shrink-0 pt-1">{String(n).padStart(2, "0")}</span>
                    <div className="flex-1">
                      <Link href={step.href} className="font-serif text-lg font-semibold text-ink hover:text-quantum">
                        {step.label}
                      </Link>
                      <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft mt-0.5">
                        {KIND_LABEL[step.kind]} · {step.tag} · about {formatMinutes(step.minutes)}
                      </p>
                      <p className="text-sm text-ink-muted leading-relaxed mt-3">
                        <strong className="text-ink">Why here:</strong> {step.why}
                      </p>
                      <p className="text-sm text-ink mt-3 mb-1 font-medium">Focus on</p>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-ink-muted leading-relaxed">
                        {step.focus.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <p className="text-sm text-ink-muted leading-relaxed mt-3 rounded-lg bg-quantum-50 px-3 py-2">
                        <strong className="text-ink">Check yourself:</strong> {step.check}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="rounded-xl border border-quantum-100 bg-quantum-50 p-4 text-sm text-ink-muted leading-relaxed">
            <strong className="text-ink">Stage milestone:</strong> {stage.milestone}
          </div>
        </section>
      ))}

      <section className="max-w-3xl mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">Pick a pace</h2>
        <p className="text-ink-muted mb-6">
          The same steps, spread over different calendars. Choose the one you can keep up for the whole stretch.
        </p>
        <div className="space-y-6">
          {path.paces.map((p) => (
            <div key={p.name} className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="font-serif text-lg font-semibold text-ink">{p.name}</h3>
              <p className="text-sm text-ink-muted leading-relaxed mt-1 mb-3">{p.summary}</p>
              <dl className="space-y-2 text-sm">
                {p.weeks.map((w) => (
                  <div key={w.label} className="grid grid-cols-[6.5rem_1fr] gap-3">
                    <dt className="font-mono text-xs text-quantum pt-0.5">{w.label}</dt>
                    <dd className="text-ink-muted leading-relaxed">{w.tasks}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Common ways this path goes wrong</h2>
        <ul className="list-disc pl-5 space-y-2.5 text-ink-muted leading-relaxed">
          {path.pitfalls.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <section className="max-w-3xl mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">After this path</h2>
        <div className="space-y-3">
          {path.afterwards.map((a) => (
            <Link key={a.href} href={a.href} className="block rounded-xl border border-line bg-surface p-4 hover:border-quantum transition-colors">
              <p className="text-sm font-medium text-ink">{a.label} →</p>
              <p className="text-sm text-ink-muted leading-relaxed mt-1">{a.why}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-5">
          {path.faq.map((f) => (
            <div key={f.q}>
              <h3 className="font-medium text-ink mb-1">{f.q}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Other learning paths</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {others.map((o) => (
            <Link key={o.id} href={`/learning-paths/${o.id}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum transition-colors">
              <p className="text-sm font-medium text-ink">
                <span aria-hidden="true">{o.icon}</span> {o.title}
              </p>
              <p className="text-xs text-ink-soft mt-1">{o.short}</p>
            </Link>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
    </article>
  );
}
