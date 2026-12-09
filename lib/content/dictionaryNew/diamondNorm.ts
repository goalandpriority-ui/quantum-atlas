import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const diamondNorm: DictionaryTerm = {
  slug: "diamond-norm",
  term: "Diamond Norm",
  shortDefinition: "A way to measure how different two quantum operations are in the worst case, allowing the input to be entangled with an extra untouched system. Half the diamond norm of the difference between an actual gate and the ideal one is the gate's worst-case error rate, the quantity that fault-tolerance threshold theorems are stated in.",
  category: "Benchmarks & Metrics",
  definition: "To compare two quantum states, physicists use the trace distance: it is the largest possible difference in the probability of any measurement outcome. To compare two quantum operations, the obvious idea is to feed both the same input and take the largest trace distance over all inputs. That turns out to be the wrong definition, because an operation can look harmless on its own inputs yet behave very differently when its input is entangled with another system that it does not touch. The diamond norm fixes this by also allowing an untouched partner system (an ancilla) and maximising over entangled inputs. Aharonov, Kitaev and Nisan put it forward in 1998 for comparing noisy quantum circuits, because it behaves well when operations are combined in parallel and in sequence. Half the diamond norm of the difference between an actual and an ideal gate is often called the gate's error rate. It can differ enormously from the average error measured by randomized benchmarking, especially for coherent (unitary) errors.",
  technicalDefinition: "For a linear map Φ on operators of a d-dimensional system, ‖Φ‖◇ = sup over ancilla dimension and ρ of ‖(Φ ⊗ I)(ρ)‖₁, where ‖A‖₁ = tr√(A†A) is the trace norm; an ancilla of dimension d suffices. The diamond distance between channels E and F is ½‖E − F‖◇. Unlike the induced trace norm ‖Φ‖₁ = sup_ρ ‖Φ(ρ)‖₁, the diamond norm is stable, ‖Φ ⊗ I‖◇ = ‖Φ‖◇, and multiplicative under tensor products. Watrous (arXiv:0901.4709) showed it can be computed by a semidefinite program of polynomial size. For a channel with average gate infidelity r, Sanders et al. (arXiv:1501.04932) give (1 + 1/d)·r ≤ ½‖E − U‖◇ ≤ √(d(d + 1)r).",
  analogy: "Judging a lock not only by whether it holds when you push the door, but also by whether it holds when someone pushes from the other side at the same time. A lock that passes the first test can fail the second. The diamond norm always includes the second kind of test, which is why it is the measure used to guarantee that errors cannot conspire in a large computation.",
  useCases: [
    "Stating error thresholds in fault-tolerance proofs, which assume a worst-case error per gate",
    "Converting a randomized benchmarking result into a guaranteed worst-case error bound",
    "Comparing channels in a way that is stable under adding extra systems and composing gates",
    "Numerically computing the distance between a measured process and an ideal gate with a semidefinite program",
  ],
  relatedTerms: [
    { slug: "trace-distance", term: "Trace Distance" },
    { slug: "process-fidelity", term: "Process Fidelity" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "choi-matrix", term: "Choi Matrix" },
    { slug: "coherent-error", term: "Coherent Error" },
    { slug: "depolarizing-channel", term: "Depolarizing Channel" },
  ],
  misconceptions: [
    "The diamond norm is not just the largest trace distance over single-system inputs. That 'induced trace norm' can be smaller, and it is not stable when an ancilla is added.",
    "A 99.9% average gate fidelity does not guarantee a 0.1% worst-case error. Sanders et al.'s bound allows up to 7.75% for one qubit at that fidelity; coherent errors are what push it upward.",
    "The diamond norm is not impossible to compute. It is a semidefinite program, solvable efficiently in the dimension; it is just not directly measurable from a single experiment.",
    "For depolarizing (and more generally Pauli) noise, the worst-case and average errors are not far apart: the diamond distance is (d + 1)/d times the average infidelity, the lower end of the bound.",
  ],
  comparison: [
    "Diamond norm vs trace distance: trace distance compares two states; the diamond norm compares two operations by their worst output trace distance, with an ancilla allowed.",
    "Diamond distance vs average gate infidelity: diamond distance is a worst case over inputs; average infidelity, measured by RB, is an average. For coherent errors they scale differently, linear in the angle vs quadratic.",
    "Diamond norm vs process fidelity: process (entanglement) fidelity is an overlap computed from the Choi state and is easier to calculate; Gilchrist et al. note it lacks a worst-case interpretation.",
    "Diamond norm vs induced trace norm: the induced norm omits the ancilla. Aharonov–Kitaev–Nisan's transpose example shows it can underestimate distinguishability by a factor of two or more.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced for circuits", value: "Aharonov, Kitaev, Nisan, quant-ph/9806029 (1998)" },
    { label: "Definition", value: "‖Φ‖◇ = sup ‖(Φ ⊗ I)(ρ)‖₁ over inputs ρ on system ⊗ ancilla" },
    { label: "Computable by", value: "A semidefinite program of polynomial size (Watrous, arXiv:0901.4709)" },
    { label: "Bound from fidelity", value: "(1 + 1/d)·r ≤ ½‖E − U‖◇ ≤ √(d(d + 1)r) (Sanders et al.)" },
    { label: "Example gap", value: "At 99% fidelity: one-qubit error rate guaranteed only below 25%, two-qubit below 45%" },
  ],
  article: [
    {
      h: "Why the ancilla matters",
      p: [
        "Aharonov, Kitaev and Nisan wanted a distance between quantum operations that would let errors in a circuit simply add up. The natural candidate, the largest trace norm of Φ(ρ) over inputs ρ, fails because tensoring with the identity can increase it. Their example is the transpose map T. On a single qubit, transposing a density matrix keeps its eigenvalues, so T never increases the trace norm. But apply T to one half of a Bell state: the result, the 'partial transpose', has eigenvalues −½, ½, ½, ½ and trace norm 2.",
        "A gate in a real computation always acts on qubits that are entangled with others, so a distance that ignores the ancilla can miss the damage an error does. The diamond norm takes the supremum over inputs on the system plus an ancilla. It is then unchanged by further tensoring with identity, and the distance between two circuits is at most the sum of the distances between corresponding gates, which is exactly what a fault-tolerance proof needs.",
      ],
      formula: ["‖Φ‖◇ = sup_ρ ‖(Φ ⊗ I_d)(ρ)‖₁", "½‖E₂∘E₁ − U₂∘U₁‖◇ ≤ ½‖E₁ − U₁‖◇ + ½‖E₂ − U₂‖◇"],
    },
    {
      h: "Computing it",
      p: [
        "Because of the supremum the definition looks hard to evaluate, but Watrous showed that the completely bounded trace norm, which is the diamond norm, can be written as a semidefinite program of polynomial size in the dimension. In practice one builds the Choi matrix of E − U, solves the SDP numerically, and reads off the value. For simple channels there are closed forms: for a qubit rotated by an unwanted angle θ the diamond distance is sin(θ/2), and for depolarizing noise with probability p it is 3p/4.",
      ],
    },
    {
      h: "Average versus worst case",
      p: [
        "Randomized benchmarking measures the average gate infidelity r, but threshold theorems assume a bound on the worst-case error. Sanders, Wallman and Sanders turned a reported average fidelity into bounds on the diamond-distance error rate η. The lower bound (1 + 1/d)r is reached by Pauli noise; the upper bound √(d(d + 1)r) scales with the square root of r and is reached asymptotically. At 99% fidelity the upper bound is 25%, 45% and 85% for one, two and three qubits; at 99.9% it is 7.75%, 14.2% and 26.9%, while the lower bound is about 1% and 0.1%.",
        "Kueng, Long, Doherty and Flammia derived relations between average and worst-case error for several physical noise sources and concluded that coherent errors are what cause the enormous mismatch. This is why experiments now try to measure or suppress the coherent part of the error, not only the fidelity.",
      ],
      table: {
        head: ["Average fidelity", "1 qubit upper bound", "2 qubits", "3 qubits", "Lower bound"],
        rows: [
          ["99%", "25%", "45%", "85%", "≈1%"],
          ["99.9%", "7.75%", "14.2%", "26.9%", "≈0.1%"],
        ],
        caption: "Worst-case error rate allowed by an average fidelity, from Sanders et al., arXiv:1501.04932.",
      },
      formula: ["(1 + 1/d)(1 − F̄) ≤ η ≤ √(d(d + 1)(1 − F̄))"],
    },
  ],
  workedExamples: [
    {
      title: "The transpose counterexample",
      setup: "Apply the transpose to the second qubit of the Bell state (|00⟩ + |11⟩)/√2 and compute the trace norm.",
      steps: [
        "The density matrix has entries ½ at positions (00,00), (00,11), (11,00), (11,11).",
        "Partial transpose moves the off-diagonal ½ entries to positions (01,10) and (10,01).",
        "Eigenvalues: ½, ½, ½ and −½. Trace norm = sum of absolute values = 2.",
        "On a single qubit alone, transposing a density matrix gives trace norm 1.",
      ],
      result: "With an ancilla the transpose doubles the trace norm, so ‖T ⊗ I‖₁ ≥ 2 while ‖T‖₁ = 1. QuantumAtlas calculation reproducing the Aharonov–Kitaev–Nisan example.",
    },
    {
      title: "Depolarizing noise: the ancilla helps",
      setup: "Channel E(ρ) = 0.99ρ + 0.01·I/2 vs the identity. Compare the best distinguishing input without and with an ancilla.",
      steps: [
        "Without ancilla: for a pure input, E(ρ) − ρ = 0.01(I/2 − ρ), with eigenvalues ±0.005, so trace distance 0.005.",
        "With an ancilla, using a Bell state: the output differs from the Bell state by 0.01·(I/4 − Bell), with eigenvalues −0.0075 and 0.0025 (three times), so trace distance 0.0075 = 3p/4.",
        "Average infidelity r = p/2 = 0.005, and (1 + 1/2)·0.005 = 0.0075.",
      ],
      result: "For depolarizing noise the diamond distance 0.0075 sits exactly on the lower Sanders bound, and an entangled input distinguishes better than any single-qubit input. QuantumAtlas calculation.",
    },
    {
      title: "Coherent error: average and worst case diverge",
      setup: "An unwanted Z rotation by θ = 0.02 rad. Compare average infidelity and diamond distance.",
      steps: [
        "Average infidelity r = (2/3)sin²(θ/2) = (2/3)(0.01)² = 6.67 × 10⁻⁵.",
        "Diamond distance η = sin(θ/2) = 0.0099998 ≈ 0.01.",
        "Sanders bounds: lower (3/2)r = 1.0 × 10⁻⁴; upper √(6r) = 0.020.",
        "Ratio η/r ≈ 150.",
      ],
      result: "A gate reporting 99.993% fidelity can have a worst-case error of 1%, 150 times the average infidelity. QuantumAtlas calculation; the rotation angle is illustrative.",
    },
  ],
  practice: [
    { q: "Why is an ancilla included in the definition of the diamond norm?", a: "Because some maps, like the transpose, look harmless on single-system inputs but act very differently on entangled inputs; the ancilla makes the norm stable under tensoring and composition." },
    { q: "Using Sanders et al.'s bound, what worst-case error is guaranteed for a single-qubit gate with r = 10⁻⁴?", a: "Between (3/2)·10⁻⁴ = 1.5 × 10⁻⁴ and √(6 × 10⁻⁴) ≈ 0.0245." },
    { q: "Which type of noise makes the diamond distance close to (d + 1)r/d?", a: "Pauli (including depolarizing) noise." },
    { q: "How does the diamond distance of a small unitary error scale with the rotation angle θ?", a: "Linearly, as sin(θ/2) ≈ θ/2, whereas average infidelity scales as θ²." },
    { q: "Can the diamond norm be computed efficiently?", a: "Yes. Watrous showed it is a semidefinite program of polynomial size in the system's dimension." },
  ],
  tryIt: [
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "What RB does not tell you (guide)", href: "/randomized-benchmarking-lab/what-rb-does-not-tell-you" },
  ],
  sources: [
    { label: "D. Aharonov, A. Kitaev, N. Nisan, “Quantum Circuits with Mixed States”, arXiv:quant-ph/9806029", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the instability of the induced trace norm, the transpose counterexample and the stabilized (diamond) norm.", href: "https://arxiv.org/abs/quant-ph/9806029" },
    { label: "J. Watrous, “Semidefinite programs for completely bounded norms”, arXiv:0901.4709", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the polynomial-size SDP for the diamond norm.", href: "https://arxiv.org/abs/0901.4709" },
    { label: "Y. R. Sanders, J. J. Wallman, B. C. Sanders, “Bounding quantum gate error rate based on reported average fidelity”, arXiv:1501.04932", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the error-rate definition, the lower and upper bounds and the 99% / 99.9% table.", href: "https://arxiv.org/abs/1501.04932" },
    { label: "R. Kueng, D. M. Long, A. C. Doherty, S. T. Flammia, “Comparing Experiments to the Fault-Tolerance Threshold”, arXiv:1510.05653", note: "arXiv abstract page opened 9 December 2026. Source of the statement that coherent errors cause the large average vs worst-case mismatch.", href: "https://arxiv.org/abs/1510.05653" },
    { label: "QuantumAtlas calculation", note: "Partial transpose eigenvalues, depolarizing and rotation distances and bounds computed with NumPy on 9 December 2026; the noise strengths are illustrative." },
  ],
};
