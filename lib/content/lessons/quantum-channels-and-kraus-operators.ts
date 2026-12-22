import type { Lesson } from "../lessonTypes";
import { p, h3, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

// Rotation angle for the environment qubit: sin²(θ/2) = γ.
// γ = 0.2 for the first widget, γ = 0.36 for the second.
const TH = 2 * Math.asin(Math.sqrt(0.2));
const TH2 = 2 * Math.asin(0.6);

export const quantumChannelsAndKrausOperatorsLesson: Lesson = {
  slug: "quantum-channels-and-kraus-operators",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Quantum Channels and Kraus Operators",
  seoTitle: "Quantum Channels and Kraus Operators Explained: CPTP Maps, Stinespring Dilation, Choi Matrix Test, Unitary Freedom, Pauli Transfer Matrices and Average Gate Fidelity, with Worked Numbers",
  description:
    "Quantum channels from first principles: why unitary evolution of a qubit stops being unitary once an environment is traced out, the CPTP conditions, the Kraus (operator-sum) form with Σ K†K = I checked for each channel, an explicit two-qubit Stinespring dilation of amplitude damping, the Choi matrix test with depolarising eigenvalues and the transpose map’s negative eigenvalue, two Kraus sets for one dephasing channel, Pauli transfer matrices at p = 0.1 and γ = 0.2, composition, the inverse used in error cancellation, average gate fidelity and measurement as a channel. Every number checked in NumPy.",
  intro: [
    "A closed quantum system evolves by a unitary. A qubit on a chip is not closed: it couples to its wiring, its substrate and its control electronics. Follow only the qubit and its density matrix changes by a map that is linear but usually not unitary. Such a map is called a quantum channel, and the standard way to write one down is with a short list of matrices called Kraus operators.",
    "This lesson builds the machinery from one small calculation: entangle a qubit with a second qubit, forget the second one, and a channel appears. From there it derives the rules every channel obeys, three equivalent ways of writing one (Kraus operators, a unitary on a larger system, the Choi matrix), a test for whether a proposed map is physical, and the Pauli transfer matrix that simulators use to store noise.",
    "The density matrices lesson introduced dephasing, amplitude damping and depolarising with simple examples, and the T1 and T2 lesson linked two of them to coherence times. This page uses new states and parameters, explains why the formalism has the shape it has, and checks every number in NumPy.",
  ],
  youWillLearn: [
    "Why tracing out an environment turns unitary evolution into a non-unitary channel, shown with a two-qubit example you can compute by hand.",
    "The conditions a channel must satisfy (linear, trace-preserving, completely positive) and why plain positivity is not enough.",
    "The Kraus form E(ρ) = Σ K ρ K† with Σ K†K = I, and how to read it off a system–environment unitary.",
    "An explicit two-qubit Stinespring circuit for amplitude damping, with its unitary, its Kraus operators and a runnable widget.",
    "The Choi matrix, its eigenvalue test for complete positivity, and why the transpose map fails it.",
    "Why one channel has many Kraus sets, and how to convert between them with a unitary matrix.",
    "Pauli transfer matrices for four standard channels, how they compose, how to turn them into fidelities, and how measurement fits the same framework.",
  ],
  prerequisites: [
    { slug: "density-matrices-mixed-states", title: "Density Matrices and Mixed States" },
    { slug: "t1-t2-and-decoherence", title: "T1, T2 and Decoherence" },
  ],
  next: [
    { slug: "entropy-and-entanglement-measures", title: "Entropy and Entanglement Measures" },
    { slug: "error-mitigation-methods", title: "Error Mitigation Methods" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every Kraus set, completeness check, Choi matrix and its eigenvalues, Pauli transfer matrix, Stinespring unitary, fidelity and probability was checked by direct computation in NumPy 2.5.3. Circuit widgets are QuantumAtlas simulations of noiseless unitary circuits. Each reference below was opened on 22 December 2026, and the note on each says what was checked there.",
  sections: [
    {
      id: "why-not-unitary",
      heading: "Why unitaries are not enough",
      blocks: [
        p("Start with two qubits. Call the first S, the system you care about, and the second E, a stand-in for its environment. Put S in |+⟩ = (|0⟩ + |1⟩)/√2 and E in |0⟩. Now apply a controlled rotation: if S is |1⟩, rotate E by RY(φ); if S is |0⟩, leave E alone. The joint state stays pure, because the whole operation is unitary."),
        math([
          "|Ψ⟩ = (1/√2) ( |0⟩_S |0⟩_E + |1⟩_S (cos(φ/2)|0⟩_E + sin(φ/2)|1⟩_E) )",
          "ρ_S = Tr_E |Ψ⟩⟨Ψ| = [ 1/2              cos(φ/2)/2 ]",
          "                    [ cos(φ/2)/2       1/2        ]",
        ], "The reduced state of the system after a controlled rotation of the environment qubit."),
        p("The off-diagonal entry of ρ_S is the overlap of the two environment states correlated with |0⟩_S and |1⟩_S. When φ = 0 the environment states are identical, the overlap is 1 and S keeps its full coherence of 1/2. When φ = π the environment states are orthogonal, the overlap is 0 and S is left in I/2. In between, coherence is partly lost while populations stay fixed and the total state stays pure."),
        example(
          "The case φ = 2π/3",
          "cos(φ/2) = cos(π/3) = 0.5, so ρ_S = [[0.5, 0.25], [0.25, 0.5]]. The coherence fell from 0.5 to 0.25.",
          "Purity Tr(ρ_S²) = 0.25 + 0.25 + 2 × 0.0625 = 0.625.",
          "The eigenvalues of ρ_S are 0.75 and 0.25, so its von Neumann entropy is 0.8113 bits; since the joint state is pure, this also measures the entanglement of S with E.",
          "No unitary on S alone can do this: it would keep the eigenvalues of ρ_S fixed, and here they moved from (1, 0) to (0.75, 0.25).",
        ),
        p("The rule that takes ρ_S before the interaction to ρ_S after it is a linear map on 2 × 2 matrices, fixed by the joint unitary and the starting state of E, and the same for every input. Here it is a dephasing channel that multiplies the off-diagonal entries by 0.5."),
        callout("Discarding is not measuring", "Tracing out E means nobody looks at it. Had someone measured E and told you the result, you could describe S by one of two conditional states. The channel is the average over results you were not told, which is how a pure state becomes mixed."),
        p("Two assumptions hide here: the environment starts uncorrelated with the system, and each use meets a fresh environment. When the environment remembers earlier interactions (non-Markovian noise), a sequence of operations is no longer a product of independent channels. This page assumes the simple case."),
      ],
    },
    {
      id: "cptp",
      heading: "What a channel must do: the CPTP conditions",
      blocks: [
        p("A physically allowed map E on density matrices has to pass three tests."),
        ol(
          "Linear. If you prepare ρ₁ with probability q and ρ₂ otherwise, the output must be the same mixture of the two outputs: E(qρ₁ + (1 − q)ρ₂) = qE(ρ₁) + (1 − q)E(ρ₂). Otherwise it could tell apart physically identical ensembles.",
          "Trace preserving. Tr E(ρ) = Tr ρ, so probabilities still add up to one after the operation. Maps that lose trace describe a measurement outcome, as in the measurement section.",
          "Completely positive. E must send positive matrices to positive matrices, and it must keep doing so when it acts on half of a larger system while the other half is left alone. In symbols, (I ⊗ E) applied to any positive matrix on reference ⊗ system must be positive, for a reference of any size.",
        ),
        p("Why not stop at plain positivity? Because the qubit may be entangled with something you are not touching, such as another qubit in the same processor, and the joint state must still make sense afterwards."),
        h3("The transpose map: positive but not completely positive"),
        p("The transpose T(ρ) = ρᵀ keeps eigenvalues unchanged, so it sends every qubit density matrix to a density matrix. On the Bloch ball it flips the sign of the y component: a reflection, which no rotation can produce. Now let it act on the first qubit of the Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2."),
        math([
          "|Φ⁺⟩⟨Φ⁺| = ½ (|00⟩⟨00| + |00⟩⟨11| + |11⟩⟨00| + |11⟩⟨11|)",
          "(T ⊗ I)|Φ⁺⟩⟨Φ⁺| = ½ (|00⟩⟨00| + |10⟩⟨01| + |01⟩⟨10| + |11⟩⟨11|) = ½ SWAP",
          "eigenvalues: 0.5, 0.5, 0.5 and −0.5",
        ], "Partial transpose of a Bell state. The eigenvector with −0.5 is (|01⟩ − |10⟩)/√2."),
        p("A matrix with a negative eigenvalue would assign a negative probability to measuring the singlet state, so (T ⊗ I) does not produce a state. John Preskill’s Caltech lecture notes (Chapter 3, Section 3.2.6) make this exact argument: the transpose is positive, but applied to one half of a maximally entangled pair it yields the SWAP operator, which has eigenvalue −1 on antisymmetric states. Read as a test for entanglement, the same calculation is the partial-transpose criterion of the entropy and entanglement lesson."),
        p("Preskill’s notes call such a map trace-preserving completely positive (TPCP); most software says CPTP. Every CPTP map can be built from a unitary on a larger system followed by discarding part of it, as the next two sections show."),
      ],
    },
    {
      id: "kraus",
      heading: "The Kraus (operator-sum) form",
      blocks: [
        p("Take a general joint unitary U with the environment starting in |0⟩_E, and write the partial trace over E in the basis |k⟩_E. Each term sandwiches ρ between a block of U and its adjoint."),
        math([
          "E(ρ) = Tr_E [ U (ρ ⊗ |0⟩⟨0|_E) U† ] = Σₖ Kₖ ρ Kₖ†",
          "Kₖ = ⟨k|_E U |0⟩_E      (a d × d matrix for each environment basis state k)",
          "Σₖ Kₖ†Kₖ = ⟨0|_E U†U |0⟩_E = I",
        ], "Kraus operators read off a joint unitary. The completeness relation is unitarity of U restricted to the starting state of E."),
        p("The Kₖ are the Kraus operators, and Σₖ Kₖ ρ Kₖ† is the operator-sum form. Preskill’s notes write exactly this (Eq. 3.32 with the normalisation Σ M†M = I in Eq. 3.25). The IBM Quantum Learning course on the general formulation of quantum information, written by John Watrous, uses the same form with the letter A and states that the condition Σ A†A = I is equivalent to the map preserving trace. Complete positivity comes for free, since each term KρK† is positive."),
        p("For the controlled-RY example of the previous section, reading the two blocks gives K₀ = diag(1, cos(φ/2)) and K₁ = diag(0, sin(φ/2)). At φ = 2π/3 these are diag(1, 0.5) and diag(0, 0.86603), and K₀†K₀ + K₁†K₁ = diag(1, 0.25 + 0.75) = I, as it must."),
        table(
          ["Channel (parameter)", "Kraus operators", "Σ K†K", "Number of operators"],
          [
            ["Bit flip (p)", "√(1 − p) I,  √p X", "(1 − p)I + pX² = I", "2"],
            ["Phase flip (p)", "√(1 − p) I,  √p Z", "(1 − p)I + pZ² = I", "2"],
            ["Depolarising (λ)", "√(1 − 3λ/4) I,  √(λ/4) X,  √(λ/4) Y,  √(λ/4) Z", "(1 − 3λ/4 + 3λ/4) I = I", "4"],
            ["Amplitude damping (γ)", "[[1, 0], [0, √(1 − γ)]],  [[0, √γ], [0, 0]]", "diag(1, 1 − γ) + diag(0, γ) = I", "2"],
            ["Unitary V", "V", "V†V = I", "1"],
          ],
          "Kraus sets for common one-qubit channels. I checked completeness numerically for bit flip and phase flip at p = 0.1, depolarising at λ = 0.1 and amplitude damping at γ = 0.2.",
        ),
        p("A word on the depolarising parameter, because two conventions are in use. Here λ is the weight in E(ρ) = (1 − λ)ρ + λ I/2, which is the form in the Qiskit Aer documentation for depolarizing_error and in the error-mitigation paper of Temme, Bravyi and Gambetta. Preskill’s notes instead use p as the total probability of an X, Y or Z error, each with p/3, so his Bloch vector shrinks by 1 − 4p/3. The two are related by λ = 4p/3. Whenever you read a depolarising rate in a paper, check which one it is: at the same number, the p convention is 4/3 as strong as the λ convention."),
        example(
          "Four channels acting on one state",
          "Take |ψ⟩ = (√3/2)|0⟩ + (1/2)|1⟩, so ρ = [[0.75, 0.43301], [0.43301, 0.25]] and the Bloch vector is (0.86603, 0, 0.5).",
          "Bit flip, p = 0.1: populations mix to 0.9 × 0.75 + 0.1 × 0.25 = 0.7 and 0.3; the real coherence 0.43301 is unchanged. Bloch vector (0.86603, 0, 0.4), purity 0.955, fidelity with |ψ⟩ 0.975.",
          "Phase flip, p = 0.1: populations stay 0.75 and 0.25; the coherence is multiplied by 1 − 2p = 0.8, giving 0.34641. Bloch vector (0.69282, 0, 0.5), purity 0.865, fidelity 0.925.",
          "Depolarising, λ = 0.1: ρ → 0.9ρ + 0.05 I, so every Bloch component shrinks by 0.9 to (0.77942, 0, 0.45); purity 0.905, fidelity 0.95.",
          "Amplitude damping, γ = 0.2: ρ₁₁ = 0.25 × 0.8 = 0.2, ρ₀₀ = 0.8, and the coherence is multiplied by √0.8 to 0.3873. Bloch vector (0.7746, 0, 0.6), purity 0.98, fidelity 0.98541.",
          "Amplitude damping has the highest fidelity here only because this state already leans towards |0⟩, where damping pushes it; for the input |1⟩ it would have the lowest (0.8, against 0.9 for bit flip, 0.95 for depolarising and 1 for phase flip).",
        ),
      ],
    },
    {
      id: "stinespring",
      heading: "Stinespring dilation: amplitude damping as a two-qubit circuit",
      blocks: [
        p("The construction in the Kraus section also runs backwards. Given Kraus operators K₀, …, K_{r−1}, define a map from the system into system ⊗ environment by |ψ⟩ → Σₖ Kₖ|ψ⟩ ⊗ |k⟩_E. Completeness makes this map an isometry, which can be completed to a unitary on the larger space. Applying that unitary and tracing out E gives back the channel. This is the Stinespring dilation. Preskill’s Section 3.3.2 uses an environment whose dimension equals the number of Kraus operators, and the IBM course page on representation equivalence builds the unitary with the Kraus operators stacked in its first block column and the rest filled by Gram–Schmidt."),
        p("For amplitude damping one environment qubit is enough, because the channel has two Kraus operators. Preskill’s Eq. 3.111 gives the action: |0⟩_S|0⟩_E stays put, and |1⟩_S|0⟩_E goes to √(1 − γ)|1⟩_S|0⟩_E + √γ|0⟩_S|1⟩_E. Two gates realise this, with S first and E second:"),
        ol(
          "A controlled-RY(θ) with S as control and E as target, where sin²(θ/2) = γ. If S is |1⟩, E becomes cos(θ/2)|0⟩ + sin(θ/2)|1⟩ = √(1 − γ)|0⟩ + √γ|1⟩.",
          "A CNOT with E as control and S as target. Where E received the excitation, S is flipped from |1⟩ to |0⟩, so the energy has moved rather than been copied.",
        ),
        math([
          "γ = 0.2:   θ = 2 arcsin(√0.2) = 0.92730 rad,   θ/2 = 0.46365 rad",
          "basis order |S E⟩ = |00⟩, |01⟩, |10⟩, |11⟩",
          "U = [ 1   0        0        0       ]",
          "    [ 0   0        0.44721  0.89443 ]",
          "    [ 0   0        0.89443  −0.44721]",
          "    [ 0   1        0        0       ]",
          "U|10⟩ = 0.89443|10⟩ + 0.44721|01⟩ = √0.8 |1⟩_S|0⟩_E + √0.2 |0⟩_S|1⟩_E",
        ], "The two-qubit unitary for amplitude damping with γ = 0.2, computed by multiplying the two gates."),
        example(
          "Reading the Kraus operators back out of U",
          "K₀ = ⟨0|_E U |0⟩_E: keep rows and columns where E is 0, that is the entries (|00⟩, |10⟩) × (|00⟩, |10⟩). They are [[1, 0], [0, 0.89443]] = diag(1, √(1 − γ)).",
          "K₁ = ⟨1|_E U |0⟩_E: rows |01⟩, |11⟩ and columns |00⟩, |10⟩. They are [[0, 0.44721], [0, 0]] = √γ |0⟩⟨1|.",
          "Both match the standard amplitude-damping operators of the Kraus table to machine precision.",
          "The widget builds the controlled-RY from RY(θ/2) on E, CNOT S→E, RY(−θ/2) on E, CNOT S→E. When S is |0⟩ the rotations cancel; when S is |1⟩ the CNOTs flip the sign of the second rotation, giving RY(θ). I checked this product equals the controlled-RY exactly.",
        ),
        circuit({
          title: "Amplitude damping with an ancilla, γ = 0.2 (Stinespring picture)",
          n: 2,
          cols: [
            [g.X(0)],
            [g.RY(1, TH / 2)],
            [g.CX(0, 1)],
            [g.RY(1, -TH / 2)],
            [g.CX(0, 1)],
            [g.CX(1, 0)],
          ],
          shots: 1024,
          predict: "q0 is the system, prepared in |1⟩ by the X gate; q1 is the environment, starting in |0⟩. The next four gates form a controlled-RY(θ) with θ = 0.92730 rad, and the last CNOT, controlled by q1, flips q0 back to 0 whenever the environment took the excitation. Results show q0 as the rightmost bit, so a string reads q1 q0. What fraction of shots should leave the system in 1?",
          explain: "About 80% of shots give 01 (system still excited, environment empty) and about 20% give 10 (system in 0, environment holding the excitation); 00 and 11 never occur. The exact values are 0.8 and 0.2, so P(system = 1) = 1 − γ. The environment qubit here stands for the photon field a real qubit decays into: this is a noiseless unitary circuit that reproduces the channel by the Stinespring construction, not a simulation of physical decay. QuantumAtlas simulation.",
        }),
        p("Populations alone do not identify the channel; its defining feature is that coherence shrinks by √(1 − γ). The second widget starts S in |+⟩, applies the same dilation with γ = 0.36 (so √(1 − γ) = 0.8), then rotates S with H so that the surviving coherence becomes a population. After the dilation the system’s reduced state is [[0.68, 0.4], [0.4, 0.32]], and H turns its off-diagonal 0.4 into P(0) = 0.5 + 0.4 = 0.9."),
        circuit({
          title: "Coherence after amplitude damping, γ = 0.36, read out with H",
          n: 2,
          cols: [
            [g.H(0)],
            [g.RY(1, TH2 / 2)],
            [g.CX(0, 1)],
            [g.RY(1, -TH2 / 2)],
            [g.CX(0, 1)],
            [g.CX(1, 0)],
            [g.H(0)],
          ],
          measure: [0],
          shots: 1024,
          predict: "q0 starts in |+⟩. The middle five gates are the amplitude-damping dilation with sin²(θ/2) = 0.36, θ = 1.28700 rad, using q1 as the environment. The final H on q0 maps the coherence onto the 0/1 populations. Only q0 is measured. Without damping, H·H would return |0⟩ every time. What is P(q0 = 0) now?",
          explain: "P(q0 = 0) = 0.9 and P(q0 = 1) = 0.1. In general P(0) = ½(1 + √(1 − γ)), so it reads off the coherence factor √(1 − γ) = 0.8 directly. A bit flip with probability 0.36 would leave |+⟩ untouched and give P(0) = 1. The ancilla stands in for the environment; the widget does not simulate noise. QuantumAtlas simulation.",
        }),
        h3("How big must the environment be?"),
        p("The number of Kraus operators sets the dimension of the environment, so the question becomes: what is the fewest Kraus operators a channel needs? Preskill’s Section 3.3.1 answers it as the rank of the operator given by channel-state duality, which is the Choi matrix of the next section up to normalisation, and Wood, Biamonte and Cory note that this rank is at most dim L(X, Y), which is d² for a channel from a d-dimensional system to itself. For one qubit, four Kraus operators, and so a two-qubit environment, always suffice. Amplitude damping needs two; depolarising with 0 < λ ≤ 1 needs all four, as the IBM course states for the completely depolarising case."),
      ],
    },
    {
      id: "choi",
      heading: "The Choi matrix and the test for complete positivity",
      blocks: [
        p("Kraus sets are not unique, and a dilation has many completions, so neither is a good fingerprint of a channel. The Choi matrix is. Following the IBM course and the Qiskit Choi class, which both put the input label first, define"),
        math([
          "J(E) = Σ_{a,b} |a⟩⟨b| ⊗ E(|a⟩⟨b|)       (a 4 × 4 matrix for one qubit)",
          "J(E) = d · (I ⊗ E)(|Φ⟩⟨Φ|),    |Φ⟩ = (1/√d) Σₐ |a⟩|a⟩",
          "E is completely positive  ⇔  J(E) ≥ 0 (no negative eigenvalues)",
          "E is trace preserving     ⇔  Tr_out J(E) = I",
          "E(ρ) = Tr_in [ J(E) (ρᵀ ⊗ I) ]",
        ], "Choi matrix definitions and tests. The last line is how the Qiskit Choi class evaluates a channel on a state."),
        p("The second line explains the test: J(E) is d times the output when half of a maximally entangled pair goes through the channel, so complete positivity makes it positive. The IBM course states the converse too (J ≥ 0 with Tr_out J = I is sufficient), and that two channels are equal exactly when their Choi matrices are. Wood, Biamonte and Cory list the same conditions (their Eqs. 3.33 and 3.35)."),
        example(
          "Depolarising: eigenvalues of J for several λ",
          "For E(ρ) = (1 − λ)ρ + λ I/2, J = (1 − λ)·(|00⟩ + |11⟩)(⟨00| + ⟨11|) + (λ/2) I₄. The first term has one non-zero eigenvalue, 2(1 − λ), on the Bell direction.",
          "So the eigenvalues are 2 − 3λ/2 once and λ/2 three times. At λ = 0.1 they are 1.85, 0.05, 0.05, 0.05. All positive: a valid channel.",
          "At λ = 1 (complete depolarising) they are 0.5 four times, J = ½ I₄, which is the matrix the IBM course gives for the completely depolarising channel.",
          "At λ = 4/3 they are 0, 2/3, 2/3, 2/3. The Bloch vector shrinks by 1 − λ = −1/3: it is turned inside out. This is the largest value Qiskit Aer allows, where the channel becomes an equal mixture of X, Y and Z errors.",
          "At λ = 1.5 they are −0.25, 0.75, 0.75, 0.75. The map still sends every qubit state to a state (the Bloch vector becomes −0.5 times itself), but it is not completely positive. At λ = 2 it is ρ → I − ρ = YρᵀY, the ideal universal NOT, with eigenvalues −1, 1, 1, 1, like the transpose.",
        ),
        p("The transpose gives J(T) = SWAP, eigenvalues 1, 1, 1 and −1: it preserves trace and fails only the positivity test."),
        table(
          ["Map", "Choi eigenvalues", "Tr_out J = I?", "Channel?"],
          [
            ["Depolarising λ = 0.1", "1.85, 0.05, 0.05, 0.05", "yes", "yes, needs 4 Kraus operators"],
            ["Depolarising λ = 4/3", "0, 0.667, 0.667, 0.667", "yes", "yes, 3 Kraus operators (X, Y, Z)"],
            ["Depolarising λ = 1.5", "−0.25, 0.75, 0.75, 0.75", "yes", "no"],
            ["Amplitude damping γ = 0.2", "1.8, 0.2, 0, 0", "yes", "yes, 2 Kraus operators"],
            ["Transpose", "−1, 1, 1, 1", "yes", "no"],
          ],
          "Choi eigenvalues from numpy.linalg.eigvalsh. For a valid channel, the number of non-zero eigenvalues is the fewest Kraus operators it needs.",
        ),
        h3("From the Choi matrix back to Kraus operators"),
        p("Write J = Σₖ |vₖ⟩⟨vₖ| with each eigenvector scaled by the square root of its eigenvalue, cut each vₖ into d blocks of length d and use the blocks as columns: each result is a Kraus operator, as the IBM course’s representation-equivalence page shows. For amplitude damping with γ = 0.2, J = [[1, 0, 0, 0.89443], [0, 0, 0, 0], [0, 0, 0.2, 0], [0.89443, 0, 0, 0.8]]. Its eigenvalue 0.2 sits on |10⟩ and gives √0.2|0⟩⟨1| = K₁; the eigenvalue 1.8 sits on (|00⟩ + 0.89443|11⟩)/√1.8 and gives diag(1, 0.89443) = K₀."),
      ],
    },
    {
      id: "unitary-freedom",
      heading: "One channel, many Kraus sets",
      blocks: [
        p("Two Kraus sets {Aₖ} and {Bⱼ} describe the same channel exactly when one is a unitary mixture of the other: Bⱼ = Σₖ uⱼₖ Aₖ with u a unitary matrix, after padding the shorter list with zero operators so both have the same length. Preskill’s notes state this in Section 3.2.1 (Eqs. 3.33 to 3.35) and justify it in Section 3.3.1. In the dilation picture, u is a change of basis in the environment."),
        example(
          "Dephasing with a coherence factor of 0.6, two ways",
          "Set A is the phase-flip form with p = 0.2: A₀ = √0.8 I = 0.89443 I and A₁ = √0.2 Z = 0.44721 Z. The off-diagonal entries of ρ are multiplied by 1 − 2p = 0.6.",
          "Set B is the phase-damping form: B₀ = diag(1, 0.6) and B₁ = diag(0, 0.8). Completeness: diag(1, 0.36 + 0.64) = I. Coherence is multiplied by 1 × 0.6 + 0 × 0.8 = 0.6, populations are untouched. Same channel.",
          "The mixing: B₀ = 0.89443 A₀ + 0.44721 A₁ and B₁ = 0.44721 A₀ − 0.89443 A₁, so u = [[0.89443, 0.44721], [0.44721, −0.89443]], an orthogonal reflection.",
          "A third form, from Preskill’s Section 3.4.2, uses three operators √(1 − q) I, √q |0⟩⟨0| and √q |1⟩⟨1|, which multiply coherence by 1 − q. With q = 0.4 it is again the same channel. A 3 × 3 unitary relates it to set A padded with a zero operator.",
          "All three sets have the same Choi matrix, [[1, 0, 0, 0.6], [0, 0, 0, 0], [0, 0, 0, 0], [0.6, 0, 0, 1]], with eigenvalues 1.6, 0.4, 0, 0. Diagonalising it returns set A (up to signs), so two operators are the minimum.",
        ),
        p("The first section’s controlled-RY example produced set B. So a physical story (the environment learns which-path information) and a random Z kick with probability p describe identical dephasing, and no experiment on the system alone can tell them apart. Simulators exploit this by picking the cheapest Kraus form to sample."),
        callout("Kraus operators are not error events", "It is tempting to read √p Z as the statement that a Z error happened with probability p. That reading is fine for set A, but set B describes the same channel with no Z in sight, and a unitary mixing can produce sets where no operator is proportional to a unitary at all. The Kraus operators are a bookkeeping choice; only the channel is physical."),
      ],
    },
    {
      id: "ptm",
      heading: "Pauli channels and the Pauli transfer matrix",
      blocks: [
        p("Since I, X, Y and Z form a basis for 2 × 2 matrices, the four outputs E(I), E(X), E(Y), E(Z) determine a qubit channel. The Qiskit PTM class stores them as"),
        math([
          "R_ij = (1/2ⁿ) Tr[ Pᵢ E(Pⱼ) ],     P = I, X, Y, Z for n = 1",
          "ρ = ½ (I + x X + y Y + z Z)   ⇔   vector (1, x, y, z)",
          "E acts as (1, x, y, z) → R (1, x, y, z)",
        ], "The Pauli transfer matrix (PTM). Qiskit orders the n-qubit Pauli basis lexicographically and cites Wood, Biamonte and Cory for the construction."),
        p("Every entry of R is real. The first row of a trace-preserving channel is (1, 0, 0, 0). A channel with E(I) = I is called unital; its first column is also (1, 0, 0, 0)."),
        table(
          ["Channel", "Column I", "Column X", "Column Y", "Column Z"],
          [
            ["Bit flip, p = 0.1", "(1, 0, 0, 0)", "(0, 1, 0, 0)", "(0, 0, 0.8, 0)", "(0, 0, 0, 0.8)"],
            ["Phase flip, p = 0.1", "(1, 0, 0, 0)", "(0, 0.8, 0, 0)", "(0, 0, 0.8, 0)", "(0, 0, 0, 1)"],
            ["Depolarising, λ = 0.1", "(1, 0, 0, 0)", "(0, 0.9, 0, 0)", "(0, 0, 0.9, 0)", "(0, 0, 0, 0.9)"],
            ["Amplitude damping, γ = 0.2", "(1, 0, 0, 0.2)", "(0, 0.89443, 0, 0)", "(0, 0, 0.89443, 0)", "(0, 0, 0, 0.8)"],
          ],
          "Pauli transfer matrices, written column by column, computed from the Kraus operators with R_ij = ½ Tr[Pᵢ E(Pⱼ)]. QuantumAtlas calculation in NumPy.",
        ),
        p("A bit flip leaves X alone and multiplies Y and Z by 1 − 2p = 0.8. A phase flip does the same with the roles of X and Z swapped. Depolarising multiplies all three by 1 − λ = 0.9. Amplitude damping is the odd one out: its X and Y entries are √(1 − γ) = 0.89443, its Z entry is 1 − γ = 0.8, and its I column has a 0.2 in the Z row. That entry means E(I) = I + 0.2 Z, so the maximally mixed state is not a fixed point: amplitude damping is not unital."),
        h3("Pauli channels"),
        p("The first three rows are Pauli channels: E(ρ) = p_I ρ + p_X XρX + p_Y YρY + p_Z ZρZ, with probabilities that sum to one. Their PTMs are diagonal, diag(1, λ_x, λ_y, λ_z), and the probabilities follow from a 4 × 4 sign pattern. A diagonal PTM is a valid channel exactly when all four are non-negative."),
        math([
          "p_I = (1 + λ_x + λ_y + λ_z)/4      p_X = (1 + λ_x − λ_y − λ_z)/4",
          "p_Y = (1 − λ_x + λ_y − λ_z)/4      p_Z = (1 − λ_x − λ_y + λ_z)/4",
          "bit flip 0.1:  λ = (1, 0.8, 0.8)  →  p = (0.9, 0.1, 0, 0)",
          "depolarising 0.1:  λ = (0.9, 0.9, 0.9)  →  p = (0.925, 0.025, 0.025, 0.025)",
          "λ = (−0.5, −0.5, −0.5):  p_I = −0.125  →  not a channel",
        ], "From the diagonal of a PTM to Pauli error probabilities. The last line is the λ = 1.5 depolarising map of the Choi section, rejected again."),
        p("The depolarising line shows the conversion between conventions in numbers: λ = 0.1 means a 2.5% chance of each of X, Y and Z, a 7.5% total Pauli error, which is Preskill’s p = 3λ/4."),
        example(
          "Pauli twirling amplitude damping",
          "Average the channel over the four Paulis: ρ → ¼ Σ_P P E(PρP) P. This removes every off-diagonal PTM entry and keeps the diagonal.",
          "For amplitude damping with γ = 0.2 the result has PTM diag(1, 0.89443, 0.89443, 0.8). The 0.2 that made the channel non-unital is gone.",
          "Its Pauli probabilities are p_I = 0.89721, p_X = p_Y = 0.05 and p_Z = 0.00279.",
          "p_I equals the process fidelity of the original channel (the fidelity section computes 0.89721 independently). Twirling reshapes the noise without changing this figure, which is why many mitigation methods twirl first and then model a Pauli channel.",
        ),
      ],
    },
    {
      id: "bloch-picture",
      heading: "What channels do to the Bloch ball",
      blocks: [
        p("Split the PTM into its pieces. With r = (x, y, z) the Bloch vector, every one-qubit channel is an affine map r → M r + c, where M is the lower-right 3 × 3 block and c is the lower part of the first column. The ball of all states goes to an ellipsoid, possibly moved off centre."),
        table(
          ["Channel", "M (diagonal)", "Shift c", "Image of the Bloch ball"],
          [
            ["Bit flip, p = 0.1", "(1, 0.8, 0.8)", "(0, 0, 0)", "squashed along y and z, x axis kept"],
            ["Phase flip, p = 0.1", "(0.8, 0.8, 1)", "(0, 0, 0)", "squashed in the x–y plane, poles kept"],
            ["Depolarising, λ = 0.1", "(0.9, 0.9, 0.9)", "(0, 0, 0)", "smaller ball, radius 0.9"],
            ["Amplitude damping, γ = 0.2", "(0.894, 0.894, 0.8)", "(0, 0, 0.2)", "ellipsoid moved up towards |0⟩, touching the north pole"],
          ],
          "The affine Bloch-vector map of each channel, read from the PTM table.",
        ),
        p("The amplitude damping image touches the north pole at 0.2 + 0.8 = 1: the ground state |0⟩ passes through unchanged, and every other point moves towards it."),
        diagram("bloch-channels", "Cut through the Bloch ball in the x–z plane under three channels, drawn for larger noise than the table above. Left: dephasing squeezes the ball sideways and keeps the z axis. Middle: amplitude damping at t = T₁ (γ ≈ 0.63) shrinks the ball to about 0.61 across and 0.37 high and shifts it up towards |0⟩. Right: depolarising shrinks it evenly to 0.7 of its radius. The dashed circle is the set of pure states and the shaded region the states reachable after the channel."),
        p("A unitary rotates the ball rigidly. The channels above shorten Bloch vectors, which is loss of purity: purity equals (1 + |r|²)/2. For the state of the Kraus section, |r| fell from 1 to 0.8544 under phase flip (purity 0.865) and to 0.9798 under amplitude damping (purity 0.98)."),
        callout("Not every ellipsoid is allowed", "Complete positivity rules out some shapes that fit inside the ball. The λ = 1.5 map shrinks the ball to radius 0.5 and inverts it: the image fits easily, yet the Choi test rejects it. Inversion contains a reflection, as the transpose does; only shrinking to radius 1/3 or less rescues it."),
      ],
    },
    {
      id: "composition",
      heading: "Composing channels, and running them backwards",
      blocks: [
        p("Apply E₁ and then E₂: the Kraus operators are all products Bⱼ Aₖ, and the PTMs multiply as R_total = R₂ R₁. For Pauli channels the diagonal entries multiply entry by entry."),
        example(
          "Depolarising factors multiply",
          "Three gates with depolarising parameters 0.02, 0.01 and 0.05, chosen here as an illustration, shrink the Bloch vector by 0.98 × 0.99 × 0.95 = 0.92169.",
          "That is one depolarising channel with λ = 1 − 0.92169 = 0.07831, slightly less than the sum 0.08.",
          "For long sequences: 1,000 gates each with λ = 0.001 shrink the Bloch vector by 0.999¹⁰⁰⁰ = 0.36770.",
        ),
        example(
          "Bit flip followed by phase flip",
          "Bit flip with p = 0.1 has PTM diagonal (1, 1, 0.8, 0.8); phase flip with 0.05 has (1, 0.9, 0.9, 1). The product is (1, 0.9, 0.72, 0.8).",
          "Converting to Pauli probabilities: p_I = 0.855, p_X = 0.095, p_Y = 0.005 and p_Z = 0.045. These are 0.9 × 0.95, 0.1 × 0.95, 0.1 × 0.05 and 0.9 × 0.05: the Y entry is the run in which both errors happened, since XZ is proportional to Y.",
        ),
        p("Order does matter once a non-unital channel is involved. Take amplitude damping with γ = 0.2 and bit flip with p = 0.1, and start from |1⟩. Damping first leaves P(1) = 0.8, then the flip gives 0.8 × 0.9 + 0.2 × 0.1 = 0.74. Flipping first gives P(1) = 0.9, then damping gives 0.9 × 0.8 = 0.72. In PTM form the products differ only in the shift entry: 0.16 for damping then flip, 0.2 for flip then damping."),
        p("Two amplitude-damping steps with γ₁ = 0.2 and γ₂ = 0.3 make one with γ = 1 − 0.8 × 0.7 = 0.44, the rule behind the e^(−t/T1) law of the T1 lesson."),
        h3("The inverse of a channel is not a channel"),
        p("To undo depolarising with λ = 0.1, a map must stretch the Bloch vector by 1/0.9 = 1.11111. Its Choi eigenvalues are 2.16667 and −0.05556 three times, so no device can apply it. Temme, Bravyi and Gambetta’s probabilistic error cancellation gets round this by writing the inverse as a signed mixture of Pauli operations."),
        math([
          "D⁻¹(ρ) = η₁ ρ + η (XρX + YρY + ZρZ)",
          "η₁ = 1 + 3λ/(4(1 − λ)) = 1.08333,     η = −λ/(4(1 − λ)) = −0.02778     (λ = 0.1)",
          "cost γ = |η₁| + 3|η| = (1 + λ/2)/(1 − λ) = 1.16667,     sampling overhead γ² = 1.36111",
        ], "Quasi-probability inverse of one-qubit depolarising noise, with the coefficients given in the supplementary section of Temme, Bravyi and Gambetta. I checked that its PTM is diag(1, 1.11111, 1.11111, 1.11111) and that it composes with the channel to the identity."),
        p("Each gate to be cleaned multiplies the cost: for 10 gates at λ = 0.1, γ¹⁰ = 4.67 and the number of shots grows by γ²⁰ = 21.8. Temme and coauthors report that their six-qubit, depth-20 example with ε = 0.01 has an overall γ of about 4.3; I recomputed their formula and get 4.33. The error mitigation lesson takes this further."),
      ],
    },
    {
      id: "fidelity",
      heading: "Process fidelity and average gate fidelity",
      blocks: [
        p("Two single-number figures are standard. Michael Nielsen’s 2002 note defines the average fidelity as ⟨ψ|E(ψ)|ψ⟩ averaged over all pure inputs (his Eq. 1), and the entanglement (or process) fidelity F_pro as the overlap of a maximally entangled state with itself after E acts on one half. His Eq. 3, credited to the Horodecki family, ties them together."),
        math([
          "F_avg = (d F_pro + 1)/(d + 1)",
          "F_pro = ⟨Φ|(I ⊗ E)(|Φ⟩⟨Φ|)|Φ⟩ = (1/d²) Σₖ |Tr Kₖ|² = Tr(R)/d²",
          "one qubit:  F_avg = (2 F_pro + 1)/3 = (Tr R + 2)/6",
        ], "Fidelity to the identity. For a target unitary U, apply the same formulas to the channel ρ → U†E(ρ)U."),
        p("The quickest route is to add the PTM diagonal and divide by d². The final line agrees with the qubit case of Nielsen’s Eq. 17, which for the identity target with the Pauli basis gives (Σ_P Tr[P E(P)] + 4)/12."),
        table(
          ["Channel", "Tr R", "F_pro", "F_avg", "Six-state average"],
          [
            ["Bit flip, p = 0.1", "3.6", "0.9", "0.93333", "0.93333"],
            ["Phase flip, p = 0.1", "3.6", "0.9", "0.93333", "0.93333"],
            ["Depolarising, λ = 0.1", "3.7", "0.925", "0.95", "0.95"],
            ["Amplitude damping, γ = 0.2", "3.58885", "0.89721", "0.93148", "0.93148"],
          ],
          "Fidelities from the PTM table. The last column averages ⟨ψ|E(ψ)|ψ⟩ over |0⟩, |1⟩, |±⟩ and |±i⟩, which is exact for this quadratic quantity because those six states form a 2-design. QuantumAtlas calculation in NumPy.",
        ),
        example(
          "Amplitude damping by hand",
          "Tr K₀ = 1 + √0.8 = 1.89443 and Tr K₁ = 0, so F_pro = 1.89443²/4 = 0.89721.",
          "F_avg = (2 × 0.89721 + 1)/3 = 0.93148. The average infidelity, 0.06852, is two thirds of the process infidelity 0.10279.",
          "Check: |0⟩ keeps fidelity 1, |1⟩ drops to 0.8 and each equator state to ½(1 + √0.8) = 0.94721; their six-state average is 0.93148.",
        ),
        example(
          "A two-qubit depolarising gate",
          "Take λ = 0.02 as an illustration: E(ρ) = 0.98ρ + 0.02 I/4, whose PTM is 1 on the identity and 0.98 on the other 15 two-qubit Paulis.",
          "F_pro = (1 + 15 × 0.98)/16 = 0.98125, which equals 1 − 15λ/16.",
          "F_avg = (4 × 0.98125 + 1)/5 = 0.985. The average gate error 0.015 is 4/5 of the process error 0.01875, which is 3λ/4.",
        ),
        p("The gate fidelity and benchmarking lesson covers how these are measured; randomised benchmarking reports F_avg, while a Pauli error is 1 − F_pro."),
      ],
    },
    {
      id: "measurement",
      heading: "Measurement as a channel",
      blocks: [
        p("A measurement uses operators Mₘ with Σₘ Mₘ†Mₘ = I, like Kraus operators, but the outcome is recorded. Outcome m occurs with probability pₘ = Tr(Mₘ ρ Mₘ†), and the state afterwards is Mₘ ρ Mₘ†/pₘ. Each map ρ → Mₘ ρ Mₘ† on its own is completely positive but lowers the trace; the collection of them, one per outcome, is called a quantum instrument. Forget the outcome and you add the pieces back into a single CPTP channel."),
        example(
          "A weak measurement on |+⟩",
          "Take M₀ = diag(√0.9, √0.3) and M₁ = diag(√0.1, √0.7). Completeness: diag(0.9 + 0.1, 0.3 + 0.7) = I.",
          "On |+⟩: p₀ = (0.9 + 0.3)/2 = 0.6 and p₁ = 0.4.",
          "After outcome 0 the state is [[0.75, 0.43301], [0.43301, 0.25]], still pure and pulled towards |0⟩; after outcome 1 it is [[0.125, 0.33072], [0.33072, 0.875]].",
          "Ignoring the outcome gives Σₘ Mₘ ρ Mₘ† = [[0.5, 0.3921], [0.3921, 0.5]]. The populations are untouched, but the coherence fell from 0.5 to 0.3921: a dephasing channel with factor 0.78419 = √0.27 + √0.07.",
        ),
        p("A final projective measurement is a channel from a qubit to a classical bit, ρ → Σₘ Tr(Πₘ ρ) |m⟩⟨m|, and readout errors are a further classical channel on that bit. With illustrative error rates P(read 1 | 0) = 0.02 and P(read 0 | 1) = 0.05, the effective measurement has elements E₀ = diag(0.98, 0.05) and E₁ = diag(0.02, 0.95). They add to I but are not projectors, and |+⟩ reads 0 with probability 0.515. The readout errors lesson covers such confusion matrices."),
        callout("Mid-circuit measurement and feed-forward", "When a result controls a later gate, the sequence is still one channel: sum over outcomes of each conditioned branch. The site’s widgets apply only unitary gates, so they show the ancilla picture instead."),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        p("Every answer was checked in NumPy; the matrices are small enough for pencil."),
        check(
          [
            "In the controlled-RY picture of the first section, which angle φ produces a reduced state with coherence 0.4 from |+⟩, and what are the Kraus operators?",
            "The coherence is cos(φ/2)/2 = 0.4, so cos(φ/2) = 0.8 and φ = 2 arccos(0.8) = 1.28700 rad. The Kraus operators are K₀ = diag(1, 0.8) and K₁ = diag(0, 0.6). Check: K₀†K₀ + K₁†K₁ = diag(1, 0.64 + 0.36) = I.",
          ],
          [
            "Is the map ρ → ½(ρ + ZρZ) + 0.1 X a channel?",
            "No, on two counts. It is not linear: the zero matrix is sent to 0.1 X instead of 0. And it is not even positive: |0⟩⟨0| goes to [[1, 0.1], [0.1, 0]], whose eigenvalues are 1.0099 and −0.0099. A legitimate constant shift has to be written as Tr(ρ) times a fixed matrix, as in amplitude damping’s E(I) = I + γZ, and the result must pass the Choi test.",
          ],
          [
            "Write a Kraus set for E(ρ) = 0.7ρ + 0.3 XρX and check completeness. What is its PTM?",
            "K₀ = √0.7 I = 0.83666 I and K₁ = √0.3 X = 0.54772 X. Σ K†K = 0.7 I + 0.3 I = I. It is a bit flip with p = 0.3, so the PTM is diag(1, 1, 0.4, 0.4).",
          ],
          [
            "Find the Choi eigenvalues of depolarising with λ = 0.5. How many Kraus operators does it need?",
            "2 − 3λ/2 = 1.25 once and λ/2 = 0.25 three times. All four are non-zero, so four Kraus operators are needed, and a Stinespring dilation needs a two-qubit environment.",
          ],
          [
            "Two Kraus sets: {√0.9 I, √0.1 Z} and {diag(1, a), diag(0, b)}. Find a and b so they describe the same channel, and the unitary that links them.",
            "The first multiplies coherence by 0.8, so a = 0.8 and b = √(1 − 0.64) = 0.6. From diag(1, 0.8) = u₀₀ √0.9 I + u₀₁ √0.1 Z, u₀₀ = 0.94868 and u₀₁ = 0.31623; the second row is (0.31623, −0.94868), an orthogonal matrix.",
          ],
          [
            "Compute the PTM of amplitude damping with γ = 0.36 and the image of the Bloch ball.",
            "Entries √(1 − γ) = 0.8 for X and Y, 1 − γ = 0.64 for Z, and a shift of 0.36 in the Z row of the I column. The image is an ellipsoid with semi-axes 0.8, 0.8 and 0.64, centred at z = 0.36, whose top reaches 0.36 + 0.64 = 1, the state |0⟩.",
          ],
          [
            "A diagonal PTM has λ = (0.6, 0.6, −0.2). Is it a valid channel? Give its Pauli probabilities.",
            "p_I = (1 + 0.6 + 0.6 − 0.2)/4 = 0.5, p_X = (1 + 0.6 − 0.6 + 0.2)/4 = 0.3, p_Y = (1 − 0.6 + 0.6 + 0.2)/4 = 0.3, p_Z = (1 − 0.6 − 0.6 − 0.2)/4 = −0.1. One probability is negative, so the map is not completely positive. The Choi eigenvalues of a Pauli-diagonal map are 2p_I, 2p_X, 2p_Y and 2p_Z, here 1, 0.6, 0.6 and −0.2.",
          ],
          [
            "A one-qubit gate’s error channel has PTM diagonal (1, 0.995, 0.995, 0.99). What are F_pro and F_avg?",
            "Tr R = 3.98, F_pro = 3.98/4 = 0.995, F_avg = (3.98 + 2)/6 = 0.99667. The average gate error 0.00333 is two thirds of the process error 0.005.",
          ],
          [
            "What is the cost γ of cancelling one-qubit depolarising noise with λ = 0.02, and how many times more shots do 50 such gates need?",
            "γ = (1 + 0.01)/0.98 = 1.03061 per gate. For 50 gates γ⁵⁰ = 4.52, and the shot overhead is its square, about 20.4.",
          ],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Lecture Notes for Physics 219, Chapter 3: Foundations II: Measurement and Evolution",
      url: "https://www.preskill.caltech.edu/ph219/chap3_15.pdf",
      publisher: "J. Preskill, California Institute of Technology (2015), PDF",
      note: "Opened 22 December 2026. Checked: the operator-sum form E(ρ) = Σ M ρ M† (Eq. 3.32) with Σ M†M = I (Eq. 3.25) and the name TPCP map; unitary freedom N_µ = Σ V_µa M_a (Eqs. 3.33 to 3.35, Section 3.2.1, with the HJW justification in Section 3.3.1); the transpose as positive but not completely positive, giving SWAP on a maximally entangled pair (Section 3.2.6, Eqs. 3.66 to 3.69); channel-state duality and the minimal number of Kraus operators as a rank (Section 3.3.1); the unitary (Stinespring) representation (Section 3.3.2, Eq. 3.80); the depolarising channel with Kraus operators √(1 − p) I and √(p/3) σ (Eq. 3.85) and Bloch shrink 1 − 4p/3 (Eq. 3.96); the amplitude-damping unitary |1⟩|0⟩ → √(1 − p)|1⟩|0⟩ + √p|0⟩|1⟩ (Eq. 3.111) and Kraus operators (Eq. 3.112).",
    },
    {
      title: "Representations of channels (General Formulation of Quantum Information)",
      url: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/quantum-channels/representations-of-channels",
      publisher: "IBM Quantum Learning (course by John Watrous)",
      note: "Opened 22 December 2026. Checked: the Kraus form with Σ A†A = I described as equivalent to trace preservation; the Stinespring form Tr_W(U(|0⟩⟨0| ⊗ ρ)U†); the Choi matrix J(Φ) = Σ |a⟩⟨b| ⊗ Φ(|a⟩⟨b|) with the input label first, J/n as the output of the maximally entangled state, the conditions J ≥ 0 and Tr_Y J = I, and that equal Choi matrices mean equal channels; examples including J = ½ I ⊗ I for the completely depolarising channel and the statement that it needs four Kraus matrices.",
    },
    {
      title: "Representation equivalence (General Formulation of Quantum Information)",
      url: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/quantum-channels/representation-equivalence",
      publisher: "IBM Quantum Learning (course by John Watrous)",
      note: "Opened 22 December 2026. Checked: the equivalence of the channel, Choi, Kraus and Stinespring descriptions proved as a cycle; Kraus operators built from a decomposition J = Σ |ψ_k⟩⟨ψ_k| of the Choi matrix; the Stinespring unitary whose first block column stacks the Kraus operators, completed by Gram–Schmidt; the remark that the non-uniqueness of the Choi decomposition mirrors the freedom in choosing Kraus operators.",
    },
    {
      title: "Tensor networks and graphical calculus for open quantum systems",
      url: "https://arxiv.org/pdf/1111.6950",
      publisher: "C. J. Wood, J. D. Biamonte, D. G. Cory, arXiv:1111.6950 (full text PDF)",
      note: "Opened 22 December 2026 (full text). Checked: the column-convention Choi matrix Σ |i⟩⟨j| ⊗ E(|i⟩⟨j|) (Eq. 3.22) with the input space first; the conditions Tr_Y Λ = 1_X for trace preservation (Eq. 3.33) and Λ ≥ 0 for complete positivity (Eq. 3.35); the Stinespring form with an isometry and the construction A = Σ K_α ⊗ |α⟩ (Eq. 4.29); the statement that at most dim L(X, Y), d² for a d-dimensional system, Kraus operators are needed and that the count from a spectral decomposition equals the Choi rank; the change to the Pauli basis for superoperators (Section V B).",
    },
    {
      title: "qiskit.quantum_info.Kraus (Qiskit API documentation)",
      url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Kraus",
      publisher: "IBM Quantum / Qiskit",
      note: "Opened 22 December 2026. Checked: the Kraus representation E(ρ) = Σ A_i ρ A_i†, the generalised form Σ A_i ρ B_i† for general maps, the methods is_cp, is_tp and is_cptp, and the citation of Wood, Biamonte and Cory.",
    },
    {
      title: "qiskit.quantum_info.Choi (Qiskit API documentation)",
      url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Choi",
      publisher: "IBM Quantum / Qiskit",
      note: "Opened 22 December 2026. Checked: the definition Λ = Σ |i⟩⟨j| ⊗ E(|i⟩⟨j|); the evaluation rule E(ρ) = Tr₁[Λ(ρᵀ ⊗ I)]; the is_cp, is_tp and is_cptp tests with default tolerances 1e-08 and 1e-05.",
    },
    {
      title: "qiskit.quantum_info.PTM (Qiskit API documentation)",
      url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.PTM",
      publisher: "IBM Quantum / Qiskit",
      note: "Opened 22 December 2026. Checked: the Pauli transfer matrix entries R_ij = (1/2ⁿ) Tr[P_i E(P_j)], the Pauli basis in lexicographic order, the Pauli-basis vectorisation with factor √(1/2ⁿ), and the citation of Wood, Biamonte and Cory.",
    },
    {
      title: "qiskit_aer.noise.depolarizing_error (Qiskit Aer documentation)",
      url: "https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.noise.depolarizing_error.html",
      publisher: "Qiskit Aer",
      note: "Opened 22 December 2026. Checked: the channel E(ρ) = (1 − λ)ρ + λ Tr[ρ] I/2ⁿ; the allowed range 0 ≤ λ ≤ 4ⁿ/(4ⁿ − 1), which is 4/3 for one qubit; λ = 1 as the completely depolarising channel; and the maximum value as a uniform Pauli error channel.",
    },
    {
      title: "A simple formula for the average gate fidelity of a quantum dynamical operation",
      url: "https://arxiv.org/pdf/quant-ph/0205035",
      publisher: "M. A. Nielsen, arXiv:quant-ph/0205035 (2002), full text PDF; DOI 10.1016/S0375-9601(02)01272-0",
      note: "Opened 22 December 2026 (full text). Checked: the average fidelity as an integral over the uniform measure on pure states (Eqs. 1 and 2); the entanglement fidelity as the overlap of a maximally entangled state with itself after the channel acts on one half; the relation F = (d F_e + 1)/(d + 1), credited to the Horodecki family (Eq. 3); and the formula as a sum over a unitary operator basis (Eq. 17).",
    },
    {
      title: "Error mitigation for short-depth quantum circuits",
      url: "https://arxiv.org/pdf/1612.02058",
      publisher: "K. Temme, S. Bravyi, J. M. Gambetta, arXiv:1612.02058 (full text PDF)",
      note: "Opened 22 December 2026 (full text). Checked: probabilistic error cancellation as a quasi-probability decomposition with γ ≥ 1 (Eqs. 41 and 42); the depolarising channel (1 − ε)ρ + ε I/2ᵏ and its inverse as a signed Pauli combination with η₁ = 1 + 3ε/(4(1 − ε)) and η = −ε/(4(1 − ε)), cost (1 + ε/2)/(1 − ε) for one qubit (supplementary Section V); the sampling cost set by γ² (Eq. 9); the example of 6 qubits, depth 20 and ε = 0.01 with γ of about 4.3 as reported by the authors.",
    },
  ],
};
