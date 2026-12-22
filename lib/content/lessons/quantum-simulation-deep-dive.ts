import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const simulationLesson: Lesson = {
  slug: "quantum-simulation-deep-dive",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Quantum Simulation Deep Dive",
  seoTitle: "Quantum Simulation Explained: Hamiltonian Simulation, Trotter Error, Chemistry and Honest Resource Costs",
  description:
    "How a quantum computer simulates quantum systems: what Lloyd proved in 1996, Hamiltonian simulation with first- and second-order Trotter formulas and their computed error scaling, the circuit for an Ising chain you can run, the Jordan–Wigner mapping and the gate counts Seeley, Richard and Love report for hydrogen, chemical accuracy and the evolution time it demands, shot noise, a 51-atom analog simulator, and what the evidence on advantage actually says.",
  intro: [
    "Simulating quantum systems was the first reason anyone gave for building a quantum computer. Seth Lloyd’s 1996 paper in Science recalls Feynman’s 1982 conjecture that a quantum computer could be programmed to simulate any local quantum system, and then proves it. Thirty years on, this is still the application with the clearest physical argument behind it, and also one where announced results need careful reading.",
    "This lesson works through the machinery. It starts with why exact classical simulation runs out of memory, states what Lloyd proved and what he did not, and then builds the main tool, the Trotter product formula, with an error analysis that is checked by computing it. The formula is turned into a circuit for a spin chain that you can run, then the lesson follows the road from a molecule to qubits, to the accuracy chemists need and to the evolution time that accuracy forces. It ends with measurement cost, analog simulators and the state of the evidence on advantage.",
    "You should know phase estimation and the Level 2 gates lesson. The complexity lesson explains why simulating dynamics is the natural BQP-complete problem. Two newer lessons in this level go deeper on side roads: qubitization and Hamiltonian simulation covers the methods that beat Trotter formulas, and tensor networks covers the strongest classical competitor for one-dimensional systems.",
  ],
  youWillLearn: [
    "Why storing n spins exactly costs 2ⁿ amplitudes, with the memory figures computed.",
    "What Lloyd’s theorem covers (local Hamiltonians, dynamics) and what it leaves out (ground states).",
    "First- and second-order Trotter formulas, why their error is set by commutators, and how error falls with step count, all computed.",
    "How to turn a transverse-field Ising Hamiltonian into CNOT and rotation gates, count them and estimate depth.",
    "How Jordan–Wigner maps electrons to qubits and why it makes chemistry circuits deeper than spin chains.",
    "How chemical accuracy fixes a minimum evolution time for phase estimation, and why estimating averages costs 1/ε² shots.",
    "What an analog simulator is, using a 51-atom Rydberg array as the example, and what the advantage evidence does and does not show.",
  ],
  prerequisites: [
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
  ],
  next: [
    { slug: "qubitization-and-hamiltonian-simulation", title: "Qubitization and Hamiltonian Simulation" },
    { slug: "tensor-networks", title: "Tensor Networks" },
    { slug: "resource-estimation", title: "Resource Estimation" },
    { slug: "quantum-chemistry-introduction", title: "Quantum Chemistry on a Quantum Computer" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "Explanations, worked examples and numbers on this page were written and computed for this site (NumPy 2.5.3: memory sizes, commutators, Trotter errors and step counts, gate identities, the Jordan–Wigner check, the dynamics table, evolution times and shot counts); the circuit widget is a QuantumAtlas simulation. Each reference below was opened on 22 December 2026, and its note says what was checked on that page. Hardware and experimental figures are the authors’ reported values at the date of their paper. Fidelities, layer times and repetition rates marked as illustrations are numbers chosen for the arithmetic, not measurements.",
  sections: [
    {
      id: "hard",
      heading: "Why classical simulation is hard",
      blocks: [
        p("The state of n qubits is a list of 2ⁿ complex amplitudes. The same holds for n spin-½ particles, or n spin orbitals that are each empty or filled. A classical program that stores the full state therefore needs memory that doubles with every particle added. Lloyd makes the point with 40 spin-½ particles: recording their state takes about 2⁴⁰ ≈ 10¹² numbers, while a quantum simulator needs about 40 qubits."),
        example(
          "The memory wall",
          "Take 16 bytes per amplitude (two 8-byte floating-point numbers). 30 spins: 2³⁰ × 16 bytes ≈ 1.7 × 10¹⁰ bytes, about 17 gigabytes, which a large workstation holds.",
          "40 spins: 2⁴⁰ × 16 ≈ 1.76 × 10¹³ bytes, about 17.6 terabytes.",
          "50 spins: 2⁵⁰ × 16 ≈ 1.8 × 10¹⁶ bytes, about 18 petabytes, for one snapshot of the state.",
          "300 spins: 2³⁰⁰ ≈ 2.0 × 10⁹⁰ amplitudes. No conceivable memory stores that.",
          "Each extra spin doubles every figure. This is why brute-force storage stops somewhere in the forties to low fifties of spins, whatever the hardware."
        ),
        p("Classical scientists do not store the full state; they use structure. McArdle and co-authors’ review of quantum computational chemistry lays out the chemistry side. Hartree–Fock is a mean-field method that neglects correlation. Full configuration interaction is exact within a basis, but the number of determinants it needs grows exponentially with the number of electrons. Coupled cluster with perturbative triples, CCSD(T), costs about O(M⁷) in the number of spin orbitals M and tends to do poorly on multireference states, where several configurations matter at once. For one-dimensional spin and lattice problems, tensor-network methods are the main rival; the tensor networks lesson shows how a matrix product state compresses a low-entanglement state and where the compression breaks. These methods are why the question of when a quantum computer wins is a real one."),
      ],
    },
    {
      id: "lloyd",
      heading: "Lloyd’s theorem: what a quantum computer can simulate",
      blocks: [
        p("I opened Lloyd’s paper, Universal Quantum Simulators (Science, 1996). Its abstract says Feynman’s 1982 conjecture, that quantum computers can be programmed to simulate any local quantum system, is shown to be correct. The main points are these."),
        ul(
          "The systems covered are those whose Hamiltonian is a sum of local terms. The paper names hard-sphere and van der Waals gases, Ising and Heisenberg spin systems, strong and weak interactions and lattice gauge theories, and it treats the lattice Hubbard model with two qubits per site.",
          "Open systems are covered when the environment has finite correlation lengths; a footnote puts this as the open system’s evolution being a finite-order quantum Markov process.",
          "For a local system of N variables, the paper states that the simulation needs a number of steps proportional to N, where a classical computer needs a number exponential in N, and that it runs for a time proportional to the time being simulated.",
          "Locality is essential. For an arbitrary unitary on a space of dimension m, the paper notes that classical and quantum approaches both need on the order of m² operations, so the gain comes from the local structure, not from quantumness alone."
        ),
        p("A Hamiltonian is local when each of its terms acts on a few particles, such as a coupling between neighbouring spins or a repulsion between two electrons. Lloyd’s method evolves the system in short time slices, applying the local terms one after another in each slice. That method is the Trotter formula of the next sections."),
        callout("What the theorem does not say", "It says a quantum computer can follow the dynamics of a local system efficiently. It does not say that finding the lowest-energy state is easy. Kempe, Kitaev and Regev showed that the 2-local Hamiltonian problem, deciding the ground energy of a Hamiltonian built from two-qubit terms to a stated precision, is QMA-complete; their abstract notes the 3-local case was already known. QMA is the quantum analogue of NP, so in the worst case ground energies are not expected to be efficiently computable even by a quantum computer. Efficient dynamics and easy ground states are different claims."),
      ],
    },
    {
      id: "ham-sim",
      heading: "The Hamiltonian simulation problem",
      blocks: [
        p("For a time-independent Hamiltonian H, the Schrödinger equation gives |ψ(t)⟩ = e^(−iHt)|ψ(0)⟩ in units where ħ = 1. The operator e^(−iHt) is unitary. The Hamiltonian simulation problem asks for a circuit that approximates e^(−iHt) to a chosen accuracy ε, measured in operator norm."),
        p("The difficulty is that H is a sum of many terms that do not commute. If H = A + B and AB = BA, then e^(−i(A+B)t) = e^(−iAt) e^(−iBt) exactly, and each factor is easy to build. When AB ≠ BA that identity fails, and the whole subject lives in the size of the failure."),
        h3("The first-order (Lie–Trotter) formula"),
        p("Cut the time t into n steps of length δ = t/n and, in each step, apply the pieces one after another:"),
        math(["e^(−i(A+B)t) ≈ ( e^(−iAδ) · e^(−iBδ) )ⁿ,   δ = t/n"], "First-order product formula. For H = Σⱼ Hⱼ each step applies every e^(−iHⱼδ) in turn."),
        p("Childs, Su, Tran, Wiebe and Zhu, in Theory of Trotter Error with Commutator Scaling, write this formula as S₁(t) and show that for two terms its error over one step is O(‖[B, A]‖ t²): it is controlled by the commutator [A, B] = AB − BA. The full text also notes a practical virtue: product formulas need no ancilla qubits, which the authors count as an advantage for near-term experiments."),
        h3("The second-order (symmetric) formula"),
        p("Applying half a step of A, a full step of B and another half step of A makes the step symmetric under time reversal, and the leading error cancels:"),
        math(["e^(−i(A+B)t) ≈ ( e^(−iAδ/2) · e^(−iBδ) · e^(−iAδ/2) )ⁿ"], "Second-order formula, written S₂ in Childs et al. Its error falls as 1/n² instead of 1/n."),
        p("Childs et al. also give Suzuki’s recursion for higher even orders: S₂ₖ is built from five copies of S₂ₖ₋₂ with carefully chosen time fractions, so S₂ₖ has 2 · 5^(k−1) stages. A fourth-order step therefore has 10 stages and a sixth-order step 50. Higher order buys faster error decay at the price of more exponentials per step."),
      ],
    },
    {
      id: "why-commutator",
      heading: "Why the error depends on the commutator",
      blocks: [
        p("A short expansion shows where the commutator comes from. Multiply the Taylor series e^(−iAδ) = I − iAδ − A²δ²/2 + … and e^(−iBδ) = I − iBδ − B²δ²/2 + …, and compare with e^(−i(A+B)δ) = I − i(A+B)δ − (A+B)²δ²/2 + …. Up to δ², the product gives −(A² + 2AB + B²)δ²/2, while the exact operator gives −(A² + AB + BA + B²)δ²/2. The difference is −(AB − BA)δ²/2."),
        math([
          "e^(−iAδ) e^(−iBδ) − e^(−i(A+B)δ) = −(δ²/2) [A, B] + O(δ³)",
          "equivalently   e^(−iAδ) e^(−iBδ) = e^(−i(A + B)δ − (δ²/2)[A, B] + O(δ³))",
        ], "The second line is the first term of the Baker–Campbell–Hausdorff series. I checked it numerically: for A = X, B = Z and δ = 0.1, the matrix logarithm of the product differs from −i(X + Z)δ by 0.0100 without the commutator term and by 0.00047 with it."),
        p("If [A, B] = 0 the δ² term vanishes and, as all higher terms are nested commutators too, the product is exact. That is the content of commutator scaling."),
        example(
          "Checking the leading error on one qubit",
          "Take A = X and B = Z. Then [X, Z] = −2iY, whose operator norm is 2, so the predicted one-step error is (δ²/2) × 2 = δ².",
          "Computed ‖e^(−i(X+Z)δ) − e^(−iXδ)e^(−iZδ)‖: for δ = 0.2 it is 0.0396 (prediction 0.0400); for δ = 0.1 it is 0.00998 (prediction 0.0100); for δ = 0.05 it is 0.00250 (prediction 0.00250).",
          "The error quarters when δ halves, and the prediction becomes exact as δ shrinks.",
          "Over n steps of size δ = t/n the one-step errors add at most linearly, because every step is unitary and cannot enlarge an error made earlier. The total is about n × (δ²/2)‖[A, B]‖ = t²‖[A, B]‖/(2n).",
          "So the first-order error falls as 1/n and grows as t². This is a leading-order estimate; the next section compares it with the true error."
        ),
        p("Two practical rules follow. Terms that commute cost nothing in Trotter error, so grouping commuting terms together reduces cost. And at fixed n the error grows as t², so to hold the error fixed a simulation twice as long needs four times as many first-order steps, or about 2√2 ≈ 2.8 times as many second-order steps."),
      ],
    },
    {
      id: "trotter-numbers",
      heading: "Measuring the Trotter error",
      blocks: [
        p("Bounds are one thing; the true error is another. Take two qubits with A = Z⊗I + I⊗Z and B = X⊗X, evolve for t = 1, and compute the exact e^(−iHt) and both product formulas as 4 × 4 matrices. The commutator norm is ‖[A, B]‖ = 4."),
        table(
          ["Steps n", "First-order error", "Second-order error", "n × first", "n² × second"],
          [
            ["1", "1.13", "0.662", "1.13", "0.662"],
            ["2", "0.403", "0.123", "0.805", "0.491"],
            ["4", "0.182", "0.0279", "0.728", "0.447"],
            ["8", "0.0887", "0.00683", "0.710", "0.437"],
            ["16", "0.0441", "0.00170", "0.705", "0.434"],
            ["32", "0.0220", "0.000424", "0.704", "0.434"],
            ["64", "0.0110", "0.000106", "0.704", "0.434"],
          ],
          "Operator-norm distance between the exact evolution and each product formula, computed in NumPy. The last two columns settle to constants, which is what 1/n and 1/n² scaling means."
        ),
        diagram("trotter-error", "Error against the number of Trotter steps for H = Z⊗I + I⊗Z + X⊗X at t = 1, on log scales: the first-order line falls as 1/n and the second-order line as 1/n²."),
        p("For large n the first-order error is 0.704/n and the second-order error 0.434/n². The leading-order estimate t²‖[A, B]‖/(2n) = 2/n sits above the true value by a factor of about 2.8, as an estimate built by adding worst cases should: the one-step errors partly cancel instead of all pointing the same way."),
        example(
          "The second-order local error is cubic",
          "For one symmetric step of size δ on the same Hamiltonian, I computed the error ‖e^(−i(A+B)δ) − e^(−iAδ/2) e^(−iBδ) e^(−iAδ/2)‖.",
          "δ = 0.2: 0.00744, which is 0.930 δ³. δ = 0.1: 0.000940, which is 0.940 δ³. δ = 0.05: 0.000118, which is 0.942 δ³.",
          "The ratio to δ³ is steady, so one step errs by about 0.94δ³. Over n = 1/δ steps that adds to at most about 0.94/n², and the table’s 0.434/n² is again smaller because of partial cancellation.",
          "Childs et al. state the general pattern: a pth-order formula errs by O(t^(p+1)) per step, and r = O(α_comm^(1/p) t^(1+1/p) / ε^(1/p)) steps suffice, where α_comm sums norms of nested commutators. For p = 1 the step count grows as 1/ε, for p = 2 as 1/√ε."
        ),
        example(
          "Steps needed for a target accuracy",
          "I searched for the smallest n that brings the error below each target, on this example.",
          "Target 10⁻²: first order needs 71 steps, second order needs 7.",
          "Target 10⁻³: first order needs 704 steps, second order needs 21.",
          "Target 10⁻⁴: first order needs 7,037 steps, second order needs 66.",
          "Each extra decimal of accuracy multiplies the first-order count by 10 and the second-order count by about √10 ≈ 3.2, as the 1/ε and 1/√ε rule predicts. At 10⁻⁴ the second-order formula uses about 107 times fewer steps. Counting exponentials, a first-order step has 2 and a second-order step 3 (2 if neighbouring half steps are merged), so the saving is a factor of about 71 to 106.",
          "The same pattern, carried further, is why serious cost estimates use higher-order formulas or methods whose cost grows only logarithmically in 1/ε, summarised later in this lesson."
        ),
      ],
    },
    {
      id: "ising",
      heading: "From Hamiltonian to circuit: an Ising chain",
      blocks: [
        p("The transverse-field Ising chain of N spins has H = −J Σᵢ ZᵢZᵢ₊₁ − h Σᵢ Xᵢ: nearest-neighbour ZZ couplings and a field along X. All the ZZ terms commute with each other, as do all the X terms, but the two groups do not commute with each other. One first-order step therefore applies every ZZ rotation and then every X rotation, and within each group the order does not matter."),
        ul(
          "The field part e^(ihδXᵢ) is a single-qubit rotation RX(−2hδ) on each qubit, using RX(θ) = e^(−iθX/2).",
          "The coupling part e^(iJδZᵢZᵢ₊₁) is entangling. It is CNOT, then RZ(−2Jδ) on the target, then CNOT again. I checked the identity CNOT · (I ⊗ RZ(θ)) · CNOT = e^(−iθ Z⊗Z/2) numerically: the CNOT copies the parity of the two qubits onto the target, the RZ applies a phase that depends only on that parity, and the second CNOT undoes the copy."
        ),
        circuit({
          title: "Two first-order Trotter steps for a two-spin Ising chain (J = 1, h = 0.7, t = 1)",
          n: 2,
          cols: [
            [g.CX(0, 1)],
            [g.RZ(1, -1)],
            [g.CX(0, 1)],
            [g.RX(0, -0.7), g.RX(1, -0.7)],
            [g.CX(0, 1)],
            [g.RZ(1, -1)],
            [g.CX(0, 1)],
            [g.RX(0, -0.7), g.RX(1, -0.7)],
          ],
          shots: 1024,
          predict: "Both qubits start in |0⟩. Each step has δ = 0.5: CNOT, RZ(−1), CNOT builds e^(iJδ Z⊗Z), and RX(−0.7) on each qubit builds e^(ihδX). Two steps approximate e^(−iHt) at t = 1. Results show q0 as the rightmost bit. What are the four probabilities, and what is ⟨Z⟩ on q0, which is P(q0 = 0) − P(q0 = 1)?",
          explain: "The exact probabilities of this circuit are P(00) = 0.4934, P(01) = 0.1870, P(10) = 0.1870 and P(11) = 0.1326, so ⟨Z⟩ on q0 = 0.4934 + 0.1870 − 0.1870 − 0.1326 = 0.361, matching the n = 2 entry at t = 1 in the dynamics table later in this lesson. The exact evolution gives P(00) = 0.5397, P(01) = P(10) = 0.1619, P(11) = 0.1366 and ⟨Z⟩ = 0.403; the gap is Trotter error from using only two steps. With 1024 shots, each measured probability wanders by about one or two percentage points. QuantumAtlas simulation.",
        }),
        example(
          "Gate count for a 50-spin chain",
          "N = 50 spins. One Trotter step has 49 ZZ couplings, each 2 CNOTs and 1 RZ, plus 50 RX rotations.",
          "Per step: 2 × 49 = 98 CNOTs and 49 + 50 = 99 single-qubit rotations.",
          "Suppose 1,000 steps are needed for the target accuracy (an illustrative count). That is 98,000 CNOTs and 99,000 rotations, about 197,000 gates.",
          "Take an illustrative two-qubit gate fidelity of 99.9% and ignore every other error. The chance that one step’s 98 CNOTs all succeed is 0.999⁹⁸ ≈ 0.91. For 98,000 CNOTs it is 0.999^98,000 ≈ 10^(−42.6).",
          "So a faithful 50-spin, 1,000-step simulation cannot run on hardware with errors of this size unless the errors are corrected. Short runs of a few steps can be attempted without correction, and their results must be checked against error; the error mitigation methods lesson covers what can be done short of correction."
        ),
        p("Nearest-neighbour structure matters for layout as well. On a chip whose qubits form a line or grid, the circuit above maps with no SWAP gates. When interaction terms couple distant qubits, as in chemistry, routing adds gates."),
      ],
    },
    {
      id: "depth",
      heading: "Gate count versus depth: why the cost is proportional to N",
      blocks: [
        p("Two numbers describe a circuit. The gate count is the total number of operations. The depth is the number of layers when gates on different qubits run at the same time. Run time follows the depth; the chance of an error follows the gate count."),
        example(
          "The depth of one Trotter step does not depend on N",
          "Split the ZZ couplings into even bonds (1–2, 3–4, …) and odd bonds (2–3, 4–5, …). Within a group no two bonds share a qubit, so all can run at once.",
          "One group takes three layers: CNOTs, RZs, CNOTs. Two groups take 6 layers. The RX rotations on all qubits take 1 more. A full step is 7 layers for any N.",
          "For N = 50 and 1,000 steps the depth is 7,000 layers against about 197,000 gates. At an illustrative 1 µs per layer, the run would take 7 ms.",
          "Gate count per step grows as 2(N − 1) CNOTs plus 2N − 1 rotations: 18 and 19 for N = 10, 98 and 99 for N = 50, 198 and 199 for N = 100. That linear growth matches Lloyd’s statement that the steps scale in proportion to N, while the depth stays at 7 per step."
        ),
        p("Large local systems are good targets for exactly this reason: more spins add more gates side by side rather than more layers. Childs et al. give the general version for quasilocal interactions, where the total gate count to simulate n sites for time t grows as (nt)^(1+o(1)), only slightly faster than linear in both."),
      ],
    },
    {
      id: "chemistry",
      heading: "Chemistry: from molecules to qubits",
      blocks: [
        p("The most discussed application is electronic structure: given fixed nuclei, find the energy of the electrons. In second quantisation the Hamiltonian has one-electron terms (an electron moving from orbital q to orbital p) and two-electron terms (a pair of electrons scattering between four orbitals)."),
        ol(
          "Choose a basis of orbitals. Each spatial orbital holds two spin orbitals.",
          "Compute the one- and two-electron integrals classically. McArdle et al. note that the second-quantised Hamiltonian contains up to M⁴ terms for M spin orbitals, falling to O(M³) in a plane-wave basis and O(M²) in a plane-wave dual basis.",
          "Map fermion operators to qubit operators, for example with Jordan–Wigner, which gives a sum of Pauli strings.",
          "Evolve and estimate the energy, by phase estimation or by a variational method such as VQE."
        ),
        p("Seeley, Richard and Love work through the smallest case, molecular hydrogen in a minimal basis: two spatial orbitals, four spin orbitals and therefore four qubits. Their Jordan–Wigner qubit Hamiltonian has 15 Pauli terms including the identity, four of them four-qubit strings of X and Y. They also compile one first-order Trotter step under two mappings and report the gate counts below."),
        table(
          ["H₂, minimal basis (Seeley et al.)", "Jordan–Wigner", "Bravyi–Kitaev"],
          [
            ["Single-qubit gates per Trotter step", "46", "30"],
            ["CNOTs per Trotter step", "36", "44"],
            ["Total gates per step", "82", "74"],
            ["Steps for ±10⁻⁴ hartree, naive ordering", "11 (902 gates)", "11 (814 gates)"],
            ["Steps with Z and XY terms intermixed", "4 (328 gates)", "3 (222 gates)"],
          ],
          "Figures as reported in Table IV and the text of Seeley, Richard and Love (arXiv 1208.5986). The totals are steps × gates per step, which I recomputed. The authors call the Bravyi–Kitaev saving at this size slight."
        ),
        p("Note that term ordering changed the step count by almost a factor of three, so compilation choices matter as much as the mapping, and that four qubits already needed hundreds of gates."),
        h3("Chemical accuracy and what it costs in evolution time"),
        p("McArdle et al. set the target as an energy accuracy of at least 1.6 × 10⁻³ hartree, called chemical accuracy, and tie it to the Eyring equation: at that accuracy, room-temperature reaction rates can be predicted to within about an order of magnitude. Using the CODATA 2018 Hartree energy from NIST, 4.3597 × 10⁻¹⁸ J, that is 6.98 × 10⁻²¹ J per molecule, or 0.0435 eV."),
        p("Why does a target energy set a minimum run time? Phase estimation with m output bits applies controlled-U, controlled-U², …, controlled-U^(2^(m−1)) with U = e^(−iHt₀). The phase E t₀/(2π) is read to 1/2^m, so the energy resolution is ΔE = 2π/(2^m t₀). The controlled evolutions add up to (2^m − 1)t₀, which is about 2^m t₀ = 2π/ΔE. Halving ΔE needs one more bit and doubles the total time."),
        math(["ΔE ≈ 2π / T_total   ⇒   T_total ≈ 2π / ΔE"], "Total coherent evolution time needed by textbook phase estimation to resolve energy ΔE (ħ = 1)."),
        example(
          "How long must the simulated evolution be?",
          "For ΔE = 1.6 × 10⁻³ hartree, in atomic units T ≈ 2π / 0.0016 ≈ 3,927 atomic units of time.",
          "NIST lists the CODATA 2018 atomic unit of time, ħ/E_h, as 2.4189 × 10⁻¹⁷ s. So T ≈ 3,927 × 2.4189 × 10⁻¹⁷ s ≈ 9.5 × 10⁻¹⁴ s, about 95 femtoseconds of simulated time.",
          "That sounds short, but the quantum computer must reproduce those 95 fs step by step, with a step size small compared with the inverse of the largest energy in H. The step count, and so the gate count, then depends on the molecule, the basis and the method.",
          "I give no gate count for a specific large molecule here; the resource estimation and qubitization lessons work through published estimates. The point of the calculation is the chain: accuracy fixes the evolution time, and the evolution time fixes a minimum depth."
        ),
      ],
    },
    {
      id: "fermions",
      heading: "The price of fermions",
      blocks: [
        p("Electrons are fermions: swapping two flips the sign of the wave function, and their operators anticommute. Qubits on different sites commute, so the mapping must build the signs in. In the Jordan–Wigner transformation as Seeley, Richard and Love write it, qubit j stores the occupation of spin orbital j, and the creation operator becomes a†ⱼ = ½(Xⱼ − iYⱼ) times a string of Z operators on every qubit with a lower index. The Z string counts the parity of the occupied orbitals below j, which supplies the sign."),
        p("I checked this in NumPy for five modes: the Jordan–Wigner operators obey the anticommutation relations aᵢa†ⱼ + a†ⱼaᵢ = δᵢⱼ and aᵢaⱼ + aⱼaᵢ = 0 for every pair, and the hopping term a†₁a₅ + a†₅a₁ between modes 1 and 5 equals ½(X Z Z Z X + Y Z Z Z Y), a pair of length-5 Pauli strings."),
        example(
          "What a long string costs",
          "Seeley et al. give the standard circuit for exponentiating a product of Z operators on w qubits: a ladder of CNOTs computes the parity onto one qubit, one RZ rotates it, and the ladder runs back. That is 2(w − 1) CNOTs and one rotation. An X or Y factor adds a basis change before and after.",
          "I checked the w = 5 case numerically: the ladder of 4 CNOTs, an RZ(θ), and the reversed ladder equal e^(−iθ Z⊗Z⊗Z⊗Z⊗Z/2) exactly. That is 8 CNOTs, against 2 for a nearest-neighbour ZZ term.",
          "With 100 spin orbitals, a Jordan–Wigner string can span up to 100 qubits and cost up to 198 CNOTs per Pauli string, and there are up to M⁴ terms.",
          "Seeley et al. state that Jordan–Wigner needs O(n) qubit operations per fermion operator, and that the Bravyi–Kitaev mapping reduces this to O(log n). Their own hydrogen numbers above show that at four qubits the difference is small."
        ),
        callout("The contrast", "A spin chain has short local terms and a depth per step that does not grow with size. A molecule has up to M⁴ terms, many of them long strings. Both are local in Lloyd’s sense, since each term involves at most four particles, but their gate costs differ by orders of magnitude. That gap is why chemistry estimates are so much larger than spin-chain estimates at the same qubit count."),
      ],
    },
    {
      id: "dynamics",
      heading: "A dynamics example: following an observable",
      blocks: [
        p("Take two spins with H = −J Z₁Z₂ − h(X₁ + X₂), J = 1 and h = 0.7, starting in |00⟩. An experiment would read out something like ⟨Z₁⟩ as a function of time. I computed the exact evolution and first-order Trotter with n = 2, 4 and 8 steps for the whole evolution."),
        table(
          ["Time t", "Exact ⟨Z₁⟩", "Trotter n = 2", "n = 4", "n = 8"],
          [
            ["0.5", "0.784", "0.779", "0.783", "0.783"],
            ["1.0", "0.403", "0.361", "0.394", "0.401"],
            ["2.0", "0.242", "0.433", "0.319", "0.262"],
            ["3.0", "−0.504", "0.993", "−0.131", "−0.425"],
          ],
          "Computed in NumPy. The n = 2 value at t = 1 is the circuit widget above."
        ),
        ul(
          "At early times a few steps suffice: at t = 0.5, n = 2 is within 0.005 of the exact value.",
          "At t = 3, n = 2 gives +0.99 where the truth is −0.50: the wrong sign. The step δ = 1.5 is far too large.",
          "Even n = 8 is off by about 0.08 at t = 3. Holding the error fixed needs a step count that grows with time, as the t² in the error estimate says."
        ),
        p("A plot of the n = 2 column would look smooth and physical. Nothing in the output itself warns that it is wrong. The only defences are a trusted reference value or a convergence test: repeat with twice as many steps and see whether the answer moves."),
      ],
    },
    {
      id: "beyond",
      heading: "Beyond Trotter, in brief",
      blocks: [
        p("Product formulas need no ancillas and are easy to compile, but even at high order their step count grows as a power of 1/ε. The qubitization and Hamiltonian simulation lesson covers the alternatives in depth, with worked walk operators and a side-by-side comparison; here is the short version."),
        ul(
          "Low and Chuang’s qubitization approximates e^(−iHt) for a Hamiltonian given as a block of a unitary oracle. Their abstract states a query cost that grows as t plus log(1/ε), described as optimal in all parameters, using at most two extra ancilla qubits.",
          "Berry, Ahokas, Cleve and Sanders show a limit that no method escapes: for sparse Hamiltonians, simulation in time sublinear in t is not possible in general. A long simulated time has to be paid for.",
          "The trade is between simplicity and asymptotics. Qubitization needs ancilla qubits and oracles that load the Hamiltonian, which have their own gate cost; Trotter needs nothing beyond the system qubits but many more steps at high accuracy."
        ),
        callout("Practical reading", "When a paper quotes a gate count for a simulation, check which method it used, which accuracy ε, which evolution time or energy precision, and whether the error bound is rigorous or estimated from small cases. Those four choices can move the count by orders of magnitude."),
      ],
    },
    {
      id: "pipeline",
      heading: "The whole pipeline, and where the cost sits",
      blocks: [
        table(
          ["Stage", "What happens", "Main cost or risk"],
          [
            ["1. Model", "Choose the Hamiltonian, basis and approximations", "A poor model gives a wrong answer however good the computer"],
            ["2. Encode", "Map particles to qubits (one qubit per spin orbital under Jordan–Wigner)", "Qubit count; number and length of Pauli strings"],
            ["3. Prepare", "Create a starting state close to the one wanted", "Hard in the worst case (the ground-state problem is QMA-complete)"],
            ["4. Evolve", "Apply e^(−iHt) by Trotter steps or newer methods", "Gate count, depth and error accumulation"],
            ["5. Read out", "Phase estimation or repeated measurement", "Long coherent circuits, or about 1/ε² shots"],
            ["6. Verify", "Compare with trusted classical results or test convergence", "Hard exactly where the quantum computer is meant to win"],
          ],
          "Where each cost enters. Stages 2, 4 and 5 are quantified in this lesson."
        ),
        p("Row six is the quiet difficulty. A machine built to solve problems classical computers cannot is, by design, hard to check on those problems. In practice confidence comes from smaller instances where classical answers exist, internal consistency checks such as convergence in step count, and agreement between independent methods."),
      ],
    },
    {
      id: "shots",
      heading: "Getting the answer out: measurement and shot noise",
      blocks: [
        p("A simulation does not return the wave function. Each run ends in a measurement that gives one random outcome. An expectation value, such as an energy or a magnetisation, is estimated by repeating the run M times and averaging, and the statistical error of that average falls only as 1/√M."),
        example(
          "How many shots?",
          "An observable with outcomes ±1 has variance at most 1, so after M shots the standard error is at most 1/√M.",
          "For an error of 10⁻² that needs M = 10⁴ shots, for 10⁻³ it needs 10⁶, and for 10⁻⁴ it needs 10⁸.",
          "A molecular energy is a weighted sum of many Pauli terms, and terms that do not commute cannot be measured in the same round, so the total is larger again. Even hydrogen’s 15-term Hamiltonian in Seeley et al. mixes Z-only strings with XY strings, which need different measurement bases.",
          "At an illustrative repetition rate of 1 kHz, 10⁸ shots take 10⁵ s, about 28 hours. At 1 MHz they take 100 s. The repetition rate matters as much as the gate fidelity.",
          "Phase estimation avoids the 1/ε² repetition by reading the energy into a register, at the price of the long coherent evolution computed in the chemistry section."
        ),
      ],
    },
    {
      id: "analog",
      heading: "Digital and analog quantum simulation",
      blocks: [
        p("Everything above is digital simulation: the evolution is compiled into gates. In analog simulation, a controllable quantum system is engineered so that its own Hamiltonian matches the model of interest, and it is left to evolve. Lloyd’s paper already frames a simulator as a device that induces interactions copying those of the target system."),
        p("Bernien and colleagues give a concrete example in Probing many-body dynamics on a 51-atom quantum simulator. They trap rubidium-87 atoms in optical tweezers, assemble defect-free arrays of up to 51 atoms, and drive them towards Rydberg states. The atoms then follow an Ising-type Hamiltonian with van der Waals interactions that fall off as 1/R⁶, and the Rydberg blockade stops nearby atoms from being excited together."),
        ul(
          "They report ordered phases that break Z₂, Z₃ and Z₄ symmetry depending on spacing and detuning, and a correlation length of about 3 sites after sweeping across the Z₂ transition.",
          "They report that the perfect Z₂-ordered state of 51 atoms appeared with probability about 0.11% as measured, or about 0.9% after correcting for detection errors.",
          "After a sudden quench, the crystal oscillated between complementary patterns with a period about 1.38 times the single-atom Rabi period, decaying slowly.",
          "A 51-site two-level system has 2⁵¹ ≈ 2.25 × 10¹⁵ basis states; storing one state vector at 16 bytes per amplitude takes about 36 petabytes (my arithmetic). The authors’ outlook says such simulators can reach sizes modern classical machines cannot simulate, and they note that their own matrix product state calculations matched some higher-order statistics only qualitatively."
        ),
        table(
          ["", "Digital simulation", "Analog simulation (e.g. Rydberg array)"],
          [
            ["Idea", "Compile e^(−iHt) into gates", "Engineer a device whose Hamiltonian is the model"],
            ["Which models", "Any local Hamiltonian (Lloyd)", "Those the device’s physics can realise, here Ising-type with 1/R⁶ coupling"],
            ["Cost driver", "Trotter steps × gates per step", "Calibration of couplings and detunings"],
            ["Errors", "Long runs need error correction, as the gate counts in this lesson show", "Enter the physics directly; the 51-atom paper reports figures with and without correction for detection errors"],
          ],
          "Comparison built from Lloyd’s paper, the Bernien et al. paper and the gate counts in this lesson."
        ),
        p("Whether an analog simulator has answered a question classical methods cannot, and been verified to have done so, must be argued case by case."),
      ],
    },
    {
      id: "advantage",
      heading: "What is established about advantage",
      blocks: [
        p("It helps to split the question into three."),
        ol(
          "Can a quantum computer follow the dynamics of a local system efficiently? Yes: Lloyd proved it, with cost linear in the number of variables and in the simulated time, and Berry et al. showed time cannot be compressed below linear in general.",
          "Does this beat the best classical method on a problem people care about? For ground-state energies in chemistry, Lee and 17 co-authors (among them Babbush, Preskill and Chan) examined the case and concluded, in their abstract, that evidence for an exponential quantum advantage across chemical space has yet to be found. They add that quantum computers may still be useful for chemistry, but exponential speed-ups should not be assumed to be generally available for this problem.",
          "How large a machine does it take? That depends on resource estimates, which depend on the method, the accuracy and the error-correction overhead; the resource estimation lesson works through them."
        ),
        callout("A careful summary", "Quantum simulation is the application where quantum computers are most clearly natural, because the hard classical object, a state of 2ⁿ amplitudes, is exactly what a quantum device holds. The practical question, for which systems, at which accuracy, on which hardware and against which improved classical method, is open, and a large group of chemists and quantum algorithm researchers says so in print."),
        p("A sound habit when a simulation result is announced is to look for five things: the system size, the accuracy compared with a trusted classical value, whether the classical comparison used the strongest methods available, how many Trotter steps or what circuit depth was run, and whether error correction or only mitigation was used."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Quantum computers will simulate any molecule exactly", "They can follow local dynamics efficiently, but cost depends on the molecule, the basis, the accuracy and the overheads, and ground states are hard in the worst case."],
            ["Fine enough Trotter steps make the result exact for free", "Error falls as 1/n or 1/n², but every step costs gates, and on noisy hardware gate errors grow with the number of steps."],
            ["Simulation is easy because quantum computers are quantum", "Lloyd’s gain comes from locality; for an arbitrary unitary his paper notes both approaches need about m² operations."],
            ["Lloyd’s theorem solves ground-state problems", "It covers time evolution. The 2-local Hamiltonian problem is QMA-complete (Kempe, Kitaev and Regev)."],
            ["The output of a simulation is the wave function", "You get measurement samples, and estimating an average to precision ε takes about 1/ε² shots."],
            ["A plausible-looking curve means an accurate simulation", "The n = 2 column of the dynamics table looks physical and has the wrong sign at t = 3. Check convergence."],
            ["Classical methods cannot compete", "Coupled cluster, tensor networks and other methods are strong, and Lee et al. found no evidence yet of exponential advantage across chemical space for ground-state energies."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["How much memory does an exact state of 45 spins need at 16 bytes per amplitude?", "2⁴⁵ × 16 = 2⁴⁹ bytes ≈ 5.6 × 10¹⁴ bytes, about 563 terabytes. It sits between the 40-spin figure (17.6 TB) and the 50-spin figure (18 PB): 32 times the first and 1/32 of the second."],
          ["If A and B commute, what is the first-order Trotter error for any n?", "Zero. The δ² term is proportional to [A, B], and all higher terms are nested commutators, so e^(−i(A+B)t) = (e^(−iAt/n) e^(−iBt/n))ⁿ exactly."],
          ["For A = X and B = Y on one qubit, what is the predicted one-step first-order error for δ = 0.1?", "[X, Y] = 2iZ, whose norm is 2, so the leading error is (δ²/2) × 2 = δ² = 0.01. It has the same size as the X, Z case because the commutator has the same norm."],
          ["A first-order Trotter error is 0.04 with n = 20 steps. Estimate it with n = 80. And for a second-order formula with the same starting error?", "First order scales as 1/n: 0.04/4 = 0.01. Second order scales as 1/n²: 0.04/16 = 0.0025."],
          ["With the same H and accuracy, the simulated time doubles from t to 2t. How must the step count change?", "The first-order estimate is t²‖[A, B]‖/(2n). Doubling t multiplies t² by 4, so n must grow 4-fold to keep the error fixed. For second order the error scales as t³/n², so n grows by 2^(3/2) ≈ 2.8, matching the t^(1+1/p) rule with p = 2."],
          ["How many stages does a sixth-order Suzuki formula have, by the 2 · 5^(k−1) rule?", "Sixth order is 2k = 6, so k = 3 and the count is 2 × 5² = 50 stages per step, against 2 for second order and 10 for fourth."],
          ["Count CNOTs and single-qubit rotations per Trotter step for a 20-spin transverse-field Ising chain. With 500 steps and an illustrative CNOT fidelity of 99.9%, what is the chance of no CNOT error?", "Per step 2 × 19 = 38 CNOTs and 19 + 20 = 39 rotations. Over 500 steps that is 19,000 CNOTs, and 0.999^19,000 = e^(−19.0) ≈ 5.5 × 10⁻⁹. Not feasible without error correction."],
          ["What is the depth of one Trotter step for that 20-spin chain, and why does it not depend on N?", "7 layers: 3 for even-bond ZZ rotations, 3 for odd-bond ZZ rotations, 1 for the RX layer. Bonds in each group share no qubits, so adding spins adds gates side by side rather than layers."],
          ["Using Jordan–Wigner, how many CNOTs does the standard circuit need to exponentiate one Pauli string spanning orbitals 3 to 10?", "The string covers w = 8 qubits, so 2(w − 1) = 14 CNOTs, plus basis changes for the X or Y factors at its two ends. A nearest-neighbour ZZ term needs 2."],
          ["Chemical accuracy is 1.6 × 10⁻³ hartree. Suppose you settle for ten times looser precision. How long must phase estimation evolve, in atomic units and femtoseconds?", "ΔE = 0.016 hartree gives T ≈ 2π/0.016 ≈ 393 atomic units. At 2.4189 × 10⁻¹⁷ s each, that is about 9.5 × 10⁻¹⁵ s, or 9.5 fs, ten times less than at chemical accuracy."],
          ["How many shots estimate a ±1 observable to ±0.01, and how long does that take at an illustrative 1 kHz repetition rate?", "At most 1/0.01² = 10,000 shots, which at 1,000 shots per second takes 10 s. Each further factor of 10 in precision costs 100 times more."],
          ["Why does Lloyd’s theorem not make molecular ground-state energies easy, and what did Lee et al. conclude about exponential advantage there?", "Lloyd’s theorem covers time evolution under local Hamiltonians; preparing a state close to the ground state is a separate problem, and the 2-local Hamiltonian problem is QMA-complete. Lee et al. concluded that evidence for exponential quantum advantage in ground-state energy estimation across chemical space has yet to be found."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Universal Quantum Simulators", url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf", publisher: "S. Lloyd, Science (1996)", note: "Opened 22 December 2026 (full text PDF). Checked: the abstract’s statement that Feynman’s 1982 conjecture about simulating local quantum systems is correct; the list of local systems (gases, Ising and Heisenberg spins, strong and weak interactions, lattice gauge theories) and the Hubbard model with two qubits per site; open systems needing finite environment correlation lengths and a finite-order quantum Markov process (footnote); steps proportional to N against exponential classically; time proportional to the simulated time; the 40-spin, about 2⁴⁰ ≈ 10¹² numbers example; order m² operations for arbitrary unitaries either way; evolution in small time slices; a simulator inducing interactions that copy the target’s." },
    { title: "Theory of Trotter Error with Commutator Scaling", url: "https://arxiv.org/pdf/1912.08854.pdf", publisher: "A. M. Childs, Y. Su, M. C. Tran, N. Wiebe, S. Zhu, arXiv:1912.08854", note: "Opened 22 December 2026 (full text PDF, first 100,000 characters). Checked: the definitions of S₁ and the symmetric S₂; Suzuki’s recursion for S₂ₖ with 2 · 5^(k−1) stages; the O(‖[B, A]‖t²) one-step error for two summands (Section 3.1); Eq. 16 (O(t^(p+1)) per step for order p); Corollary 12 (r = O(α_comm^(1/p) t^(1+1/p)/ε^(1/p))); gate complexity (nt)^(1+o(1)) for quasilocal interactions; the statement that product formulas need no ancilla qubits; the applications listed in the abstract including the transverse-field Ising model." },
    { title: "The Complexity of the Local Hamiltonian Problem", url: "https://arxiv.org/abs/quant-ph/0406180", publisher: "J. Kempe, A. Kitaev, O. Regev, arXiv:quant-ph/0406180", note: "Opened 22 December 2026 (abstract page). Checked: the 2-local Hamiltonian problem shown QMA-complete, the 3-local case noted as known, QMA described as the quantum analogue of NP, two proofs (one by perturbation theory), and 2-local adiabatic computation shown equivalent to standard quantum computation." },
    { title: "Efficient quantum algorithms for simulating sparse Hamiltonians", url: "https://arxiv.org/abs/quant-ph/0508139", publisher: "D. W. Berry, G. Ahokas, R. Cleve, B. C. Sanders, arXiv:quant-ph/0508139, Communications in Mathematical Physics 270, 359 (2007)", note: "Opened 22 December 2026 (abstract page). Checked: an algorithm for sparse Hamiltonians on n qubits using O((log* n) t^(1+1/2k)) accesses to H, and the abstract’s statement that the temporal scaling cannot be significantly improved because sublinear time scaling is not possible." },
    { title: "Hamiltonian Simulation by Qubitization", url: "https://arxiv.org/abs/1610.06546", publisher: "G. H. Low, I. L. Chuang, arXiv:1610.06546, DOI 10.22331/q-2019-07-12-163", note: "Opened 22 December 2026 (abstract page). Checked: e^(−iHt) approximated for H given as the projection of a unitary oracle, query cost growing as t plus log(1/ε), described as optimal in all parameters, with at most two additional ancilla qubits." },
    { title: "The Bravyi–Kitaev transformation for quantum computation of electronic structure", url: "https://arxiv.org/pdf/1208.5986.pdf", publisher: "J. T. Seeley, M. J. Richard, P. J. Love, arXiv:1208.5986", note: "Opened 22 December 2026 (full text PDF). Checked: O(n) qubit operations per fermion operator for Jordan–Wigner against O(log n) for Bravyi–Kitaev (abstract); one qubit per spin orbital and the Z-string form of a†ⱼ (Eq. 12); H₂ in a minimal basis with four spin orbitals and four qubits; 15-term qubit Hamiltonians (Eqs. 79 and 80), four JW terms being four-qubit XY strings; Table IV gate counts per Trotter step (JW 46 single-qubit and 36 CNOT, BK 30 and 44); step counts 11 and 11, then 4 and 3 with intermixed ordering, for ±10⁻⁴ precision; the authors calling the BK saving slight; the 2(n − 1) CNOT circuit for a Z string." },
    { title: "Quantum computational chemistry", url: "https://arxiv.org/pdf/1808.10402v3", publisher: "S. McArdle, S. Endo, A. Aspuru-Guzik, S. C. Benjamin, X. Yuan, arXiv:1808.10402v3", note: "Opened 22 December 2026 (full text PDF, first 100,000 characters, up to Section IV). Checked: chemical accuracy as 1.6 × 10⁻³ hartree and its link to the Eyring equation (Sec. III.A); up to M⁴ Hamiltonian terms, O(M³) for plane waves and O(M²) for the plane-wave dual basis; Hartree–Fock neglecting correlation; the exponential number of determinants in full configuration interaction; CCSD(T) scaling about O(M⁷) and doing poorly on multireference states." },
    { title: "CODATA Internationally recommended 2018 values of the fundamental physical constants: non-SI units", url: "https://physics.nist.gov/cuu/pdf/nonsi_2018.pdf", publisher: "NIST Physical Measurement Laboratory", note: "Opened 22 December 2026. Checked: atomic unit of time ħ/E_h = 2.418 884 326 5857(47) × 10⁻¹⁷ s and Hartree energy E_h = 4.359 744 722 2071(85) × 10⁻¹⁸ J." },
    { title: "Probing many-body dynamics on a 51-atom quantum simulator", url: "https://arxiv.org/pdf/1707.04344", publisher: "H. Bernien, S. Schwartz, A. Keesling, et al. (M. D. Lukin group), arXiv:1707.04344v2", note: "Opened 22 December 2026 (full text PDF). Checked: rubidium-87 atoms in optical tweezers assembled into defect-free arrays of up to 51 atoms; Ising-type Hamiltonian with 1/R⁶ van der Waals interactions and Rydberg blockade; Z₂, Z₃ and Z₄ ordered phases; correlation length about 3 sites; perfect 51-atom Z₂ state at about 0.11% measured, about 0.9% after detection correction; quench oscillations with period about 1.38 single-atom Rabi periods; the outlook on sizes beyond classical simulation and the qualitative-only MPS agreement for some statistics." },
    { title: "Is there evidence for exponential quantum advantage in quantum chemistry?", url: "https://arxiv.org/abs/2208.02199", publisher: "S. Lee, J. Lee, H. Zhai, et al. (18 authors including R. Babbush, J. Preskill, G. K.-L. Chan), arXiv:2208.02199, Nature Communications 14, 1952 (2023)", note: "Opened 22 December 2026 (abstract page). Checked: the focus on ground-state energy estimation; the conclusion that evidence for exponential advantage across chemical space has yet to be found; the statement that quantum computers may still be useful for chemistry but exponential speed-ups should not be assumed to be generally available; author list and journal reference." },
  ],
};
