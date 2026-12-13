import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const uncomputation: DictionaryTerm = {
  slug: "uncomputation",
  term: "Uncomputation",
  shortDefinition: "Running part of a quantum circuit in reverse to return ancilla (scratch) qubits to |0⟩ after their intermediate results have been used, so that they no longer carry information about the data and do not spoil interference.",
  category: "Gates & Circuits",
  definition: "Quantum subroutines often need scratch space: an oracle may compute several partial results before it can decide whether an input is marked. Once the final answer has been used, those partial results are still sitting in the ancilla qubits, and they are correlated with the input. A classical program would simply ignore them. A quantum program cannot, because the leftover correlations act like a measurement: they record which branch of the superposition the computation went through, and branches that leave different records can no longer interfere. Uncomputation fixes this by applying the inverse of the scratch computation, which resets the ancillas to |0⟩ in every branch at once. It roughly doubles the cost of the subroutine, and finding cheaper ways to uncompute, including measurement-based tricks, is an active part of quantum compilation.",
  technicalDefinition: "Suppose V|x⟩|0⟩|0⟩ = |x⟩|g(x)⟩|f(x)⟩, where g(x) is garbage. For a superposition Σ α_x|x⟩, the reduced state of the x-register has coherences α_x α_y* ⟨g(y)|g(x)⟩, so interference between x and y is reduced by the overlap of their garbage states. Bennett's pattern applies V, uses f(x) (for example by copying it with CNOTs or kicking back a phase with Z), then applies V†, returning |x⟩|0⟩|0⟩ up to the intended effect. Measurement-based uncomputation measures a garbage qubit in the X basis instead of reversing its computation; the outcome reveals nothing about x, and the resulting phase error (−1)^{g(x)} is removed with a Clifford or diagonal correction. For a logical AND stored in an ancilla, Gidney's measure-and-fix-up step measures the ancilla in the X basis and fixes the phase with a CZ on the two inputs, so uncomputing the AND costs no T gates (Gidney, 2018, Fig. 3).",
  analogy: "After cooking, the kitchen has to be cleaned before the next dish. If you leave the dirty pans out, the next recipe still works, but anyone looking can tell what you cooked before. In a quantum circuit that 'anyone' is the rest of the universe, and the clue is enough to stop the superposition interfering.",
  useCases: [
    "Making phase oracles for Grover search and amplitude amplification",
    "Freeing ancillas inside arithmetic (adders, multipliers, modular exponentiation)",
    "Reducing qubit counts by reusing cleaned ancillas",
    "Lowering T-counts with measurement-based uncomputation",
  ],
  relatedTerms: [
    { slug: "reversible-computing", term: "Reversible Computing" },
    { slug: "ancilla-qubit", term: "Ancilla Qubit" },
    { slug: "quantum-oracle", term: "Quantum Oracle" },
    { slug: "toffoli-gate", term: "Toffoli Gate" },
    { slug: "multi-controlled-gate", term: "Multi-Controlled Gate" },
    { slug: "t-count", term: "T-Count" },
  ],
  misconceptions: [
    "Garbage is not harmless just because nobody measures it. Entanglement with an unmeasured ancilla already destroys interference.",
    "Uncomputation does not undo the useful result. The answer is first copied out (or turned into a phase), then only the scratch work is reversed.",
    "Uncomputation does not always mean running every gate backwards. Measurement-based uncomputation and relative-phase gates can make it much cheaper.",
    "Resetting an ancilla is not the same as uncomputing it. Reset throws the information into the environment, which decoheres the data just as leaving it would.",
  ],
  comparison: [
    "Uncomputation versus reset: uncomputation removes the correlation coherently; reset dumps it into the environment and decoheres the data.",
    "Gate-reversal versus measurement-based uncomputation: reversal repeats the full gate cost; measuring in the X basis and correcting phases can make uncomputing ANDs free of T gates.",
    "Uncomputing versus keeping garbage: keeping garbage is fine in a final measurement where no further interference is needed; it is fatal inside oracles and amplitude amplification.",
    "Bennett's method versus pebbling strategies: Bennett uncomputes everything at the end; pebbling uncomputes intermediate stages earlier to save qubits at the cost of extra recomputation.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Pattern", value: "Compute, use, uncompute (V, ·, V†)" },
    { label: "Damage from garbage", value: "Coherence scaled by ⟨g(y)|g(x)⟩" },
    { label: "Cost", value: "About double the subroutine's gates" },
    { label: "Cheaper AND uncompute", value: "X-measure + conditional CZ, 0 T gates" },
  ],
  article: [
    {
      h: "How garbage destroys interference",
      p: [
        "Take a data qubit in (|0⟩ + |1⟩)/√2 and a computation that leaves a scratch register in state |g₀⟩ or |g₁⟩ depending on the data. The joint state is (|0⟩|g₀⟩ + |1⟩|g₁⟩)/√2. If the data qubit is later sent through a Hadamard, the probability of reading 0 is (1 + Re⟨g₀|g₁⟩)/2 instead of 1. Identical garbage (overlap 1) does no harm; orthogonal garbage (overlap 0) turns the outcome into a coin flip. Anything in between does partial damage. Uncomputation sets both garbage states to |0…0⟩, so the overlap becomes 1 again.",
        "This is why every textbook oracle is drawn as 'compute, phase flip, uncompute'. The phase flip needs the answer f(x) in a qubit, but the answer must not stay there, or the oracle would mark the branches with a record as well as a phase, and Grover's diffusion step would not work properly.",
      ],
      formula: [
        "(|0⟩|g₀⟩ + |1⟩|g₁⟩)/√2 → P(0 after H) = (1 + Re⟨g₀|g₁⟩)/2",
        "Bennett: V, then use f(x), then V†",
        "X-basis measurement of an AND ancilla: outcome 1 → apply CZ to the inputs",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Partial damage from partial garbage",
      setup: "A data qubit in |+⟩ leaves scratch states |g₀⟩ and |g₁⟩ with real overlap 0.6. After a Hadamard on the data qubit, what is P(0)? Compare with overlaps 1 and 0.",
      steps: [
        "Overlap 1: P(0) = (1 + 1)/2 = 1",
        "Overlap 0.6: P(0) = (1 + 0.6)/2 = 0.8",
        "Overlap 0: P(0) = 0.5",
      ],
      result: "Interference visibility equals the garbage overlap. Even garbage that is 'mostly the same' in both branches costs probability, and in long algorithms such losses multiply.",
    },
    {
      title: "Grover search with an oracle that was not cleaned up",
      setup: "Search 4 items (2 qubits, marked item 11). The oracle writes f(x) into an ancilla, applies Z to the ancilla to create the phase, but forgets to uncompute. Run one Grover iteration and compute the probability of finding 11.",
      steps: [
        "Correct oracle with uncomputation: one iteration gives P(11) = 1",
        "Uncleaned oracle: the ancilla stays |1⟩ for x = 11 and |0⟩ otherwise, so 11 is tagged in the ancilla as well as in phase",
        "After the diffusion step on the 2 data qubits, P(11) = 0.625 (computed in NumPy)",
      ],
      result: "Forgetting one uncompute step drops a certain answer to 62.5%. The marked branch can no longer interfere with the others because the ancilla 'remembers' it, so the diffusion step only partly amplifies it.",
    },
    {
      title: "Uncomputing an AND by measurement",
      setup: "Two qubits in a random superposition Σ α_{xy}|xy⟩ have their AND stored in an ancilla: Σ α_{xy}|xy⟩|x·y⟩. Instead of a second Toffoli, apply H to the ancilla, measure it, and apply CZ to the two qubits if the result is 1.",
      steps: [
        "After H, the ancilla outcome is 0 or 1 with probability 0.5 each, whatever the data",
        "Outcome 0: data state is Σ α_{xy}|xy⟩ exactly",
        "Outcome 1: data state is Σ (−1)^{xy} α_{xy}|xy⟩; CZ removes the sign",
        "NumPy check with a random input: fidelity 1.000 for both outcomes",
      ],
      result: "Uncomputing the AND costs a measurement and at most one CZ, with no T gates, instead of a 7-T Toffoli. This is a large part of why modern adders have T-counts close to 4 per bit.",
    },
    {
      title: "Qubits saved by uncomputing early",
      setup: "A computation has 4 stages; stage 1 reads the input x and each later stage reads only the previous stage's 8-qubit output register. Only the final 8-qubit answer is needed. Compare Bennett's plain method with one that frees the stage-1 register early.",
      steps: [
        "Bennett: run stages 1–4 (32 scratch qubits alive), copy the answer into 8 fresh qubits, run stages 4–1 backwards: 8 stage runs, 40 qubits at peak",
        "Early cleanup: once stage 2 has finished, stage 1's register can be uncomputed straight away, because it depends only on x",
        "But stage 2's register can only be uncomputed later if stage 1's register exists, so stage 1 must be run again then: 2 extra stage runs for 8 fewer qubits during the middle of the computation",
      ],
      result: "Uncomputation is a time–space trade. Strategies that clean up early (pebbling) lower the peak number of qubits in exchange for recomputation, which matters when logical qubits are the scarcest resource.",
    },
  ],
  practice: [
    { q: "P(0) after H if the garbage states are orthogonal?", a: "0.5." },
    { q: "Why can't you simply reset the garbage?", a: "Reset passes the information to the environment, which decoheres the data the same way." },
    { q: "What is the usual pattern of a phase oracle?", a: "Compute f(x), apply Z (phase flip), uncompute." },
    { q: "Correction after an X-basis measurement result 1 on an AND ancilla?", a: "CZ on the two input qubits." },
    { q: "T gates needed to uncompute an AND by measurement?", a: "Zero." },
    { q: "Roughly how much does uncomputation increase gate count?", a: "About a factor of two for the subroutine." },
    {"q": "Grover success for 4 items with an uncleaned oracle in the example?", "a": "0.625 instead of 1."},
  ],
  tryIt: [
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    { label: "Dictionary: ancilla qubit", href: "/dictionary/ancilla-qubit" },
    { label: "Dictionary: quantum oracle", href: "/dictionary/quantum-oracle" },
    { label: "Dictionary: reversible computing", href: "/dictionary/reversible-computing" },
  ],
  sources: [
    { label: "C. H. Bennett, “Logical reversibility of computation”, IBM Journal of Research and Development 17, 525–532 (1973)", note: "Opened 12 Dec 2026. A reversible machine saves its intermediate results, copies the output, then retraces its steps backward to dispose of the intermediate results.", href: "https://www.cs.princeton.edu/courses/archive/fall06/cos576/papers/bennett73.html" },
    { label: "C. Gidney, “Halving the cost of quantum addition”, arXiv:1709.06648 (Quantum 2, 74, 2018)", note: "Opened 13 Dec 2026. Fig. 3: a temporary logical-AND costs four T gates to compute, and its uncomputation is a measure-and-fix-up step (an X-basis measurement of the ancilla and a CZ fix-up on the two inputs) that needs only Clifford gates, so it uses no T gates.", href: "https://arxiv.org/abs/1709.06648" },
    { label: "QuantumAtlas worked-example check", note: "Interference probabilities, the uncleaned Grover run and the measurement-based AND uncomputation simulated in NumPy on 9 December 2026." },
  ],
};
