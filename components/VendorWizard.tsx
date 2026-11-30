"use client";

import { useState } from "react";
import Link from "next/link";

type Opt = { v: string; l: string };
type Q = { id: string; q: string; opts: Opt[] };

const questions: Q[] = [
  {
    id: "goal",
    q: "What is your main goal?",
    opts: [
      { v: "learning", l: "Learn quantum programming" },
      { v: "research", l: "Academic or scientific research" },
      { v: "optimization", l: "Test an optimisation problem" },
      { v: "quantum-ml", l: "Explore quantum machine learning" },
      { v: "enterprise", l: "Run a business pilot" },
      { v: "on-prem", l: "Host a system on our own site" },
    ],
  },
  {
    id: "budget",
    q: "What is your budget?",
    opts: [
      { v: "free", l: "Free only" },
      { v: "small", l: "Small, pay as you go" },
      { v: "large", l: "A funded programme or contract" },
    ],
  },
  {
    id: "experience",
    q: "How much quantum experience does your team have?",
    opts: [
      { v: "none", l: "Beginner" },
      { v: "some", l: "Some programming practice" },
      { v: "expert", l: "Experienced researchers" },
    ],
  },
];

type Vend = {
  slug: string;
  name: string;
  tags: string[];
  scores: { maturity: number; ecosystem: number; learner: number; enterprise: number };
  kind: string;
  chooseIf: string;
};

export default function VendorWizard({ vendors }: { vendors: Vend[] }) {
  const [ans, setAns] = useState<Record<string, string>>({});
  const done = questions.every((q) => ans[q.id]);

  function score(v: Vend) {
    let s = 0;
    if (v.tags.includes(ans.goal)) s += 4;
    if (ans.budget === "free") s += v.scores.learner * 1.5;
    if (ans.budget === "small") s += v.scores.learner * 0.8 + v.scores.ecosystem * 0.4;
    if (ans.budget === "large") s += v.scores.enterprise * 1.2;
    if (ans.experience === "none") s += v.scores.learner + v.scores.ecosystem * 0.6;
    if (ans.experience === "some") s += v.scores.ecosystem * 0.6 + v.scores.maturity * 0.4;
    if (ans.experience === "expert") s += v.scores.maturity * 0.6;
    if (ans.goal === "learning" && v.kind === "software") s -= 1;
    return s;
  }

  const ranked = done ? [...vendors].sort((a, b) => score(b) - score(a)).slice(0, 3) : [];

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 max-w-3xl">
      <div className="space-y-5 mb-5">
        {questions.map((q) => (
          <fieldset key={q.id}>
            <legend className="text-sm font-semibold text-ink mb-2">{q.q}</legend>
            <div className="flex flex-wrap gap-2">
              {q.opts.map((o) => (
                <button
                  key={o.v}
                  onClick={() => setAns((a) => ({ ...a, [q.id]: o.v }))}
                  className={`px-3 py-1.5 rounded-full text-xs border ${ans[q.id] === o.v ? "bg-quantum text-white border-quantum" : "border-line text-ink-muted hover:border-quantum"}`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div aria-live="polite">
        {done ? (
          <div className="rounded-xl bg-quantum-50 border border-quantum-100 p-4">
            <p className="font-mono text-xs text-quantum mb-2">Shortlist to investigate</p>
            <ol className="space-y-3">
              {ranked.map((r, i) => (
                <li key={r.slug} className="text-sm">
                  <span className="font-mono text-quantum mr-2">{i + 1}</span>
                  <Link href={`/companies/${r.slug}`} className="font-semibold text-ink hover:text-quantum">{r.name}</Link>
                  <span className="block text-xs text-ink-muted ml-5">{r.chooseIf}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs text-ink-soft mt-3">
              Whatever you pick, start on a free simulator, run a classical baseline, and verify current access terms on the vendor’s site.
            </p>
          </div>
        ) : (
          <p className="text-xs text-ink-soft">Answer all three questions to see a shortlist.</p>
        )}
      </div>
    </div>
  );
}
