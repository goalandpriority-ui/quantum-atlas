import Link from "next/link";
import TomographyLab from "@/components/TomographyLab";
import { OneTable, TwoTable, PhysicalTable, ProcessTable } from "@/components/TomographyTables";
import { guides, references, TOMO_REVIEWED } from "@/lib/content/tomoGuides";
import { measure1, mulberry32, len3, channel, avgInfidelityChan, processTomography, trueState2, repeat2 } from "@/lib/quantum/tomo";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Tomography Lab: states, unphysical estimates and process reconstruction | QuantumAtlas",
  description:
    "Rebuild quantum states and gates from measurement counts: Pauli measurements of one and two qubits, linear inversion, the one over square root of N law for the error, why estimates can have negative eigenvalues, projection onto physical states, and how readout error becomes gate error in process tomography. Honest about the cost and limits. 8 in-depth guides.",
  alternates: { canonical: "/tomography-lab" },
};

const faq = [
  { q: "What is quantum state tomography?", a: "A way to find the density matrix of a state by preparing many identical copies, measuring them in several bases and rebuilding the state from the counts. A single copy cannot be tomographed." },
  { q: "How many measurements does it need?", a: "For n qubits with Pauli measurements, 3^n settings and 4^n − 1 independent parameters: 9 and 15 for two qubits, 243 and 1,023 for five, 59,049 and about a million for ten. Each setting needs many shots." },
  { q: "What is linear inversion?", a: "Estimate each Pauli expectation value from the counts and build the density matrix as the sum of the Pauli products weighted by them. It is unbiased and simple, and the result need not be a valid state." },
  { q: "Why can an estimate have a negative eigenvalue?", a: "Counting noise moves the estimate in random directions. If the true state has eigenvalues at or near zero, as pure and low-rank states do, about half of those moves go below zero. In the lab, pure two-qubit states gave a negative eigenvalue in every experiment from 100 to 10,000 shots." },
  { q: "How does the error fall with the number of shots?", a: "As one over the square root of the shots. For the Bell state in the lab the trace distance was close to 1.2 divided by the square root of the shots per setting, measured from 30 to 10,000 shots." },
  { q: "What does projection onto physical states do?", a: "It replaces the estimate by the closest valid state, by removing negative eigenvalues and taking their deficit from the others. For boundary states it lowered the trace distance by about 30 percent in the lab, and it biases a fidelity estimate low." },
  { q: "Is maximum likelihood simulated?", a: "No. The lab simulates linear inversion and projection only. Maximum likelihood and Bayesian methods are described in a guide from the literature, cited from memory." },
  { q: "What is process tomography?", a: "Finding what a gate or channel does to every state. For one qubit the lab sends in six states, reconstructs the outputs, and builds a three by three matrix and a shift on the Bloch vector. The average gate infidelity is (3 − Tr M)/6." },
  { q: "Why does readout error look like gate error?", a: "Measurement flips shrink the measured Bloch components by 1 − 2e, so the reconstructed matrix is shrunk by the same factor. A 2 percent readout error adds about 0.02 to the infidelity of any gate." },
  { q: "How does this differ from randomized benchmarking?", a: "Benchmarking gives one average error and its decay rate is insensitive to preparation and measurement errors. Tomography gives the whole map and trusts the measurements." },
  { q: "Does the lab simulate a real device?", a: "No. It has perfect copies, independent shots, perfect basis rotations and, except in the process tab, perfect readout. It has no drift and goes up to two qubits for states and one for processes." },
  { q: "How accurate is the engine?", a: "The two-qubit statistics agree with an independent NumPy implementation, which samples in the measurement eigenbases and projects with a sorting method, to within 0.002 over 1,500 experiments per entry." },
];

const terms: [string, string][] = [
  ["Tomography", "Reconstruction of a state or process from measurements on many copies in different bases."],
  ["Bloch vector", "The three Pauli expectation values of a qubit, which fix its state."],
  ["Pauli expectation value", "The average outcome of measuring a Pauli operator or a product of them."],
  ["Measurement setting", "A choice of basis for each qubit, for example X on the first and Z on the second."],
  ["Linear inversion", "Building the density matrix directly from the estimated Pauli values."],
  ["Shot noise", "The random error from counting a finite number of outcomes."],
  ["Unphysical estimate", "A matrix with a negative eigenvalue, which is not a state."],
  ["Projection", "Replacing an estimate by the nearest valid state."],
  ["Trace distance", "Half the sum of the absolute values of the eigenvalues of the difference of two matrices."],
  ["Process matrix M", "The three by three matrix that maps the input Bloch vector to the output."],
  ["Average gate infidelity", "One minus the average fidelity of a channel with the identity, (3 − Tr M)/6 for one qubit."],
  ["SPAM", "State preparation and measurement errors, which tomography does not remove."],
];

const myths: [string, string][] = [
  ["Tomography reads the state of one qubit.", "It needs many copies. A single copy gives one outcome."],
  ["A density matrix from tomography is always valid.", "Linear inversion often returns a negative eigenvalue, and always does for pure states in the lab's range."],
  ["More shots always remove the unphysical estimates.", "For pure states they stay at 100 percent in the lab, since the noise has both signs."],
  ["Projection gives an unbiased fidelity.", "The raw overlap is unbiased, 1.0000 in the lab for a Bell state, and the projected one is 0.9899 at 1,000 shots."],
  ["Process tomography measures the gate.", "It measures the gate with the preparation and measurement errors. A 2 percent readout error adds about 0.02."],
  ["Tomography scales to large processors.", "The number of settings and parameters grows exponentially with the number of qubits."],
  ["The lab's numbers are device numbers.", "They are model results for idealised copies and measurements."],
];

const checks = [
  "How many qubits and how many shots per setting were used?",
  "Which estimator was used: linear inversion, projection, maximum likelihood or Bayesian?",
  "Is the quoted fidelity biased by that estimator?",
  "How were preparation and measurement errors treated?",
  "How many repeated experiments is the error bar based on?",
  "Was the source stable over the whole measurement?",
];

export default function Page() {
  const r = mulberry32(5);
  const est = measure1([0.6, 0, 0.5], 100, r);
  const rho = trueState2("bell");
  const a100 = repeat2(rho, 100, 50, 3), a1000 = repeat2(rho, 1000, 50, 3);
  const dep = channel("dep", 0.02);
  const pt = (m: number) => avgInfidelityChan(processTomography(dep, 1e6, 0, m, mulberry32(2)));
  const ex = [
    { q: "How many settings and parameters for three qubits?", a: `${Math.pow(3, 3)} settings and ${Math.pow(4, 3) - 1} parameters.` },
    { q: "A single-qubit component of 0.6 is measured with 100 shots. What is the spread of the estimate?", a: `sqrt((1 − 0.36)/100) = ${Math.sqrt(0.64 / 100).toFixed(3)}.` },
    { q: "In one simulated experiment with true vector (0.6, 0, 0.5) and 100 shots per basis, how long is the estimate?", a: `${len3(est).toFixed(3)}, from the vector (${est.map((x) => x.toFixed(2)).join(", ")}). The truth is ${Math.sqrt(0.61).toFixed(3)}.` },
    { q: "What is the mean trace distance for the Bell state at 100 shots per setting, over 50 experiments?", a: `${a100.tdLin.toFixed(3)} raw and ${a100.tdProj.toFixed(3)} after projection.` },
    { q: "And at 1,000 shots?", a: `${a1000.tdLin.toFixed(3)} raw and ${a1000.tdProj.toFixed(3)} projected, about 3 times smaller than at 100.` },
    { q: "What share of those experiments had a negative eigenvalue at 1,000 shots?", a: `${(100 * a1000.fracUnphysical).toFixed(0)} percent, since the Bell state is pure.` },
    { q: "A depolarizing channel of strength 0.02 has a true infidelity of 0.0100. What does process tomography report with perfect measurements, from a million shots?", a: `${pt(0).toFixed(4)}.` },
    { q: "And with a 2 percent measurement error?", a: `${pt(0.02).toFixed(4)}, close to 0.0296 from (1 − 0.96 × 0.98)/2.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Quantum Tomography Lab", url: `${SITE_URL}/tomography-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Tomography Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Tomography Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        A quantum state cannot be read off in one go. A measurement gives one bit and disturbs the state. What you can do, if the same state can be prepared again and again, is measure many copies in different ways and rebuild the state from the counts. This is quantum tomography, named after the medical technique that builds a picture from many views. Applied to the action of a gate, it is process tomography. It is the most detailed way to look at a small quantum system, and it is also one of the most expensive.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab simulates it. You can tomograph one qubit and watch the estimated Bloch vector scatter around the truth, sometimes outside the ball. You can tomograph two qubits with nine measurement settings and see the error fall as one over the square root of the shots, find out which states give estimates with negative eigenvalues, and project them back onto valid states. A last tab reconstructs a one-qubit gate and shows how a readout error is read as a gate error. Every number comes from one engine, checked against an independent implementation.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a real experiment. The copies are perfect and identical, the shots independent, the basis rotations exact, and only the process tab has a readout error. There is no drift, no leakage, no maximum-likelihood or Bayesian estimator, and no more than two qubits. The lab quotes no device results, and for those you should use the papers.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {TOMO_REVIEWED}. New to this? Open the first tab with the length at 1, press the new-experiments button a few times, and notice how often the blue dot lands outside the circle. Then go to the last tab and raise the measurement error.</p>

      <TomographyLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>One qubit tab: set the length to 1 and 100 shots. About half of the dots are outside the circle. Lower the length to 0.5 and they stay inside.</li>
            <li>Raise the shots to 10,000 and see the dots shrink around the truth, by a factor of 10 for 100 times the shots.</li>
            <li>Two qubits tab: choose the Bell state and read the plot. The distance falls with a slope of minus one half on the log-log scale.</li>
            <li>Note the smallest eigenvalue of the single experiment. It is negative, and it stays negative as the shots grow.</li>
            <li>Unphysical estimates tab: compare the Bell state, the noisy Bell state and the maximally mixed state.</li>
            <li>Process tab: choose the depolarizing channel, set the measurement error to 2 percent and compare the true and the reported infidelity.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The Pauli reconstruction and sampling agree with an independent NumPy implementation, which samples in the measurement eigenbases and projects with a sorting method, to within 0.002 on averages over 1,500 experiments.</li>
            <li>The spread of single-qubit estimates matches the counting formula, and the process infidelity with SPAM matches (1 − (1 − 2a)(1 − 2e)(1 − x))/2 to a few parts in 10,000. The formula is this page's own derivation.</li>
            <li>The closest-physical-state projection follows a method I recall from Smolin, Gambetta and Smith, cited from memory.</li>
            <li>The 1.2 divided by the square root of the shots figure is an empirical finding for one two-qubit state, and is not claimed in general.</li>
            <li>There is no maximum-likelihood or Bayesian estimator, no drift, no leakage, no two-qubit process and no more than two qubits.</li>
            <li>No claim is made about the tomography of any named device.</li>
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
          {myths.map(([mm, c]) => <div key={mm} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{mm}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any tomography claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. All spins are ideal, with square pulses, and the only noise is the quasi-static noise named in each caption.</p>
        <div className="space-y-6"><OneTable /><TwoTable /><PhysicalTable /><ProcessTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/tomography-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/dictionary/quantum-state-tomography" className="text-quantum hover:underline">Dictionary: quantum state tomography</Link></li>
          <li><Link href="/dictionary/density-matrix" className="text-quantum hover:underline">Dictionary: density matrix</Link></li>
          <li><Link href="/dictionary/bloch-sphere" className="text-quantum hover:underline">Dictionary: Bloch sphere</Link></li>
          <li><Link href="/dictionary/gate-fidelity" className="text-quantum hover:underline">Dictionary: gate fidelity</Link></li>
          <li><Link href="/dictionary/pauli-gates" className="text-quantum hover:underline">Dictionary: Pauli gates</Link></li>
          <li><Link href="/future/benchmarking-verification-future" className="text-quantum hover:underline">Future: benchmarking and verification</Link></li>
          <li><Link href="/density-matrix-lab" className="text-quantum hover:underline">Density Matrix Lab</Link></li>
          <li><Link href="/quantum-channels-lab" className="text-quantum hover:underline">Quantum Channels Lab</Link></li>
          <li><Link href="/entanglement-measures-lab" className="text-quantum hover:underline">Entanglement Measures Lab</Link></li>
          <li><Link href="/randomized-benchmarking-lab" className="text-quantum hover:underline">Randomized Benchmarking Lab</Link></li>
          <li><Link href="/quantum-volume-lab" className="text-quantum hover:underline">Quantum Volume Lab</Link></li>
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Learn: quantum error correction</Link></li>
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
