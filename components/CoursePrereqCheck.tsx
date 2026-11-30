"use client";

import { useState } from "react";
import Link from "next/link";

type Domain = "math" | "programming" | "quantum";

const QUESTIONS: { domain: Domain; q: string; options: string[]; answer: number; why: string }[] = [
  { domain: "math", q: "What is (1 + i)(1 − i)?", options: ["0", "2", "1 + i", "−2"], answer: 1, why: "Expanding gives 1 − i², and i² = −1, so the result is 2." },
  { domain: "math", q: "Multiplying the matrix [[0, 1], [1, 0]] by the column vector (1, 0) gives:", options: ["(1, 0)", "(0, 1)", "(1, 1)", "(0, 0)"], answer: 1, why: "This matrix swaps the two entries, which is exactly what the quantum X gate does." },
  { domain: "math", q: "A qubit has amplitudes 0.6 for outcome 0 and 0.8 for outcome 1. The probability of measuring 1 is:", options: ["80%", "64%", "36%", "48%"], answer: 1, why: "Probabilities are the squares of amplitudes: 0.8² = 0.64." },
  { domain: "programming", q: "In Python, what does [x * x for x in range(4)] produce?", options: ["[0, 1, 4, 9]", "[1, 4, 9, 16]", "[0, 2, 4, 6]", "[1, 2, 3, 4]"], answer: 0, why: "range(4) gives 0, 1, 2, 3, and each value is squared." },
  { domain: "programming", q: "def f(n): return 1 if n < 2 else n * f(n - 1). What is f(4)?", options: ["10", "16", "24", "12"], answer: 2, why: "This is a recursive factorial: 4 × 3 × 2 × 1 = 24." },
  { domain: "quantum", q: "A qubit is in an equal superposition of 0 and 1. When you measure it once, you get:", options: ["Both 0 and 1 at once", "Either 0 or 1, at random", "Always 0", "A number between 0 and 1"], answer: 1, why: "A measurement gives one definite outcome, with probabilities set by the amplitudes." },
  { domain: "quantum", q: "Which gate turns |0⟩ into an equal superposition of |0⟩ and |1⟩?", options: ["Hadamard (H)", "Pauli-X", "CNOT", "Pauli-Z"], answer: 0, why: "The Hadamard gate maps |0⟩ to (|0⟩ + |1⟩)/√2." },
];

const MAX: Record<Domain, number> = { math: 3, programming: 2, quantum: 2 };
const LABEL: Record<Domain, string> = { math: "Math", programming: "Programming", quantum: "Quantum basics" };
const LESSONS: Record<Domain, { label: string; href: string }[]> = {
  math: [
    { label: "Linear algebra for quantum computing", href: "/learn/linear-algebra-for-quantum-computing" },
    { label: "The math of a qubit", href: "/learn/the-math-of-a-qubit" },
  ],
  programming: [
    { label: "Choosing your first framework", href: "/learn/choosing-your-first-quantum-framework" },
    { label: "Your first Qiskit circuit", href: "/learn/your-first-qiskit-circuit" },
  ],
  quantum: [
    { label: "What is a qubit?", href: "/learn/what-is-a-qubit" },
    { label: "Quantum gates", href: "/learn/quantum-gates" },
    { label: "Superposition", href: "/learn/superposition" },
  ],
};

export default function CoursePrereqCheck({
  courseTitle,
  needs,
}: {
  courseTitle: string;
  needs: { math: number; programming: number; quantum: number };
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(QUESTIONS.map(() => null));
  const [done, setDone] = useState(false);

  const answered = answers.filter((a) => a !== null).length;
  const scores: Record<Domain, number> = { math: 0, programming: 0, quantum: 0 };
  QUESTIONS.forEach((q, i) => {
    if (answers[i] === q.answer) scores[q.domain] += 1;
  });
  const gaps = (Object.keys(MAX) as Domain[]).filter((d) => scores[d] < needs[d]);

  return (
    <div className="rounded-xl border border-line bg-surface p-5 not-prose">
      <p className="text-sm text-ink-muted mb-4 leading-relaxed">
        Seven quick questions, about two minutes. We compare your answers with what <span className="text-ink font-medium">{courseTitle}</span>{" "}
        expects and point you to lessons for any gaps. Nothing is stored.
      </p>

      {!done && (
        <div className="space-y-5">
          {QUESTIONS.map((q, i) => (
            <div key={q.q}>
              <p className="text-sm font-medium text-ink mb-2">
                {i + 1}. {q.q}
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {q.options.map((o, j) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setAnswers(answers.map((a, k) => (k === i ? j : a)))}
                    className={`text-left rounded-lg border px-3 py-2 text-sm transition-colors ${
                      answers[i] === j ? "border-quantum bg-quantum-50 text-ink" : "border-line text-ink-muted hover:border-quantum"
                    }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button
            type="button"
            disabled={answered < QUESTIONS.length}
            onClick={() => setDone(true)}
            className="rounded-lg bg-quantum px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            {answered < QUESTIONS.length ? `Answer all questions (${answered}/${QUESTIONS.length})` : "See my result"}
          </button>
        </div>
      )}

      {done && (
        <div>
          <div className="space-y-3 mb-5">
            {(Object.keys(MAX) as Domain[]).map((d) => {
              const need = needs[d];
              const ok = scores[d] >= need;
              return (
                <div key={d}>
                  <div className="flex justify-between text-xs text-ink-muted mb-1">
                    <span>{LABEL[d]}</span>
                    <span className="font-mono text-ink">
                      you {scores[d]}/{MAX[d]} · needed {need}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-line/40 overflow-hidden relative">
                    <div className={`h-full rounded-full ${ok ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${(scores[d] / MAX[d]) * 100}%` }} />
                    {need > 0 && <div className="absolute top-0 h-full w-0.5 bg-ink" style={{ left: `${(need / MAX[d]) * 100}%` }} />}
                  </div>
                </div>
              );
            })}
          </div>

          {gaps.length === 0 ? (
            <div className="rounded-lg border-l-4 border-emerald-500/60 bg-paper px-4 py-3 text-sm text-ink-muted">
              <p className="font-semibold text-ink mb-1">You look ready.</p>
              You meet the expected background for this course. Start with the first module, and keep the lessons on this site open for quick refreshers.
            </div>
          ) : (
            <div className="rounded-lg border-l-4 border-amber-500/60 bg-paper px-4 py-3 text-sm text-ink-muted">
              <p className="font-semibold text-ink mb-2">Almost there. Spend a few days on these first:</p>
              <ul className="space-y-1">
                {gaps.flatMap((d) =>
                  LESSONS[d].map((l) => (
                    <li key={l.href}>
                      <span className="font-mono text-[11px] uppercase text-ink-soft mr-2">{LABEL[d]}</span>
                      <Link href={l.href} className="text-quantum hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}

          <details className="mt-4 text-sm text-ink-muted">
            <summary className="cursor-pointer text-quantum">Show the answers</summary>
            <ol className="list-decimal ml-5 mt-2 space-y-1">
              {QUESTIONS.map((q) => (
                <li key={q.q}>
                  {q.options[q.answer]}. {q.why}
                </li>
              ))}
            </ol>
          </details>
          <button
            type="button"
            onClick={() => {
              setAnswers(QUESTIONS.map(() => null));
              setDone(false);
            }}
            className="mt-4 rounded-lg border border-line px-3 py-1.5 text-xs font-mono text-ink-muted hover:border-quantum hover:text-quantum"
          >
            Retake
          </button>
        </div>
      )}
    </div>
  );
}
