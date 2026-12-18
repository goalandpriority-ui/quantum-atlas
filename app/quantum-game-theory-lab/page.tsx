import Link from "next/link";
import QuantumGameLab from "@/components/QuantumGameLab";
import { ClassicalTable, PayoffTable, EquilibriumTable, NoiseTable } from "@/components/QuantumGameTables";
import { guides, references, GAME_REVIEWED } from "@/lib/content/gameGuides";
import { GAMES, pureNash, mixedNash, STRAT, quantumPay, strategyGrid, bestGain, thresholdDD, thresholdGamma } from "@/lib/quantum/gametheory";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Quantum Game Theory Lab: the entangled Prisoner's Dilemma, equilibria and noise",
  description:
    "Explore classical two-by-two games with exact pure and mixed equilibria, then the Eisert-Wilkens-Lewenstein quantum Prisoner's Dilemma: the payoffs of each pair of moves, where Defect and Defect stops being an equilibrium, where Q and Q starts, and what simple noise does. Honest about what the new equilibrium does and does not show. A ten-part guide on the page, checked against NumPy, SciPy and Qiskit, with eight opened sources.",
  alternates: { canonical: "/quantum-game-theory-lab" },
};

const faq = [
  { q: "What is game theory?", a: "The study of situations in which several players each choose an action and the outcome for each depends on all the choices." },
  { q: "What is a Nash equilibrium?", a: "A set of choices from which no player can do better by changing their own choice alone." },
  { q: "Why is the Prisoner's Dilemma a dilemma?", a: "Defecting is the best reply to either choice of the other player, yet mutual defection pays each less than mutual cooperation." },
  { q: "What does the quantum version change?", a: "Each player controls one qubit, a referee entangles the qubits before the moves and disentangles them after, and the players have a larger family of moves." },
  { q: "What is Q?", a: "A one-qubit move with no classical counterpart. At maximal entanglement Q against Q gives mutual cooperation, and Q against Defect beats Defect." },
  { q: "Does the quantum version solve the dilemma?", a: "Not the original one. It defines a game with different rules, in which the cooperative outcome is an equilibrium when the entanglement is strong enough." },
  { q: "How strong must the entanglement be?", a: "In the lab, about 0.685 radians on a scale from 0 to 1.571. Below 0.464, Defect against Defect remains an equilibrium. Between the two values neither symmetric pair is stable, and the equilibria are the unfair pairs in which one player plays Q and the other defects." },
  { q: "Could a classical game give the same equilibrium?", a: "A classical three-action game with the lab's payoff table at maximal entanglement does, as the guide shows. van Enk and Pike made this argument in 2002, and Benjamin and Hayden showed that with every one-qubit move allowed, Q against Q is not an equilibrium at all." },
  { q: "Does noise destroy the equilibrium?", a: "In the lab's simple noise model it does not, because every deviation gain is scaled by one minus the noise. Other noise models could differ and the lab does not test them." },
  { q: "Has this been done on real hardware?", a: "Yes. Du and coauthors ran it in 2002 on a two-qubit NMR quantum computer and report agreement with theory to within 8 percent. The lab itself does not use hardware." },
  { q: "Is there a practical use?", a: "I do not know of an established one. It is a conceptual study of how rules and resources shape stable outcomes." },
  { q: "How were the results checked?", a: "Against an independent NumPy and SciPy calculation using a matrix exponential and a Qiskit circuit, with payoffs agreeing to 2.7e-15, and the thresholds agreeing with their closed forms to about 1e-10. The ninth part of the guide prints both scripts and their output." },
];

const terms: [string, string][] = [
  ["Payoff", "A number saying how much a player values an outcome."],
  ["Dominant strategy", "A choice that is at least as good as any other whatever the opponent does."],
  ["Nash equilibrium", "A pair of choices from which neither player gains by switching alone."],
  ["Mixed strategy", "Choosing between actions at random with fixed probabilities."],
  ["Prisoner's Dilemma", "A game in which defecting is dominant yet mutual cooperation pays both more."],
  ["Entangling gate", "The referee's operation that links the two qubits before the players move, with strength gamma."],
  ["Gamma", "The entanglement strength, from 0 for none to pi over 2 for the maximum."],
  ["Move", "A one-qubit operation set by two angles. Cooperate, Defect and Q are named points in the family."],
  ["Q", "The move with a phase of pi over 2, which acts like Cooperate when there is no entanglement."],
  ["Referee", "The party that applies the entangling gate and its inverse, and reads the measurement."],
  ["Depolarising noise", "With some probability the final state is replaced by a random one."],
  ["Deviation gain", "How much a player could gain by changing their move while the other keeps theirs."],
];

const myths: [string, string][] = [
  ["Quantum mechanics solves the Prisoner's Dilemma.", "It changes the game, with a larger family of moves and a referee who entangles the qubits. The cooperative outcome is an equilibrium of that game."],
  ["Entanglement alone makes players cooperate.", "The moves matter. At maximal entanglement Cooperate against Q pays only 1 each."],
  ["Prisoners could use this to escape the dilemma.", "No real situation is described by the construction. The referee and the qubits are part of the rules."],
  ["The result needs quantum mechanics.", "The equilibrium can arise in a classical three-action game with the lab's payoffs. Many classical mechanisms also achieve cooperation."],
  ["Noise always destroys quantum advantages.", "In the lab's simple model the equilibrium survives. That is a statement about the model, not about devices."],
  ["A zero gain on a grid proves an equilibrium.", "It shows that none of the grid's moves gains. Other moves could."],
  ["The thresholds are universal.", "They depend on the payoff table and on the family of moves."],
];

const checks = [
  "What are the players' moves, and how large is the family?",
  "What does the referee do, and are the entangling and disentangling gates part of the rules?",
  "What is the classical baseline, with the same payoffs and the same freedom to randomise or correlate?",
  "Is the claim about an equilibrium, a payoff or something else?",
  "How was the equilibrium tested: all moves, a grid, or a family?",
  "Is noise included, by what model, and was anything run on a device?",
];

const f = (x: number, d = 3) => x.toFixed(d);

export default function Page() {
  const pd = GAMES[0], chicken = GAMES[1], mixedC = mixedNash(chicken)!, pureC = pureNash(chicken), pureP = pureNash(pd);
  const g2 = Math.PI / 2, grid = strategyGrid(24);
  const qq = quantumPay(g2, STRAT.Q, STRAT.Q), qd = quantumPay(g2, STRAT.Q, STRAT.D), dd = quantumPay(g2, STRAT.D, STRAT.D);
  const th = { dd: thresholdDD(grid), qq: thresholdGamma(grid) };
  const qq0 = bestGain(0, STRAT.Q, STRAT.Q, "A", grid), nz = quantumPay(g2, STRAT.Q, STRAT.Q, 0.3);
  const ex = [
    { q: "What are the pure equilibria of the classical Prisoner's Dilemma?", a: `${pureP.map(([r, c]) => `${pd.rows[r]} / ${pd.cols[c]}`).join("; ")}, with payoffs of 1 each.` },
    { q: "In Chicken, how many pure equilibria are there, and what does the mixed equilibrium pay?", a: `${pureC.length} pure equilibria, and the mixed one pays ${f(mixedC.payA, 2)} to each player, with each swerving with probability ${f(mixedC.p, 2)}.` },
    { q: "At maximal entanglement, what does Q against Q pay?", a: `${f(qq.a, 2)} to each player.` },
    { q: "At maximal entanglement, what does a player of Q get against a player of Defect?", a: `${f(qd.a, 2)}, against ${f(qd.b, 2)} for the Defect player.` },
    { q: "Does the pair Defect and Defect pay anything other than 1 at any entanglement?", a: `No. At maximal entanglement it pays ${f(dd.a, 2)}, as at zero entanglement.` },
    { q: "At what entanglement does Defect against Defect stop being an equilibrium, and Q against Q start?", a: `About ${f(th.dd, 4)} and ${f(th.qq, 4)} radians on the lab's grid.` },
    { q: "With no entanglement, how much could a player gain by deviating from Q against Q?", a: `${f(qq0, 2)}. Without entanglement Q behaves like Cooperate, and defecting pays 5 against 3.` },
    { q: "With noise of 0.3 at maximal entanglement, what does Q against Q pay?", a: `${f(nz.a, 3)}.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Quantum Game Theory Lab", url: `${SITE_URL}/quantum-game-theory-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((q) => ({ "@type": "Question", name: q.q, acceptedAnswer: { "@type": "Answer", text: q.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Game Theory Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Game Theory Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Game theory asks what happens when several players each choose an action and the result for each depends on all the choices. Its best-known example, the Prisoner's Dilemma, has a stable outcome that both players prefer to avoid. In 1999 Eisert, Wilkens and Lewenstein proposed a quantum version in which each player controls a qubit, a referee entangles the two qubits, and the dilemma appears to dissolve. The idea has attracted a great deal of attention and a good deal of argument, which makes it a good subject for a lab that computes everything it states.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The first tab works through four classical two-by-two games and finds their pure and mixed equilibria exactly. The second plays the quantum Prisoner's Dilemma: choose the entanglement and each player's move, and read the chance of each outcome and the payoffs. The third asks, for each entanglement, whether a player could gain by deviating, and finds the two values at which the stable outcome changes. The fourth adds a simple noise model. Every number is checked against an independent calculation that builds the entangling gate from a matrix exponential.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What the lab does not do is claim that quantum mechanics solves the dilemma. The new equilibrium belongs to a different game, with a larger family of moves and a referee, and the guides show a classical three-action table with the same equilibrium. The lab is not a model of real prisoners, firms or countries, and it makes no claim of a practical use. Every source cited was opened and read, and the last part of the guide says what each one reports. The Max-Cut and Ising Labs treat optimisation, and the Quantum Noise Lab treats the kinds of noise that the last tab simplifies.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {GAME_REVIEWED}. New to this? On the second tab set the entanglement to 1.57 and both players to Q, then change Bob to Defect and watch the payoffs.</p>

      <QuantumGameLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Classical tab: select the Prisoner's Dilemma and see that only Defect and Defect is stable. Then select Chicken and read its mixed equilibrium of one half each.</li>
            <li>Quantum tab: set the entanglement to zero and play Q against Q. The outcome is mutual cooperation, because Q acts like Cooperate.</li>
            <li>Set the entanglement to 1.57. Q against Q still pays 3 each. Now make Bob play Defect: Alice gets 5.</li>
            <li>Equilibria tab: slide the entanglement from 0 to 1.57 and watch the two gains cross. Note the two thresholds below the table.</li>
            <li>Noise tab: set the noise to 0.3 and see the Q against Q payoff drop to 2.775 while the best gain stays zero.</li>
            <li>Read what the quantum advantage really is in the fifth part of the guide below.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Classical equilibria, pure and mixed, are found exactly and agree with an independent calculation in exact fractions.</li>
            <li>The quantum game agrees with an independent matrix-exponential calculation and a Qiskit circuit to 2.7e-15 for 36 random pairs of moves.</li>
            <li>The two equilibrium thresholds are found by bisection on a grid of 628 moves and do not change when the grid is refined.</li>
            <li>The two thresholds equal the arcsine of the square root of one fifth and of two fifths, as Du and coauthors state. Both follow from two payoffs, and the guide derives them.</li>
            <li>Equilibria are tested within a two-angle family of moves, and only for symmetric pairs.</li>
            <li>One simple noise model, no hardware, no claim about real decisions, and no claim that the result needs quantum mechanics.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any quantum game claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((c) => <li key={c}>{c}</li>)}</ol>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: from payoff tables to entangled players</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first two cover classical games, dominant strategies and mixed equilibria. The third builds the quantum Prisoner's Dilemma and works three outcomes by hand, and the fourth follows the stable outcomes as the entanglement grows. The fifth asks what the new equilibrium really shows, the sixth adds noise and finite measurements, and the seventh sets out the limits. The eighth reproduces the lab in Python, the ninth checks every number against NumPy, SciPy and Qiskit, and the tenth says what the eight sources report. The tables are computed by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/quantum-game-theory-lab" tables={{ classical: <ClassicalTable />, payoff: <PayoffTable />, equilibria: <EquilibriumTable />, noise: <NoiseTable /> }} />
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
          <li><Link href="/bell-inequality-lab" className="text-quantum hover:underline">Bell Inequality Lab</Link></li>
          <li><Link href="/density-matrix-lab" className="text-quantum hover:underline">Density Matrix Lab</Link></li>
          <li><Link href="/quantum-noise-lab" className="text-quantum hover:underline">Quantum Noise Lab</Link></li>
          <li><Link href="/quantum-channels-lab" className="text-quantum hover:underline">Quantum Channels Lab</Link></li>
          <li><Link href="/max-cut-lab" className="text-quantum hover:underline">Max-Cut Lab</Link></li>
          <li><Link href="/quantum-teleportation-lab" className="text-quantum hover:underline">Quantum Teleportation Lab</Link></li>
          <li><Link href="/dictionary/nisq" className="text-quantum hover:underline">Dictionary: NISQ</Link></li>
          <li><Link href="/future/benchmarking-verification-future" className="text-quantum hover:underline">Future: benchmarking and verification</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((q) => <div key={q.q}><h3 className="text-sm font-semibold text-ink mb-1">{q.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{q.a}</p></div>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ReferenceList refs={references} />
      </section>
    </div>
  );
}
