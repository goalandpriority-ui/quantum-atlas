import Link from "next/link";
import ShorLab from "@/components/ShorLab";
import { Bases15Table, PowersTable, SuccessTable } from "@/components/ShorTables";
import { guides, references, SHOR_REVIEWED } from "@/lib/content/shorGuides";
import { orderOf, reduce, baseSummary, outcomeStats, countingQubits, postProcess } from "@/lib/quantum/shor";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Shor’s Algorithm Simulator: Factor Numbers Step by Step | QuantumAtlas",
  description:
    "An interactive Shor’s algorithm lab. Factor small numbers, see the exact period-finding distribution, watch continued fractions recover the period, find which guesses work, and try toy RSA. With 8 in-depth guides.",
  alternates: { canonical: "/shors-algorithm-lab" },
};

const faq = [
  { q: "What does Shor’s algorithm do?", a: "It factors an integer N into primes by finding the period of the sequence a^x mod N. Only that period-finding step needs a quantum computer. The rest is ordinary arithmetic." },
  { q: "Does this lab run on a quantum computer?", a: "No. It simulates the quantum step exactly on a classical computer, which is possible only for small N (here up to 143)." },
  { q: "Is the period-finding distribution exact or random?", a: "Exact. The probability of each outcome is computed from the formula and checked against a direct Fourier-transform calculation. Only the “Measure once” and “Run 100 shots” buttons use a seeded random generator." },
  { q: "Why does the lab only offer odd numbers that are not prime powers?", a: "Even numbers and prime powers can be factored classically before Shor’s algorithm starts, so they are not interesting cases." },
  { q: "Why do some choices of a fail?", a: "If the period r is odd, or a^(r/2) ≡ −1 (mod N), both gcds are trivial. The Which a works? tab counts them." },
  { q: "How many counting qubits are used?", a: "By default t = ⌈log₂ N²⌉, the textbook choice, capped at 11 in the browser. The slider adds extra qubits." },
  { q: "Can this lab break real encryption?", a: "No. Real keys are thousands of bits long. The Real scale tab shows the published resource estimates for that size." },
  { q: "Are the RSA resource numbers certain?", a: "No. They are published estimates under stated assumptions about error rates and hardware speed, and they have changed a lot over time." },
  { q: "Has Shor’s algorithm been run on real hardware?", a: "Small demonstrations such as factoring 15 have been reported. They do not show the scaling that matters. Check the original papers for what was implemented." },
  { q: "Where can I build the circuit gate by gate?", a: "The Circuit Builder includes the quantum Fourier transform. A full modular-exponentiation circuit is too large for its 5-qubit limit." },
];

export default function Page() {
  const t15 = countingQubits(15);
  const s15 = outcomeStats(7, 15, t15);
  const s21 = outcomeStats(2, 21, countingQubits(21));
  const sum21 = baseSummary(21);
  const exercises = [
    { q: "N = 21, a = 4. What is the period, and do you get factors?", a: `r = ${orderOf(4, 21)}. ${reduce(4, 21).reason}${reduce(4, 21).status === "ok" ? ` So 21 = ${reduce(4, 21).f1} × ${reduce(4, 21).f2}.` : ""}` },
    { q: "N = 15, a = 14. Predict the outcome before you open the Factor tab.", a: `${reduce(14, 15).reason} It always fails, because 14 ≡ −1.` },
    { q: "For N = 15, a = 7 and 8 counting qubits, what is the chance one shot recovers the period?", a: `${(s15.pPeriod * 100).toFixed(1)}%. The outcome y = 0 (25%) is useless, and the other three outcomes all work.` },
    { q: "For N = 21, how many of the coprime values of a give factors?", a: `${sum21.good} of ${sum21.coprime} (${((sum21.good / sum21.coprime) * 100).toFixed(1)}%).` },
    { q: "N = 21, a = 2: one shot returns y = 171 with Q = 512. What period does the post-processing find?", a: `r = ${postProcess(171, 512, 2, 21).rFound}. The fraction 171/512 is close to 1/3, so the first denominator is 3, and 2³ ≠ 1, but 2⁶ ≡ 1 (mod 21). The chance one shot gives the period is ${(s21.pPeriod * 100).toFixed(1)}%.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Shor’s Algorithm Lab",
        url: `${SITE_URL}/shors-algorithm-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Shor’s Algorithm Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Shor’s Algorithm Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Factor a small number the way Shor’s algorithm does. Pick N and a guess a, see the sequence a^x mod N repeat, look at the exact measurement distribution of the quantum step, watch continued fractions recover the period, count which guesses work, and break a toy RSA key.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {SHOR_REVIEWED}. New to this? Start on the Factor tab with N = 15, a = 7.</p>

      <ShorLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Factor tab, N = 15, a = 7: see the sequence 1, 7, 4, 13, 1 … and the period 4. The factors 3 and 5 appear.</li>
            <li>Change a to 14. The run fails because a^(r/2) ≡ −1. Try “Pick a working a” and “Pick a failing a”.</li>
            <li>Period finding tab: look at the four equal peaks. Press Measure once a few times and read the convergents.</li>
            <li>Switch to N = 21. The peaks no longer sit on whole numbers, so they spread. Compare the measured y values.</li>
            <li>Which a works? tab: count the failures for N = 77, then click any a to inspect it.</li>
            <li>Toy RSA tab: choose primes, encrypt a message, and decrypt it as an attacker who has factored N.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It computes the exact output distribution of the quantum period-finding step, with an ideal noiseless machine.</li>
            <li>It does not build the modular-exponentiation circuit gate by gate. That circuit is much larger than any browser simulator handles.</li>
            <li>The post-processing is the standard one: continued fractions, then testing d, 2d, up to 8d.</li>
            <li>It does not simulate noise or error correction.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-2">Computed by the same code as the lab.</p>
        <div className="grid lg:grid-cols-2 gap-6"><PowersTable /><Bases15Table /></div>
        <SuccessTable />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/shors-algorithm-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/learn/shors-algorithm" className="text-quantum hover:underline">Lesson: Shor’s algorithm</Link></li>
          <li><Link href="/algorithms/shors-algorithm" className="text-quantum hover:underline">Algorithm page: Shor’s algorithm</Link></li>
          <li><Link href="/algorithms/quantum-fourier-transform" className="text-quantum hover:underline">Quantum Fourier transform</Link></li>
          <li><Link href="/calculators/rsa-break-resource-estimator" className="text-quantum hover:underline">RSA break resource estimator</Link></li>
          <li><Link href="/calculators/mosca-migration-risk-calculator" className="text-quantum hover:underline">Migration risk calculator</Link></li>
          <li><Link href="/research/shor-prime-factorization-1997" className="text-quantum hover:underline">Research: Shor 1997</Link></li>
          <li><Link href="/people/peter-shor" className="text-quantum hover:underline">Peter Shor</Link></li>
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover’s Algorithm Lab</Link></li>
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
