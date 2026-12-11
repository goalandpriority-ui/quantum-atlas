import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { jobRoles, getJobBySlug } from "@/lib/content/jobs";
import { getRoleDetail } from "@/lib/content/jobRoleDetails";
import { courses } from "@/lib/content/courses";
import { jobCountries } from "@/lib/content/jobCountries";
import { noindexRobots } from "@/lib/seo/noindex";

export const dynamicParams = false;

export function generateStaticParams() {
  return jobRoles.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = getJobBySlug(params.slug);
  if (!r) return {};
  return {
    robots: noindexRobots,
    title: `${r.title}: Skills, Path, Interview Topics and Reality Check`,
    description: r.description.slice(0, 155),
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const role = getJobBySlug(params.slug);
  const d = getRoleDetail(params.slug);
  if (!role || !d) return notFound();
  const recommended = d.courseSlugs
    .map((s) => courses.find((c) => c.slug === s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const faqJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Role Guide · {role.category}</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-3">{role.title}</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-3">{role.description}</p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        Typical employers: {role.typicalEmployers}. Typical background: {role.typicalBackground}
      </p>

      <div className="prose-quantum max-w-2xl">
        <h2>What this role is</h2>
        {d.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <h2>A typical week</h2>
        <ul>{d.dayToDay.map((x) => <li key={x}>{x}</li>)}</ul>

        <h2>Skills you must have</h2>
        <ul>{d.mustHave.map((x) => <li key={x}>{x}</li>)}</ul>

        <h2>Skills that help</h2>
        <ul>{d.niceToHave.map((x) => <li key={x}>{x}</li>)}</ul>

        <h2>How to prepare, step by step</h2>
        <ol>
          {d.learnPath.map((s) => (
            <li key={s.step}>
              {s.step}{" "}
              {s.links.map((l, i) => (
                <span key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                  {i < s.links.length - 1 ? ", " : ""}
                </span>
              ))}
            </li>
          ))}
        </ol>

        <h2>What interviews cover</h2>
        <ul>{d.interview.map((x) => <li key={x}>{x}</li>)}</ul>
        <p>Practise with our <Link href="/interview-questions">interview questions</Link>.</p>

        <h2>Career progression</h2>
        <ol>{d.careerPath.map((x) => <li key={x}>{x}</li>)}</ol>

        <h2>A reality check</h2>
        <ul>{d.reality.map((x) => <li key={x}>{x}</li>)}</ul>

        <h2>Common skills in postings</h2>
        <p>{role.commonSkills.join(", ")}.</p>
      </div>

      {recommended.length > 0 && (
        <section className="max-w-3xl my-12">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Courses that fit this role</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {recommended.map((c) => (
              <Link key={c.slug} href={`/courses/${c.slug}`} className="block rounded-xl border border-line bg-surface p-4 hover:border-quantum transition-colors">
                <p className="font-serif text-base font-semibold text-ink mb-1">{c.title}</p>
                <p className="font-mono text-xs text-quantum">{c.provider} · {c.cost} · {c.level}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-3xl my-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">See live openings by country</h2>
        <div className="flex flex-wrap gap-2">
          {jobCountries.map((c) => (
            <Link key={c.slug} href={`/jobs/${c.slug}`} className="text-sm text-quantum border border-line rounded-full px-3 py-1 hover:border-quantum">
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <div className="prose-quantum max-w-2xl">
        <h2>Frequently asked questions</h2>
        {d.faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
        <blockquote>
          This guide is for education and describes typical roles. Requirements vary by employer. We do not quote
          salaries here because published figures are unreliable, so use live postings and our{" "}
          <Link href="/salary">salary guide</Link> for context.
        </blockquote>
        <p><Link href="/jobs">← All jobs and role guides</Link></p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
    </article>
  );
}
