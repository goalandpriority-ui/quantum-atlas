import Link from "next/link";
import AmplitudeLab from "@/components/AmplitudeLab";
import { GroverTable, GridTable, EstimateTable, CompareTable, CountTable } from "@/components/AmplitudeTables";
import { guides, references, AMP_REVIEWED } from "@/lib/content/amplitudeGuides";
import { bestIterations, successAfter, estimateDist, probWithinBound, groverCalls, typicalQaeError, typicalMcError, countingQubitsFor, estimateOf } from "@/lib/quantum/amplitude";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Amplitude Estimation and Quantum Counting Lab: exact simulator | QuantumAtlas",
  description:
    "Estimate an unknown amplitude with phase estimation on the Grover operator, see the exact outcome distribution and error bound, compare with classical sampling, and count marked items. 8 in-depth guides.",
  alternates: { canonical: "/amplitude-estimation-lab" },
};

const faq = [
  { q: "What is quantum amplitude estimation?", a: "A method to estimate the chance a that a quantum circuit gives a marked result, using phase estimation on the Grover operator. It reaches error about 1/N with N applications of the operator, where classical sampling needs N² samples for the same error." },
  { q: "What is quantum counting?", a: "Amplitude estimation applied to the fraction M/N of marked items, then multiplied by N. It estimates how many items satisfy a test." },
  { q: "What is the error guarantee?", a: "With chance at least 8/π² (about 81 percent), the estimate is within 2π√(a(1−a))/N + π²/N² of the truth, where N = 2^t for t counting qubits. The lab tests this over many values of a." },
  { q: "Why does the outcome plot have two peaks?", a: "The Grover operator has two eigenvalues, e^(±2iθ), and the start state is an equal mix of the two. Phase estimation reads either one, at outcomes m and N − m, and both give the same estimate." },
  { q: "How many Grover calls does it use?", a: "2^t − 1 for t counting qubits. Each added qubit doubles the calls and about halves the error." },
  { q: "Is it faster than sampling in practice?", a: "In the number of calls, yes: about 4 times lower error at 1,000 calls in the lab’s average. In running time on real hardware, not yet, because it needs deep coherent circuits." },
  { q: "How many counting qubits give an exact count?", a: "About log₂(4π√(NM)). For 1,024 items and 5 marked items, 10 qubits give the exact count at least 90 percent of the time." },
  { q: "Is the simulation exact?", a: "Yes. The circuit is simulated on the full state vector for up to 8 counting qubits and compared with the closed form, which then handles larger sizes." },
  { q: "Is there a version without counting qubits?", a: "Yes. Maximum-likelihood and iterative variants estimate the angle from Grover iterations of increasing length and need no counting register, at the cost of more runs." },
  { q: "What is the link to Grover’s algorithm?", a: "Amplitude estimation measures the rotation angle that Grover search applies. Knowing the number of marked items tells you when to stop searching." },
];

export default function Page() {
  const k1 = bestIterations(1, 1024), k64 = bestIterations(64, 1024);
  const d = estimateDist(6, 0.3).slice().sort((x, y) => y.p - x.p)[0];
  const w = probWithinBound(6, 0.3);
  const q10 = typicalQaeError(10), m10 = typicalMcError(groverCalls(10));
  const tc = countingQubitsFor(5, 1024, 0.9);
  const exactG = estimateDist(5, estimateOf(3, 32)).find((x) => x.m === 3)!;
  const exercises = [
    { q: "One marked item among 1,024. How many Grover iterations, and what chance of success?", a: `${k1} iterations, ${(successAfter(k1, 1, 1024) * 100).toFixed(2)} percent. Three more iterations would drop it to ${(successAfter(k1 + 3, 1, 1024) * 100).toFixed(1)} percent.` },
    { q: "64 marked items among 1,024. Best iteration count?", a: `${k64}, giving ${(successAfter(k64, 64, 1024) * 100).toFixed(1)} percent. The rotation per iteration is large, so the window is narrow.` },
    { q: "a = 0.3 and t = 6. What is the most likely estimate and its chance?", a: `${d.est.toFixed(5)} with chance ${(d.p * 100).toFixed(2)} percent, merging the mirror outcomes m and N − m. Chance within the textbook bound: ${(w * 100).toFixed(2)} percent.` },
    { q: "a = sin²(3π/32) and t = 5. How sure is the estimate?", a: `${(exactG.p * 100).toFixed(2)} percent. On the grid, phase estimation is exact.` },
    { q: "At 1,023 Grover calls, how does the average quantum error compare with sampling?", a: `Quantum ${q10.toExponential(2)}, classical ${m10.toExponential(2)}, a ratio of ${(m10 / q10).toFixed(1)}.` },
    { q: "Counting qubits to get the exact count of 5 marked items among 1,024, at 90 percent?", a: `${tc} qubits, which is ${tc ? groverCalls(tc).toLocaleString() : "n/a"} Grover calls. That is about the same as scanning all 1,024 items.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Amplitude Estimation and Quantum Counting Lab",
        url: `${SITE_URL}/amplitude-estimation-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Amplitude Estimation Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Amplitude Estimation and Quantum Counting Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        How likely is a quantum circuit to give a marked answer? Find out without repeating it millions of times. The lab runs phase estimation on the Grover operator, shows the exact distribution of outcomes, checks the textbook error bound, compares the error with classical sampling, and uses the same circuit to count marked items. Everything is simulated exactly in your browser.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {AMP_REVIEWED}. New to this? On the Estimate tab set a = 0.3 and t = 6, then raise t one step at a time.</p>

      <AmplitudeLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Grover rotation tab: leave 1,024 items with one marked. Slide k from 0 up to 25 and past it, and watch the chance rise and fall.</li>
            <li>Estimate tab: set a = 0.3 and t = 6. Note the two mirror peaks and the best estimate near 0.309.</li>
            <li>Raise t by one. The peaks narrow and the error bound halves. The error itself can go up or down for this a, depending on the grid.</li>
            <li>Set a = 0.5 with t = 5. This value is exactly on the grid (m = 8), so the estimate is certain.</li>
            <li>Against sampling tab: read the ratio of classical to quantum error at t = 4, 7 and 10.</li>
            <li>Counting tab: 1,024 items, 5 marked. Raise t until the exact count is likely, and compare the calls with a full scan.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It simulates the full phase estimation circuit on the Grover operator with perfect gates, for up to 8 counting qubits, and checks it against the closed form. Larger sizes use the closed form.</li>
            <li>The Grover operator is idealised as a rotation by 2θ. State preparation and oracle costs are not counted, and neither is noise.</li>
            <li>The comparison with sampling uses plain Monte Carlo. Practical classical methods with variance reduction can do better.</li>
            <li>It does not simulate the variants that avoid the counting register.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab.</p>
        <div className="space-y-6">
          <GroverTable />
          <GridTable />
          <EstimateTable />
          <CompareTable />
          <CountTable />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/amplitude-estimation-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/algorithms/quantum-amplitude-estimation" className="text-quantum hover:underline">Algorithm page: Quantum amplitude estimation</Link></li>
          <li><Link href="/algorithms/quantum-counting" className="text-quantum hover:underline">Algorithm page: Quantum counting</Link></li>
          <li><Link href="/algorithms/quantum-amplitude-amplification" className="text-quantum hover:underline">Algorithm page: Amplitude amplification</Link></li>
          <li><Link href="/algorithms/quantum-monte-carlo-integration" className="text-quantum hover:underline">Algorithm page: Quantum Monte Carlo integration</Link></li>
          <li><Link href="/learn/quantum-amplitude-estimation-explained" className="text-quantum hover:underline">Lesson: Quantum amplitude estimation explained</Link></li>
          <li><Link href="/research/brassard-amplitude-amplification-estimation-2002" className="text-quantum hover:underline">Research: Brassard et al., amplitude amplification and estimation</Link></li>
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover’s Algorithm Builder</Link></li>
          <li><Link href="/qft-phase-estimation-lab" className="text-quantum hover:underline">QFT and Phase Estimation Lab</Link></li>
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
