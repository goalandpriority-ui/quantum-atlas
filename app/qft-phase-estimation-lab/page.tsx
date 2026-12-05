import Link from "next/link";
import QftLab from "@/components/QftLab";
import { RotationTable, QpeGridTable, QpeQubitsTable, GateCostTable, AqftTable, PeriodTable, BasisPhaseTable } from "@/components/QftTables";
import { guides, references, QFT_REVIEWED } from "@/lib/content/qftGuides";
import { qpeClosed, qpeRequiredT, qftGateCount, recoverDenominator, periodicDist, bits } from "@/lib/quantum/qft";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "QFT and Phase Estimation Lab: quantum Fourier transform, step by step | QuantumAtlas",
  description:
    "Step through the quantum Fourier transform gate by gate, estimate a phase with counting qubits, and recover a period with continued fractions. Exact simulator, reference tables and 8 in-depth guides.",
  alternates: { canonical: "/qft-phase-estimation-lab" },
};

const faq = [
  { q: "What is the quantum Fourier transform?", a: "The discrete Fourier transform applied to the amplitudes of an n-qubit state. It maps the basis state |j⟩ to an equal-size mix of all basis states with phases e^(2πi·j·k/N), where N = 2^n. It turns a hidden period into a sharp peak." },
  { q: "How many gates does the QFT need?", a: "On n qubits: n Hadamards, n(n−1)/2 controlled phase rotations and ⌊n/2⌋ swaps. That grows like n², while the classical fast Fourier transform on 2^n numbers needs about n·2^n operations." },
  { q: "Does the QFT speed up Fourier analysis of ordinary data?", a: "No. Loading N numbers into amplitudes costs about N operations, and a measurement returns one sample rather than all N outputs. The QFT pays off inside algorithms whose input state is cheap to prepare and where one sample of the output is enough." },
  { q: "What does quantum phase estimation do?", a: "Given a unitary U and an eigenvector of it, it reads the eigenvalue e^(2πiφ) as a binary fraction of φ, using counting qubits, controlled powers of U and an inverse QFT." },
  { q: "What happens when the phase is not a binary fraction?", a: "The reading is random. The best outcome is one of the two grid points next to the true phase and has chance at least 4/π², about 40.5 percent. The chance of being within one grid step is at least 8/π², about 81.1 percent." },
  { q: "How many counting qubits do I need?", a: "For n bits of accuracy with failure chance at most ε, the textbook rule is t = n + ⌈log₂(2 + 1/(2ε))⌉. Each extra qubit doubles the number of times U must be applied." },
  { q: "How does the QFT help find a period?", a: "A state with period r goes to peaks near multiples of N/r. A measurement gives m with m/N close to k/r, and continued fractions turn m/N into the period." },
  { q: "What is the approximate QFT?", a: "A version that drops the smallest controlled rotations. It uses fewer gates and gives a state close to the exact result. The lab measures the fidelity for random states." },
  { q: "Is the simulation exact?", a: "Yes. The lab simulates the full state vector with perfect gates, up to 5 qubits for the transform steps and 8 counting qubits for phase estimation. The random samples use a seeded generator, so they repeat." },
  { q: "Where does this appear in Shor’s algorithm?", a: "The QFT and the continued-fraction step are the period-finding core. See the Shor’s Algorithm Lab for the full factoring chain." },
];

export default function Page() {
  const phase = (j: number, k: number, N: number) => (((j * k) % N) / N).toFixed(3);
  const q3 = qpeClosed(3, 1 / 3);
  const bi3 = q3.reduce((b, p, i) => (p > q3[b] ? i : b), 0);
  const peaks = periodicDist(64, 4, 0).map((p, k) => ({ p, k })).filter((x) => x.p > 1e-9);
  const rec = recoverDenominator(171, 256, 15);
  const g10 = qftGateCount(10);
  const exercises = [
    { q: "On 3 qubits, the QFT of |5⟩. What phase does output |011⟩ carry?", a: `5 × 3 / 8 = 15/8, which is 7/8 of a turn once whole turns are dropped: ${phase(5, 3, 8)}. Every output has chance 12.5 percent.` },
    { q: "A state with period 4 on 6 qubits (N = 64). Where are the peaks after the QFT?", a: `At multiples of 64/4 = 16: ${peaks.map((x) => x.k).join(", ")}, each with chance ${(peaks[0].p * 100).toFixed(0)} percent.` },
    { q: "Phase estimation with t = 4 counting qubits and φ = 5/16. What do you read?", a: `φ is exactly a 4-bit fraction, so the reading is ${bits(5, 4)} with chance 100 percent.` },
    { q: "Phase estimation with t = 3 and φ = 1/3. What is the most likely reading?", a: `${bits(bi3, 3)}, which is ${bi3}/8 = ${(bi3 / 8).toFixed(3)}, with chance ${(q3[bi3] * 100).toFixed(1)} percent. The true phase 0.333 is not on the 1/8 grid.` },
    { q: "How many counting qubits give 6 bits of accuracy with a 5 percent failure chance?", a: `t = 6 + ⌈log₂(2 + 10)⌉ = 6 + 4 = ${qpeRequiredT(6, 0.05)}. This page’s own arithmetic from the textbook rule.` },
    { q: "You measure m = 171 on 8 qubits, expecting a period of at most 15. What does the continued fraction give?", a: `The last convergent of 171/256 with denominator at most 15 is ${rec ? `${rec.p}/${rec.q}` : "none"}, so the proposed period is ${rec ? rec.q : "none"}.` },
    { q: "How many gates does the exact QFT on 10 qubits use?", a: `${g10.h} Hadamards, ${g10.cp} controlled phases and ${g10.sw} swaps: ${g10.total} in all.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "QFT and Phase Estimation Lab",
        url: `${SITE_URL}/qft-phase-estimation-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / QFT and Phase Estimation Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">QFT and Phase Estimation Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Watch the quantum Fourier transform turn a period into a peak, one gate at a time. Then use it to read a hidden phase with counting qubits, see exactly how often the reading lands on the right value, and decode a period from a measurement with continued fractions. Every table is computed live by an exact state-vector simulator in your browser.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {QFT_REVIEWED}. New to this? On the Fourier transform tab pick Evenly spaced states, set the period to 4 and press Next to the end.</p>

      <QftLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Fourier transform tab: leave n = 3 and One basis state, then press Next through all five steps. Note that every output has the same chance and the information sits in the phases.</li>
            <li>Switch to Evenly spaced states with period 4 and n = 5. The output collapses to a few peaks. Change the offset and see that the peaks stay put.</li>
            <li>Phase estimation tab: press Snap φ to a t-bit fraction. The best outcome jumps to 100 percent.</li>
            <li>Move φ slightly off the grid and watch the chance split between two neighbours. Compare it with the two bounds printed beside it.</li>
            <li>Use the counting-qubit calculator: ask for 8 bits with a 1 percent failure chance and note how the largest power of U grows.</li>
            <li>Period finding tab: choose r = 6, press Measure 5 times and read each row. Then lower the denominator bound below r and see recovery fail.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It simulates the full quantum state with perfect gates. There is no noise and no hardware.</li>
            <li>In phase estimation the target qubit is the exact eigenvector, so the controlled powers of U become phases on the counting qubits. The result is exact, and the lab compares it with the closed-form formula.</li>
            <li>It counts gates, not time. Building U raised to a large power costs gates the lab does not count.</li>
            <li>The Period finding tab starts from the periodic state that Shor’s algorithm prepares. It does not run modular exponentiation.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab.</p>
        <div className="space-y-6">
          <BasisPhaseTable />
          <RotationTable />
          <QpeGridTable />
          <QpeQubitsTable />
          <PeriodTable />
          <GateCostTable />
          <AqftTable />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/qft-phase-estimation-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/algorithms/quantum-fourier-transform" className="text-quantum hover:underline">Algorithm page: Quantum Fourier Transform</Link></li>
          <li><Link href="/algorithms/quantum-phase-estimation" className="text-quantum hover:underline">Algorithm page: Quantum Phase Estimation</Link></li>
          <li><Link href="/algorithms/shors-algorithm" className="text-quantum hover:underline">Algorithm page: Shor’s algorithm</Link></li>
          <li><Link href="/shors-algorithm-lab" className="text-quantum hover:underline">Shor’s Algorithm Lab</Link></li>
          <li><Link href="/learn/qiskit-quantum-fourier-transform" className="text-quantum hover:underline">Lesson: Qiskit quantum Fourier transform</Link></li>
          <li><Link href="/learn/quantum-phase-estimation" className="text-quantum hover:underline">Lesson: Quantum phase estimation</Link></li>
          <li><Link href="/dictionary/quantum-fourier-transform" className="text-quantum hover:underline">Dictionary: quantum Fourier transform</Link></li>
          <li><Link href="/circuit-builder/examples/quantum-fourier-transform" className="text-quantum hover:underline">Circuit Builder: Quantum Fourier Transform</Link></li>
          <li><Link href="/oracle-algorithms-lab" className="text-quantum hover:underline">Oracle Algorithms Lab</Link></li>
          <li><Link href="/people/alexei-kitaev" className="text-quantum hover:underline">People: Alexei Kitaev</Link></li>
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
