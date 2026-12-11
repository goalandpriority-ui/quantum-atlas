import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { topics, getTopic, INTERVIEW_REVIEWED } from "@/lib/content/interviewQuestions";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { noindexRobots } from "@/lib/seo/noindex";

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({ topic: t.slug }));
}

export function generateMetadata({ params }: { params: { topic: string } }): Metadata {
  const t = getTopic(params.topic);
  if (!t) return {};
  return {
    robots: noindexRobots,
    title: `${t.title}: Quantum Computing Interview Questions and Answers`,
    description: `${t.questions.length} interview questions with model answers on ${t.title.toLowerCase()}. ${t.summary}`,
    alternates: { canonical: `/interview-questions/${t.slug}` },
  };
}

const levelColor: Record<string, string> = { Beginner: "text-quantum", Intermediate: "text-ink", Advanced: "text-collapse" };

export default function TopicPage({ params }: { params: { topic: string } }) {
  const t = getTopic(params.topic);
  if (!t) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: `${t.title}: quantum computing interview questions`, url: `${SITE_URL}/interview-questions/${t.slug}`, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: t.questions.map((q) => ({ "@type": "Question", name: q.q, acceptedAnswer: { "@type": "Answer", text: q.a } })) },
    ],
  };
  const idx = topics.findIndex((x) => x.slug === t.slug);
  const prev = idx > 0 ? topics[idx - 1] : null;
  const next = idx < topics.length - 1 ? topics[idx + 1] : null;

  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/interview-questions" className="hover:text-quantum">Interview questions</Link> / {t.title}</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">{t.title}</h1>
      <p className="text-ink-muted max-w-2xl leading-relaxed mb-2">{t.intro}</p>
      <p className="text-xs text-ink-soft mb-10">{t.questions.length} questions. Reviewed {INTERVIEW_REVIEWED}. Answers are model answers to adapt, not scripts to memorise.</p>

      <div className="grid md:grid-cols-2 gap-4 mb-10">
        <section className="rounded-xl border border-line bg-surface p-5">
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">What interviewers test</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{t.tests.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section className="rounded-xl border border-line bg-surface p-5">
          <h2 className="font-serif text-lg font-semibold text-ink mb-2">How to answer well</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{t.tips.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>

      <section className="space-y-6 mb-12">
        {t.questions.map((q, n) => (
          <article key={q.q} className="rounded-xl border border-line bg-surface p-5">
            <p className={`font-mono text-[10px] uppercase tracking-widest mb-1 ${levelColor[q.level]}`}>{n + 1} · {q.level}</p>
            <h2 className="font-serif text-lg font-semibold text-ink mb-2">{q.q}</h2>
            <p className="text-sm text-ink-muted leading-relaxed mb-2">{q.a}</p>
            {q.follow && <p className="text-sm text-ink-muted"><span className="font-medium text-ink">Likely follow-up:</span> {q.follow}</p>}
            {q.mistake && <p className="text-sm text-ink-muted"><span className="font-medium text-collapse">Common mistake:</span> {q.mistake}</p>}
            {q.links && q.links.length > 0 && (
              <p className="text-sm text-ink-muted mt-1">
                <span className="font-medium text-ink">Go deeper:</span>{" "}
                {q.links.map((l, i) => (
                  <span key={l.href}>{i > 0 && " · "}<Link href={l.href} className="text-quantum underline">{l.label}</Link></span>
                ))}
              </p>
            )}
          </article>
        ))}
      </section>

      <section className="mb-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Keep studying</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {t.related.map((r) => (
            <li key={r.href}><Link href={r.href} className="block rounded-lg border border-line bg-surface px-4 py-2 text-sm text-quantum hover:border-quantum">{r.label}</Link></li>
          ))}
        </ul>
      </section>

      <div className="flex justify-between text-sm">
        {prev ? <Link href={`/interview-questions/${prev.slug}`} className="text-quantum">← {prev.title}</Link> : <span />}
        {next ? <Link href={`/interview-questions/${next.slug}`} className="text-quantum">{next.title} →</Link> : <span />}
      </div>
    </div>
  );
}
