import Link from "next/link";
import IsingQuboLab from "@/components/IsingQuboLab";
import { ConvertTable, PartitionTable, PenaltyTable, HeuristicTable, trialRows } from "@/components/IsingQuboTables";
import { guides, references, ISING_REVIEWED } from "@/lib/content/isingGuides";
import { groundQubo, groundIsing, quboToIsing, partitionIsing, minDifference, minPenalty, selectGround } from "@/lib/quantum/ising";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Ising and QUBO Lab: encode problems as energies, penalties, partitioning and local minima | QuantumAtlas",
  description:
    "Write optimisation problems the way quantum annealers and QAOA expect them: convert between QUBO and Ising forms, partition numbers, turn rules into penalty weights, and measure how greedy descent and simulated annealing cope with local minima. Every result is checked by trying all assignments. 8 in-depth guides.",
  alternates: { canonical: "/ising-qubo-lab" },
};

const faq = [
  { q: "What is a QUBO?", a: "A quadratic unconstrained binary optimisation problem. It assigns a cost to every string of bits through a number for each bit and a number for each pair of bits, and asks for the string with the lowest total cost." },
  { q: "What is an Ising model?", a: "The same kind of problem written with spins that are minus one or plus one, with a field on each spin and a coupling between pairs. The name comes from a model of magnets." },
  { q: "Are the two forms really equivalent?", a: "Yes. The substitution x = (1 + s)/2 converts one into the other with a constant offset, and the lab checks that the energies agree on every assignment." },
  { q: "Why do quantum computers use these forms?", a: "Annealing hardware implements an Ising energy directly, and the variational algorithm QAOA builds its circuit from one. Writing a problem in this form is the first step for either." },
  { q: "How do I put a rule into a QUBO?", a: "Add a penalty that is zero when the rule holds and positive when it does not, multiplied by a weight. For choose exactly K items the penalty is the weight times the squared difference between the number chosen and K." },
  { q: "How large must the penalty weight be?", a: "Large enough that breaking the rule never pays. In the lab's example the smallest working weight is 5, found by hand and confirmed by trying all 64 assignments." },
  { q: "What goes wrong if the weight is too large?", a: "The rule holds, but the coefficients span a wide range. Heuristics and hardware then struggle to resolve the real objective." },
  { q: "What is a local minimum?", a: "An assignment from which no single flip lowers the energy. A downhill search stops there even when a lower energy exists elsewhere." },
  { q: "Does simulated annealing find the true minimum?", a: "On the lab's random problems of 6 to 16 spins it usually does with enough sweeps, and less often with few. It is a heuristic with no guarantee." },
  { q: "Does the lab show a quantum speed-up?", a: "No. It shows how problems are encoded and how classical heuristics behave on them. Any quantum claim needs a fair comparison on larger problems." },
  { q: "Why does number partitioning have couplings between all pairs?", a: "Because squaring the difference of the two sums produces a product for every pair of numbers. That density matters for hardware with limited connections." },
  { q: "How were the results checked?", a: "Ground energies and local-minimum counts were compared with an independent NumPy enumeration on 80 random instances with exact agreement, and heuristic success rates with an independent annealer within sampling scatter." },
];

const terms: [string, string][] = [
  ["QUBO", "A cost over bits with at most pair terms. Every string of bits is allowed, so rules must be built into the cost."],
  ["Ising model", "An energy over spins of plus or minus one, with fields on single spins and couplings on pairs."],
  ["Ground state", "An assignment with the lowest energy. There can be several, and without fields every one has a mirror image."],
  ["Field", "A term that favours one sign for a single spin."],
  ["Coupling", "A term between two spins. A positive one favours opposite signs and a negative one favours agreement in the lab's convention."],
  ["Offset", "A constant that shifts every energy equally. It does not change the best assignment but it changes the number you report."],
  ["Penalty", "A term added to the energy that is zero for legal assignments and positive for illegal ones."],
  ["Penalty weight", "The factor that sets how large the penalty is. It needs a smallest working value, and a larger value costs numerical range."],
  ["Local minimum", "An assignment with no better neighbour that differs in one spin."],
  ["Frustration", "A set of couplings that cannot all be satisfied at once, which creates many near-best arrangements."],
  ["Simulated annealing", "A search that accepts uphill flips with a probability that falls as a temperature is lowered."],
  ["Embedding", "Representing one logical spin by a chain of physical qubits so that a dense problem fits sparse hardware."],
];

const myths: [string, string][] = [
  ["Writing a problem as an Ising model makes it a quantum problem.", "The form is only a notation. A classical computer can search it, and in the lab simple classical heuristics do well."],
  ["QUBO and Ising are different problems.", "They are the same problem under a linear change of variables. The energies agree on every assignment."],
  ["A low energy means the answer is valid.", "Without a large enough penalty, the lowest energy can break the rule. Always check the constraints on the output."],
  ["A bigger penalty is always safer.", "It guarantees legality but widens the range of coefficients, which hurts both heuristics and hardware precision."],
  ["Number partitioning shows the power of annealing.", "It is solvable exactly by dynamic programming when the numbers are modest. It is a teaching example and a benchmark, not a showcase."],
  ["If greedy search fails, the problem is hopeless.", "Restarts and annealing raise the success rate sharply at the sizes the lab covers."],
  ["Success on 16 spins says how methods scale.", "Sixteen spins are exhausted instantly. Scaling needs far larger and carefully chosen problems."],
];

const checks = [
  "How many variables did the problem have after the penalties and any slack variables were added?",
  "Was the penalty weight justified, and was the result checked against the rules?",
  "What was the ratio between the largest and smallest coefficients, and can the device resolve it?",
  "How was a dense problem embedded, and what were the chain lengths?",
  "What classical baseline was used, with restarts and equal time?",
  "Were the problems chosen to match the hardware, or do they come from a real application?",
];

const f2 = (x: number) => x.toFixed(2);

export default function Page() {
  const q3 = { n: 3, Q: [[-2, 3, 0], [0, -3, 1], [0, 0, -1]] };
  const gq = groundQubo(q3), gi = groundIsing(quboToIsing(q3));
  const md = minDifference([4, 5, 6, 7, 8]), gp = groundIsing(partitionIsing([4, 5, 6, 7, 8]), 1);
  const g2 = groundIsing(partitionIsing([7, 9, 13, 21, 34, 55]), 1);
  const V = [5, 3, 8, 6, 2, 7], need = minPenalty(V, 3), s2 = selectGround(V, 3, 2), s0 = selectGround(V, 3, 0.5);
  const rows = trialRows(), r12 = rows[3], r16 = rows[5];
  const ex = [
    { q: "What is the lowest energy of the three-bit QUBO, and how many assignments reach it?", a: `${gq.e.toFixed(0)}, reached by ${gq.count} assignments.` },
    { q: "What is the lowest energy of the same problem after conversion to Ising form?", a: `${gi.e.toFixed(0)}, the same, because the offset carries the shift.` },
    { q: "For the numbers 4, 5, 6, 7 and 8, what is the smallest difference and how many assignments reach it?", a: `${md.diff}, reached by ${gp.count} assignments, which is one split and its mirror.` },
    { q: "For 7, 9, 13, 21, 34 and 55, what is the lowest Ising energy and the gap to the next level?", a: `${g2.e} and ${g2.gap}.` },
    { q: "What is the smallest penalty weight for choosing exactly 3 of the 6 items?", a: `${f2(need)}.` },
    { q: "At a penalty weight of 2, how many items does the lowest energy choose, and with what total value?", a: `${s2.count} items with value ${s2.chosen.reduce((t, b, i) => t + b * V[i], 0)}, which breaks the rule.` },
    { q: "At a weight of 0.5, how many items?", a: `${s0.count} items with value ${s0.chosen.reduce((t, b, i) => t + b * V[i], 0)}.` },
    { q: "On random 16-spin problems, how often does 100-sweep annealing find the minimum, and how often greedy descent?", a: `${(100 * r16.sa100).toFixed(1)} percent and ${(100 * r16.greedyRate).toFixed(1)} percent. At 12 spins the averages are ${(100 * r12.sa100).toFixed(1)} and ${(100 * r12.greedyRate).toFixed(1)} percent.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Ising and QUBO Lab", url: `${SITE_URL}/ising-qubo-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Ising and QUBO Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Ising and QUBO Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Almost every optimisation claim made for quantum computers begins with the same step: the problem is written as an energy over bits or spins, and the answer is the assignment with the lowest energy. That form is called a QUBO or an Ising model, and the two are the same thing in different notation. Annealing hardware takes it as input, the variational algorithm QAOA builds its circuit from it, and classical heuristics search it directly. If the encoding is wrong, everything built on it is wrong, however good the algorithm.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab works on the encoding itself. The first tab converts a small QUBO to an Ising model and checks the two energies on every assignment. The second writes number partitioning as an energy by squaring a difference. The third shows how a rule, such as choose exactly three items, is turned into a penalty, and finds the smallest weight that works. The fourth builds random problems and measures how often greedy descent and simulated annealing find the true minimum. All results are checked by trying every assignment, which is possible because the problems are small.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it does not do is claim an advantage for any quantum method. The sizes are tiny, the instances are chosen to teach, and a classical heuristic solves them in a blink. The lab is the groundwork that the other pages rely on: the Quantum Annealing Lab runs Ising problems through a simulated anneal, and the guides here explain what has to be true of an encoding before any such run means something. Where I cite the literature, I do so from memory and say so.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {ISING_REVIEWED}. New to this? Open the second tab, choose the first set of numbers and read the lowest energy, then change the penalty weight in the third tab across the value 5 and watch the answer become legal.</p>

      <IsingQuboLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>QUBO and Ising tab: choose the first preset. Find the lowest energy of −3 in both forms and note which assignments reach it.</li>
            <li>Press the random integers button a few times. The largest energy mismatch stays at rounding level.</li>
            <li>Number partitioning tab: pick 4, 5, 6, 7, 8 and read a lowest energy of 0. Then pick 7, 9, 13, 21, 34, 55 and read 9.</li>
            <li>Constraints tab: set K to 3 and move the penalty weight from 2 to 6. The answer becomes legal near 5.</li>
            <li>Finding the minimum tab: set n to 12 and 10 annealing sweeps, then press the new instance button several times.</li>
            <li>Raise the sweeps to 100 and compare the success rates.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Energies, ground states and local-minimum counts come from trying all assignments, and agree with an independent NumPy enumeration.</li>
            <li>The conversion between forms is exact and is checked on every assignment of every problem shown.</li>
            <li>The penalty threshold is found by exhaustive search and agrees with the hand argument.</li>
            <li>Heuristic success rates are averages over random instances with fixed seeds. An independent annealer agreed within sampling scatter for 6 to 12 spins.</li>
            <li>Statements about the literature and about devices are cited from memory.</li>
            <li>No hardware model, no embedding, no noise, no quantum algorithm and no claim of advantage.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any optimisation claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. The heuristic table is averaged over 20 random instances per size.</p>
        <div className="space-y-6"><ConvertTable /><PartitionTable /><PenaltyTable /><HeuristicTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/ising-qubo-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/quantum-annealing-lab" className="text-quantum hover:underline">Quantum Annealing Lab</Link></li>
          <li><Link href="/quantum-chemistry-lab" className="text-quantum hover:underline">Quantum Chemistry Lab</Link></li>
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover search builder</Link></li>
          <li><Link href="/quantum-kernel-lab" className="text-quantum hover:underline">Quantum Kernel Lab</Link></li>
          <li><Link href="/dictionary/nisq" className="text-quantum hover:underline">Dictionary: NISQ</Link></li>
          <li><Link href="/dictionary/grovers-algorithm" className="text-quantum hover:underline">Dictionary: Grover's algorithm</Link></li>
          <li><Link href="/future/benchmarking-verification-future" className="text-quantum hover:underline">Future: benchmarking and verification</Link></li>
          <li><Link href="/calculators/grover-search-calculator" className="text-quantum hover:underline">Grover search calculator</Link></li>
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
