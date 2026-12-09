import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const qubitization: DictionaryTerm = {
  slug: "qubitization",
  term: "Qubitization",
  shortDefinition: "A technique by Low and Chuang (2016) that turns a block-encoding of a Hamiltonian H into a walk operator whose eigenvalues are e^{±i arccos(E/λ)} for each energy E of H. Each eigenvalue lives in its own two-dimensional subspace, like a single qubit. Combined with quantum signal processing it simulates e^{−iHt} with O(t + log(1/ε)) queries, which is optimal.",
  category: "Complexity & Theory",
  definition: "Suppose a circuit U holds H/λ in its top-left block, with ancilla qubits marking the block. Applying U once gives H/λ only when the ancillas come back to their starting state; otherwise the run leaks out of the block. Qubitization closes the leak. It adds a reflection about the ancilla starting state, so that the combined operator W = R · U keeps every eigenvector of H inside a small two-dimensional subspace. Inside that subspace W acts as a rotation by the angle arccos(E/λ), where E is the eigenvalue. So W is a quantum walk whose eigenphases encode the spectrum of H exactly, with no Trotter error. Two things can be done with it. Phase estimation on W reads off arccos(E/λ) and hence E, which is how the 2018 chemistry and Hubbard-model estimates of Babbush et al. were built. Or, interleaving W with single-qubit rotations (quantum signal processing) converts the angle into any well-behaved function, including e^{−iEt}, which gives Hamiltonian simulation. The name comes from the fact that each eigenvalue gets its own invariant qubit-like subspace.",
  technicalDefinition: "Low and Chuang (arXiv:1610.06546) take H = (⟨G| ⊗ I)U(|G⟩ ⊗ I) with a Hermitian unitary oracle U and a state |G⟩ = G|0⟩ on a ancilla qubits. If U is not Hermitian, a controlled version is used to make it so. For each eigenvector |λ_k⟩ of H with eigenvalue λ_k (normalised so |λ_k| ≤ 1), the states |G⟩|λ_k⟩ and U|G⟩|λ_k⟩ span a two-dimensional subspace invariant under the iterate W = (2|G⟩⟨G| ⊗ I − I)U, on which W acts as a rotation with eigenvalues e^{±i arccos λ_k}. Their Theorem 1: e^{−iHt} can be simulated to error ε with at most ⌈log₂ N⌉ + ⌈log₂ d⌉ + 2 qubits, Θ(Q) queries to controlled G and U, and O(Q log d) other two-qubit gates, where Q = min{q : ε ≥ 4|t|^q/(2^q q!)} = O(t + log(1/ε)). In Babbush et al. (arXiv:1805.03662), the walk W = R_L · SELECT built from LCU oracles has eigenvalues e^{±i arccos(E_k/λ)}, with λ the sum of absolute Hamiltonian coefficients, and phase estimation on it costs O(λ/ε) queries.",
  analogy: "A spinning top for each energy level. Qubitization arranges the circuit so that every eigenstate of H gets its own private top, spinning at an angle set by its energy. Phase estimation measures how fast a top spins; quantum signal processing nudges the tops to turn their spin angles into whatever function you need.",
  useCases: [
    "Phase estimation of molecular and Hubbard-model energies without Trotter error",
    "Optimal-query Hamiltonian simulation when H is given as a block-encoding",
    "Simulating evolution under a density matrix used as a Hamiltonian",
    "The structural core of quantum singular value transformation",
  ],
  relatedTerms: [
    { slug: "block-encoding", term: "Block Encoding" },
    { slug: "hamiltonian-simulation", term: "Hamiltonian Simulation" },
    { slug: "quantum-phase-estimation", term: "Quantum Phase Estimation" },
    { slug: "quantum-chemistry-simulation", term: "Quantum Chemistry Simulation" },
    { slug: "amplitude-amplification", term: "Amplitude Amplification" },
    { slug: "controlled-unitary", term: "Controlled Unitary" },
    { slug: "ancilla-qubit", term: "Ancilla Qubit" },
  ],
  misconceptions: [
    "The walk operator W does not equal e^{−iHt}. Its eigenphases are arccos(E/λ), a different function of the energy; quantum signal processing is needed to turn them into e^{−iEt}. For phase estimation the arccos form is enough, since E = λ cos θ.",
    "Qubitization does not need small time steps. There is no Trotter error; the only approximations are in synthesising rotations and in the polynomial used by signal processing.",
    "Each eigenvalue appears twice in W, as +arccos and −arccos. Babbush et al. note the second set and set it aside; it carries the same information.",
    "Optimal queries do not mean cheap circuits. The cost per query, set by the SELECT and PREPARE oracles, and the size of λ decide the real gate count.",
  ],
  comparison: [
    "Qubitization vs Trotterization: qubitization costs O(λt + log(1/ε)) block-encoding queries with ancillas; Trotter needs no ancillas but its step count grows as a power of 1/ε.",
    "Qubitization vs quantum signal processing: qubitization builds the walk with the two-dimensional invariant subspaces; QSP is the sequence of single-qubit rotations that turns the walk's angle into a desired function.",
    "Qubitization vs quantum singular value transformation: QSVT generalises the same idea from eigenvalues of Hermitian H to singular values of any block-encoded matrix.",
    "Phase estimation on W vs on e^{−iHτ}: both give the spectrum; Babbush et al. note that W can be built exactly, up to rotation synthesis, while e^{−iHτ} must be approximated.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced", value: "Low and Chuang, arXiv:1610.06546 (2016)" },
    { label: "Query complexity", value: "O(t + log(1/ε)), optimal in all parameters" },
    { label: "Extra qubits", value: "At most two beyond the block-encoding's ancillas" },
    { label: "Walk eigenphases", value: "±arccos(E_k/λ) for each eigenvalue E_k" },
    { label: "Chemistry use", value: "Babbush et al. 2018: phase estimation in O(λ/ε) queries, T complexity O(N + log 1/ε) per query" },
  ],
  article: [
    {
      h: "Why each eigenvalue gets a qubit",
      p: [
        "Take a block-encoding U of H/λ with ancilla state |G⟩, and an eigenvector |ψ_k⟩ of H with eigenvalue E_k. Applying U to |G⟩|ψ_k⟩ gives (E_k/λ)|G⟩|ψ_k⟩ plus a remainder orthogonal to |G⟩. Call the normalised remainder |⊥_k⟩. Low and Chuang's key result is that, once U is made Hermitian (squaring to the identity), the pair {|G⟩|ψ_k⟩, |⊥_k⟩} is closed under U and under the reflection R = 2|G⟩⟨G| − I on the ancillas.",
        "Inside that pair, U is a reflection with diagonal entries E_k/λ and −E_k/λ, and R is a reflection about the first vector. A product of two reflections is a rotation, with angle twice the angle between their axes. Here the rotation angle is θ_k = arccos(E_k/λ), so W = R · U has eigenvalues e^{±iθ_k} on each two-dimensional subspace.",
        "Because the subspaces for different k are orthogonal and each is two-dimensional, the whole operator splits into independent 2 × 2 blocks, one per eigenvalue of H. Each block behaves like a single qubit rotated by its own angle. That is the sense of the name in the abstract: it embeds H in an invariant SU(2) subspace.",
      ],
      formula: [
        "U (|G⟩|ψ_k⟩) = (E_k/λ) |G⟩|ψ_k⟩ + √(1 − E_k²/λ²) |⊥_k⟩",
        "W = (2|G⟩⟨G| ⊗ I − I) · U",
        "W restricted to span{|G⟩|ψ_k⟩, |⊥_k⟩} has eigenvalues e^{±i arccos(E_k/λ)}",
      ],
    },
    {
      h: "From the walk to simulation and phase estimation",
      p: [
        "Powers of W rotate each subspace by multiples of θ_k, so a sequence of q uses of W interleaved with single-qubit phase rotations on one extra ancilla can produce degree-q polynomials in cos θ_k = E_k/λ. This is quantum signal processing. Choosing the polynomial to approximate e^{−iλt cos θ} yields e^{−iHt}. Low and Chuang's Theorem 1 gives the number of queries needed: the smallest q with ε ≥ 4|t|^q/(2^q q!), which is O(t + log(1/ε)), and they show the procedure is optimal using oracles for Childs's quantum walk.",
        "For energies, no polynomial is needed. Phase estimation on W directly returns an estimate of θ_k, and E_k = λ cos θ_k. Babbush, Gidney, Berry, Wiebe, McClean, Paler, Fowler and Neven (arXiv:1805.03662) built SELECT and PREPARE circuits for the Hubbard model and for electronic structure in a basis that diagonalises the Coulomb operator, with T complexity O(N + log(1/ε)) per walk step, N being the number of orbitals. Phase estimation then needs O(λ/ε) steps.",
        "The paper estimates that fault-tolerant phase estimation on classically interesting Hubbard and chemistry instances would need about a million physical superconducting qubits in the surface code, at two-qubit error rates of about one in a thousand, running for hours. For jellium at chemical accuracy (0.0016 Hartree), it reports roughly 2 × 10⁷ T gates for 54 orbitals, 2 × 10⁸ for 128 and about 10⁹ for 250.",
      ],
      table: {
        head: ["Jellium orbitals", "Approximate T gates (Babbush et al.)"],
        rows: [
          ["54", "about 2 × 10⁷"],
          ["128", "about 2 × 10⁸"],
          ["250", "about 1 × 10⁹"],
        ],
        caption: "Babbush et al., arXiv:1805.03662, jellium discussion, target accuracy 0.0016 Hartree.",
      },
    },
    {
      h: "What qubitization covers",
      p: [
        "Low and Chuang's abstract says the method subsumes the earlier d-sparse and linear-combination-of-unitaries input models, gives significant improvements in space and gate complexity, including a quadratic speed-up for precision simulations, and motivates new cases such as Hamiltonians that are density matrices.",
        "The construction then became the structural core of quantum singular value transformation (Gilyén, Su, Low and Wiebe, arXiv:1806.01838), which applies the same two-dimensional decomposition to the singular values of any block-encoded matrix. Matrix inversion, amplitude amplification and Hamiltonian simulation all appear there as polynomial transformations.",
        "In practice the cost is dominated by λ and by the per-query cost of SELECT and PREPARE. Childs, Su, Tran, Wiebe and Zhu (arXiv:1912.08854) report that for k-local Hamiltonians a tight product-formula analysis is faster than Low and Chuang's qubitization algorithm, so qubitization is not automatically the cheapest choice. QuantumAtlas note: it is strongest when high precision is needed, as in phase estimation for chemistry.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Walk eigenphases for a one-qubit Hamiltonian",
      setup: "H = 0.5Z + 0.3X, block-encoded by LCU with one ancilla, λ = 0.8. U = PREPARE† · SELECT · PREPARE is a 4 × 4 Hermitian unitary. R = (2|0⟩⟨0| − I) ⊗ I. W = R · U.",
      steps: [
        "Eigenvalues of H: ±√(0.5² + 0.3²) = ±0.5831.",
        "Predicted angles: arccos(0.5831/0.8) = 0.7541 rad and arccos(−0.5831/0.8) = 2.3875 rad.",
        "NumPy eigenphases of W: −2.3875, −0.7541, 0.7541, 2.3875 rad. Each predicted angle appears with both signs.",
        "Recover the energies: 0.8 × cos(0.754128) = 0.58310 and 0.8 × cos(2.387465) = −0.58310.",
        "The match holds to six decimal places, with no time step or Trotter error involved.",
      ],
      result: "The walk operator encodes the spectrum exactly as ±arccos(E/λ). QuantumAtlas calculation.",
    },
    {
      title: "Query count from Theorem 1",
      setup: "Low and Chuang's Theorem 1: Q is the smallest q with ε ≥ 4|t|^q/(2^q q!), for normalised H. Evaluate Q for several t and ε.",
      steps: [
        "t = 10: Q = 19, 24, 28, 32 for ε = 10⁻³, 10⁻⁶, 10⁻⁹, 10⁻¹².",
        "t = 100: Q = 141, 148, 154, 160.",
        "t = 1,000: Q = 1,363, 1,370, 1,377, 1,384.",
        "At large t, Q ≈ e·t/2 (e·1000/2 ≈ 1,359), so the time part is linear.",
        "Each factor of 1,000 in precision adds only about 7 queries at t = 1,000. Time and precision costs add rather than multiply.",
      ],
      result: "This is the additive O(t + log(1/ε)) behaviour that makes qubitization optimal. QuantumAtlas calculation from the paper's formula.",
    },
    {
      title: "Phase estimation precision and λ",
      setup: "Illustrative example: a Hamiltonian written as a sum of Pauli strings with λ = 100 Hartree (sum of absolute coefficients). Target energy precision ε = 0.0016 Hartree, chemical accuracy as used by Babbush et al.",
      steps: [
        "Phase estimation on W needs on the order of λ/ε walk steps: 100/0.0016 = 62,500.",
        "If λ could be reduced to 25 Hartree by a better decomposition, the count drops to 15,625, a factor of 4.",
        "If each step costs about 10³ T gates (illustrative), the totals are 6.3 × 10⁷ and 1.6 × 10⁷ T gates.",
        "Halving ε doubles the step count; λ and ε enter only as their ratio.",
      ],
      result: "Reducing λ is worth as much as relaxing the precision target. QuantumAtlas calculation with illustrative values.",
    },
  ],
  practice: [
    {
      q: "A Hamiltonian has λ = 2 and an eigenvalue E = 1. What eigenphases does the qubitization walk have for it?",
      a: "±arccos(1/2) = ±π/3 ≈ ±1.047 rad.",
    },
    {
      q: "Why are there two eigenphases per eigenvalue?",
      a: "W acts as a rotation on a two-dimensional subspace for each eigenvalue, and a rotation by θ has eigenvalues e^{iθ} and e^{−iθ}.",
    },
    {
      q: "Using Theorem 1, roughly how many queries are needed for t = 100 and ε = 10⁻⁶?",
      a: "148 queries, about e·100/2 ≈ 136 plus a small precision overhead.",
    },
    {
      q: "Phase estimation on W returns θ = 1.2 rad with λ = 5. What energy does this indicate?",
      a: "E = 5 cos(1.2) ≈ 5 × 0.3624 = 1.81.",
    },
    {
      q: "Name one case where a product formula can beat qubitization.",
      a: "k-local Hamiltonians, according to Childs, Su, Tran, Wiebe and Zhu (arXiv:1912.08854), where a tight commutator bound gives a faster simulation than Low and Chuang's qubitization algorithm.",
    },
  ],
  tryIt: [
    { label: "Quantum signal processing (algorithm page)", href: "/algorithms/quantum-signal-processing" },
    { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    { label: "Dictionary: block encoding", href: "/dictionary/block-encoding" },
  ],
  sources: [
    {
      label: "Low and Chuang, Hamiltonian simulation by qubitization, arXiv:1610.06546",
      note: "arXiv abstract page and PDF opened 9 December 2026. Input model, O(t + log(1/ε)) complexity, two ancillas, SU(2) subspaces, Theorem 1 and its query formula.",
      href: "https://arxiv.org/abs/1610.06546",
    },
    {
      label: "Babbush, Gidney, Berry, Wiebe, McClean, Paler, Fowler and Neven, Encoding electronic spectra in quantum circuits with linear T complexity, arXiv:1805.03662",
      note: "arXiv abstract page and PDF opened 9 December 2026. Walk operator W = R_L · SELECT, eigenphases ±arccos(E_k/λ), O(λ/ε) cost, T complexity, million-qubit estimate and jellium T counts.",
      href: "https://arxiv.org/abs/1805.03662",
    },
    {
      label: "Low and Chuang, Optimal Hamiltonian simulation by quantum signal processing, arXiv:1606.02685",
      note: "arXiv abstract page and PDF opened 9 December 2026. The three-step signal processing method.",
      href: "https://arxiv.org/abs/1606.02685",
    },
    {
      label: "Gilyén, Su, Low and Wiebe, Quantum singular value transformation and beyond, arXiv:1806.01838",
      note: "arXiv abstract page and PDF opened 9 December 2026. Generalisation to singular values of block-encoded matrices.",
      href: "https://arxiv.org/abs/1806.01838",
    },
    {
      label: "Childs, Su, Tran, Wiebe and Zhu, A theory of Trotter error, arXiv:1912.08854",
      note: "arXiv abstract page and PDF opened 9 December 2026. Product formulas faster than qubitization for k-local Hamiltonians.",
      href: "https://arxiv.org/abs/1912.08854",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Walk eigenphases for 0.5Z + 0.3X, query counts from Theorem 1, and the λ/ε arithmetic, computed with NumPy on 9 December 2026.",
    },
  ],
};
