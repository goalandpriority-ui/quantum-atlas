import Link from "next/link";
import { Course, courses } from "@/lib/content/courses";
import { getCourseExtra, mathLabels } from "@/lib/content/courseExtras";
import { getCourseGuide, COURSES_CHECKED } from "@/lib/content/courseGuides";
import CoursePrereqCheck from "@/components/CoursePrereqCheck";

const levelStyles: Record<string, string> = {
  beginner: "text-quantum bg-quantum-50",
  intermediate: "text-collapse bg-collapse-50",
  advanced: "text-ink bg-paper border border-line",
};

const costStyles: Record<string, string> = {
  free: "text-quantum bg-quantum-50",
  freemium: "text-ink-muted bg-paper border border-line",
  paid: "text-collapse bg-collapse-50",
};

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface p-3">
      <p className="font-mono text-[10px] uppercase tracking-wide text-ink-soft mb-1">{label}</p>
      <p className="text-sm font-medium text-ink">{value}</p>
    </div>
  );
}

export default function CoursePage({ course }: { course: Course }) {
  const extra = getCourseExtra(course.slug);
  const guide = getCourseGuide(course.slug);
  const prepare = [...(guide?.prepare ?? []), ...(extra?.practice ?? [])].filter((x, i, a) => a.findIndex((y) => y.href === x.href) === i);

  const related = courses
    .filter((c) => c.slug !== course.slug)
    .map((c) => {
      const e = getCourseExtra(c.slug);
      let score = 0;
      if (c.level === course.level) score += 2;
      if (c.cost === "free") score += 1;
      if (extra && e) score += e.goals.filter((g) => extra.goals.includes(g)).length;
      return { c, score, confirmed: e?.status === "confirmed" };
    })
    .sort((a, b) => b.score + (b.confirmed ? 1 : 0) - (a.score + (a.confirmed ? 1 : 0)))
    .slice(0, 3)
    .map((x) => x.c);

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: course.title,
        description: course.description,
        provider: { "@type": "Organization", name: course.provider },
        url: course.url,
      },
      ...(extra
        ? [
            {
              "@type": "FAQPage",
              mainEntity: extra.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  }).replace(/</g, "\\u003c");

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">
        <Link href="/courses" className="hover:underline">
          Courses
        </Link>{" "}
        · Course guide
      </p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-3">{course.title}</h1>
      <p className="text-lg text-quantum font-medium mb-6">{course.provider}</p>

      <div className="flex gap-2 mb-6 flex-wrap">
        <span className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-3 py-1 ${levelStyles[course.level]}`}>{course.level}</span>
        <span className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-3 py-1 ${costStyles[course.cost]}`}>{course.cost}</span>
        {extra && (
          <span
            className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-3 py-1 border ${
              extra.status === "confirmed" ? "border-emerald-500/50 text-emerald-600 dark:text-emerald-300" : "border-amber-500/50 text-amber-600 dark:text-amber-300"
            }`}
          >
            {extra.status === "confirmed" ? `Checked ${COURSES_CHECKED}` : "Could not be checked"}
          </span>
        )}
      </div>

      {extra && (
        <div
          className={`max-w-2xl rounded-lg border-l-4 bg-surface px-4 py-3 text-sm leading-relaxed text-ink-muted mb-8 ${
            extra.status === "confirmed" ? "border-emerald-500/60" : "border-amber-500/60"
          }`}
        >
          <p className="font-semibold text-ink mb-1">Checked {extra.lastReviewed}</p>
          {extra.statusNote}
        </div>
      )}

      <p className="text-ink-muted leading-relaxed max-w-2xl mb-8">{course.description}</p>

      {extra && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mb-10">
          <Fact label="Math" value={mathLabels[extra.mathReq]} />
          <Fact label="Coding" value={extra.coding} />
          <Fact label="Time (our estimate)" value={`about ${extra.weeklyHours} h/week for ${extra.durationWeeks} weeks`} />
          <Fact label="Credential" value={extra.certificate} />
          <Fact label="Format" value={extra.formats.join(", ")} />
          <Fact label="Provider type" value={course.providerType} />
          <Fact label="Best for" value={extra.goals.join(", ")} />
          <Fact label="Cost" value={course.cost} />
        </div>
      )}

      <div className="prose-quantum max-w-2xl">
        <h2>What it covers</h2>
        <ul>
          {course.topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p>
          <strong>Format:</strong> {course.format}
        </p>
        <p>
          <strong>Prerequisites listed:</strong> {course.prerequisites}
        </p>

        {guide &&
          guide.sections.map((sec) => (
            <section key={sec.h}>
              <h2>{sec.h}</h2>
              {sec.p?.map((x) => (
                <p key={x.slice(0, 40)}>{x}</p>
              ))}
              {sec.list && (
                <ul>
                  {sec.list.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

        {extra && (
          <>
            <h2>Our take</h2>
            <p className="text-sm text-ink-soft">Based on the course&apos;s own page and materials, not on completing it for a grade.</p>
            <p>{extra.verdict}</p>

            <h2>Who it is for</h2>
            <ul>
              {extra.forWho.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h2>Who should skip it</h2>
            <ul>
              {extra.notFor.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>

            <h2>Pros and cons</h2>
            <div className="not-prose grid sm:grid-cols-2 gap-4">
              <div className="rounded-lg border border-emerald-500/30 bg-surface p-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-emerald-600 dark:text-emerald-300 mb-2">Pros</p>
                <ul className="list-disc ml-4 text-sm text-ink-muted space-y-1">
                  {extra.pros.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-rose-500/30 bg-surface p-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-rose-600 dark:text-rose-300 mb-2">Cons</p>
                <ul className="list-disc ml-4 text-sm text-ink-muted space-y-1">
                  {extra.cons.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h2>After this course you should be able to</h2>
            <ul>
              {extra.outcomes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>

            <h2>Are you ready for it?</h2>
            <CoursePrereqCheck courseTitle={course.title} needs={{ math: extra.mathReq, programming: extra.progReq, quantum: extra.quantumReq }} />

            <h2>Prepare and practise on QuantumAtlas</h2>
            <ul>
              {prepare.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="text-quantum hover:underline">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>

            {guide && (
              <>
                <h2>How we checked this course</h2>
                <p>
                  On {COURSES_CHECKED} we read the{" "}
                  <a href={guide.checked.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">
                    {guide.checked.label}
                  </a>
                  . This is what it showed:
                </p>
                <ul>
                  {guide.checked.found.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p>What we could not confirm:</p>
                <ul>
                  {guide.checked.notFound.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p>Everything else on this page, including the time estimates, study plans and our take, is our own advice.</p>
              </>
            )}

            <h2>Frequently asked questions</h2>
            {extra.faq.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </>
        )}

        <div className="not-prose my-8">
          <a
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-quantum px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
          >
            Open the official page →
          </a>
          <p className="text-xs text-ink-soft mt-2">
            External site. Prices, dates, and availability are set by the provider and can change. We do not receive payment for these links.
          </p>
        </div>

        <h2>Similar courses</h2>
        <ul>
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/courses/${r.slug}`} className="text-quantum hover:underline">
                {r.title}
              </Link>{" "}
              <span className="text-ink-soft text-sm">({r.provider}, {r.cost})</span>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/courses" className="text-quantum hover:underline">
            ← All courses
          </Link>
        </p>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </article>
  );
}
