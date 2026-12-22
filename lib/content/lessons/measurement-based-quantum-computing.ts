import type { Lesson } from "../lessonTypes";
import { p, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const measurementBasedQuantumComputingLesson: Lesson = {
  slug: "measurement-based-quantum-computing",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Measurement-Based Quantum Computing",
  seoTitle: "Measurement-Based Quantum Computing: Cluster and Graph States, the One-Way Model, Byproducts and Feed-Forward, Euler Rotations on a 5-Qubit Chain, Fusion-Based and Blind Quantum Computing, with NumPy Checks",
  description:
    "How a quantum computer can run on single-qubit measurements alone: graph states built from |+⟩ and CZ, their stabilizers checked in NumPy, the two-qubit step that turns a measurement at angle φ into H·RZ(φ) with an X^m byproduct, why later measurement angles must adapt to earlier results, an arbitrary rotation on a 5-qubit chain verified for all 16 outcome patterns, why Pauli measurements can all go first, the 15-qubit CNOT, why 2D clusters are universal and 1D chains are not, fault-tolerant 3D clusters, fusion-based photonic designs, blind quantum computing, and the experiments so far.",
  intro: [
    "The circuit model describes a computation as a sequence of gates applied to qubits that start in |0⟩. Measurement-based quantum computing turns this picture around. All of the entanglement is created at the start, in one large and fixed state called a cluster state, and the computation itself consists only of measuring single qubits, one after another, in bases that the programmer chooses. Raussendorf and Briegel proposed this model in 2000 and called it the one-way quantum computer, because the measurements use up the entangled resource and cannot be undone.",
    "At first it looks impossible that measurement, the operation that destroys quantum information, could drive a computation. The trick is the same one that makes teleportation work: when part of an entangled state is measured, the rest of the state is transformed in a way that depends on the chosen basis, plus a random but known Pauli correction. Chaining many such steps across a large entangled lattice gives any quantum circuit, provided later measurement bases are adjusted using earlier results.",
    "This lesson builds the model from a two-qubit calculation upward and checks every step in NumPy. It defines graph states and their stabilizers, derives the basic measurement step for both outcomes, follows the random Pauli byproducts through a five-qubit chain that applies an arbitrary rotation, explains why all Pauli measurements can be made in the first round, and shows how two-qubit gates appear. It then connects the model to fault tolerance, to photonic hardware through fusion-based designs, to blind quantum computing, and to the experiments reported so far.",
  ],
  youWillLearn: [
    "What a graph state is, how to write its amplitudes and its stabilizer generators K_a = X_a·∏ Z_b, checked for a 3-qubit line and a 4-qubit ring.",
    "Why measuring one qubit of a two-qubit cluster at angle φ applies X^m·H·RZ(φ) to the other, derived by hand and checked for both outcomes.",
    "How Pauli byproducts move through later steps, and why that forces the sign of later measurement angles to depend on earlier outcomes (feed-forward).",
    "How a five-qubit chain applies any single-qubit rotation through Euler angles, with the byproduct X^(s₂+s₄)·Z^(s₁+s₃).",
    "Why Pauli measurements need no adaptation, so the whole Clifford part of a computation can be measured in one round.",
    "How two-qubit gates come from bridges between chains, and why two-dimensional clusters are universal while one-dimensional chains are not.",
    "How fusion-based quantum computing and blind quantum computing build on the measurement-based model, with the numbers reported in their papers.",
    "What the experiments so far have shown, and what has not yet been achieved.",
  ],
  prerequisites: [
    { slug: "the-stabilizer-formalism", title: "The Stabilizer Formalism" },
    { slug: "quantum-teleportation-lesson", title: "Quantum Teleportation" },
  ],
  next: [
    { slug: "tensor-networks", title: "Tensor Networks" },
    { slug: "photonic-qubits", title: "Photonic Qubits" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, derivations, worked examples and numbers on this page were written and computed for this site. Every graph-state amplitude and stabilizer, the two-qubit measurement step, the byproduct rules, the five-qubit rotation for all 16 outcome patterns, the two-wire bridge, the entanglement entropies and the blind-angle counting were computed in NumPy 2.5.3 (QuantumAtlas calculation). Circuit widgets are QuantumAtlas simulations of noiseless unitary circuits. Each reference below was opened on 22 December 2026, and its note says what was checked there; for some papers only the arXiv abstract page was opened, and the note says so. Experimental figures are the authors’ reported values at the date of each paper.",
  sections: [
    {
      id: "idea",
      heading: "Computing by measuring: the one-way model",
      blocks: [
        p("In the circuit model, entangling gates are spread through the whole computation. In the one-way model they all happen first. A register of qubits is prepared in a specific entangled state, then each qubit is measured once, on its own, in a basis that lies on the equator of the Bloch sphere or along one of the Pauli axes. Nothing else touches the qubits. The program is the list of measurement bases together with the rules for adjusting them, and the answer is read from the outcomes of the last qubits measured."),
        p("Raussendorf and Briegel’s 2000 paper, Quantum computing via measurements only, states the idea in its abstract: the whole resource for the computation is given at the start as an entangled cluster state, and information is written onto the cluster, processed and read out using only single-particle measurements. The cluster is therefore a universal substrate. Raussendorf, Browne and Briegel’s longer 2003 paper proved universality in detail and worked out circuits such as the quantum Fourier transform and an adder in this model."),
        table(
          ["Feature", "Circuit model", "Measurement-based (one-way) model"],
          [
            ["Starting state", "|0⟩ on every qubit", "A large entangled graph state, usually a cluster"],
            ["Entangling operations", "Throughout the computation", "All at the start (or built just ahead of the measurements)"],
            ["What the program is", "A sequence of gates", "A pattern of single-qubit measurement bases"],
            ["Role of measurement", "Usually only at the end", "The only operation during the computation"],
            ["Classical processing", "Optional", "Essential: later bases depend on earlier outcomes"],
            ["Reversibility", "Unitary steps can be undone", "One-way: each measurement consumes a qubit"],
          ],
          "The review by Briegel and colleagues describes the models as formally equivalent but different in their elementary concepts and in what they demand of hardware."
        ),
        p("Why bother with a second model if it computes the same things? Three reasons recur in the literature. First, some hardware finds it much easier to make a big entangled state and measure it than to apply gates on demand. Photons are the clearest case, because they hardly interact, and the Photonic Qubits lesson explains why their entangling operations succeed only with some probability. Second, the model separates the quantum resource from the classical control so cleanly that it enables protocols such as blind quantum computing, where the machine running the computation cannot learn what it is computing. Third, the measurement pattern exposes structure that a circuit hides, most notably that every Clifford operation can be done in a single parallel round."),
        callout("A note on the word cluster", "Cluster state usually means a graph state on a regular lattice: a line, a square grid or a three-dimensional lattice. Graph state is the general term for any graph. The review by Hein, Dür, Eisert, Raussendorf, Van den Nest and Briegel calls graph states a rich class of entangled states that need only a modest number of parameters as the system grows, and names the one-way computer as a leading application."),
      ],
    },
    {
      id: "graph-states",
      heading: "Graph states: |+⟩ on the vertices, CZ on the edges",
      blocks: [
        p("Take any graph with vertex set V and edge set E. The graph state |G⟩ is made by preparing every vertex qubit in |+⟩ = (|0⟩ + |1⟩)/√2 and then applying a controlled-Z gate across every edge. Because CZ gates are diagonal, they commute, so the order does not matter. Hein and colleagues give exactly this two-step preparation as their definition."),
        p("The amplitudes follow directly. |+⟩ on n qubits is an equal superposition of all 2ⁿ bit strings with amplitude 2^(−n/2). A CZ on edge (a, b) multiplies the amplitude of a string x by −1 exactly when x_a = x_b = 1. So every amplitude has size 2^(−n/2), and its sign is (−1) raised to the number of edges whose two ends are both 1 in x."),
        math([
          "|G⟩ = ∏ over edges (a,b) of CZ_ab · |+⟩^⊗n",
          "⟨x|G⟩ = 2^(−n/2) · (−1)^(number of edges with x_a = x_b = 1)",
          "K_a = X_a · ∏ over neighbours b of a of Z_b,   K_a|G⟩ = |G⟩",
        ], "The amplitude formula and the stabilizer generators of a graph state. N(a) is the set of neighbours of vertex a."),
        p("The stabilizer generators come from how CZ transforms Paulis. Before the CZ gates, qubit a is stabilized by X_a. Conjugating X_a by CZ_ab gives X_a·Z_b, while Z operators pass through unchanged. Applying every edge in turn attaches one Z to each neighbour of a. So there is one generator per vertex, K_a = X_a·∏ Z_b over the neighbours of a, and n of them on n qubits define the state uniquely. The Stabilizer Formalism lesson works through the three-qubit line by conjugation; below the same rule is checked on two other graphs directly from the state vector."),
        example(
          "The three-qubit line 1–2–3",
          "Edges (1,2) and (2,3). Generators: K₁ = X Z I, K₂ = Z X Z, K₃ = I Z X.",
          "Amplitudes: all eight are ±1/√8 = ±0.3536. A string gets a minus sign when an odd number of edges have both ends equal to 1. Strings 110 and 011 each have one such edge, while 111 has two, so exactly two of the eight amplitudes are negative.",
          "NumPy builds the state from |+++⟩ and two CZ gates and finds expectation value exactly +1 for each of K₁, K₂ and K₃. QuantumAtlas calculation.",
        ),
        example(
          "The four-qubit ring 1–2–3–4–1",
          "Edges (1,2), (2,3), (3,4), (4,1). Each vertex has two neighbours, so K₁ = X Z I Z, K₂ = Z X Z I, K₃ = I Z X Z, K₄ = Z I Z X.",
          "Amplitudes are ±1/4. Counting edges with both ends 1: strings 1100, 0110, 0011 and 1001 have exactly one such edge and get a minus sign; 1111 has four and stays positive. So 4 of the 16 amplitudes are negative.",
          "Products of generators are stabilizers too. K₁·K₃ = (X Z I Z)(I Z X Z) = X I X I, because the Z factors on qubits 2 and 4 cancel. NumPy confirms ⟨X I X I⟩ = +1, while ⟨Z₁⟩ = 0 and ⟨X₁⟩ = 0: any single-qubit measurement on its own gives a fair coin.",
          "All four generators have expectation value +1 in the NumPy state vector. QuantumAtlas calculation.",
        ),
        table(
          ["Graph", "Generators", "Negative amplitudes (of 2ⁿ)", "Single-qubit marginals"],
          [
            ["Two vertices 1–2", "XZ, ZX", "1 of 4 (string 11)", "Uniform"],
            ["Line 1–2–3", "XZI, ZXZ, IZX", "2 of 8", "Uniform"],
            ["Ring of 4", "XZIZ, ZXZI, IZXZ, ZIZX", "4 of 16", "Uniform"],
            ["Line of 4", "XZII, ZXZI, IZXZ, IIZX", "6 of 16", "Uniform"],
            ["Star with centre 1 and 3 leaves", "XZZZ, ZXII, ZIXI, ZIIX", "4 of 16", "Uniform"],
          ],
          "Graph states checked in NumPy (QuantumAtlas calculation). Every qubit of a graph state with at least one edge is maximally mixed on its own."
        ),
        p("Two counting facts help keep the family in perspective. On n labelled vertices there are n(n−1)/2 possible edges, so there are 2^(n(n−1)/2) graphs and the same number of graph states: 64 on four vertices and 1,024 on five. Many of them are related by single-qubit Clifford operations, and Hein and colleagues use an operation on graphs called local complementation to describe that equivalence. For example, the star graph and the complete graph on four vertices give states that differ only by local operations, and both are equivalent to the four-qubit GHZ state discussed in the GHZ and W States lesson. I checked both links in NumPy: Hadamards on the three leaves turn the star state into (|0000⟩ + |1111⟩)/√2 with fidelity 1, and the local-complementation unitary (a square root of ±iX on the centre and of ±iZ on each leaf) turns the star state into the complete-graph state with fidelity 1."),
        callout("Why |+⟩ and CZ?", "Any product state and any diagonal two-qubit phase gate would give some entangled state, but this choice makes every vertex’s stabilizer a simple Pauli string, which is what lets measurement outcomes be tracked as Pauli corrections. The same structure makes graph states easy to simulate on a classical computer when only Pauli measurements are made, which is why the interesting computational power comes from measurements at other angles."),
      ],
    },
    {
      id: "basic-step",
      heading: "The basic step: one measurement applies H·RZ(φ)",
      blocks: [
        p("Everything in the one-way model rests on one two-qubit calculation. Put an arbitrary input state |ψ⟩ = a|0⟩ + b|1⟩ on qubit 1 and |+⟩ on qubit 2, apply CZ, and measure qubit 1 in an equatorial basis. In this lesson the measurement at angle φ uses the basis"),
        math([
          "|±_φ⟩ = (|0⟩ ± e^(−iφ)|1⟩)/√2,   outcome m = 0 for + and m = 1 for −",
        ], "The equatorial measurement basis used in this lesson. Many papers write e^(+iφ) instead, which flips the sign of φ in every formula below."),
        p("The calculation takes four lines. CZ leaves the |0⟩ branch of qubit 1 alone and applies Z to qubit 2 in the |1⟩ branch, turning |+⟩ into |−⟩ there. Projecting qubit 1 onto ⟨±_φ| = (⟨0| ± e^(iφ)⟨1|)/√2 picks out a weighted sum of the two branches. The result is a Hadamard applied to a phase-rotated copy of |ψ⟩, with an extra Z, which becomes an X after the Hadamard, when the outcome is m = 1."),
        math([
          "CZ (a|0⟩ + b|1⟩)|+⟩ = a|0⟩|+⟩ + b|1⟩|−⟩",
          "(⟨±_φ| ⊗ I)(a|0⟩|+⟩ + b|1⟩|−⟩) = (a|+⟩ ± e^(iφ)·b|−⟩)/√2",
          "a|+⟩ + e^(iφ)b|−⟩ = H(a|0⟩ + e^(iφ)b|1⟩) = H·P(φ)|ψ⟩",
          "a|+⟩ − e^(iφ)b|−⟩ = H·Z·P(φ)|ψ⟩ = X·H·P(φ)|ψ⟩",
          "Qubit 2 ends in X^m · H · RZ(φ)|ψ⟩, each outcome with probability 1/2",
        ], "P(φ) = diag(1, e^(iφ)) equals RZ(φ) up to a global phase, and H·Z = X·H. The norm of each branch is (|a|² + |b|²)/2 = 1/2, so the outcome reveals nothing about |ψ⟩."),
        p("Three things in that result matter for everything that follows. The operation applied depends on φ, which the programmer chooses: that is how a measurement becomes a gate. The outcome m is completely random and independent of the input, which is why no information about |ψ⟩ leaks out. And the randomness shows up only as a known Pauli X on the output, called the byproduct, which can be undone or, as the next section shows, simply tracked. I checked the result on 2,000 random input states and random angles: for both outcomes, the normalised state of qubit 2 matched X^m·H·RZ(φ)|ψ⟩ with fidelity 1 to within 10⁻¹⁵, and each outcome had probability exactly 0.5. QuantumAtlas calculation."),
        diagram("teleport-circuit", "Standard teleportation, for comparison: a Bell pair, a Bell measurement on the sender’s side, and X and Z corrections controlled by two classical bits. The one-way step is a stripped-down version that moves the state across one CZ bond with one single-qubit measurement and one possible X correction."),
        example(
          "Both outcomes for a specific input",
          "Input |ψ⟩ = RY(π/3)|0⟩ = 0.866|0⟩ + 0.5|1⟩, measurement angle φ = π/4.",
          "Target output: H·RZ(π/4)|ψ⟩. Its |0⟩ amplitude has squared size (0.75 + 0.25 + 2 × 0.866 × 0.5 × cos(π/4))/2 = (1 + 0.6124)/2 = 0.8062, so the target gives 0 with probability 0.8062 and 1 with probability 0.1938.",
          "Outcome m = 0 (probability 1/2): qubit 2 is exactly the target. Reading it in the Z basis gives 0 with probability 0.8062.",
          "Outcome m = 1 (probability 1/2): qubit 2 is X times the target, so the probabilities swap: 0 with probability 0.1938. Its fidelity with the uncorrected target is only 0.25, and after applying X it is 1.",
          "Averaged over both outcomes without any correction, qubit 2 gives 0 with probability (0.8062 + 0.1938)/2 = 0.5. The information is all there, but only someone who knows m can use it. QuantumAtlas calculation.",
        ),
        example(
          "A case where the byproduct does nothing",
          "Input |0⟩, any angle φ. RZ(φ)|0⟩ is |0⟩ up to phase, and H|0⟩ = |+⟩.",
          "The byproduct X leaves |+⟩ unchanged, so qubit 2 is in |+⟩ for both outcomes. NumPy gives fidelity 1.0000 for φ = 0.3 and φ = 1.1 and both outcomes.",
          "The lesson of this example: whether the byproduct matters depends on the state it acts on. In a real computation the input is unknown, so the byproduct must always be tracked.",
        ),
        p("The two widgets below make the step concrete. The simulator is noiseless and has no mid-circuit measurement, so a measurement of qubit 1 in the basis |±_φ⟩ is written as the gates that rotate that basis onto the computational basis, RZ(φ) followed by H, before the final readout. I checked in NumPy that H·RZ(φ) maps |+_φ⟩ to |0⟩ and |−_φ⟩ to |1⟩. The widget cannot feed the outcome forward, so what it shows is the joint statistics before any correction. In the results, q0 is the rightmost digit."),
        circuit({
          title: "A two-qubit cluster state read with X on q0 and Z on q1",
          n: 2,
          cols: [[g.H(0), g.H(1)], [g.CZ(0, 1)], [g.H(0)]],
          shots: 1024,
          predict: "The state is stabilized by X on q0 times Z on q1. The H on q0 turns its readout into an X measurement. Which two-bit results can appear?",
          explain: "Only 00 and 11 appear, about half the shots each, as the exact probabilities are 0.5 and 0.5. The product of the X result on q0 and the Z result on q1 is always +1, so the bits agree. Each bit alone is a fair coin. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The one-way step before correction: input RY(π/3)|0⟩, angle π/4",
          n: 2,
          cols: [[g.RY(0, Math.PI / 3), g.H(1)], [g.CZ(0, 1)], [g.RZ(0, Math.PI / 4)], [g.H(0)]],
          shots: 1024,
          predict: "q0 holds the input and is measured at angle π/4 (RZ then H). q1 should hold X^m·H·RZ(π/4)|ψ⟩, read in Z. In the printed strings the left digit is q1 and the right digit is the outcome m on q0. Which strings dominate?",
          explain: "Exact probabilities are 0.4031 for 00 and for 11, and 0.0969 for 01 and for 10. When q0 reads 0, q1 reads 0 with probability 0.4031/0.5 = 0.806, the target value. When q0 reads 1, the byproduct X flips q1 and it reads 1 with probability 0.806. Flipping q1 whenever q0 = 1 recovers 0.806 for 0 in every shot; ignoring q0 leaves a 50/50 coin. The widget only shows these pre-correction statistics; it does not apply the correction. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "byproducts",
      heading: "Byproducts, feed-forward and measurement order",
      blocks: [
        p("A chain of qubits joined by CZ bonds repeats the basic step. Measuring qubit 1 at angle φ₁ moves the state to qubit 2 as X^(s₁)·H·RZ(φ₁)|ψ⟩; measuring qubit 2 at φ₂ moves it to qubit 3, and so on. The problem is the byproduct left over from the first step: the second measurement now acts on X^(s₁)·H·RZ(φ₁)|ψ⟩, not on H·RZ(φ₁)|ψ⟩. Three identities, each checked in NumPy, let the byproducts be pushed to the end of the chain."),
        math([
          "RZ(φ)·X = X·RZ(−φ)        RZ(φ)·Z = Z·RZ(φ)",
          "H·X = Z·H                  H·Z = X·H",
          "H·RZ(c)·H = RX(c)",
        ], "Pushing Pauli byproducts through the chain. A Z passes RZ untouched; an X flips the sign of the rotation angle. Passing through H swaps X and Z."),
        p("So an X byproduct from an earlier step flips the sign of the next rotation. If the programmer wants RZ(φ₂) and the previous outcome was s₁ = 1, the second qubit must be measured at −φ₂ instead. This is feed-forward: the basis of a later measurement depends on the outcomes of earlier ones, through a sign (−1)^s. The Pauli byproducts themselves are never corrected physically; they are pushed to the end and either undone once, or simply used to reinterpret the final readout, since an X before a Z-basis readout only flips the reported bit."),
        example(
          "Two steps by hand",
          "Step 1: measure qubit 1 at φ₁, outcome s₁. Qubit 2 holds X^(s₁)·H·RZ(φ₁)|ψ⟩.",
          "Step 2: measure qubit 2 at angle φ₂′, outcome s₂. Qubit 3 holds X^(s₂)·H·RZ(φ₂′)·X^(s₁)·H·RZ(φ₁)|ψ⟩.",
          "Push the X left: RZ(φ₂′)·X^(s₁) = X^(s₁)·RZ((−1)^(s₁)·φ₂′), and H·X^(s₁) = Z^(s₁)·H.",
          "Result: X^(s₂)·Z^(s₁)·H·RZ((−1)^(s₁)·φ₂′)·H·RZ(φ₁)|ψ⟩. Choosing φ₂′ = (−1)^(s₁)·φ₂ gives X^(s₂)·Z^(s₁)·RX(φ₂)·RZ(φ₁)|ψ⟩: the intended rotations, followed by a known Pauli.",
        ),
        p("This dependence fixes a partial order on the measurements. A qubit whose angle depends on an earlier outcome must wait for that outcome. But the dependence is only through a sign, and that observation is the key to the Clifford speed-up in a later section. Raussendorf, Browne and Briegel describe the general schedule as a first round containing every qubit measured in the X or Y eigenbasis, followed by possibly several further rounds for the rest."),
        table(
          ["Byproduct before the step", "Effect on the next step", "What the controller does"],
          [
            ["None", "RZ(φ) as intended", "Measure at φ"],
            ["Z", "Z passes through RZ; becomes X after H", "Measure at φ; update the X record"],
            ["X", "Flips RZ(φ) into RZ(−φ); becomes Z after H", "Measure at −φ; update the Z record"],
            ["X and Z", "Both effects", "Measure at −φ; update both records"],
          ],
          "Bookkeeping for one link of a chain, derived from the identities above."
        ),
      ],
    },
    {
      id: "rotations",
      heading: "Any single-qubit rotation on a five-qubit chain",
      blocks: [
        p("Every single-qubit unitary can be written, up to a global phase, as three rotations about alternating axes. With the X–Z–X Euler form, U = RX(ζ)·RZ(η)·RX(ξ). Since H·RZ(c)·H = RX(c), four basic steps give exactly this shape: H·RZ(φ₄)·H·RZ(φ₃)·H·RZ(φ₂)·H·RZ(φ₁) = RX(φ₄)·RZ(φ₃)·RX(φ₂)·RZ(φ₁), and setting φ₁ = 0 leaves RX(φ₄)·RZ(φ₃)·RX(φ₂). So a line of five qubits, with the input on qubit 1 and the output on qubit 5, performs any rotation by measuring qubits 1 to 4."),
        math([
          "measure qubit 1 at 0",
          "measure qubit 2 at (−1)^(s₁) · ξ",
          "measure qubit 3 at (−1)^(s₂) · η",
          "measure qubit 4 at (−1)^(s₁+s₃) · ζ",
          "qubit 5 holds X^(s₂+s₄) · Z^(s₁+s₃) · RX(ζ)·RZ(η)·RX(ξ)|ψ⟩",
        ], "The five-qubit rotation pattern in this lesson’s sign convention. Exponents are taken modulo 2."),
        p("This is the pattern given by Raussendorf, Browne and Briegel: their rotation is U_x(ζ)·U_z(η)·U_x(ξ), their angles for qubits 2, 3 and 4 depend on (−1)^(s₁), (−1)^(s₂) and (−1)^(s₁+s₃), and their byproduct is σ_x^(s₂+s₄)·σ_z^(s₁+s₃). Their angles carry an extra minus sign because their basis uses e^(+iφ). The signs follow from the two-step calculation applied twice more: step 3 sees the X^(s₂) left by step 2, and step 4 sees X^(s₁+s₃), because the Z^(s₁) left after step 2 becomes an X after the next Hadamard."),
        example(
          "One run, checked against all 16 outcome patterns",
          "Target: ξ = π/3, η = π/4, ζ = π/6, on a random input state.",
          "Suppose the outcomes are s = (1, 0, 1, 1). The controller measures qubit 1 at 0, qubit 2 at −π/3 (because s₁ = 1), qubit 3 at +π/4 (because s₂ = 0) and qubit 4 at +π/6 (because s₁ + s₃ = 2 is even).",
          "Byproduct: X^(0+1)·Z^(1+1) = X. Undoing that X gives the target state with fidelity 1.0000; before undoing it the fidelity was 0.569 for this input.",
          "Repeating the simulation for all 16 outcome patterns: each pattern occurs with probability 1/16 = 0.0625, and every one gives fidelity 1 after its byproduct is removed. QuantumAtlas calculation.",
        ),
        example(
          "What goes wrong without feed-forward",
          "Run the same chain but always measure at the bare angles 0, π/3, π/4, π/6, ignoring earlier outcomes.",
          "Even allowing the best of the four Pauli corrections afterwards for each outcome pattern, the fidelity with the target falls as low as 0.712 for the input above, with a mean of 0.853 over the 16 patterns.",
          "Averaged over 300 random inputs, the mean is 0.860. A circuit of many rotations would compound this loss, so adaptivity is not optional. QuantumAtlas calculation.",
        ),
        table(
          ["Gate", "Euler angles (ξ, η, ζ)", "Measurement angles on qubits 1–4", "Adaptive qubits"],
          [
            ["H", "(π/2, π/2, π/2)", "0, ±π/2, ±π/2, ±π/2 (X, Y, Y, Y)", "None"],
            ["S = RZ(π/2)", "(0, π/2, 0)", "0, 0, ±π/2, 0 (X, X, Y, X)", "None"],
            ["T = RZ(π/4)", "(0, π/4, 0)", "0, 0, (−1)^(s₂)·π/4, 0", "Qubit 3 only"],
            ["RY(θ)", "(π/2, θ, −π/2)", "0, ±π/2, (−1)^(s₂)·θ, ∓π/2", "Qubit 3 only"],
            ["General U", "Any", "0, ±ξ, ±η, ±ζ", "Qubits 2, 3 and 4"],
          ],
          "Each decomposition was checked in NumPy up to global phase (QuantumAtlas calculation). Angles 0 and π are X measurements and ±π/2 are Y measurements."
        ),
        p("The Hadamard row matches the pattern Raussendorf, Browne and Briegel list for their Hadamard gate: X on qubit 1 and Y on qubits 2, 3 and 4. A T gate needs only one non-Pauli measurement, and that measurement is the only one that must wait."),
      ],
    },
    {
      id: "clifford-first",
      heading: "Why Pauli measurements can all go first",
      blocks: [
        p("Look again at what feed-forward does: it changes an angle φ to −φ. For angle 0 or π this changes nothing at all. For ±π/2 the two bases are the same Y basis with the labels swapped, because |+_(π/2)⟩ = (|0⟩ − i|1⟩)/√2 equals |−_(−π/2)⟩. In NumPy, H·RZ(−π/2) equals X·H·RZ(π/2) up to phase: measuring at the wrong sign only adds one more Pauli to the byproduct record. So a qubit measured in the X or Y basis never has to wait. Its measurement can be made at any time, and the earlier outcomes are used afterwards to reinterpret its result."),
        p("Single-qubit Clifford gates need only X and Y measurements, as the H and S rows of the table show, and the CNOT pattern in the next section is also all Pauli. So every Clifford part of a computation can be measured in the first round, in parallel, whatever its position in the circuit. Raussendorf, Browne and Briegel put this as Clifford gates not adding to the temporal complexity, and note that a circuit made only of Clifford gates has unit logical depth. Only the non-Clifford rotations, such as T gates, create rounds."),
        callout("Pauli Z removes qubits", "A third kind of Pauli measurement shapes the cluster instead of computing on it. Measuring a vertex in the Z basis removes it from the graph, leaving a graph state on the remaining vertices with a Z^m correction on its former neighbours. I checked this on a four-qubit line: measuring qubit 2 in Z leaves qubit 1 isolated and qubits 3–4 bonded, with fidelity 1 for both outcomes after the corrections. This is how a uniform lattice is carved into the wires and bridges a particular circuit needs."),
        circuit({
          title: "Three-qubit line: X on q0 and q2, Z on q1",
          n: 3,
          cols: [[g.H(0), g.H(1), g.H(2)], [g.CZ(0, 1)], [g.CZ(1, 2)], [g.H(0), g.H(2)]],
          shots: 1024,
          predict: "The stabilizers X₀Z₁ and Z₁X₂ fix the X results of the end qubits to equal the Z result of the middle one. Which strings appear?",
          explain: "Only 000 and 111 appear, each with exact probability 0.5. All three measurements are Pauli, so none of them had to wait for another; the correlations are fixed by the stabilizers alone. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "two-qubit",
      heading: "Two-qubit gates: bridges between wires",
      blocks: [
        p("A chain carries one logical qubit along a line. For a two-qubit gate, two chains are joined by an extra CZ bond, a bridge. Because the bond is itself a CZ, the simplest bridge applies CZ between the two logical qubits as they pass. Take inputs on qubits 1 and 3, bonds 1–2 and 3–4 along the wires, and a bridge 2–4 between the outputs. Measuring qubits 1 and 3 in the X basis leaves"),
        math([
          "(X^(s₁)Z^(s₃) ⊗ Z^(s₁)X^(s₃)) · CZ · (H ⊗ H)|ψ⟩",
          "CNOT = (I ⊗ H) · CZ · (I ⊗ H)",
        ], "The two-wire bridge, checked in NumPy on 200 random two-qubit inputs and all four outcome pairs with fidelity 1. The byproducts mix across wires because CZ turns an X on one side into X on that side times Z on the other."),
        p("The byproducts now cross between wires: an outcome on wire A puts a Z on wire B. That is the two-qubit version of the pushing rules, and it is still only Pauli bookkeeping. Adding single-qubit Hadamards from the chain patterns turns CZ into CNOT. Raussendorf, Browne and Briegel give a compact CNOT on a cluster of 15 qubits, with outputs on qubits 7 and 15: qubits 1, 9, 10, 11, 13 and 14 are measured in X, qubits 2 to 6, 8 and 12 in Y, and their paper lists the byproduct exponents as sums of outcomes. That is 6 + 7 measured qubits plus 2 outputs, 15 in all, and since every measurement is Pauli, the whole gate fits in the first round."),
        example(
          "Resource count for a small circuit",
          "Illustration: a two-qubit circuit with 10 T gates on each wire and 5 CNOTs, compiled naively with one five-qubit chain per rotation and one 15-qubit pattern per CNOT.",
          "Rotations: 20 patterns × 4 measured qubits = 80 qubits. CNOTs: 5 × 13 measured qubits = 65. Total about 145 measured qubits plus 2 outputs.",
          "Rounds: every Pauli measurement goes in round 1. Each T gate on a wire must wait for the outcomes that set its sign, so the 10 T gates on a wire need up to 10 further rounds. Better layouts share qubits between patterns; these counts only show the bookkeeping. QuantumAtlas arithmetic.",
        ),
      ],
    },
    {
      id: "universality",
      heading: "Why two dimensions: universality, entanglement and fault tolerance",
      blocks: [
        p("A single long chain can apply any single-qubit gate, but it can never be universal for many qubits, and entanglement shows why. Cut a graph state into two parts and compute the entanglement entropy across the cut. For graph states the result is an integer number of ebits, and in every case I computed it equalled the rank, over arithmetic modulo 2, of the block of the adjacency matrix that links the two sides."),
        table(
          ["Graph and cut", "Edges crossing the cut", "Entropy (bits)"],
          [
            ["Line of 4, 8 or 12, cut in the middle", "1", "1"],
            ["Ring of 4, {1,2} | {3,4}", "2", "2"],
            ["Ring of 4, {1,3} | {2,4}", "4", "1"],
            ["Star of 4, centre | leaves", "3", "1"],
            ["2 × 4 ladder, left half | right half", "2", "2"],
            ["3 × 3 grid, first column | rest", "3", "3"],
          ],
          "Entropies from the Schmidt coefficients of NumPy state vectors (QuantumAtlas calculation). Crossing edges are not the same as entanglement: the ring cut into alternating pairs has four crossing edges but one bit."
        ),
        p("A line never holds more than one ebit across any cut, however long it is. In the language of the Tensor Networks lesson, a one-dimensional cluster is a matrix product state of bond dimension 2, and any measurement sequence on it can be simulated efficiently on a classical computer. A square lattice is different: a cut across an L × L grid crosses L bonds and, as the 3 × 3 example shows, can carry L ebits. Raussendorf, Browne and Briegel proved that the two-dimensional cluster is a universal resource, so any circuit can be carved out of a large enough square lattice by Z measurements and then run by X, Y and equatorial measurements."),
        p("Noise can be handled within the same model. Raussendorf, Harrington and Goyal described a fault-tolerant one-way computer on a three-dimensional cluster whose lattice has body-centred cubic symmetry. Their abstract reports an error threshold of 1.4% for local depolarizing error, and 0.11% for each source in a model with separate preparation, gate, storage and measurement errors. These are threshold estimates for a model, not hardware results; the Surface Code lesson explains what a threshold means."),
        callout("Measurement-based does not mean free of gates", "Somebody still has to make the cluster, usually with CZ gates or an equivalent interaction, and its quality sets the quality of the computation. Raussendorf and Briegel’s 2000 abstract notes that clusters can be made efficiently in systems with Ising-type interactions on a lattice at low temperature. The model moves the entangling work to the start; it does not remove it."),
      ],
    },
    {
      id: "fusion",
      heading: "Fusion-based quantum computing and photonics",
      blocks: [
        p("Photons travel well and are easy to measure, but two photons cannot be made to interact deterministically with linear optics, so entangling gates succeed only with some probability. A measurement-based design is the natural fit: small entangled states are made in advance, and failures are handled by the classical control. Bartolucci and colleagues at PsiQuantum took this furthest with fusion-based quantum computing (FBQC). Their abstract describes a universal model built from entangling measurements, called fusions, on small entangled resource states of constant size, with a stabilizer formalism for analysing fault tolerance."),
        p("In the full text, a fusion is a two-qubit measurement of the Pauli products X₁X₂ and Z₁Z₂, joining two resource states. A basic linear-optics type-II fusion fails 50% of the time, and boosting it with an extra Bell pair lowers the failure rate to 25%. On failure, the device makes single-qubit measurements instead, from which Z₁Z₂ can still be recovered but X₁X₂ cannot; photon loss can erase both outcomes. The fault-tolerance analysis has to absorb these missing outcomes. The examples use four-qubit GHZ states (the 4-star network) and six-qubit rings."),
        table(
          ["Quantity reported by Bartolucci et al.", "4-star network", "6-ring network"],
          [
            ["Threshold, erasure of fusion outcomes", "about 6.90%", "about 11.98%"],
            ["Threshold, Pauli measurement error", "0.75%", "1.07%"],
          ],
          "Thresholds under the paper’s hardware-agnostic error model, as reported in the full text. The paper also reports a ballistic linear-optics scheme that tolerates a 10.4% chance of losing at least one photon per fusion, which it equates to 2.7% loss per photon."
        ),
        example(
          "Why fusion failures must be tolerated, not repeated",
          "Illustration: a step needs 20 fusions to all succeed. At success probability 1/2 that happens with probability 0.5²⁰ = 9.5 × 10⁻⁷.",
          "Boosted to 3/4, the chance is 0.75²⁰ = 0.0032. Even then, insisting on success would waste almost every attempt.",
          "This is why FBQC builds the error-correcting structure to cope with missing fusion outcomes, rather than retrying each fusion until it works. QuantumAtlas arithmetic.",
        ),
        p("The Photonic Qubits lesson covers the optics behind these numbers: dual-rail encoding, loss, sources and detectors, and the KLM scheme that preceded fusion-based designs."),
      ],
    },
    {
      id: "blind",
      heading: "Blind quantum computing",
      blocks: [
        p("Because the program in the one-way model is a list of angles, it can be hidden. Broadbent, Fitzsimons and Kashefi’s protocol lets a client who can only prepare single qubits run a computation on a quantum server while keeping the input, the output and the computation itself private. The client prepares each qubit as (|0⟩ + e^(−iθ)|1⟩)/√2 in this lesson’s convention, with θ chosen at random from the eight angles 0, π/4, …, 7π/4, and sends it. The server entangles the qubits into a brickwork graph state with CZ gates. For each measurement the client sends δ = φ′ + θ + rπ, where φ′ is the true angle after feed-forward and r is a random bit."),
        p("Two facts make this work, and both can be checked. Physically, measuring the rotated qubit at δ gives the same post-measurement state as measuring an ordinary |+⟩ at φ′, with the outcome flipped when r = 1, so the client just flips it back; NumPy confirms this with fidelity 1 on 200 random cases. Informationally, for each true angle φ′ in the eight-angle set, the 16 combinations of θ and r give each of the 8 possible values of δ exactly twice, so δ is uniformly random and says nothing about φ′. The paper states that the server learns only the dimensions of the brickwork state."),
        p("Barz and colleagues then demonstrated blind computation with four photons (arXiv 2011, published in Science). They report blind versions of one- and two-qubit gates and of Deutsch’s and Grover’s algorithms; for the two-qubit Grover search they report a success probability of up to 0.850 ± 0.039 and an average of 0.720 ± 0.015 over the blind states, and they note that a classical algorithm cannot exceed 0.5 in this setting."),
      ],
    },
    {
      id: "experiments",
      heading: "Experiments: what has been shown",
      blocks: [
        p("Walther and colleagues gave the first demonstration of one-way computing in 2005, with four-photon cluster states encoded in polarisation. In their paper they report a fidelity of 0.63 ± 0.02 for the four-qubit cluster state from full tomography of 256 settings, each run for 600 s, with at most 127 four-fold coincidences in a setting. Feed-forward was not done in real time: single- and two-qubit gates used post-selection on outcome 0, which they note halves the success rate for every measurement. For Grover’s search over four items they applied feed-forward to the readout afterwards and report finding the marked item about 90% of the time; keeping only the runs where both intermediate outcomes were 0 would have used just 1/4 of the runs."),
        table(
          ["Experiment (as reported by the authors)", "Platform and size", "Headline numbers"],
          [
            ["Walther et al., 2005", "4 photons, polarisation", "Cluster fidelity 0.63 ± 0.02; Grover about 90%"],
            ["Barz et al., arXiv 2011", "4 photons, blind protocol", "Blind Grover up to 0.850 ± 0.039, average 0.720 ± 0.015"],
            ["Larsen et al., 2019", "Continuous-variable light, time-multiplexed", "Over 30,000 modes: 24 around a cylinder, 1,250 deep"],
          ],
          "A snapshot of the experiments whose papers were opened for this lesson."
        ),
        p("Larsen and colleagues at the Technical University of Denmark made a different kind of cluster: a continuous-variable state of squeezed light, built in time with fibre delay loops at 1550 nm, with a two-dimensional cylindrical structure. They report average nullifier variances of −4.7 dB and −4.3 dB for one 1,500-mode data set, below the −3 dB bound they use to certify full inseparability. Such a state is a resource for measurement-based computing; the results reported in the paper concern making and certifying the state, not running a computation on it."),
        callout("What is not yet achieved", "No experiment in the sources opened here runs a large fault-tolerant one-way computation. The photonic demonstrations of Walther and of Barz used four photons and post-selection or after-the-fact feed-forward; the 2019 cluster is large but continuous-variable. Fusion-based thresholds are model calculations. The open problems are building clusters with low enough loss and error, and fast real-time feed-forward at scale."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["Write the stabilizer generators of the graph state on the path 1–2–3–4 and say which one is changed if an edge 1–4 is added.", "Path: X Z I I, Z X Z I, I Z X Z, I I Z X. Adding edge 1–4 makes the ring, so qubits 1 and 4 gain each other as neighbours: K₁ becomes X Z I Z and K₄ becomes Z I Z X. K₂ and K₃ do not change."],
          ["How many of the 8 amplitudes of the three-qubit line graph state are negative, and which?", "Two: 110 and 011, each with exactly one edge whose ends are both 1. The string 111 has two such edges, so its sign is +."],
          ["Starting from a|0⟩|+⟩ + b|1⟩|−⟩, show that projecting qubit 1 onto ⟨−_φ| leaves X·H·RZ(φ)|ψ⟩ up to phase.", "⟨−_φ| = (⟨0| − e^(iφ)⟨1|)/√2 gives (a|+⟩ − e^(iφ)b|−⟩)/√2 = H(a|0⟩ − e^(iφ)b|1⟩)/√2 = H·Z·P(φ)|ψ⟩/√2. Since H·Z = X·H and P(φ) equals RZ(φ) up to phase, this is X·H·RZ(φ)|ψ⟩ with norm² 1/2."],
          ["Input |+⟩, angle φ = π/2. What state does qubit 2 hold for each outcome?", "RZ(π/2)|+⟩ is |+i⟩ up to phase, and H|+i⟩ is |−i⟩ up to phase. So m = 0 gives |−i⟩ and m = 1 gives X|−i⟩, which is |+i⟩ up to phase. NumPy gives overlap 1.0000 in both cases."],
          ["In a two-step chain the first outcome is s₁ = 1. You want RX(0.7)·RZ(φ₁) overall. At what angle do you measure qubit 2, and what Pauli remains?", "Measure at (−1)¹ × 0.7 = −0.7. The remaining byproduct is X^(s₂)·Z^(s₁) = X^(s₂)·Z."],
          ["On the five-qubit chain with outcomes s = (0, 1, 1, 0), give the measurement angles and the byproduct for ξ, η, ζ.", "Qubit 1 at 0; qubit 2 at (−1)⁰ξ = ξ; qubit 3 at (−1)¹η = −η; qubit 4 at (−1)^(0+1)ζ = −ζ. Byproduct X^(1+0)·Z^(0+1) = X·Z."],
          ["Why can a Y measurement (angle ±π/2) be made before the outcomes that would set its sign are known?", "Flipping the sign of ±π/2 gives the same Y basis with the two labels swapped: |+_(π/2)⟩ = |−_(−π/2)⟩. Measuring at the wrong sign therefore only flips the recorded outcome, which adds a Pauli to the byproduct record and can be fixed in classical processing afterwards."],
          ["Which qubits of the five-qubit chain must wait for earlier outcomes when the gate is T, and when it is H?", "For T the angles are 0, 0, ±π/4, 0: only qubit 3 is non-Pauli, and it waits for s₂. For H all angles are 0 or ±π/2, so nothing waits and all four measurements can be made in one round."],
          ["The two-wire bridge gives outcomes s₁ = 1 and s₃ = 0. What byproduct is on each wire?", "From (X^(s₁)Z^(s₃) ⊗ Z^(s₁)X^(s₃)): wire A gets X, wire B gets Z. One outcome produced byproducts on both wires because the CZ bridge spreads them."],
          ["Why is a one-dimensional cluster not a universal resource for many-qubit computing?", "Any cut of a line crosses one bond and carries at most one ebit. That makes it a matrix product state of bond dimension 2, whose measurement statistics can be simulated efficiently on a classical computer. A square lattice can carry L ebits across a cut of length L."],
          ["In blind computing, the true angle is φ′ = 3π/4, θ = 5π/4 and r = 1. What δ does the server see, and why does it reveal nothing?", "δ = 3π/4 + 5π/4 + π = 3π, which is π modulo 2π. For any fixed φ′ in the eight-angle set, the 16 choices of θ and r give each of the 8 values of δ exactly twice, so δ is uniformly random whatever φ′ is."],
          ["A fusion succeeds with probability 3/4. How many attempts are expected per success, and what is the chance that 10 in a row all succeed?", "Expected attempts 1/(3/4) = 1.33. All 10 succeed with probability 0.75¹⁰ = 0.056. QuantumAtlas arithmetic."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum computing via measurements only", url: "https://arxiv.org/abs/quant-ph/0010033", publisher: "R. Raussendorf, H. J. Briegel, arXiv:quant-ph/0010033 (2000)", note: "Opened 22 December 2026 (abstract). Checked: the whole resource is provided at the start as an entangled cluster state; information is written, processed and read out by single-particle measurements only; the cluster is a universal substrate; clusters can be made efficiently with Ising-type interactions on a lattice at low temperature." },
    { title: "Measurement-based quantum computation with cluster states", url: "https://arxiv.org/pdf/quant-ph/0301052", publisher: "R. Raussendorf, D. E. Browne, H. J. Briegel, Phys. Rev. A 68, 022312 (2003), arXiv:quant-ph/0301052", note: "Opened 22 December 2026 (full text and abstract). Checked: proof of universality; the equatorial measurement basis (|0⟩ ± e^(iφ)|1⟩)/√2; the 5-qubit rotation U_x(ζ)U_z(η)U_x(ξ) with adaptive angles depending on s₁, s₂ and s₁+s₃ and byproduct σ_x^(s₂+s₄)σ_z^(s₁+s₃); the Hadamard pattern (X on qubit 1, Y on qubits 2–4); the 15-qubit CNOT of Fig. 2 with outputs 7 and 15, X on qubits 1, 9, 10, 11, 13, 14 and Y on 2–6, 8, 12; X and Y measurements in the first round; Clifford gates not adding temporal complexity and Clifford circuits having unit logical depth." },
    { title: "Entanglement in graph states and its applications", url: "https://arxiv.org/pdf/quant-ph/0602096", publisher: "M. Hein, W. Dür, J. Eisert, R. Raussendorf, M. Van den Nest, H.-J. Briegel, arXiv:quant-ph/0602096 (2006)", note: "Opened 22 December 2026 (full text, first part, and abstract). Checked: graph states as a rich class needing few parameters, with the one-way computer as the main application; the definition by |+⟩ on every vertex and controlled-Z on every edge; stabilizer generators K_a = σ_x^a σ_z^(N_a); local complementation and its local Clifford equivalence (Prop. 5)." },
    { title: "Measurement-based quantum computation", url: "https://arxiv.org/abs/0910.1116", publisher: "H. J. Briegel, D. E. Browne, W. Dür, R. Raussendorf, M. Van den Nest, Nature Physics, DOI 10.1038/nphys1157, arXiv:0910.1116", note: "Opened 22 December 2026 (abstract). Checked: description of measurement-based computation as rounds of simple measurements on qubits prepared in a highly entangled state, and the review’s coverage of computational power, fault tolerance and experimental realization." },
    { title: "A fault-tolerant one-way quantum computer", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0510135", publisher: "R. Raussendorf, J. Harrington, K. Goyal, arXiv:quant-ph/0510135", note: "Opened 22 December 2026 (HTML full text). Checked: cluster states in three dimensions on a lattice with body-centred cubic symmetry; error threshold 1.4% for local depolarizing error and 0.11% per source with preparation, gate, storage and measurement errors." },
    { title: "Fusion-based quantum computation", url: "https://arxiv.org/pdf/2101.09310", publisher: "S. Bartolucci et al. (PsiQuantum), arXiv:2101.09310 (2021)", note: "Opened 22 December 2026 (full text and abstract page). Checked: fusions as entangling measurements on constant-size resource states; fusion measuring X₁X₂ and Z₁Z₂; type-II fusion failure 50%, boosted 25%; 4-qubit GHZ (4-star) and 6-qubit ring resource states; erasure thresholds about 6.90% and 11.98% and Pauli error thresholds 0.75% and 1.07%; ballistic scheme tolerating 10.4% chance of photon loss per fusion, equivalent to 2.7% per photon." },
    { title: "Universal blind quantum computation", url: "https://arxiv.org/pdf/0807.4154", publisher: "A. Broadbent, J. Fitzsimons, E. Kashefi, FOCS 2009, arXiv:0807.4154", note: "Opened 22 December 2026 (full text and abstract). Checked: client prepares single qubits with θ from {0, π/4, …, 7π/4}; server builds a brickwork state with controlled-Z; measurement angle δ = φ′ + θ + πr; the server learns only the dimensions of the brickwork state; no quantum computation needed on the client side." },
    { title: "Experimental demonstration of blind quantum computing", url: "https://ar5iv.labs.arxiv.org/html/1110.1381", publisher: "S. Barz, E. Kashefi, A. Broadbent, J. F. Fitzsimons, A. Zeilinger, P. Walther, Science, DOI 10.1126/science.1214707, arXiv:1110.1381", note: "Opened 22 December 2026 (HTML full text, with the arXiv abstract page). Checked: four-photon blind cluster states; blind one- and two-qubit gates and Deutsch and Grover algorithms; blind Grover success up to 0.850 ± 0.039 and average 0.720 ± 0.015, against a classical limit of 0.5; client angles nπ/4." },
    { title: "Experimental one-way quantum computing", url: "https://arxiv.org/pdf/quant-ph/0503126", publisher: "P. Walther et al., Nature, DOI 10.1038/nature03347, arXiv:quant-ph/0503126 (2005)", note: "Opened 22 December 2026 (full text and abstract). Checked: four-photon polarisation cluster states; cluster fidelity 0.63 ± 0.02 from tomography with 256 settings of 600 s and at most 127 four-fold counts; post-selection on outcome 0 halving the success rate per measurement; feed-forward applied to the readout for Grover’s search, success about 90%, and 1/4 of runs usable without it." },
    { title: "Deterministic generation of a two-dimensional cluster state", url: "https://arxiv.org/pdf/1906.08709", publisher: "M. V. Larsen, X. Guo, C. R. Breum, J. S. Neergaard-Nielsen, U. L. Andersen, arXiv:1906.08709 (2019)", note: "Opened 22 December 2026 (full text). Checked: continuous-variable cluster with cylindrical 2D structure from temporally multiplexed squeezed light in fibre at 1550 nm; more than 30,000 modes, 24 around and 1,250 deep; average nullifier variances −4.7 dB and −4.3 dB for the 1,500-mode set against a −3 dB bound." },
  ],
};
