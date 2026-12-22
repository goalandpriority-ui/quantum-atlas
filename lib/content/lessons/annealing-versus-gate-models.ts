import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

// Widget: three Trotter steps of H(s) = −(1 − s)(X0 + X1) + s(Z0Z1 + 0.5 Z0), total time T = 3, step Δt = 1,
// midpoints s = 1/6, 1/2, 5/6. ZZ angle 2Δt·s, field angle 2Δt·s·0.5, mixer angle −2Δt(1 − s).
const S1 = 1 / 6;
const S2 = 1 / 2;
const S3 = 5 / 6;

export const annealingVersusGateModelsLesson: Lesson = {
  slug: "annealing-versus-gate-models",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Annealing versus Gate Models",
  seoTitle: "Quantum Annealing vs Gate-Based Quantum Computing: Ising and QUBO Conversion, Annealing Schedules, Stoquastic Hamiltonians, Minor Embedding, Trotterised Annealing, QAOA and the Speed-Up Debate",
  description:
    "A practical comparison of quantum annealers and gate-based quantum computers: writing a problem as an Ising model or a QUBO and converting between them (a weighted three-vertex Max-Cut checked for all 8 assignments), the transverse-field schedule A(s), B(s), a NumPy simulation of a three-spin anneal at different run times, why a stoquastic annealer is not a universal computer while adiabatic computation in general is, minor embedding and chain strength with a four-qubit worked case, annealing rewritten as a gate circuit and its p-layer cousin QAOA, and what the benchmarking papers from Rønnow et al. to King et al. actually claim.",
  intro: [
    "Two kinds of machine are sold as quantum computers, and they are asked to do different things. A gate-based machine runs a circuit: a list of one- and two-qubit operations chosen by a programmer, followed by measurement. A quantum annealer takes a list of numbers, the fields and couplings of an Ising energy function, sweeps a physical Hamiltonian from a simple starting form towards that energy function, and returns low-energy bit strings. The first is general purpose in principle. The second is built for one family of problems.",
    "This lesson compares the two with small exact cases checked in NumPy: one optimisation problem converted into the form each machine wants, a simulated three-spin anneal, an embedding into a graph with missing connections, and the anneal rewritten as a gate circuit, which is the Quantum Approximate Optimization Algorithm with fixed angles.",
    "The adiabatic theorem and the energy gap are covered in the adiabatic quantum computing lesson, and the QAOA optimisation loop in its own lesson; this page does not repeat them. Device figures here come from the D-Wave documentation pages I opened and are the company’s published values; benchmark results are the reported values and claims of the papers’ authors, at the date of each paper.",
  ],
  youWillLearn: [
    "How to write an optimisation problem as an Ising energy or a QUBO, and convert either form into the other with x = (1 − s)/2.",
    "What the annealing Hamiltonian −A(s)/2 ΣX + B(s)/2 H_P means, and how run time affects a simulated three-spin anneal.",
    "Why a standard annealer’s stoquastic Hamiltonians keep it from being universal, although adiabatic computation in general is equivalent to circuits.",
    "How minor embedding uses chains of physical qubits, how strong a chain must be in a worked four-qubit case, and how many qubits a large clique costs on a Pegasus graph.",
    "How annealing becomes a gate circuit by Trotterisation, how many steps it needs, and why QAOA is its p-layer cousin.",
    "What the main benchmarking papers measured and claimed, and why speed-up claims for annealers are still argued over.",
  ],
  prerequisites: [
    { slug: "adiabatic-quantum-computing", title: "Adiabatic Quantum Computing" },
    { slug: "qaoa-quantum-approximate-optimization", title: "QAOA: Quantum Approximate Optimization" },
  ],
  next: [
    { slug: "variational-circuit-expressivity", title: "Variational Circuit Expressivity" },
    { slug: "resource-estimation", title: "Resource Estimation" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every energy table, conversion, gap, simulated probability, Trotter result, QAOA value, embedding threshold and qubit count was checked by direct computation in NumPy 2.5.3. The circuit widget is a QuantumAtlas simulation. Each reference below was opened on 22 December 2026, and its note says what was checked there. Device figures are D-Wave’s published values and benchmark results are the authors’ reported values, each at the date of its source.",
  sections: [
    {
      id: "two-machines",
      heading: "Two machines, two kinds of input",
      blocks: [
        p("Start with what you hand each machine. To a gate-based computer you hand a circuit: a sequence of gates such as H, CX and RZ(θ), each acting on one or two named qubits, and a list of qubits to measure. The program can do anything a quantum computer can do, because a small fixed gate set is universal, and the result is a histogram of measured bit strings whose meaning depends entirely on the algorithm."),
        p("To a quantum annealer you hand an energy function. In the D-Wave documentation the problem part of the hardware Hamiltonian is written with a field hᵢ on each qubit and a coupling Jᵢⱼ on each connected pair, and nonzero hᵢ and Jᵢⱼ are limited to the qubits and couplers that exist in the processor’s graph. You also choose an annealing time and a number of reads, and get back one bit string per read, each with its energy."),
        table(
          ["", "Gate-based computer", "Quantum annealer"],
          [
            ["What you send", "A circuit of gates and measurements", "Fields hᵢ, couplings Jᵢⱼ, anneal time, number of reads"],
            ["What runs", "Discrete pulses that implement each gate", "One continuous sweep of a physical Hamiltonian"],
            ["What comes back", "Bit strings; meaning set by the algorithm", "Bit strings with their energies; low energy is the goal"],
            ["Typical question", "Any problem with a quantum algorithm", "Find low-energy states of an Ising model"],
          ],
          "The working difference between the two models, as seen by a user.",
        ),
        callout("A word on names", "Adiabatic quantum computation is the idealised model: a closed system swept slowly enough to stay in its ground state, with any Hamiltonian. Quantum annealing is what real hardware does: a fixed family of Hamiltonians, finite temperature and no ground-state guarantee."),
      ],
    },
    {
      id: "ising-qubo",
      heading: "Ising and QUBO: one problem, two spellings",
      blocks: [
        p("Annealers and QAOA take problems in one of two equivalent forms: the Ising energy E(s) = Σ hᵢsᵢ + Σ Jᵢⱼsᵢsⱼ over spins sᵢ = ±1, or the QUBO (quadratic unconstrained binary optimisation) cost f(x) = Σ aᵢxᵢ + Σ Qᵢⱼxᵢxⱼ over bits xᵢ = 0 or 1. The substitution x = (1 − s)/2, or s = 1 − 2x, turns either into the other."),
        math([
          "xᵢ = (1 − sᵢ)/2        xᵢxⱼ = (1 − sᵢ − sⱼ + sᵢsⱼ)/4",
          "QUBO → Ising:   Jᵢⱼ = Qᵢⱼ/4,   hᵢ = −aᵢ/2 − Σⱼ Qᵢⱼ/4,   constant = Σ aᵢ/2 + Σ Qᵢⱼ/4",
          "Ising → QUBO:   Qᵢⱼ = 4Jᵢⱼ,   aᵢ = −2hᵢ − 2Σⱼ Jᵢⱼ,   constant = Σ hᵢ + Σ Jᵢⱼ",
        ], "The conversion rules. Sums over j run over the pairs that contain i. The constant does not change which assignment is best, but you need it to compare energies exactly."),
        h3("Worked case: a weighted Max-Cut on three vertices"),
        p("Max-Cut asks you to split the vertices of a weighted graph into two groups so that the total weight of edges crossing between the groups is as large as possible. Take three vertices with edge weights w₁₂ = 3, w₁₃ = 2 and w₂₃ = 1, total 6. Unlike the unweighted triangle of the adiabatic lesson, the best cut here is unique up to swapping the two groups."),
        example(
          "Writing the QUBO",
          "An edge (i, j) is cut when xᵢ ≠ xⱼ, and xᵢ + xⱼ − 2xᵢxⱼ is 1 exactly then and 0 otherwise. So the cut weight is C(x) = Σ wᵢⱼ(xᵢ + xⱼ − 2xᵢxⱼ).",
          "Annealers minimise, so set f(x) = −C(x). Collecting terms: a₁ = −(3 + 2) = −5, a₂ = −(3 + 1) = −4, a₃ = −(2 + 1) = −3, and the quadratic terms are Q₁₂ = 6, Q₁₃ = 4, Q₂₃ = 2.",
          "So f(x) = −5x₁ − 4x₂ − 3x₃ + 6x₁x₂ + 4x₁x₃ + 2x₂x₃.",
          "Check one assignment: x = (1, 0, 0) puts vertex 1 alone, cutting edges 1–2 and 1–3 for a weight of 5. f = −5 + 0 + 0 + 0 = −5. Correct.",
        ),
        example(
          "QUBO to Ising",
          "Couplings: J₁₂ = 6/4 = 1.5, J₁₃ = 4/4 = 1, J₂₃ = 2/4 = 0.5. All positive: each prefers opposite spins, as a cut edge needs.",
          "Fields: h₁ = −(−5)/2 − (6 + 4)/4 = 2.5 − 2.5 = 0. Likewise h₂ = 2 − 2 = 0 and h₃ = 1.5 − 1.5 = 0. A pure Max-Cut has no fields, because flipping every spin leaves the cut unchanged.",
          "Constant: (−5 − 4 − 3)/2 + (6 + 4 + 2)/4 = −6 + 3 = −3.",
          "So f = 1.5 s₁s₂ + 1.0 s₁s₃ + 0.5 s₂s₃ − 3. Each edge contributes +wᵢⱼ/2 when uncut and −wᵢⱼ/2 when cut, so the Ising energy is E = 6/2 − C = 3 − C, and f = E − 3 = −C, as it should be.",
        ),
        table(
          ["x₁x₂x₃", "s₁s₂s₃", "Cut weight C", "QUBO f(x)", "Ising E(s)", "E − 3"],
          [
            ["000", "+ + +", "0", "0", "3", "0"],
            ["001", "+ + −", "3", "−3", "0", "−3"],
            ["010", "+ − +", "4", "−4", "−1", "−4"],
            ["011", "+ − −", "5", "−5", "−2", "−5"],
            ["100", "− + +", "5", "−5", "−2", "−5"],
            ["101", "− + −", "4", "−4", "−1", "−4"],
            ["110", "− − +", "3", "−3", "0", "−3"],
            ["111", "− − −", "0", "0", "3", "0"],
          ],
          "All eight assignments of the weighted three-vertex Max-Cut. The QUBO value equals the Ising energy plus the constant −3 in every row. QuantumAtlas calculation in NumPy.",
        ),
        p("The ground states are x = 011 and 100, the two labellings of the same cut {1} against {2, 3}. The Ising energy levels are −2, −1, 0 and 3, each level holding two mirror-image assignments."),
        example(
          "Ising back to QUBO, with a field",
          "Add a small field to break the mirror symmetry: E = 1.5 s₁s₂ + s₁s₃ + 0.5 s₂s₃ + 0.25 s₁. Now apply s = 1 − 2x.",
          "Q₁₂ = 4 × 1.5 = 6, Q₁₃ = 4, Q₂₃ = 2, the same as before.",
          "a₁ = −2(0.25) − 2(1.5 + 1) = −5.5, a₂ = −2(1.5 + 0.5) = −4, a₃ = −2(1 + 0.5) = −3. Constant = 0.25 + 3 = 3.25.",
          "Check x = 100 (s = −, +, +): Ising E = −1.5 − 1 + 0.5 − 0.25 = −2.25, and QUBO −5.5 + 3.25 = −2.25. All eight rows agree in NumPy, and the field makes 100 the unique ground state.",
        ),
      ],
    },
    {
      id: "schedule",
      heading: "The annealing Hamiltonian and its schedule",
      blocks: [
        p("The D-Wave documentation writes the Hamiltonian of its processors as a transverse-field term plus the problem term, each with its own time-dependent energy scale. The variable s is the normalised anneal fraction, running from 0 at the start to 1 at the end of an anneal of length t_f."),
        math([
          "H(s) = −(A(s)/2) Σᵢ Xᵢ  +  (B(s)/2) ( Σᵢ hᵢZᵢ + Σᵢ<ⱼ JᵢⱼZᵢZⱼ )",
          "s = t / t_f,   0 ≤ s ≤ 1",
          "s = 0:  A ≫ B,  ground state |+⟩⊗ⁿ (every bit string equally likely)",
          "s = 1:  A ≪ B,  ground state = lowest-energy assignment of the Ising problem",
        ], "The form given in the D-Wave documentation, written with Pauli X and Z. A(s) is the tunnelling energy, B(s) the energy scale of the problem."),
        p("The documentation describes A(s) as the transverse or tunnelling energy and B(s) as the energy applied to the problem; A dominates at s = 0 and B at the end, when the qubits have become classical. It also says that in the standard protocol B(s) grows quadratically, gives the point where A and B are equal, the quantum critical point, as about 1.391 GHz for its Advantage systems in the plotted data, and shows a standard 20 µs anneal and a fast-anneal mode that finishes in nanoseconds, with 7 ns as an example. These are the company’s published values for its devices; the curves differ between processors."),
        p("For calculations on this page I use a model schedule, not the hardware curves: A(s) = 2(1 − s) and B(s) = 2s in some energy unit E₀. Then H(s) = −(1 − s)ΣXᵢ + s·H_P, with H_P = Σ hᵢZᵢ + Σ JᵢⱼZᵢZⱼ. Time is measured in units of ħ/E₀. If E₀ were h × 1 GHz, one time unit would be 1/(2π × 10⁹) s ≈ 0.159 ns. The linear model is only an illustration."),
        diagram("adiabatic-levels", "Recap from the adiabatic lesson: the two energy levels of the one-qubit Hamiltonian H(s) = −(1 − s)X − sZ, plotted against s, with the minimum gap 1.414 at s = 0.5. The start Hamiltonian −X has ground state |+⟩ and the end Hamiltonian −Z has ground state |0⟩. A many-spin anneal has many more levels, and what matters is the gap above the ground level."),
        p("Besides the annealing time, the documentation describes piecewise-linear schedules that can pause at a fixed s or quench (end abruptly) partway, and reverse annealing, which starts from a chosen classical state at s = 1, moves back towards smaller s and returns, to search near a known good answer. Each job returns many reads: an annealer is a sampler, and one read is one bit string."),
      ],
    },
    {
      id: "simulate",
      heading: "Simulating a three-spin anneal",
      blocks: [
        p("Take the Ising form of the weighted Max-Cut, H_P = 1.5 Z₁Z₂ + 1.0 Z₁Z₃ + 0.5 Z₂Z₃, with the model schedule H(s) = −(1 − s)(X₁ + X₂ + X₃) + s·H_P. The state starts as |+++⟩, the ground state at s = 0. I integrated the Schrödinger equation in NumPy with 4,000 small exact steps for each total time T and recorded the probability of ending in the ground space, the two optimal cuts 011 and 100."),
        table(
          ["Total time T (units of ħ/E₀)", "P(ending in an optimal cut)"],
          [
            ["0 (sudden)", "0.2500"],
            ["0.5", "0.2889"],
            ["1", "0.3793"],
            ["2", "0.5565"],
            ["3", "0.6737"],
            ["5", "0.7942"],
            ["10", "0.9509"],
            ["20", "0.9980"],
            ["50", "0.9996"],
          ],
          "Closed-system anneal of three spins with a linear schedule. At T = 0 the state is still |+++⟩, which gives each of the 8 strings probability 1/8, so the two optimal cuts have 2/8 = 0.25. QuantumAtlas simulation in NumPy.",
        ),
        example(
          "Reading the gap off the same model",
          "The Hamiltonian and the start state are both unchanged by flipping every spin (the operator X₁X₂X₃), so the evolution stays in the flip-symmetric half of the state space.",
          "At s = 1 the two optimal cuts tie, so the full gap closes at the very end. That does not matter: the symmetric combination of 011 and 100 is the ground state of the symmetric half, the only half the evolution can reach.",
          "Inside the symmetric half the gap above the ground state has its minimum, 0.904, at s ≈ 0.84. This is the gap that sets the time scale.",
          "The rule of thumb from the adiabatic lesson, a run time of order 1/g², gives 1/0.904² ≈ 1.2. The table shows that T must be several times that, about 10, before the success probability passes 0.95. The rule gives the scaling, not the constant.",
        ),
        p("If E₀ = h × 1 GHz, the run times T = 10 and T = 20 correspond to about 1.6 ns and 3.2 ns. That is the order of the nanosecond fast anneals in the D-Wave documentation, and far shorter than its 20 µs standard example. The comparison is loose, because the real A(s) and B(s) are neither linear nor equal in size."),
        callout("What this simulation leaves out", "It is a closed system at zero temperature. A real annealer couples to its environment, sits at a finite temperature, and has control errors in h and J. Those effects can lower the success probability or, by relaxation towards low energy, sometimes raise it. The table is only the ideal baseline."),
      ],
    },
    {
      id: "stoquastic",
      heading: "Why an annealer is not a universal quantum computer",
      blocks: [
        p("Aharonov, van Dam, Kempe, Landau, Lloyd and Regev showed in 2004 that any quantum algorithm can be simulated efficiently by an adiabatic process, so adiabatic computation and the circuit model are polynomially equivalent; their abstract adds that the result extends to particles on a two-dimensional grid with nearest-neighbour interactions. It is tempting to conclude that an annealer is therefore a universal quantum computer. It is not, and the reason is the kind of Hamiltonian it can apply."),
        p("Bravyi, DiVincenzo, Oliveira and Terhal call a Hamiltonian stoquastic when all its off-diagonal matrix elements in the standard basis are real and non-positive. Look at the annealing Hamiltonian in the computational basis. The problem part, built from Z and ZZ, is diagonal. The only off-diagonal entries come from −(A/2)Σ Xᵢ, and each is −A/2, which is zero or negative. So every Hamiltonian along a standard anneal is stoquastic."),
        example(
          "Checking the three-spin Hamiltonian",
          "I built the 8 × 8 matrix of H(s) = −(1 − s)ΣXᵢ + s·H_P for the weighted Max-Cut at s = 0, 0.3, 0.7 and 1.",
          "The largest off-diagonal entry was 0 every time, and the most negative was −1, −0.7, −0.3 and 0 respectively, which is −(1 − s). No imaginary parts.",
          "Now add a term +0.8 X₁X₂ to a two-spin version. Its matrix has off-diagonal entries of +0.8, so it is no longer stoquastic. With −0.8 X₁X₂ instead, the largest off-diagonal entry is 0 again and the Hamiltonian stays stoquastic.",
        ),
        p("Why does the sign matter? For a stoquastic Hamiltonian, the Perron–Frobenius theorem says the ground state can be chosen with all amplitudes real and non-negative, like a probability distribution. In the three-spin model the ground state at s = 0.5 has amplitudes 0.174, 0.287, 0.366 and 0.504 (each appearing twice, for a string and its mirror), all positive, and the same holds at s = 0.2 and 0.8. A ground state that looks like a probability distribution is the kind of object classical Monte Carlo methods are built to sample."),
        p("Bravyi and colleagues place the ground-energy problem for stoquastic local Hamiltonians in the class AM, show that even the two-local case is MA-hard, and, the key line here, show that any problem solvable by adiabatic computation with stoquastic Hamiltonians lies in PostBPP, a classical complexity class with post-selection. That class is not believed to contain all of quantum computation, so stoquastic adiabatic computation is not expected to be universal. A non-universal device can still beat a particular classical method on a particular problem; that is an empirical question, taken up below."),
        table(
          ["Model", "Hamiltonians allowed", "Power, as far as is known"],
          [
            ["Circuit model", "Any sequence of gates from a universal set", "Universal (BQP)"],
            ["Adiabatic computation, general", "Local Hamiltonians including non-stoquastic terms", "Polynomially equivalent to circuits (Aharonov and colleagues)"],
            ["Adiabatic computation, stoquastic", "Real, non-positive off-diagonals only", "Contained in PostBPP (Bravyi and colleagues); not believed universal"],
            ["Annealing hardware", "Transverse field plus Ising problem, finite temperature, no ground-state guarantee", "A heuristic sampler; speed-up questions are open"],
          ],
          "How the theoretical results line up. The last row is a description of the hardware model, not a theorem.",
        ),
      ],
    },
    {
      id: "embedding",
      heading: "Minor embedding: when the graph you have is not the graph you need",
      blocks: [
        p("A problem’s couplings form a graph, and the processor’s couplers form another, fixed in the chip; the problem fits directly only if its graph is a subgraph of the chip’s. The D-Wave topology documentation gives the degree, the number of qubits each qubit couples to, as 15 for Pegasus and 20 for Zephyr. It states that each Advantage processor is fabricated with 5,640 qubits and 40,484 couplers in a Pegasus topology, that calibrated systems typically have more than 97% of fabricated qubits in their working graphs, and that the native cliques are K₄ and K₆,₆ for Pegasus and K₄ and K₈,₈ for Zephyr. These are the company’s figures."),
        p("When a problem needs a coupling the chip does not have, several physical qubits are tied together to act as one variable. The D-Wave embedding guide calls such a set a chain and enforces equality inside it with a ferromagnetic penalty −M qᵢ⁽ʲ⁾qᵢ⁽ʲ′⁾ of weight M > 0 between neighbouring members. This is minor embedding: the problem graph becomes a minor of the hardware graph, each variable a connected group of qubits."),
        h3("Worked case: a triangle on a square"),
        p("Suppose the hardware were just four qubits in a ring, q₁–q₂–q₃–q₄–q₁. A ring of four is bipartite, so it contains no triangle, and the weighted Max-Cut triangle cannot be placed directly. Embed it with one chain: vertex 1 on q₁, vertex 2 on q₂, vertex 3 on the chain {q₃, q₄}. Then the edge 1–2 uses coupler q₁q₂ (J = 1.5), the edge 2–3 uses q₂q₃ (J = 0.5), the edge 1–3 uses q₄q₁ (J = 1.0), and the coupler q₃q₄ carries the chain penalty −M."),
        math([
          "H_phys = 1.5 s₁s₂ + 0.5 s₂s₃ + 1.0 s₁s₄ − M s₃s₄",
          "chain intact (s₃ = s₄):   H_phys = E_logical − M,     lowest = −2 − M",
          "chain broken (s₃ ≠ s₄):   lowest = −3 + M",
          "chain holds in the ground state when −2 − M < −3 + M,  that is  M > 0.5",
        ], "Energies of the embedded problem. I enumerated all 16 physical states for M from 0.25 to 2."),
        p("Why is the broken chain so tempting? The logical triangle is frustrated: no assignment satisfies all three couplings, and the best has energy −2. Split vertex 3 into two independent halves and the four couplings form a ring, which is not frustrated: every coupling can be satisfied at once, for −1.5 − 0.5 − 1.0 = −3. The chain penalty must cost more than the frustration it removes, here 1, which is 2M > 1."),
        table(
          ["Chain strength M", "Lowest energy, chain intact", "Lowest energy, chain broken", "What the ground state is"],
          [
            ["0.25", "−2.25", "−2.75", "Broken chain; not a valid answer"],
            ["0.5", "−2.5", "−2.5", "Tie: two broken and two valid states"],
            ["0.75", "−2.75", "−2.25", "The two optimal cuts, chain intact"],
            ["1.0", "−3.0", "−2.0", "The two optimal cuts, chain intact"],
            ["2.0", "−4.0", "−1.0", "The two optimal cuts, chain intact"],
          ],
          "The embedded triangle for five chain strengths. Above M = 0.5 the physical ground states are exactly the logical optimum, 011 and 100. QuantumAtlas calculation in NumPy.",
        ),
        p("The D-Wave guide gives the practical version of the same trade-off: set the chain strength slightly above the minimum that keeps low-energy states from breaking chains, because a chain that is too strong uses up the limited range of the couplers and squeezes the problem’s own h and J into a smaller part of it. In its worked example a strength of 1, equal to the largest bias, broke many chains, while doubling the default distorted the problem."),
        h3("What a clique costs"),
        p("The worst case is a problem where every variable couples to every other, the complete graph Kₙ. The embedding guide states that the largest complete graph that is a minor of an M × N × L Chimera graph has 1 + L·min(M, N) vertices, which for the 16 × 16 Chimera of the earlier 2000Q (L = 4) is 65 vertices on up to 2 × 16 × 16 × 4 = 2,048 qubits. For a Pegasus graph with 100% yield it gives K₁₅₀ as the largest embeddable clique, with chain length 14."),
        example(
          "Counting qubits for K₁₅₀ on Pegasus",
          "150 variables with chains of 14 physical qubits each use 150 × 14 = 2,100 physical qubits.",
          "Against the 5,640 fabricated qubits D-Wave states for an Advantage processor, that is 37.2%, to represent 150 logical variables, about 2.7% of the physical count.",
          "The clique has 150 × 149 / 2 = 11,175 logical couplings, all of which must land on hardware couplers between some member of one chain and some member of another.",
          "The 2,100 and 37.2% are my arithmetic on the guide’s numbers; the guide adds that real processors do not reach 100% yield. A gate machine pays its own connectivity cost, in SWAP gates, so neither qubit count equals the number of usable variables.",
        ),
      ],
    },
    {
      id: "trotter",
      heading: "Annealing as a gate circuit",
      blocks: [
        p("A gate-based computer cannot apply H(s) continuously, but it can approximate the sweep. Split the total time T into r steps of length Δt = T/r. In step k, freeze the schedule at its midpoint sₖ = (k − ½)/r and apply the problem part and the transverse part one after the other. Because H_P is diagonal and the transverse part is a sum of single-qubit terms, each piece is easy to build from gates."),
        math([
          "U ≈ Πₖ  exp(+iΔt(1 − sₖ) Σ Xᵢ) · exp(−iΔt sₖ H_P)",
          "exp(−iφ ZᵢZⱼ) = CX(i→j) · RZⱼ(2φ) · CX(i→j)",
          "exp(−iφ Zᵢ) = RZᵢ(2φ)          exp(+iφ Xᵢ) = RXᵢ(−2φ)",
        ], "The first-order Trotter product for the model schedule, and the gate identities that build it, with RZ(θ) = exp(−iθZ/2) and RX(θ) = exp(−iθX/2). I checked both identities numerically."),
        p("Each step costs two CX gates and one RZ per coupling, one RZ per field and one RX per qubit. For the weighted triangle that is 6 CX, 3 RZ and 3 RX per step. For a fully connected K₁₅₀ problem it would be 2 × 11,175 = 22,350 CX gates per step before any routing on a chip without all-to-all connections. How many steps are needed? The table runs the triangle with the same total times as the continuous simulation."),
        table(
          ["Trotter steps r", "T = 5 (exact 0.7942)", "T = 10 (exact 0.9509)", "T = 20 (exact 0.9980)"],
          [
            ["1", "0.0751", "0.0447", "0.0635"],
            ["2", "0.2510", "0.3306", "0.0729"],
            ["3", "0.1001", "0.2616", "0.0101"],
            ["5", "0.8207", "0.2546", "0.0351"],
            ["10", "0.8210", "0.9569", "0.2854"],
            ["20", "0.8080", "0.9587", "0.9972"],
            ["50", "0.7998", "0.9540", "0.9984"],
          ],
          "Probability of an optimal cut after r first-order Trotter steps of the three-spin anneal, against the continuous result. QuantumAtlas simulation in NumPy.",
        ),
        p("The circuit tracks the continuous anneal only once the step Δt = T/r is about 1 or smaller in these units; with bigger steps the result can fall far below random guessing (0.0101 at T = 20, r = 3). And a well-resolved Trotter circuit can beat the anneal it imitates, 0.8207 against 0.7942 at T = 5, because it is a different evolution. That observation is the seed of QAOA."),
        p("The widget below is the smallest version: two qubits, a problem H_P = Z₀Z₁ + 0.5 Z₀ and three Trotter steps of total time T = 3, so Δt = 1 and the midpoints are s = 1/6, 1/2 and 5/6. The coupling favours opposite spins and the field favours Z₀ = −1, so the unique ground state has q0 in |1⟩ and q1 in |0⟩, energy −1 − 0.5 = −1.5. The other energies are −0.5 (q1 in |1⟩, q0 in |0⟩), +0.5 (both 1) and +1.5 (both 0)."),
        circuit({
          title: "Three Trotter steps of a two-qubit anneal (T = 3)",
          n: 2,
          cols: [
            [g.H(0), g.H(1)],
            [g.CX(0, 1)],
            [g.RZ(1, 2 * S1), g.RZ(0, S1)],
            [g.CX(0, 1)],
            [g.RX(0, -2 * (1 - S1)), g.RX(1, -2 * (1 - S1))],
            [g.CX(0, 1)],
            [g.RZ(1, 2 * S2), g.RZ(0, S2)],
            [g.CX(0, 1)],
            [g.RX(0, -2 * (1 - S2)), g.RX(1, -2 * (1 - S2))],
            [g.CX(0, 1)],
            [g.RZ(1, 2 * S3), g.RZ(0, S3)],
            [g.CX(0, 1)],
            [g.RX(0, -2 * (1 - S3)), g.RX(1, -2 * (1 - S3))],
          ],
          shots: 1024,
          predict: "H on both qubits prepares |++⟩, the ground state at s = 0. Each step is CX, RZ(2s) on q1 and RZ(s) on q0, CX, then RX(−2(1 − s)) on both, with s = 1/6, 1/2, 5/6; CX–RZ–CX makes exp(−is Z₀Z₁). Results show q0 as the rightmost bit, so the ground state reads 01. Will 01 dominate after only three steps?",
          explain: "The exact probabilities are 01: 0.6229, 10: 0.3092, 11: 0.0660, 00: 0.0019. The ground state 01 leads, the first excited state 10 follows, and the top state 00 almost never appears. A continuous anneal of the same length gives 0.5684 for 01, so the three-step circuit does better; longer continuous anneals reach 0.9052 at T = 10 and 0.9927 at T = 20. The circuit is noiseless and stands for an ideal digital anneal, not for annealing hardware. QuantumAtlas simulation.",
        }),
        callout("Same physics, different resources", "On an annealer the sweep is one analogue operation. On a gate machine it is a circuit whose depth grows with r and the number of couplings, and every gate adds error, but the circuit may use any schedule and any extra non-stoquastic terms."),
      ],
    },
    {
      id: "qaoa",
      heading: "QAOA: the p-layer cousin",
      blocks: [
        p("Look again at the Trotter circuit. It is a stack of r layers, each made of exp(−iγₖH_P) followed by exp(−iβₖΣXᵢ), where the angles happen to be γₖ = Δt·sₖ and βₖ = −Δt(1 − sₖ) because they come from a schedule. Now keep the layer structure but treat the 2p angles as free parameters, chosen by a classical optimiser to minimise the measured energy. That is the Quantum Approximate Optimization Algorithm of Farhi, Goldstone and Gutmann."),
        p("The QAOA paper defines the two unitaries as U(C, γ) = exp(−iγC) for the objective C and U(B, β) = exp(−iβB) with B = Σ σˣⱼ, and its abstract says the quality of the approximation improves as p increases. In the full text the authors argue that a Trotterised adiabatic evolution is one particular choice of angles, so with enough layers the best angles do at least as well as a slow anneal and the best expectation approaches the optimum as p grows. They also caution that reaching a good expectation value is not the same as having a large overlap with the optimal strings. Their abstract reports that for p = 1 on 3-regular graphs, QAOA always finds a cut at least 0.6924 times the optimal one."),
        example(
          "QAOA on the weighted triangle",
          "Minimise ⟨H_P⟩ with H_P = 1.5 Z₁Z₂ + Z₁Z₃ + 0.5 Z₂Z₃, start |+++⟩, using exp(−iγH_P) then exp(−iβΣX). Ground energy −2, which is a cut of 5.",
          "p = 1: a grid search over γ and β from 0 to π found the best at γ ≈ 1.738, β ≈ 0.974, with ⟨H_P⟩ = −1.4292. The expected cut is 3 − ⟨H_P⟩ = 4.4292, an approximation ratio of 4.4292/5 = 0.886. The probability of measuring one of the two optimal cuts is 0.683.",
          "p = 2: a numerical search over the four angles reached ⟨H_P⟩ = −1.9999 and a probability of 0.9998 for the optimal cuts.",
          "The anneal needs T ≈ 10, about 10 Trotter layers, for 0.95. QAOA with 2 optimised layers does better here, but the anneal needed no tuning, while my angle searches used tens of thousands of exact energy evaluations; on a device each evaluation is an average over many shots.",
        ),
        table(
          ["", "Annealer", "Trotterised anneal on gates", "QAOA"],
          [
            ["Angles or schedule", "Fixed hardware curves A(s), B(s), shaped by a few settings", "Set by a chosen schedule and step size", "Free parameters tuned by a classical loop"],
            ["Layers or duration", "One analogue sweep, length set by the user", "r layers; r ≳ T needed in the model here", "p layers, often small"],
            ["Extra terms allowed", "No: stoquastic transverse field only", "Yes, any gates", "Yes, any mixer or cost term"],
            ["Guarantee", "None in practice", "Approaches the ideal anneal as r grows", "Approaches the optimum as p grows (Farhi and colleagues)"],
          ],
          "Three ways to use the same Ising problem. The QAOA lesson treats the optimisation loop in detail.",
        ),
      ],
    },
    {
      id: "benchmarks",
      heading: "The speed-up debate, paper by paper",
      blocks: [
        p("Whether annealers beat classical computers has been argued over for more than a decade. The useful thing to learn is not who is right today but what each paper measured and what it claimed, because the answers depend heavily on the question asked."),
        h3("Rønnow and colleagues: define the speed-up first"),
        p("Rønnow, Wang, Job, Boixo, Isakov, Wecker, Martinis, Lidar and Troyer set out how to define and detect a quantum speed-up and how to avoid ways of hiding or faking one. They tested a D-Wave Two with up to 503 qubits on random spin-glass instances, comparing it with simulated classical and quantum annealing. Their abstract reports no evidence of quantum speed-up when the entire data set is considered and inconclusive results for subsets of instances, and stresses that one benchmark cannot rule out speed-up on other classes of problem."),
        p("The central idea is that speed-up is about scaling: how the time to solve grows with problem size, not how fast one instance runs. A device with a long fixed minimum run time can show an artificially flat curve at small sizes, which looks like better scaling but is only the floor. The example below uses made-up numbers to show the effect."),
        example(
          "Illustration: a fixed anneal time hides the true scaling",
          "Suppose a 20 µs anneal on N variables succeeds with probability p(N) = 4 × 2^(−0.1N), capped at 0.999, and the time to 99% confidence is 20 µs × max(1, ln 0.01 / ln(1 − p)). Numbers are illustrative.",
          "N = 8 and N = 16: p is at the cap, one run, 20 µs both times: no apparent growth.",
          "N = 32: p = 0.435, 8.06 runs, 161 µs. N = 64: p = 0.0474, 94.9 runs, 1,898 µs. N = 128: p = 0.0006, 8,208 runs, about 0.164 s.",
          "The growth of log₂(time) per variable is 0 between N = 8 and 16, 0.111 between 32 and 64 and 0.101 between 64 and 128. Only large sizes show the true exponent, 0.1.",
        ),
        h3("Denchev and colleagues: a crafted problem"),
        p("Denchev, Boixo, Isakov, Ding, Babbush, Smelyanskiy, Martinis and Neven designed instances with tall, narrow energy barriers, where tunnelling should help. Their abstract reports that for instances with 945 variables the D-Wave 2X reached 99% success probability about 10⁸ times faster than simulated annealing running on a single core, and up to about 10⁸ times faster than their quantum Monte Carlo on a single core. The same abstract says classical heuristics solve most instances on the hardware’s Chimera graph about as fast as the device, and expects them to become ineffective on later annealers. The factor is against specific single-core methods, not the best possible classical algorithm."),
        h3("King and colleagues, and the reply"),
        p("In a paper published in Science, King and colleagues at D-Wave claim that their superconducting annealing processors can rapidly generate samples that agree closely with solutions of the Schrödinger equation for the quench dynamics of spin glasses in two, three and infinite dimensions. Their abstract reports area-law entanglement in these dynamics and says that several leading approximate methods based on tensor networks and neural networks cannot reach the processor’s accuracy in a reasonable time. They conclude that annealers can answer questions of practical importance that may remain out of reach for classical computation. This is the authors’ claim, and the task is the simulation of quantum dynamics, not optimisation."),
        p("Tindall, Mello, Fishman, Stoudenmire and Sels replied with a preprint that simulates the same spin-glass models with tensor networks shaped to each lattice and belief-propagation methods to manage the entanglement. Their abstract states that the method reaches state-of-the-art accuracy with modest computational resources and scales in both two and three dimensions. The exchange continued after it. The pattern is familiar from other advantage claims: a claim is a statement about the best known classical method, and that method keeps getting better."),
        p("Scaling and constants both matter. With invented costs of 10 µs × 2^(0.2N) for a classical method and 1 ms × 2^(0.15N) for a quantum device, the device is 17.7 times slower at N = 50, the curves cross where 2^(0.05N) = 100, at N ≈ 133, and the device is about 10 times faster at N = 200. A smaller exponent wins eventually, but the crossover can lie beyond what the hardware can hold, and a better classical algorithm moves it further out."),
      ],
    },
    {
      id: "compare",
      heading: "The two models side by side",
      blocks: [
        p("With the pieces in place, the comparison can be made on concrete points. The table sums up what this lesson computed or read; it is a snapshot as of December 2026 and of the sources listed."),
        table(
          ["", "Quantum annealing (hardware)", "Gate-based quantum computing"],
          [
            ["Universality", "No. Standard annealing Hamiltonians are stoquastic; stoquastic adiabatic computation lies in PostBPP (Bravyi and colleagues)", "Yes, given a universal gate set; adiabatic computation with general Hamiltonians is equivalent to it (Aharonov and colleagues)"],
            ["Error correction", "None of the D-Wave documentation pages opened for this lesson describe an error-corrected mode; reliability comes from chains, chain strength and many reads", "Error-correcting codes are defined and being demonstrated; see the fault-tolerance and QLDPC lessons"],
            ["Problem input", "An Ising model or QUBO: fields h and couplings J on the chip graph, after embedding", "Any circuit; an Ising problem becomes cost layers of CX–RZ–CX"],
            ["Typical output", "Many low-energy samples per job, each with its energy", "A histogram of bit strings whose meaning depends on the algorithm"],
            ["Connectivity cost", "Chains: K₁₅₀ needs 2,100 qubits on an ideal Pegasus graph (D-Wave figures)", "SWAP gates to bring distant qubits together"],
            ["Time structure", "One analogue sweep; 20 µs standard example and nanosecond fast anneals in D-Wave’s documentation", "Depth grows with layers and couplings; 6 CX per Trotter step for the triangle"],
            ["Advantage status", "Beyond-classical dynamics simulation claimed (King and colleagues), disputed (Tindall and colleagues)", "Covered in the advantage lessons"],
          ],
          "A practical comparison. Hardware figures are the company’s published values; claims are labelled as the authors’.",
        ),
        h3("Choosing between them for an optimisation problem"),
        ul(
          "A sparse QUBO fits an annealer with short chains; for a dense one, count the chains first.",
          "If you need a non-stoquastic term, a custom mixer, a constraint built into the state or an algorithm that is not optimisation at all, only a gate machine can express it.",
          "In both cases, compare against a strong classical solver on the same instances, and compare scaling, not one instance.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          [
            "Convert the QUBO f(x) = 2x₁ − 3x₂ + 4x₁x₂ to Ising form and check it on all four assignments.",
            "J₁₂ = 4/4 = 1. h₁ = −2/2 − 4/4 = −2 and h₂ = −(−3)/2 − 4/4 = 0.5. Constant = (2 − 3)/2 + 4/4 = 0.5. So f = −2s₁ + 0.5s₂ + s₁s₂ + 0.5. Checks: x = 00, 01, 10, 11 give 0, −2 − 0.5 − 1 + 0.5 = −3, 2 + 0.5 − 1 + 0.5 = 2 and 2 − 0.5 + 1 + 0.5 = 3, matching f directly.",
          ],
          [
            "Convert the Ising energy E = −s₁ + 2s₁s₂ to a QUBO and find its minimum.",
            "Q₁₂ = 4 × 2 = 8. a₁ = −2(−1) − 2(2) = −2, a₂ = −2(0) − 2(2) = −4. Constant = −1 + 2 = 1. So f = −2x₁ − 4x₂ + 8x₁x₂ + 1. Values: 00 → 1, 01 → −3, 10 → −1, 11 → 3. The minimum is x = 01, that is s = (+1, −1), with E = −1 − 2 = −3.",
          ],
          [
            "For the weighted Max-Cut with weights 3, 2 and 1, explain why the Ising energy 1.5s₁s₂ + s₁s₃ + 0.5s₂s₃ equals 3 − C, where C is the cut weight.",
            "Each edge contributes (wᵢⱼ/2)sᵢsⱼ: +wᵢⱼ/2 if its ends agree (uncut) and −wᵢⱼ/2 if they differ (cut). With nothing cut the energy is (3 + 2 + 1)/2 = 3, and cutting an edge of weight w lowers it by w, so E = 3 − C: C = 5 gives −2 and C = 0 gives 3, as in the table.",
          ],
          [
            "Is a term c·Y₁Y₂ stoquastic for some nonzero real c?",
            "No. In the standard basis Y₁Y₂ is real, with ⟨00|Y₁Y₂|11⟩ = −1 and ⟨01|Y₁Y₂|10⟩ = +1. Multiplying by c makes one of these off-diagonal entries positive whatever the sign of c, so the Hamiltonian is not stoquastic. A standard annealer cannot apply such a term; a gate machine can.",
          ],
          [
            "Embed the unweighted triangle (all three couplings J = 1) on the four-qubit ring the same way as in the lesson. How strong must the chain be?",
            "H = s₁s₂ + s₂s₃ + s₁s₄ − M s₃s₄. With the chain intact the logical triangle has ground energy −1, so the lowest intact energy is −1 − M. With the chain broken the ring of three couplings can all be satisfied, −3, plus the penalty, so −3 + M. The chain holds when −1 − M < −3 + M, that is M > 1. At M = 1 the two tie at −2; at M = 1.1 intact is −2.1 and broken −1.9.",
          ],
          [
            "How many CX, RZ and RX gates does a 20-step first-order Trotter circuit for the weighted triangle need, and why does r = 3 fail badly at T = 20?",
            "Per step: 3 couplings at 2 CX and 1 RZ each, and 1 RX per qubit, so 6 CX, 3 RZ, 3 RX; for 20 steps 120 CX, 60 RZ, 60 RX. With r = 3 the step is Δt ≈ 6.7, far above the step of about 1 the model needs, and the circuit gives 0.0101 against 0.9980 for the true anneal.",
          ],
          [
            "One-layer QAOA on the weighted triangle reaches ⟨H_P⟩ = −1.4292. What is the expected cut and the approximation ratio?",
            "From E = 3 − C, the expected cut is 3 − (−1.4292) = 4.4292. The optimum cut is 5, so the ratio is 4.4292/5 = 0.886. This is an average; the chance of sampling an optimal cut is 0.683.",
          ],
          [
            "An anneal of 20 µs succeeds with probability 0.0474. How many runs and how much annealing time are needed for 99% confidence of seeing the answer at least once?",
            "Runs = ln(0.01)/ln(1 − 0.0474) = −4.6052/−0.0486 ≈ 94.8, so 95 runs in practice. Time ≈ 95 × 20 µs = 1.9 ms of annealing, ignoring readout and programming time, which on real hardware can dominate.",
          ],
          [
            "Rønnow and colleagues found no speed-up on random spin glasses, while Denchev and colleagues reported a factor of about 10⁸. Do these contradict each other?",
            "No. One used random instances, the other crafted instances with tall, narrow barriers, each against different classical methods, and Denchev and colleagues themselves note that other heuristics match the device on most hardware-native instances. A speed-up depends on the instance class and the classical comparison.",
          ],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Annealing Implementation and Controls",
      url: "https://docs.dwavequantum.com/en/latest/quantum_research/annealing.html",
      publisher: "D-Wave documentation",
      note: "Opened 22 December 2026. Checked the QPU Hamiltonian −(A(s)/2)Σσˣ + (B(s)/2)(Σhσᶻ + ΣJσᶻσᶻ) with s the normalised anneal fraction, A(s) as the tunnelling energy and B(s) as the problem energy, A ≫ B at s = 0 and A ≪ B at s = 1, the statement that B(s) grows quadratically in the standard protocol, the quantum critical point of about 1.391 GHz for Advantage systems in the plotted data, the 20 µs standard-anneal example, the fast-anneal example of 7 ns, piecewise-linear schedules with pause and quench, and reverse annealing.",
    },
    {
      title: "Annealing QPU Topologies",
      url: "https://docs.dwavequantum.com/en/latest/quantum_research/topologies.html",
      publisher: "D-Wave documentation",
      note: "Opened 22 December 2026. Checked that each Advantage QPU is fabricated with 5,640 qubits and 40,484 couplers in a Pegasus topology, that calibrated systems typically have more than 97% of fabricated qubits in their working graphs, Pegasus degree 15 with native K₄ and K₆,₆ subgraphs, and Zephyr degree 20 with native K₄ and K₈,₈ subgraphs. The page gave no total qubit count for Advantage2.",
    },
    {
      title: "QPU Solvers: Minor-Embedding",
      url: "https://docs.dwavesys.com/docs/latest/handbook_embedding.html",
      publisher: "D-Wave documentation (problem-solving handbook)",
      note: "Opened 22 December 2026. Checked the description of chains enforced by the penalty −M q q′ with M > 0, the advice to set chain strength just above the minimum needed and the example in which strength 1 broke many chains and twice the default distorted the problem, the formula V = 1 + L·min(M, N) for the largest clique minor of a Chimera graph with 65 vertices for C16, and the statement that a 100%-yield Pegasus graph embeds at most K₁₅₀ with chain length 14.",
    },
    {
      title: "Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation",
      url: "https://arxiv.org/abs/quant-ph/0405098",
      publisher: "arXiv (Aharonov, van Dam, Kempe, Landau, Lloyd and Regev), abstract page",
      note: "Opened 22 December 2026. Checked in the abstract: an efficient adiabatic simulation of any quantum algorithm, hence polynomial equivalence of the adiabatic and standard models, and the extension to particles on a two-dimensional grid with nearest-neighbour interactions.",
    },
    {
      title: "The Complexity of Stoquastic Local Hamiltonian Problems",
      url: "https://arxiv.org/abs/quant-ph/0606140",
      publisher: "arXiv (Bravyi, DiVincenzo, Oliveira and Terhal), abstract page",
      note: "Opened 22 December 2026. Checked in the abstract: the definition of stoquastic Hamiltonians as having real, non-positive off-diagonal elements in the standard basis, the link to the Perron–Frobenius theorem, stoquastic LH-MIN in AM and MA-hard even for 2-local terms, and the statement that problems solvable by stoquastic adiabatic computation lie in PostBPP.",
    },
    {
      title: "A Quantum Approximate Optimization Algorithm",
      url: "https://arxiv.org/pdf/1411.4028",
      publisher: "arXiv (Farhi, Goldstone and Gutmann), full text",
      note: "Opened 22 December 2026. Read the full text for the definitions U(C, γ) = exp(−iγC) and U(B, β) = exp(−iβB) with B = Σσˣ, the argument that a Trotterised adiabatic evolution is one choice of angles so the best expectation approaches the maximum as p grows, the caution that a good expectation need not mean large overlap with optimal strings, and the 0.6924 bound for p = 1 on 3-regular Max-Cut.",
    },
    {
      title: "Defining and detecting quantum speedup",
      url: "https://arxiv.org/abs/1401.2910",
      publisher: "arXiv (Rønnow, Wang, Job, Boixo, Isakov, Wecker, Martinis, Lidar and Troyer), abstract page",
      note: "Opened 22 December 2026. Checked in the abstract: tests on a D-Wave Two with up to 503 qubits using random spin-glass instances, comparison with simulated classical and quantum annealers, no evidence of quantum speed-up on the entire data set, inconclusive results for subsets, and the caveat that other problem classes are not ruled out.",
    },
    {
      title: "What is the Computational Value of Finite Range Tunneling?",
      url: "https://arxiv.org/abs/1512.02206",
      publisher: "arXiv (Denchev, Boixo, Isakov, Ding, Babbush, Smelyanskiy, Martinis and Neven), abstract page",
      note: "Opened 22 December 2026. Checked in the abstract: crafted instances with tall, narrow barriers, the D-Wave 2X reaching 99% success about 10⁸ times faster than single-core simulated annealing for 945-variable instances and up to about 10⁸ times faster than single-core quantum Monte Carlo, and the note that classical heuristics solve most Chimera-structured instances about as fast as the device.",
    },
    {
      title: "Beyond-classical computation in quantum simulation",
      url: "https://arxiv.org/abs/2403.00910",
      publisher: "arXiv (King and colleagues, D-Wave), abstract page; published in Science",
      note: "Opened 22 December 2026. Checked in the abstract: the claim that superconducting annealing processors rapidly generate samples in close agreement with Schrödinger-equation solutions for spin-glass quench dynamics in two, three and infinite dimensions, the area-law entanglement observation, the statement that leading tensor-network and neural-network methods do not reach the same accuracy in reasonable time, and the Science DOI.",
    },
    {
      title: "Dynamics of disordered quantum systems with two- and three-dimensional tensor networks",
      url: "https://arxiv.org/abs/2503.05693v2",
      publisher: "arXiv (Tindall, Mello, Fishman, Stoudenmire and Sels), abstract page",
      note: "Opened 22 December 2026. Checked in the abstract: lattice-specific tensor networks with belief propagation applied to the spin-glass models of the D-Wave experiment, the statement that they reach state-of-the-art accuracy with modest computational resources, and that the approach scales in two and three dimensions.",
    },
  ],
};
