import Link from "next/link";
import type { Metadata } from "next";
import {
  LEARNING_PATHS_REVIEWED,
  formatMinutes,
  learningPaths,
  pathMinutes,
  pathStepCount,
} from "@/lib/content/learningPaths";

export const metadata: Metadata = {
  title: "Quantum Computing Learning Paths: Guided Routes by Goal and Background",
  description:
    "Eight guided quantum computing learning paths with stages, week-by-week plans, self-checks and milestones: software engineer, cryptography, research, business, beginner, interview prep, hardware and networking.",
  alternates: { canonical: "/learning-paths" },
};

const CHOOSER: { goal: string; id: string }[] = [
  { goal: "I want to write and run quantum code", id: "qse" },
  { goal: "I need to understand the threat to encryption", id: "crypto" },
  { goal: "I want a rigorous theory foundation", id: "researcher" },
  { goal: "I make decisions about budgets, vendors or strategy", id: "business" },
  { goal: "I just want to understand what this is", id: "curious" },
  { goal: "I have an exam or interview coming up", id: "interview" },
  { goal: "I want to know how the machines are built and why errors matter", id: "hardware" },
  { goal: "I am interested in quantum communication and the quantum internet", id: "networking" },
];

export default function LearningPathsPage() {
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Curated Curriculum</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Learning Paths</h1>
      <p className="text-ink-muted max-w-2xl mb-4">
        The Learning Centre has 42 lessons across 10 levels, and the site has many more pages on algorithms, hardware, research
        and industries. A learning path puts a sequence on top of them for one goal. Each path below has its own page with
        stages, a reason for every step, a self-check question for every step, and week-by-week plans.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        Last reviewed: {LEARNING_PATHS_REVIEWED}. Times count reading only, at 230 words per minute for lessons.
      </p>

      <section className="max-w-3xl mb-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Which path is yours?</h2>
        <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
          {CHOOSER.map((c) => {
            const p = learningPaths.find((x) => x.id === c.id)!;
            return (
              <li key={c.id}>
                <Link href={`/learning-paths/${p.id}`} className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-quantum-50 transition-colors">
                  <span className="text-sm text-ink">{c.goal}</span>
                  <span className="text-xs font-mono text-quantum shrink-0">{p.icon} {p.title.split(":")[0]} →</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="grid md:grid-cols-2 gap-5 mb-14">
        {learningPaths.map((p) => (
          <Link key={p.id} href={`/learning-paths/${p.id}`} className="rounded-2xl border border-line bg-surface p-6 hover:border-quantum transition-colors">
            <p className="text-3xl mb-2" aria-hidden="true">{p.icon}</p>
            <h2 className="font-serif text-xl font-semibold text-ink mb-2">{p.title}</h2>
            <p className="text-sm text-ink-muted leading-relaxed mb-4">{p.short}</p>
            <p className="font-mono text-xs text-ink-soft">
              {pathStepCount(p)} steps · {formatMinutes(pathMinutes(p))} · {p.difficulty}
            </p>
          </Link>
        ))}
      </section>

      <section className="max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">How to use a path well</h2>
        <ul className="list-disc pl-5 space-y-2.5 text-ink-muted leading-relaxed">
          <li>Read the self-check first. If you can answer most questions, start at a later stage. If not, start at the first.</li>
          <li>Answer each step’s check question out loud or on paper before you move on. A step you can only recognise is not yet a step you know.</li>
          <li>Do the labs. The lessons give the numbers and the labs let you change them and watch what happens.</li>
          <li>Paths overlap on purpose. Finishing one makes the next shorter, because most of it is already behind you.</li>
          <li>
            Looking for country-specific advice on programmes, funding and careers instead? See the{" "}
            <Link href="/tracks" className="text-quantum hover:underline">country tracks</Link>, or browse{" "}
            <Link href="/courses" className="text-quantum hover:underline">outside courses</Link>.
          </li>
        </ul>
      </section>
    </div>
  );
}
