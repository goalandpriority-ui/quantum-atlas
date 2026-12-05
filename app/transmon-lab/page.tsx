import Link from "next/link";
import TransmonLab from "@/components/TransmonLab";
import { SpectrumTable, DispersionTable, PulseTable, BudgetTable } from "@/components/TransmonTables";
import { guides, references, TRANSMON_REVIEWED } from "@/lib/content/transmonGuides";
import { spectrum, piPulseErrors, idleFidelity, twoPi } from "@/lib/quantum/transmon";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Transmon Qubit Lab: energy levels, charge noise, drive pulses, leakage and decoherence | QuantumAtlas",
  description:
    "Explore the transmon, the main superconducting qubit: exact energy levels of the Cooper-pair box, exponential suppression of charge noise, a three-level model of a driven pulse with leakage and DRAG, and the trade-off between gate speed and decoherence. Honest about what a single-qubit model cannot show. 8 in-depth guides.",
  alternates: { canonical: "/transmon-lab" },
};

const faq = [
  { q: "What is a transmon?", a: "A superconducting circuit made of a Josephson junction and a large shunt capacitor, whose two lowest energy levels are used as a qubit. Its frequency is nearly independent of stray electrical charge because the Josephson energy is much larger than the charging energy." },
  { q: "Why is the ratio of Josephson energy to charging energy so important?", a: "It sets the trade-off at the heart of the design. A large ratio suppresses charge noise exponentially, and also shrinks the anharmonicity relative to the qubit frequency, which makes fast, selective pulses harder." },
  { q: "What is anharmonicity?", a: "The difference between the frequency of the 1 to 2 transition and the 0 to 1 transition. For a transmon it is close to minus the charging energy, typically a few hundred megahertz in real devices, as I recall." },
  { q: "What is leakage?", a: "Population that leaves the two qubit levels, here into level 2, because a control pulse also drives the 1 to 2 transition a little." },
  { q: "What does DRAG do?", a: "It adds a second pulse quadrature proportional to the derivative of the first. In this lab's three-level model it reduces leakage only for the shortest pulse and about halves the remaining population error at longer pulses. See the driving guide for the numbers." },
  { q: "Does the lab simulate a quantum computer?", a: "No. It models a single transmon: its levels, one pulse, and a simple decoherence estimate. It does not model coupling between qubits, readout, crosstalk or the control electronics." },
  { q: "How accurate is the engine?", a: "The spectrum matches NumPy's eigenvalue routine, and the pulse populations match SciPy's adaptive integrator to six digits for the pulses tested. The physics model itself is a simplification." },
  { q: "Are the T1 and T2 values real?", a: "They are sliders. The lab does not quote device values. For published device numbers, see the hardware pages and the manufacturers' own documents." },
  { q: "Why can T2 not exceed twice T1?", a: "Because relaxation alone dephases a superposition at half the rate it relaxes the population. Any extra dephasing only shortens T2. The lab caps T2 at 2 T1." },
  { q: "Is a transmon the only superconducting qubit?", a: "No. Others exist, such as fluxonium and cat-qubit designs, and the hardware section lists one of them. The transmon is the most widely used, as far as I know." },
  { q: "Why does the pulse error fall as the pulse gets longer?", a: "A longer pulse has a narrower frequency spectrum, so it overlaps less with the 1 to 2 transition. Decoherence works the other way, so the best gate time balances the two." },
  { q: "Where do the formulas come from?", a: "The level formulas are standard results from the 2007 transmon paper and from perturbation theory, as I recall. The exact numbers in the tables come from the lab's own diagonalisation and integration." },
];

const terms: [string, string][] = [
  ["Josephson junction", "Two superconductors separated by a thin insulator. It acts as a nonlinear inductor and gives the circuit its uneven level spacing."],
  ["Charging energy EC", "The energy cost of adding one electron's charge to the island. A larger capacitor gives a smaller EC."],
  ["Josephson energy EJ", "The strength of the junction's coupling between the two superconductors."],
  ["Cooper pair", "Two electrons bound together in a superconductor. The island's charge is counted in pairs."],
  ["Offset charge ng", "The charge induced on the island by gates and by stray charges nearby, in units of one pair."],
  ["Charge dispersion", "How much the qubit frequency changes as the offset charge sweeps over a period. Small is good."],
  ["Anharmonicity", "The 1 to 2 transition frequency minus the 0 to 1 transition frequency. It is negative for a transmon."],
  ["Leakage", "Population that ends up outside the two qubit levels after a gate."],
  ["Rotating frame", "A change of viewpoint that removes the fast qubit oscillation and leaves only slow dynamics."],
  ["DRAG", "Derivative removal by adiabatic gate: a second pulse quadrature that reduces errors from the nearby level."],
  ["T1 and T2", "The relaxation time of the excited state, and the coherence time of a superposition."],
  ["Dilution refrigerator", "A cryostat that cools the chip to a few thousandths of a degree above absolute zero."],
];

const myths: [string, string][] = [
  ["A transmon is a tiny atom.", "It is a circuit of metal films and a thin insulating barrier. Its levels are set by the circuit's design, not by a nucleus."],
  ["Charge insensitive means noise free.", "Charge noise is suppressed, and flux noise, loss in materials, quasiparticles and control errors remain."],
  ["More Josephson energy is always better.", "It suppresses charge noise further, and it lowers the relative anharmonicity, so fast gates leak more."],
  ["Leakage is the whole error of a fast pulse.", "In the lab's model, at 10 ns and longer, the phase and population error from the level-2 shift is larger than the leakage itself."],
  ["DRAG removes leakage.", "In this model it helps leakage only at the very shortest pulse. At longer pulses it mostly reduces the other error."],
  ["A gate can be made as fast as the electronics allow.", "A short pulse has a broad spectrum and drives the wrong transition, so speed is limited by the anharmonicity."],
  ["Coherence time sets the gate fidelity alone.", "Pulse errors, control noise, crosstalk and readout contribute, and two-qubit gates are usually worse than single-qubit gates."],
];

const checks = [
  "Which quantity is quoted: T1, T2, a single-qubit gate error, a two-qubit gate error or a readout error?",
  "Is the figure a median, a mean or the best qubit on the chip?",
  "How was it measured, and by which benchmarking method?",
  "When was it measured, given that parameters drift between calibrations?",
  "What are EJ/EC and the anharmonicity, and is the gate time consistent with them?",
  "Does the claim count two-qubit gates, which dominate the error budget in most designs, as I recall?",
];

export default function Page() {
  const s50 = spectrum(50, 1), s10 = spectrum(10, 1);
  const p10 = piPulseErrors({ tg: 10, alpha: -twoPi * 0.3, drag: 0 }), d10 = piPulseErrors({ tg: 10, alpha: -twoPi * 0.3, drag: 1 });
  const p5 = piPulseErrors({ tg: 5, alpha: -twoPi * 0.3, drag: 0 }), d5 = piPulseErrors({ tg: 5, alpha: -twoPi * 0.3, drag: 1 });
  const idle = 1 - idleFidelity(48, 50000, 50000);
  const ex = [
    { q: "With EC = 0.3 GHz and EJ/EC = 50, roughly what are the qubit frequency and anharmonicity?", a: `The exact diagonalisation gives f01 = ${s50.f01.toFixed(2)} EC, which is ${(0.3 * s50.f01).toFixed(2)} GHz, and an anharmonicity of ${s50.alpha.toFixed(3)} EC, which is ${(300 * s50.alpha).toFixed(0)} MHz. This is this page's arithmetic from the lab's engine.` },
    { q: "Estimate f01 at EJ/EC = 10 from the large-ratio formula, then compare with the exact value.", a: `The formula sqrt(8 × 10) − 1 gives ${(Math.sqrt(80) - 1).toFixed(3)} EC. The exact value is ${s10.f01.toFixed(3)} EC, so the formula is off by about ${(100 * (Math.sqrt(80) - 1 - s10.f01) / s10.f01).toFixed(1)} percent here.` },
    { q: "By what factor does the charge dispersion fall from EJ/EC = 10 to 50?", a: `From ${Math.abs(s10.disp01).toExponential(2)} EC to ${Math.abs(s50.disp01).toExponential(2)} EC, a factor of about ${Math.round(Math.abs(s10.disp01 / s50.disp01)).toLocaleString("en-US")}. The fall is exponential in the square root of the ratio.` },
    { q: "A 10 ns Gaussian pi pulse with |α| = 300 MHz: how much population ends outside the target state?", a: `About ${(100 * (1 - p10.p1)).toFixed(2)} percent, of which only ${(100 * p10.leak).toFixed(3)} percent is in level 2. With DRAG the total is ${(100 * (1 - d10.p1)).toFixed(2)} percent and the leakage ${(100 * d10.leak).toFixed(3)} percent.` },
    { q: "Does DRAG help at 5 ns in this model?", a: `Yes. Leakage falls from ${(100 * p5.leak).toFixed(2)} percent to ${(100 * d5.leak).toFixed(2)} percent, and the total error from ${(100 * (1 - p5.p1)).toFixed(1)} percent to ${(100 * (1 - d5.p1)).toFixed(1)} percent.` },
    { q: "For T1 = T2 = 50 µs, what idle error does a 48 ns gate time give?", a: `About ${idle.toExponential(2)}, from the formula (3 + 2e^(−t/T2) + e^(−t/T1))/6. The small-time approximation t/(3T2) + t/(6T1) gives 4.8 × 10⁻⁴.` },
    { q: "Why does the best gate time get shorter when coherence improves?", a: "Decoherence error grows with duration, so as coherence improves, the penalty for a longer gate shrinks only until pulse errors of short gates dominate. The best point moves to the duration where the two balance." },
    { q: "How long would a controlled-Z gate by the |11⟩ to |02⟩ cycle take at coupling g/2π = 10 MHz?", a: "1/(2√2 × 10 MHz), about 35 ns. This is the page's own arithmetic from a two-level model, not a device figure." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Transmon Qubit Lab", url: `${SITE_URL}/transmon-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Transmon Qubit Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Transmon Qubit Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The transmon is the qubit used in most of today&apos;s superconducting quantum processors. It is an electrical circuit, a thin insulating barrier between two metal electrodes shunted by a large capacitor, cooled until it behaves like an atom with discrete energy levels. The lowest two levels are the qubit. The design idea is a single ratio: make the Josephson energy of the barrier much larger than the charging energy of the capacitor, and the qubit becomes almost immune to stray electrical charge, at the price of levels that are more nearly evenly spaced.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you handle that trade-off directly. You can diagonalise the exact Hamiltonian and watch the levels flatten as the ratio grows, measure how the charge sensitivity collapses, drive the qubit with a three-level model of a microwave pulse and see leakage and the derivative correction at work, and combine pulse error with relaxation and dephasing to find the best gate length for a given coherence time.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a processor. It models one qubit with a clean drive. Real devices add coupling between qubits, readout, crosstalk, defects in materials, quasiparticles, drifting parameters and control electronics, and the guides say plainly which of those the lab leaves out. Device figures change quickly, so the lab quotes none. For those, use the hardware pages and the manufacturers&apos; own documents.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {TRANSMON_REVIEWED}. New to this? Open the first tab and drag the ratio from 1 to 50, then go to the drive tab and switch the derivative correction on and off.</p>

      <TransmonLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Energy levels tab: set the ratio to 1 and watch the levels bend with the offset charge. Raise it to 50 and watch them flatten. Read the qubit frequency and anharmonicity.</li>
            <li>Compare the frequency with the formula square root of 8 EJ EC minus EC, and note how the difference shrinks with the ratio.</li>
            <li>Charge noise tab: read the dispersion in megahertz at a ratio of 20, 30 and 50, and see how quickly it falls.</li>
            <li>Drive tab: use a 300 MHz anharmonicity and read the error and leakage at 5, 10 and 20 ns. Switch the derivative correction on and compare.</li>
            <li>Speed tab: set T1 and T2 to 50 microseconds and find the gate time with the lowest total error, then raise them to 200 microseconds.</li>
            <li>Read the guide on error sources in real devices to see everything the lab leaves out.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It diagonalises the exact Cooper-pair-box Hamiltonian in a 31-state charge basis. The levels match NumPy's eigenvalue routine.</li>
            <li>The drive model has three levels in the rotating frame with a Gaussian envelope, and it matches SciPy's integrator to six digits for the pulses tested.</li>
            <li>The decoherence estimate adds a pulse population error to an idle relaxation and dephasing error. It is not an average gate fidelity.</li>
            <li>It does not model two-qubit gates, readout, crosstalk, flux noise in tunable qubits, quasiparticles or control electronics.</li>
            <li>The large-ratio dispersion formula is cited as I recall from the original paper, and the tables show how far it is from the exact values.</li>
            <li>The two-qubit discussion in the guides is a two-level derivation of the page's own, not a simulation.</li>
            <li>No claim is made about the performance of any named device.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Key ideas in plain words</h2>
        <dl className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {terms.map(([t, d]) => <div key={t}><dt className="font-semibold text-ink">{t}</dt><dd className="text-ink-muted leading-relaxed">{d}</dd></div>)}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Common misconceptions</h2>
        <div className="space-y-3">
          {myths.map(([m, c2]) => <div key={m} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{m}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c2}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any transmon performance claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. The pulse and budget tables use an anharmonicity of 300 MHz.</p>
        <div className="space-y-6"><SpectrumTable /><DispersionTable /><PulseTable /><BudgetTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/transmon-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{g2.title}</p>
              <p className="text-xs text-ink-soft mt-1">{g2.minutes} min read</p>
              <p className="text-xs text-ink-muted mt-2">{g2.summary}</p>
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
              <p className="text-sm text-ink-muted mt-2">{e.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/dictionary/transmon" className="text-quantum hover:underline">Dictionary: transmon</Link></li>
          <li><Link href="/dictionary/superconducting-qubit" className="text-quantum hover:underline">Dictionary: superconducting qubit</Link></li>
          <li><Link href="/dictionary/coherence-time" className="text-quantum hover:underline">Dictionary: coherence time</Link></li>
          <li><Link href="/dictionary/gate-fidelity" className="text-quantum hover:underline">Dictionary: gate fidelity</Link></li>
          <li><Link href="/dictionary/dilution-refrigerator" className="text-quantum hover:underline">Dictionary: dilution refrigerator</Link></li>
          <li><Link href="/research/koch-transmon-charge-insensitive-qubit-2007" className="text-quantum hover:underline">Research: Koch et al., 2007</Link></li>
          <li><Link href="/hardware/ibm-heron" className="text-quantum hover:underline">Hardware: IBM Heron</Link></li>
          <li><Link href="/hardware/google-willow" className="text-quantum hover:underline">Hardware: Google Willow</Link></li>
          <li><Link href="/learn/superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom" className="text-quantum hover:underline">Superconducting vs trapped-ion vs photonic vs neutral-atom</Link></li>
          <li><Link href="/decoherence-t1-t2-lab" className="text-quantum hover:underline">Decoherence T1 T2 Lab</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="space-y-2 text-sm text-ink-muted">{references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}</li>)}</ul>
        <p className="text-xs text-ink-soft mt-2">Items marked as cited from memory were written from memory of the original works. Check the originals for exact citations and for exact statements.</p>
      </section>
    </div>
  );
}
