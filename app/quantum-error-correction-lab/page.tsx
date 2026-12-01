import Link from "next/link";
import ErrorCorrectionLab from "@/components/ErrorCorrectionLab";
import { Rep3SyndromeTable, CodesTable, CompareRatesTable } from "@/components/ErrorCorrectionTables";
import { guides, references, EC_REVIEWED } from "@/lib/content/errorCorrectionGuides";
import { analyze, codeById, logicalError, repLogical, pseudoThreshold } from "@/lib/quantum/ecc";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Error Correction Simulator: Repetition, Steane, Shor and 5-Qubit Codes | QuantumAtlas",
  description:
    "An interactive quantum error correction lab. Flip qubits, read the syndrome, watch the decoder fix errors, and compare the 3-qubit, 5-qubit, Steane and Shor codes with exact logical error rates. With 8 in-depth guides.",
  alternates: { canonical: "/quantum-error-correction-lab" },
};

const faq = [
  { q: "What is quantum error correction?", a: "A way to protect qubits by spreading one qubit’s information over several entangled qubits and measuring only parity checks, called the syndrome, so errors can be found and undone without reading the stored value." },
  { q: "Why can’t qubits just be copied for redundancy?", a: "The no-cloning theorem forbids copying an unknown quantum state. Error correction entangles the qubit with helpers instead of copying it." },
  { q: "What is a syndrome?", a: "The pattern of results from the parity checks. It identifies the error but reveals nothing about the encoded information." },
  { q: "How exact are the results in this lab?", a: "Exact for the model. The lab decodes every one of the 4^n Pauli errors for each code and counts failures. Monte Carlo runs of 200,000 trials agree with the exact values within sampling error." },
  { q: "What noise model is used?", a: "Each qubit independently suffers X, Y or Z with probability p/3 each. The repetition-code tabs use independent bit flips only." },
  { q: "Are the break-even values real thresholds?", a: "No. They assume perfect gates and perfect syndrome checks. Real thresholds are lower." },
  { q: "Which decoder does the lab use?", a: "A lookup table that picks the lowest-weight error for each syndrome, with ties broken by the first found." },
  { q: "Why does the 3-qubit repetition code ‘never’ beat no code?", a: "Under depolarizing noise it cannot see phase flips, so about two thirds of single-qubit errors are not fixed. It only helps against pure bit flips." },
  { q: "Has error correction been shown in hardware?", a: "Yes. The Research section summarises experiments in which a logical qubit improved as the code grew larger. See the last guide." },
  { q: "Where does this connect to Shor’s algorithm?", a: "The huge qubit counts needed to break RSA come from the overhead of error correction. See the Shor lab’s Real scale tab." },
];

export default function Page() {
  const five = analyze(codeById("five")), steane = analyze(codeById("steane")), shor = analyze(codeById("shor"));
  const exercises = [
    { q: "Three qubits hold 000. Qubit 2 flips. What is the syndrome, and what does the decoder do?", a: "The syndrome is 11, because qubit 2 disagrees with both neighbours. The decoder flips qubit 2 back and restores 000." },
    { q: "Two of three qubits flip. Does the 3-qubit code recover?", a: "No. The decoder takes the majority, which is now 1, and the logical bit changes." },
    { q: "With 5 qubits and p = 10% bit flips, what is the logical error rate?", a: `${(repLogical(5, 0.1) * 100).toFixed(2)}%. With 3 qubits it is ${(repLogical(3, 0.1) * 100).toFixed(2)}%.` },
    { q: "At p = 1% depolarizing noise, which of the 5-qubit, Steane and Shor codes has the lowest logical error?", a: `The 5-qubit code: ${(logicalError(five, 0.01) * 100).toFixed(3)}%, against ${(logicalError(shor, 0.01) * 100).toFixed(3)}% for Shor and ${(logicalError(steane, 0.01) * 100).toFixed(3)}% for Steane.` },
    { q: "Up to what physical error rate does the Steane code beat an unprotected qubit in this model?", a: `About ${(pseudoThreshold(steane) * 100).toFixed(1)}%, assuming perfect checks.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Quantum Error Correction Lab",
        url: `${SITE_URL}/quantum-error-correction-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Error Correction Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Error Correction Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Break a protected qubit on purpose. Flip qubits by hand, read the syndrome that the parity checks produce, and watch the decoder repair the damage or fail. Then compare the 3-qubit, 5-qubit, Steane and Shor codes, with exact logical error rates.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {EC_REVIEWED}. New to this? Start on the Repetition code tab and flip one qubit, then two.</p>

      <ErrorCorrectionLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Repetition tab, 3 qubits: flip one qubit and watch the syndrome point at it. The decoder fixes it.</li>
            <li>Flip a second qubit. Now the majority is wrong. Two errors beat a code that corrects one.</li>
            <li>Switch to 9 qubits and use Random noise at 20%. Larger codes survive more flips.</li>
            <li>Quantum codes tab, Steane code: click Z on one qubit. A bit-flip code could not see this. Read which checks fire.</li>
            <li>Click a second error and see whether the decoder still wins. Try the same pair on the Shor code.</li>
            <li>Compare codes tab: slide p up and see where each curve crosses the “no code” line.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It treats errors as Pauli operators and analyses every one exactly, for codes up to 9 qubits.</li>
            <li>It assumes perfect syndrome measurement. Real checks are noisy, which lowers real thresholds.</li>
            <li>It does not simulate surface codes or fault-tolerant gates.</li>
            <li>The repetition-code curves model independent bit flips only.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-2">Computed by the same code as the lab.</p>
        <div className="grid lg:grid-cols-2 gap-6"><Rep3SyndromeTable /><CodesTable /></div>
        <CompareRatesTable />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/quantum-error-correction-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Lesson: quantum error correction</Link></li>
          <li><Link href="/learn/path-to-fault-tolerance" className="text-quantum hover:underline">Lesson: the path to fault tolerance</Link></li>
          <li><Link href="/calculators/surface-code-overhead-calculator" className="text-quantum hover:underline">Surface code overhead calculator</Link></li>
          <li><Link href="/myths/no-cloning-makes-error-correction-impossible" className="text-quantum hover:underline">Myth: error correction is impossible</Link></li>
          <li><Link href="/dictionary/surface-code" className="text-quantum hover:underline">Dictionary: surface code</Link></li>
          <li><Link href="/dictionary/logical-qubit" className="text-quantum hover:underline">Dictionary: logical qubit</Link></li>
          <li><Link href="/shors-algorithm-lab" className="text-quantum hover:underline">Shor’s Algorithm Lab</Link></li>
          <li><Link href="/research/google-below-threshold-2024" className="text-quantum hover:underline">Research: Google below threshold</Link></li>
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
