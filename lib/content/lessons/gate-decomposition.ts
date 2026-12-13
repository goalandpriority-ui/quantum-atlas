import type { Lesson } from "../lessonTypes";
import { p, h3, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const gateDecompositionLesson: Lesson = {
  slug: "gate-decomposition",
  level: 2,
  levelTitle: "Core Principles",
  title: "Gate Decomposition",
  seoTitle: "Gate Decomposition: ZYZ Euler Angles, the RZ·SX·RZ·SX·RZ Form, Controlled-U by ABC, Three CNOTs for Any Two-Qubit Gate, and Multi-Controlled Costs",
  description:
    "How a compiler rewrites any gate into the few operations a quantum chip can run: the transpiler's translation stage, single-qubit ZYZ and ZXZ Euler angles with a worked extraction, the RZ·SX·RZ·SX·RZ form from Qiskit's OneQubitEulerDecomposer, Barenco's ABC recipe for controlled-U, why 15 parameters and 3 CNOTs cover every two-qubit gate (Vatan–Williams, Shende–Markov–Bullock), worked decompositions of SWAP, CZ, controlled-phase and controlled-H, and a table of CNOT counts for multi-controlled X gates. Every matrix checked in NumPy.",
  intro: [
    "A circuit diagram can use any gate its author likes: a controlled-Hadamard, a three-controlled NOT, a rotation by 0.37 radians about some tilted axis. A superconducting chip cannot. It has a short menu of calibrated operations, typically a z-rotation that costs nothing, one or two fixed single-qubit pulses, and one kind of two-qubit entangling gate. Before a circuit runs, every gate in it must be rewritten exactly in terms of that menu. This rewriting is gate decomposition, and it decides how many noisy two-qubit gates your program really contains.",
    "The good news is that the rewriting rules are short and fully mechanical. Any single-qubit gate is three rotations, and on IBM hardware it becomes at most two physical pulses with three free z-rotations around them. Any controlled single-qubit gate needs at most two CNOTs. Any two-qubit gate whatsoever needs at most three CNOTs, and a parameter count explains why three is the right number. Gates with many controls are where the cost starts to climb, and how fast it climbs depends on whether spare qubits are available.",
    "This lesson works through each rule with explicit numbers: angles extracted from a real matrix and multiplied back, CNOT counts compared across methods, and three circuits you can run. The Quantum Gates lesson already showed CZ from a CNOT, SWAP from three CNOTs and the 15-gate Toffoli, so those are used here only as building blocks. Every matrix identity on this page was checked in NumPy, and the statements about compilers and optimal circuits come from the Qiskit documentation and the arXiv abstracts listed at the end.",
  ],
  youWillLearn: [
    "What the translation stage of a compiler does and why native gate sets force decomposition.",
    "How to extract ZYZ and ZXZ Euler angles from any 2 × 2 unitary, step by step.",
    "The RZ·SX·RZ·SX·RZ form used on IBM hardware and why z-rotations are treated as free.",
    "Barenco's ABC construction for a controlled-U, and when one CNOT is enough instead of two.",
    "Why any two-qubit gate needs at most 3 CNOTs and 15 single-qubit parameters, shown by counting dimensions.",
    "Worked decompositions of SWAP, CZ, controlled-phase, controlled-H and controlled-Ry into {rz, sx, cx}.",
    "How the CNOT count of a multi-controlled X gate grows with the number of controls and with spare qubits.",
  ],
  prerequisites: [
    { slug: "rotation-gates", title: "Rotation Gates" },
    { slug: "cnot-and-controlled-gates", title: "CNOT and Controlled Gates" },
    { slug: "quantum-gates", title: "Quantum Gates" },
  ],
  next: [
    { slug: "the-solovay-kitaev-idea", title: "The Solovay-Kitaev Idea" },
    { slug: "circuit-identities-and-simplification", title: "Circuit Identities and Simplification" },
    { slug: "universal-gate-sets", title: "Universal Gate Sets" },
    { slug: "toffoli-and-fredkin-gates", title: "Toffoli and Fredkin Gates" },
  ],
  checkedOn: "December 12, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every matrix identity, Euler angle, decomposition and parameter count was checked in NumPy 2.5.3 (QuantumAtlas calculation); the best two-CNOT overlap with SWAP and the Jacobian ranks are results of our own numerical search, not quoted from a paper. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 12 December 2026, and its note says what was checked there. For the arXiv papers only the abstract page was opened, except Barenco et al., whose full text was opened for Lemma 5.1 and the counts in Sections 5 to 7.",
  sections: [
    {
      id: "why",
      heading: "Why circuits must be rewritten",
      blocks: [
        p("A quantum processor exposes an instruction set architecture, a fixed list of operations it can perform on given qubits with calibrated pulses. Qiskit's transpiler documentation describes its compilation pipeline as six named stages run in order: init, layout, routing, translation, optimization and scheduling. Decomposition happens in three of them. The init stage reduces gates on three or more qubits to one- and two-qubit operations. The translation stage, in the documentation's words, is responsible for rewriting all gates in the circuit into ones that are supported by the target. The optimization stage then merges and resynthesises what translation produced."),
        diagram("transpile-flow", "The path from an abstract circuit to hardware instructions. Decomposition lives mainly in the translation step, with resynthesis during optimisation."),
        p("The documentation gives a concrete case: if a circuit asks for a CX but the hardware offers only CZ on that pair of qubits, translation must express the CX using CZ and single-qubit gates. The default way it does this is the BasisTranslator, which applies symbolic rewrite rules from an equivalence library until only target gates remain. An alternative plugin collects each run of one- and two-qubit gates into a matrix and resynthesises it from scratch."),
        table(
          ["Transpiler stage", "What it does to gates", "Decomposition used"],
          [
            ["init", "Splits gates on 3+ qubits into 1- and 2-qubit gates", "Multi-controlled constructions (later section)"],
            ["translation", "Rewrites every gate into the target's native set", "Equivalence rules; Euler angles; two-qubit synthesis"],
            ["optimization, level 1", "Resynthesises runs of single-qubit gates", "Euler decomposition of the merged 2 × 2 matrix"],
            ["optimization, levels 2–3", "Also resynthesises two-qubit blocks", "Two-qubit synthesis with at most 3 entangling gates"],
          ],
          "From Qiskit's transpiler documentation; the right column is our mapping to this lesson."
        ),
        p("Decomposition can be exact or approximate. Everything on this page is exact: the rewritten circuit equals the original up to a global phase, which no measurement can detect. Exact decomposition is possible because the target sets used here include continuous z-rotations with any angle. When the target set is finite, such as {H, T, CNOT} on an error-corrected machine, exact rewriting of an arbitrary rotation is impossible and approximation takes over. That is the subject of the next lesson, The Solovay-Kitaev Idea."),
        callout("Global phase", "Two matrices that differ only by an overall factor e^(iγ) describe the same physical operation, because every measured probability is unchanged. All decompositions here hold up to such a factor, and we track it only when the gate will later be controlled, where a global phase becomes a relative one."),
      ],
    },
    {
      id: "zyz",
      heading: "Single-qubit gates: the ZYZ Euler decomposition",
      blocks: [
        p("Every 2 × 2 unitary U can be written as a global phase times three rotations, about z, then y, then z. Qiskit's OneQubitEulerDecomposer documentation writes this ZYZ form as e^(iγ) Rz(φ)·Ry(θ)·Rz(λ). In time order the circuit applies Rz(λ) first and Rz(φ) last. Multiplying the three rotation matrices gives a closed form that tells us how to read the angles back from any matrix."),
        math([
          "Rz(φ)·Ry(θ)·Rz(λ) = [[e^(−i(φ+λ)/2)·cos(θ/2),  −e^(−i(φ−λ)/2)·sin(θ/2)],",
          "                      [e^(i(φ−λ)/2)·sin(θ/2),    e^(i(φ+λ)/2)·cos(θ/2)]]",
          "U = e^(iγ)·Rz(φ)·Ry(θ)·Rz(λ),   with det U = e^(2iγ)",
        ], "The product has determinant 1, so the determinant of U fixes the global phase."),
        p("From this form the extraction algorithm follows directly. Strip the phase so that the matrix has determinant 1, read θ from the sizes of the entries, then read the sum and difference of φ and λ from the phases of the bottom row."),
        ol(
          "Compute det U and set γ = arg(det U)/2. Divide: V = e^(−iγ)·U now has determinant 1.",
          "Set θ = 2·atan2(|V₁₀|, |V₀₀|). Using atan2 of both moduli avoids losing accuracy when θ is near 0 or π.",
          "Set s = arg(V₁₁), which equals (φ + λ)/2, and d = arg(V₁₀), which equals (φ − λ)/2.",
          "Then φ = s + d and λ = s − d. Rebuild e^(iγ) Rz(φ) Ry(θ) Rz(λ) and compare with U entry by entry.",
        ),
        example(
          "Euler angles of H·T by hand",
          "Take the gate that applies T first and then H. Its matrix is U = H·T = (1/√2)[[1, e^(iπ/4)], [1, −e^(iπ/4)]]. Numerically U = [[0.7071, 0.5 + 0.5i], [0.7071, −0.5 − 0.5i]].",
          "Determinant: (1/2)(−e^(iπ/4) − e^(iπ/4)) = −e^(iπ/4) = e^(−3iπ/4). So γ = −3π/8 and V = e^(3iπ/8)·U.",
          "Moduli: |V₀₀| = |V₁₀| = 1/√2 = 0.7071, so θ = 2·atan2(0.7071, 0.7071) = π/2.",
          "Phases: V₁₁ = e^(3iπ/8)·(−e^(iπ/4))/√2 has argument 3π/8 + π/4 + π = 13π/8, which is −3π/8 after wrapping, so s = −3π/8. V₁₀ = e^(3iπ/8)/√2 has argument d = 3π/8.",
          "So φ = s + d = 0 and λ = s − d = −3π/4. The decomposition is H·T = e^(−3iπ/8)·Rz(0)·Ry(π/2)·Rz(−3π/4): a z-rotation by −3π/4, then a quarter turn about y.",
          "Check: rebuilding the product in NumPy reproduces U with a largest entry error of 3 × 10⁻¹⁶, which is rounding. QuantumAtlas calculation.",
        ),
        example(
          "A gate with no special angles",
          "Suppose a compiler has merged a run of gates into U = [[0.8116 + 0.1201i, −0.0186 − 0.5715i], [0.5715 + 0.0186i, 0.1201 + 0.8116i]] (rounded to 4 decimals). This is the product Rx(0.3)·Ry(1.2)·Rz(−0.5)·S, but the algorithm does not need to know that.",
          "Step 1: det U = e^(iπ/2), so γ = π/4 = 0.7854.",
          "Step 2: |U₀₀| = 0.8204, so θ = 2·arccos(0.8204) = 1.2173 rad.",
          "Steps 3 and 4 give φ = −0.1144 rad and λ = 1.3912 rad.",
          "Result: U = e^(0.7854i)·Rz(−0.1144)·Ry(1.2173)·Rz(1.3912). The rebuild matches U to 2.5 × 10⁻¹⁶. QuantumAtlas calculation.",
        ),
        callout("When the angles are not unique", "If θ = 0 the matrix is diagonal and only φ + λ is defined: the gate is a single z-rotation. If θ = π the diagonal is zero and only φ − λ is defined. A decomposer picks one value, for example λ = 0, and an optimiser can then drop the rotations that vanish. This is why a run of z-type gates such as S, T and Rz always collapses to one Rz."),
      ],
    },
    {
      id: "zxz",
      heading: "Other axis choices: ZXZ, XYX and the Qiskit bases",
      blocks: [
        p("Nothing forces the middle rotation to be about y. A quarter turn about z carries the x axis onto the y axis, which gives the identity Ry(θ) = Rz(π/2)·Rx(θ)·Rz(−π/2). Substituting it into the ZYZ form and merging the neighbouring z-rotations turns every ZYZ triple into a ZXZ triple with the outer angles shifted by ±π/2."),
        math([
          "Ry(θ) = Rz(π/2)·Rx(θ)·Rz(−π/2)",
          "e^(iγ) Rz(φ) Ry(θ) Rz(λ) = e^(iγ) Rz(φ + π/2)·Rx(θ)·Rz(λ − π/2)",
        ], "Checked in NumPy for several angles."),
        example(
          "H·T in ZXZ form",
          "From the previous section, φ = 0, θ = π/2, λ = −3π/4.",
          "ZXZ angles: φ′ = 0 + π/2 = π/2, θ′ = π/2, λ′ = −3π/4 − π/2 = −5π/4.",
          "So H·T = e^(−3iπ/8)·Rz(π/2)·Rx(π/2)·Rz(−5π/4). The rebuild matches to 3 × 10⁻¹⁶. QuantumAtlas calculation.",
        ),
        p("Qiskit's OneQubitEulerDecomposer takes a basis name and returns the circuit in that form. For bases that are not three plain rotations, its documentation says the ZYZ angles are used and mapped into the target gates."),
        table(
          ["Basis name", "Circuit produced (global phase e^(iγ) omitted)", "Typical use"],
          [
            ["ZYZ", "Rz(φ)·Ry(θ)·Rz(λ)", "Textbook form"],
            ["ZXZ", "Rz(φ)·Rx(θ)·Rz(λ)", "Hardware with native x-rotations"],
            ["XYX, XZX", "Rx·Ry·Rx, Rx·Rz·Rx", "When x-rotations are the convenient outer gates"],
            ["U3, U", "U3(θ, φ, λ)", "A single generic gate"],
            ["ZSX", "Rz(φ+π)·√X·Rz(θ+π)·√X·Rz(λ)", "IBM-style {rz, sx} hardware"],
            ["ZSXX", "As ZSX, or Rz(φ+π)·X·Rz(λ) when θ = π", "Adds a native X pulse"],
            ["PSX, U1X", "Same shape using phase gates U1 and Rx(π/2)", "Phase-gate variants of ZSX"],
            ["RR", "Two R(θ, φ) gates", "Rotations about axes in the x–y plane"],
          ],
          "Bases listed on the Qiskit OneQubitEulerDecomposer page, with our note on where each fits."
        ),
      ],
    },
    {
      id: "zsx",
      heading: "The RZ·SX·RZ·SX·RZ form used on IBM hardware",
      blocks: [
        p("On many superconducting processors the native single-qubit operations are rz(θ) with any angle and sx, the square root of X. Qiskit's SXGate page gives √X = ½[[1 + i, 1 − i], [1 − i, 1 + i]] and notes that it differs from Rx(π/2) only by a global phase: Rx(π/2) = e^(−iπ/4)·√X. So sx is a fixed quarter turn about x."),
        p("The reason this pair suffices is the identity Ry(θ) = Rz(π)·√X·Rz(θ + π)·√X up to phase, which builds any y-rotation from two fixed x quarter-turns and z-rotations. Inserting that into ZYZ and merging the z-rotations gives the form on the OneQubitEulerDecomposer page:"),
        math([
          "U = e^(iγ)·Rz(φ + π)·√X·Rz(θ + π)·√X·Rz(λ)",
          "time order:  rz(λ) → sx → rz(θ + π) → sx → rz(φ + π)",
        ], "The ZSX basis. The same (γ, φ, θ, λ) as the ZYZ form; checked in NumPy on H·T, on H and on the generic gate above."),
        p("Why build everything around z? McKay and co-authors described ‘virtual’ Z gates: instead of sending a pulse, the control electronics shift the phase of all later drive pulses on that qubit. Their abstract reports that these Z gates have zero duration and that, combined with two X(π/2) pulses, they produce any SU(2) gate. So in the ZSX form, the three rz gates cost no time, and the hardware cost of an arbitrary single-qubit gate is two sx pulses."),
        example(
          "Compiling H·T for {rz, sx}",
          "Generic ZSX form with φ = 0, θ = π/2, λ = −3π/4: rz(−3π/4), sx, rz(3π/2), sx, rz(π). Two pulses.",
          "Because θ = π/2 exactly, there is a shorter form. Using Rz(φ)·Ry(π/2)·Rz(λ) = Rz(φ + π/2)·√X·Rz(λ − π/2) up to phase, H·T = Rz(π/2)·√X·Rz(−5π/4): rz(−5π/4), sx, rz(π/2). One pulse.",
          "The Hadamard alone is the case φ = 0, λ = π of the same shortcut: H = Rz(π/2)·√X·Rz(π/2) up to phase, one pulse.",
          "A generic gate such as the one in the previous section, with θ = 1.2173, needs both pulses: rz(1.3912), sx, rz(4.3589), sx, rz(3.0272). All three forms were checked against the original matrices. QuantumAtlas calculation.",
        ),
        table(
          ["Gate", "sx pulses in its ZSX form", "Reason"],
          [
            ["Rz(θ), Z, S, T and their inverses", "0", "θ = 0 in ZYZ: a single virtual rz"],
            ["√X, H, and any gate with θ = π/2", "1", "Quarter-turn shortcut"],
            ["X, Y", "2, or 1 native x pulse", "θ = π; X = √X·√X"],
            ["Rx(θ), Ry(θ) for general θ", "2", "Generic ZSX form"],
            ["Any product of single-qubit gates", "At most 2", "Merge into one 2 × 2 matrix first"],
          ],
          "Pulse counts that follow from the ZSX form (QuantumAtlas analysis). The last row is why optimisers merge runs of single-qubit gates."
        ),
        circuit({
          title: "H rebuilt as rz · sx · rz, then undone",
          n: 1,
          cols: [[g.RZ(0, Math.PI / 2)], [g.RX(0, Math.PI / 2)], [g.RZ(0, Math.PI / 2)], [g.H(0)]],
          shots: 1024,
          predict: "The first three gates are Rz(π/2)·Rx(π/2)·Rz(π/2), which should equal H up to a global phase (Rx(π/2) stands in for sx, which differs only by phase). If so, the final H undoes them. What do the shots show?",
          explain: "Every shot reads 0. The three-gate block acts exactly as H, so H·H = I returns the qubit to |0⟩. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "abc",
      heading: "Controlled-U from single-qubit gates: the ABC construction",
      blocks: [
        p("Barenco and eight co-authors, in their 1995 paper ‘Elementary gates for quantum computation’, showed how to build a controlled version of any single-qubit gate from CNOTs and single-qubit gates. Their Lemma 5.1 rests on a small fact about X: conjugating a y- or z-rotation by X reverses its angle. Both identities below were checked numerically."),
        math([
          "X·Ry(θ)·X = Ry(−θ),     X·Rz(θ)·X = Rz(−θ)",
          "Want A, B, C with  A·B·C = I  and  A·X·B·X·C = W",
        ], "If the control is 0 the target receives A·B·C; if it is 1, the two CNOTs insert X twice."),
        p("Write the target gate, after removing its phase, as W = Rz(α)·Ry(θ)·Rz(β). The paper's choice is A = Rz(α)·Ry(θ/2), B = Ry(−θ/2)·Rz(−(α+β)/2), C = Rz((β−α)/2). Multiplying A·B·C, the two Ry factors cancel and the z-angles add to α − (α+β)/2 + (β−α)/2 = 0, so the product is I. In A·X·B·X·C, the X sandwich flips both signs inside B, so it becomes Ry(θ/2)·Rz((α+β)/2); then the y-angles add to θ and the z-angles to (α+β)/2 + (β−α)/2 = β, giving exactly W."),
        p("The remaining issue is the phase. A general U equals e^(iδ)·W with W of determinant 1. Uncontrolled, the factor e^(iδ) is invisible, but controlled it becomes the relative phase diag(1, e^(iδ)) on the control qubit. Barenco's Lemma 5.2 handles it with a phase gate on the control. The full recipe in time order is: C on the target, CNOT, B on the target, CNOT, A on the target, and P(δ) on the control. The paper's Corollary 5.3 counts it as at most six basic gates: two CNOTs and four single-qubit gates."),
        example(
          "Controlled-T from the recipe",
          "T has determinant e^(iπ/4), so δ = π/8 and W = e^(−iπ/8)·T = Rz(π/4). Its ZYZ angles are α = π/8, θ = 0, β = π/8 (only α + β is defined, and the decomposer split it evenly).",
          "A = Rz(π/8), B = Rz(−π/8), C = Rz(0) = I, and the control gets P(π/8).",
          "That is: CNOT, Rz(−π/8) on the target, CNOT, Rz(π/8) on the target, P(π/8) on the control. Two CNOTs, no y-rotations.",
          "The NumPy check confirms the 4 × 4 product equals diag(1, 1, 1, e^(iπ/4)), which is also the controlled-phase gate CP(π/4). The same pattern with π/4 replaced by any angle gives the controlled-phase decomposition used later in this lesson.",
        ),
        example(
          "Controlled-H from the recipe",
          "H has determinant −1 = e^(iπ), so δ = π/2 and W = −i·H. Its ZYZ angles are α = 0, θ = π/2, β = π.",
          "A = Ry(π/4), B = Ry(−π/4)·Rz(−π/2), C = Rz(π/2), and the control gets P(π/2) = S.",
          "Checks: A·B·C = I and A·X·B·X·C = −i·H, both verified. The assembled circuit equals the controlled-H matrix [[1,0,0,0],[0,1,0,0],[0,0,0.7071,0.7071],[0,0,0.7071,−0.7071]] exactly, with no leftover phase. QuantumAtlas calculation.",
          "Cost: 2 CNOTs, three target rotations and one S. A later section shows that controlled-H needs only one CNOT if we are smarter.",
        ),
        callout("Why two CNOTs at most", "The ABC recipe works for every U, so no controlled single-qubit gate ever needs more than two CNOTs."),
      ],
    },
    {
      id: "two-qubit",
      heading: "Any two-qubit gate: at most three CNOTs",
      blocks: [
        p("A controlled-U is a special two-qubit gate. The general question is what an arbitrary 4 × 4 unitary costs. Two papers from 2003–2004 settled it. Vatan and Williams, in ‘Optimal quantum circuits for general two-qubit gates’, give a construction that uses at most 3 CNOT gates and 15 elementary one-qubit gates, and for purely real two-qubit unitaries at most 2 CNOTs and 12 one-qubit gates. Their abstract states that the constructions are optimal for circuits built from CNOT, y-rotations, z-rotations and phase gates."),
        p("Shende, Markov and Bullock, in ‘Minimal universal two-qubit quantum circuits’, give circuits that simulate an arbitrary two-qubit unitary up to global phase, prove their gate counts optimal for several gate libraries in both the worst and the average case, and compute the gate parameters from closed-form algebraic expressions rather than matrix exponentials. Their abstract also notes that the circuits use no temporary storage, which they describe as expensive in physical implementations."),
        p("Qiskit implements this as TwoQubitBasisDecomposer, which its documentation describes as decomposing a two-qubit unitary into the minimal number of uses of a chosen two-qubit basis gate. It tries 0, 1, 2 and 3 uses; the three-use version is exact for any target when the basis gate is ‘supercontrolled’, a class that includes CNOT. For more qubits, Qiskit's synthesis page gives the CNOT count of its quantum Shannon decomposition, qs_decomposition, as (9/16)·4ⁿ − (3/2)·2ⁿ without optimisations, attributed to Shende and co-authors, and (22/48)·4ⁿ − (3/2)·2ⁿ + 5/3 with its two optimisations applied."),
        table(
          ["Qubits n", "Real parameters of SU(2ⁿ)", "CNOTs, basic QSD", "CNOTs, QSD with both optimisations"],
          [
            ["2", "15", "3", "3"],
            ["3", "63", "24", "19"],
            ["4", "255", "120", "95"],
            ["5", "1,023", "528", "423"],
          ],
          "CNOT counts evaluated from the formulas on Qiskit's synthesis page (QuantumAtlas arithmetic). The parameter column is 4ⁿ − 1. For n = 2 both formulas give 3, matching the Vatan–Williams bound."
        ),
      ],
    },
    {
      id: "counting",
      heading: "Counting parameters: why 15, and why three CNOTs",
      blocks: [
        p("A 4 × 4 complex matrix has 32 real numbers. Unitarity, U†U = I, imposes 16 real conditions, leaving 16 free parameters for U(4). Removing the unobservable global phase leaves 15 for SU(4). A single-qubit gate in SU(2) has 3 parameters, so a layer of single-qubit gates on two qubits, written SU(2) ⊗ SU(2), has 6. These are local operations; they cannot create entanglement."),
        math([
          "dim U(4) = 16,   dim SU(4) = 4² − 1 = 15",
          "dim [SU(2) ⊗ SU(2)] = 3 + 3 = 6",
          "15 = 6 (before) + 6 (after) + 3 (entangling core)",
        ], "Any two-qubit gate is a local layer, a three-parameter entangling core, and another local layer."),
        p("The last line is a dimension count, but it matches a structural fact: every two-qubit gate can be written as (local) × exp(i(a·XX + b·YY + c·ZZ)) × (local), with three numbers a, b, c describing all of its entangling content. A CNOT circuit must therefore be able to reach a 3-parameter family of cores. One way to test how much a circuit template can reach is to compute the rank of its Jacobian, the matrix of derivatives of the circuit's 16 complex entries with respect to its angles, at a random point. The rank is the dimension of the set of unitaries the template can produce nearby."),
        table(
          ["CNOTs k", "Template", "Angles in template", "Jacobian rank (dimension reached)"],
          [
            ["0", "one local layer", "6", "6"],
            ["1", "local, CNOT, local", "12", "10"],
            ["2", "local, CNOT, local, CNOT, local", "18", "14"],
            ["3", "four local layers, three CNOTs", "24", "15"],
            ["4", "five local layers, four CNOTs", "30", "15"],
          ],
          "Each local layer is Rz·Ry·Rz on both qubits. Rank computed at a random parameter point by finite differences; QuantumAtlas calculation in NumPy."
        ),
        p("Two conclusions fall out. With two CNOTs the reachable set is 14-dimensional, one short of the 15 needed, so two CNOTs cannot cover all of SU(4); a typical gate is out of reach. With three CNOTs the rank hits 15 and stops growing, consistent with the three-CNOT results above. Second, the three-CNOT template has 24 angles but only 15 matter. The other 9 are redundant because some rotations slide through a CNOT: an Rz on the control commutes with CNOT, and so does an Rx on the target. Absorbing angles in this way at each CNOT brings the useful count down to 15, the same number as the 15 one-qubit gates in the Vatan–Williams construction."),
        example(
          "Redundancy you can check by hand",
          "On the control qubit, CNOT acts as |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ X. Rz(θ) is diagonal, so it commutes with both projectors, and therefore (Rz(θ) ⊗ I)·CNOT = CNOT·(Rz(θ) ⊗ I).",
          "On the target, Rx(θ) = cos(θ/2)·I − i·sin(θ/2)·X commutes with X and with I, so (I ⊗ Rx(θ))·CNOT = CNOT·(I ⊗ Rx(θ)).",
          "So in a template, an Rz just before a CNOT's control can be pushed through and merged with the next layer, and the same for an Rx on its target. Both identities were checked numerically with θ = 0.7.",
        ),
      ],
    },
    {
      id: "worked",
      heading: "Worked decompositions: SWAP, CZ, controlled-phase and controlled-H",
      blocks: [
        h3("SWAP needs all three"),
        p("SWAP = CNOT₁₂·CNOT₂₁·CNOT₁₂ is the standard three-CNOT circuit, and it also works with the roles swapped, CNOT₂₁·CNOT₁₂·CNOT₂₁. Is there a cheaper version if we allow arbitrary single-qubit gates between the CNOTs? The Jacobian count already says a two-CNOT template cannot reach every gate, but it does not say SWAP in particular is out of reach. A direct numerical search answers that. We maximised the normalised overlap |Tr(SWAP†·C)|/4 over all angles of the k-CNOT template, from many random starting points. An overlap of 1 means C equals SWAP up to phase."),
        table(
          ["CNOTs in template", "Best overlap with SWAP found", "Exact SWAP possible?"],
          [
            ["0", "0.5", "No"],
            ["1", "0.5", "No"],
            ["2", "0.7071", "No"],
            ["3", "1.0000", "Yes"],
          ],
          "Best value of |Tr(SWAP†·C)|/4 from 12 random restarts of gradient ascent per row; QuantumAtlas calculation. A numerical search finds a best value; it is strong evidence, not a proof."
        ),
        p("The search agrees with the entangling-core picture from the previous section. SWAP equals exp(iπ/4·(XX + YY + ZZ)) up to phase, so all three core numbers a, b, c sit at π/4. CNOT is locally equivalent to exp(iπ/4·ZZ), with one number at π/4 and the other two at zero. Both statements were checked in NumPy. On hardware whose native entangler is CZ, the same circuit becomes three CZ gates with Hadamards on the appropriate target before and after each, which we also verified."),
        h3("CZ in the {rz, sx, cx} basis"),
        p("CZ = (I ⊗ H)·CNOT·(I ⊗ H). Replacing each H by its one-pulse form Rz(π/2)·√X·Rz(π/2) gives CZ in IBM-style native gates: rz(π/2), sx, rz(π/2) on the target, then cx, then rz(π/2), sx, rz(π/2) on the target. The total is 1 CNOT, 2 sx pulses and 4 virtual rz gates. Going the other way, a chip with native CZ builds CNOT as (I ⊗ H)·CZ·(I ⊗ H), exactly the translation example in the Qiskit transpiler documentation."),
        h3("Controlled-phase with two CNOTs"),
        math([
          "CP(φ) = diag(1, 1, 1, e^(iφ))",
          "time order:  CNOT → P(−φ/2) on target → CNOT → P(φ/2) on target and P(φ/2) on control",
        ], "Checked in NumPy for φ = π/2 and φ = 0.7. With Rz in place of P the circuit is equal up to a global phase."),
        p("Reading it on basis states shows why it works. If the control is 0, the two CNOTs do nothing and the target sees P(−φ/2)·P(φ/2) = I. If the control is 1, the target sees X·P(−φ/2)·X, which puts the phase e^(−iφ/2) on |0⟩ rather than |1⟩, and the final gates add phases that leave |10⟩ unchanged and give |11⟩ a total of e^(iφ). Controlled-S and controlled-T are the cases φ = π/2 and π/4."),
        h3("Controlled-H with one CNOT"),
        p("The ABC recipe spends two CNOTs on controlled-H. One suffices, because H is a reflection: it is X seen in a rotated frame. Rotating by π/4 about y carries the x axis onto the H axis, so H = Ry(−π/4)·X·Ry(π/4). Controlling the middle X gives a controlled-H, because when the control is 0 the outer rotations cancel."),
        math([
          "H = Ry(−π/4)·X·Ry(π/4)",
          "CH = (I ⊗ Ry(−π/4))·CNOT·(I ⊗ Ry(π/4))",
          "time order:  Ry(π/4) on target → CNOT → Ry(−π/4) on target",
        ], "Checked in NumPy; the reverse order of the two rotations does not give CH."),
        p("The same trick works for any gate that is X in another frame, that is, any U = V·X·V† for some V. Gates that are not of this form, such as a general rotation, need the full two-CNOT treatment."),
        circuit({
          title: "Controlled-H from one CNOT",
          n: 2,
          cols: [[g.H(0), g.RY(1, Math.PI / 4)], [g.CX(0, 1)], [g.RY(1, -Math.PI / 4)]],
          shots: 1024,
          predict: "q0 is the control, put in |+⟩. q1 is the target, starting in |0⟩. A true controlled-H gives (|0⟩|0⟩ + |1⟩|+⟩)/√2 on (control, target). Which outcomes appear, and how often? Remember q0 is the rightmost bit.",
          explain: "About 50% 00, 25% 01 and 25% 11. When the control reads 0 (rightmost 0) the target is always 0; when it reads 1, the target is |+⟩ and splits evenly between 0 and 1. That is the controlled-H pattern, built with a single CNOT. QuantumAtlas simulation.",
        }),
        example(
          "Controlled-Ry(θ) all the way down to {rz, sx, cx}",
          "Start: CRy(θ) = Ry(θ/2) on the target, CNOT, Ry(−θ/2) on the target, CNOT (time order). Check: control 0 gives Ry(−θ/2)·Ry(θ/2) = I; control 1 gives X·Ry(−θ/2)·X·Ry(θ/2) = Ry(θ/2)·Ry(θ/2) = Ry(θ). Verified for θ = 0.9 and θ = 2.0.",
          "Each Ry(a) becomes sx, rz(a + π), sx, rz(π) in time order, because Ry(a) = Rz(π)·√X·Rz(a + π)·√X up to phase (the ZSX form with φ = λ = 0).",
          "Totals: 2 cx, 4 sx, 4 rz. The four rz gates take no time on hardware with virtual Z, so the cost that matters is 2 two-qubit gates and 4 single-qubit pulses.",
          "The fully expanded 4 × 4 product matches CRy(θ) up to a global phase of −1. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "multi",
      heading: "Multi-controlled gates: what extra controls cost",
      blocks: [
        p("A gate with k controls acts on k + 1 qubits, and the init stage of a transpiler must break it into one- and two-qubit gates. The Toffoli gate, k = 2, takes 6 CNOTs exactly, as shown in the Quantum Gates lesson. Beyond that the cost depends heavily on how many spare qubits, called ancillas, are available, and on whether they start in |0⟩ (clean) or in an unknown state that must be restored (dirty)."),
        h3("A cheaper Toffoli, if you can tolerate a sign"),
        p("Barenco's paper discusses networks that implement the Toffoli gate only up to phase shifts on some basis states, which are cheaper than the exact gate. One such ‘relative-phase Toffoli’ uses three CNOTs and four y-rotations on the target t, with controls c₀ and c₁:"),
        math([
          "time order:  Ry(π/4) on t → CNOT(c₁ → t) → Ry(π/4) on t → CNOT(c₀ → t)",
          "             → Ry(−π/4) on t → CNOT(c₁ → t) → Ry(−π/4) on t",
        ], "Its 8 × 8 matrix equals the Toffoli permutation except for a −1 on |101⟩ (c₀ = 1, c₁ = 0, t = 1). QuantumAtlas calculation."),
        p("A wrong sign would ruin a Toffoli used on its own. But if the gate is later undone by its own inverse, the sign cancels. This circuit is its own inverse (its square is the identity, which we checked), so it is ideal for computing a temporary AND into an ancilla and then erasing it."),
        example(
          "A three-controlled X with one clean ancilla: 12 CNOTs",
          "Qubits: controls c₀, c₁, c₂, a clean ancilla a in |0⟩, and target t.",
          "Step 1: relative-phase Toffoli from (c₀, c₁) onto a. Now a holds c₀ AND c₁, with a stray sign that will cancel. Cost 3 CNOTs.",
          "Step 2: exact Toffoli from (c₂, a) onto t. This flips t only if all three controls are 1. Cost 6 CNOTs.",
          "Step 3: repeat step 1 to return a to |0⟩ and cancel the sign. Cost 3 CNOTs.",
          "Total 3 + 6 + 3 = 12 CNOTs. NumPy confirms that for all 16 settings of (c₀, c₁, c₂, t) with a = 0, the output is the correct three-controlled X with a back in |0⟩. Using exact Toffolis in steps 1 and 3 would cost 18.",
        ),
        circuit({
          title: "Three-controlled X using an ancilla",
          n: 5,
          cols: [
            [g.X(0), g.X(1), g.X(2)],
            [g.RY(3, Math.PI / 4)], [g.CX(1, 3)], [g.RY(3, Math.PI / 4)], [g.CX(0, 3)], [g.RY(3, -Math.PI / 4)], [g.CX(1, 3)], [g.RY(3, -Math.PI / 4)],
            [g.CCX(2, 3, 4)],
            [g.RY(3, Math.PI / 4)], [g.CX(1, 3)], [g.RY(3, Math.PI / 4)], [g.CX(0, 3)], [g.RY(3, -Math.PI / 4)], [g.CX(1, 3)], [g.RY(3, -Math.PI / 4)],
          ],
          shots: 1024,
          predict: "q0, q1, q2 are controls set to 1, q3 is the ancilla, q4 the target. The CCX in the middle stands for the 6-CNOT Toffoli. If the construction is right, which single bitstring appears (q4 on the left, q0 on the right)?",
          explain: "Every shot reads 10111: the target q4 flipped to 1, the ancilla q3 is back to 0, and the controls are still 1. Change any control to 0 in your head and the middle Toffoli never fires. QuantumAtlas simulation.",
        }),
        h3("How the count grows"),
        p("Qiskit's synthesis documentation lists several multi-controlled X methods with their stated costs. With k controls: Maslov's method with ⌈(k−2)/2⌉ clean ancillas uses 6k − 6 CNOTs and 8k − 9 T gates; Khattar and Gidney's method with a single clean ancilla also uses 6k − 6 CNOTs; with dirty ancillas the counts are 8k − 12 (k ≥ 4, Maslov) and 12k − 18 (one dirty ancilla, Khattar and Gidney). Without any ancilla, Barenco's Lemma 7.1 gives an exponential construction costing 3·2^k − 4 CNOTs for a general controlled-U, stated for up to 8 qubits in total, and his Corollary 7.6 a recursive one that grows as n², about 48n² for n qubits."),
        table(
          ["Controls k", "6k − 6 (clean ancillas)", "8k − 12 (dirty ancillas)", "12k − 18 (1 dirty ancilla)", "3·2^k − 4 (no ancilla, Barenco 7.1)"],
          [
            ["2", "6", "—", "—", "8"],
            ["3", "12", "14", "18", "20"],
            ["4", "18", "20", "30", "44"],
            ["5", "24", "28", "42", "92"],
            ["6", "30", "36", "54", "188"],
            ["7", "36", "44", "66", "380"],
          ],
          "CNOT counts evaluated from the formulas on Qiskit's synthesis page and in Barenco et al. (QuantumAtlas arithmetic). For k = 3 the dirty-ancilla method is listed separately as 14 CNOTs. The k = 2 entry 6k − 6 = 6 matches the exact Toffoli, and 8k − 9 = 7 matches its T-count."
        ),
        p("Our 12-CNOT circuit above lands exactly on 6k − 6 for k = 3. The pattern is clear: with even one clean ancilla the cost is linear in k, about 6 CNOTs per control, while without help it blows up. Barenco's paper makes the same point in words: one bit of workspace reduces a family of these gates from Θ(m²) to Θ(m) basic operations. It also proves a floor, Lemma 7.7: a nontrivial gate controlled by n − 1 qubits needs at least n − 1 basic operations, since every control must be touched at least once."),
        callout("Which method does Qiskit pick?", "The MCXGate documentation says the number of ancillas can no longer be read from the gate itself; instead the HighLevelSynthesis pass chooses a method based on how many ancilla qubits are available in the circuit. Leaving an idle qubit in a wide circuit can therefore make multi-controlled gates much cheaper."),
      ],
    },
    {
      id: "budget",
      heading: "Putting the rules together: a cost estimate",
      blocks: [
        p("These rules let you estimate the native cost of a circuit before compiling it. The two-qubit count dominates the error budget on today's hardware, so it is the number to estimate first. Single-qubit runs collapse to at most two sx pulses each, and z-rotations are free."),
        example(
          "Estimating a small subroutine",
          "Suppose a circuit on 5 qubits contains 4 controlled-phase gates, 2 controlled-H gates, 1 SWAP and 1 three-controlled X, with one qubit free to act as a clean ancilla.",
          "Controlled-phase: 2 CNOTs each, 8 total. Controlled-H: 1 each with the reflection trick, 2 total (4 with the generic ABC recipe). SWAP: 3. Three-controlled X with one clean ancilla: 12.",
          "Total: 8 + 2 + 3 + 12 = 25 CNOTs, before any routing SWAPs for connectivity.",
          "With the generic recipe for controlled-H and exact Toffolis in the multi-controlled gate, the same circuit would be 8 + 4 + 3 + 18 = 33 CNOTs, 32% more. If each CNOT fails with probability 0.5%, the chance that none of them fails is about 0.995²⁵ ≈ 0.882 versus 0.995³³ ≈ 0.847 (illustrative error rate, QuantumAtlas arithmetic).",
        ),
        table(
          ["Gate", "CNOTs (generic recipe)", "CNOTs (best exact shown here)", "How"],
          [
            ["Any single-qubit gate", "0", "0", "ZYZ or ZSX"],
            ["Controlled-U, general U", "2", "2", "ABC construction"],
            ["Controlled-phase CP(φ)", "2", "2", "CNOT sandwich with phases"],
            ["CZ", "2", "1", "H on the target around a CNOT"],
            ["Controlled-H", "2", "1", "H = Ry(−π/4)·X·Ry(π/4)"],
            ["SWAP", "3", "3", "Numerical search finds no 2-CNOT version"],
            ["Arbitrary two-qubit gate", "3", "3", "Vatan–Williams, Shende–Markov–Bullock"],
            ["Toffoli", "6", "6 exact, 3 up to relative phase", "Standard circuit; relative-phase version"],
            ["3-controlled X", "18", "12 with a clean ancilla", "Compute, apply, uncompute"],
          ],
          "CNOT costs collected from this lesson. All circuits verified in NumPy (QuantumAtlas calculation)."
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["Find the ZYZ angles of the Hadamard gate, including the global phase.", "det H = −1, so γ = π/2 and V = −i·H = (1/√2)[[−i, −i], [−i, i]]. |V₀₀| = |V₁₀| = 0.7071, so θ = π/2. arg V₁₁ = π/2 gives s = π/2, and arg V₁₀ = −π/2 gives d = −π/2. So φ = s + d = 0 and λ = s − d = π. H = e^(iπ/2)·Rz(0)·Ry(π/2)·Rz(π), which matches the NumPy result."],
          ["A gate has V₀₀ = 0 after removing its phase. What is θ, and which combination of φ and λ is undefined?", "|V₀₀| = cos(θ/2) = 0, so θ = π. Then V₁₁ = 0 too, so arg V₁₁ (which gave φ + λ) is undefined. Only φ − λ is fixed by V₁₀. Any split with the right difference works, for example λ = 0."],
          ["Write H·T in ZXZ form using the ZYZ angles φ = 0, θ = π/2, λ = −3π/4.", "Shift the outer angles: φ′ = φ + π/2 = π/2 and λ′ = λ − π/2 = −5π/4. So H·T = e^(−3iπ/8)·Rz(π/2)·Rx(π/2)·Rz(−5π/4)."],
          ["How many sx pulses does the ZSX form need for S·T·Rz(0.4)? Explain.", "None. All three are diagonal, so their product is a single z-rotation (θ = 0 in ZYZ). It compiles to one virtual rz, with no pulse."],
          ["Verify that the ABC choice A = Rz(α)Ry(θ/2), B = Ry(−θ/2)Rz(−(α+β)/2), C = Rz((β−α)/2) gives A·B·C = I.", "A·B = Rz(α)·Ry(θ/2)·Ry(−θ/2)·Rz(−(α+β)/2) = Rz(α − (α+β)/2) = Rz((α−β)/2). Then times C = Rz((β−α)/2) gives Rz(0) = I."],
          ["Controlled-S via the ABC recipe: find δ, the angles and the gates.", "det S = i = e^(iπ/2), so δ = π/4 and W = e^(−iπ/4)S = Rz(π/2). ZYZ: θ = 0, α + β = π/2, say α = β = π/4. A = Rz(π/4), B = Rz(−π/4), C = I, and P(π/4) = T on the control. Circuit: CNOT, Rz(−π/4) on target, CNOT, Rz(π/4) on target, T on control. This is CP(π/2) in the two-CNOT pattern."],
          ["Why can't a template with two CNOTs and arbitrary single-qubit gates produce every two-qubit gate?", "Its Jacobian rank is 14 while SU(4) has dimension 15. A 14-dimensional family cannot fill a 15-dimensional space, so most two-qubit gates lie outside it. Three CNOTs reach rank 15."],
          ["The three-CNOT template has 24 rotation angles. Why do only 15 matter?", "Some rotations commute through the CNOTs (Rz on a control, Rx on a target) and merge with the next layer, so several angles describe the same freedom. The independent count equals dim SU(4) = 15, as the Jacobian rank shows."],
          ["Show that CRy(θ) = [Ry(θ/2), CNOT, Ry(−θ/2), CNOT] (time order) works when the control is 1.", "The target receives X·Ry(−θ/2)·X·Ry(θ/2) in matrix order. Since X·Ry(−θ/2)·X = Ry(θ/2), the total is Ry(θ/2)·Ry(θ/2) = Ry(θ)."],
          ["Using the 6k − 6 formula, how many CNOTs does a 5-controlled X with clean ancillas need, and how many with Barenco's no-ancilla exponential method?", "6·5 − 6 = 24 CNOTs. Barenco's Lemma 7.1 formula gives 3·2⁵ − 4 = 92, almost four times as many."],
          ["In the 12-CNOT three-controlled X, why can steps 1 and 3 use the cheaper relative-phase Toffoli but step 2 cannot?", "Steps 1 and 3 are the same self-inverse circuit acting on the same qubits, so any stray sign from step 1 is removed in step 3, and the ancilla returns to |0⟩. Step 2 writes the result on the target and is not undone, so a stray sign there would remain in the output."],
          ["A device has native CZ instead of CNOT. How many CZ gates does SWAP need, and what single-qubit gates are added?", "Three, one per CNOT, since each CNOT = (I ⊗ H)·CZ·(I ⊗ H) with H on that CNOT's target. Adjacent Hadamards on the same qubit can then cancel or merge during optimisation."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Transpiler (qiskit.transpiler)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/transpiler", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 12 December 2026. Checked the six stages (init, layout, routing, translation, optimization, scheduling), the translation stage's description, the CX-from-CZ example, the BasisTranslator and equivalence library, the synthesis plugin, and the optimisation levels 1–3." },
    { title: "OneQubitEulerDecomposer", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.synthesis.OneQubitEulerDecomposer", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 12 December 2026. Checked the list of bases (ZYZ, ZXZ, XYX, XZX, U3, U, PSX, ZSX, ZSXX, U1X, RR), the ZSX circuit Rz(φ+π)·√X·Rz(θ+π)·√X·Rz(λ), the ZSXX form for θ = π, and the note that non-Euler bases use the ZYZ parameters." },
    { title: "SXGate", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.SXGate", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 12 December 2026. Checked the matrix √X = ½[[1+i, 1−i], [1−i, 1+i]] and the stated global phase between √X and RX(π/2)." },
    { title: "TwoQubitBasisDecomposer", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.synthesis.TwoQubitBasisDecomposer", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 12 December 2026. Checked the description (minimal number of uses of a two-qubit basis gate), the 0–3 use methods, exactness of the 3-use method for supercontrolled bases, and the euler_basis option." },
    { title: "Synthesis (qiskit.synthesis)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/synthesis", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 12 December 2026. Checked the multi-controlled X methods and their stated costs (6k−6 CX with 1 or ⌈(k−2)/2⌉ clean ancillas, 8k−9 T; 8k−12 CX dirty, 14 for k = 3; 12k−18 CX one dirty ancilla), two_qubit_cnot_decompose, and the qs_decomposition CNOT formulas." },
    { title: "MCXGate", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.MCXGate", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 12 December 2026. Checked the statement that the ancilla count can no longer be known from the gate and that HighLevelSynthesis chooses a method based on available ancillas." },
    { title: "Efficient Z-gates for quantum computing", url: "https://arxiv.org/abs/1612.00858", publisher: "D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow, J. M. Gambetta, Phys. Rev. A 96, 022330 (2017), arXiv:1612.00858", note: "Opened 12 December 2026 (abstract). Checked: virtual Z gates made by shifting the phase of later drive pulses have zero duration, and together with two X(π/2) gates give any SU(2) gate." },
    { title: "Elementary gates for quantum computation", url: "https://arxiv.org/abs/quant-ph/9503016", publisher: "A. Barenco, C. H. Bennett, R. Cleve, D. P. DiVincenzo, N. Margolus, P. Shor, T. Sleator, J. Smolin, H. Weinfurter, Phys. Rev. A 52, 3457 (1995), arXiv:quant-ph/9503016", note: "Opened 12 December 2026 (abstract and full text). Checked Lemma 5.1 (A, B, C with ABC = I and AXBXC = W, and the explicit choice of A, B, C), Lemma 5.2 on the phase, Corollaries 5.3 and 5.6 (at most six basic gates), Section 6.2 on Toffoli modulo phases, Lemma 7.1 (3·2^(n−1)−4 XOR), Corollary 7.6 (Θ(n²)), Lemma 7.7 (at least n−1) and the Θ(m²) to Θ(m) remark on workspace." },
    { title: "Optimal quantum circuits for general two-qubit gates", url: "https://arxiv.org/abs/quant-ph/0308006", publisher: "F. Vatan, C. Williams, Phys. Rev. A 69, 032315 (2004), arXiv:quant-ph/0308006", note: "Opened 12 December 2026 (abstract). Checked: at most 3 CNOTs and 15 elementary one-qubit gates for any two-qubit gate; at most 2 CNOTs and 12 one-qubit gates for real unitaries; optimality for CNOT, y-rotation, z-rotation and phase gates." },
    { title: "Minimal universal two-qubit quantum circuits", url: "https://arxiv.org/abs/quant-ph/0308033", publisher: "V. V. Shende, I. L. Markov, S. S. Bullock, Phys. Rev. A 69, 062321 (2004), arXiv:quant-ph/0308033", note: "Opened 12 December 2026 (abstract). Checked: circuits for an arbitrary two-qubit unitary up to global phase, optimal gate counts in worst and average cases for several libraries, no temporary storage, closed-form parameters." },
  ],
};
