import type { DeepProfile } from "../deepTypes";

export const litinskiMagicStateDistillationCost2019Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim in one sentence, and what kind of claim it is",
      body: [
        "Litinski’s claim is about engineering, not about a new code: if a distillation circuit is laid out so that the qubits whose errors get detected are kept separate from the qubits whose errors do not, the detecting qubits can be stored in much smaller surface-code patches, and the factory shrinks by large factors at the same output error. The distillation circuits themselves, 15-to-1, 20-to-4 and a CCZ circuit, were known; the paper’s introduction says so. What is new is the surface-code layout and the bookkeeping that lets one protocol use three distances at once.",
        "The three distances have fixed jobs. d_X protects the output qubit against all errors and protects every qubit against X errors, because an X error on a checking qubit flips the sign of the rotations it is moved past and can turn a detectable fault into an undetectable one. d_Z protects the four checking qubits against Z errors, which their final X-basis measurements reveal. d_m sets how many code cycles each lattice-surgery measurement runs, and so how likely a measurement is to report the wrong outcome. A protocol is named by all three, for example (15-to-1) 9,3,3.",
        "It matters what was proved and what was estimated. The algebra of each protocol, which faults are caught and how the output error scales with the input error, is exact. The costs are estimates built on a model: a fitted logical error rate per code cycle, a stated rate for faulty T measurements, and a five-qubit density-matrix simulation in which every logical patch is one qubit with error probabilities attached. The paper says plainly that it does not simulate physical surface-code patches with a decoder, and that Table 1 should be read with a grain of salt.",
      ],
    },
    {
      heading: "A 15-to-1 circuit made of fifteen π/8 rotations, rebuilt for this page",
      body: [
        "To check the paper’s error formulas independently we built our own version of the five-qubit circuit rather than copying the paper’s figure. It is equivalent in what it does, though its rotations are arranged differently. Qubit 1 is the output and qubits 2 to 5 are the checks; all five start in |+⟩. Label each nonzero 4-bit string u = u₂u₃u₄u₅, fifteen in all, and for each one apply the rotation exp(−iπ/8 · Z₁Z^u), where Z^u means Z on every check qubit whose bit in u is 1. Every rotation involves the output and at least one check qubit.",
        "Why does this make a magic state? Each rotation is diagonal in the computational basis, so it only multiplies a basis state |x₁, x′⟩ by a phase. Rotation u gives the phase exp(−iπ/8 · s), where s = (−1)^(x₁ + u·x′). Summing s over all fifteen u: if x′ is all zeros every term equals (−1)^x₁, giving 15(−1)^x₁; otherwise exactly eight of the fifteen u have odd u·x′, giving (7 − 8)(−1)^x₁ = −(−1)^x₁. The two totals differ by 16, and 16 × π/8 = 2π, so they produce the same phase. The check qubits therefore pick up no relative phase and return to |+⟩ exactly, while the output picks up exp(+iπ/8 · (−1)^x₁), which is a π/8 rotation about Z applied to |+⟩: a T-type magic state.",
        "Measuring the four check qubits in the X basis and keeping only runs where all four give +1 completes the protocol. With perfect rotations the acceptance probability is 1 and the output is exactly the target state. All the behaviour under noise comes from how a faulty rotation changes those phases.",
      ],
    },
    {
      heading: "Worked example: why X and Y faults count two-thirds as much as Z faults",
      body: [
        "The paper models a faulty π/8 rotation as an X, Y or Z error with probability p/3 each, which turns P_π/8 into P_−π/8, P_3π/8 or P_5π/8. Written as an extra rotation after the intended one, the Z case adds P_π/2, which equals the Pauli P up to a phase, while the X and Y cases add P_∓π/4, which are Clifford rotations equal to (1 ± iP)/√2. We traced these cases one at a time in the simulator, with all other rotations perfect.",
        "Step 1, one Z fault on the rotation with u = 0001. The extra operator is Z₁Z₅. It anticommutes with the X measurement of qubit 5, so that check reads −1 every time: acceptance 0. The fault is always caught.",
        "Step 2, one X fault on the same rotation. The extra operator (1 − iZ₁Z₅)/√2 is an equal superposition of no error and the Pauli error. The Pauli branch is caught as in step 1; the other branch passes untouched. The simulator gives acceptance 0.5 and, when accepted, an output identical to the ideal one. A Y fault gives the same numbers.",
        "Step 3, a harmful triple. Take the rotations u = 0001, 0010 and 0011. Their strings add to zero bit by bit, so three Z faults produce Z₁Z₅ · Z₁Z₄ · Z₁Z₄Z₅ = Z₁: the checks see nothing and the output gets a Z error. The simulator gives acceptance 1 and output fidelity 0. There are exactly 35 such triples among the 455 ways to choose three of the fifteen rotations, because a triple is harmful exactly when its third string is the sum of the other two; our enumeration counts 35.",
        "Step 4, mix the fault types on that triple. If one of the three faults is X instead of Z, acceptance drops to 0.5 and the accepted output is still always wrong, so the triple’s harmful weight halves. Two X faults give 0.25; three X faults give acceptance 0.25 with output error 0.5, a harmful weight of 0.125. Averaging the harmful weight over all 27 choices of fault type gives (1 + ½ + ½)³ / 27 = 8/27, and the simulator’s average over the 27 cases is 0.29630, the same number. So each harmful triple contributes (8/27)p³ and the leading term is 35 × 8/27 ≈ 10.37p³, as the paper states.",
      ],
      table: {
        caption: "15-to-1 under the paper’s random-Pauli rotation faults (left) and under Z-only faults (right), perfect Clifford operations otherwise. Exact 32 × 32 density-matrix calculation, computed for this page.",
        headers: ["Fault probability p", "Acceptance (Pauli)", "p_out (Pauli)", "p_out / p³ (Pauli)", "p_out (Z-only)", "p_out / p³ (Z-only)"],
        rows: [
          ["3 × 10⁻²", "0.7388", "2.980 × 10⁻⁴", "11.04", "1.039 × 10⁻³", "38.48"],
          ["10⁻²", "0.9045", "1.058 × 10⁻⁵", "10.58", "3.609 × 10⁻⁵", "36.09"],
          ["10⁻³", "0.9900", "1.039 × 10⁻⁸", "10.39", "3.511 × 10⁻⁸", "35.11"],
          ["10⁻⁴", "0.9990", "1.037 × 10⁻¹¹", "10.37", "3.501 × 10⁻¹¹", "35.01"],
        ],
      },
      after: [
        "The calculation shows more than the leading term. Over every p we tried, the random-Pauli model at fault rate p gives exactly the same acceptance and output error as the Z-only model at ε = 2p/3, agreeing to every printed digit from p = 10⁻³ to p = 0.2. The acceptance follows (1 + 15(1 − 4p/3)⁸)/16, which is the Z-only formula (1 + 15(1 − 2ε)⁸)/16 with ε = 2p/3. In words: after post-selection, a π/4 Clifford error acts exactly like a Pauli error with probability one half.",
        "This also fixes a trap with thresholds. A faulty input state in this model has infidelity 0.5 for an X or Y fault and 1 for a Z fault, an average of 2p/3, so the fair threshold compares p_out with 2p/3, not with p. It falls at p = 0.2122, an input infidelity of 0.1415, the same as the Z-only threshold. Comparing p_out with p instead would suggest a threshold of 0.27, which is an artefact of the labelling.",
      ],
    },
    {
      heading: "The simulation as code",
      body: [
        "The listing below is the whole calculation behind the table above, reduced to its core. It stores the density matrix as a 32 × 32 array, multiplies each entry by the phase factor of every noisy rotation, projects the four check qubits onto |+⟩, and compares the accepted output with the ideal state.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (saved as listing.py; output shown below the code).",
        lines: [
          "import itertools, numpy as np",
          "U = [u for u in itertools.product([0, 1], repeat=4) if any(u)]   # 15 rotations",
          "X = list(itertools.product([0, 1], repeat=5))                    # 32 basis states",
          "def run(p):  # each pi/8 rotation exp(-i th Z0 Z^u) faulty with prob p, X/Y/Z equally",
          "    ang, w = [np.pi/8, -np.pi/8, 3*np.pi/8, 5*np.pi/8], [1-p, p/3, p/3, p/3]",
          "    rho = np.full((32, 32), 1/32, dtype=complex)                 # |+>^5",
          "    for u in U:",
          "        s = np.array([(-1)**((x[0]+np.dot(u, x[1:])) % 2) for x in X])",
          "        d = s[:, None] - s[None, :]",
          "        rho *= sum(wk*np.exp(-1j*a*d) for wk, a in zip(w, ang))",
          "    P = np.kron(np.eye(2), np.full((1, 16), 0.25))               # checks -> |+>^4",
          "    out = P @ rho @ P.T",
          "    ideal = np.array([np.exp(1j*np.pi/8), np.exp(-1j*np.pi/8)])/np.sqrt(2)",
          "    acc = out.trace().real",
          "    return acc, 1 - (ideal.conj() @ out @ ideal).real/acc",
          "for p in [1e-2, 1e-3, 1e-4]:",
          "    acc, err = run(p)",
          "    print(f\"p={p:.0e}  accept={acc:.5f}  p_out={err:.3e}  p_out/p^3={err/p**3:.2f}\")",
          "# output:",
          "# p=1e-02  accept=0.90454  p_out=1.058e-05  p_out/p^3=10.58",
          "# p=1e-03  accept=0.99005  p_out=1.039e-08  p_out/p^3=10.39",
          "# p=1e-04  accept=0.99900  p_out=1.037e-11  p_out/p^3=10.37",
        ],
      },
      after: [
        "Two limits of this model are worth stating. It treats only faulty rotations; the paper adds storage errors on every patch and lattice-surgery measurement errors, which is why its p_out values are larger. And it treats the Clifford parts as perfect, which is exactly the assumption the surface-code layout has to earn.",
      ],
    },
    {
      heading: "Where the output error really comes from in Table 1",
      body: [
        "Putting the cubic term next to the paper’s simulated p_out shows how the distances were chosen. If the faulty T measurements were the only noise, every one-level factory at p_phys = 10⁻⁴ would output about 10.37 × 10⁻¹² ≈ 1.0 × 10⁻¹¹. The Table 1 values are far above that for small d_X, so in those factories the surface-code errors dominate, not the distillation.",
        "A rough way to see the size of the code-level errors is the per-cycle logical error p_L = 0.1(100p)^((d+1)/2) of a patch at the output distance d_X, multiplied by the factory’s cycles per output. This ignores the patch-shape and surgery factors in the paper’s full error model, so it is an order-of-magnitude guide only, chosen for this page.",
      ],
      table: {
        caption: "One-level 15-to-1 factories: the faulty-rotation floor 10.37p³ (computed), a crude code-level scale p_L(d_X) × cycles (computed, illustration only), and the paper’s simulated p_out (Table 1, author’s estimate).",
        headers: ["Protocol", "p_phys", "10.37p³", "p_L(d_X) per cycle", "p_L(d_X) × cycles", "Table 1 p_out"],
        rows: [
          ["(15-to-1) 7,3,3", "10⁻⁴", "1.0 × 10⁻¹¹", "1.0 × 10⁻⁹", "1.8 × 10⁻⁸", "4.4 × 10⁻⁸"],
          ["(15-to-1) 9,3,3", "10⁻⁴", "1.0 × 10⁻¹¹", "1.0 × 10⁻¹¹", "1.8 × 10⁻¹⁰", "9.3 × 10⁻¹⁰"],
          ["(15-to-1) 11,5,5", "10⁻⁴", "1.0 × 10⁻¹¹", "1.0 × 10⁻¹³", "3.0 × 10⁻¹²", "1.9 × 10⁻¹¹"],
          ["(15-to-1) 17,7,7", "10⁻³", "1.0 × 10⁻⁸", "1.0 × 10⁻¹⁰", "4.3 × 10⁻⁹", "4.5 × 10⁻⁸"],
          ["(15-to-1) 9,3,3 small footprint", "10⁻⁴", "1.0 × 10⁻¹¹", "1.0 × 10⁻¹¹", "3.6 × 10⁻¹⁰", "1.5 × 10⁻⁹"],
        ],
      },
      after: [
        "Read down the table. For 7,3,3 the simulated output is about 4,200 times the cubic floor and within a factor of three of the crude code-level scale: the output patch at d_X = 7 is the weak point. Raising d_X to 9 cuts the code-level scale by 100 and the simulated p_out by 47, while the time stays at 18.1 cycles. At 11,5,5 the simulated output, 1.9 × 10⁻¹¹, is within a factor of two of the cubic floor, so a bigger one-level factory at 10⁻⁴ cannot do much better; lower targets need a second level, which is what rows 4 and 5 of Table 1 add.",
        "At 10⁻³ the balance is different. For 17,7,7 the cubic floor alone is about 23% of the simulated 4.5 × 10⁻⁸, and the rest must come from the small patches and short surgery at distance 7, where p_L is 10⁻⁵ per cycle. A single level stalls near 10⁻⁸ at this noise, which is why every lower-error entry at 10⁻³ is two-level. The pattern supports the paper’s design rule: spend distance where errors escape detection, and stop once those errors are comparable with the distillation floor.",
      ],
    },
    {
      heading: "Rebuilding the cost columns from the paper’s formulas",
      body: [
        "Several columns of Table 1 follow from formulas stated in the text, so they can be checked. The footprint 2(d_X + 4d_Z)·3d_X + 4d_m gives 810 for 7,3,3, 1,146 for 9,3,3, 2,066 for 11,5,5 and 4,618 for 17,7,7, against the listed 810, 1,150, 2,070 and 4,620. The small-footprint formula 4(d_X + 4d_Z)·d_X + 2d_m gives exactly 762 for 9,3,3. Multiplying qubits by cycles gives the qubit-cycle column within rounding for every one-level row, for example 4,620 × 42.6 = 196,812 against 197,000.",
        "The time formula can be run backwards. Since an attempt takes 6d_m cycles, the listed cycle count gives the failure probability: 1 − 18/18.1 ≈ 0.55% for 7,3,3 and 9,3,3, and 1 − 42/42.6 ≈ 1.4% for 17,7,7. For comparison, faulty rotations alone would give 0.10% at 10⁻⁴ and 1.0% at 10⁻³ in the simulation above, so at 10⁻⁴ most discards come from the small check patches rather than from the magic states, which is the price of d_Z = 3. For 11,5,5 the listed 30.0 cycles equals 6 × 5 to the printed precision, so its p_fail is below about 0.2%.",
        "Two normalisations are easy to miss. Protocols with several outputs are charged per output: 16,400 × 90.3 = 1.48 million for the first 20-to-4 factory, and dividing by its four outputs gives the listed 371,000. The earlier 8-to-2 design from the paper’s Ref. 21 is treated the same way, 148,000 × 202 = 29.9 million halved to the listed 14.9 million. The CCZ rows, which make one |CCZ⟩, are not divided. And the d³ columns count data qubits only, which are half of the physical qubits in the paper’s convention: 20,700 ÷ 2 ÷ 13³ = 4.71 and 197,000 ÷ 2 ÷ 25³ = 6.30, exactly the listed values.",
      ],
      table: {
        caption: "Matched comparisons from Table 1 (author’s values); savings and factors computed for this page.",
        headers: ["New factory (p_out)", "Earlier design (p_out)", "Qubit-cycles, new", "Qubit-cycles, earlier", "Saving"],
        rows: [
          ["(15-to-1)⁶ × (15-to-1) 29,11,13 (3.3 × 10⁻¹⁴)", "Fowler–Gidney, Ref. 8 (1.0 × 10⁻¹⁴)", "3,810,000", "35,700,000", "89.3%"],
          ["(15-to-1)⁴ × (20-to-4) 27,13,15 (2.6 × 10⁻¹¹)", "Ref. 21, (15-to-1) × (8-to-2) (2.7 × 10⁻¹¹)", "1,840,000", "14,900,000", "87.7%"],
          ["(15-to-1)⁶ × (8-to-CCZ) 25,15,15 (5.2 × 10⁻¹¹)", "Ref. 21, (15-to-1) × (8-to-CCZ) (5.3 × 10⁻¹¹)", "2,820,000", "22,800,000", "87.6%"],
          ["(15-to-1) 11,5,5 at 10⁻⁴ (1.9 × 10⁻¹¹)", "Ref. 28, (15-to-1) at 10⁻⁴ (3.5 × 10⁻¹¹)", "62,000", "532,000", "88.3%"],
        ],
      },
      after: [
        "The four pairs have output errors within a factor of about three of each other, and in three of them the new factory is also the more accurate one. All four land between 87.6% and 89.3%, consistent with the conclusion’s “approximately 90%”.",
      ],
    },
    {
      heading: "The 100-qubit and 10,000-qubit pictures, recounted",
      body: [
        "The paper’s headline example stores 100 logical qubits in 231 patches at d = 13 and runs 10⁸ T gates at p_phys = 10⁻⁴ with the 9,3,3 factory. Counting 2d² physical qubits per patch, as the paper’s convention does, storage takes 231 × 2 × 169 = 78,078 qubits; adding the 1,150-qubit factory gives 79,228, so the factory is 1.5% of the machine by our count, which the paper rounds to about 2% of about 80,000.",
        "The error budget closes. At 9.3 × 10⁻¹⁰ per state, 10⁸ T gates contain on average 0.093 faulty magic states, so about nine runs in a hundred would be spoiled by the factory alone, before any memory errors. The speed is set by the cycle time, which the paper leaves symbolic. If a code cycle took 1 µs, the figure Gidney’s 2025 factoring estimate also assumes, one factory would deliver a state every 18.1 µs, about 55,000 per second, and 10⁸ states in about 30 minutes if nothing else held the computation back (our arithmetic).",
        "The 10,000-qubit case sharpens the point. About 20,000 patches at d = 15 means roughly 20,284 × 2 × 225 ≈ 9.1 million physical qubits of storage, next to which one 1,150-qubit factory is about 0.01%. In both pictures nearly all qubits hold data. This is the basis of the paper’s closing argument that the large overhead of surface codes comes from their low encoding rate, one logical qubit per patch of hundreds of physical qubits, not from magic states.",
      ],
      bullets: [
        "Full-distance CNOT in the paper’s units: 3d³ data-qubit cycles, which is 6,591 at d = 13.",
        "The 9,3,3 factory in the same units: 10,350 data-qubit cycles, or 4.71d³ at d = 13 and 3.07d³ at d = 15.",
        "So per state the factory costs about 1.6 CNOTs at d = 13 and about one CNOT at d = 15 (our ratios from the paper’s numbers).",
        "Four T states from the 2.6 × 10⁻¹¹ factory cost 7.36 million qubit-cycles; one |CCZ⟩ at 5.2 × 10⁻¹¹ costs 2.82 million, 2.6 times less.",
      ],
    },
    {
      heading: "What the paper is quoted as saying, and what it actually says",
      body: [
        "Because the title is a slogan, the paper is easy to over-quote. Five corrections:",
      ],
      bullets: [
        "Not “distillation is free”. The 10⁻³ factories still occupy 30,700 to 73,400 physical qubits each in the two-level designs; the claim is that this is small next to data storage.",
        "Not measured. Every Table 1 entry is an estimate from a model with a fitted logical error rate; no factory of this design has been built.",
        "Not “cheaper than a CNOT” in general. The d³ comparison depends on the full distance of the computation and counts data qubits only; the paper calls qubit-cycles the meaningful metric.",
        "Not 35p³. In the paper’s own model a 15-to-1 round gives about 10.37p³, and in its circuit-level estimates the surface-code terms often dominate both.",
        "Not robust to every noise type. A coherent over-rotation with the same fidelity as a 10⁻⁴ Z error gave 1.22 × 10⁻⁹ instead of about 1.0 × 10⁻¹¹ in the paper’s example, 118 times worse by our ratio; two-level factories suffer less because only their first level sees it.",
      ],
    },
    {
      heading: "After 2019: cultivation, logical experiments and a 2026 comparison",
      body: [
        "Two developments changed the picture. The first is magic state cultivation, which grows one T state inside a single patch and checks it repeatedly instead of combining many states. The second is hardware: since 2024 groups have prepared and improved magic states on logical qubits, though at fidelities far from the 10⁻¹⁰ range of Table 1.",
      ],
      table: {
        caption: "Selected later results, as reported by their authors; simulation and experiment are marked. Sources are the pages listed in the references.",
        headers: ["Year", "Who", "Method", "Reported result", "Kind"],
        rows: [
          ["2024 (arXiv)", "Gidney, Shutty, Jones", "Cultivation in one surface-code patch", "Down to 2 × 10⁻⁹ at 10⁻³ noise, 4 × 10⁻¹¹ at 5 × 10⁻⁴; about 10 times fewer qubit-rounds than prior work", "Simulation"],
          ["2024 (arXiv), 2025", "Rodriguez and 72 coauthors", "5-to-1 distillation on colour-code logical qubits, neutral atoms", "Fidelity 95.1% → 99.4% at d = 3 and 92.5% → 98.6% at d = 5, with full post-selection", "Experiment"],
          ["2025 (arXiv)", "Gidney", "RSA-2048 resource estimate using cultivation", "Under a million noisy qubits, under a week, 0.1% gate error, 1 µs cycle", "Estimate"],
          ["2025 (arXiv)", "Rosenfeld, Gidney and about 197 coauthors", "Cultivation on a superconducting processor", "Error reduced 40-fold, fidelity 0.9999(1), about 8% of attempts kept", "Experiment"],
          ["2026 (arXiv)", "Gao, Yuan, Yao", "Comparison of distillation, code switching and cultivation", "Litinski’s 3.3 × 10⁻¹⁴ factory first meets their RSA-2048 budget; best cultivation point 1.0 × 10⁻⁹ does not on its own", "Literature analysis"],
        ],
      },
      after: [
        "The neutral-atom experiment shows how far hardware is from the paper’s regime. Its distillation worked only with heavy post-selection; the authors report that without stabilizer post-selection the distance-3 output was worse than the input, and that about 50% post-selection was enough to improve it. That is a demonstration of the principle that Bravyi and Kitaev proposed, not of a surface-code factory with tuned distances.",
        "Gao, Yuan and Yao’s 2026 comparison draws a careful line: cultivation now covers the 10⁻⁶ to 10⁻⁹ range at far lower cost, citing points such as about 6.3 × 10³ in its cost units at 1 × 10⁻⁹, while Litinski-style two-level distillation remains the route they find robust for the deepest error targets. They stress that mismatched cost units across papers limit any ranking, a caution that applies to this page’s tables as well.",
      ],
    },
    {
      heading: "Questions the paper leaves open",
      body: [
        "Three questions remain open. First, would the multi-distance layout survive a full simulation with physical qubits, a real decoder and rectangular patches as small as d_Z = 3? The fitted p_L formula was never meant for that regime, and the 7,3,3 factory depends on it. Second, how do correlated and coherent errors behave inside these small patches? The paper’s single coherent example was already two orders of magnitude worse than the incoherent case. Third, where is the crossover between cultivation and two-level distillation for a given algorithm? For RSA-2048, the 2026 comparison finds that cultivation alone falls short of the budget that the 3.3 × 10⁻¹⁴ factory meets, but such answers move with the noise rate, the cycle time and the algorithm’s error budget.",
        "What has been shown is narrower and solid: under the stated model, protecting each part of a factory only against the errors that would escape detection cuts the space-time cost of magic states by about an order of magnitude, enough that in the paper’s examples the factories are a few percent of the machine or less.",
      ],
    },
  ],
  refs: [
    { title: "Magic State Distillation: Not as Costly as You Think", url: "https://arxiv.org/abs/1905.06903", publisher: "arXiv 1905.06903, D. Litinski (v1 16 May 2019, v3 6 November 2019)", note: "Opened 30 December 2026. Abstract page: title, single author, three versions with dates, comments (22 pages, 22 figures, supplementary material on GitHub; v2 fixed a protocol mistake and updated overhead estimates; v3 added an appendix on faulty T measurements), journal reference Quantum 3, 205 (2019), related DOI 10.22331/q-2019-12-02-205, and the abstract’s argument." },
    { title: "Magic State Distillation: Not as Costly as You Think (full text)", url: "https://arxiv.org/pdf/1905.06903", publisher: "arXiv 1905.06903, full text PDF", note: "Opened 30 December 2026. Full text: Freie Universität Berlin affiliation; the circuit-level error model with p_L = 0.1(100p_phys)^((d+1)/2) cited to Fowler and Gidney; faulty T measurements with X, Y, Z at p_phys/3; the 15-rotation 15-to-1 protocol in six steps; 35p³ and 10.37p³; footprint and time formulas; Table 1 (20 rows) and Table 2; the small-footprint, two-level, 20-to-4 (22p²) and 8-to-CCZ (28p²) protocols; the 3d³ CNOT comparison; the 100-qubit example (231 patches at d = 13, about 2% of about 80,000 qubits); the coherent over-rotation result 1.22 × 10⁻⁹; the conclusion’s 90% and grain-of-salt remarks." },
    { title: "Magic State Distillation: Not as Costly as You Think (Quantum)", url: "https://quantum-journal.org/papers/q-2019-12-02-205/", publisher: "Quantum 3, 205 (2019)", note: "Opened 30 December 2026. Checked the published title, author and affiliation (Dahlem Center for Complex Quantum Systems, Freie Universität Berlin), publication date 2 December 2019, volume 3, page 205, DOI 10.22331/q-2019-12-02-205, the preprint link to arXiv 1905.06903v3, and the start of the cited-by list." },
    { title: "litinski/magicstates (supplementary code)", url: "https://github.com/litinski/magicstates", publisher: "GitHub repository, D. Litinski", note: "Opened 30 December 2026. README: supplementary material for arXiv 1905.06903; a Mathematica notebook and a Python script with separate files for one-level 15-to-1, two-level 15-to-1, 20-to-4, 8-to-CCZ and small-footprint costs; the note that the 20-to-4 calculation is slow; Apache-2.0 licence. We did not run this code; our numbers come from our own simulation." },
    { title: "Universal Quantum Computation with ideal Clifford gates and noisy ancillas", url: "https://www.arxiv.org/abs/quant-ph/0403025", publisher: "arXiv quant-ph/0403025, S. Bravyi and A. Kitaev; Physical Review A 71, 022316 (2005)", note: "Opened 30 December 2026. Abstract page: submission 3 March 2004, revision 16 December 2004, journal reference and DOI 10.1103/PhysRevA.71.022316; the model of Clifford operations plus noisy ancillas, purification along magic directions, and the threshold polarization of about 65%." },
    { title: "Low overhead quantum computation using lattice surgery", url: "https://arxiv.org/abs/1808.06709v4", publisher: "arXiv 1808.06709, A. G. Fowler and C. Gidney (v1 20 August 2018, v4 30 August 2019)", note: "Opened 30 December 2026. Abstract page: storage overhead reduced by over a factor of 4 and distillation overhead by nearly a factor of 5 relative to defects and braids; 10⁸ T gates with 3.7 × 10⁵ physical qubits at about 10⁻³ gate error. This is the paper Litinski cites for his logical error formula and lists as Ref. 8 in Table 1." },
    { title: "A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery", url: "https://quantum-journal.org/papers/q-2019-03-05-128/", publisher: "Quantum 3, 128 (2019), D. Litinski", note: "Opened 30 December 2026. Checked the title, author and affiliation, publication date 5 March 2019, DOI 10.22331/q-2019-03-05-128, and the abstract’s description of a complete computer built from patches with blocks that distil magic states and blocks that consume them, plus space-time trade-offs." },
    { title: "Magic state cultivation: growing T states as cheap as CNOT gates", url: "https://arxiv.org/abs/2409.17595", publisher: "arXiv 2409.17595, C. Gidney, N. Shutty and C. Jones (26 September 2024)", note: "Opened 30 December 2026. Abstract page: cultivation within one surface-code patch at roughly the gate count of a lattice-surgery CNOT; logical error down to 2 × 10⁻⁹ at 10⁻³ uniform depolarizing noise and 4 × 10⁻¹¹ at 5 × 10⁻⁴; about an order of magnitude fewer qubit-rounds than prior work; the suggestion that further distillation may never be needed in practice." },
    { title: "Experimental Demonstration of Logical Magic State Distillation", url: "https://arxiv.org/html/2412.15165v1", publisher: "arXiv 2412.15165, P. Sales Rodriguez and 72 coauthors (19 December 2024); DOI 10.1038/s41586-025-09367-3", note: "Opened 30 December 2026. HTML full text (first part): the 5-to-1 protocol on the [[5,1,3]] code; colour codes at d = 3 and d = 5; QuEra Gemini-class neutral-atom processor; input and output fidelities 95.1% to 99.4% (d = 3) and 92.5% to 98.6% (d = 5); the remarks that without stabilizer post-selection the d = 3 output is worse and about 50% post-selection suffices; ideal acceptance 1/6." },
    { title: "Magic state cultivation on a superconducting quantum processor", url: "https://arxiv.org/abs/2512.13908", publisher: "arXiv 2512.13908, E. Rosenfeld, C. Gidney and about 197 coauthors (15 December 2025)", note: "Opened 30 December 2026. Abstract page: cultivation tested on a superconducting processor with code switching into a surface code; error reduced by a factor of 40; fidelity 0.9999(1); about 8% of attempts retained." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv 2505.15917, C. Gidney (21 May 2025)", note: "Opened 30 December 2026. Abstract page: under a million noisy qubits and under a week for RSA-2048; same assumptions as 2019 (0.1% gate error, 1 µs surface-code cycle, 10 µs reaction time); uses magic state cultivation rather than distillation, plus yoked surface codes." },
    { title: "A Resource Comparison of Logical T-State Preparation", url: "https://arxiv.org/html/2605.26522", publisher: "arXiv 2605.26522, J. Gao, X. Yuan and Y. Yao (Peking University, 2026)", note: "Opened 30 December 2026. HTML text: a comparison of distillation, code switching and cultivation that takes its distillation data from Litinski’s Table 1; the RSA-2048 case study in which the 3.3 × 10⁻¹⁴ row (39,100 qubits, 97.5 cycles) is the first to meet the budget and the 2.7 × 10⁻¹² row is slightly too noisy; cultivation points down to about 1 × 10⁻⁹; the caveat about mismatched cost units." },
  ],
};
