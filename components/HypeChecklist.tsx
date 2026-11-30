"use client";

import { useState } from "react";

const flags = [
  "There is no peer-reviewed paper or arXiv preprint behind the claim.",
  "No classical baseline is mentioned, or the baseline is a weak or untuned method.",
  "Qubit count is presented as the main measure of progress.",
  "The headline says “will” or “soon” with no date, no evidence or no named hardware.",
  "It claims to “solve” an NP-hard problem such as routing or scheduling.",
  "It says encryption is “broken” or a system is “unbreakable”.",
  "The only source is the company’s own press release.",
  "A contrived benchmark is described as a business result.",
  "No error rates, fidelities or error bars are reported.",
  "The result has not been repeated by an independent group.",
];

const bands = [
  { max: 2, label: "Looks reasonably grounded", text: "A few gaps are normal in news coverage. Read the paper if the claim matters to you." },
  { max: 5, label: "Treat with caution", text: "Several warning signs. Look for the original paper and an independent expert’s comment before sharing." },
  { max: 10, label: "Very likely overstated", text: "Many of the usual hype signals are present. Do not make decisions on this claim alone." },
];

export default function HypeChecklist() {
  const [checked, setChecked] = useState<boolean[]>(flags.map(() => false));
  const score = checked.filter(Boolean).length;
  const band = bands.find((b) => score <= b.max)!;
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 max-w-3xl">
      <p className="text-sm text-ink-muted mb-4">Tick every statement that is true of the claim you are reading.</p>
      <ul className="space-y-2 mb-5">
        {flags.map((f, i) => (
          <li key={f}>
            <label className="flex items-start gap-3 text-sm text-ink cursor-pointer">
              <input
                type="checkbox"
                className="mt-1"
                checked={checked[i]}
                onChange={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
              />
              <span>{f}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="rounded-xl bg-quantum-50 border border-quantum-100 p-4" aria-live="polite">
        <p className="font-mono text-xs text-quantum mb-1">{score} of {flags.length} warning signs</p>
        <p className="font-semibold text-ink">{band.label}</p>
        <p className="text-sm text-ink-muted">{band.text}</p>
      </div>
    </div>
  );
}
