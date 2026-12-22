import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const densityLesson: Lesson = {
  slug: "density-matrices-mixed-states",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Density Matrices & Mixed States",
  seoTitle: "Density Matrices and Mixed States Explained: Purity, Partial Trace, T₁, T₂ and Fidelity",
  description:
    "The density matrix from the ground up: pure and mixed states, ensembles that give the same state, measurement and evolution, the Bloch ball and purity, partial trace and purification, a short tour of noise channels and entropy, T₁ and T₂ with published device numbers, Ramsey experiments, fidelity and trace distance, and the memory cost of noisy simulation, all with worked numbers.",
  intro: [
    "State vectors describe a qubit that is perfectly isolated and perfectly known. Real qubits are neither. They are prepared imperfectly, they leak information into their surroundings, and they are usually entangled with something else. To describe them honestly we need a bigger object than the state vector: the density matrix.",
    "The density matrix handles three situations in one framework. It describes ordinary quantum states, it describes classical uncertainty about which state you have, and it describes a part of an entangled system whose partner you are ignoring. It is also the language of noise: T₁ decay, dephasing and the errors that quantum error correction fights are all maps from density matrices to density matrices.",
    "You need the linear algebra and tensor-product lessons from Level 0 and the Level 2 lessons on superposition, entanglement and gates. Two newer Level 5 lessons take parts of this story much further: Quantum Channels and Kraus Operators, and Entropy and Entanglement Measures. This lesson gives the foundations they build on, and every matrix, eigenvalue and probability in it was computed for this page with NumPy.",
  ],
  youWillLearn: [
    "The definition of a density matrix and a quick test for whether a 2 × 2 matrix is one.",
    "Why different ensembles can give exactly the same state, and how to find the eigen-ensemble.",
    "How to compute probabilities, expectation values and the effect of gates with the trace.",
    "Purity, the Bloch ball and eigenvalues of a qubit density matrix.",
    "Partial trace by index sums, purification, and why Bob cannot signal to Alice.",
    "How T₁, T₂ and pure dephasing fit together, checked against published device numbers.",
    "Fidelity and trace distance, and what they say about telling two states apart.",
    "Why exact density-matrix simulation runs out of memory, and how trajectory sampling avoids it.",
  ],
  prerequisites: [
    { slug: "linear-algebra-for-quantum-computing", title: "Linear Algebra for Quantum Computing" },
    { slug: "entanglement", title: "Entanglement" },
    { slug: "the-bloch-sphere", title: "The Bloch Sphere" },
  ],
  next: [
    { slug: "quantum-channels-and-kraus-operators", title: "Quantum Channels and Kraus Operators" },
    { slug: "entropy-and-entanglement-measures", title: "Entropy and Entanglement Measures" },
    { slug: "error-mitigation-methods", title: "Error Mitigation Methods" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, examples and numbers on this page were written and computed for this site with NumPy 2.5.3; the circuit widget is a QuantumAtlas simulation. Each reference below was opened on 22 December 2026, and its note says what was checked on that page. Hardware figures (T₁, T₂, gate durations) are the authors’ reported values at the date of their paper, not current specifications of any device.",
  sections: [
    {
      id: "why",
      heading: "Why a state vector is not enough",
      blocks: [
        p("A state vector |ψ⟩ describes a pure state: the system is in one definite quantum state, and any uncertainty is the intrinsic uncertainty of quantum measurement. Three common situations do not fit."),
        ol(
          "Classical ignorance. A source prepares |0⟩ half the time and |1⟩ half the time, and you do not know which. There is no state vector for ‘one or the other, I don’t know which’. The superposition (|0⟩ + |1⟩)/√2 is something different: it gives a certain result when measured in the ± basis.",
          "Part of an entangled system. Two qubits are in a Bell state. Neither qubit alone has a state vector, even though the pair does. Yet you can measure one of them and get sensible statistics. What describes that single qubit?",
          "Noise. A qubit interacts with its environment in ways you cannot track. After a while its behaviour is a blend of many possible evolutions."
        ),
        p("All three are handled by the density matrix, also called the density operator, written ρ (rho). It is a single matrix that encodes every statistic you can extract from the system. Matteo Paris’s tutorial on the tools of quantum mechanics defines a density operator as a positive operator with unit trace, and John Preskill’s Caltech notes (chapter 2) arrive at the same object by asking what describes one part of a two-part system. The next section unpacks that definition."),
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
        p("For a 2 × 2 Hermitian matrix with trace 1 there is a quick test. The two eigenvalues add to 1 and multiply to the determinant, so both are non-negative exactly when the determinant is at least 0. You never need to solve for the eigenvalues to check validity."),
        example(
          "Three candidates",
          "[[0.6, 0.5], [0.5, 0.4]]: trace 1, determinant 0.24 − 0.25 = −0.01. Negative, so one eigenvalue is negative (NumPy gives −0.0099 and 1.0099). Not a density matrix: its off-diagonals are too large for its diagonals.",
          "[[0.7, 0.4], [0.4, 0.3]]: determinant 0.21 − 0.16 = 0.05 ≥ 0. Valid, with eigenvalues 0.947 and 0.053. It is mixed, because neither eigenvalue is 1.",
          "[[0.5, 0.3i], [−0.3i, 0.5]]: Hermitian because the off-diagonals are complex conjugates. Determinant 0.25 − 0.09 = 0.16. Valid, eigenvalues 0.8 and 0.2. Complex off-diagonals are allowed; they encode a phase between |0⟩ and |1⟩.",
          "The rule of thumb: |ρ₀₁|² can never exceed ρ₀₀ × ρ₁₁. Coherence is capped by the populations."
        ),
        example(
          "Four density matrices",
          "|0⟩⟨0| = [[1, 0], [0, 0]]. Definite 0, pure.",
          "|+⟩⟨+| = [[1/2, 1/2], [1/2, 1/2]]. Equal superposition. Diagonals say 50/50, and off-diagonals of 1/2 hit the cap √(1/2 × 1/2). Pure.",
          "A 50/50 mixture of |0⟩ and |1⟩: ½|0⟩⟨0| + ½|1⟩⟨1| = [[1/2, 0], [0, 1/2]] = I/2. Diagonals also say 50/50 but the off-diagonals are 0. This is the maximally mixed state.",
          "A 70/30 mixture of |0⟩ and |1⟩: [[0.7, 0], [0, 0.3]]. Mixed, with a bias towards 0.",
          "The first test of understanding: |+⟩⟨+| and I/2 both give 50/50 for a measurement in the 0/1 basis. They differ only in the off-diagonals, and the difference shows up when you measure in the ± basis: the first always gives +, the second gives + or − at random."
        ),
        diagram("pure-vs-mixed", "Bar charts for the superposition |+⟩ and the 50/50 mixture of |0⟩ and |1⟩: identical in the Z basis, completely different in the X basis."),
      ],
    },
    {
      id: "ensembles",
      heading: "Different ensembles, the same state",
      blocks: [
        p("Many different ensembles produce exactly the same density matrix, and therefore exactly the same statistics for every possible measurement. Paris’s tutorial states this directly and concludes that such ensembles cannot be told apart. So the ensemble is not physically meaningful by itself; only ρ is."),
        example(
          "Two recipes for the maximally mixed state",
          "Recipe A: prepare |0⟩ or |1⟩, each with probability 1/2. Density matrix ½|0⟩⟨0| + ½|1⟩⟨1| = I/2.",
          "Recipe B: prepare |+⟩ or |−⟩, each with probability 1/2. ½|+⟩⟨+| + ½|−⟩⟨−| = ½[[1/2, 1/2], [1/2, 1/2]] + ½[[1/2, −1/2], [−1/2, 1/2]] = [[1/2, 0], [0, 1/2]] = I/2.",
          "Both give the identical matrix I/2. Whatever you measure, in any basis, the two recipes give identical statistics."
        ),
        example(
          "A non-orthogonal recipe and its eigen-recipe",
          "Recipe C: prepare |0⟩ or |+⟩, each with probability 1/2. These two states are not orthogonal (|⟨0|+⟩|² = 1/2). The density matrix is ½[[1, 0], [0, 0]] + ½[[1/2, 1/2], [1/2, 1/2]] = [[3/4, 1/4], [1/4, 1/4]].",
          "Diagonalise it. The eigenvalues are (1 ± 1/√2)/2 = 0.854 and 0.146, and the eigenvectors are |a⟩ = cos(π/8)|0⟩ + sin(π/8)|1⟩ = 0.924|0⟩ + 0.383|1⟩ and the orthogonal |b⟩ = −0.383|0⟩ + 0.924|1⟩.",
          "Recipe D: prepare |a⟩ with probability 0.854 and |b⟩ with probability 0.146. Multiplying out 0.854|a⟩⟨a| + 0.146|b⟩⟨b| returns [[0.75, 0.25], [0.25, 0.25]] exactly.",
          "So the same ρ comes from two equally likely non-orthogonal states or from two unequally likely orthogonal states. Recipe D is special: when the eigenvalues differ, it is the only recipe that uses orthogonal states, and its weights are the eigenvalues.",
          "This ρ returns several times in this lesson, so remember it as the |0⟩/|+⟩ mixture."
        ),
        p("Preskill’s chapter 2 states the general rule as the HJW theorem, after Hughston, Jozsa and Wootters: ensembles that realise the same ρ correspond to purifications related by a unitary acting on a partner system. You can read it as a recipe book. Pick a purification of ρ (a later section shows what that is), measure the partner in some basis, and the outcomes sort the system into one of the valid ensembles."),
        callout("Why this matters for communication", "If a sender could choose between recipe A and recipe B and the receiver could tell which, the choice would carry a bit. Because both give I/2, no measurement reveals it. The same fact stops entanglement from sending messages, as the partial-trace section shows."),
      ],
    },
    {
      id: "measurement",
      heading: "Measurement, expectation values and evolution",
      blocks: [
        p("Everything observable is computed with the trace. If a measurement outcome corresponds to a projector P, the probability of that outcome is Tr(Pρ). The expected value of an observable O is Tr(Oρ). For a pure state these reduce to the familiar |⟨φ|ψ⟩|² and ⟨ψ|O|ψ⟩."),
        example(
          "The |0⟩/|+⟩ mixture measured in two bases",
          "ρ = [[3/4, 1/4], [1/4, 1/4]]. Probability of measuring 0: the (0, 0) entry, 3/4. Probability of 1: 1/4.",
          "Probability of + (projector |+⟩⟨+|): ⟨+|ρ|+⟩ = ½(3/4 + 1/4 + 1/4 + 1/4) = 3/4. Probability of − is 1/4.",
          "Expectation values: ⟨Z⟩ = Tr(Zρ) = 3/4 − 1/4 = 1/2. ⟨X⟩ = Tr(Xρ) = 1/4 + 1/4 = 1/2. ⟨Y⟩ = 0.",
          "Sanity check against the recipe: half the time the state is |0⟩ (⟨Z⟩ = 1, ⟨X⟩ = 0), half the time |+⟩ (⟨Z⟩ = 0, ⟨X⟩ = 1). Averages: ⟨Z⟩ = 1/2, ⟨X⟩ = 1/2. Expectation values are linear in ρ, so averaging over the recipe always works."
        ),
        h3("Gates and measurement update"),
        p("A unitary gate U acts as ρ → UρU†. After a measurement with projector P, if you learn the outcome the state updates to PρP / Tr(Pρ). If you do not learn the outcome, it becomes the mixture Σₖ PₖρPₖ over outcomes k. Measuring |+⟩ in the 0/1 basis and forgetting the result gives ½|0⟩⟨0| + ½|1⟩⟨1| = I/2: the off-diagonals are deleted and the diagonals stay."),
        example(
          "Three gates on the same mixed state",
          "Apply X to ρ = [[3/4, 1/4], [1/4, 1/4]]: XρX = [[1/4, 1/4], [1/4, 3/4]]. The populations swap. Bloch vector (1/2, 0, 1/2) becomes (1/2, 0, −1/2).",
          "Apply S = diag(1, i): SρS† = [[3/4, −i/4], [i/4, 1/4]]. The coherence picks up a phase. Bloch vector becomes (0, 1/2, 1/2), a quarter turn about z.",
          "Apply H: HρH = [[3/4, 1/4], [1/4, 1/4]], unchanged. Hadamard swaps the x and z components, and this state has equal x and z components, so it lies on the Hadamard axis.",
          "In all three cases NumPy gives eigenvalues 0.854 and 0.146 again. Unitaries rotate the state; they never change how mixed it is."
        ),
        p("That last point is general: UρU† has the same eigenvalues as ρ. Only measurement without readout, coupling to an environment, or discarding part of a system changes the eigenvalues."),
      ],
    },
    {
      id: "bloch",
      heading: "Purity and the Bloch ball",
      blocks: [
        p("How mixed is a state? The standard measure is the purity, Tr(ρ²), the sum of the squared eigenvalues. Paris’s tutorial gives its range as 1/d ≤ Tr(ρ²) ≤ 1 for a d-dimensional system, with 1 exactly for pure states."),
        ul(
          "Pure state: eigenvalues (1, 0), purity 1.",
          "Maximally mixed qubit I/2: eigenvalues (1/2, 1/2), purity 1/2.",
          "Anything else for a qubit: purity strictly between 1/2 and 1."
        ),
        p("Every qubit density matrix can be written with the Pauli matrices as"),
        math(["ρ = ½ (I + r_x X + r_y Y + r_z Z) = ½ (I + r · σ)"], "The Bloch vector r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩). Preskill’s chapter 2 gives this form and states that the valid states fill the ball |r| ≤ 1."),
        p("Pure states have |r| = 1 and sit on the surface. Mixed states lie strictly inside. The centre, r = 0, is I/2. Two formulas follow from the Pauli form: the eigenvalues are (1 ± |r|)/2, and the purity is (1 + |r|²)/2. The determinant test from earlier is the same statement, since det ρ = (1 − |r|²)/4."),
        example(
          "The |0⟩/|+⟩ mixture in the ball",
          "r = (1/2, 0, 1/2), so |r|² = 1/2 and |r| = 0.707.",
          "Eigenvalues: (1 ± 0.707)/2 = 0.854 and 0.146, matching the diagonalisation above.",
          "Purity: (1 + 1/2)/2 = 0.75. Direct check: Tr(ρ²) = (3/4)² + 2(1/4)² + (1/4)² = 12/16 = 0.75.",
          "Determinant: 3/16 − 1/16 = 1/8, and (1 − 1/2)/4 = 1/8.",
          "The state sits 0.707 of the way from the centre to the surface, along the direction halfway between +z and +x."
        ),
        diagram("bloch-shrink", "A pure state on the surface (|r| = 1) and a noisy state inside (|r| < 1); the centre is I/2. Noise shortens the Bloch vector."),
      ],
    },
    {
      id: "composite",
      heading: "Composite systems, partial trace and purification",
      blocks: [
        p("Suppose two qubits A and B are in a joint state ρ_AB and you can only access A. A’s state is the reduced density matrix, the partial trace over B: ρ_A = Tr_B(ρ_AB). Paris’s tutorial proves that the partial trace is the unique operation that keeps the Born rule consistent between the whole and the part, so every statistic of A computed from ρ_A matches the one computed from the joint state."),
        math(["(ρ_A)ᵢⱼ = Σₖ ⟨i k| ρ_AB |j k⟩", "for a pure joint state Σ aᵢₖ |i k⟩:  (ρ_A)ᵢⱼ = Σₖ aᵢₖ a*ⱼₖ"], "Sum over the basis of B with the B index equal on both sides."),
        example(
          "Half of a Bell pair",
          "|Φ⁺⟩ = (|00⟩ + |11⟩)/√2 has a₀₀ = a₁₁ = 1/√2 and a₀₁ = a₁₀ = 0.",
          "(ρ_A)₀₀ = a₀₀² + a₀₁² = 1/2. (ρ_A)₁₁ = a₁₀² + a₁₁² = 1/2. (ρ_A)₀₁ = a₀₀a₁₀ + a₀₁a₁₁ = 0.",
          "So ρ_A = I/2: maximally mixed, purity 1/2, Bloch vector 0, although the pair is pure. All the information is in the correlations."
        ),
        example(
          "A less symmetric state",
          "Take |ψ⟩ = (|00⟩ + |01⟩ + |10⟩)/√3, so a₀₀ = a₀₁ = a₁₀ = 1/√3 and a₁₁ = 0.",
          "(ρ_A)₀₀ = 1/3 + 1/3 = 2/3. (ρ_A)₁₁ = 1/3 + 0 = 1/3. (ρ_A)₀₁ = a₀₀a₁₀ + a₀₁a₁₁ = 1/3 + 0 = 1/3.",
          "ρ_A = [[2/3, 1/3], [1/3, 1/3]]. Bloch vector (2/3, 0, 1/3), |r|² = 5/9.",
          "Purity (1 + 5/9)/2 = 7/9 = 0.778. Eigenvalues (1 ± √5/3)/2 = 0.873 and 0.127. NumPy agrees on all four numbers, and tracing out A instead gives the same matrix for B, because this state is symmetric under swapping the qubits.",
          "Unlike the Bell case, the reduced state keeps some coherence: A is partly entangled with B, not maximally."
        ),
        callout("No signalling, with numbers", "Whatever Bob does to his half of |Φ⁺⟩, Alice’s reduced state stays I/2. I checked two cases: Bob applying X with probability 0.3, and Bob measuring Z without telling Alice. Both give ρ_A = I/2 exactly. Preskill’s chapter 2 makes the same argument in its section on faster-than-light signalling: Alice’s density operator is identical for each of Bob’s choices, so no measurement of hers can reveal what he did."),
        h3("Purification"),
        p("The Bell example runs backwards. Any mixed state ρ_A can be written as the partial trace of a pure state on a larger system; Paris and Preskill both call such a pure state a purification, and Paris notes that there are infinitely many of them. For ρ = Σᵢ λᵢ|eᵢ⟩⟨eᵢ| one purification is Σᵢ √λᵢ |eᵢ⟩|i⟩. For the |0⟩/|+⟩ mixture this is √0.854 |a⟩|0⟩ + √0.146 |b⟩|1⟩. Noise on a qubit can always be pictured this way: the qubit and its environment evolve together unitarily, and ρ for the qubit is what remains after tracing the environment out."),
      ],
    },
    {
      id: "entropy",
      heading: "Entropy, and classical correlation versus entanglement",
      blocks: [
        p("The von Neumann entropy S(ρ) = −Σᵢ λᵢ log₂ λᵢ is the Shannon entropy of the eigenvalues: 0 for a pure state, log₂ d for the maximally mixed state. For a pure two-part state, the entropy of either half measures how entangled the parts are. The lesson Entropy and Entanglement Measures develops this properly, with the Schmidt decomposition, mutual information, concurrence and negativity. Here are only the numbers this lesson’s states need."),
        table(
          ["State", "Eigenvalues", "Purity", "Entropy (bits)"],
          [
            ["|0⟩⟨0|", "1, 0", "1", "0"],
            ["70/30 mixture", "0.7, 0.3", "0.58", "0.881"],
            ["Bloch vector (0, 0, 0.6)", "0.8, 0.2", "0.68", "0.722"],
            ["|0⟩/|+⟩ mixture", "0.854, 0.146", "0.75", "0.601"],
            ["ρ_A of (|00⟩ + |01⟩ + |10⟩)/√3", "0.873, 0.127", "0.778", "0.550"],
            ["I/2, or half of |Φ⁺⟩", "0.5, 0.5", "0.5", "1"],
          ],
          "All values computed in NumPy."
        ),
        p("For a qubit, purity and entropy both depend only on |r|, so they always rank states in the same order. In larger systems they can disagree. Two qutrit states show it: eigenvalues (0.7, 0.15, 0.15) give purity 0.535 and entropy 1.181 bits, while (0.5, 0.5, 0) gives purity 0.5 and entropy 1 bit. The first is purer by one measure and more uncertain by the other."),
        p("A good test of the formalism is to compare two states that look alike in the 0/1 basis. State C is a classical mixture, ρ_C = ½|00⟩⟨00| + ½|11⟩⟨11|. State B is the Bell state (|00⟩ + |11⟩)/√2. Measured in the 0/1 basis, both give 00 or 11 with equal probability and never 01 or 10."),
        example(
          "Telling them apart",
          "⟨Z⊗Z⟩ = 1 for both. This measurement cannot separate them.",
          "⟨X⊗X⟩ = 1 for the Bell state and 0 for the mixture: in the ± basis the Bell pair always agrees, the mixture agrees at random.",
          "Purity: 1 for the Bell state, 0.5 for the mixture.",
          "Reduced states: I/2 for both. Looking at one qubit alone also fails.",
          "The difference is entirely in the coherence between |00⟩ and |11⟩, which only joint measurements in another basis detect. The lesson Bell States and the CHSH Test builds a full test from this idea."
        ),
        p("A partially entangled pair cos θ|00⟩ + sin θ|11⟩ has ρ_A = diag(cos²θ, sin²θ). At θ = π/8 this is diag(0.854, 0.146), the same spectrum as the |0⟩/|+⟩ mixture. One density matrix, two readings: ignorance about a preparation, or the trace of entanglement with a partner. The mathematics does not distinguish them."),
      ],
    },
    {
      id: "channels",
      heading: "Noise as channels: a short tour",
      blocks: [
        p("A quantum channel maps density matrices to density matrices. Paris’s tutorial states the operator-sum (Kraus) form, ε(ρ) = Σₖ MₖρMₖ† with Σₖ Mₖ†Mₖ = I, and proves the dilation theorem that ties completely positive maps to this form. The lesson Quantum Channels and Kraus Operators covers complete positivity, the Choi matrix, Stinespring dilation and the Pauli transfer matrix. Here we need just three channels and what they do to a density matrix."),
        table(
          ["Channel", "Kraus operators", "Effect on ρ", "Effect on Bloch vector"],
          [
            ["Dephasing, p", "√(1 − p) I, √p Z", "Diagonals fixed, off-diagonals × (1 − 2p)", "x, y × (1 − 2p); z fixed"],
            ["Amplitude damping, γ", "[[1, 0], [0, √(1 − γ)]], [[0, √γ], [0, 0]]", "Population of |1⟩ × (1 − γ); off-diagonals × √(1 − γ)", "x, y × √(1 − γ); z → γ + (1 − γ)z"],
            ["Depolarising, q", "Four Pauli terms", "ρ → (1 − q)ρ + q I/2", "All components × (1 − q)"],
          ],
          "Preskill’s chapter 3 writes phase damping with a different Kraus set and parametrises depolarising by the probability of a Pauli error; after relabelling the parameters, the effects on ρ are the same."
        ),
        example(
          "One number from each channel",
          "Dephasing |+⟩ with p = 0.1: off-diagonals 0.5 × 0.8 = 0.4, purity 0.82. With p = 0.5: off-diagonals 0, the state is I/2.",
          "Amplitude damping |+⟩ with γ = 1 − e⁻¹ = 0.632: ρ = [[0.816, 0.303], [0.303, 0.184]]. Bloch vector (0.607, 0, 0.632): shorter in x, pulled toward |0⟩ in z. Purity 0.884.",
          "Depolarising |0⟩ with q = 0.3: ρ = [[0.85, 0], [0, 0.15]], Bloch vector (0, 0, 0.7), purity 0.745. A 30% depolarising probability gives only a 15% bit-flip rate, because half the replacements return 0 anyway."
        ),
        p("Because each channel scales the Bloch vector, repeated doses compose by multiplying factors. Two dephasing steps with p = 0.1 multiply coherence by 0.8² = 0.64, which equals one step with p = 0.18, not 0.2. Two depolarising steps with q = 0.3 equal one with q = 0.51. Two amplitude-damping waits of T₁/2 equal one wait of T₁, since e^(−1/2) × e^(−1/2) = e^(−1). What multiplies is the surviving signal, not the error."),
        diagram("bloch-channels", "The x–z section of the Bloch ball after dephasing, amplitude damping and depolarising: the dashed circle is all pure states, and the shaded region is where the channel sends the full ball."),
      ],
    },
    {
      id: "t1t2",
      heading: "T₁, T₂ and pure dephasing on real devices",
      blocks: [
        p("Hardware papers quote two coherence times, and both are statements about the density matrix. Krantz and colleagues’ engineering review of superconducting qubits defines T₁ as the longitudinal relaxation time, the 1/e decay time of the excited-state population, and T₂ as the transverse relaxation time, the decay of the off-diagonal coherence. Their decay rates obey"),
        math(["Γ₂ = Γ₁/2 + Γ_φ,    with Γ₁ = 1/T₁, Γ₂ = 1/T₂, Γ_φ = 1/T_φ"], "Γ_φ is the pure dephasing rate. Relation as given in Krantz et al., section III B."),
        p("Amplitude damping alone shrinks coherences by √(1 − γ) = e^(−t/2T₁), which is the Γ₁/2 term. Pure dephasing adds Γ_φ on top. Since Γ_φ ≥ 0, T₂ ≤ 2T₁, and both Krantz et al. and Preskill’s chapter 3 state this bound, with equality only when there is no pure dephasing."),
        example(
          "Pure dephasing from published numbers",
          "Krantz et al. show measurements on one transmon with T₁ = 85 µs and a Hahn-echo T₂ of 120 µs (their figure 5, the authors’ reported values). Check the bound: 120 ≤ 2 × 85 = 170.",
          "Pure dephasing rate: Γ_φ = 1/120 − 1/170 = 0.00245 per µs, so T_φ ≈ 408 µs.",
          "Google Quantum AI’s 2024 surface-code paper reports a mean T₁ of 68 µs and a mean T₂ (CPMG) of 89 µs on its 105-qubit processor. Bound: 89 ≤ 136. Then Γ_φ = 1/89 − 1/136 = 0.00388 per µs, T_φ ≈ 258 µs.",
          "In both cases relaxation (the Γ₁/2 term) is the larger part of the coherence loss. These T_φ values are derived here from the published numbers; the papers fit their own decay curves, so treat them as estimates."
        ),
        example(
          "Idle error during one gate, from the Google numbers",
          "The same Google paper’s supplement gives 25 ns for single-qubit XY rotations and 42 ns for CZ gates on the 105-qubit device.",
          "During a 42 ns CZ, a qubit that should sit in |1⟩ loses population 1 − e^(−0.042/68) = 6.2 × 10⁻⁴.",
          "Its coherence is multiplied by e^(−0.042/89) = 0.99953, a loss of 4.7 × 10⁻⁴.",
          "For a 25 ns rotation the two numbers are 3.7 × 10⁻⁴ and 2.8 × 10⁻⁴.",
          "Coherence falls to 1/e after 89 µs / 42 ns ≈ 2,100 back-to-back CZ durations. These are only the decoherence contributions during the gate; real gate errors also include control errors, leakage and crosstalk, which this estimate leaves out."
        ),
        callout("Which T₂?", "Krantz et al. distinguish T₂* from a Ramsey experiment, T₂E from a Hahn echo, and longer values from CPMG sequences that refocus slow noise. For their transmon the Ramsey value is about 95 to 98 µs (text and figure caption differ slightly) and the echo value 120 µs. Check which sequence a quoted T₂ came from before comparing two devices."),
      ],
    },
    {
      id: "ramsey",
      heading: "Following ρ through a Ramsey experiment",
      blocks: [
        p("A Ramsey sequence measures dephasing: a π/2 pulse, a wait, a second π/2 pulse, then a measurement. The Qiskit Experiments documentation lists its T₂* Ramsey circuit as SX, a delay, an RZ phase rotation, SX and measure, and fits the data to a e^(−t/T₂*) cos(2πft + φ) + b. The RZ adds a deliberate oscillation so the decay is easier to fit. Here we keep the idealised on-resonance version, with Hadamards in place of the π/2 pulses, so the density matrix is easy to follow."),
        example(
          "The density matrix step by step",
          "Start with ρ = |0⟩⟨0|. After the first H: ρ = [[1/2, 1/2], [1/2, 1/2]].",
          "During the wait the coherence is multiplied by a factor c: ρ = [[1/2, c/2], [c/2, 1/2]].",
          "After the second H: P(0) = (1 + c)/2. Check: c = 1 gives 1, c = 0.8 (dephasing p = 0.1) gives 0.9, c = 0 gives 0.5.",
          "If c = e^(−t/T₂), then P(0) = (1 + e^(−t/T₂))/2: 0.803 at t = T₂/2, 0.684 at t = T₂, 0.568 at t = 2T₂.",
          "With Google’s reported mean T₂ of 89 µs, a wait of 44.5 µs would give P(0) ≈ 0.803 on this idealised model. That T₂ came from a CPMG sequence, and a Ramsey run measures T₂*, which Krantz et al.’s transmon shows can be shorter, so this is an illustration, not a prediction."
        ),
        p("Where does c come from physically? From entanglement with something you do not measure. The widget below makes that concrete with a second qubit playing the environment. Qubit q0 is put in |+⟩. A controlled rotation, built from RY(π/3), CNOT, RY(−π/3), CNOT, turns the environment qubit q1 to RY(2π/3)|0⟩ only if q0 is 1. The environment now holds partial which-path information: its two possible states overlap by cos(π/3) = 0.5, and that overlap is exactly the surviving coherence c of q0. I computed q0’s reduced state before the last H as [[0.5, 0.25], [0.25, 0.5]], so c = 0.5 and P(q0 = 0) = (1 + 0.5)/2 = 0.75."),
        circuit({
          title: "Dephasing as entanglement with an environment qubit",
          n: 2,
          cols: [
            [g.H(0)],
            [g.RY(1, Math.PI / 3)],
            [g.CX(0, 1)],
            [g.RY(1, -Math.PI / 3)],
            [g.CX(0, 1)],
            [g.H(0)],
          ],
          shots: 1024,
          predict: "Results show q1q0, with q0 as the rightmost bit. Without the environment qubit, H then H would return q0 to 0 every time. Predict how often q0 reads 0 when q1 has picked up partial information about it.",
          explain: "NumPy gives exact probabilities 00: 0.5625, 01: 0.0625, 10: 0.1875, 11: 0.1875. Adding the outcomes with q0 = 0 (00 and 10) gives 0.75, the Ramsey value (1 + c)/2 for coherence c = 0.5. Every gate here is unitary and noiseless: the lost coherence has moved into correlations with q1, which is what a dephasing channel describes once q1 is traced out. QuantumAtlas simulation.",
        }),
        p("Change the angles in your head: with RY(π/2) and RY(−π/2) the controlled rotation is RY(π), the environment states become orthogonal, c = 0 and P(q0 = 0) = 0.5. With RY(π/4) and RY(−π/4), c = cos(π/4) = 0.707 and P(q0 = 0) = 0.854. With no rotation, c = 1 and q0 returns to 0 every time. NumPy confirms all three. The same density-matrix bookkeeping measures T₁ if you replace the Hadamards with a single X and look at P(1) after the wait; Krantz et al. describe exactly that π-pulse, wait, measure sequence."),
        diagram("t1-decay", "Left: excited-state population decaying to 37% at t = T₁. Right: a Ramsey signal oscillating inside an envelope that decays with T₂, which is at most 2T₁."),
      ],
    },
    {
      id: "distance",
      heading: "How close are two states? Fidelity and trace distance",
      blocks: [
        p("Experiments constantly ask whether the state that was made is the state that was wanted. Preskill’s chapter 2 defines the fidelity of two density matrices as F(ρ, σ) = (Tr √(√ρ σ √ρ))², and notes that some authors use its square root instead. When one state is pure, F reduces to ⟨ψ|σ|ψ⟩, the probability that a check for |ψ⟩ passes. The trace distance D(ρ, σ) = ½ Tr|ρ − σ| is half the sum of the absolute eigenvalues of ρ − σ; Preskill works with the norm without the ½, so watch the convention. For qubits, D is half the straight-line distance between Bloch vectors."),
        math(["1 − √F ≤ D ≤ √(1 − F)"], "The two-sided bound between trace distance and fidelity, as stated in Preskill’s chapter 2 (section 2.6.2), written here with D including the ½."),
        table(
          ["Pair", "F", "D", "1 − √F", "√(1 − F)"],
          [
            ["|0⟩ vs depolarised |0⟩, q = 0.3", "0.85", "0.15", "0.078", "0.387"],
            ["|+⟩ vs dephased |+⟩, p = 0.1", "0.90", "0.10", "0.051", "0.316"],
            ["|+⟩ vs I/2", "0.50", "0.50", "0.293", "0.707"],
            ["|0⟩ vs |+⟩", "0.50", "0.707", "0.293", "0.707"],
            ["|0⟩/|+⟩ mixture vs I/2", "0.854", "0.354", "0.076", "0.383"],
          ],
          "Computed in NumPy with the square-root formula for F. Every row satisfies the bound. For two pure states the upper bound is met exactly; NumPy confirms D = √(1 − F) for |0⟩ vs |+⟩ and for five random pairs of pure states."
        ),
        p("Notice that |+⟩ vs I/2 and |0⟩ vs |+⟩ have the same fidelity, 0.5, but different trace distances. Fidelity alone does not tell you how distinguishable two states are."),
        example(
          "What trace distance buys you",
          "Suppose you are handed ρ or σ with equal probability and make one projective measurement to guess which. I searched over measurement directions on the Bloch sphere numerically (a 721 × 721 grid) and recorded the best success probability.",
          "|0⟩ vs |+⟩: best 0.854. |0⟩ vs depolarised |0⟩: best 0.575. |+⟩ vs I/2: best 0.75.",
          "In every row of the table the best value equals ½ + ½D to the precision of the grid. Preskill’s notes describe the trace norm as the distance between the outcome distributions produced by the best measurement for telling the states apart; these numbers show that statement in action.",
          "So if a gate’s output has trace distance 0.01 from the ideal, a single-shot test tells the two apart at most 50.5% of the time on this rule. Small errors are hard to see one shot at a time, which is why benchmarking repeats circuits many times."
        ),
        p("Average gate fidelity and process fidelity, which compare whole channels rather than single states, are treated in the channels lesson."),
      ],
    },
    {
      id: "cost",
      heading: "The cost of density matrices in simulation",
      blocks: [
        p("A state vector for n qubits has 2ⁿ complex entries. A density matrix has 4ⁿ, which squares the memory. Assuming 16 bytes per complex number (two 64-bit floats):"),
        table(
          ["Qubits", "State vector", "Density matrix"],
          [
            ["10", "16.4 kB", "16.8 MB"],
            ["12", "65.5 kB", "268 MB"],
            ["20", "16.8 MB", "17.6 TB"],
            ["30", "17.2 GB", "about 1.8 × 10¹⁹ bytes"],
          ],
          "Computed as 2ⁿ × 16 and 4ⁿ × 16 bytes, in decimal units."
        ),
        p("Simulators offer both routes. The Qiskit Aer documentation lists a density_matrix method, a dense density-matrix simulation, and a statevector method that handles noise by drawing one randomly sampled noisy circuit per shot. Its noise module provides ready-made depolarizing_error, amplitude_damping_error and phase_damping_error functions, a thermal_relaxation_error built from T₁, T₂ and a gate time, and a kraus_error for any user-supplied Kraus set."),
        p("Sampling noisy pure states is the quantum trajectories idea. Andrew Daley’s review of the method makes the trade explicit: propagating a density matrix means handling an object of size N², while each trajectory is a state vector of size N; the price is that many samples are needed, and the statistical error of an averaged expectation value falls as one over the square root of the number of trajectories."),
        example(
          "Trajectories for dephased |+⟩",
          "Channel: dephasing with p = 0.1. Each trajectory applies Z with probability 0.1 and nothing otherwise, giving |−⟩ or |+⟩, with ⟨X⟩ = −1 or +1.",
          "The exact density matrix gives ⟨X⟩ = 1 − 2p = 0.8.",
          "The single-trajectory standard deviation is √(1 − 0.8²) = 0.6, so with N = 1,000 trajectories the statistical error is 0.6/√1000 ≈ 0.019. A seeded NumPy run with 1,000 trajectories gave 0.794, within that error.",
          "To reach an error of 0.01 you need (0.6/0.01)² = 3,600 trajectories. Each costs one state vector, so for 20 qubits that is 16.8 MB per trajectory instead of 17.6 TB for the density matrix."
        ),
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
            ["The ensemble tells you what the state is", "Different ensembles can give the same ρ, as with {|0⟩, |1⟩} and {|+⟩, |−⟩}, or the |0⟩/|+⟩ mixture and its eigen-ensemble. Only ρ has physical content."],
            ["Half of an entangled pair has no state", "It has a perfectly good state, the reduced density matrix, which for a Bell pair is I/2."],
            ["Unitary gates can make a pure state mixed", "Unitaries preserve eigenvalues. Mixedness comes from noise, discarding part of a system, or measurement without readout."],
            ["Any matrix with trace 1 and non-negative diagonals is a state", "The off-diagonals are capped: for a qubit |ρ₀₁|² ≤ ρ₀₀ρ₁₁. [[0.6, 0.5], [0.5, 0.4]] fails."],
            ["T₁ and T₂ are the same thing", "T₁ is population decay, T₂ is coherence decay, and T₂ ≤ 2T₁ (Krantz et al.; Preskill)."],
            ["Equal fidelities mean equally distinguishable", "|+⟩ vs I/2 and |0⟩ vs |+⟩ both have F = 0.5 but trace distances 0.5 and 0.707."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["Is [[0.6, 0.5], [0.5, 0.4]] a valid density matrix?", "It is Hermitian with trace 1, but its determinant is 0.24 − 0.25 = −0.01 < 0, so one eigenvalue is negative. Not valid."],
          ["Find the purity of ρ = diag(0.9, 0.1).", "0.9² + 0.1² = 0.81 + 0.01 = 0.82."],
          ["A qubit has Bloch vector (0, 0, 0.6). What are its eigenvalues, purity and entropy?", "Eigenvalues (1 ± 0.6)/2 = 0.8 and 0.2. Purity (1 + 0.36)/2 = 0.68. Entropy −0.8 log₂ 0.8 − 0.2 log₂ 0.2 = 0.258 + 0.464 = 0.722 bits."],
          ["Find the Bloch vector, purity and eigenvalues of ρ = [[1/2, (1 − i)/4], [(1 + i)/4, 1/2]].", "r_x = 2 Re ρ₁₀ = 1/2, r_y = 2 Im ρ₁₀ = 1/2, r_z = ρ₀₀ − ρ₁₁ = 0. |r|² = 1/2, purity 0.75, eigenvalues 0.854 and 0.146. It has the same spectrum as the |0⟩/|+⟩ mixture, with its Bloch vector in the x–y plane instead."],
          ["Write an eigen-ensemble of I/2 and explain why it is not unique.", "Both eigenvalues are 1/2, so any orthonormal basis is an eigenbasis: {|0⟩, |1⟩}, {|+⟩, |−⟩} and infinitely many others each give I/2 with weights 1/2. The orthogonal recipe is unique only when the eigenvalues differ."],
          ["Compute ρ_A for |ψ⟩ = (|00⟩ + |01⟩ + |10⟩)/√3 using the index formula, and its purity.", "(ρ_A)₀₀ = 2/3, (ρ_A)₁₁ = 1/3, (ρ_A)₀₁ = a₀₀a₁₀ + a₀₁a₁₁ = 1/3. Purity 4/9 + 2/9 + 1/9 = 7/9 ≈ 0.778."],
          ["Apply dephasing with p = 0.2 to |+⟩. What are the off-diagonals and the purity?", "Off-diagonals 0.5 × (1 − 0.4) = 0.3. Purity 0.25 + 0.25 + 2 × 0.09 = 0.68."],
          ["A qubit starts in |1⟩ with T₁ = 50 µs. What is the population in |1⟩ after 75 µs?", "e^(−75/50) = e^(−1.5) = 0.223."],
          ["Krantz et al. report T₁ = 85 µs and a Ramsey T₂* of about 98 µs for one transmon. Estimate the pure dephasing time from Γ₂ = Γ₁/2 + Γ_φ.", "Γ_φ = 1/98 − 1/170 = 0.00432 per µs, so T_φ ≈ 231 µs. It is shorter than the 408 µs found from the echo T₂, because the echo removes slow noise that the Ramsey sequence still sees."],
          ["In the Ramsey model, what coherence factor c gives P(0) = 0.75, and what dephasing probability p is that?", "(1 + c)/2 = 0.75 gives c = 0.5. Since c = 1 − 2p, p = 0.25. This is the same c as in the environment-qubit circuit."],
          ["Compute the fidelity and trace distance between |0⟩ and |+⟩, and check the bound 1 − √F ≤ D ≤ √(1 − F).", "F = |⟨0|+⟩|² = 0.5. Bloch vectors (0, 0, 1) and (1, 0, 0) are √2 apart, so D = √2/2 = 0.707. Bounds: 0.293 ≤ 0.707 ≤ 0.707. The upper bound is met, as it is for any two pure states."],
          ["How many trajectories are needed to estimate ⟨X⟩ = 0.8 for dephased |+⟩ to a statistical error of 0.005, and how much memory does an exact 12-qubit density matrix need?", "Single-shot standard deviation 0.6, so N = (0.6/0.005)² = 14,400. A 12-qubit density matrix has 4¹² = 16,777,216 entries × 16 bytes ≈ 268 MB."]
        ),
      ],
    },
  ],
  refs: [
    { title: "The modern tools of quantum mechanics (A tutorial on quantum states, measurements, and operations)", url: "https://arxiv.org/pdf/1110.6815", publisher: "Matteo G. A. Paris, arXiv 1110.6815", note: "Opened 22 December 2026. Full text (PDF) checked: density operator as a positive unit-trace operator, different ensembles giving the same density operator, and the partial trace as the unique operation keeping the Born rule (Sec. 2.1); purity range 1/d to 1, the qubit Bloch form and purification (Sec. 2.2); the Kraus operator-sum form with Σ M†M = I and the dilation theorem (Sec. 4.1); the depolarising channel (Sec. 4.2). It does not treat amplitude damping or dephasing." },
    { title: "Physics 219/CS 219 Quantum Computation, Chapter 2: Foundations I: States and Ensembles", url: "http://www.preskill.caltech.edu/ph219/chap2_15.pdf", publisher: "John Preskill, Caltech (July 2015 version)", note: "Opened 22 December 2026. Checked: partial trace for a bipartite system (Sec. 2.3.1); Bloch ball ρ = ½(I + P·σ) with |P| ≤ 1 and pure states on the boundary (Sec. 2.3.2); the faster-than-light argument that Bob’s choices leave Alice’s density operator unchanged (Sec. 2.5.3); the HJW theorem and purification (Sec. 2.5.5); fidelity defined with the square, its pure-state form, and the bounds between fidelity and the L1 distance (Sec. 2.6)." },
    { title: "Physics 219/CS 219 Quantum Computation, Chapter 3: Foundations II: Measurement and Evolution", url: "http://www.preskill.caltech.edu/ph219/chap3_15.pdf", publisher: "John Preskill, Caltech (July 2015 version)", note: "Opened 22 December 2026. Checked: depolarising channel and uniform Bloch-ball contraction (Sec. 3.4.1); phase damping Kraus operators with diagonals fixed and off-diagonals damped (Sec. 3.4.2); amplitude damping Kraus operators, populations decaying as e^(−Γt) and coherences as e^(−Γt/2), giving T₂ = 2T₁ for pure amplitude damping (Sec. 3.4.3); non-uniqueness of the operator-sum representation (Sec. 3.2.1)." },
    { title: "Physics 219/CS 219 Quantum Computation: course page and lecture notes", url: "https://preskill.caltech.edu/ph219/", publisher: "John Preskill, Caltech", note: "Opened 22 December 2026. Checked the list of typeset chapters and their dates, including chapter 2 (States and Ensembles) and chapter 3 (Measurement and Evolution), both dated July 2015 and linked above." },
    { title: "A quantum engineer’s guide to superconducting qubits", url: "https://www.arxiv.org/pdf/1904.06560", publisher: "P. Krantz, M. Kjaergaard, F. Yan, T. P. Orlando, S. Gustavsson, W. D. Oliver, arXiv 1904.06560 (v5, 2021)", note: "Opened 22 December 2026. Full text (PDF) checked: definitions of T₁ and T₂ and the relation Γ₂ = Γ₁/2 + Γ_φ (Sec. III B 2); the statement that T₂ can never be larger than 2T₁ (Sec. III B 3); T₁, Ramsey and Hahn-echo sequences with the transmon values T₁ = 85 µs, Ramsey T₂* of 98 µs in the text and 95 µs in the caption, and echo T₂ = 120 µs (Fig. 5); CPMG pushing T₂ toward 2T₁ (Fig. 7)." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/pdf/2408.13687", publisher: "Google Quantum AI and Collaborators, arXiv 2408.13687 (2024)", note: "Opened 22 December 2026. Full text (PDF) checked: mean operating T₁ of 68 µs and T₂,CPMG of 89 µs for the 105-qubit processor (Sec. II); supplement gate durations of 25 ns for XY rotations and 42 ns for CZ on that processor." },
    { title: "Noise Models (qiskit_aer.noise)", url: "https://qiskit.github.io/qiskit-aer/apidocs/aer_noise.html", publisher: "Qiskit Aer documentation, version 0.18.4", note: "Opened 22 December 2026. Checked the list of standard error functions: pauli_error, depolarizing_error, amplitude_damping_error, phase_damping_error, phase_amplitude_damping_error, thermal_relaxation_error (from T₁, T₂ and gate time) and kraus_error." },
    { title: "Simulators (AerSimulator tutorial)", url: "https://qiskit.github.io/qiskit-aer/tutorials/1_aersimulator.html", publisher: "Qiskit Aer documentation, version 0.18.4", note: "Opened 22 December 2026. Checked the simulation methods: density_matrix as a dense density-matrix simulation that can sample noisy circuits, and statevector handling noise by running one randomly sampled noisy circuit per shot." },
    { title: "T2* Ramsey Characterization", url: "https://qiskit-community.github.io/qiskit-experiments/manuals/characterization/t2ramsey", publisher: "Qiskit Experiments documentation, version 0.14.2", note: "Opened 22 December 2026. Checked the circuit (SX, delay, RZ, SX, measure), the fit function a e^(−t/T₂*) cos(2πft + φ) + b, and the statement that T₂* is sensitive to inhomogeneous broadening, unlike the Hahn-echo T₂." },
    { title: "Quantum trajectories and open many-body quantum systems", url: "https://arxiv.org/pdf/1405.6694", publisher: "Andrew J. Daley, arXiv 1405.6694 (2014)", note: "Opened 22 December 2026. Full text (PDF) checked: Section III contrasts propagating a density matrix of size N² with sampling state vectors of size N; averaging over trajectories reproduces the master equation, and the statistical error falls as one over the square root of the number of trajectories (Eq. 30)." },
  ],
};
