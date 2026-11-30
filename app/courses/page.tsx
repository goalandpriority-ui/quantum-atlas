"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { courses, type Course } from "@/lib/content/courses";
import { getCourseExtra, mathLabels, REVIEW_DATE, type CourseExtra } from "@/lib/content/courseExtras";

type Opt = { key: string; label: string };

const costOpts: Opt[] = [
  { key: "all", label: "Any cost" },
  { key: "free", label: "Free" },
  { key: "freemium", label: "Freemium" },
  { key: "paid", label: "Paid" },
];
const levelOpts: Opt[] = [
  { key: "all", label: "Any level" },
  { key: "beginner", label: "Beginner" },
  { key: "intermediate", label: "Intermediate" },
  { key: "advanced", label: "Advanced" },
];
const mathOpts: Opt[] = [
  { key: "all", label: "Any math" },
  { key: "0", label: "No math" },
  { key: "1", label: "Light math or less" },
  { key: "2", label: "Moderate or less" },
];
const certOpts: Opt[] = [
  { key: "all", label: "Any certificate" },
  { key: "None", label: "No certificate" },
  { key: "Free badge", label: "Free badge" },
  { key: "Paid certificate", label: "Paid certificate" },
  { key: "Paid exam", label: "Paid exam" },
];
const goalOpts: Opt[] = [
  { key: "all", label: "Any goal" },
  { key: "career", label: "Career" },
  { key: "research", label: "Research" },
  { key: "curiosity", label: "Curiosity" },
  { key: "security", label: "Security" },
];
const sortOpts: Opt[] = [
  { key: "recommended", label: "Recommended" },
  { key: "level", label: "Easiest first" },
  { key: "time", label: "Shortest first" },
  { key: "math", label: "Least math first" },
  { key: "title", label: "A to Z" },
];

const levelRank: Record<string, number> = { beginner: 0, intermediate: 1, advanced: 2 };
const costRank: Record<string, number> = { free: 0, freemium: 1, paid: 2 };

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

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Opt[];
}) {
  return (
    <label className="block">
      <span className="block font-mono text-[11px] uppercase tracking-wide text-ink-soft mb-1">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-quantum focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.key} value={o.key}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function CoursesPage() {
  const [q, setQ] = useState("");
  const [cost, setCost] = useState("all");
  const [level, setLevel] = useState("all");
  const [math, setMath] = useState("all");
  const [cert, setCert] = useState("all");
  const [goal, setGoal] = useState("all");
  const [sort, setSort] = useState("recommended");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const rows: { c: Course; x: CourseExtra | undefined }[] = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = courses
      .map((c) => ({ c, x: getCourseExtra(c.slug) }))
      .filter(({ c, x }) => {
        if (cost !== "all" && c.cost !== cost) return false;
        if (level !== "all" && c.level !== level) return false;
        if (math !== "all" && x && x.mathReq > Number(math)) return false;
        if (cert !== "all" && x && x.certificate !== cert) return false;
        if (goal !== "all" && x && !x.goals.includes(goal as "career")) return false;
        if (verifiedOnly && !(x && x.status === "confirmed")) return false;
        if (needle) {
          const hay = [c.title, c.provider, c.description, c.format, c.topics.join(" ")]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(needle)) return false;
        }
        return true;
      });
    const arr = [...list];
    arr.sort((a, b) => {
      if (sort === "level") return levelRank[a.c.level] - levelRank[b.c.level];
      if (sort === "time")
        return (a.x?.durationWeeks ?? 99) * (a.x?.weeklyHours ?? 99) -
          (b.x?.durationWeeks ?? 99) * (b.x?.weeklyHours ?? 99);
      if (sort === "math") return (a.x?.mathReq ?? 9) - (b.x?.mathReq ?? 9);
      if (sort === "title") return a.c.title.localeCompare(b.c.title);
      const sa = (a.x?.status === "confirmed" ? 0 : 1) * 10 + costRank[a.c.cost] * 3 + levelRank[a.c.level];
      const sb = (b.x?.status === "confirmed" ? 0 : 1) * 10 + costRank[b.c.cost] * 3 + levelRank[b.c.level];
      return sa - sb;
    });
    return arr;
  }, [q, cost, level, math, cert, goal, sort, verifiedOnly]);

  const active =
    q !== "" || cost !== "all" || level !== "all" || math !== "all" || cert !== "all" || goal !== "all" || verifiedOnly;

  function reset() {
    setQ(""); setCost("all"); setLevel("all"); setMath("all"); setCert("all"); setGoal("all");
    setSort("recommended"); setVerifiedOnly(false);
  }

  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Free &amp; Paid</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Courses</h1>
      <p className="text-ink-muted max-w-2xl mb-3">
        An independent guide to {courses.length} quantum computing courses from universities, vendors and
        learning platforms. Every course page has our honest review, who it suits, who should skip it, a
        prerequisite check you can take in two minutes, and free practice material on this site.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-8">
        We do not receive payment from any course provider. Prices, regional availability, financial aid and
        certificates change, so confirm on the provider&apos;s own site. Entries marked &quot;Check before
        enrolling&quot; could not be fully confirmed at our {REVIEW_DATE} review. Last reviewed: {REVIEW_DATE}.
      </p>

      <Link
        href="/tracks"
        className="flex items-center justify-between gap-3 rounded-xl border border-quantum bg-quantum-50 px-5 py-4 mb-6 hover:shadow-[0_4px_20px_-8px_rgba(52,84,209,0.35)] transition-shadow"
      >
        <span className="text-sm text-ink">
          <strong>Learning from India, Singapore or the United States?</strong> See your country track: national
          programmes, funding, careers and a 12-week plan.
        </span>
        <span className="text-quantum text-sm font-medium whitespace-nowrap">Open tracks →</span>
      </Link>

      <div className="rounded-xl border border-line bg-surface p-5 mb-8">
        <label className="block mb-4">
          <span className="sr-only">Search courses</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by topic, provider or keyword (for example Qiskit, MIT, error correction)"
            className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-quantum focus:outline-none"
          />
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <Select label="Cost" value={cost} onChange={setCost} options={costOpts} />
          <Select label="Level" value={level} onChange={setLevel} options={levelOpts} />
          <Select label="Math needed" value={math} onChange={setMath} options={mathOpts} />
          <Select label="Certificate" value={cert} onChange={setCert} options={certOpts} />
          <Select label="Your goal" value={goal} onChange={setGoal} options={goalOpts} />
          <Select label="Sort by" value={sort} onChange={setSort} options={sortOpts} />
          <label className="flex items-end gap-2 pb-2 col-span-2">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="h-4 w-4 accent-[#3454d1]"
            />
            <span className="text-sm text-ink-muted">Only courses we confirmed</span>
          </label>
        </div>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-ink-muted" aria-live="polite">
            Showing {rows.length} of {courses.length} courses
          </p>
          {active && (
            <button
              onClick={reset}
              className="text-sm text-quantum hover:underline"
              type="button"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-12">
        {rows.map(({ c, x }) => (
          <Link
            key={c.slug}
            href={`/courses/${c.slug}`}
            className="block rounded-xl border border-line bg-surface p-5 hover:border-quantum hover:shadow-[0_4px_20px_-8px_rgba(52,84,209,0.35)] transition-all"
          >
            <h2 className="font-serif text-lg font-semibold text-ink leading-snug mb-1">{c.title}</h2>
            <p className="font-mono text-xs text-quantum mb-3">{c.provider}</p>
            <div className="flex gap-2 mb-3 flex-wrap">
              <span className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-1 ${levelStyles[c.level]}`}>
                {c.level}
              </span>
              <span className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-1 ${costStyles[c.cost]}`}>
                {c.cost}
              </span>
              {x && (
                <span
                  className={`font-mono text-[11px] uppercase tracking-wide rounded-full px-2.5 py-1 ${
                    x.status === "confirmed" ? "text-quantum bg-quantum-50" : "text-collapse bg-collapse-50"
                  }`}
                >
                  {x.status === "confirmed" ? "Verified" : "Check before enrolling"}
                </span>
              )}
            </div>
            <p className="text-sm text-ink-muted leading-relaxed mb-3">{c.description}</p>
            {x && (
              <p className="text-xs text-ink-soft mb-1">
                About {x.durationWeeks} weeks at {x.weeklyHours} hours a week · {mathLabels[x.mathReq]} · Certificate: {x.certificate}
              </p>
            )}
            <p className="text-xs text-ink-soft">{c.format}</p>
          </Link>
        ))}
      </div>

      {rows.length === 0 && (
        <div className="text-center py-10 mb-12">
          <p className="text-ink-muted mb-3">No course matches these filters.</p>
          <button onClick={reset} type="button" className="text-quantum hover:underline text-sm">
            Clear all filters
          </button>
        </div>
      )}

      <section className="prose-quantum max-w-2xl">
        <h2>How to choose a quantum course</h2>
        <p>
          Start with your maths, not the course title. Quantum computing rests on linear algebra and complex
          numbers, and the biggest reason people drop out is a mismatch between the course and their
          background. Each course page includes a short prerequisite check that points you to free lessons on
          this site if you have a gap.
        </p>
        <p>
          If you are new, begin with a free, code-first course, build a few circuits, and only then move to a
          rigorous university course. If you already know linear algebra, a university course will teach you
          the theory properly and a vendor course will teach you the tools.
        </p>
        <h2>For learners in any country</h2>
        <p>
          Most courses here are taught online in English and can be started from anywhere. Availability,
          pricing in your currency, financial aid and certificate recognition vary by country and change over
          time, so check the provider&apos;s page before you pay. Free options (open course materials and free
          textbooks) are marked, and many paid platforms let you audit or preview content before committing.
        </p>
        <h2>How we review</h2>
        <p>
          We read the provider&apos;s own course page, note what it actually offers, and write our opinion
          independently. When we cannot confirm a detail, we say so and mark the course instead of guessing.
          Corrections are welcome through our contact page.
        </p>
      </section>
    </div>
  );
}
