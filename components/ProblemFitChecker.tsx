"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  { id: "q1", text: "Does the problem involve simulating molecules, materials or other quantum systems?", yes: 3 },
  { id: "q2", text: "Is it about factoring large integers or computing discrete logarithms?", yes: 3 },
  { id: "q3", text: "Is it a search or optimisation problem with no known structure to exploit?", yes: 1 },
  { id: "q4", text: "Does it need to process a very large amount of input data (gigabytes or more)?", yes: -3 },
  { id: "q5", text: "Does a good classical method (such as a solver, heuristic or GPU model) already work well enough?", yes: -2 },
  { id: "q6", text: "Is the answer needed in real time, at low cost, on ordinary hardware?", yes: -2 },
];

export default function ProblemFitChecker() {
  const [a, setA] = useState<Record<string, boolean>>({});
  const score = questions.reduce((s, q) => s + (a[q.id] ? q.yes : 0), 0);
  const answered = Object.keys(a).length;

  let verdict = "Answer the questions above to see where your problem sits.";
  let detail = "";
  let link: { href: string; label: string } | null = null;
  if (answered > 0) {
    if (score >= 3) {
      verdict = "Worth watching for quantum, in the long term.";
      detail = "Problems of this type are where the strongest theoretical case for quantum computers exists. Practical machines are still years away for useful sizes, so today the sensible step is to learn the tools and track the research.";
      link = { href: "/learn/quantum-simulation-deep-dive", label: "Read the quantum simulation deep dive" };
    } else if (score >= 1) {
      verdict = "Possible, but the case is uncertain.";
      detail = "Quantum methods may give a modest speedup, or none, depending on the details. Test against the best classical method before assuming quantum will help.";
      link = { href: "/algorithms/qaoa", label: "See how QAOA approaches optimisation" };
    } else {
      verdict = "Stay classical.";
      detail = "For this kind of problem a classical computer is faster, cheaper and more reliable, and that is unlikely to change. Improving the classical approach is the better investment.";
      link = { href: "/quantum-vs-supercomputers", label: "Compare with classical supercomputers" };
    }
  }

  return (
    <div className="rounded-xl border border-line bg-surface p-5 my-8 max-w-3xl not-prose">
      <p className="font-mono text-[11px] uppercase tracking-widest text-quantum mb-1">Interactive</p>
      <h3 className="font-serif text-xl font-semibold text-ink mb-4">Does my problem belong on a quantum computer?</h3>
      <ul className="space-y-3">
        {questions.map((q) => (
          <li key={q.id} className="text-sm text-ink">
            <p className="mb-1">{q.text}</p>
            <div className="flex gap-2">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  onClick={() => setA((p) => ({ ...p, [q.id]: v }))}
                  className={`px-3 py-1 rounded-full border text-xs font-medium ${a[q.id] === v ? "bg-quantum text-white border-quantum" : "border-line text-ink-muted hover:border-quantum"}`}
                >
                  {v ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-5 rounded-lg bg-quantum-50 p-4" aria-live="polite">
        <p className="font-semibold text-ink text-sm">{verdict}</p>
        {detail && <p className="text-sm text-ink-muted mt-1">{detail}</p>}
        {link && <Link href={link.href} className="text-sm text-quantum hover:underline inline-block mt-2">{link.label} →</Link>}
      </div>
      <p className="text-xs text-ink-soft mt-3">A simplified guide for learning. It is not professional advice for a real project.</p>
    </div>
  );
}
