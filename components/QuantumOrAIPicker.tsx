"use client";

import { useState } from "react";
import Link from "next/link";

const tasks = [
  { id: "img", label: "Classify photos, transcribe speech or translate text", tool: "AI", why: "This is pattern recognition on large real-world datasets, the core strength of deep learning. Quantum computers offer no known advantage here.", href: "/learn", link: "Start with the Learning Center" },
  { id: "gen", label: "Write text, generate images or build a chatbot", tool: "AI", why: "Generative AI is a classical deep learning achievement trained on GPUs or similar accelerators.", href: "/quantum-vs-classical", link: "See why classical hardware wins here" },
  { id: "factor", label: "Factor a very large integer", tool: "Quantum", why: "Shor’s algorithm is the known fast method, but it needs large error-corrected machines that do not exist yet. AI offers no shortcut.", href: "/algorithms/shors-algorithm", link: "Read about Shor’s algorithm" },
  { id: "chem", label: "Simulate a strongly correlated molecule exactly", tool: "Both", why: "Quantum computers are a natural fit in the long run. Meanwhile, AI models already speed up approximate chemistry and are a strong baseline any quantum method must beat.", href: "/dictionary/quantum-chemistry-simulation", link: "Read about quantum chemistry simulation" },
  { id: "predict", label: "Predict sales, churn or demand from company data", tool: "AI", why: "Tabular business data suits classical machine learning. Loading large datasets into a quantum computer is itself a barrier.", href: "/quantum-vs-ai", link: "See the data loading problem" },
  { id: "search", label: "Search an unsorted list with no structure", tool: "Quantum", why: "Grover’s algorithm gives a proven quadratic speedup in the number of queries, though the practical gain is smaller after overheads. In real systems, indexes make the problem structured, which favours classical tools.", href: "/algorithms/grovers-algorithm", link: "Read about Grover’s algorithm" },
  { id: "route", label: "Optimise delivery routes or schedules", tool: "AI", why: "Classical solvers and ML-guided heuristics are very strong. Quantum optimisation is still a research question with no established advantage.", href: "/algorithms/qaoa", link: "Read about QAOA" },
  { id: "decode", label: "Decode errors in a quantum computer in real time", tool: "Both", why: "Machine learning decoders are being tested for quantum error correction, so AI helps quantum hardware directly.", href: "/learn/quantum-error-correction", link: "Read about quantum error correction" },
  { id: "tune", label: "Calibrate and control quantum hardware", tool: "AI", why: "Machine learning and optimisation methods are used to tune qubit control, which is one of the more mature crossovers.", href: "/hardware", link: "See the hardware database" },
  { id: "secure", label: "Protect data from future quantum attacks", tool: "Neither", why: "The answer is post-quantum cryptography, which is ordinary software based on new mathematics, not AI or quantum hardware.", href: "/dictionary/post-quantum-cryptography", link: "Read about post-quantum cryptography" },
];

export default function QuantumOrAIPicker() {
  const [id, setId] = useState(tasks[0].id);
  const t = tasks.find((x) => x.id === id) ?? tasks[0];
  const color = t.tool === "AI" ? "bg-paper text-ink border-line" : t.tool === "Quantum" ? "bg-quantum-50 text-quantum border-quantum-100" : "bg-collapse-50 text-collapse border-line";

  return (
    <div className="rounded-xl border border-line bg-surface p-5 my-8 max-w-3xl not-prose">
      <p className="font-mono text-[11px] uppercase tracking-widest text-quantum mb-1">Interactive</p>
      <h3 className="font-serif text-xl font-semibold text-ink mb-3">Which tool fits my task?</h3>
      <label htmlFor="task" className="block text-sm text-ink-muted mb-1">Pick a task</label>
      <select id="task" value={id} onChange={(e) => setId(e.target.value)} className="w-full rounded-lg border border-line bg-paper p-2 text-sm text-ink mb-4">
        {tasks.map((x) => (<option key={x.id} value={x.id}>{x.label}</option>))}
      </select>
      <div className="rounded-lg bg-paper p-4" aria-live="polite">
        <span className={`inline-block font-mono text-[11px] uppercase tracking-wide px-2 py-0.5 rounded-full border ${color}`}>
          {t.tool === "Both" ? "AI and quantum both play a part" : t.tool === "Neither" ? "Neither: use a different tool" : `Best fit today: ${t.tool === "AI" ? "AI / machine learning" : "quantum (long term)"}`}
        </span>
        <p className="text-sm text-ink-muted mt-2">{t.why}</p>
        <Link href={t.href} className="text-sm text-quantum hover:underline inline-block mt-2">{t.link} →</Link>
      </div>
      <p className="text-xs text-ink-soft mt-3">A simplified learning aid based on the current state of research.</p>
    </div>
  );
}
