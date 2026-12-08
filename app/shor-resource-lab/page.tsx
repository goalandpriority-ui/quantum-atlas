import Link from "next/link";
import ShorResourceLab from "@/components/ShorResourceLab";
import { PeriodTable, BasesTable, ScalingTable, SweepTable } from "@/components/ShorResourceTables";
import { guides, references, SHOR_REVIEWED } from "@/lib/content/shorResourceGuides";
import { order, baseStats, runStats, estimate, DEFAULT_RES, fmtBig, fmtTime, factorFromPeriod } from "@/lib/quantum/shorresource";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Shor Resource Lab: period finding, continued fractions and the cost of factoring | QuantumAtlas",
  description:
    "See the quantum step of Shor's algorithm on small numbers with its exact output distribution, recover the period with continued fractions, count which bases work, and scale the cost with a simple surface-code resource model. Honest about what a simple model can and cannot say about RSA-2048. 8 in-depth guides.",
  alternates: { canonical: "/shor-resource-lab" },
};

const faq = [
  { q: "What does Shor's algorithm do?", a: "It finds the period of a^x modulo N on a quantum computer, and a short classical calculation turns the period into a factor of N." },
  { q: "Which part is quantum?", a: "Preparing a superposition of exponents, computing a^x modulo N into a second register, and a quantum Fourier transform of the first register." },
  { q: "Why does the register need about twice as many qubits as N has bits?", a: "So that Q = 2^m is at least N squared, which makes the true fraction j/r the only candidate within reach of the measured y/Q." },
  { q: "How does a measurement give the period?", a: "The measured y is close to a multiple of Q/r. A continued-fraction expansion of y/Q yields j/r in lowest terms, and its denominator is the period when j and r share no factor." },
  { q: "Does it always work?", a: "No. The base can be unlucky, and the measurement can be unlucky. In the lab, one run for N = 15 and a = 7 recovers the period half the time." },
  { q: "How many bases work?", a: "In the lab, 6 of 7 coprime bases for N = 15, 6 of 11 for N = 21 and 18 of 23 for N = 35. For odd N with two distinct prime factors I recall a proven bound of at least one half." },
  { q: "Why does the cost grow as the cube of the key length?", a: "The modular exponentiation uses about 2n controlled multiplications, each of about n additions of n bits." },
  { q: "How many physical qubits does RSA-2048 need?", a: "As I recall, a 2019 estimate gave about 20 million and a 2025 estimate under a million. The lab's own simple model gives 13.8 million at an error rate of 1e-3." },
  { q: "Why is error correction so costly?", a: "To make the whole run fail with low probability, each logical qubit needs a code of distance about 29 in the lab's model, which is 1,800 physical qubits." },
  { q: "Has Shor's algorithm factored a large number?", a: "No. As far as I know, only tiny numbers have been factored on quantum hardware, some with shortcuts. Cited from memory." },
  { q: "Do bigger RSA keys protect against it?", a: "They raise the cost by a polynomial factor, about 8 in gates for a doubling in the lab's model. They do not change the picture." },
  { q: "Is the lab a forecast?", a: "No. It is a simple scaling model. Use the published estimates for actual figures." },
];

const terms: [string, string][] = [
  ["Order", "The smallest positive r with a^r congruent to 1 modulo N."],
  ["Period finding", "Finding r from the repeating sequence of a^x modulo N."],
  ["Register", "A group of qubits that holds one number."],
  ["Quantum Fourier transform", "A transformation that converts a regular spacing in the exponents into peaks in the measured value."],
  ["Continued fraction", "A way to write a number as a nested sum of whole numbers, which gives the best rational approximations."],
  ["Convergent", "One of the successive rational approximations from a continued fraction."],
  ["Coprime", "Sharing no factor greater than 1."],
  ["Toffoli gate", "A gate that flips a target bit when two control bits are 1. The lab's unit of cost."],
  ["Logical qubit", "An error-corrected qubit as an algorithm sees it."],
  ["Code distance", "How many errors a code can correct. Larger means a lower logical error rate and more physical qubits."],
  ["Surface code", "An error-correcting code on a two-dimensional grid of qubits."],
  ["Threshold", "The physical error rate below which a larger code gives a lower logical error rate."],
];

const myths: [string, string][] = [
  ["Shor's algorithm tries all factors at once.", "It finds a period. The factors come from a classical gcd."],
  ["The quantum computer returns the answer directly.", "It returns a number near a multiple of Q/r. The period is inferred with continued fractions, and some runs give nothing."],
  ["Failure means the quantum computer is broken.", "The base may be unlucky, with an odd period or a half power equal to −1. The algorithm then picks a new base."],
  ["The cost is dominated by the Fourier transform.", "It is dominated by the modular exponentiation, which grows as n cubed."],
  ["Millions of qubits means millions of logical qubits.", "Most of the physical qubits are error-correcting overhead. The lab's model has 6,144 logical qubits and 13.8 million physical ones."],
  ["Doubling the key length puts RSA out of reach.", "In the lab's model it multiplies the gates by 8 and the time by about 8.5."],
  ["The lab's numbers are what a real machine would need.", "They come from a simple model. Published designs use techniques the lab leaves out."],
];

const checks = [
  "Is the figure a logical qubit count or a physical one?",
  "What physical error rate and cycle time were assumed?",
  "Are operations run one after another, or in parallel, and how many factories are assumed?",
  "What failure budget does the run time allow, and how many attempts are expected?",
  "Which arithmetic circuit and which constants were used for the Toffoli count?",
  "Is the claim from a published estimate with a method, or from a slogan?",
];

export default function Page() {
  const p15 = runStats(15, 7, 8), p21 = runStats(21, 2, 10), p21s = runStats(21, 2, 6);
  const b21 = baseStats(21), b35 = baseStats(35);
  const e2048 = estimate(DEFAULT_RES), e4096 = estimate({ ...DEFAULT_RES, n: 4096 });
  const e4 = estimate({ ...DEFAULT_RES, p: 1e-4 });
  const f35 = factorFromPeriod(35, 2, order(2, 35));
  const ex = [
    { q: "What is the period of 7 modulo 15, and which factors follow?", a: `${order(7, 15)}, and 3 and 5, since 7^2 is 4 modulo 15 and gcd(3, 15) = 3, gcd(5, 15) = 5.` },
    { q: "For N = 15 and a = 7 with 8 register bits, how often does one run recover the period?", a: `${(100 * p15.pExact).toFixed(1)} percent. The peaks are at 0, 64, 128 and 192, and only 64 and 192 give denominator 4.` },
    { q: "For N = 21 and a = 2 with 10 register bits, one run?", a: `${(100 * p21.pExact).toFixed(1)} percent, close to one third, the fraction of j coprime to 6.` },
    { q: "Shrinking the register to 6 bits for the same case changes it to?", a: `${(100 * p21s.pExact).toFixed(1)} percent.` },
    { q: "How many of the coprime bases for N = 21 give a factor?", a: `${b21.good} of ${b21.coprime}, and for N = 35 it is ${b35.good} of ${b35.coprime}.` },
    { q: "Factors of 35 from a = 2?", a: `The period is ${order(2, 35)}, and the factors are ${f35.p} and ${f35.q}.` },
    { q: "Lab model for 2,048 bits at p = 1e-3: distance, physical qubits and time?", a: `Distance ${e2048.d}, ${fmtBig(e2048.physical)} physical qubits and ${fmtTime(e2048.seconds)}.` },
    { q: "The same at 4,096 bits, and at 2,048 bits with p = 1e-4?", a: `${fmtBig(e4096.physical)} and ${fmtTime(e4096.seconds)} for 4,096 bits. At p = 1e-4: ${fmtBig(e4.physical)} and ${fmtTime(e4.seconds)}.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Shor Resource Lab", url: `${SITE_URL}/shor-resource-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Shor Resource Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Shor Resource Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Shor&apos;s algorithm is the reason public-key cryptography is being replaced. It factors large numbers in polynomial time on a quantum computer, where the best known classical methods take far longer. But the sentence hides two separate questions. How does the algorithm work, in enough detail to see where the quantum computer is needed? And how large a machine would it take to run on a number of cryptographic size? This lab answers the first with small numbers and exact calculation, and the second with a simple, open model.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The first tab runs the quantum step on numbers like 15, 21 and 35. It shows the exact probability of each measurement, the peaks near multiples of Q over r, and what continued fractions recover from them. The second tab tries every base for a given N and shows which ones give a factor. The last two tabs scale the cost: logical qubits, Toffoli gates, surface-code distance, physical qubits and run time, for key lengths up to 4,096 bits and error rates from one in a hundred to one in ten thousand.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot do is predict. The resource model is mine, with a handful of assumptions you can see and change, and the published estimates it is compared with are cited from memory. This page differs from the RSA break resource estimator elsewhere on this site by showing the mechanism of the quantum step and by exposing every step of the model. For the published figures, use the papers.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {SHOR_REVIEWED}. New to this? Open the first tab with N = 15 and a = 7, read the four peaks, and then open the Resources tab and read the line for 2,048 bits.</p>

      <ShorResourceLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Period finding tab: N = 15, base 7, 8 register bits. Read the sequence 1, 7, 4, 13 and the four equal peaks.</li>
            <li>Note that one run recovers the period half the time. The other half give 0 or 128.</li>
            <li>Change N to 21 and a to 2. The peaks are no longer sharp and one run succeeds about a third of the time.</li>
            <li>Shrink the register to 6 bits and watch the success probability fall.</li>
            <li>Choosing a base tab: N = 21, find the bases that fail and read why.</li>
            <li>Resources tab: set 2,048 bits and p = 1e-3 and read distance, qubits and time.</li>
            <li>Error-rate sweep tab: compare p = 1e-2.5 with 1e-4.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The period distribution is the exact output of an ideal circuit. It was reproduced by an independent FFT calculation in Python for five cases.</li>
            <li>The base counts come from running every base with its true period, and match an independent script.</li>
            <li>The resource model is my own. Its formula for the logical error rate, threshold and patch size are recalled from the surface-code literature and cited from memory.</li>
            <li>The 0.3 n cubed Toffoli coefficient is recalled from a published design and is not a measurement.</li>
            <li>The comparison with the 2019 and 2025 estimates is from memory. The lab does not reproduce either.</li>
            <li>No noise model, no gate-level simulation, no parallel factories, no routing, no decoder, and no claim about when any machine will exist.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any factoring-cost claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. The resource tables come from a simple model and should be read for scaling, not as forecasts.</p>
        <div className="space-y-6"><PeriodTable /><BasesTable /><ScalingTable /><SweepTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/shor-resource-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/shors-algorithm-lab" className="text-quantum hover:underline">Shor&apos;s Algorithm Lab</Link></li>
          <li><Link href="/calculators/rsa-break-resource-estimator" className="text-quantum hover:underline">Calculator: RSA break resource estimator</Link></li>
          <li><Link href="/dictionary/shors-algorithm" className="text-quantum hover:underline">Dictionary: Shor&apos;s algorithm</Link></li>
          <li><Link href="/research/gidney-ekera-rsa-20-million-qubits-2019" className="text-quantum hover:underline">Research: Gidney and Ekerå, 2019</Link></li>
          <li><Link href="/research/gidney-rsa-million-qubits-2025" className="text-quantum hover:underline">Research: Gidney, 2025</Link></li>
          <li><Link href="/research/shor-prime-factorization-1997" className="text-quantum hover:underline">Research: Shor, 1997</Link></li>
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Learn: quantum error correction</Link></li>
          <li><Link href="/myths/bigger-rsa-keys-make-it-quantum-safe" className="text-quantum hover:underline">Myth: bigger RSA keys make it quantum-safe</Link></li>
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
