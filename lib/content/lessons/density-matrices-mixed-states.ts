import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const densityLesson: Lesson = {
  slug: "density-matrices-mixed-states",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Density Matrices & Mixed States",
  seoTitle: "Density Matrices and Mixed States Explained: Purity, Partial Trace, Entropy and Noise Channels",
  description:
    "The density matrix formalism from the ground up: pure and mixed states, ensembles that give the same state, measurement and evolution, the Bloch ball and purity, partial trace and entanglement entropy, and the dephasing, amplitude damping and depolarising channels with Kraus operators and worked numbers.",
  intro: [
    "State vectors describe a qubit that is perfectly isolated and perfectly known. Real qubits are neither. They are prepared imperfectly, they leak information into their surroundings, and they are usually entangled with something else. To describe them honestly we need a bigger object than the state vector: the density matrix.",
    "The density matrix handles three situations in one framework. It describes ordinary quantum states, it describes classical uncertainty about which state you have, and it describes a part of an entangled system whose partner you are ignoring. It is also the language of noise: every decoherence process, from T₁ decay to the errors that quantum error correction fights, is a map from density matrices to density matrices.",
    "You need the linear algebra and tensor-product lessons from Level 0 and the Level 2 lessons on superposition, entanglement and gates. Every number in this lesson was computed by direct matrix calculation.",
  ],
  youWillLearn: [
    "The definition of a density matrix and its three defining properties.",
    "Why different ensembles can give exactly the same state, and what that means physically.",
    "How to compute measurement probabilities and expectation values with the trace.",
    "Purity, the Bloch ball and eigenvalues of a qubit density matrix.",
    "Partial trace, and why half of a Bell pair is maximally mixed.",
    "Von Neumann entropy and entanglement entropy.",
    "Noise as channels: Kraus operators, dephasing, amplitude damping and depolarising, with T₁ and T₂.",
  ],
  prerequisites: [
    { slug: "linear-algebra-for-quantum-computing", title: "Linear Algebra for Quantum Computing" },
    { slug: "entanglement", title: "Entanglement" },
    { slug: "quantum-gates", title: "Quantum Gates" },
  ],
  next: [
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "quantum-networking-fundamentals", title: "Quantum Networking Fundamentals" },
    { slug: "quantum-simulation-deep-dive", title: "Quantum Simulation Deep Dive" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the tutorial “The modern tools of quantum mechanics” (arXiv 1110.6815) and confirmed its statements on density operators, purity, the Bloch representation, partial trace, Kraus operators and the depolarising channel. It does not cover amplitude damping or dephasing, so those two channels are written from standard textbook knowledge and checked here by direct calculation. Every matrix, eigenvalue, entropy and channel output in this lesson was computed with numerical linear algebra. The relation T₂ ≤ 2T₁ is a standard result that I did not reopen.",
  sections: [
    {
      id: "why",
      heading: "Why a state vector is not enough",
      blocks: [
        p("A state vector |ψ⟩ describes a pure state: the system is in one definite quantum state, and any uncertainty is the intrinsic uncertainty of quantum measurement. But two common situations do not fit."),
        ol(
          "Classical ignorance. A source prepares |0⟩ half the time and |1⟩ half the time, and you do not know which. There is no state vector for ‘one or the other, I don’t know which’. A superposition (|0⟩ + |1⟩)/√2 is something different: it gives certain results when measured in another basis.",
          "Part of an entangled system. Two qubits are in a Bell state. Neither qubit alone has a state vector, even though the pair does. Yet you can measure one of them and get sensible statistics. What describes that single qubit?",
          "Noise. A qubit interacts with its environment in ways you cannot track. After a while its behaviour is a blend of many possible evolutions."
        ),
        p("All three are handled by the density matrix, also called the density operator, written ρ (rho). It is a single matrix that encodes every statistic you can ever extract from the system. In the tutorial I opened (arXiv 1110.6815), a density operator is defined as a positive operator with unit trace, and the next section shows what that means."),
      ],
    },
    {
      id: "definition",
      heading: "Definition and the three properties",
      blocks: [
        p("For a pure state |ψ⟩, the density matrix is the outer product ρ = |ψ⟩⟨ψ|. For a qubit with |ψ⟩ = α|0⟩ + β|1⟩ this is the 2 × 2 matrix"),
        math(["ρ = [ |α|²    αβ* ]", "    [ α*β    |β|² ]"], "The diagonal entries are the probabilities of 0 and 1. The off-diagonal entries are the coherences."),
        p("For an ensemble, where the system is in state |ψᵢ⟩ with probability pᵢ, the density matrix is the weighted sum"),
        math(["ρ = Σᵢ pᵢ |ψᵢ⟩⟨ψᵢ|"]),
        p("Any valid density matrix has three properties, and any matrix with all three is the density matrix of some physical state."),
        ul(
          "Hermitian: ρ† = ρ. So its eigenvalues are real.",
          "Positive semidefinite: all eigenvalues are at least 0. They can be read as probabilities.",
          "Unit trace: Tr ρ = 1. The probabilities sum to 1."
        ),
        p("The diagonal entries in a chosen basis are the probabilities of the outcomes in that basis. The off-diagonal entries record how much quantum coherence, that is, superposition, the state has between the basis states. A classical mixture has zero off-diagonals in some basis. A pure superposition has the largest off-diagonals allowed."),
        example(
          "Four density matrices",
          "|0⟩⟨0| = [[1, 0], [0, 0]]. Definite 0, pure.",
          "|+⟩⟨+| = [[1/2, 1/2], [1/2, 1/2]]. Equal superposition. Diagonals say 50/50, off-diagonals 1/2 say the superposition is fully coherent. Pure.",
          "A 50/50 mixture of |0⟩ and |1⟩: ½|0⟩⟨0| + ½|1⟩⟨1| = [[1/2, 0], [0, 1/2]] = I/2. Diagonals also say 50/50 but the off-diagonals are 0: no coherence. This is the maximally mixed state.",
          "A 70/30 mixture of |0⟩ and |1⟩: [[0.7, 0], [0, 0.3]]. Mixed, with a bias towards 0.",
          "The first test of understanding: |+⟩⟨+| and I/2 both give 50/50 for a measurement in the 0/1 basis. They differ only in the off-diagonals, and the difference shows up when you measure in the ± basis: the first always gives +, the second gives + or − at random."
        ),
      ],
    },
    {
      id: "ensembles",
      heading: "Different ensembles, the same state",
      blocks: [
        p("A striking fact: many different ensembles produce exactly the same density matrix, and therefore exactly the same statistics for every possible measurement. So the ensemble is not physically meaningful by itself; only ρ is."),
        example(
          "Two recipes for the same state",
          "Recipe A: prepare |0⟩ or |1⟩, each with probability 1/2. Density matrix ½|0⟩⟨0| + ½|1⟩⟨1| = I/2.",
          "Recipe B: prepare |+⟩ or |−⟩, each with probability 1/2. ½|+⟩⟨+| + ½|−⟩⟨−| = ½[[1/2, 1/2], [1/2, 1/2]] + ½[[1/2, −1/2], [−1/2, 1/2]] = [[1/2, 0], [0, 1/2]] = I/2.",
          "I checked both by matrix arithmetic. They give the identical matrix I/2.",
          "So no experiment can tell whether the source was preparing 0 and 1 or + and −. Whatever you measure, in any basis, the two recipes give identical statistics.",
          "This has an important consequence for communication: you cannot use a mixed state to send information about which ensemble it came from. It is one reason that entanglement cannot be used to signal faster than light, which we use again below."
        ),
        p("Mathematically, the freedom comes from the eigendecomposition. A density matrix has a unique spectral decomposition into orthogonal eigenvectors with eigenvalue weights, but infinitely many other decompositions into non-orthogonal states. All of them are valid recipes for the same ρ."),
      ],
    },
    {
      id: "measurement",
      heading: "Measurement, expectation values and evolution",
      blocks: [
        p("Everything observable is computed with the trace. If a measurement outcome corresponds to a projector P, the probability of that outcome is Tr(Pρ). The expected value of an observable O is Tr(Oρ). For a pure state these reduce to the familiar |⟨φ|ψ⟩|² and ⟨ψ|O|ψ⟩."),
        example(
          "A mixed state measured in two bases",
          "Take ρ = ½|0⟩⟨0| + ½|+⟩⟨+|. Compute: ρ = ½[[1, 0], [0, 0]] + ½[[1/2, 1/2], [1/2, 1/2]] = [[3/4, 1/4], [1/4, 1/4]].",
          "Check the three properties: it is symmetric, its trace is 3/4 + 1/4 = 1, and its eigenvalues are about 0.854 and 0.146, both positive. ✓",
          "Probability of measuring 0: the (0, 0) entry, 3/4. Probability of 1: 1/4.",
          "Probability of measuring + (projector |+⟩⟨+|): ⟨+|ρ|+⟩ = ½(3/4 + 1/4 + 1/4 + 1/4) = 3/4. Probability of − is 1/4.",
          "Expectation values: ⟨Z⟩ = Tr(Zρ) = 3/4 − 1/4 = 1/2. ⟨X⟩ = Tr(Xρ) = 1/4 + 1/4 = 1/2. ⟨Y⟩ = 0.",
          "These three numbers, (1/2, 0, 1/2) for (X, Y, Z), are the Bloch vector of the state, used in the next section."
        ),
        h3("Evolution and measurement update"),
        p("A unitary gate U acts on a density matrix as ρ → UρU†. For a pure state this is the familiar |ψ⟩ → U|ψ⟩. After a measurement with outcome corresponding to projector P, and you learn the outcome, the state updates to PρP / Tr(Pρ). If you do not learn the outcome, it becomes the mixture Σ PₖρPₖ over outcomes k, which is exactly the dephasing in the measurement basis."),
        p("Notice that unitary evolution never changes the eigenvalues of ρ, because UρU† has the same eigenvalues as ρ. A mixed state stays mixed and a pure state stays pure under gates. Only measurement without readout, coupling to an environment, or discarding part of the system changes how mixed a state is."),
      ],
    },
    {
      id: "bloch",
      heading: "Purity and the Bloch ball",
      blocks: [
        p("How mixed is a state? The standard measure is the purity, Tr(ρ²), which equals the sum of the squared eigenvalues. The tutorial I opened states that purity ranges from 1/d to 1 for a d-dimensional system, with 1 exactly for pure states."),
        ul(
          "Pure state: eigenvalues (1, 0, …), purity 1.",
          "Maximally mixed qubit I/2: eigenvalues (1/2, 1/2), purity 1/2.",
          "Anything else for a qubit: purity strictly between 1/2 and 1."
        ),
        p("Every qubit density matrix can be written in terms of the Pauli matrices as"),
        math(["ρ = ½ (I + r_x X + r_y Y + r_z Z) = ½ (I + r · σ)"], "The Bloch vector r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩). The source I opened gives this form and states the bound |r| ≤ 1."),
        p("The three numbers (r_x, r_y, r_z) are the expectation values of X, Y and Z. The requirement that eigenvalues be non-negative translates into |r| ≤ 1. Pure states have |r| = 1 and lie on the surface of the Bloch sphere. Mixed states lie strictly inside the ball. The centre, r = 0, is the maximally mixed state I/2."),
        diagram("pure-vs-mixed", "Pure states on the surface, mixed states inside, the maximally mixed state at the centre."),
        p("Two useful formulas for a qubit follow directly. The eigenvalues are (1 ± |r|)/2, and the purity is (1 + |r|²)/2."),
        example(
          "From the earlier example",
          "The state ρ = [[3/4, 1/4], [1/4, 1/4]] has Bloch vector r = (1/2, 0, 1/2), so |r|² = 1/4 + 1/4 = 1/2 and |r| = 0.707.",
          "Eigenvalues: (1 ± 0.707)/2 = 0.854 and 0.146, matching the direct computation.",
          "Purity: (1 + 1/2)/2 = 0.75. Direct check: Tr(ρ²) = (3/4)² + 2(1/4)² + (1/4)² = 9/16 + 2/16 + 1/16 = 12/16 = 0.75. ✓",
          "This state is neither pure nor maximally mixed. It sits at distance 0.707 from the centre, partway to the surface along the direction between +z and +x."
        ),
        diagram("bloch-shrink", "Noise shrinks the Bloch vector. The length of r measures how much coherent information is left."),
      ],
    },
    {
      id: "composite",
      heading: "Composite systems and the partial trace",
      blocks: [
        p("Suppose two qubits A and B are in a joint state ρ_AB, and you can only access A. What is A’s state? The answer is the reduced density matrix, obtained by the partial trace over B, written ρ_A = Tr_B(ρ_AB). The tutorial states this is the unique operation that preserves the Born rule for the subsystem, which means that every statistic of A computed from ρ_A matches the statistic computed from the joint state."),
        p("Concretely, you sum over the basis states of B: the entry (i, j) of ρ_A is Σ_k ⟨i k|ρ_AB|j k⟩."),
        example(
          "Half of a Bell pair",
          "The Bell state is |Φ⁺⟩ = (|00⟩ + |11⟩)/√2. Its density matrix is ½(|00⟩⟨00| + |00⟩⟨11| + |11⟩⟨00| + |11⟩⟨11|).",
          "Trace out B. The terms with different B values, |00⟩⟨11| and |11⟩⟨00|, give ⟨k|k′⟩ with k ≠ k′, which is 0. They vanish.",
          "The surviving terms are ½|0⟩⟨0| (from B = 0) and ½|1⟩⟨1| (from B = 1). So ρ_A = ½|0⟩⟨0| + ½|1⟩⟨1| = I/2. I verified this by computing the partial trace numerically.",
          "The reduced state is maximally mixed, with purity 1/2 and Bloch vector 0, although the pair as a whole is pure.",
          "This is the signature of entanglement: the whole is in a definite pure state, while each part is as random as it can be. All the information is in the correlations between the parts."
        ),
        callout("No signalling", "Whatever Bob does to his half of a Bell pair, Alice’s reduced state stays I/2, because partial trace over B of any operation on B alone leaves ρ_A unchanged. That is why entanglement cannot send messages by itself. Compare the earlier point that two ensembles with the same ρ cannot be told apart."),
        h3("Purification"),
        p("The Bell example runs backwards as well. Any mixed state can be seen as one half of a pure state on a larger system, called a purification. Noise in a qubit can be thought of as entanglement with an environment that we are not tracking. This viewpoint is what turns decoherence from a mystery into ordinary quantum mechanics: the qubit and environment together obey a unitary evolution, and the density matrix of the qubit alone is what is left when the environment is traced out."),
      ],
    },
    {
      id: "entropy",
      heading: "Von Neumann entropy and entanglement entropy",
      blocks: [
        p("Entropy measures uncertainty. For a density matrix with eigenvalues λᵢ, the von Neumann entropy is"),
        math(["S(ρ) = − Σᵢ λᵢ log₂ λᵢ = − Tr(ρ log₂ ρ)"], "In bits when the logarithm is base 2."),
        p("It reduces to the Shannon entropy of the eigenvalue distribution. It is 0 for a pure state and reaches its maximum log₂ d for the maximally mixed state of dimension d."),
        example(
          "Entropies of the states so far",
          "Pure state: eigenvalues (1, 0), S = 0 bits.",
          "Maximally mixed qubit: eigenvalues (1/2, 1/2), S = 1 bit.",
          "The 70/30 mixture: S = −0.7 log₂ 0.7 − 0.3 log₂ 0.3 = 0.881 bits.",
          "The mixed state with eigenvalues 0.854 and 0.146 from the previous section: S = 0.601 bits.",
          "Half of a Bell pair: S = 1 bit. For a pure two-party state, this entropy of one half is a measure of how entangled the two parts are, called the entanglement entropy. A Bell pair has one bit of entanglement, which is why it is called an ebit.",
          "A product state has entanglement entropy 0."
        ),
        p("Entanglement entropy is a clean way to say how much entanglement a state has when the whole is pure. It is also one way to see why large entangled states are hard to simulate classically: states with high entanglement entropy across a cut need many parameters to describe."),
      ],
    },
    {
      id: "correlated",
      heading: "Classical correlation versus entanglement",
      blocks: [
        p("A good test of the formalism is to compare two states that look alike in the 0/1 basis. State C is a classical mixture: with probability 1/2 both qubits are 0, with probability 1/2 both are 1, so ρ_C = ½|00⟩⟨00| + ½|11⟩⟨11|. State B is the Bell state (|00⟩ + |11⟩)/√2. Measured in the 0/1 basis, both give 00 or 11 with equal probability and never 01 or 10."),
        example(
          "Telling them apart",
          "Measure the observable X⊗X, which asks whether the two qubits agree in the ± basis. For the Bell state, ⟨X⊗X⟩ = 1: the answer is always yes. For the classical mixture, ⟨X⊗X⟩ = 0: the outcome is random. I computed both traces numerically.",
          "Measure Z⊗Z: both states give ⟨Z⊗Z⟩ = 1, so this measurement cannot tell them apart.",
          "Purity: the Bell state has Tr(ρ²) = 1 (pure). The classical mixture has Tr(ρ²) = 0.5.",
          "Reduced states: tracing out either qubit gives I/2 for both. So looking at one qubit alone also fails to distinguish them.",
          "The difference lives entirely in the off-diagonal coherence between |00⟩ and |11⟩, which the Bell state has and the mixture lacks. It is detected only by joint measurements in a different basis. This is the same structure that CHSH tests exploit in the entanglement lesson."
        ),
        h3("Partial entanglement and mixed reduced states"),
        p("A product state has a pure reduced state, a Bell state has a maximally mixed one, and in between lies a continuum. Take |ψ⟩ = cos θ |00⟩ + sin θ |11⟩. Tracing out B gives ρ_A = diag(cos²θ, sin²θ)."),
        example(
          "A partially entangled pair",
          "Take θ = π/8 (22.5°). Then cos²θ = 0.854 and sin²θ = 0.146, so ρ_A = diag(0.854, 0.146).",
          "These are exactly the eigenvalues of the mixed state found earlier in this lesson from the 50/50 mixture of |0⟩ and |+⟩. That state is therefore the reduced state of a partially entangled pair: any mixed state is half of some pure state on a larger system.",
          "Entanglement entropy: S = −0.854 log₂ 0.854 − 0.146 log₂ 0.146 = 0.601 bits, between 0 for a product state (θ = 0) and 1 for a Bell state (θ = π/4).",
          "So the same density matrix can be read two ways: as ignorance about a preparation, or as a trace of entanglement with a partner. The mathematics does not distinguish them, and this is the point of the formalism."
        ),
      ],
    },
    {
      id: "channels",
      heading: "Noise as quantum channels",
      blocks: [
        p("Noise, measurement without readout and everything else that happens to a qubit in an environment can be described by a quantum channel, a map from density matrices to density matrices. The standard way to write one is with Kraus operators:"),
        math(["ε(ρ) = Σₖ Mₖ ρ Mₖ†,     Σₖ Mₖ† Mₖ = I"], "The second condition keeps the trace equal to 1. The tutorial I opened states this form as its theorem on quantum operations."),
        p("A unitary gate is the special case with a single operator M = U. A channel with several operators describes a random or environment-driven change: the state is ‘sent through’ operator M₁ with some weight, M₂ with another, and so on. Three channels cover most of what one needs for a qubit."),
        h3("Dephasing (phase flip)"),
        p("With probability p a Z is applied: ε(ρ) = (1 − p)ρ + p ZρZ. The Kraus operators are √(1 − p)·I and √p·Z, and I checked that Σ M†M = I. The diagonal entries do not change. The off-diagonal entries are multiplied by (1 − 2p)."),
        example(
          "Dephasing a superposition",
          "Start with |+⟩, ρ = [[1/2, 1/2], [1/2, 1/2]], purity 1.",
          "p = 0.1: off-diagonals become 0.5 × 0.8 = 0.4, and purity falls to 0.82.",
          "p = 0.25: off-diagonals 0.25, purity 0.625.",
          "p = 0.5: off-diagonals 0, the state is I/2, purity 0.5. All superposition is gone.",
          "The Bloch vector of |+⟩ is along x. Dephasing shrinks the x and y components by the factor (1 − 2p) and leaves z alone, squeezing the Bloch ball into a thin ellipsoid. This destroys phase information but leaves the 0/1 probabilities alone."
        ),
        h3("Amplitude damping (energy loss, T₁ decay)"),
        p("The excited state |1⟩ decays to |0⟩ with probability γ. The Kraus operators are M₀ = [[1, 0], [0, √(1 − γ)]] and M₁ = [[0, √γ], [0, 0]]. Population in |1⟩ is multiplied by (1 − γ), and the coherences by √(1 − γ). For a decay with time constant T₁, γ = 1 − e^(−t/T₁)."),
        example(
          "Decay with T₁ = 100 µs",
          "Start in |1⟩. After t = 50 µs, γ = 1 − e^(−0.5) = 0.393, so the population in |1⟩ is 0.607 and in |0⟩ is 0.393.",
          "After t = 100 µs = T₁: γ = 0.632, population in |1⟩ is e^(−1) = 0.368.",
          "After t = 200 µs: γ = 0.865, population in |1⟩ is 0.135.",
          "Now start in |+⟩ and wait t = T₁. The off-diagonal element falls from 0.5 to 0.5 × √(1 − γ) = 0.5 × e^(−1/2) = 0.303. The state ends up with density matrix [[0.816, 0.303], [0.303, 0.184]]: more weight on |0⟩ and less coherence.",
          "In the Bloch picture the whole ball shrinks and is dragged toward the ground state |0⟩, shown below."
        ),
        h3("Depolarising"),
        p("With probability q the qubit is replaced by the maximally mixed state: ε(ρ) = (1 − q)ρ + q I/2. The tutorial I opened gives the depolarising channel in this form, with equivalent Kraus operators built from the Pauli matrices. Every component of the Bloch vector shrinks by the same factor (1 − q)."),
        example(
          "Depolarising |0⟩",
          "Take q = 0.3. ρ = 0.7 |0⟩⟨0| + 0.3 I/2 = [[0.85, 0], [0, 0.15]].",
          "Bloch vector (0, 0, 0.7), purity 0.745, eigenvalues 0.85 and 0.15.",
          "The qubit reads 0 with probability 0.85 and 1 with 0.15. An error of 15%, from a depolarising probability of 30%, because half the time the replacement state returns the correct 0 anyway."
        ),
        diagram("bloch-channels", "Three channels act on the Bloch ball. Dephasing squeezes it sideways, amplitude damping shrinks it and moves it to |0⟩, depolarising shrinks it evenly."),
      ],
    },
    {
      id: "t1t2",
      heading: "T₁, T₂ and what the numbers on a datasheet mean",
      blocks: [
        p("Hardware papers quote coherence times T₁ and T₂. They are exactly the time constants of the two channels above."),
        ul(
          "T₁ is the energy relaxation time: the population of |1⟩ decays as e^(−t/T₁). It is amplitude damping.",
          "T₂ is the dephasing or coherence time: the off-diagonal elements of ρ decay as e^(−t/T₂). It includes the dephasing from the previous channel plus the contribution from T₁ decay.",
          "In the standard theory T₂ cannot exceed 2T₁, because T₁ decay by itself already reduces coherences by e^(−t/2T₁), the factor √(1 − γ) found above. I give this as a standard result that I did not reopen."
        ),
        example(
          "From a coherence time to an error per gate",
          "Take T₂ = 100 µs and a gate that takes 50 ns, which are illustrative values, not those of a particular device.",
          "During one gate the off-diagonal elements shrink by e^(−0.05/100) = e^(−0.0005) ≈ 0.9995. In the Bloch picture, the ball shrinks in x and y by 0.05%.",
          "The resulting error per gate from decoherence is of order 0.05%, or 5 × 10⁻⁴, matching what one expects from the ratio (gate time)/(coherence time).",
          "After 2,000 gates (100 µs of operation) the coherences have shrunk to e^(−1) ≈ 0.37 of their starting size.",
          "This is the link between the physics of decoherence and the fidelity numbers that appear in the hardware lesson."
        ),
        callout("Why density matrices are the language of error correction", "In the error-correction lesson a physical error was a random Pauli applied with some probability. From the point of view of someone who does not know which error occurred, the qubit is in a mixed state, a weighted sum of the correct state and the errored states. Syndrome measurement projects that mixture onto one branch, which is why correction can work."),
      ],
    },
    {
      id: "ramsey",
      heading: "A complete example: measuring dephasing with a Ramsey sequence",
      blocks: [
        p("Here is how the pieces combine in a real experiment. A Ramsey sequence measures T₂: prepare |0⟩, apply a Hadamard to make |+⟩, wait, apply a second Hadamard, and measure. Without noise, the second Hadamard returns the qubit exactly to |0⟩. With dephasing during the wait, the coherence has shrunk and the qubit comes back only partly."),
        example(
          "Following the density matrix through the circuit",
          "Start with ρ = |0⟩⟨0|. After the first H: ρ = |+⟩⟨+| = [[1/2, 1/2], [1/2, 1/2]].",
          "Wait, with dephasing probability p during the delay. The off-diagonals become (1 − 2p)/2. For p = 0.1 that is 0.4, as in the earlier example.",
          "Apply the second H and compute the probability of 0. The result is P(0) = 1 − p. For p = 0.1, P(0) = 0.9, which I confirmed by multiplying the matrices.",
          "In terms of the coherence factor c = 1 − 2p, the probability is P(0) = (1 + c)/2. With c = 1 (no noise) P(0) = 1. With c = 0 (fully dephased) P(0) = 0.5.",
          "If the coherence decays as c = e^(−t/T₂), then P(0) = (1 + e^(−t/T₂))/2. At t = T₂ it is 0.684. At t = 2T₂ it is 0.568. At t = 0.5 T₂ it is 0.803.",
          "Measuring P(0) for several waiting times and fitting this curve gives T₂. Experiments do exactly this, and the number it returns is the T₂ quoted in hardware papers."
        ),
        p("The same experiment with the qubit prepared in |1⟩ and no Hadamards, measuring the probability of 1 after a delay, gives e^(−t/T₁) and so measures T₁. Together the two experiments determine the main decoherence numbers of a qubit."),
      ],
    },
    {
      id: "composition",
      heading: "Composing noise and choosing the right picture",
      blocks: [
        p("Errors accumulate, and channels compose by applying one after the other. For the three channels above the composition rules are simple, because each acts as a scaling of the Bloch vector."),
        example(
          "Two doses of noise",
          "Dephasing twice, each with p = 0.1. Each step multiplies the coherence by (1 − 2p) = 0.8, so after two steps the factor is 0.64. That equals a single dephasing with p = (1 − 0.64)/2 = 0.18, not 0.2. Errors of this kind compound slightly less than they add.",
          "Depolarising twice with q = 0.3. Each step shrinks the Bloch vector by 0.7, so after two steps by 0.49, equivalent to a single depolarising with q = 0.51.",
          "Amplitude damping for 50 µs twice with T₁ = 100 µs. Each step has 1 − γ = e^(−0.5), and two steps give e^(−1), the same as one wait of 100 µs. Exponential decay composes cleanly in time.",
          "The lesson: errors from successive gates multiply in the surviving signal, not add. This is the density-matrix version of the (1 − ε)ⁿ budget in the hardware lesson."
        ),
        table(
          ["Picture", "Best for", "Limits"],
          [
            ["State vector |ψ⟩", "Ideal, isolated, pure states; reasoning about algorithms", "Cannot describe noise, subsystems of entangled states or classical uncertainty."],
            ["Bloch vector r", "A single qubit; building geometric intuition for gates and noise", "Does not extend to many qubits in a simple way."],
            ["Density matrix ρ", "Noise, subsystems, mixed states, entropy, any number of qubits", "Memory grows as 4ⁿ; the ensemble behind ρ is not unique."],
          ],
          "Use the simplest picture that handles the question."
        ),
      ],
    },
    {
      id: "distance",
      heading: "How close are two states? Fidelity",
      blocks: [
        p("Experiments constantly ask whether the state that was made is the state that was wanted. For a target pure state |φ⟩ and an actual state ρ, the fidelity is F = ⟨φ|ρ|φ⟩, the probability that a measurement checking for |φ⟩ finds it. F = 1 means a perfect match."),
        example(
          "Fidelity of a noisy preparation",
          "Target: |0⟩. Actual state after depolarising with q = 0.3: ρ = [[0.85, 0], [0, 0.15]]. Then F = ⟨0|ρ|0⟩ = 0.85.",
          "Actual state after dephasing a |+⟩ target with p = 0.1: ρ = [[1/2, 0.4], [0.4, 1/2]]. F = ⟨+|ρ|+⟩ = ½(0.5 + 0.4 + 0.4 + 0.5) = 0.9.",
          "In the second case the fidelity is 0.9, which equals 1 − p. This is the sense in which the fidelities quoted for gates and state preparation are measures of how far ρ is from the ideal."
        ),
        p("Gate fidelities such as the 99.843% in the hardware lesson are averages of this kind over input states. They are a compressed summary of the channel that the real gate applies instead of the ideal unitary."),
      ],
    },
    {
      id: "cost",
      heading: "The cost of using density matrices in simulation",
      blocks: [
        p("State vectors for n qubits have 2ⁿ complex entries. A density matrix has 2ⁿ × 2ⁿ = 4ⁿ entries, which squares the memory. Simulating noise exactly with density matrices therefore reaches fewer qubits than noiseless simulation with state vectors."),
        example(
          "Memory for exact simulation",
          "Assume 16 bytes per complex number (two 64-bit floats).",
          "10 qubits: a state vector has 1,024 entries, 16 kilobytes. A density matrix has 4¹⁰ = 1,048,576 entries, about 16.8 megabytes.",
          "20 qubits: a state vector has about a million entries, 16.8 megabytes. A density matrix has 2⁴⁰ ≈ 1.1 × 10¹² entries, about 17.6 terabytes.",
          "30 qubits: a state vector is 2³⁰ × 16 bytes, about 17 gigabytes. A density matrix is out of any computer’s reach.",
          "So noisy simulation of more than about 15 qubits usually uses a different method: random sampling of noisy circuits (trajectories), where each run is a state vector with randomly chosen errors, and the average over many runs reproduces the density matrix. I give this as a standard technique and did not open a source on it."
        ),
        p("Common simulators offer density-matrix classes for small noisy systems, and noise models built from the channels in this lesson. The reason these three channels (dephasing, amplitude damping, depolarising) appear everywhere in simulation toolkits is that they match the main physical processes and are simple to write in Kraus form."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["A mixed state is a superposition", "A superposition is pure and has coherences. A mixed state is classical uncertainty over states, or a part of an entangled whole. |+⟩ and I/2 differ in the off-diagonals."],
            ["The ensemble tells you what the state is", "Different ensembles can give the same ρ, as with {|0⟩, |1⟩} and {|+⟩, |−⟩}. Only ρ has physical content."],
            ["Half of an entangled pair has no state", "It has a perfectly good state, the reduced density matrix, which for a Bell pair is I/2."],
            ["Unitary gates can make a pure state mixed", "Unitaries preserve eigenvalues. Mixedness comes from noise, discarding part of a system, or measurement without readout."],
            ["Off-diagonal elements are small corrections", "They are the quantum coherence. A pure superposition has off-diagonals as large as the diagonals allow."],
            ["T₁ and T₂ are the same thing", "T₁ is population decay. T₂ is coherence decay, and is at most 2T₁."],
            ["Density matrices are only needed for noise", "They are also the correct way to describe subsystems of entangled states, which matters in every multi-qubit algorithm."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["Is [[0.6, 0.5], [0.5, 0.4]] a valid density matrix?", "It is symmetric with trace 1. Its determinant is 0.24 − 0.25 = −0.01 < 0, so one eigenvalue is negative. Not valid."],
          ["Find the purity of ρ = diag(0.9, 0.1).", "0.81 + 0.01 = 0.82."],
          ["Find the Bloch vector of ρ = ½[[1, 1], [1, 1]] and of ρ = I/2.", "|+⟩⟨+| has Bloch vector (1, 0, 0). I/2 has (0, 0, 0)."],
          ["A qubit has Bloch vector (0, 0, 0.6). What are its eigenvalues and purity?", "Eigenvalues (1 ± 0.6)/2 = 0.8 and 0.2. Purity (1 + 0.36)/2 = 0.68."],
          ["Compute the entropy of the state with eigenvalues 0.8 and 0.2.", "−0.8 log₂ 0.8 − 0.2 log₂ 0.2 = 0.258 + 0.464 = 0.722 bits."],
          ["Trace out qubit B from the state (|00⟩ + |11⟩)/√2. What is ρ_A?", "I/2, maximally mixed, with entropy 1 bit."],
          ["Apply dephasing with p = 0.2 to |+⟩. What are the off-diagonal elements and the purity?", "Off-diagonals 0.5 × (1 − 0.4) = 0.3. Purity = 0.25 + 0.25 + 2(0.09) = 0.68."],
          ["A qubit starts in |1⟩ with T₁ = 50 µs. What is the population in |1⟩ after 75 µs?", "e^(−1.5) = 0.223."],
          ["Why does the same maximally mixed state arise from preparing {|0⟩, |1⟩} and from {|+⟩, |−⟩}?", "Both ensembles average to I/2. Only the density matrix is physical, so no measurement can tell them apart."],
          ["How much memory does an exact 12-qubit density matrix need at 16 bytes per entry?", "4¹² = 16,777,216 entries × 16 bytes ≈ 268 megabytes."]
        ),
      ],
    },
  ],
  refs: [
    { title: "The modern tools of quantum mechanics: a tutorial on quantum states, measurements, and operations", url: "https://arxiv.org/abs/1110.6815", publisher: "arXiv 1110.6815", note: "Opened. Density operators, purity, Bloch representation, partial trace, Kraus operators, the depolarising channel. Amplitude damping and dephasing are not covered there." },
    { title: "Physics 219 Quantum Computation: lecture notes", url: "https://preskill.caltech.edu/ph219/", publisher: "John Preskill, Caltech", note: "Free notes with a full treatment of density operators, channels and decoherence. Not reopened for this page." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv 2408.13687, Google Quantum AI, 2024", note: "Opened earlier in this course; context for the error and lifetime figures." },
  ],
};
