import Link from "next/link";
import OracleLab from "@/components/OracleLab";
import { DJTable, BVTable, SimonTable, ScalingTable, FooledTable } from "@/components/OracleTables";
import { guides, references, ORACLE_REVIEWED } from "@/lib/content/oracleGuides";
import { buildFunction, djRun, bvRun, simonRun, classicalFooled, expectedSimonSamples, bits } from "@/lib/quantum/oracle";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Oracle Algorithms Lab: Deutsch–Jozsa, Bernstein–Vazirani and Simon | QuantumAtlas",
  description:
    "Step through Deutsch–Jozsa, Bernstein–Vazirani and Simon’s algorithm with an exact simulator. Build your own hidden function, watch phase kickback, compare classical and quantum query counts. With 8 in-depth guides.",
  alternates: { canonical: "/oracle-algorithms-lab" },
};

const faq = [
  { q: "What is an oracle in quantum computing?", a: "A black-box function you can call but not read. Algorithms are compared by how many calls they need. The three problems in this lab, Deutsch–Jozsa, Bernstein–Vazirani and Simon, are the classic oracle problems." },
  { q: "What does the Deutsch–Jozsa algorithm decide?", a: "Whether a function on n bits is constant or balanced, given a promise that it is one or the other. One quantum query decides it. A classical algorithm needs 2^(n−1) + 1 queries to be certain." },
  { q: "Is Deutsch–Jozsa really exponentially faster?", a: "Only against a classical algorithm that must be certain. A randomised classical algorithm that accepts a tiny error chance needs just a few queries, as the lab’s classical slider shows. The gap is real but not practical." },
  { q: "What is phase kickback?", a: "With the answer qubit in the minus state, the oracle leaves it unchanged and flips the sign of every input where f is 1. The result is a sign pattern on the inputs that a Hadamard layer can read." },
  { q: "What does Bernstein–Vazirani find?", a: "A hidden n-bit string s, from a function f(x) = s·x ⊕ b. One quantum query returns s with certainty. A classical algorithm needs about n queries." },
  { q: "Why does the offset b not matter to the quantum circuit?", a: "It only multiplies the whole state by −1, a global phase that no measurement can detect." },
  { q: "What is Simon’s algorithm for?", a: "Finding a hidden period s of a two-to-one function with f(x) = f(x ⊕ s). Each run gives a random string orthogonal to s. About n runs and a small linear solve recover s. Classically it needs about 2^(n/2) queries." },
  { q: "Why did Simon’s algorithm matter?", a: "It gave an exponential gap against randomised classical algorithms, and its period-finding idea led to Shor’s algorithm." },
  { q: "Is the simulation exact?", a: "Yes. The lab simulates the full state vector, up to 7 qubits for Deutsch–Jozsa, 9 for Bernstein–Vazirani and 10 for Simon, with no approximation. The random samples use a seeded generator, so they repeat." },
  { q: "Where can I build these circuits myself?", a: "In the Circuit Builder, which has Deutsch–Jozsa and Bernstein–Vazirani examples, or in code using the Qiskit lesson." },
];

export default function Page() {
  const ex2 = bvRun(6, 0b101101, 1);
  const ex3 = simonRun(3, 0b110, 2);
  const exercises = [
    { q: "For three input bits and f = the parity of all bits, what is the chance of reading 000?", a: `0%. The function is balanced, so the amplitude of 000 is the average of equal numbers of +1 and −1 signs. The simulator gives ${(djRun(3, buildFunction(3, "parity")).pZero * 100).toFixed(1)}%.` },
    { q: "A balanced function on 4 bits is queried at 3 distinct random inputs. How often do all three answers agree?", a: `${(classicalFooled(4, 3) * 100).toFixed(1)}% of the time. After 9 queries the chance is 0, because only 8 inputs can share a value.` },
    { q: "Bernstein–Vazirani with s = 101101 and offset b = 1. What does one query return?", a: `${bits(ex2.probs.indexOf(Math.max(...ex2.probs)), 6)} with probability ${(Math.max(...ex2.probs) * 100).toFixed(0)}%. The offset only changes a global phase.` },
    { q: "Simon with n = 3 and s = 110. Which readings y can appear?", a: `Those with y·s = 0 mod 2: ${ex3.support.map((y) => bits(y, 3)).join(", ")}. Each has probability ${(100 / ex3.support.length).toFixed(0)}%.` },
    { q: "In Deutsch–Jozsa, how large is the chance of 0000 for a 4-bit function with exactly 4 ones among 16 inputs?", a: `((12 − 4)/16)² = 25%. The function is neither constant nor balanced, so the promise is broken. The simulator gives ${(djRun(4, buildFunction(4, "custom", { custom: Array.from({ length: 16 }, (_, i) => (i < 4 ? 1 : 0)) })).pZero * 100).toFixed(1)}%.` },
    { q: "About how many runs does Simon’s algorithm need on average for n = 8?", a: `About ${expectedSimonSamples(8).toFixed(2)}, to collect 7 independent equations. This page’s own arithmetic from the spanning-time sum.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Oracle Algorithms Lab",
        url: `${SITE_URL}/oracle-algorithms-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Oracle Algorithms Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Oracle Algorithms Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Hide a function inside a black box, then find out its secret with one quantum query. Step through Deutsch–Jozsa, read a hidden string with Bernstein–Vazirani, and recover a hidden period with Simon’s algorithm by collecting measurements and solving a few equations. Build your own function, break the promise, and compare against the classical count. Everything runs in your browser.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {ORACLE_REVIEWED}. New to this? Start on the Deutsch–Jozsa tab, pick Constant 0, then press Next five times.</p>

      <OracleLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Deutsch–Jozsa tab: choose Constant 0 and press Next to the last step. The chance of 00…0 is 100 percent.</li>
            <li>Change the function to Balanced: parity. The chance of 00…0 drops to exactly 0. Same circuit, opposite verdict.</li>
            <li>Click a few cells in the truth table to break the promise. The chance lands between 0 and 100, and the verdict says so.</li>
            <li>Move the classical slider. See how few random queries are enough to be almost sure, and how many a guarantee needs.</li>
            <li>Bernstein–Vazirani tab: set a secret and read it back with one query. Flip the offset and see no change.</li>
            <li>Simon tab: press Run once until only one candidate remains. Then press New hidden function.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It simulates the full quantum state with perfect gates and an ideal oracle. There is no noise.</li>
            <li>It counts oracle calls, not running time. Building a real oracle costs gates, and that cost is not counted.</li>
            <li>For Simon, the lab ignores the second register at measurement. Measuring it first gives the same distribution for the input register.</li>
            <li>It does not show hardware results. See the Noise Lab for how errors would change the picture.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab.</p>
        <div className="space-y-6">
          <DJTable />
          <FooledTable />
          <BVTable />
          <SimonTable />
          <ScalingTable />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/oracle-algorithms-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/algorithms/deutsch-jozsa" className="text-quantum hover:underline">Algorithm page: Deutsch–Jozsa</Link></li>
          <li><Link href="/algorithms/bernstein-vazirani" className="text-quantum hover:underline">Algorithm page: Bernstein–Vazirani</Link></li>
          <li><Link href="/algorithms/simons-algorithm" className="text-quantum hover:underline">Algorithm page: Simon’s algorithm</Link></li>
          <li><Link href="/learn/simons-algorithm-explained" className="text-quantum hover:underline">Lesson: Simon’s algorithm explained</Link></li>
          <li><Link href="/learn/qiskit-deutsch-jozsa-bernstein-vazirani" className="text-quantum hover:underline">Lesson: Qiskit Deutsch–Jozsa and Bernstein–Vazirani</Link></li>
          <li><Link href="/dictionary/phase-kickback" className="text-quantum hover:underline">Dictionary: phase kickback</Link></li>
          <li><Link href="/circuit-builder/examples/deutsch-jozsa" className="text-quantum hover:underline">Circuit Builder: Deutsch–Jozsa</Link></li>
          <li><Link href="/people/david-deutsch" className="text-quantum hover:underline">People: David Deutsch</Link></li>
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
