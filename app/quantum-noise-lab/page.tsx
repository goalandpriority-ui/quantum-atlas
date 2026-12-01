import Link from "next/link";
import NoiseLab from "@/components/NoiseLab";
import { DecayTable, LimitsTable, ChannelsTable, BudgetTable } from "@/components/NoiseTables";
import { guides, references, NOISE_REVIEWED } from "@/lib/content/noiseGuides";
import { gatesUntil, pureDephasingTime, relax, pZero, depolFidelityAfter } from "@/lib/quantum/noise";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Noise and Decoherence Lab: T1, T2, Noise Channels and Gate Budgets | QuantumAtlas",
  description:
    "Watch a qubit lose energy and phase, simulate T1, Ramsey, echo and Rabi experiments with shot noise, explore five noise channels on the Bloch sphere, and see how many gates a noisy qubit survives. With 8 in-depth guides.",
  alternates: { canonical: "/quantum-noise-lab" },
};

const faq = [
  { q: "What does this lab show?", a: "How a single qubit decays under energy relaxation (T1) and dephasing (T2), how those times are measured, what five standard noise channels do to the Bloch sphere, and how many gates a noisy qubit survives." },
  { q: "Are the times in seconds?", a: "No. Times are in arbitrary units, so only ratios matter. This lab quotes no real device numbers, which change as hardware improves." },
  { q: "Why can T2 not exceed 2·T1?", a: "Energy relaxation alone already shrinks the phase information at rate 1/(2·T1), and any extra dephasing adds to that. The lab clamps T2 to 2·T1." },
  { q: "Is this a simulation of a real device?", a: "No. It is an ideal single-qubit model with exact formulas, and simulated shot noise for the measurement experiments." },
  { q: "How are the fits found?", a: "By a simple grid search for the decay time with the smallest squared error. Real labs fit more parameters because real readout is imperfect." },
  { q: "What is a Kraus operator?", a: "One of a few small matrices that together describe a noise process acting on a density matrix. See the guide on noise channels." },
  { q: "Is real noise depolarizing?", a: "Not exactly. Depolarizing noise is an idealised average. Real errors can be coherent or biased, so treat the gate budget as optimistic." },
  { q: "Does this lab cover multiple qubits?", a: "No. Everything here is for one qubit. Correlated noise between qubits is outside its scope." },
  { q: "How does this connect to error correction?", a: "Error correction is the defence against the errors shown here. Try the Quantum Error Correction Lab next." },
  { q: "Can I use the numbers in a paper?", a: "Use the formulas, not the lab output, and check them against a textbook such as Nielsen and Chuang." },
];

export default function Page() {
  const g1 = gatesUntil(0.01, 0.9);
  const g01 = gatesUntil(0.001, 0.9);
  const tp = pureDephasingTime(100, 150);
  const left3 = 1 - pZero(relax([0, 0, -1], 3, 1, 2));
  const f10 = depolFidelityAfter(0.01, 10);
  const exercises = [
    { q: "A qubit starts in |1⟩. After three T1 times, how likely is it to still read 1?", a: `${(left3 * 100).toFixed(1)}%.` },
    { q: "T1 = 100 and T2 = 150. What is the pure dephasing time?", a: `${tp.toFixed(1)}, from 1/Tφ = 1/T2 − 1/(2·T1).` },
    { q: "T1 = 100. What is the largest T2 that is physically possible?", a: "200, which is 2·T1." },
    { q: "With 1% depolarizing error per gate, how many gates before the fidelity falls below 90%?", a: `${g1} gates. At 0.1% error: ${g01}.` },
    { q: "With 1% depolarizing error, what is the fidelity after 10 gates?", a: `${(f10 * 100).toFixed(1)}%.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Quantum Noise and Decoherence Lab",
        url: `${SITE_URL}/quantum-noise-lab`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any (web browser)",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Noise and Decoherence Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Noise and Decoherence Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        See how a qubit loses its state. Watch energy and phase decay on the Bloch sphere, run simulated T1, Ramsey, echo and Rabi experiments, explore five noise channels, and find out how many gates a noisy qubit survives.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {NOISE_REVIEWED}. New to this? Start on the Decay tab with the defaults and drag T2 down.</p>

      <NoiseLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Decay tab: start at the north-pole-opposite state and watch z climb as T1 acts.</li>
            <li>Move the starting state to the equator and drag T2 down. See coherence fall faster than z.</li>
            <li>Measure tab: run a T1 decay with few shots, then many, and compare the fitted time to the true one.</li>
            <li>Switch to Echo and then Ramsey. Notice which one oscillates.</li>
            <li>Channels tab: compare amplitude damping with depolarizing noise.</li>
            <li>Gate budget tab: lower the error per gate and see the usable depth grow.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It models one qubit with exact formulas. Times are in arbitrary units.</li>
            <li>Shot noise in the experiments is simulated with a seeded random generator.</li>
            <li>The Rabi decay is a simple model, not a model of any specific device.</li>
            <li>It does not model crosstalk, leakage, readout error or multi-qubit noise.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-2">Produced by the same functions as the lab.</p>
        <DecayTable />
        <LimitsTable />
        <ChannelsTable />
        <BudgetTable />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/quantum-noise-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{g.title}</p>
              <p className="text-xs text-ink-soft mt-1">{g.minutes} min read</p>
              <p className="text-xs text-ink-muted mt-2">{g.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <div className="space-y-2">
          {exercises.map((e) => (
            <details key={e.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm text-ink">{e.q}</summary>
              <p className="text-sm text-ink-muted mt-2 font-mono">{e.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/quantum-error-correction-lab" className="text-quantum hover:underline">Quantum Error Correction Lab</Link></li>
          <li><Link href="/bloch-sphere" className="text-quantum hover:underline">Bloch Sphere Lab</Link></li>
          <li><Link href="/dictionary/decoherence" className="text-quantum hover:underline">Dictionary: decoherence</Link></li>
          <li><Link href="/dictionary/t1-t2-times" className="text-quantum hover:underline">Dictionary: T1 and T2 times</Link></li>
          <li><Link href="/dictionary/nisq" className="text-quantum hover:underline">Dictionary: NISQ</Link></li>
          <li><Link href="/calculators/coherence-gate-error-calculator" className="text-quantum hover:underline">Coherence and gate error calculator</Link></li>
          <li><Link href="/research/preskill-nisq-era-2018" className="text-quantum hover:underline">Research: Preskill 2018</Link></li>
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Lesson: quantum error correction</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="space-y-2 text-sm text-ink-muted">
          {references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}</li>)}
        </ul>
        <p className="text-xs text-ink-soft mt-2">References were written from memory of the original works. Check the originals for exact citations.</p>
      </section>
    </div>
  );
        }
      
