import Link from "next/link";
import DecoherenceLab from "@/components/DecoherenceLab";
import { RelationTable, RamseyTable, BudgetTable, FitSpreadTable } from "@/components/DecoherenceTables";
import { guides, references, DECO_REVIEWED } from "@/lib/content/decoherenceGuides";
import { tPhi, idleFidelity, idleErrorApprox, idleTimeFor, t2Star } from "@/lib/quantum/decoherence";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Decoherence T1/T2 Lab: inversion recovery, Ramsey, echo and idle gate error | QuantumAtlas",
  description:
    "Simulate T1 inversion recovery, Ramsey fringes with detuning wander, Hahn echo and decay fits with shot noise, then turn T1 and T2 into an idle gate-error budget. Exact formulas checked against Kraus operators. 8 in-depth guides.",
  alternates: { canonical: "/decoherence-t1-t2-lab" },
};

const faq = [
  { q: "What is T1?", a: "The energy relaxation time. An excited qubit is still excited after time t with probability e^(−t/T1)." },
  { q: "What is T2?", a: "The time over which the coherence of a superposition decays as e^(−t/T2). It is what a Hahn echo measures in this lab." },
  { q: "Why is T2 at most 2 T1?", a: "Relaxation alone shrinks coherence at half the T1 rate, and pure dephasing only adds to the loss: 1/T2 = 1/(2 T1) + 1/Tφ." },
  { q: "What is T2*?", a: "The 1/e time of a plain Ramsey fringe. It is shorter than T2 when the detuning wanders slowly between runs." },
  { q: "Why does an echo help?", a: "A π pulse in the middle undoes phase drift that is the same in both halves, so slow detuning noise cancels." },
  { q: "How accurate is a T1 fit?", a: "In the lab’s model, with 16 points up to four times T1, the spread of the fit is about 4.6 percent at 100 shots per point and 1.3 percent at 1,000." },
  { q: "How do T1 and T2 set a gate error?", a: "For short times the idle error is about t/(3 T2) + t/(6 T1). It is a floor, since real gates have other errors." },
  { q: "Is the lab a model of a particular device?", a: "No. It uses an exponential relaxation model with one quasi-static Gaussian detuning wander. Real devices drift and show other decay shapes." },
  { q: "Are the formulas checked?", a: "Yes. The idle fidelity and the transverse decay are checked against the damping Kraus operators, and the Ramsey envelope against a numerical Gaussian average." },
  { q: "How is this different from the Quantum Noise Lab?", a: "The Noise Lab explains the noise models. This lab concentrates on the experiments, fits, statistics and gate budgets." },
];

export default function Page() {
  const ex = [
    { q: "T1 = 100 µs, T2 = 80 µs. Pure dephasing time?", a: `${tPhi(100, 80).toFixed(1)} µs (1/80 − 1/200 = 1/133.3).` },
    { q: "What is the largest T2 for T1 = 50 µs?", a: "100 µs, and then Tφ is infinite." },
    { q: "Ramsey 1/e time for T2 = 80 µs and σ = 0.05 rad/µs?", a: `${t2Star(80, 0.05).toFixed(1)} µs.` },
    { q: "Idle error of a 50 ns gate time with T1 = 100 µs, T2 = 80 µs?", a: `${(1 - idleFidelity(0.05, 100, 80)).toExponential(2)}; approximation ${idleErrorApprox(0.05, 100, 80).toExponential(2)}.` },
    { q: "Idle time for 10⁻³ error at the same T1 and T2?", a: `${(idleTimeFor(0.001, 100, 80) * 1000).toFixed(0)} ns.` },
    { q: "How many times more shots halve the spread of a fit?", a: "About four times, by the one-over-root-N rule." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Decoherence T1/T2 Lab", url: `${SITE_URL}/decoherence-t1-t2-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Decoherence T1/T2 Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Decoherence T1/T2 Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        How are T1 and T2 measured, and what do they cost a circuit? This lab simulates inversion recovery, Ramsey fringes with a wandering detuning and Hahn echoes, fits the decays with shot noise, and converts T1 and T2 into an idle gate-error budget.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {DECO_REVIEWED}. New to this? Open the T2 tab and raise the detuning wander to see the Ramsey fringe fade while the echo does not.</p>

      <DecoherenceLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>T1 tab: 20 shots per point, press New run a few times and watch the fitted T1 scatter around 100 µs.</li>
            <li>Raise shots to 5,000 and see the scatter shrink.</li>
            <li>T2 tab: set σ to 0.05 and compare the Ramsey T2* with the T2 of the echo.</li>
            <li>Try T2 above 2 T1 and see the cap and the pure-dephasing time vanish.</li>
            <li>Fits tab: run 200 experiments for the echo at 100 and then 1,000 shots.</li>
            <li>Budget tab: T1 = 100, T2 = 80, gate 50 ns, and read the error near 3 × 10⁻⁴.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The idle fidelity and transverse decay agree with the damping Kraus operators to rounding error for three T1, T2 pairs.</li>
            <li>The Ramsey envelope agrees with a numerical Gaussian average.</li>
            <li>The shot-noise spreads come from 200 repeated simulated experiments, not from theory.</li>
            <li>The decay model is exponential with one quasi-static detuning wander. No drift, no 1/f noise, no leakage, no readout error.</li>
            <li>The idle budget is a floor. Real gates have control errors and crosstalk.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab.</p>
        <div className="space-y-6"><RelationTable /><RamseyTable /><BudgetTable /><FitSpreadTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/decoherence-t1-t2-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          {ex.map((e) => (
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
          <li><Link href="/quantum-noise-lab" className="text-quantum hover:underline">Quantum Noise Lab</Link></li>
          <li><Link href="/quantum-noise-lab/measuring-t1-and-t2-experiments" className="text-quantum hover:underline">Noise Lab: measuring T1 and T2</Link></li>
          <li><Link href="/quantum-channels-lab" className="text-quantum hover:underline">Quantum Channels Lab</Link></li>
          <li><Link href="/density-matrix-lab" className="text-quantum hover:underline">Density Matrix Lab</Link></li>
          <li><Link href="/dictionary/t1-t2-times" className="text-quantum hover:underline">Dictionary: T1 and T2 times</Link></li>
          <li><Link href="/dictionary/decoherence" className="text-quantum hover:underline">Dictionary: Decoherence</Link></li>
          <li><Link href="/dictionary/gate-fidelity" className="text-quantum hover:underline">Dictionary: Gate fidelity</Link></li>
          <li><Link href="/quantum-noise-lab/what-is-decoherence" className="text-quantum hover:underline">Noise Lab: what is decoherence</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="space-y-2 text-sm text-ink-muted">{references.map((r) => <li key={r.label}>{r.label}. {r.note}</li>)}</ul>
        <p className="text-xs text-ink-soft mt-2">References were written from memory of the original works. Check the originals for exact citations and for exact theorem statements.</p>
      </section>
    </div>
  );
                                                                                                  }
    
