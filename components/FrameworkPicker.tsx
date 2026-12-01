"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { frameworks, CRITERIA, type Criterion } from "../lib/content/frameworks";

type Goal = { id: string; label: string; weights: Partial<Record<Criterion, number>> };
const GOALS: Goal[] = [
  { id: "learn", label: "Learn quantum programming", weights: { beginner: 3, compile: 1 } },
  { id: "qml", label: "Quantum machine learning or VQE", weights: { qml: 3, beginner: 1 } },
  { id: "ibm", label: "Run on IBM hardware", weights: { ibmHw: 3, beginner: 1 } },
  { id: "google", label: "Work with Google’s hardware or research", weights: { googleHw: 3, control: 1 } },
  { id: "multi", label: "Try several hardware providers", weights: { multiHw: 3 } },
  { id: "gpu", label: "Simulate big circuits fast", weights: { gpuSim: 3 } },
  { id: "compile", label: "Optimise and port circuits", weights: { compile: 3, multiHw: 1 } },
  { id: "ft", label: "Plan for fault-tolerant machines", weights: { ft: 3 } },
  { id: "control", label: "Control noise and qubit placement", weights: { control: 3 } },
];

export default function FrameworkPicker() {
  const [goal, setGoal] = useState("learn");
  const [level, setLevel] = useState<"new" | "some" | "expert">("new");
  const [pythonOnly, setPythonOnly] = useState(false);

  const rows = useMemo(() => {
    const g = GOALS.find((x) => x.id === goal)!;
    const w: Partial<Record<Criterion, number>> = { ...g.weights };
    if (level === "new") w.beginner = (w.beginner ?? 0) + 2;
    if (level === "expert") w.control = (w.control ?? 0) + 1;
    const maxW = Object.values(w).reduce((a, b) => a + (b ?? 0), 0) * 3;
    return frameworks
      .map((f) => {
        let s = 0; const parts: { c: Criterion; v: number }[] = [];
        (Object.keys(w) as Criterion[]).forEach((c) => { const v = (w[c] ?? 0) * f.scores[c]; s += v; parts.push({ c, v }); });
        if (pythonOnly && f.ownLanguage) s = Math.max(0, s - 0.25 * maxW);
        const why = parts.filter((p) => p.v > 0).sort((a, b) => b.v - a.v).slice(0, 2).map((p) => CRITERIA.find((c) => c.id === p.c)!.label.toLowerCase());
        return { f, pct: Math.round((s / maxW) * 100), why };
      })
      .sort((a, b) => b.pct - a.pct);
  }, [goal, level, pythonOnly]);

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 md:p-6">
      <div className="grid md:grid-cols-3 gap-4 mb-5">
        <label className="block text-xs text-ink-muted">What do you want to do?
          <select value={goal} onChange={(e) => setGoal(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-surface p-2 text-sm text-ink">
            {GOALS.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
          </select>
        </label>
        <label className="block text-xs text-ink-muted">Your experience
          <select value={level} onChange={(e) => setLevel(e.target.value as typeof level)} className="mt-1 w-full rounded-lg border border-line bg-surface p-2 text-sm text-ink">
            <option value="new">New to quantum programming</option>
            <option value="some">Some experience</option>
            <option value="expert">Experienced researcher</option>
          </select>
        </label>
        <label className="flex items-end gap-2 text-sm text-ink-muted pb-2">
          <input type="checkbox" checked={pythonOnly} onChange={(e) => setPythonOnly(e.target.checked)} className="accent-current text-quantum" />
          I want to stay in Python
        </label>
      </div>
      <ol className="space-y-2">
        {rows.map(({ f, pct, why }, i) => (
          <li key={f.slug} className="rounded-xl border border-line p-3">
            <div className="flex items-center justify-between gap-3 mb-1.5">
              <Link href={`/frameworks/${f.slug}`} className="text-sm font-semibold text-ink hover:text-quantum">{i + 1}. {f.name}</Link>
              <span className="font-mono text-xs text-ink-muted">{pct}% match</span>
            </div>
            <div className="h-2 rounded bg-quantum-50"><div className="h-2 rounded bg-quantum" style={{ width: `${Math.max(2, pct)}%` }} /></div>
            <p className="text-xs text-ink-soft mt-1.5">{why.length ? `Scores well on ${why.join(" and ")}.` : "Not a strong fit for this goal."}</p>
          </li>
        ))}
      </ol>
      <p className="text-xs text-ink-soft mt-4">The ranking is a transparent weighting of editorial 0–3 ratings (see the ratings table below), not a benchmark. Read the detail page before you decide.</p>
    </div>
  );
}
