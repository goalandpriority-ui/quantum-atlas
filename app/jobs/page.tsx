import Link from "next/link";
import { jobRoles } from "@/lib/content/jobs";
import { jobCountries } from "@/lib/content/jobCountries";

export const metadata = {
  title: "Quantum Computing Jobs: Live Openings by Country and Role Guides | QuantumAtlas",
  description:
    "Find quantum computing jobs in the United States, India, Singapore, the UK, Canada, Germany, Australia, the Netherlands and France, with live openings and honest role guides.",
};

const catStyles: Record<string, string> = {
  research: "text-quantum bg-quantum-50",
  software: "text-collapse bg-collapse-50",
  hardware: "text-ink bg-paper border border-line",
  internship: "text-ink-muted bg-paper border border-line",
};

export default function JobsHub() {
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Career Paths</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Computing Jobs</h1>
      <p className="text-ink-muted max-w-2xl mb-3">
        Live openings in nine countries that refresh automatically, plus detailed guides to ten quantum
        roles: what the work is, what you need, how to prepare and what to expect.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        We link to postings published by employers and job boards and do not receive payment from
        employers. Always verify a posting on the employer&apos;s own site.
      </p>

      <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Choose your country</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
        {jobCountries.map((c) => (
          <Link
            key={c.slug}
            href={`/jobs/${c.slug}`}
            className="block rounded-xl border border-line bg-surface p-5 hover:border-quantum transition-colors"
          >
            <p className="text-2xl mb-1" aria-hidden="true">{c.flag}</p>
            <h3 className="font-serif text-lg font-semibold text-ink mb-1">{c.name}</h3>
            <p className="text-sm text-ink-muted leading-relaxed">{c.tagline}</p>
            <p className="text-xs text-quantum mt-3">Live openings and market guide →</p>
          </Link>
        ))}
      </div>

      <h2 className="font-serif text-2xl font-semibold text-ink mb-2">Role guides</h2>
      <p className="text-sm text-ink-soft mb-5">
        Each guide covers the day-to-day, must-have and nice-to-have skills, a learning path with free lessons,
        interview topics, career progression and a reality check.
      </p>
      <div className="grid md:grid-cols-2 gap-5 mb-14">
        {jobRoles.map((r) => (
          <Link
            key={r.slug}
            href={`/jobs/roles/${r.slug}`}
            className="block rounded-xl border border-line bg-surface p-5 hover:border-quantum transition-colors"
          >
            <span className={`inline-block font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-1 mb-2 ${catStyles[r.category]}`}>
              {r.category}
            </span>
            <h3 className="font-serif text-lg font-semibold text-ink leading-snug mb-1">{r.title}</h3>
            <p className="text-xs text-ink-soft mb-2">{r.typicalEmployers}</p>
            <p className="text-sm text-ink-muted leading-relaxed">{r.description}</p>
          </Link>
        ))}
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2>How to read this job market</h2>
        <p>
          Quantum computing is a small field, and the number of openings is tiny compared with general software
          engineering. Most jobs cluster in a few cities, and many require a PhD. That does not mean a career is
          closed to you. Software, security, cloud and control-electronics roles accept strong engineers with a
          visible quantum project record.
        </p>
        <p>
          Be careful with job titles. Some postings use the word quantum for unrelated products, and some roles
          are quantum-adjacent, such as post-quantum cryptography migration or high-performance computing. Read
          the description and ask what you would work on day to day.
        </p>
        <h2>Build the skills</h2>
        <ul>
          <li><Link href="/learn">Learning Center</Link>: foundations and visual lessons.</li>
          <li><Link href="/courses">Courses</Link>: 26 reviewed courses with prerequisite checks.</li>
          <li><Link href="/tracks">Country learning tracks</Link>: India, Singapore and the United States.</li>
          <li><Link href="/salary">Salary guide</Link>: compare cities and skills.</li>
          <li><Link href="/interview-questions">Interview questions</Link>: practise.</li>
        </ul>
      </div>
    </div>
  );
}
