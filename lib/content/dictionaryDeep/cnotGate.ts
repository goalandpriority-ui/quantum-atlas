import type { DictionaryTerm } from "../dictionary";

// Numbers and identities recomputed with NumPy on 8 Dec 2026.
export const cnotGate: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "Truth table and matrix",
      p: [
        "CNOT (controlled-NOT, also CX) acts on two qubits, a control and a target. If the control is 1 it flips the target; if the control is 0 it does nothing. On basis states it is the reversible version of XOR: the target becomes target ⊕ control, and the control is kept, which is what makes the operation reversible.",
      ],
      table: {
        head: ["Input |control, target⟩", "Output"],
        rows: [["|00⟩", "|00⟩"], ["|01⟩", "|01⟩"], ["|10⟩", "|11⟩"], ["|11⟩", "|10⟩"]],
      },
      formula: [
        "CNOT |c, t⟩ = |c, t ⊕ c⟩",
        "CNOT = |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ X",
        "matrix (basis 00, 01, 10, 11) = [[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]]",
      ],
    },
    {
      h: "Why a classical-looking gate creates entanglement",
      p: [
        "On basis states CNOT looks like ordinary logic. The quantum effect appears when the control is in superposition. If the control is (|0⟩ + |1⟩)/√2 and the target is |0⟩, the |0⟩ branch leaves the target alone and the |1⟩ branch flips it, giving (|00⟩ + |11⟩)/√2, a Bell state. Neither qubit has a state of its own afterwards.",
        "CNOT together with all one-qubit gates is universal, and in fact any two-qubit gate that can create entanglement would do the same job, with different gate counts. Without some two-qubit gate of this kind, each qubit would evolve alone and the computer could be simulated qubit by qubit.",
      ],
    },
    {
      h: "Control and target are a matter of basis",
      p: [
        "The words control and target suggest that information flows one way. It does not. In the X basis the roles swap: putting Hadamards on both qubits before and after a CNOT gives a CNOT with control and target reversed. And when the target is in |−⟩, the CNOT leaves the target unchanged and puts a phase of −1 on the control's |1⟩ branch. This is phase kickback, and it is how the oracle in Deutsch–Jozsa and the controlled operations in phase estimation write information into the control register.",
      ],
    },
    {
      h: "Useful constructions",
      list: [
        "Bell state: H on qubit A, then CNOT from A to B.",
        "GHZ state of n qubits: H on the first, then a chain of CNOTs. The chain can be arranged as a tree to reduce depth from n − 1 to about log₂ n.",
        "SWAP = three CNOTs, alternating direction. Hardware with limited connectivity pays this cost every time two distant qubits must interact.",
        "CZ = (I ⊗ H)·CNOT·(I ⊗ H). Many superconducting and neutral-atom devices implement CZ natively and build CNOT from it.",
        "Parity check: CNOTs from two data qubits onto one ancilla leave the ancilla holding their XOR without measuring the data. Error-correction syndrome circuits are made of exactly this.",
        "Copying basis states: CNOT copies 0 or 1 into a blank target. It cannot copy an unknown superposition; trying gives an entangled state instead, as the no-cloning theorem requires.",
      ],
    },
    {
      h: "CNOT on real hardware",
      p: [
        "Two-qubit gates are the dominant error source on almost every platform, typically several times to ten times worse than one-qubit gates, and slower. They are also limited by connectivity: on a chip with nearest-neighbour coupling, a CNOT between distant qubits needs a chain of SWAPs or a longer routing path. Compilers therefore measure circuit cost mainly by CNOT (or native two-qubit gate) count and two-qubit depth. Current error rates for specific devices are on the hardware pages with their sources.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Entangle two qubits",
      setup: "Apply CNOT (A controls B) to ((|0⟩ + |1⟩)/√2)_A ⊗ |0⟩_B.",
      steps: [
        "Write out: (|00⟩ + |10⟩)/√2",
        "CNOT leaves |00⟩ alone and sends |10⟩ to |11⟩",
        "Result: (|00⟩ + |11⟩)/√2",
        "Test with ad − bc: (1/√2)(1/√2) − 0 = ½ ≠ 0, so the result is entangled",
      ],
      result: "A gate that only ever copies a bit on basis states produces a maximally entangled pair when the control is in superposition.",
    },
    {
      title: "Phase kickback",
      setup: "Control in |+⟩, target in |−⟩ = (|0⟩ − |1⟩)/√2. Apply CNOT.",
      steps: [
        "X|−⟩ = (|1⟩ − |0⟩)/√2 = −|−⟩, so flipping the target multiplies by −1",
        "Control |0⟩ branch: |0⟩|−⟩ unchanged",
        "Control |1⟩ branch: |1⟩(−|−⟩) = −|1⟩|−⟩",
        "Total: ((|0⟩ − |1⟩)/√2)|−⟩ = |−⟩|−⟩",
      ],
      result: "The target is unchanged; the control went from |+⟩ to |−⟩. The 'controlled' qubit changed the controlling one.",
    },
    {
      title: "Reverse the direction with Hadamards",
      setup: "Show that (H ⊗ H)·CNOT_{A→B}·(H ⊗ H) = CNOT_{B→A}.",
      steps: [
        "Multiply the 4 × 4 matrices (checked numerically)",
        "The product is [[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,1,0,0]]",
        "That matrix flips A when B is 1: CNOT with B as control",
      ],
      result: "On hardware that supports CNOT in only one direction, the other direction costs four extra Hadamards.",
    },
    {
      title: "Build SWAP and estimate its cost",
      setup: "SWAP = CNOT_{A→B}·CNOT_{B→A}·CNOT_{A→B}. Each CNOT has fidelity 0.99.",
      steps: [
        "Check on |01⟩: A→B: |01⟩; B→A: |11⟩; A→B: |10⟩. Swapped.",
        "Check on |10⟩: A→B: |11⟩; B→A: |01⟩; A→B: |01⟩. Swapped.",
        "Estimated SWAP fidelity ≈ 0.99³ ≈ 0.970",
      ],
      result: "Moving one qubit state three positions along a line costs three SWAPs, nine CNOTs and roughly 9% error at this fidelity, which is why qubit placement matters.",
    },
  ],
  practice: [
    { q: "What does CNOT do to |11⟩?", a: "Flips the target: |11⟩ → |10⟩." },
    { q: "Apply CNOT (A controls B) to |+⟩|+⟩. Is the result entangled?", a: "No. X|+⟩ = |+⟩, so both branches leave the target as |+⟩. The output is |+⟩|+⟩, a product state." },
    { q: "How do you compute the XOR of qubits 1 and 2 into an ancilla starting in |0⟩?", a: "CNOT from qubit 1 to the ancilla, then CNOT from qubit 2 to the ancilla. The ancilla ends as q1 ⊕ q2." },
    { q: "Why can't CNOT clone (|0⟩ + |1⟩)/√2?", a: "It gives (|00⟩ + |11⟩)/√2, an entangled state, not the product ((|0⟩ + |1⟩)/√2)⊗2. No unitary can copy an unknown state (no-cloning)." },
    { q: "A GHZ state on 16 qubits is made with a linear chain of CNOTs. How many layers of CNOTs does it take, and how many with a tree?", a: "A chain needs 15 sequential CNOTs. A tree doubles the number of entangled qubits each layer: 1 → 2 → 4 → 8 → 16, so 4 layers (still 15 CNOTs)." },
  ],
  tryIt: [
    { label: "Circuit Builder: H then CNOT for a Bell state", href: "/circuit-builder" },
    { label: "Circuit Builder gate page for CNOT", href: "/circuit-builder/gates#cx" },
    { label: "Entanglement Lab: Bell states, GHZ and W states", href: "/entanglement-visualizer" },
    { label: "Quantum Compiler Lab: CNOT counts and SWAP routing", href: "/compiler-lab" },
    { label: "Oracle Algorithms Lab: phase kickback in Deutsch–Jozsa", href: "/oracle-algorithms-lab" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "A. Barenco, C. H. Bennett, R. Cleve et al., “Elementary gates for quantum computation”, arXiv:quant-ph/9503016 (Physical Review A 52, 3457, 1995)", note: "Opened 11 Dec 2026. One-qubit gates together with the two-qubit XOR (CNOT) can build any unitary on any number of qubits; the paper counts the gates needed for Toffoli-type and other controlled gates.", href: "https://arxiv.org/abs/quant-ph/9503016" },
    { label: "IBM Quantum Learning, Basics of quantum information: Quantum circuits, “Limitations on quantum information”", note: "Opened 11 Dec 2026. States that differ by a global phase are equivalent, while relative phase matters; the no-cloning theorem; non-orthogonal states cannot be discriminated perfectly, and a CNOT copies standard basis states.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information" },
    { label: "QuantumAtlas worked-example check", note: "All matrices and numbers on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
