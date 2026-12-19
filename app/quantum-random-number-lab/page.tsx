import Link from "next/link";
import QrngLab from "@/components/QrngLab";
import { EntropyTable, TestsTable, PassTable, CertTable } from "@/components/QrngTables";
import { guides, references, QRNG_REVIEWED } from "@/lib/content/qrngGuides";
import { h2, hmin, vnYield, leftoverLength, certifiedMinEntropy, wernerS, monobit, runsTest, genLcgLow, bitsFromString } from "@/lib/quantum/qrng";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Quantum Random Number Lab: bias, extraction, NIST-style tests and certified randomness",
  description:
    "Explore quantum random number generation: biased sources, Shannon and min-entropy, von Neumann and Toeplitz extraction, three NIST-style statistical tests, and the CHSH bound on certified randomness. A ten-part guide on the page, checked against NumPy, SciPy and Qiskit, with eight opened sources.",
  alternates: { canonical: "/quantum-random-number-lab" },
};

const faq = [
  { q: "What is a quantum random number generator?", a: "A device that turns a quantum measurement outcome, such as which output a photon takes at a beam splitter, into bits. Quantum theory gives only the probabilities, so the outcome is not fixed beforehand." },
  { q: "Why do raw quantum bits need processing?", a: "Real devices are slightly biased. An unbalanced beam splitter with p = 0.7 gives bits with min-entropy 0.5146 per bit, so 128 raw bits are worth about 65.9 bits of guessing resistance." },
  { q: "What is min-entropy?", a: "Minus the log of the chance of the likeliest outcome. It measures how well the best guess does, and it is the entropy that security uses." },
  { q: "How does the von Neumann extractor work?", a: "It reads pairs of bits, turns 01 into 0 and 10 into 1, and discards 00 and 11. For independent bits the output is exactly fair, with p(1 − p) output bits per input bit." },
  { q: "What is seeded hashing?", a: "Multiplying the raw bits by a random Toeplitz matrix over two values. The safe output length is about n times the min-entropy minus a safety margin, by the leftover hash lemma in the form Ma and colleagues give for Toeplitz hashing." },
  { q: "Can statistical tests prove that a source is quantum?", a: "No. A seeded software generator passes them. Tests can reject a flawed source but cannot show that bits are unpredictable." },
  { q: "What is certified randomness?", a: "Randomness whose unpredictability is bounded by a Bell test, without trusting the inner workings of the devices. A CHSH value S gives about 1 − log2(1 + √(2 − S²/4)) bits per run, by equation 6 of Pironio et al. (2010)." },
  { q: "Is the lab's simulation exact?", a: "Entropies, extractor yields, p-values and the entropy bound are exact formulas. The samples come from a seeded software generator, so they imitate a physical source and are not quantum random." },
  { q: "Are the NIST tests reproduced exactly?", a: "The three tests reproduce all six worked examples of NIST SP 800-22 Revision 1a to six digits, and an independent NumPy version gives the same. The lab implements three tests, not the full suite." },
  { q: "Should I use this for keys?", a: "No. It is educational. Use the operating system's cryptographic generator for keys." },
];

export default function Page() {
  const lcg = genLcgLow(10000, 5);
  const ex = [
    { q: "A source gives a 1 with chance 0.7. Shannon and min-entropy per bit?", a: `${h2(0.7).toFixed(4)} and ${hmin(0.7).toFixed(4)} bits.` },
    { q: "128 raw bits from that source. How many bits of guessing resistance?", a: `128 × ${hmin(0.7).toFixed(4)} = ${(128 * hmin(0.7)).toFixed(1)} bits.` },
    { q: "Von Neumann yield per input bit at p = 0.7, and at p = 0.5?", a: `${vnYield(0.7).toFixed(4)} and ${vnYield(0.5).toFixed(4)}.` },
    { q: "Seeded hashing of 1,000 raw bits at p = 0.7 with margin 2^−64. Output length?", a: `${leftoverLength(1000, hmin(0.7), 64)} bits.` },
    { q: "The NIST frequency example, a 100-bit string. Its p-value?", a: `${monobit(bitsFromString("1100100100001111110110101010001000100001011010001100001000110100110001001100011001100010100010111000")).p.toFixed(6)}.` },
    { q: "The low bit of a congruential generator, 10,000 bits. Frequency and runs p-values?", a: `${monobit(lcg).p.toFixed(4)} and ${runsTest(lcg).p < 0.0001 ? "below 0.0001" : runsTest(lcg).p.toFixed(4)}. It alternates, so it looks balanced and fails the runs test.` },
    { q: "CHSH value for a source of visibility 0.9. Certified min-entropy per run?", a: `S = ${wernerS(0.9).toFixed(3)}, ${certifiedMinEntropy(wernerS(0.9)).toFixed(4)} bits per run.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Quantum Random Number Lab",
        url: `${SITE_URL}/quantum-random-number-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Random Number Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Random Number Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        A quantum random number generator is only as good as its processing. This lab starts with a biased photon source, measures its Shannon and min-entropy, cleans it with a von Neumann extractor and with seeded Toeplitz hashing, runs three NIST-style statistical tests on good and flawed sources, and ends with the CHSH-based bound on certified randomness. It also shows what the tests cannot do: a software generator passes them.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {QRNG_REVIEWED}. New to this? On the first tab move p to 0.7 and compare the two entropies, then try the Extraction tab with the Sticky source.</p>

      <QrngLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Source tab: p = 0.7. Shannon entropy is 0.881 and min-entropy is 0.515. Note the guess resistance of 128 bits.</li>
            <li>Extraction tab, biased source: von Neumann yields about 0.21 per input bit and the output passes the frequency test. Hashing gives 965 bits from 2,000 at margin 2^−32.</li>
            <li>Switch to the sticky source with r = 0.7. The von Neumann output has a fair share of ones and fails the runs test.</li>
            <li>Tests tab: try the seeded generator, then the low bit of the congruential generator. The second passes two tests perfectly and fails runs.</li>
            <li>Press Repeat on 300 samples for a biased source with p = 0.51 and see how often it slips through.</li>
            <li>Certified randomness tab: S = 2.5 certifies about 0.27 bits per run. Find where it reaches zero.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Entropies, extractor yields and test p-values are exact formulas. The special functions agree with SciPy to twelve decimal places, and every table was recomputed with NumPy, SciPy and Qiskit.</li>
            <li>The three tests reproduce all six worked examples of NIST SP 800-22 Revision 1a to six digits, and the block size follows its advice. The full suite has many more tests.</li>
            <li>The von Neumann extractor is checked against 400,000-bit simulations. Seeded hashing is checked for linearity and, on a tiny case, exactly over all seeds and inputs.</li>
            <li>The sample bits come from a seeded software generator and imitate a physical source. Nothing here is quantum random.</li>
            <li>The entropy bound for Bell tests is equation 6 of Pironio et al., and the hashing length is the leftover hash lemma as Ma and colleagues state it. No finite-size analysis and no side information.</li>
          </ul>
        </div>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: from biased bits to certified randomness</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first two explain what a quantum generator is and why min-entropy, not Shannon entropy, sets security. The third and fourth clean biased bits, first by von Neumann pairing and then by seeded Toeplitz hashing. The fifth and sixth run three NIST tests and show what no test can prove, and the seventh bounds randomness with a Bell test. The eighth runs a short program, the ninth checks every number against NumPy, SciPy and Qiskit, and the tenth says what each source reports. The four tables are computed in your browser by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/quantum-random-number-lab" tables={{ entropy: <EntropyTable />, tests: <TestsTable />, pass: <PassTable />, cert: <CertTable /> }} />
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
          <li><Link href="/dictionary/quantum-random-number-generator" className="text-quantum hover:underline">Dictionary: Quantum random number generator</Link></li>
          <li><Link href="/future/quantum-randomness-future" className="text-quantum hover:underline">Future: Quantum randomness</Link></li>
          <li><Link href="/hype-cycle#certified-randomness" className="text-quantum hover:underline">Hype cycle: Certified randomness</Link></li>
          <li><Link href="/hype-cycle#atomic-clocks-and-quantum-random-numbers" className="text-quantum hover:underline">Hype cycle: Atomic clocks and quantum random numbers</Link></li>
          <li><Link href="/myths/quantum-random-numbers-required-for-security" className="text-quantum hover:underline">Myth: Quantum random numbers are required for security</Link></li>
          <li><Link href="/circuit-builder/examples#random-number-generator" className="text-quantum hover:underline">Circuit Builder: random number generator</Link></li>
          <li><Link href="/e91-qkd-lab" className="text-quantum hover:underline">E91 and CHSH Key Distribution Lab</Link></li>
          <li><Link href="/bb84-quantum-key-lab" className="text-quantum hover:underline">BB84 Quantum Key Lab</Link></li>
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
        <ReferenceList refs={references} />
      </section>
    </div>
  );
            }
