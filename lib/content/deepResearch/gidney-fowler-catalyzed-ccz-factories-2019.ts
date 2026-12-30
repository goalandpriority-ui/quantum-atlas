import type { DeepProfile } from "../deepTypes";

export const gidneyFowlerCatalyzedCczFactories2019Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Three constructions and the numbers attached to each",
      body: [
        "The paper makes three separate contributions, and they are easy to blur together. The first is a layout: an existing error-detecting Toffoli circuit, turned into a surface-code CCZ factory with a stated footprint, period and error rate. The second is an identity: with one borrowed |T⟩, a |CCZ⟩ can be converted exactly into two |T⟩ states, which turns the CCZ factory into a T factory. The third is a generalisation of that identity to other angles, with √T as the useful case.",
        "Only the first two come with footprints and rates. The table collects the figures the paper states for each factory, read from the abstract and the full text (arXiv version 3). The 2018 factory from Fowler and Gidney’s lattice-surgery paper is included because every comparison in the paper is made against it.",
      ],
      table: {
        caption: "Factories compared in Gidney and Fowler (2019), at physical error 10⁻³. d is the code distance; outputs per period are as the authors state them. A dash means the paper gives no figure in that form.",
        headers: ["Factory", "Recipe", "Footprint", "Period", "Outputs per period", "Output error stated"],
        rows: [
          ["Fowler and Gidney 2018", "15 |T⟩ → 1 |T⟩, error 35ε³", "12d × 8d", "6.5d", "1 |T⟩", "—"],
          ["CCZ factory (Section 2)", "8 |T⟩ → 1 |CCZ⟩, error 28ε²", "12d × 6d", "5.5d", "1 |CCZ⟩", "About 5.3 × 10⁻¹¹ (3.4 × 10⁻¹⁴ distillation only)"],
          ["Catalysed T factory (Section 5)", "8 |T⟩ → 2 |T⟩ with a catalyst, error 28ε²", "25% smaller than 12d × 8d", "6.5d", "2 |T⟩", "Correlated; marked with an asterisk in Figure 1"],
          ["CCZ factory, level-1 distance 19", "Same recipe, larger level-1 patches", "About 20% larger", "—", "1 |CCZ⟩", "About 10¹² states per failure"],
        ],
      },
      after: [
        "Two details in the table matter for anyone reusing the figures. The level-1 factories inside the CCZ block run at about half the code distance of the rest, 15 against 31 in the paper’s diagrams, because anything they get wrong is checked again by the outer level. And the 8-to-2 catalysed factory is not the CCZ factory with a converter bolted on: Section 5 reorders its stabilizer measurements, moves its outputs and feeds it from four level-1 factories instead of five.",
      ],
    },
    {
      heading: "Where 35ε³ and 28ε² come from, checked by counting",
      body: [
        "Both error formulas in the paper’s notation count the smallest sets of input faults that the factory cannot see. A faulty T state acts like a Z error on its qubit, and each factory checks the faults with parity measurements; a fault pattern slips through when every check reads even.",
        "For 15-to-1, the fifteen input positions can be labelled by the nonzero 4-bit strings 0001 to 1111, and the four checks read the four bits of the sum. A set of faults is invisible when its labels add to 0000. No single label or pair can do that, and the number of invisible triples is 35, which we counted directly in check.py. Each triple corrupts the output, so the output error is 35ε³ to leading order. At ε = 10⁻³ that is 3.5 × 10⁻⁸, the paper’s distillation-limited level-1 figure.",
        "For the CCZ factory the reasoning is simpler. Jones’s error-detecting Toffoli catches any single faulty T gate among its eight. Under a model in which the eight are watched by one overall parity, which we use here only to reproduce the coefficient, every odd number of faults is caught and every pair escapes, and there are C(8, 2) = 28 pairs. The exact posterior error under that model at ε = 10⁻³ is 2.806 × 10⁻⁵ against the leading-order 28ε² = 2.800 × 10⁻⁵, so the formula is accurate to 0.2% there. Feeding the level-1 output into it gives 28 × (3.5 × 10⁻⁸)² = 3.43 × 10⁻¹⁴, the paper’s 3.4 × 10⁻¹⁴.",
      ],
      table: {
        caption: "The error chain, from the paper’s stated figures and our arithmetic (check.py, run on 30 December 2026). “Minimal distance” adds the topological error of patches at the distances actually used.",
        headers: ["Stage", "Distillation only", "Minimal distance", "How the number arises"],
        rows: [
          ["Level 0 (injected |T⟩)", "About 10⁻³", "About 10⁻³", "Li’s post-selected injection, as assumed in the paper"],
          ["Level 1 (15-to-1)", "3.5 × 10⁻⁸", "About 1.4 × 10⁻⁶", "35 × (10⁻³)³; the paper adds about 10⁻⁶ of topological error"],
          ["Level 2 (|CCZ⟩)", "3.43 × 10⁻¹⁴ (paper: 3.4 × 10⁻¹⁴)", "About 5.3 × 10⁻¹¹", "28 × (level 1)²; 28 × (1.4 × 10⁻⁶)² = 5.5 × 10⁻¹¹ before rounding"],
          ["States per failure", "About 2.9 × 10¹³", "1.9 × 10¹⁰", "1 / output error"],
          ["Level 1 needed for 10¹² states", "—", "1.9 × 10⁻⁷", "√(10⁻¹² / 28), computed for this page"],
        ],
      },
      after: [
        "The last row explains the paper’s fix for Shor’s algorithm. Reaching 10¹² states per failure needs level-1 states about seven times cleaner than 1.4 × 10⁻⁶, and since their extra error is topological rather than distillation error, the cure is a larger level-1 code distance, 19 instead of 15, rather than another round of distillation. That is why the price is footprint (about 20%) and not a new factory level.",
        "Working back from the stated 5.3 × 10⁻¹¹ gives a level-1 error of 1.376 × 10⁻⁶, which rounds to the paper’s 1.4 × 10⁻⁶; the small mismatch in the table is rounding, not a disagreement.",
      ],
    },
    {
      heading: "Worked example: two T gates from one AND and a borrowed |T⟩",
      body: [
        "Here is the central idea traced with numbers. The circuit below is built for this page from the phase-gradient reasoning that Section 4 of the paper describes; the paper’s own Figure 10 instead uses one T gate powered by the previous round’s output, with the same overall accounting. Write ω = e^(iπ/4), so a T gate multiplies |1⟩ by ω. The catalyst is c = |T⟩ = (|0⟩ + ω|1⟩)/√2, and we want to apply T to two other qubits q₁ and q₂ while handing c back unchanged.",
        "Step 1: apply CNOTs from q₁ and q₂ onto c, so the catalyst bit becomes c′ = c ⊕ q₁ ⊕ q₂. Each basis state keeps the phase it had, ω^c, but that phase is now written in terms of the new bit as ω^(c′ ⊕ q₁ ⊕ q₂).",
        "Step 2: use the identity a ⊕ b ⊕ c = a + b + c − 2·maj(a, b, c), where maj is the majority of the three bits. It turns the phase into ω^(q₁ + q₂ + c′) × ω^(−2·maj). The first factor is exactly what we want, two T gates on q₁ and q₂ and a catalyst still in the |T⟩ state. The second factor is an unwanted i^(−maj).",
        "Step 3: cancel it by applying the phase i^(+maj), an S gate on the majority bit. The majority is not available as a qubit, so compute it: maj(a, b, c) = ((a ⊕ c) AND (b ⊕ c)) ⊕ c. One AND into a fresh qubit is a Toffoli, and in a fault-tolerant machine that is where a |CCZ⟩ is consumed. The AND is uncomputed afterwards; the paper counts the whole circuit as one AND computation, so that step is taken to need no magic state.",
        "The table checks all eight basis states, writing each phase as a power k of ω.",
      ],
      table: {
        caption: "Trace of the catalysed circuit at θ = π/4. Rows are the original bits; the final state is |q₁ q₂ c′⟩. Phases are ω^k. Computed for this page (check.py, 30 December 2026).",
        headers: ["q₁ q₂ c", "c′ after CNOTs", "Starting k", "maj(q₁, q₂, c′)", "k after S on maj", "Target k = q₁ + q₂ + c′"],
        rows: [
          ["0 0 0", "0", "0", "0", "0", "0"],
          ["0 0 1", "1", "1", "0", "1", "1"],
          ["0 1 0", "1", "0", "1", "2", "2"],
          ["0 1 1", "0", "1", "0", "1", "1"],
          ["1 0 0", "1", "0", "1", "2", "2"],
          ["1 0 1", "0", "1", "0", "1", "1"],
          ["1 1 0", "0", "0", "1", "2", "2"],
          ["1 1 1", "1", "1", "1", "3", "3"],
        ],
      },
      after: [
        "Every row lands on its target, so the circuit applies T ⊗ T to q₁ and q₂ and returns the catalyst, for any input, not only for |++⟩. With q₁ and q₂ starting in |+⟩, the output is three |T⟩ states: one |CCZ⟩ (spent on the AND) and one borrowed |T⟩ in, three |T⟩ out, net two. Leaving out step 3 drops the fidelity with the target to 0.5, so the majority phase is doing real work.",
        "Replace π/4 by any angle θ and the fix-up becomes Z^(2θ) on the majority bit. At θ = π/4 that is S, a Clifford gate, which is why the T version needs no extra magic. At θ = π/8 it is a T gate, which reproduces the paper’s √T count: one AND (four T gates in Jones’s construction) plus one T gives two √T rotations, a T-cost of 5.",
      ],
      code: {
        caption: "State-vector check of the catalysed circuit for θ = π/4 and θ = π/8, on |++⟩ and on a random two-qubit input. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "from itertools import product",
          "rng = np.random.default_rng(7)",
          "def catalysed_pair(theta, inp):",
          "    cat = np.array([1, np.exp(1j*theta)])/np.sqrt(2)      # catalyst Z^θ|+⟩",
          "    psi = np.kron(inp, cat)                               # qubits q1 q2 c",
          "    out = np.zeros(8, complex)",
          "    for i, (q1, q2, c) in enumerate(product([0, 1], repeat=3)):",
          "        c2 = c ^ q1 ^ q2                                  # two CNOTs into c",
          "        maj = ((q1 ^ c2) & (q2 ^ c2)) ^ c2                # one AND (Toffoli)",
          "        out[4*q1 + 2*q2 + c2] += psi[i]*np.exp(2j*theta*maj)  # Z^(2θ) on maj",
          "    gate = np.diag([1, np.exp(1j*theta)])",
          "    want = np.kron(np.kron(gate, gate) @ inp, cat)        # Z^θ on q1 and q2",
          "    return abs(np.vdot(want, out))**2",
          "plus2 = np.ones(4)/2",
          "for name, th in [(\"theta = pi/4 (T)  \", np.pi/4), (\"theta = pi/8 (√T) \", np.pi/8)]:",
          "    v = rng.normal(size=4) + 1j*rng.normal(size=4); v /= np.linalg.norm(v)",
          "    print(name, \"fidelity on |++>:\", round(catalysed_pair(th, plus2), 12),",
          "          \" on a random input:\", round(catalysed_pair(th, v), 12))",
        ],
      },
    },
    {
      heading: "Inside the 5.5d period: layers, injections and the level-1 supply",
      body: [
        "The period of a factory is set by how many code-distance-long layers of lattice surgery one run needs. The authors count four layers for the stabilizer measurements of the error-detecting Toffoli, 1.5 for the T injections, one for the final X or Y measurements and two for error detection, 8.5d in total. Because the error-detection layers of one run can overlap the start of the next, a new |CCZ⟩ leaves every 5.5d instead.",
        "Each T injection is itself 1.5d long: 0.5d to bring a level-1 state in, 0.5d to measure, 0.5d to return. Supply has to keep up. Eight level-1 states are needed per 5.5d. The five level-1 factories each make a |T⟩ every 3.25d on paper, but about 3% of runs are discarded when a check fires, an estimate the authors form as 15 × 2 × 10⁻³. Dividing 3.25d by 0.97 gives 3.35d, and five factories then deliver 5 × 5.5 / 3.35 = 8.2 states per 5.5d, which the paper also states. The margin is small, about 2.6%.",
        "Counted down to the bottom, one |CCZ⟩ consumes 8 × 15 = 120 injected level-0 states, or about 124 once the 3% discards are included. A |T⟩ from the catalysed factory costs half of a |CCZ⟩, 60 level-0 injections. These counts are computed for this page from the recipes; the paper reports rates, not injection totals.",
      ],
      bullets: [
        "Output timing at d = 31 and a 1 µs cycle: one |CCZ⟩ every 170.5 µs; at d = 15 it would be 82.5 µs (computed).",
        "Routing: one |CCZ⟩ every 5.5d keeps a single factory entrance busy for 3d of each 5.5d, leaving 2.5d for other traffic, as the paper notes.",
        "The footprint includes an unused 2 × 4 area that can hold target qubits waiting for their Toffoli.",
      ],
    },
    {
      heading: "Space-time volume per Toffoli and per T, from the paper’s own ratios",
      body: [
        "A fair comparison of factories multiplies footprint by period and divides by outputs, giving a volume in units of d³ per state. The paper states the footprints and rates but leaves most of these products to the reader, so the table computes them. For the catalysed factory we take its footprint as 75% of 12d × 8d, which is what “25% smaller” says, and its output as two |T⟩ per 6.5d.",
      ],
      table: {
        caption: "Space-time volume per output, computed for this page from footprints and periods stated by Gidney and Fowler (2019). One Toffoli needs four T states or one |CCZ⟩. Code distance is treated as uniform, which flatters none of the designs.",
        headers: ["Supply", "Footprint (d²)", "Period", "Volume per output", "Factory time per Toffoli", "Volume per Toffoli"],
        rows: [
          ["2018 T factory", "96", "6.5d per |T⟩", "624 d³", "26d", "2,496 d³"],
          ["Catalysed T factory", "72", "6.5d per 2 |T⟩", "234 d³", "13d", "936 d³"],
          ["CCZ factory", "72", "5.5d per |CCZ⟩", "396 d³", "5.5d", "396 d³"],
        ],
      },
      after: [
        "Read down the time column and the abstract’s “quintuple” appears: 26d against 5.5d is a ratio of 4.7. Read down the volume column and the CCZ factory is 6.3 times cheaper per Toffoli than the 2018 T factory and 2.4 times cheaper than the catalysed T factory. For T-heavy work the catalysed factory is the better choice, at 2.7 times less volume per T state than the 2018 design.",
        "A rough physical-qubit figure follows only with an extra assumption. A d × d patch of rotated surface code uses about 2d² qubits, so 72 such squares at d = 31 are about 1.4 × 10⁵ qubits, or 3.2 × 10⁴ at d = 15. That is an illustration, not a number from the paper, which warns that its drawings exaggerate spacing.",
      ],
    },
    {
      heading: "Reproducing the spreadsheet in Figure 3",
      body: [
        "Figure 3 is a screenshot of the resource calculator that accompanies the paper. All five cases assume a physical error of 0.1%, a 1 µs cycle, level-2 distance 31 and a routing overhead of 50%. The 1024-bit and 4096-bit Shor inputs follow the rule stated in the caption, 12n³ Toffolis and 3n logical qubits (3n + 10 in the table), which we confirmed: 12 × 1024³ = 1.29 × 10¹⁰ and 12 × 4096³ = 8.25 × 10¹¹.",
        "The durations can be rebuilt with a simple rule: every Toffoli waits 5.5 × 31 = 170.5 cycles for its |CCZ⟩, and every pair of T gates waits 6.5 × 31 = 201.5 cycles. That rule reproduces the first three columns to within 0.3%.",
      ],
      table: {
        caption: "Inputs and outputs as printed in Figure 3 of Gidney and Fowler (2019), with our duration from the one-factory rule above. The first column has no header in the paper.",
        headers: ["Case", "Toffolis", "T gates", "Failure chance", "Physical qubits", "Hours (paper)", "Hours (our rule)"],
        rows: [
          ["Generic (no header)", "1.00 × 10⁸", "1.00 × 10⁸", "0.84%", "4.00 × 10⁵", "7.53", "7.54"],
          ["Chemistry N = 54", "4.47 × 10⁶", "1.00 × 10⁵", "1.45%", "3.43 × 10⁵", "0.214", "0.215"],
          ["Chemistry N = 250", "2.63 × 10⁸", "1.00 × 10⁷", "1.66%", "1.01 × 10⁶", "12.7", "12.7"],
          ["Shor 1024, d₁ = 15", "1.29 × 10¹⁰", "5.12 × 10⁴", "78.88%", "Over error budget", "Over error budget", "—"],
          ["Shor 4096, d₁ = 19", "8.25 × 10¹¹", "2.05 × 10⁵", "41.11%", "4.54 × 10⁷", "4.91 × 10⁴", "3.91 × 10⁴"],
        ],
      },
      after: [
        "Two things follow. First, the 1024-bit case fails for a reason visible on the back of an envelope: 1.29 × 10¹⁰ states at 5.3 × 10⁻¹¹ each is 0.68 expected bad states, a 49% chance of at least one, which already uses up the 50% budget before memory errors are counted. Second, the 4096-bit duration is 26% longer than our rule gives. The ratio matches a period of about 5.5 × 39 cycles, so the spreadsheet seems to stretch the period for this case; the paper’s text does not say why, and we could not check the spreadsheet itself. At 4.91 × 10⁴ hours the run lasts about 5.6 years, the caption’s “about 5 years”.",
      ],
    },
    {
      heading: "Correlated failures: what the borrowed state costs",
      body: [
        "A catalyst is only free if it stays clean. In the catalysed factory a bad |CCZ⟩ can leave the circulating |T⟩ wrong, and a wrong catalyst passes its error into every later output until it is replaced. The paper answers this directly. After n rounds with error ε per |CCZ⟩ there is a Θ(nε) chance that the catalyst has been poisoned, and so the chance that anything went wrong also grows like Θ(nε), not like the Θ(n²ε) that a calculation treating the outputs as independent would suggest.",
        "Put numbers on it with the paper’s minimal-distance error. A run that draws 10⁸ states at ε = 5.3 × 10⁻¹¹ has about a 0.53% chance of a poisoned catalyst at some point (computed for this page). For a computation that fails on any single bad magic state, that is the same order as using independent states, so nothing is lost. For a computation that could tolerate a handful of scattered errors, for example one wrapped in error mitigation or repeated many times with majority voting, one poisoning event spoils a long run of outputs at once, which is much worse than a few independent errors.",
        "The catalyst also has to be made and remade. The authors start it with a less efficient T factory and rebuild it whenever a detected error forces the factory to discard it, which they put at about once per hundred thousand distillations, so roughly every 2 × 10⁵ catalysed T outputs.",
      ],
      bullets: [
        "Use catalysed T states where one error ends the computation anyway: the authors’ own recommendation in the Figure 1 caption.",
        "Do not average statistics over catalysed outputs as if they were independent.",
      ],
    },
    {
      heading: "What later work kept, changed or replaced",
      body: [
        "The CCZ factory had a short route into practice because the same group used it at once. The table lists follow-ups whose pages we opened, with what each did with the 2019 design.",
      ],
      table: {
        caption: "Later work related to the CCZ factory, as reported by each source (opened 30 December 2026). Values are the authors’ own.",
        headers: ["Year", "Work", "What it did", "Reported figure"],
        rows: [
          ["2019", "Gidney and Ekerå, RSA-2048 estimate", "Used slightly modified copies of the CCZ factory", "14 factories in 2 rows of 7, a 15 × 8 footprint each at d₁ = 17, d = 27; about 25% of qubits on distillation"],
          ["2019", "Gidney and Fowler, AutoCCZ states", "Added delayed-choice CZ corrections and improved the factory", "Delayed-choice CZs about 4× lower volume than earlier techniques"],
          ["2019", "Litinski, distillation cost", "Gave each factory qubit only the code distance its errors need", "Distilling one state can cost less than one logical Clifford gate in extreme cases"],
          ["2024", "Gidney, Shutty and Jones, cultivation", "Grows one |T⟩ inside a surface-code patch instead of distilling", "Down to 2 × 10⁻⁹ at 10⁻³ noise, simulated"],
          ["2025", "Rodriguez et al., neutral atoms", "Distilled logical magic states on hardware", "Distance-3 and distance-5 colour codes, improved output fidelity"],
          ["2025", "Gidney, RSA-2048 under a million qubits", "Moved part of the magic-state supply to cultivation", "Less than a million qubits, less than a week"],
          ["2026", "Gao, Yuan and Yao, comparison", "Compared distillation, cultivation and code switching", "Distillation reaches the lowest output error"],
        ],
      },
      after: [
        "The RSA-2048 row gives one more check on the factory’s error. Gidney and Ekerå say they need about 3 billion CCZ states with a total distillation error of 6.4%, about 2.1 × 10⁻¹¹ per state (computed for this page), better than the 5.3 × 10⁻¹¹ of the 2019 factory at d₁ = 15, consistent with their choice of a larger level-1 distance, 17.",
        "What has not happened is a run of any of this on hardware. The neutral-atom experiment distilled a T-type state in small colour codes with post-selection; no experiment has built an 8-to-CCZ factory, a catalysed converter, or anything producing states at 10⁻¹⁰ error.",
      ],
    },
    {
      heading: "Common misreadings and open questions",
      body: [
        "The paper’s figures are often quoted out of context. These are the commonest slips.",
      ],
      bullets: [
        "“The CCZ factory makes T states.” It makes |CCZ⟩ states; only the separate catalysed factory makes T states, and it needs a catalyst.",
        "“10¹⁰ is the error rate.” It is the mean number of states before one fails, about the inverse of 5.3 × 10⁻¹¹.",
        "“Five times faster for every algorithm.” The factor of about 5 applies to Toffoli-dominated algorithms; T-dominated ones get about 2.",
        "“12d × 6d is the whole machine.” It is one factory; the algorithm’s data qubits and routing come on top, and the spreadsheet adds 50% for routing.",
        "“The numbers were simulated end to end.” They come from layouts, distillation formulas and a fitted logical-error model, not from a full circuit simulation of the factory.",
      ],
      after: [
        "Open questions the paper leaves, and that later work has only partly answered: how much of the factory survives with realistic decoders and leakage; whether block codes can be catalysed in the same way, which the authors list as future work; whether cultivation will remove the need for a CCZ factory at the error rates large factoring runs need, or only for the less demanding ones; and how much of the 5.5d period can be saved by merging the final injection into the last stabilizer measurement, which the authors estimate at 1d.",
      ],
    },
  ],
  refs: [
    { title: "Efficient magic state factories with a catalyzed |CCZ⟩ to 2|T⟩ transformation", url: "https://arxiv.org/abs/1812.01238", publisher: "arXiv 1812.01238 (C. Gidney and A. G. Fowler)", note: "Opened 30 December 2026. Abstract page: title and authors; submitted 4 December 2018, version 3 of 26 April 2019; DOI 10.22331/q-2019-04-30-135; footprint 12d × 6d, one |CCZ⟩ per 5.5d cycles, T factory 25% smaller and twice as fast as the 12d × 8d × 6.5d design, √T case, quintupled speed for Toffoli-heavy algorithms, about 10¹⁰ states per failure and 10¹² with about 20% more footprint." },
    { title: "Efficient magic state factories with a catalyzed |CCZ⟩ to 2|T⟩ transformation (full text)", url: "https://arxiv.org/pdf/1812.01238v3", publisher: "arXiv 1812.01238v3, full text PDF", note: "Opened 30 December 2026. Full text: Google affiliation; 35ε³ and 28ε² notation; level-1 distance 15 and level-2 distance 31 in the diagrams; the 8.5d naive and 5.5d overlapped period; 1.5d per injection; five level-1 factories at 3.25d, 3.35d with about 3% discards; error figures 3.5 × 10⁻⁸, 3.4 × 10⁻¹⁴, 1.4 × 10⁻⁶ and 5.3 × 10⁻¹¹; the catalysed circuit and Θ(nε) poisoning argument; catalyst rebuilt about once per 10⁵ distillations; √T T-cost 5; the Figure 3 spreadsheet values." },
    { title: "Efficient magic state factories with a catalyzed |CCZ⟩ to 2|T⟩ transformation (journal page)", url: "https://quantum-journal.org/papers/q-2019-04-30-135/", publisher: "Quantum (journal)", note: "Opened 30 December 2026. Confirmed Quantum volume 3, page 135, published 30 April 2019, both authors at Google Inc., Santa Barbara; the page’s Cited-by list showed 221 citing works from Crossref and ADS, which it notes may be incomplete." },
    { title: "Low overhead quantum computation using lattice surgery", url: "https://arxiv.org/abs/1808.06709", publisher: "arXiv 1808.06709 (A. G. Fowler and C. Gidney)", note: "Opened 30 December 2026. Abstract page: submitted 20 August 2018, version 4 of 30 August 2019; 10⁸ T gates on 3.7 × 10⁵ physical qubits at about 10⁻³ error; lattice surgery cuts storage overhead by more than 4× and distillation overhead by nearly 5× compared with braiding. This is the source of the 12d × 8d × 6.5d factory used as the baseline." },
    { title: "Novel constructions for the fault-tolerant Toffoli gate", url: "https://arxiv.org/abs/1212.5069", publisher: "arXiv 1212.5069 (C. Jones); Phys. Rev. A 87, 022328", note: "Opened 30 December 2026. Abstract page: a Toffoli with Clifford operations and four T gates instead of seven; an error-detecting Toffoli that detects a single Z error in any of eight T gates, with post-selected error 28p² instead of 4p; DOI 10.1103/PhysRevA.87.022328." },
    { title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits (full text)", url: "https://arxiv.org/pdf/1905.09749", publisher: "arXiv 1905.09749 (C. Gidney and M. Ekerå); Quantum 5, 433 (2021)", note: "Opened 30 December 2026. Full text, Sections 2.10 to 2.13: slightly modified copies of the Gidney–Fowler CCZ factory; 14 factories in two rows of seven at code distance 27 with level-1 distance 17 and a 15 × 8 footprint; about 3 billion CCZ states with 6.4% total distillation error; about 25% of qubits used for distillation." },
    { title: "Flexible layout of surface code computations using AutoCCZ states", url: "https://arxiv.org/abs/1905.08916", publisher: "arXiv 1905.08916 (C. Gidney and A. G. Fowler)", note: "Opened 30 December 2026. Abstract page: AutoCCZ states with delayed-choice CZs, about 4× lower space-time volume than earlier techniques for those corrections; several improvements to the CCZ factory; Toffoli parallelism not faster below five million physical qubits." },
    { title: "Magic State Distillation: Not as Costly as You Think", url: "https://arxiv.org/abs/1905.06903", publisher: "arXiv 1905.06903 (D. Litinski); Quantum 3, 205 (2019)", note: "Opened 30 December 2026. Abstract page: separating error-detecting qubits lets most factory qubits use a low code distance; distilling one magic state can cost less than one logical Clifford gate in extreme cases; journal reference Quantum 3, 205." },
    { title: "Magic state cultivation: growing T states as cheap as CNOT gates", url: "https://arxiv.org/abs/2409.17595", publisher: "arXiv 2409.17595 (C. Gidney, N. Shutty and C. Jones)", note: "Opened 30 December 2026. Abstract page: cultivation fits inside a surface-code patch with a gate count similar to a lattice-surgery CNOT; logical error down to 2 × 10⁻⁹ at 10⁻³ noise and 4 × 10⁻¹¹ at 5 × 10⁻⁴, from simulation; an order of magnitude fewer qubit-rounds than prior work." },
    { title: "Experimental Demonstration of Logical Magic State Distillation", url: "https://arxiv.org/abs/2412.15165", publisher: "arXiv 2412.15165 (P. Sales Rodriguez et al., 73 authors); Nature (2025)", note: "Opened 30 December 2026. Abstract page: distillation of logical magic states on a neutral-atom processor in distance-3 and distance-5 colour codes, with improved logical fidelity of the outputs over the inputs; DOI 10.1038/s41586-025-09367-3." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv 2505.15917 (C. Gidney)", note: "Opened 30 December 2026. Abstract page: fewer than a million noisy qubits and less than a week, at 0.1% gate error, 1 µs cycle and 10 µs reaction time; part of the saving comes from allocating less space to distillation by using magic state cultivation." },
    { title: "A Resource Comparison of Logical T-State Preparation", url: "https://arxiv.org/abs/2605.26522", publisher: "arXiv 2605.26522 (J. Gao, X. Yuan and Y. Yao)", note: "Opened 30 December 2026. Abstract page, submitted 26 May 2026: compares magic state distillation, cultivation and code switching in each source’s own units; distillation reaches the lowest output error, code switching has the lowest single-attempt cost; includes a Shor-motivated error-budget case study." },
  ],
};
