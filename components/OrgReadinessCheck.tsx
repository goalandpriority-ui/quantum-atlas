"use client";

import { useState } from "react";

const questions = [
  { q: "We store data that must stay confidential for 10 years or more.", w: "security" },
  { q: "We use public-key cryptography (TLS, VPNs, signing) in products or services we sell.", w: "security" },
  { q: "We have equipment or software that stays in service for 10 years or more.", w: "security" },
  { q: "A regulator or major customer has asked about our post-quantum plans.", w: "security" },
  { q: "Our core work involves simulating molecules, materials or other quantum systems.", w: "science" },
  { q: "We have in-house experts in simulation or numerical optimisation.", w: "science" },
  { q: "We already use the best classical solvers and HPC for our hardest problems.", w: "science" },
  { q: "We have budget for a small research project with a clear stop condition.", w: "capacity" },
  { q: "At least one technical person can spend time following quantum research.", w: "capacity" },
  { q: "Leadership accepts that results may take years and may be negative.", w: "capacity" },
] as const;

function verdict(a: boolean[]) {
  const s = (k: string) => questions.reduce((n, q, i) => n + (q.w === k && a[i] ? 1 : 0), 0);
  const security = s("security");
  const science = s("science");
  const capacity = s("capacity");
  if (security >= 3) {
    return {
      stage: "Act now on security",
      text: "Start a cryptographic inventory and a post-quantum migration plan. This is needed whatever happens with quantum computers.",
    };
  }
  if (science >= 2 && capacity >= 2) {
    return {
      stage: "Run a small pilot",
      text: "You have the expertise and capacity. Choose one problem, set a strong classical baseline and a stop condition, and partner with a university or vendor.",
    };
  }
  if (capacity >= 1 || security >= 1 || science >= 1) {
    return {
      stage: "Build awareness",
      text: "Train one or two people, follow the research, and revisit each year. Ask your suppliers about their post-quantum roadmaps.",
    };
  }
  return {
    stage: "Watch",
    text: "Quantum is unlikely to change your operations soon. Keep a light eye on the field and put effort into classical tools.",
  };
}

export default function OrgReadinessCheck() {
  const [a, setA] = useState<boolean[]>(questions.map(() => false));
  const v = verdict(a);
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 max-w-3xl">
      <p className="text-sm text-ink-muted mb-4">Tick the statements that are true for your organisation. Nothing is stored or sent anywhere.</p>
      <ul className="space-y-2 mb-5">
        {questions.map((q, i) => (
          <li key={q.q}>
            <label className="flex items-start gap-3 text-sm text-ink cursor-pointer">
              <input type="checkbox" className="mt-1" checked={a[i]} onChange={() => setA((x) => x.map((v2, j) => (j === i ? !v2 : v2)))} />
              <span>{q.q}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="rounded-xl bg-quantum-50 border border-quantum-100 p-4" aria-live="polite">
        <p className="font-mono text-xs text-quantum mb-1">Suggested stage</p>
        <p className="font-semibold text-ink">{v.stage}</p>
        <p className="text-sm text-ink-muted">{v.text}</p>
      </div>
      <p className="text-xs text-ink-soft mt-3">A rough guide, not a consultant’s assessment. Use it to start a conversation.</p>
    </div>
  );
}
