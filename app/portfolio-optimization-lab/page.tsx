import Link from "next/link";
import PortfolioLab from "@/components/PortfolioLab";
import { AssetTable, SubsetTable, GridTable, SizeTable, EncodedTable, FrontierTable } from "@/components/PortfolioTables";
import { guides, references, PORTFOLIO_REVIEWED } from "@/lib/content/portfolioGuides";
import { bestSubset, minPenaltySubset, gridBest, continuousBest, encodedMinPenalty, equalWeights, variance, expReturn, paretoSubsets, qubitCount, pairTerms } from "@/lib/quantum/portfolio";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Portfolio Optimization Lab: from mean-variance to a QUBO on qubits",
  description:
    "Follow a portfolio problem from the convex mean-variance form to a cost over bits: choose K assets with a penalty, spread whole units on a grid, count the qubits, and see where classical solvers already win. Six invented assets, every result checked against SciPy. Not financial advice. A ten-part guide on the page, checked against an independent NumPy and SciPy script, with nine opened sources.",
  alternates: { canonical: "/portfolio-optimization-lab" },
};

const faq = [
  { q: "What is mean-variance optimisation?", a: "Choosing portfolio weights to balance expected return against risk measured as variance. A parameter q sets how much risk is penalised." },
  { q: "Is the basic problem hard?", a: "No. With continuous long-only weights it is a quadratic program, one of the convex problems that classical solvers handle reliably and efficiently." },
  { q: "Where does a QUBO come in?", a: "When the problem has integer features such as hold exactly K assets or trade in whole units. Those make the allowed set scattered, so the problem is no longer convex and needs a search." },
  { q: "What is the penalty weight?", a: "A number that multiplies a term which is zero when a rule holds and positive when it does not. It must be large enough that breaking the rule never pays." },
  { q: "How many qubits does the lab's encoded problem use?", a: "Twelve: two bits for each of six assets. Larger portfolios need many more, as the size table shows." },
  { q: "Are the assets real?", a: "No. They are six invented assets with made-up returns, volatilities and a single common factor. Nothing in the lab is data or a forecast." },
  { q: "Is this financial advice?", a: "No. It is a teaching tool about the structure of an optimisation problem." },
  { q: "Does a quantum method beat classical solvers here?", a: "The lab does not show that. Every search is classical and exhaustive, and for the convex version a classical solver is the right baseline." },
  { q: "Why use a grid of units?", a: "Real holdings come in whole units, and bits can only represent whole numbers. The grid shows what that costs in accuracy." },
  { q: "Why does a finer grid not always help?", a: "Grids of different sizes are not nested. The best point on one grid may not exist on another." },
  { q: "How were the results checked?", a: "Against SciPy's SLSQP optimiser and independent brute-force searches in NumPy, with agreement to 3.5e-17 in costs and penalties. The check found one error, in the smallest penalty for the K-asset QUBO, which is now fixed." },
  { q: "What matters more than the last digits of the answer?", a: "Errors in the expected returns and covariances. A one-point error in one return can change the cost by more than the gap between the grid optimum and the true one." },
];

const terms: [string, string][] = [
  ["Expected return", "The weighted average of the assets' expected returns."],
  ["Volatility", "The square root of the variance of the portfolio's return. A measure of risk."],
  ["Covariance", "How two assets' returns move together. Built here from volatilities and correlations."],
  ["Risk aversion q", "The weight on variance in the cost. Larger q means a more cautious portfolio."],
  ["Long-only", "No negative weights. Selling an asset short is not allowed."],
  ["Convex problem", "A problem whose cost is bowl-shaped, so that any downhill search finds the global minimum."],
  ["Cardinality constraint", "A rule that fixes or limits the number of assets held."],
  ["Penalty", "An extra term that is zero for legal choices and positive for illegal ones."],
  ["Grid of units", "Weights restricted to whole multiples of 1/T."],
  ["Efficient portfolio", "One that no other portfolio beats on both return and risk."],
  ["Logical qubit", "A qubit in the model of the problem. A device may need several physical qubits for one."],
  ["Estimation error", "The difference between the inputs used and the true values, which an optimiser can amplify."],
];

const myths: [string, string][] = [
  ["Portfolio optimisation is a problem only quantum computers can handle.", "The basic version is convex and fast on classical machines. Integer versions are no longer convex, but strong classical solvers handle them."],
  ["The optimum is the best portfolio.", "It is the best for the model, the inputs and the value of q. Errors in the inputs can dominate."],
  ["More assets means much less risk.", "A common factor limits what mixing can remove. In the lab, six assets cut volatility from 17.7 to 12.0 percent."],
  ["A bigger penalty is safer.", "It guarantees legality, but it widens the range of coefficients and can swamp the objective."],
  ["A finer grid always gives a better portfolio.", "Only nested grids do. Eighths beat twelfths in the lab at q = 3."],
  ["Qubit counts are small for portfolios.", "Two bits per asset for six assets is twelve qubits. A hundred assets with four bits is 400."],
  ["The lab's numbers describe markets.", "They are invented. The lab says nothing about any real asset."],
];

const checks = [
  "Which version of the problem was solved: continuous weights, a cardinality limit, whole units, or something else?",
  "How many assets, how many bits per asset, and how many logical and physical qubits?",
  "How was the penalty weight chosen, and was the result checked against every rule?",
  "What was the classical baseline, and was it a convex or mixed-integer solver run for equal time?",
  "How far was the answer from the best known portfolio, in cost and in weights?",
  "Where did the expected returns and covariances come from, and how sensitive is the answer to them?",
];

const pc = (x: number, d = 1) => (100 * x).toFixed(d);

export default function Page() {
  const q = 3, c3 = continuousBest(q), e6 = equalWeights(63);
  const k3 = bestSubset(3, q), mp3 = minPenaltySubset(3, q), g8 = gridBest(8, q), g4 = gridBest(4, q);
  const enc = encodedMinPenalty(6, q, 2), fr = paretoSubsets();
  const ex = [
    { q: "How volatile is the equal-weight mix of all six assets, and what is the average of their separate volatilities?", a: `${pc(Math.sqrt(variance(e6)), 2)} percent against ${pc(0.1767, 2)} percent.` },
    { q: "At q = 3, what is the best possible long-only cost, and what is the cost of equal weights?", a: `${c3.cost.toFixed(5)} and ${(q * variance(e6) - expReturn(e6)).toFixed(5)}.` },
    { q: "What are the volatility and return of the best three-asset equal-weight portfolio at q = 3?", a: `${pc(k3.vol, 2)} percent and ${pc(k3.ret, 2)} percent.` },
    { q: "What is the smallest penalty for holding exactly three assets?", a: `${mp3.toFixed(5)}, found by checking every bit string.` },
    { q: "How many allocations does the lab try for 8 units among six assets?", a: `${g8.count.toLocaleString("en-US")}.` },
    { q: "What is the gap between the best 8-unit grid cost and the best possible cost?", a: `${(g8.cost - c3.cost).toFixed(5)}, against ${(g4.cost - c3.cost).toFixed(5)} for 4 units.` },
    { q: "How many qubits and pair terms does the twelve-qubit encoding have, and what is the smallest budget penalty at q = 3?", a: `${qubitCount(6, 2)} qubits, ${pairTerms(6, 2)} pair terms, and a penalty of ${enc.toFixed(5)}.` },
    { q: "How many of the 63 equal-weight subsets are efficient?", a: `${fr.length}.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Portfolio Optimization Lab", url: `${SITE_URL}/portfolio-optimization-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Portfolio Optimization Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Portfolio Optimization Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Finance is one of the applications most often named for quantum optimisation, and portfolio selection is the usual example: choose how to split money across assets to balance expected return against risk. The classical form of the problem, from Harry Markowitz's paper of 1952, is a smooth convex one that ordinary software solves in moments. The quantum interest begins only when the problem is changed into a discrete one, with rules such as hold exactly K assets or trade in whole units, and written as a cost over bits.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The lab follows that change step by step on six invented assets. The first tab sets out the assets and shows how much risk mixing removes. The second chooses K assets and turns the rule into a penalty, finding the smallest weight that works. The third lets weights take whole units on a grid and compares the best grid answer with the best possible one. The fourth puts the grid problem on twelve qubits and shows what happens when the budget penalty is too small. Every search is exhaustive and classical, and every number is checked against an independent implementation.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it does not do is show an advantage, and it is not financial advice. The assets and their numbers are made up, nothing is run on a quantum computer, and for the convex version a classical solver is the right baseline. What the lab gives is the translation, which is the part a reader needs in order to judge a claim: how a question about money becomes a cost over bits, how large it gets, and how fragile the answer is to the inputs. The Ising and QUBO Lab covers the encoding in general, and the Max-Cut Lab does the same for a graph problem. Statements about the literature come from the nine sources listed at the foot of the page, each opened and checked.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {PORTFOLIO_REVIEWED}. Invented data, not a forecast and not advice. New to this? Tick assets A and B on the first tab, then open the second tab, set K to 3 and move the penalty across 0.007.</p>

      <PortfolioLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Assets and risk tab: tick all six and compare the volatility of the mix, 12.0 percent, with the average of the parts, 17.7 percent.</li>
            <li>Untick all but A, B and E. The mix is less volatile than any single asset.</li>
            <li>Choose K assets tab: set K to 3 and q to 3. Read the best subset and the smallest penalty.</li>
            <li>Move the penalty below that value and see the answer hold four assets.</li>
            <li>Weights on a grid tab: step T from 4 to 12 and watch the gap to the best possible cost. It does not fall at every step.</li>
            <li>Encoded on qubits tab: find the penalty at which the six units are exactly spent.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The convex optimum agrees with SciPy's SLSQP routine to better than 1e-16 in cost at three risk levels.</li>
            <li>Best subsets, smallest penalties and best grid costs agree with independent brute-force searches, and each smallest penalty is tested at 99 and 101 percent of its value.</li>
            <li>The twelve-qubit encoding agrees with a brute-force check of all 4,096 strings, to the precision of the bisection that finds the penalty.</li>
            <li>All assets, returns, volatilities and correlations are invented for teaching.</li>
            <li>Statements about the literature and about solvers come from nine opened sources, listed below.</li>
            <li>No quantum hardware or simulation of one, no trading costs, no shorting, no estimation of inputs, no advice and no claim of advantage.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any quantum finance claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((c) => <li key={c}>{c}</li>)}</ol>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: from mean-variance to qubits</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first six follow the problem from mean and variance to a QUBO on twelve qubits, each with a table computed by the same code as the lab. The seventh asks what a fair quantum claim must show, the eighth reproduces the lab in Python, the ninth checks every table against an independent script, and the tenth says what the papers in the sources report. Costs are at q = 3 unless stated.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/portfolio-optimization-lab" tables={{ assets: <AssetTable />, subsets: <SubsetTable />, grid: <GridTable />, size: <SizeTable />, encoded: <EncodedTable />, frontier: <FrontierTable /> }} />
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
          <li><Link href="/max-cut-lab" className="text-quantum hover:underline">Max-Cut Lab</Link></li>
          <li><Link href="/quantum-annealing-lab" className="text-quantum hover:underline">Quantum Annealing Lab</Link></li>
          <li><Link href="/amplitude-estimation-lab" className="text-quantum hover:underline">Amplitude Estimation Lab</Link></li>
          <li><Link href="/hhl-linear-systems-lab" className="text-quantum hover:underline">HHL Linear Systems Lab</Link></li>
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
        <ReferenceList refs={references} />
      </section>
    </div>
  );
}
