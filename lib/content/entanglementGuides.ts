export const ENTMEAS_REVIEWED = "December 2026";

export type ESection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "family" | "pure" | "ppt" | "noise";
};

export type EntGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ESection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "W. K. Wootters, “Entanglement of formation of an arbitrary state of two qubits” (1998)", note: "Concurrence and the closed formula for entanglement of formation of two qubits. Cited from memory." },
  { label: "A. Peres, “Separability criterion for density matrices” (1996), and M. Horodecki, P. Horodecki and R. Horodecki, “Separability of mixed states: necessary and sufficient conditions” (1996)", note: "The partial transpose test, and its sufficiency for two qubits. Cited from memory." },
  { label: "G. Vidal and R. F. Werner, “Computable measure of entanglement” (2002)", note: "Negativity and log-negativity. Cited from memory." },
  { label: "R. Horodecki, P. Horodecki and M. Horodecki, “Violating Bell inequality by mixed spin-1/2 states: necessary and sufficient condition” (1995)", note: "The largest CHSH value of a two-qubit state from its correlation matrix. Cited from memory." },
  { label: "R. F. Werner, “Quantum states with Einstein-Podolsky-Rosen correlations admitting a hidden-variable model” (1989)", note: "Entangled states that do not violate Bell inequalities. Cited from memory." },
  { label: "R. Horodecki, P. Horodecki, M. Horodecki and K. Horodecki, “Quantum entanglement,” Reviews of Modern Physics (2009)", note: "A broad review of the measures covered here. Cited from memory." },
];

const DEMO = `import numpy as np

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)

def pure(v):
    v = np.array(v, dtype=complex)
    return np.outer(v, v.conj())

bell = pure(np.array([1, 0, 0, 1]) / np.sqrt(2))

def werner(p):
    return p * bell + (1 - p) * np.eye(4) / 4

def concurrence(r):
    yy = np.kron(Y, Y)
    rt = yy @ r.conj() @ yy
    lam = np.sort(np.sqrt(np.abs(np.linalg.eigvals(r @ rt))))[::-1]
    return max(0.0, lam[0] - lam[1] - lam[2] - lam[3])

def partial_transpose(r):
    return r.reshape(2, 2, 2, 2).transpose(0, 3, 2, 1).reshape(4, 4)

def negativity(r):
    w = np.linalg.eigvalsh(partial_transpose(r))
    return float(-w[w < 0].sum()) + 0.0

def max_chsh(r):
    P = [X, Y, Z]
    T = np.array([[np.real(np.trace(r @ np.kron(a, b))) for b in P] for a in P])
    u = np.sort(np.linalg.eigvalsh(T.T @ T))[::-1]
    return 2 * np.sqrt(u[0] + u[1])

for p in (1.0, 0.8, 0.5, 1 / 3):
    r = werner(p)
    print(f"p={p:.4f}  C={concurrence(r):.4f}  N={negativity(r):.4f}  CHSH max={max_chsh(r):.4f}")

t = np.radians(30)
psi = pure([np.cos(t), 0, 0, np.sin(t)])
ra = np.trace(psi.reshape(2, 2, 2, 2), axis1=1, axis2=3)
w = np.linalg.eigvalsh(ra)
print("30 degrees: Schmidt weights", np.round(w, 4), "entropy", round(float(-(w * np.log2(w)).sum()), 4))
`;

export const guides: EntGuide[] = [
  {
    slug: "what-is-entanglement-and-how-to-measure-it",
    title: "What is entanglement, and how is it measured?",
    summary: "A state of two systems is entangled if it cannot be written as a mixture of product states. This guide defines that, says why one number is not enough, and lists the measures the lab computes.",
    minutes: 8,
    sections: [
      {
        h: "Separable and entangled",
        p: [
          "A pure two-qubit state is a product state if it can be written as a state of the first qubit times a state of the second. Otherwise it is entangled. For a mixed state the definition has to allow for classical mixing: a state is separable if it is a probabilistic mixture of product states, and entangled if it is not. A separable state can have classical correlations, such as two coins that are always found to agree, without any entanglement.",
          "Deciding whether a general mixed state is separable is hard in large systems. For two qubits there is a clean test, covered in the PPT guide.",
        ],
      },
      {
        h: "Why more than one measure",
        p: [
          "People want to say how much entanglement a state has. No single number serves every purpose, because entanglement is a resource for several different tasks and the tasks rank states differently. The lab computes four numbers for any two-qubit state, each answering a different question.",
        ],
        list: [
          "Concurrence, from 0 to 1. It is the building block for the two-qubit formulas.",
          "Entanglement of formation, in bits. The least average entanglement of the pure states needed to build the state.",
          "Negativity. How negative the partial transpose is. It is easy to compute for any size of system.",
          "The largest CHSH value. Not an entanglement measure in the strict sense, but it shows whether the correlations can violate a Bell inequality.",
        ],
        table: "family",
      },
      {
        h: "Properties a measure should have",
        list: [
          "It is zero for separable states.",
          "It does not increase under local operations on each side, assisted by classical communication. As I recall, this property is what makes a quantity a monotone, and it is the standard requirement.",
          "It is the same for states related by local unitaries, which only change the basis on each side.",
        ],
        p: ["The lab checks the first property for its examples. It does not test monotonicity, which I state from the literature."],
        callout: "Entanglement is correlation that no mixture of product states can produce. Several measures exist, and they agree on the extremes but can rank mixed states differently.",
      },
    ],
    tryIt: [
      { label: "Lab, Two-qubit states tab: pick a family and move the slider", href: "/entanglement-measures-lab" },
      { label: "Density Matrix Lab", href: "/density-matrix-lab" },
      { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    ],
    faq: [
      { q: "Is a correlated state always entangled?", a: "No. Classical correlations can be produced by mixing product states, which gives a separable state." },
      { q: "Does entangled mean it violates a Bell inequality?", a: "No. The table shows entangled states whose largest CHSH value is below 2." },
      { q: "Can a measure be negative?", a: "The measures here are zero or positive. Negativity is defined from the negative eigenvalues but is reported as a positive number." },
    ],
    related: ["pure-states-schmidt-decomposition-and-entropy", "negativity-and-the-ppt-criterion", "entanglement-and-bell-inequality-violation"],
  },
  {
    slug: "pure-states-schmidt-decomposition-and-entropy",
    title: "Pure states: Schmidt decomposition and entropy",
    summary: "Every pure two-qubit state can be written with at most two terms. The weights give the entropy of entanglement. The lab checks this for the family cos θ |00⟩ + sin θ |11⟩.",
    minutes: 8,
    sections: [
      {
        h: "The Schmidt form",
        p: [
          "Any pure state of two qubits can be written, after a choice of basis on each side, as cos θ |00⟩ + sin θ |11⟩ with θ between 0 and 45 degrees. This is the Schmidt decomposition. The numbers cos²θ and sin²θ are the Schmidt weights, and they are the eigenvalues of the reduced state of either qubit. One term means a product state. Two terms mean entanglement.",
          "So the lab’s one-parameter family covers every pure two-qubit state up to local basis changes. The Density Matrix Lab explains the reduced state.",
        ],
        formula: ["|ψ⟩ = cos θ |00⟩ + sin θ |11⟩,        weights cos²θ, sin²θ"],
      },
      {
        h: "Entropy of entanglement",
        p: [
          "For a pure state, the entropy of entanglement is the von Neumann entropy of the reduced state, which is the binary entropy of the Schmidt weight: h(cos²θ), where h(x) = −x log₂ x − (1 − x) log₂(1 − x). It is 0 for a product state and 1 bit for the maximally entangled state at 45 degrees. The table gives 0.1952 at 10 degrees, 0.5206 at 20, 0.8113 at 30 and 1 at 45. The values at 10 and 30 degrees match a NumPy computation.",
          "The meaning, as I recall from the literature, is asymptotic: many copies of the state can be converted to and from Bell pairs at a rate given by this entropy, with local operations and classical communication. I state this from memory and the lab does not test it.",
        ],
        table: "pure",
      },
      {
        h: "Other measures for pure states",
        list: [
          "Concurrence is sin 2θ, so 0.3420 at 10 degrees and 0.8660 at 30 degrees.",
          "Negativity is sin θ cos θ, half the concurrence.",
          "Entanglement of formation equals the entropy of entanglement, which the lab confirms numerically.",
        ],
        p: ["The measures are all functions of θ and agree on which states are more entangled for pure states. They give different shapes: the entropy rises quickly at small angles, since at 10 degrees it is already 0.195 while the concurrence is 0.342."],
      },
      {
        h: "Limits",
        list: [
          "Two qubits only. For three qubits there is no Schmidt form with a single sum, and the picture changes, which the GHZ and W states show.",
          "Mixed states need the other measures, because the reduced state of a mixed state can be mixed even without entanglement.",
        ],
        callout: "A pure two-qubit state has Schmidt weights cos²θ and sin²θ. Its entropy of entanglement is the binary entropy of that weight, and its concurrence is sin 2θ.",
      },
    ],
    tryIt: [
      { label: "Lab, Pure states and Schmidt tab: sweep the angle and watch the three curves", href: "/entanglement-measures-lab" },
      { label: "Dictionary: Partial trace", href: "/dictionary/partial-trace" },
    ],
    faq: [
      { q: "Why is the maximum 1 bit for two qubits?", a: "The reduced state of a qubit has at most two eigenvalues, so its entropy is at most 1 bit." },
      { q: "Is the Schmidt form unique?", a: "The weights are unique. The bases are fixed up to freedom when weights coincide." },
      { q: "Does a larger angle past 45 degrees add anything?", a: "No. It swaps the roles of the two terms, giving the same weights." },
    ],
    related: ["what-is-entanglement-and-how-to-measure-it", "concurrence-and-entanglement-of-formation", "entanglement-and-bell-inequality-violation"],
  },
  {
    slug: "concurrence-and-entanglement-of-formation",
    title: "Concurrence and entanglement of formation",
    summary: "Wootters gave a closed formula for the entanglement of formation of two qubits through the concurrence. This guide states it, runs it on examples and checks it against NumPy.",
    minutes: 9,
    sections: [
      {
        h: "The formula",
        p: [
          "Take a two-qubit state ρ and form ρ̃ = (Y⊗Y) ρ* (Y⊗Y), the spin flip, where ρ* is the complex conjugate. The product ρ ρ̃ has four non-negative eigenvalues. Let λ1 ≥ λ2 ≥ λ3 ≥ λ4 be the square roots of them. The concurrence is C = max(0, λ1 − λ2 − λ3 − λ4). This is Wootters’ result as I recall it. The lab computes the eigenvalues of √ρ ρ̃ √ρ, which are the same.",
          "The entanglement of formation follows from C: EoF = h((1 + √(1 − C²))/2) in bits. It is the least average entropy of entanglement over all ways of writing the state as a mixture of pure states. The lab’s values match a NumPy implementation of the formula for the states in the table.",
        ],
        formula: ["C = max(0, λ1 − λ2 − λ3 − λ4),        EoF = h( (1 + √(1 − C²)) / 2 )"],
      },
      {
        h: "Examples",
        p: [
          "For the Bell state with white noise of weight p, C = max(0, (3p − 1)/2). At p = 0.8 this is 0.7, with EoF 0.5919, and at p = 0.5 it is 0.25, with EoF 0.1176. At p = 1/3 and below it is 0. The Bell state mixed with |00⟩ has C = p: at p = 0.5, C = 0.5 and EoF 0.3546. These match the formulas and NumPy.",
          "The EoF is not linear in C. It is small for small C, which is why a state with C = 0.25 has only 0.12 bits of formation entanglement.",
        ],
        table: "family",
      },
      {
        h: "What the numbers mean",
        list: [
          "EoF counts the pure-state entanglement needed to make the state, not what can be extracted from it. These differ for mixed states. As I recall, distillable entanglement is never larger than EoF. I do not compute it here.",
          "The formula is for two qubits. For larger systems there is no closed form that I know of.",
          "The maximum is 1 for a Bell state.",
        ],
        callout: "Concurrence is computed from the spin-flipped state, and EoF is the binary entropy of (1 + √(1 − C²))/2. Both are zero for separable states.",
      },
    ],
    tryIt: [
      { label: "Lab, Two-qubit states tab: Bell state with white noise, find where concurrence reaches zero", href: "/entanglement-measures-lab" },
      { label: "Guide: Run an entanglement calculation in code", href: "/entanglement-measures-lab/run-an-entanglement-calculation-in-code" },
    ],
    faq: [
      { q: "Why the spin flip?", a: "As I recall, it generalises the singlet-state overlap, and for a pure state it gives C = |⟨ψ|ψ̃⟩|." },
      { q: "Is C the same as the largest overlap with a Bell state?", a: "No. That is a different quantity, the fully entangled fraction." },
      { q: "Can the eigenvalues be negative?", a: "ρ ρ̃ has real non-negative eigenvalues in exact arithmetic. The lab clamps tiny negative rounding errors to zero." },
    ],
    related: ["pure-states-schmidt-decomposition-and-entropy", "negativity-and-the-ppt-criterion", "mixed-states-werner-and-bell-diagonal"],
  },
  {
    slug: "negativity-and-the-ppt-criterion",
    title: "Negativity and the PPT criterion",
    summary: "Transpose one qubit and look for a negative eigenvalue. For two qubits that is both necessary and sufficient. The lab does it for Bell-diagonal states where the answer is a one-line rule.",
    minutes: 8,
    sections: [
      {
        h: "The partial transpose",
        p: [
          "The partial transpose swaps the indices of one qubit in the density matrix. For a product state the result is a valid state. For a separable state also. For an entangled state the result can have a negative eigenvalue. The criterion, due to Peres, says that a negative eigenvalue implies entanglement. For two qubits, as I recall from Horodecki and colleagues, the converse holds as well, so a state is separable exactly when its partial transpose has no negative eigenvalue. The lab applies it as stated and cross-checks it with the concurrence: in every example the two agree.",
          "The same idea appeared in the channels lab: the transpose is not completely positive, and applying it to half of an entangled pair is what exposes the problem.",
        ],
      },
      {
        h: "Negativity",
        p: [
          "The negativity is the sum of the absolute values of the negative eigenvalues of the partial transpose. The log-negativity is log₂(2N + 1). For the Bell state N = 0.5 and the log-negativity is 1. Unlike the EoF, negativity needs only an eigenvalue computation and works for any size of system. In the examples here there is never more than one negative eigenvalue.",
        ],
        table: "ppt",
      },
      {
        h: "Bell-diagonal states",
        p: [
          "A state that is a mixture of the four Bell states with weights w_k has partial-transpose eigenvalues 1/2 − w_k. A pure Bell state gives −0.5, 0.5, 0.5, 0.5 as in the table. Weights 0.7, 0.1, 0.1, 0.1 give −0.2, 0.4, 0.4, 0.4. So the state is entangled exactly when the largest weight exceeds 1/2, with negativity max w − 1/2 and concurrence 2 max w − 1. For weights 0.7, 0.1, 0.1, 0.1 these are 0.2 and 0.4, which the lab confirms. An equal mix of two Bell states has weight exactly 1/2 and is on the boundary, which is separable.",
        ],
      },
      {
        h: "Beyond two qubits",
        list: [
          "In larger systems a state can be entangled and still have a positive partial transpose. As I recall, these are called bound entangled states, since no entanglement can be distilled from them. The lab does not cover them.",
          "A negative eigenvalue still proves entanglement in any dimension. Only the converse fails.",
        ],
        callout: "Partial transpose has a negative eigenvalue exactly when a two-qubit state is entangled. For a Bell-diagonal state this means one weight above 1/2.",
      },
    ],
    tryIt: [
      { label: "Lab, PPT test tab: raise Φ+ weight past 0.5 and watch the eigenvalue cross zero", href: "/entanglement-measures-lab" },
      { label: "Quantum Channels Lab: the transpose and complete positivity", href: "/quantum-channels-lab/the-choi-matrix-and-complete-positivity" },
    ],
    faq: [
      { q: "Does it matter which qubit is transposed?", a: "No. The two partial transposes are transposes of each other and have the same eigenvalues." },
      { q: "Why is only one eigenvalue negative?", a: "For two qubits at most one eigenvalue of the partial transpose can be negative, as I recall from the literature; the lab’s examples show one." },
      { q: "Is negativity the same as concurrence?", a: "No. For pure states negativity is C/2. For mixed states they differ." },
    ],
    related: ["concurrence-and-entanglement-of-formation", "mixed-states-werner-and-bell-diagonal", "what-is-entanglement-and-how-to-measure-it"],
  },
  {
    slug: "mixed-states-werner-and-bell-diagonal",
    title: "Mixed states: Werner and Bell-diagonal families",
    summary: "Mixing a Bell state with noise shows how entanglement fades. The formulas for concurrence, negativity and the CHSH value are closed, so the lab can be checked by hand.",
    minutes: 8,
    sections: [
      {
        h: "Bell state with white noise",
        p: [
          "Take p times a Bell state plus 1 − p times the maximally mixed state. The concurrence is max(0, (3p − 1)/2), the negativity max(0, (3p − 1)/4) and the largest CHSH value 2√2 p. They match the lab and NumPy at p = 1, 0.8, 0.5, 1/3 and 0.2. So the state is entangled for p above 1/3, and violates CHSH for p above 1/√2, about 0.7071. That value is this page’s arithmetic from 2√2 p = 2.",
          "Between 1/3 and 0.7071 the state is entangled and has no CHSH violation, so the CHSH test cannot detect its entanglement. As I recall, Werner showed that such states also admit a local hidden-variable model for some measurements. I do not test that here.",
        ],
        formula: ["C = max(0, (3p − 1)/2),        N = max(0, (3p − 1)/4),        CHSH max = 2√2 p"],
        table: "family",
      },
      {
        h: "Bell state mixed with a product state",
        p: [
          "Mixing the Bell state with |00⟩ gives concurrence p and negativity p/2 for every p above 0, and the largest CHSH value 2√(1 + p²). At p = 0.5 that is 2.2361 and at p = 0.9 it is 2.6907, as the lab computes. This family is entangled for any p above 0 and violates CHSH for any p above 0. The difference from the white-noise family is that the noise here has a direction.",
        ],
      },
      {
        h: "A weak entangled state",
        p: [
          "Mixing the 30 degree pure state with white noise at weight 0.4 gives concurrence 0.0464, negativity 0.0232 and a largest CHSH value of 1.0583. The state is entangled by a small margin, and it is far from violating CHSH. The 0.7 weight gives concurrence 0.4562 and CHSH 1.8520, still below 2.",
        ],
      },
      {
        h: "Takeaways",
        list: [
          "Entanglement and Bell violation are different thresholds. The first is lower for these families.",
          "Mixing with different noise changes both thresholds, which the tabs show.",
          "Concurrence and negativity move together in these examples but are not proportional in general.",
        ],
        callout: "For Bell state with white noise, entangled above p = 1/3 and CHSH-violating above p = 1/√2. In between the state is entangled but passes the CHSH test.",
      },
    ],
    tryIt: [
      { label: "Lab, Two-qubit states tab: Bell state with white noise, p near 0.5", href: "/entanglement-measures-lab" },
      { label: "Lab, Two-qubit states tab: Bell state mixed with |00⟩", href: "/entanglement-measures-lab" },
    ],
    faq: [
      { q: "Why does white noise kill entanglement at 1/3?", a: "The smallest eigenvalue of the partial transpose is (1 − 3p)/4, which is negative exactly when p exceeds 1/3. This is this page’s arithmetic, and the lab shows the zero crossing." },
      { q: "Is the family above the Werner state?", a: "It is the two-qubit Werner state, in the common form with a Bell state. Conventions differ between papers." },
      { q: "Does the same hold for other Bell states?", a: "Yes, by symmetry. They differ by local operations." },
    ],
    related: ["negativity-and-the-ppt-criterion", "entanglement-and-bell-inequality-violation", "noise-and-entanglement-loss"],
  },
  {
    slug: "entanglement-and-bell-inequality-violation",
    title: "Entanglement and Bell inequality violation",
    summary: "The Horodecki criterion gives the largest CHSH value of any two-qubit state from its correlation matrix. This guide uses it to compare what entanglement and Bell violation each detect.",
    minutes: 9,
    sections: [
      {
        h: "The formula",
        p: [
          "Write the state’s correlations as T_ij = Tr(ρ σ_i ⊗ σ_j) for i and j among X, Y, Z. Let u1 and u2 be the two largest eigenvalues of TᵀT. The largest value of the CHSH expression over all measurement settings is 2√(u1 + u2). This is the Horodecki result as I recall it, and the lab uses it. For the Bell state T = diag(1, −1, 1), so u1 = u2 = 1 and the value is 2√2.",
          "A state can violate CHSH only if 2√(u1 + u2) exceeds 2, which means u1 + u2 above 1. The lab’s values match NumPy.",
        ],
        formula: ["max CHSH = 2 √(u1 + u2),        u1, u2 the two largest eigenvalues of TᵀT"],
      },
      {
        h: "Pure states",
        p: [
          "For cos θ |00⟩ + sin θ |11⟩ the value is 2√(1 + sin² 2θ). It is above 2 for every θ strictly between 0 and 90 degrees. So every entangled pure two-qubit state violates CHSH. At 10 degrees it is 2.1137, at 20 degrees 2.3775 and at 30 degrees 2.6458.",
        ],
        table: "pure",
      },
      {
        h: "Mixed states",
        p: [
          "For mixed states the two notions separate. A Bell-diagonal state with weights 0.7, 0.1, 0.1, 0.1 has concurrence 0.4 and the largest CHSH value 1.6971, so it is entangled and passes the CHSH test. The white-noise Bell state at p = 0.5 has CHSH 1.4142 with concurrence 0.25. The opposite never happens: a CHSH violation shows entanglement, because a separable state is local and obeys the inequality.",
        ],
      },
      {
        h: "What this does and does not say",
        list: [
          "Only the CHSH inequality is tested. Other Bell inequalities, or more settings, can in principle detect more. As I recall, Werner’s construction concerns states with a local model for all measurements, which this lab does not test.",
          "The calculation assumes perfect detectors and the quantum formulas. The Bell Inequality Lab deals with real experiments.",
          "Violation depends on the state only through T, not on the local bases chosen.",
        ],
        callout: "Largest CHSH value is 2√(u1 + u2). Every entangled pure state violates it, and a violation always implies entanglement, but mixed entangled states can sit below 2.",
      },
    ],
    tryIt: [
      { label: "Lab, Two-qubit states tab: compare the largest CHSH value with the verdict", href: "/entanglement-measures-lab" },
      { label: "CHSH and Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
      { label: "Entanglement Visualizer: Bell inequality and CHSH", href: "/entanglement-visualizer/bell-inequality-and-chsh" },
    ],
    faq: [
      { q: "Why does a violation imply entanglement?", a: "A separable state has a local hidden-variable description for these measurements, so its CHSH value cannot exceed 2." },
      { q: "Is 2√2 the maximum for any state?", a: "Yes, the Tsirelson bound, as I recall. The lab’s maximum is 2.8284." },
      { q: "Does the formula use the measurement angles?", a: "No. It gives the best value over all angles, so it is an upper bound on any particular test." },
    ],
    related: ["mixed-states-werner-and-bell-diagonal", "pure-states-schmidt-decomposition-and-entropy", "what-is-entanglement-and-how-to-measure-it"],
  },
  {
    slug: "noise-and-entanglement-loss",
    title: "Noise and entanglement loss",
    summary: "Send half of a Bell pair through a noisy channel and the entanglement drops. This guide gives closed forms for three channels, compares one-sided and two-sided noise, and finds where it reaches zero.",
    minutes: 8,
    sections: [
      {
        h: "Setting",
        p: [
          "Start from a Bell state and apply a channel to the second qubit, or to both. The lab applies the Kraus operators of the Quantum Channels Lab and reads the concurrence from the output state.",
        ],
        table: "noise",
      },
      {
        h: "Closed forms",
        list: [
          "Amplitude damping with decay chance γ: one side gives √(1 − γ), both sides give (1 − γ)². At γ = 0.5 these are 0.7071 and 0.25, and at γ = 0.2 they are 0.8944 and 0.64. They match NumPy.",
          "Phase damping with λ: one side gives √(1 − λ), both sides 1 − λ. At λ = 0.5 these are 0.7071 and 0.5.",
          "Depolarizing with p: one side gives 1 − 3p/2, so 0.55 at p = 0.3 and 0.25 at p = 0.5. Both sides leave a white-noise Bell state of weight (1 − p)², so the concurrence is (3(1 − p)² − 1)/2, which is 0.235 at p = 0.3.",
        ],
      },
      {
        h: "When it reaches zero",
        p: [
          "Amplitude and phase damping never reach zero for a parameter below 1 in these examples: the concurrence only shrinks. The depolarizing channel is different. On one side the concurrence reaches zero at p = 2/3. On both sides it reaches zero when (1 − p)² = 1/3, that is p = 1 − 1/√3, about 0.4226, which is this page’s arithmetic and agrees with the NumPy check. At p = 0.5 the lab shows 0 for both sides. So the entanglement disappears at a finite noise level, sometimes called sudden death in the literature. I use that name as I recall it.",
        ],
      },
      {
        h: "Practical notes",
        list: [
          "Sending one half through a lossy link is the one-side case. A source with noise on both arms is the two-side case, so the second column is the more pessimistic one.",
          "The model is Markovian and static. Time-dependent environments can behave differently.",
          "The lab starts from a perfect Bell state. Starting from a weaker state, the zero point comes earlier.",
        ],
        callout: "Local noise only reduces entanglement. Amplitude and phase damping shrink the concurrence smoothly, and depolarizing noise brings it to zero at a finite level.",
      },
    ],
    tryIt: [
      { label: "Lab, Noise tab: depolarizing, parameter around 0.42 to 0.5", href: "/entanglement-measures-lab" },
      { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
      { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Can local noise create entanglement?", a: "No. Local channels cannot turn a separable state into an entangled one." },
      { q: "Why does amplitude damping on both sides give the square?", a: "The concurrence is not a simple product of per-side factors. After the first channel the state is no longer a Bell state, so the second side acts differently. The values come from the full calculation, and (1 − γ)² matches them at γ = 0.2, 0.5 and 0.8." },
      { q: "Is zero concurrence the same as zero negativity?", a: "For two qubits, yes: both vanish exactly for separable states." },
    ],
    related: ["mixed-states-werner-and-bell-diagonal", "concurrence-and-entanglement-of-formation", "run-an-entanglement-calculation-in-code"],
  },
  {
    slug: "run-an-entanglement-calculation-in-code",
    title: "Run an entanglement calculation in code",
    summary: "A NumPy program builds the Bell state with white noise and computes the concurrence, the negativity and the largest CHSH value. It also gives the Schmidt entropy of a pure state. The numbers match the lab.",
    minutes: 7,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds Werner-type states, computes the concurrence from the spin-flipped state, the negativity from the partial transpose and the largest CHSH value from the correlation matrix. It then finds the entropy of a 30 degree pure state from the reduced state. It needs NumPy.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: p = 1 gives C 1, N 0.5, CHSH 2.8284; p = 0.8 gives C 0.7, N 0.35, CHSH 2.2627; p = 0.5 gives C 0.25, N 0.125, CHSH 1.4142; p = 1/3 gives zeros and CHSH 0.9428; the 30 degree state has Schmidt weights 0.25 and 0.75 and entropy 0.8113. All agree with the lab.",
      },
      {
        h: "Reading the output",
        list: [
          "C and N follow the formulas (3p − 1)/2 and (3p − 1)/4 above p = 1/3.",
          "The CHSH column equals 2√2 p, so it crosses 2 at p = 0.7071.",
          "The entropy of 0.8113 agrees with the pure-state row of the lab at 30 degrees.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Replace the state by the Bell state mixed with |00⟩ and check C = p and CHSH = 2√(1 + p²).",
          "Build a Bell-diagonal state from weights and verify that the partial-transpose eigenvalues are 1/2 minus each weight.",
          "Apply amplitude damping to one qubit using Kraus operators and compare with √(1 − γ).",
          "Replace the partial transpose by the full transpose and see that the eigenvalues no longer give a test.",
        ],
        p: ["The reshape and transpose in partial_transpose swap the two indices of the second qubit. If you change the qubit order, the matrix looks different but the eigenvalues do not."],
        callout: "A short NumPy program reproduces the lab’s concurrence, negativity, largest CHSH value and Schmidt entropy.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Two-qubit states tab", href: "/entanglement-measures-lab" },
      { label: "Guide: Negativity and the PPT criterion", href: "/entanglement-measures-lab/negativity-and-the-ppt-criterion" },
    ],
    faq: [
      { q: "Why use abs in the concurrence?", a: "Rounding can leave tiny negative or complex parts in the eigenvalues. The true values are non-negative." },
      { q: "Does the code scale to more qubits?", a: "The partial transpose and negativity do, with a different reshape. The concurrence formula does not." },
      { q: "Is this simulating an experiment?", a: "No. It computes exact properties of density matrices." },
    ],
    related: ["concurrence-and-entanglement-of-formation", "negativity-and-the-ppt-criterion", "noise-and-entanglement-loss"],
  },
];
