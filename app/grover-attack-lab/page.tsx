import Link from "next/link";
import GroverAttackLab from "@/components/GroverAttackLab";
import { SearchTable, CipherTable, ParallelTable, KeysTable } from "@/components/GroverAttackTables";
import { guides, references, GROVER_REVIEWED } from "@/lib/content/groverAttackGuides";
import { groverBestK, groverProb, serialIterations, parallelGrover, machinesForDepth, expectedSurvivors, log2 } from "@/lib/quantum/groverattack";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Grover Attack Lab: quantum key search, toy ciphers and the real cost of the square root | QuantumAtlas",
  description:
    "Simulate Grover search and watch the success probability rise and fall, run it against a small cipher with known plaintext pairs, split the search across parallel machines, and compare AES key sizes. Honest about what an iteration costs and what a toy cannot show. 8 in-depth guides.",
  alternates: { canonical: "/grover-attack-lab" },
};

const faq = [
  { q: "What does Grover's algorithm do?", a: "It finds one marked item among N in about the square root of N steps, where a classical search needs about N. Each step asks the oracle one question about all items at once." },
  { q: "Does Grover break AES?", a: "No. It halves the number of key bits of search work, so AES-128 has about 64 bits of Grover iterations and AES-256 about 128. That is a quadratic speedup, not an exponential one." },
  { q: "Why does running more iterations make it worse?", a: "Each iteration rotates the state by a fixed angle. Past the best count the state rotates beyond the marked direction, and the success probability falls. In the lab, twice the best count gives under 1 percent for one marked item." },
  { q: "What if I do not know how many keys fit?", a: "Then the best iteration count is unknown. There are methods that try several counts, which I cite from memory, and the lab shows how a wrong guess of M changes the result." },
  { q: "How does a key search become a marked-item search?", a: "The oracle encrypts a known plaintext with each candidate key and marks the keys whose result equals the known ciphertext." },
  { q: "How many known pairs does an attacker need?", a: "About the key length divided by the block length, rounded up. With fewer, several wrong keys also fit, and the lab measures how many." },
  { q: "Does parallelism help Grover as much as classical search?", a: "No. Splitting among 2^s machines divides each machine's depth by 2^(s/2), not 2^s, and the total number of oracle calls rises by 2^(s/2)." },
  { q: "What is an oracle call?", a: "One run of the whole cipher in superposition, plus the comparison, plus the undoing of the work. It is far more expensive than one classical encryption." },
  { q: "Is 2^64 the cost of attacking AES-128?", a: "It is the number of Grover iterations. The cost in gates is that number times the size of the cipher circuit, and depends on error correction." },
  { q: "Should I use 256-bit keys?", a: "That is the usual conservative advice where long-term secrecy matters. It is a margin, not a statement that AES-128 is broken." },
  { q: "Does the lab simulate a real attack?", a: "No. It marks the right keys directly, uses a toy cipher with at most 14 key bits, and treats oracle depth as a slider." },
  { q: "What about hash functions?", a: "Preimage search gets the same square-root speedup. Collision search has a different cost, and I cite a quantum algorithm for it from memory." },
];

const terms: [string, string][] = [
  ["Oracle", "A subroutine that recognises the answer, here by flipping the sign of the marked keys."],
  ["Amplitude", "The number attached to each key in the quantum state. Its square is the probability of measuring that key."],
  ["Amplitude amplification", "Repeating the oracle and a reflection to rotate the state toward the marked keys."],
  ["Diffusion", "The reflection about the average amplitude."],
  ["Iteration count", "The number of rounds. It must be near the best value for the search to succeed."],
  ["Marked item", "A key that passes the test. The number of them is M."],
  ["Known plaintext", "A message and its ciphertext, made with the unknown key."],
  ["Fitting key", "A key that maps every known plaintext to its known ciphertext."],
  ["Serial depth", "The number of sequential steps on one machine."],
  ["Parallel Grover", "Splitting the key space among machines and running Grover on each slice."],
  ["Oracle depth", "How many sequential gate layers one oracle call needs. In the lab it is an assumption."],
  ["Depth limit", "A cap on how long one quantum computation may run, used to model practical limits."],
];

const myths: [string, string][] = [
  ["Quantum computers break all encryption.", "Grover gives only a square-root speedup against symmetric keys. The public-key schemes in danger are those broken by Shor's algorithm."],
  ["Grover halves the key length, so AES-128 is as weak as a 64-bit key.", "It halves the exponent of the iteration count. Each iteration is a full cipher circuit, and the parallel version raises the total cost."],
  ["More iterations always help.", "The probability is a sine squared. Past the best count it falls, and at twice the count it is near zero."],
  ["One known pair always identifies the key.", "Only if the block is as long as the key. The lab's 12-bit key and 8-bit block leave about 17 fitting keys."],
  ["A million machines make Grover a million times faster.", "They make each machine's depth about a thousand times smaller, and the total work larger."],
  ["The lab's counts say how long an AES attack takes.", "They say how the formulas behave. The cost of a real oracle is not modelled."],
  ["Doubling the key is always the right response.", "It is a safe margin against Grover. Other attacks and implementation faults matter more in practice."],
];

const checks = [
  "How many bits of key, and how many marked items does the search have?",
  "Is the figure a count of iterations, of oracle calls, or of gates?",
  "What oracle depth was assumed, and where does it come from?",
  "Is there a depth limit, and does it force a parallel search?",
  "How many machines are assumed, and is their total work counted?",
  "Does the claim use a published estimate or a formula only?",
];

export default function Page() {
  const k8 = groverBestK(256, 1), k12 = groverBestK(4096, 1), k12m16 = groverBestK(4096, 16);
  const pg = parallelGrover(128, 32);
  const ex = [
    { q: "How many Grover iterations are best for N = 256 with one marked item?", a: `${k8}, with success probability ${(groverProb(256, 1, k8) * 100).toFixed(2)} percent.` },
    { q: "What does the probability become at 24 iterations, twice the best?", a: `${(groverProb(256, 1, 24) * 100).toFixed(2)} percent.` },
    { q: "For N = 4,096 and one marked item, what is the best count, and for M = 16?", a: `${k12} and ${k12m16}, a ratio of 4, the square root of 16.` },
    { q: "If M is really 16 but you run the count for M = 1, what is the success probability?", a: `${(groverProb(4096, 16, k12) * 100).toFixed(2)} percent.` },
    { q: "How many keys on average fit one known pair for a 12-bit key and an 8-bit block?", a: `${expectedSurvivors(12, 1).toFixed(1)}, from 1 + 4,095 / 256.` },
    { q: "Serial Grover iterations for a 128-bit key, as a power of two?", a: `2^${log2(serialIterations(128)).toFixed(2)}.` },
    { q: "Per machine and total iterations for 2^32 machines on a 128-bit key?", a: `2^${log2(pg.perMachine).toFixed(1)} per machine and 2^${log2(pg.total).toFixed(1)} in total.` },
    { q: "With oracle depth 2^20 and a depth limit of 2^64, how many machines does a 128-bit key need?", a: `2^${machinesForDepth(128, 20, 64)}.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Grover Attack Lab", url: `${SITE_URL}/grover-attack-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Grover Attack Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Grover Attack Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        A secret key is a needle in a haystack of 2^k possible keys, and the only way to test a key is to try it. A classical attacker tries about half of them. Grover&apos;s algorithm lets a quantum computer find the needle in about the square root of the number of keys, so a 128-bit key costs about 2^64 steps and a 256-bit key about 2^128. That is the whole reason for the advice to double symmetric key lengths, and it is also the source of many loose claims about quantum computers and encryption.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you see the algorithm, not just the formula. Simulate the search and watch the success probability rise to near certainty and then fall again if you run too long. Attack a small cipher by marking the keys that reproduce known plaintext-ciphertext pairs, and count how many wrong keys fit. Split the search across many machines and see why it helps Grover far less than it helps brute force. Compare the key sizes of AES and a hash function, with an assumed cost for each oracle call.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is the cost of attacking a real cipher. The lab marks the right keys directly instead of building the circuit, its cipher has at most 14 key bits, and its oracle depth is a slider, not a measurement. The published resource estimates for AES are the place for real figures, and I do not quote them from memory.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {GROVER_REVIEWED}. New to this? Open the first tab, set 8 bits and one marked item, and drag the iteration count past 12 to watch the success probability fall. Then open the last tab and read the AES-128 line.</p>

      <GroverAttackLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Grover search tab: n = 8, one marked item. The best count is 12 and the probability about 99.99 percent.</li>
            <li>Set the count to 24. The probability falls under 1 percent. More is not better.</li>
            <li>Raise the marked items to 4 and see the best count fall to 6, the square root of the change.</li>
            <li>Toy key search tab: one known pair, a 12-bit key. Several keys fit, and the page counts them.</li>
            <li>Add a second pair and the count falls to about one.</li>
            <li>Parallel machines tab: move the machine slider and read the per-machine and total columns.</li>
            <li>Key sizes tab: read AES-128, AES-192 and AES-256, then add an oracle depth.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The state-vector simulation matches the sine-squared formula to 9e-14 and an independent NumPy run.</li>
            <li>The toy cipher was written again in Python, and four test vectors agree.</li>
            <li>The fitting-key formula 1 + (2^k − 1) / 256^m is my own derivation under a random-function assumption, tested by measurement.</li>
            <li>The parallel cost (pi/4) × 2^((k+s)/2) is my own arithmetic. Zalka&apos;s analysis is cited from memory.</li>
            <li>The NIST category figures and depth limits are cited from memory.</li>
            <li>No circuit for AES, no error correction, no hash collision algorithm, and no claim about any real attack time.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any Grover claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. The cipher table averages over a handful of secrets and carries sampling error.</p>
        <div className="space-y-6"><SearchTable /><CipherTable /><ParallelTable /><KeysTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/grover-attack-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover&apos;s Builder</Link></li>
          <li><Link href="/calculators/grover-search-calculator" className="text-quantum hover:underline">Calculator: Grover search</Link></li>
          <li><Link href="/dictionary/grovers-algorithm" className="text-quantum hover:underline">Dictionary: Grover&apos;s algorithm</Link></li>
          <li><Link href="/post-quantum-crypto-lab" className="text-quantum hover:underline">Post-Quantum Crypto Lab</Link></li>
          <li><Link href="/myths/bigger-rsa-keys-make-it-quantum-safe" className="text-quantum hover:underline">Myth: bigger RSA keys make it quantum-safe</Link></li>
          <li><Link href="/shors-algorithm-lab" className="text-quantum hover:underline">Shor&apos;s Algorithm Lab</Link></li>
          <li><Link href="/calculators/rsa-break-resource-estimator" className="text-quantum hover:underline">Calculator: RSA break resource estimator</Link></li>
          <li><Link href="/dictionary/post-quantum-cryptography" className="text-quantum hover:underline">Dictionary: post-quantum cryptography</Link></li>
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
