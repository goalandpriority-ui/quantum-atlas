import Link from "next/link";
import WalkLab from "@/components/WalkLab";
import { CoinTable, FirstStepsTable, SpreadTable, TailTable, CycleTable, CtqwTable } from "@/components/WalkTables";
import { guides, references, WALK_REVIEWED } from "@/lib/content/walkGuides";
import { lineWalk, cycleWalk, classicalCycle, ctqwCycle, ctrwCycle, displacementVariance } from "@/lib/quantum/walk";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Walk Lab: Hadamard walk, cycles and continuous-time walks | QuantumAtlas",
  description:
    "Run an exact quantum walk on a line and a ring, compare it with a classical random walk, and see why it spreads in proportion to the number of steps. Four tabs, reference tables and 8 in-depth guides.",
  alternates: { canonical: "/quantum-walk-lab" },
};

const faq = [
  { q: "What is a quantum walk?", a: "The quantum version of a random walk. A walker carries a quantum coin, a coin operation and a shift move amplitude to the left and right, and amplitudes that reach the same site add before the chance is read off. The paths interfere." },
  { q: "How is it different from a random walk?", a: "A classical walk spreads like the square root of the number of steps. A Hadamard quantum walk spreads in proportion to the number of steps, with a standard deviation of about 0.54 times the step count and a flat distribution with sharp edges instead of a bell curve." },
  { q: "Is a quantum walk random?", a: "The evolution is exact and deterministic. Randomness comes only from the final measurement of the position." },
  { q: "Why is the quantum walk lopsided with some starts?", a: "The Hadamard matrix is not symmetric between left and right. Starting the coin in |L⟩ or |R⟩ tilts the distribution. The balanced start (|L⟩ + i|R⟩)/√2 gives a symmetric result." },
  { q: "Does a quantum walk settle down on a ring?", a: "No. A unitary evolution on a finite ring keeps oscillating, so the distribution at a given step never converges. The distribution averaged over time gets close to uniform on an odd ring." },
  { q: "What is a continuous-time quantum walk?", a: "A walk with no coin, driven by a Hamiltonian built from the graph, such as its adjacency matrix. On a line the variance grows like 2t² for the quantum walk and 2t for the classical one." },
  { q: "What are quantum walks used for?", a: "Searching graphs, an exponential oracle speedup on glued trees, element distinctness and, in the continuous-time form, universal quantum computation. The line-spreading picture is an illustration, not an algorithm." },
  { q: "Is the simulation exact?", a: "Yes. The lab tracks every amplitude with no approximation, up to 150 steps on a line and 31 sites on a ring. Totals stay at 1." },
  { q: "Can I run a quantum walk on a quantum computer?", a: "Yes in principle, using a position register, a coin qubit and increment circuits. Only small walks have been shown in experiments. The guide on code gives a NumPy reference to check against." },
  { q: "Where is the connection to Grover’s algorithm?", a: "Walk-based search on suitable graphs reaches the same square-root speed as Grover’s algorithm, and on the complete graph the two coincide." },
];

export default function Page() {
  const l3 = lineWalk(3, "hadamard", "left");
  const g = (x: number) => l3.prob[l3.xs.indexOf(x)];
  const l100 = lineWalk(100, "hadamard", "symmetric");
  const l100L = lineWalk(100, "hadamard", "left");
  const q11 = cycleWalk(11, 200, "hadamard", "symmetric");
  const c11 = classicalCycle(11, 200);
  const cv = displacementVariance(ctqwCycle(512, 10));
  const exercises = [
    { q: "Hadamard walk from |L⟩. What is the chance at site −1 after 3 steps?", a: `${(g(-1) * 100).toFixed(1)} percent. A classical walk would give 37.5 percent. The chance at +1 is only ${(g(1) * 100).toFixed(1)} percent.` },
    { q: "Why are steps 1 and 2 identical to a classical walk?", a: "Each site is reached by only one route, so no two amplitudes can add or cancel." },
    { q: "Hadamard walk, balanced start, 100 steps. How wide is it compared with a classical walk?", a: `Standard deviation ${l100.sigma.toFixed(1)} against 10.0 classically, a ratio of ${(l100.sigma / 10).toFixed(1)}.` },
    { q: "Same walk, but starting from |L⟩. Where is the average position?", a: `About ${l100L.mean.toFixed(1)}. Starting from |R⟩ gives the mirror image, +${(-l100L.mean).toFixed(1)}.` },
    { q: "On an 11-site ring after 200 steps, which walk is closer to uniform?", a: `The classical one: distance ${c11.tv.toFixed(4)} against ${q11.tv.toFixed(4)} for the quantum walk. The quantum walk does not settle, though its time average does get close.` },
    { q: "Continuous-time walk at t = 10 on a large ring. What are the two variances?", a: `Quantum ${cv.variance.toFixed(0)} (2t² = 200), classical ${displacementVariance(ctrwCycle(512, 10)).variance.toFixed(0)} (2t = 20).` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Quantum Walk Lab",
        url: `${SITE_URL}/quantum-walk-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Walk Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Walk Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Flip a quantum coin, take a step, and watch interference reshape the walk. Compare the Hadamard walk with a classical random walk, see why it spreads in proportion to the number of steps, find out why it never settles on a ring, and run a continuous-time walk with no coin at all. Every amplitude is tracked exactly in your browser.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {WALK_REVIEWED}. New to this? Open the Quantum against classical tab and slide the steps from 5 to 150.</p>

      <WalkLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Walk on a line: set the steps to 3 and the start to |L⟩. The chance at −1 is 62.5 percent, not the classical 37.5.</li>
            <li>Switch to the balanced start and raise the steps to 100. The distribution is symmetric, flat in the middle and sharp at the edges.</li>
            <li>Change the coin to Identity, then Swap, then the 30-degree rotation, and see how the coin controls the spread.</li>
            <li>Quantum against classical tab: slide the steps and watch the ratio of the two spreads grow.</li>
            <li>Walk on a cycle: use 11 sites. The classical bars flatten and the quantum bars keep changing.</li>
            <li>Continuous-time walk: raise t and compare the two variances with 2t² and 2t.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It simulates the full quantum state with perfect gates. There is no noise, and noise would push the walk back toward the classical one.</li>
            <li>It shows walks on a line and a ring. The algorithms that use quantum walks run on more complex graphs, which the lab does not simulate.</li>
            <li>The plotted distribution is the distribution of final position measurements, not the path of a single walker.</li>
            <li>The classical comparison is an exact fair-coin walk, with no approximation.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab.</p>
        <div className="space-y-6">
          <CoinTable />
          <FirstStepsTable />
          <SpreadTable />
          <TailTable />
          <CycleTable />
          <CtqwTable />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/quantum-walk-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/algorithms/quantum-walk-search" className="text-quantum hover:underline">Algorithm page: Quantum walk search</Link></li>
          <li><Link href="/algorithms/quantum-walk-graph-isomorphism" className="text-quantum hover:underline">Algorithm page: Quantum walk and graph isomorphism</Link></li>
          <li><Link href="/learn/quantum-walks-explained" className="text-quantum hover:underline">Lesson: Quantum walks explained</Link></li>
          <li><Link href="/dictionary/quantum-walk" className="text-quantum hover:underline">Dictionary: quantum walk</Link></li>
          <li><Link href="/algorithms/grovers-algorithm" className="text-quantum hover:underline">Algorithm page: Grover’s algorithm</Link></li>
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover’s Algorithm Builder</Link></li>
          <li><Link href="/learn/interference-visual" className="text-quantum hover:underline">Lesson: Interference, visually</Link></li>
          <li><Link href="/oracle-algorithms-lab" className="text-quantum hover:underline">Oracle Algorithms Lab</Link></li>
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
