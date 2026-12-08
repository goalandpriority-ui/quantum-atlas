import Link from "next/link";
import MaxCutLab from "@/components/MaxCutLab";
import { GraphTable, ClassicalTable, QaoaTable, SamplesTable } from "@/components/MaxCutTables";
import { guides, references, MAXCUT_REVIEWED } from "@/lib/content/maxcutGuides";
import { PRESET_GRAPHS, summarize, expectedBestOfK } from "@/lib/quantum/maxcut";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Max-Cut Lab: best cuts, classical heuristics and one-layer QAOA on small graphs | QuantumAtlas",
  description:
    "Split the nodes of a graph to cut as many edges as possible. Find exact best cuts, measure the one-half random baseline, greedy and local search, and simulate one-layer QAOA exactly on seven small graphs, with closed-formula checks and an honest look at what the numbers do not show. 8 in-depth guides.",
  alternates: { canonical: "/max-cut-lab" },
};

const faq = [
  { q: "What is Max-Cut?", a: "A way of splitting the nodes of a graph into two groups so that as many edges as possible join nodes in different groups." },
  { q: "Why is it hard?", a: "In the worst case no method is known that finds the best cut in time growing only polynomially with the graph size, and none exists unless P equals NP. I cite this from memory." },
  { q: "What does a random split achieve?", a: "On average, exactly half of the edges. Every claim about a better method should be measured against that baseline." },
  { q: "How is Max-Cut written as an Ising model?", a: "Give each node a spin and a coupling of plus one to each edge. The energy is the number of edges minus twice the cut, so the lowest energy is a best cut." },
  { q: "What does the lab compute exactly?", a: "The best cut by trying all splits, the random baseline, greedy and local search averages, and the exact one-layer QAOA state on up to 10 qubits." },
  { q: "What is QAOA?", a: "A variational circuit that alternates a phase set by the cut value with a mixing rotation. Its angles are tuned by a classical search." },
  { q: "How well does one layer do?", a: "In the lab the expected cut is 69 to 98 percent of the best, depending on the graph. On the ring and the cube it matches a closed formula." },
  { q: "Does QAOA beat classical methods in the lab?", a: "No. On these graphs simple classical heuristics reach higher cuts per run than one-layer QAOA, and every method solves them exactly with enough samples." },
  { q: "Why are the graphs so small?", a: "The exact state of n qubits needs 2^n numbers and the exact best cut needs 2^n splits. At 10 nodes both take a fraction of a second." },
  { q: "What do more layers do?", a: "They raise the ratio. Two runs I did outside the lab gave 0.833 on the ring of six and 0.808 on the cube with two layers." },
  { q: "Does the lab model hardware noise?", a: "No. Everything is exact and noiseless." },
  { q: "How were the results checked?", a: "Against an independent NumPy implementation of the exact best cut, the QAOA state and the best-of-k formula, with agreement to 1.6e-13, and against a closed formula on two graphs." },
];

const terms: [string, string][] = [
  ["Graph", "A set of nodes joined by edges."],
  ["Cut", "A split of the nodes into two sides. An edge is cut when its ends lie on different sides."],
  ["Max-Cut", "Finding the split that cuts the most edges."],
  ["Bipartite", "A graph that can be split so that every edge is cut. Equivalent to having no odd cycle."],
  ["Approximation ratio", "The cut found divided by the best cut."],
  ["Random baseline", "Half of the edges, the average cut of a random split."],
  ["Greedy", "Place nodes one at a time on the side that cuts more edges to nodes already placed."],
  ["Local search", "Move any single node that cuts more edges, until none does."],
  ["Local optimum", "A split that no single move improves. It may be well below the best."],
  ["QAOA layer", "A phase set by the cut value, then a rotation of every qubit. The angles are tuned by a classical search."],
  ["Expected cut", "The average cut over many measurements of the circuit's state."],
  ["Best of k", "The largest cut among k independent samples."],
];

const myths: [string, string][] = [
  ["Max-Cut is a problem only quantum computers can attack.", "Classical methods with proven guarantees exist, and they solve the lab's graphs in a blink."],
  ["QAOA finds the best cut.", "One layer returns a distribution. The expected cut is 69 to 98 percent of the best on the lab's graphs, and a single measurement can be better or worse."],
  ["A high chance of the best cut proves an advantage.", "The lab compares with uniform guessing, which is a weak baseline. Local search with restarts is the relevant one."],
  ["Hard in the worst case means hard on every graph.", "Rings, bipartite graphs and every graph the lab uses are easy. Hardness is a statement about families."],
  ["More layers always help on a device.", "In the noiseless model they cannot hurt. On hardware, more gates add errors."],
  ["The ratio from a small graph carries over to large ones.", "Ten nodes cannot show scaling. The cube's 0.69 is the limit for one layer on three-regular graphs only as I recall the theory."],
  ["Local search finds the best cut on bipartite graphs.", "On the cube it can stop at 8 of 12 edges."],
];

const checks = [
  "What is the ratio to the best known cut, and what was a random split on the same graph?",
  "Which graph family and size, and could a classical method solve it exactly?",
  "How many QAOA layers, and how were the angles found?",
  "What classical baseline was used, with how many restarts, and for how long?",
  "Was cost counted per sample or in total, including preparation and angle search?",
  "Was noise included, and how many qubits and gates were used?",
];

const f1 = (x: number) => x.toFixed(1), f3 = (x: number) => x.toFixed(3);

export default function Page() {
  const gs = PRESET_GRAPHS(), S = gs.map((g) => summarize(g));
  const ring5 = S[0], ring6 = S[1], k5 = S[3], cube = S[4], pet = S[5];
  const ex = [
    { q: "What is the best cut of the ring of five, and how many splits reach it?", a: `${ring5.best} of ${ring5.m} edges, reached by ${ring5.count} splits.` },
    { q: "What is the best cut of the ring of six, and why can every edge be cut?", a: `${ring6.best} of ${ring6.m}. The ring has even length, so it has no odd cycle and the sides can alternate.` },
    { q: "How many edges does a random split of the cube cut on average?", a: `${f1(cube.m / 2)} of ${cube.m}, half of them.` },
    { q: "What is the best cut of the complete graph on five nodes?", a: `${k5.best} of ${k5.m} edges, from a split into two and three nodes.` },
    { q: "What is the worst cut local search reached on the cube in 400 runs?", a: `${cube.heur.localMin} of ${cube.m} edges, two thirds of the best.` },
    { q: "What ratio does one-layer QAOA reach on the ring of six and on the cube?", a: `${f3(ring6.q.ratio)} and ${f3(cube.q.ratio)} on the lab's grid. The exact optima are 0.750 and 0.692.` },
    { q: "On the cube, how likely is one QAOA measurement to give a best cut, against a uniformly random split?", a: `${f1(100 * cube.q.probOpt)} percent against ${f1(100 * cube.count / 256)} percent.` },
    { q: "On the Petersen graph, what is the expected best of 10 samples from QAOA and from random splits?", a: `${expectedBestOfK(pet.q.dq, 10).toFixed(2)} and ${expectedBestOfK(pet.q.du, 10).toFixed(2)} out of ${pet.best}.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Max-Cut Lab", url: `${SITE_URL}/max-cut-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Max-Cut Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Max-Cut Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Max-Cut asks for a way to split the nodes of a graph into two groups so that as many edges as possible join nodes in different groups. It is the most common test problem for quantum optimisation, for good reasons: it is easy to state, easy to check, hard in the worst case, and it maps straight onto the Ising energy that annealers and the variational algorithm QAOA are built to minimise. Almost every paper on quantum optimisation reports a Max-Cut result somewhere, which makes it important to know what such a result does and does not mean.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The lab starts with seven small graphs and finds the exact best cut of each by trying every split. It then sets a baseline, since a random split cuts half the edges, and measures two classical heuristics, greedy and local search, including their worst runs. The third tab simulates one layer of QAOA exactly on up to ten qubits and reports the expected cut and the chance of a best cut as you move the two angles. The fourth compares the best of k samples from QAOA with the best of k random splits, using an exact formula instead of simulated draws.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        It does not show an advantage, and says so. On these graphs a simple classical method reaches higher cuts per run than one-layer QAOA, and every method finds the best cut with enough samples. The value is in the checks: the one-layer results on the ring and the cube agree with a closed formula, the Ising identity holds on every split, and the exact numbers agree with an independent implementation. The Ising and QUBO Lab covers the encoding in more depth, and the Quantum Annealing Lab runs the same kind of problem through a simulated anneal. Where I cite the literature I do so from memory and say so.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {MAXCUT_REVIEWED}. New to this? Pick the ring of five on the first tab and find the one uncut edge, then switch to the third tab and move gamma and beta until the expected cut passes 3.7.</p>

      <MaxCutLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Graph and best cut tab: compare the ring of five with the ring of six. Why does only one of them cut every edge?</li>
            <li>Select the cube and note that a random split cuts 6 of 12 edges on average.</li>
            <li>Classical heuristics tab, still on the cube: the average is about 11.1 but the worst run is 8.</li>
            <li>QAOA tab on the cube: find angles that give an expected cut near 8.3. The best chance of a best cut is about 18 percent.</li>
            <li>Switch to the ring of six and find an expected cut near 4.5, three quarters of the edges.</li>
            <li>Best of many samples tab: slide k from 1 to 10 and see the gap between QAOA and random samples shrink.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Best cuts and counts come from trying every split, and match an independent NumPy enumeration.</li>
            <li>The QAOA state is simulated exactly and agrees with an independent simulation to 1.6e-13.</li>
            <li>The one-layer optimum on the ring and the cube matches a closed formula that I recall from the literature, with the formula cited from memory.</li>
            <li>The best-of-k values are exact, from the distributions, not simulated.</li>
            <li>Two-layer figures in the guides come from a separate Python script, not from the lab.</li>
            <li>No noise, no hardware, no weights, no graphs above 10 nodes and no claim of advantage.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any Max-Cut claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. The QAOA angles are the best pair on a 24 by 24 grid, slightly short of the exact optimum.</p>
        <div className="space-y-6"><GraphTable /><ClassicalTable /><QaoaTable /><SamplesTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/max-cut-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/ising-qubo-lab" className="text-quantum hover:underline">Ising and QUBO Lab</Link></li>
          <li><Link href="/quantum-annealing-lab" className="text-quantum hover:underline">Quantum Annealing Lab</Link></li>
          <li><Link href="/quantum-walk-lab" className="text-quantum hover:underline">Quantum Walk Lab</Link></li>
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover search builder</Link></li>
          <li><Link href="/hamiltonian-simulation-lab" className="text-quantum hover:underline">Hamiltonian Simulation Lab</Link></li>
          <li><Link href="/dictionary/nisq" className="text-quantum hover:underline">Dictionary: NISQ</Link></li>
          <li><Link href="/future/benchmarking-verification-future" className="text-quantum hover:underline">Future: benchmarking and verification</Link></li>
          <li><Link href="/quantum-noise-lab" className="text-quantum hover:underline">Quantum Noise Lab</Link></li>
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
