import Link from "next/link";
import { dictionaryTerms } from "@/lib/content/dictionary";
import { algorithms } from "@/lib/content/algorithms";
import { processors } from "@/lib/content/hardware";
import { companies } from "@/lib/content/companies";
import { industries } from "@/lib/content/industries";
import { researchPapers } from "@/lib/content/research";
import { learningLevels } from "@/lib/content/learning";
import { courses } from "@/lib/content/courses";
import { people } from "@/lib/content/people";
import { mythTopics } from "@/lib/content/myths";
import { futureTopics } from "@/lib/content/future";
import { calculators } from "@/lib/content/calculators";
import { jobCountries } from "@/lib/content/jobCountries";
import { tracks } from "@/lib/content/tracks";
import { SITE_OWNER, SITE_OWNER_X, SITE_OWNER_X_HANDLE, SITE_NAME, SITE_URL, CONTACT_EMAIL, POLICY_REVIEWED } from "@/lib/siteInfo";

export const metadata = {
  title: "About QuantumAtlas: An Independent Guide to Quantum Computing",
  description:
    "Who runs QuantumAtlas, why it exists, what it covers, how it is funded and how we keep it accurate and independent.",
};

export default function AboutPage() {
  const lessons = learningLevels.reduce((n, l) => n + l.articles.length, 0);
  const stats = [
    { n: dictionaryTerms.length, l: "dictionary terms", href: "/dictionary" },
    { n: algorithms.length, l: "algorithm pages", href: "/algorithms" },
    { n: processors.length, l: "processors profiled", href: "/hardware" },
    { n: companies.length, l: "companies", href: "/companies" },
    { n: industries.length, l: "industries", href: "/industries" },
    { n: researchPapers.length, l: "research summaries", href: "/research" },
    { n: lessons, l: "lessons", href: "/learn" },
    { n: courses.length, l: "courses reviewed", href: "/courses" },
    { n: mythTopics.length, l: "myths checked", href: "/myths" },
    { n: futureTopics.length, l: "future topics", href: "/future" },
    { n: calculators.length, l: "calculators", href: "/tools" },
    { n: people.length, l: "pioneer profiles", href: "/people" },
    { n: jobCountries.length, l: "job country pages", href: "/jobs" },
    { n: tracks.length, l: "country learning tracks", href: "/tracks" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/about`,
    name: `About ${SITE_NAME}`,
    mainEntity: {
      "@type": "Person",
      name: SITE_OWNER,
      sameAs: [SITE_OWNER_X],
      jobTitle: "Independent web developer",
      worksFor: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
  };

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">About</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-5">About QuantumAtlas</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-10">
        QuantumAtlas is an independent guide to quantum computing for students, engineers, job seekers and curious readers. It is built to be accurate, readable and honest about both the promise and the limits of the field.
      </p>

      <div className="prose-quantum max-w-2xl">
        <h2>Why this site exists</h2>
        <p>
          Information about quantum computing tends to fall into two groups: dense academic papers written for physicists, and marketing copy that overstates what current hardware can do. Learners and professionals who want a clear middle path are left to piece it together themselves.
        </p>
        <p>
          QuantumAtlas tries to fill that gap. It explains the ideas from first principles, compares the technology with classical computing and AI, tracks the companies, hardware and research, and helps people find learning routes and jobs in the countries where most readers live.
        </p>

        <h2>Who runs it</h2>
        <p>
          QuantumAtlas is built and maintained by {SITE_OWNER}, an independent web developer. It is a one-person project, not a company or institution, and it has no hardware, research or commercial ties to the quantum companies it covers. You can reach the site at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or follow {SITE_OWNER} on X at{" "}
          <a href={SITE_OWNER_X} rel="noopener noreferrer me" target="_blank">{SITE_OWNER_X_HANDLE}</a>.
        </p>
        <p>
          Because the field is highly technical, the site relies on published sources rather than personal authority. Claims are meant to trace back to papers, standards or official announcements, and our rules are on the <Link href="/editorial-policy">editorial policy</Link> page.
        </p>

        <h2>What you will find here</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 my-6 max-w-3xl">
        {stats.map((s) => (
          <Link key={s.l} href={s.href} className="rounded-xl border border-line bg-surface p-3 hover:border-quantum transition-colors">
            <p className="font-serif text-2xl font-semibold text-quantum">{s.n}</p>
            <p className="text-xs text-ink-muted">{s.l}</p>
          </Link>
        ))}
      </div>

      <div className="prose-quantum max-w-2xl">
        <p>
          There are also <Link href="/news">live quantum news</Link>, live <Link href="/jobs">job listings</Link> and{" "}
          <Link href="/salary">salary data from real postings</Link> for nine countries, and in-depth comparisons such as{" "}
          <Link href="/quantum-vs-classical">quantum vs classical</Link>, <Link href="/quantum-vs-ai">quantum vs AI</Link>,{" "}
          <Link href="/quantum-vs-supercomputers">quantum vs supercomputers</Link> and <Link href="/quantum-vs-blockchain">quantum vs blockchain</Link>.
        </p>

        <h2>How we approach accuracy</h2>
        <p>
          We separate what has been proven (such as the speedups of Shor’s and Grover’s algorithms), what is strongly believed but unproven (such as the hardness assumptions behind cryptography), and what is speculative (such as timelines for large fault-tolerant machines). We also name the best classical alternative whenever a quantum advantage is discussed, because advantage is always relative.
        </p>
        <p>
          Not every page carries the same certainty. The editorial policy explains our five levels of content, from textbook science to automated live data, and how each is checked. Dates on pages show when information was last reviewed. Our <Link href="/myths">myths section</Link> exists to correct common misunderstandings, including ones repeated by respectable sources.
        </p>

        <h2>How the site is funded</h2>
        <p>
          QuantumAtlas shows advertising through Google AdSense. That revenue covers hosting and development time. Advertisers have no say in what we write. We do not take payment for coverage, rankings or favourable descriptions, and company mentions reflect relevance, not relationships. If this ever changes, we will say so on the page where it applies.
        </p>

        <h2>Live data and automation</h2>
        <p>
          News, jobs and salary pages update automatically from third-party sources. We show only headlines, short excerpts and links for news, and we state exactly where each dataset comes from on the <Link href="/data-sources">data sources page</Link>.
        </p>

        <h2>Corrections and feedback</h2>
        <p>
          If you spot an error or an outdated claim, please tell us through the <Link href="/contact">contact page</Link>, ideally with the page address and a source. Valid corrections are made and the review date updated.
        </p>

        <h2>Who this site is for</h2>
        <ul>
          <li><strong>Students</strong> starting from zero, with a structured <Link href="/learn">Learning Center</Link>, <Link href="/learning-paths">learning paths</Link> and <Link href="/roadmap">roadmap</Link>.</li>
          <li><strong>Software engineers</strong> considering a move into the field, with <Link href="/courses">course reviews</Link> and <Link href="/tracks">country tracks</Link> for India, Singapore and the United States.</li>
          <li><strong>Job seekers</strong> looking at live openings and role guides.</li>
          <li><strong>Journalists, analysts and policy readers</strong> who need accurate background and a way to judge claims, starting with <Link href="/news/how-to-read-quantum-news">how to read quantum news</Link>.</li>
        </ul>

        <h2>What we are not</h2>
        <p>
          We are not a quantum hardware company, a research lab, a recruiter or an investment adviser. We do not sell quantum services. Nothing on the site is professional, legal, financial or security advice. See the <Link href="/disclaimer">disclaimer</Link>.
        </p>

        <p className="text-sm text-ink-soft">This page was last reviewed in {POLICY_REVIEWED}.</p>
      </div>

      <div className="mt-12 rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Trust and transparency</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/editorial-policy" className="text-quantum hover:underline">→ Editorial policy</Link>
          <Link href="/data-sources" className="text-quantum hover:underline">→ Data sources and methods</Link>
          <Link href="/contact" className="text-quantum hover:underline">→ Contact and corrections</Link>
          <Link href="/privacy-policy" className="text-quantum hover:underline">→ Privacy policy</Link>
          <a href={SITE_OWNER_X} rel="noopener noreferrer me" target="_blank" className="text-quantum hover:underline">→ {SITE_OWNER} on X ({SITE_OWNER_X_HANDLE})</a>
        </div>
      </div>
    </article>
  );
}
