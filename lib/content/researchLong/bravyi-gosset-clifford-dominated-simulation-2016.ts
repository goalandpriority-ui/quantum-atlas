import type { ResearchLong } from "../researchTypes";

export const bravyiGossetCliffordDominatedSimulation2016Long: ResearchLong = {
  background: [
    "A quantum circuit is built from a small menu of gates. One popular menu is Clifford+T: the Hadamard gate H, the phase gate S, the two-qubit CNOT, and the T gate, which adds a phase of e^(iπ/4) to |1⟩. The first three generate the Clifford group. By the Gottesman–Knill theorem, a circuit that starts in |0…0⟩, uses only Clifford gates and ends with measurements in the standard basis can be simulated by an ordinary computer in time polynomial in the number of qubits. Aaronson and Gottesman’s 2004 program CHP made that practical; its abstract says it handles thousands of qubits easily.",
    "Add T gates and the menu becomes universal, so a general Clifford+T circuit should be hard to simulate. The interesting middle ground is a circuit with many qubits and many Clifford gates but only a modest number t of T gates. A full state-vector simulation ignores that structure and pays 2^n for n qubits whatever the gates are. Aaronson and Gottesman had already noted that their method extends to circuits with a limited number of non-stabilizer gates, and the open question was how gently the cost could be made to grow with each added T gate.",
    "There was also a practical reason to care. In fault-tolerant designs based on two-dimensional topological codes, the paper notes, logical Clifford gates are relatively cheap while logical T gates carry a high implementation cost. Bravyi and Gosset argue in the paper that the first fault-tolerant demonstrations are therefore likely to be dominated by Clifford gates. A classical simulator whose cost depends mainly on t would be a way to check such devices at sizes where a state vector no longer fits in memory.",
    "The tool that made progress possible was the stabilizer rank, studied a year earlier by Bravyi, Smith and Smolin in “Trading classical and quantum computational resources” (Physical Review X, 2016). The stabilizer rank of a state is the smallest number of stabilizer states whose weighted sum equals it. Their abstract reports that tensor powers of magic states have low-rank stabilizer decompositions, which gave a simulation running in about 2^(0.94n) steps instead of 2^n for certain tasks. Bravyi and Gosset set out to cut the exponent further and to make the method usable on real circuit instances.",
  ],
  whatTheyDid: [
    "The first step is a standard gadget. Each T gate in the circuit is replaced by a fresh ancilla qubit prepared in the magic state |A⟩ = (|0⟩ + e^(iπ/4)|1⟩)/√2, a CNOT, a measurement in the standard basis and a possible S correction. If every one of those t measurements is postselected on the outcome 0, the corrections disappear and the whole circuit becomes a Clifford circuit acting on |0…0⟩ ⊗ |A⟩^⊗t. The cost is a known factor: each outcome occurs with probability 1/2, so the postselection probability is 2^(−t), and the paper writes the output probability with a compensating factor 2^t.",
    "Once the T gates are gone, all the non-Clifford content sits in the input state |A⟩^⊗t. If that state is written as a sum of χ stabilizer states, the Clifford part of the circuit can be pushed through each term with Gottesman–Knill-style bookkeeping, and the answer is assembled from χ pieces. The running time is therefore roughly χ times a polynomial, and the whole problem reduces to finding small χ. The authors call the minimum exact value χ_t and an approximate version χ_t(δ), where the sum only has to match |A⟩^⊗t up to a fidelity loss δ.",
    "They then built the two decompositions that drive the two algorithms. For exact work, they wrote down the identity |A⟩^⊗2 = ½(|00⟩ + i|11⟩) + (e^(iπ/4)/2)(|01⟩ + |10⟩), whose two brackets are stabilizer states, and pointed to the slightly better exact bound of Bravyi, Smith and Smolin, with exponent β = (1/6) log₂ 7 ≈ 0.47. For approximate work, they switched to the Clifford-equivalent state |H⟩ = cos(π/8)|0⟩ + sin(π/8)|1⟩, expanded |H⟩^⊗t as a sum of 2^t product states made of |0⟩ and |+⟩, and kept only the terms labelled by a randomly chosen k-dimensional linear subspace of t-bit strings. Their Lemma 1 bounds the average quality of such a random subspace, and choosing k a little above 2t·log₂(1/cos(π/8)) gives a good approximation with χ = 2^k terms.",
    "The third ingredient is a faster way to compute the quantity the simulation actually needs, the squared norm of a projected state written as a sum of χ stabilizer terms. Computing it exactly means taking all χ² pairwise inner products. Instead, the authors average the squared overlap of the state with randomly drawn stabilizer states, multiplied by the dimension. This estimate is unbiased, and with a median-of-means step it reaches relative error ε with failure probability p_f in time of order χ·t³·ε^(−2)·log(1/p_f), which the paper describes as a square-root improvement over the χ² approach used before.",
    "Finally they assembled two algorithms. One estimates the probability of a single output string x on w measured qubits, using an exact decomposition. The other samples output strings one bit at a time, computing each conditional probability as a ratio of two such estimated norms, and uses the approximate decomposition. They implemented the sampler in MATLAB and tested it on a hidden shift algorithm for bent functions, a circuit family whose ideal output is a known string, so that the simulator’s answer can be checked.",
  ],
  results: [
    "The headline running times are stated in Eq. (2) and Eq. (3) of the arXiv full text. Estimating one output probability costs a polynomial term plus 2^(βt)·t³·ε^(−2)·log(1/p_f), with β ≤ 1/2; the abstract quotes this as poly(n, m) + 2^(0.5t)·t³, and the paper notes that using the Bravyi–Smith–Smolin decompositions gives β ≈ 0.47. Sampling to within ε in total variation distance costs a polynomial term plus 2^(γt)·t³·w³·ε^(−4), with γ = −2 log₂ cos(π/8) ≈ 0.228; the abstract rounds this to 2^(0.23t). In both formulas the number of qubits n and the number of Clifford gates enter only polynomially.",
    "The constant 0.228 has a simple origin. The largest overlap between |H⟩ and any single-qubit stabilizer state is cos(π/8), reached by both |0⟩ and |+⟩, so the best stabilizer fidelity is cos²(π/8) ≈ 0.854. Each extra magic state therefore multiplies the number of approximate terms needed by about 1/0.854 ≈ 1.172 = 2^0.228. For comparison, the paper remarks that expanding |H⟩^⊗t in the standard basis would need about 2^(0.6t) terms, because the weight of the expansion sits on strings with about 15 percent ones.",
    "The paper also proves a partial lower bound. Its Lemma 2 says that any decomposition of |H⟩^⊗t with fidelity at least f² needs at least cos(π/8)^(−2t)·f²/‖z‖² terms, where z is the vector of coefficients. This matches the upper bound when the coefficients are well behaved, and the authors conjecture that Ω(cos(π/8)^(−2t)) terms are necessary for any approximation with constant error, but they do not prove it in general.",
    "In the demonstration, the hidden shift circuits had n = 40 qubits and a few hundred Clifford gates. The oracle contained five or six CCZ gates, each built from a Toffoli gadget that uses four T gates, and appears twice, giving t = 40 and t = 48. The authors used subspaces of dimension k = 11 and k = 12, that is 2,048 and 4,096 stabilizer terms, and report overlaps written as |⟨A^⊗t|ψ⟩| ≈ 0.81 and ≈ 0.69. The figure caption states that the whole simulation took several hours on a laptop, and the computed marginal probabilities pointed to the correct hidden bits. For the first 20 qubits the relevant projectors were zero, so those bits were obtained exactly without norm estimation; the plotted data cover qubits 21 to 40.",
    "The authors project that a medium-size cluster could handle circuits with a few hundred qubits and up to about 50 T gates; that is an estimate, not a measured result.",
  ],
  limitations: [
    "The famous 2^(0.23t) applies to approximate sampling only. The approximate decomposition is not accurate enough to give reliable individual output probabilities, so probability estimation uses an exact decomposition and scales as 2^(0.47t) or 2^(0.5t). The sampling cost also carries factors w³ and ε^(−4), so asking for many output bits or high accuracy raises the price sharply.",
    "The exponent is about the T count, so the method is only helpful for circuits that really are Clifford-dominated. A random circuit with a T gate in every layer has t comparable to the total gate count, and then 2^(0.228t) can be far worse than a state-vector simulation of a few dozen qubits. The authors themselves describe the target as medium-sized circuits.",
    "The bounds are upper bounds on how many stabilizer terms are needed. The paper proves no matching general lower bound; the conjecture that about 2^(0.228t) terms are needed for constant error remains open, and so does the true exponent for exact decompositions. Later work has lowered the exact exponent but has not settled it.",
    "The demonstration covered two random instances of one structured problem, chosen because its correct answer is known. Several hours on a laptop for t = 48 shows feasibility, not a benchmark against other simulators; the paper does not compare running times with tensor-network or state-vector codes on the same circuits. The arXiv history also shows that version 3 (April 2019) corrected the description of the hidden shift algorithm, so readers should use that version for the circuit details.",
  ],
  legacy: [
    "The most direct follow-up is “Simulation of quantum circuits by low-rank stabilizer decompositions” by Bravyi, Browne, Calpin, Campbell, Gosset and Howard (Quantum, 2019). It introduced the stabilizer extent ξ, the smallest squared L1 norm of the coefficients over all stabilizer decompositions, proved that about ξ/δ² terms suffice for an approximation, extended the method from T gates to arbitrary diagonal gates, and replaced the stabilizer tableau with a phase-sensitive “CH-form”. Its abstract reports simulations with 40 to 50 qubits and over 60 non-Clifford gates, superpositions of about 10⁶ stabilizer states for a QAOA circuit, and hidden shift circuits with up to 64 T gates.",
    "The race to lower the exact exponent continued. Kocia’s arXiv paper “Improved Strong Simulation of Universal Quantum Circuits” reports a reduction from about 2^(0.468t) to about 2^(0.463t) via a 12-qubit decomposition. Qassim, Pashayan and Gosset (Quantum, 2021) proved that |T⟩^⊗m has exact stabilizer rank O(2^(αm)) with α ≤ 0.3963, and gave a 2^(m/2) runtime for Clifford circuits with any fixed single-qubit Z rotation. On the lower-bound side, Peleg, Shpilka and Volk proved a linear lower bound for exact stabilizer rank and an Ω(√n/log n) bound for the approximate version, while noting that an exponential lower bound would follow from the Exponential Time Hypothesis.",
    "The ideas also spread sideways. Seddon, Regula, Pashayan, Ouyang and Campbell (PRX Quantum, 2021) extended stabilizer-rank simulation to mixed states and linked several simulators to magic monotones. IBM’s Qiskit Aer includes an “extended stabilizer” method that its documentation says implements the 2019 paper, supports T, T†, CCX and U1 gates, and handles circuits of up to 63 qubits. The 2023 review “A Herculean task” by Xu, Benjamin, Sun, Yuan and Zhang lists stabilizer-rank methods as one of the main families of classical simulators, with cost exponential in the number of T gates.",
  ],
  keyNumbers: [
    { label: "Sampling exponent γ = −2 log₂ cos(π/8)", value: "≈ 0.228 (paper, Eq. 4; abstract rounds to 0.23)" },
    { label: "Exact exponent used for probabilities", value: "β ≈ 0.47 from (1/6) log₂ 7, or 0.5 from two-copy pairs (paper)" },
    { label: "Best single-qubit stabilizer fidelity of |H⟩", value: "cos²(π/8) ≈ 0.8536 (computed for this page)" },
    { label: "Terms per extra magic state, approximate", value: "1/cos²(π/8) ≈ 1.172 (computed for this page)" },
    { label: "Demonstration size", value: "40 qubits, a few hundred Clifford gates, t = 40 and t = 48 (paper)" },
    { label: "Stabilizer terms used in the demonstration", value: "2^11 = 2,048 and 2^12 = 4,096 (paper, k = 11 and 12)" },
    { label: "Reported overlaps |⟨A^⊗t|ψ⟩|", value: "≈ 0.81 (t = 40) and ≈ 0.69 (t = 48) (paper, Appendix F)" },
    { label: "Run time of the demonstration", value: "Several hours on a laptop (paper, Fig. 1 caption)" },
    { label: "Best exact exponent by 2021", value: "α ≤ 0.3963 (Qassim, Pashayan and Gosset, Quantum 2021)" },
  ],
  howToRead: [
    "Read the arXiv version 3 full text, since it carries the corrected hidden shift description. Start with the introduction up to Eq. (4), which states both running times and the meaning of t, w, ε and p_f. Then read the section that introduces the gadget and Eq. (9) and (10): once you see that P_out(x) becomes an expectation value in the state |A⟩^⊗t, the rest of the paper is about handling that state.",
    "The notation to know is light: stabilizer states and the Clifford group (the lessons on the stabilizer formalism and on the Clifford group cover them), |x| for the Hamming weight of a bit string, and ν = cos(π/8). Equation (33) defines the subspace states and Eq. (35) gives their overlap with |H⟩^⊗t; Lemma 1 is the averaging argument. The norm-estimation section can be read on its own as a general trick for sums of stabilizer states.",
    "Figure 1 is the one figure to study: it shows the computed probabilities for qubits 21 to 40 of the two hidden shift instances, and its caption gives the T counts and the laptop run time. The appendices hold the proofs and Appendix F the simulation details, including the k values and overlaps quoted above.",
  ],
  faq: [
    {
      q: "What does “Clifford-dominated” mean?",
      a: "A circuit whose gates are almost all Clifford gates (H, S, CNOT and their products), with only a small number t of T gates. Clifford gates alone are cheap to simulate by the Gottesman–Knill theorem; the T gates are what make the circuit hard, and Bravyi and Gosset’s cost grows exponentially in t only.",
    },
    {
      q: "Is the running time 2^(0.23t) or 2^(0.5t)?",
      a: "Both appear, for different tasks. About 2^(0.23t)·t³·w³ (times ε^(−4)) is for sampling output strings approximately. About 2^(0.5t)·t³ is for estimating the probability of one specific output string, which needs an exact decomposition; with the Bravyi–Smith–Smolin decomposition the exponent drops to about 0.47.",
    },
    {
      q: "Where does the number 0.228 come from?",
      a: "It equals −2 log₂ cos(π/8). The closest stabilizer state to the magic state |H⟩ has fidelity cos²(π/8) ≈ 0.854, so each extra magic state multiplies the number of approximate terms by about 1/0.854 ≈ 1.17, and log₂ 1.17 ≈ 0.228.",
    },
    {
      q: "What is stabilizer rank?",
      a: "The smallest number of stabilizer states whose weighted sum gives a target state exactly. A stabilizer state has rank 1. The magic state |A⟩ has rank 2, and two copies of |A⟩ also have rank 2, which is the identity this paper uses to get 2^(t/2) terms for t copies.",
    },
    {
      q: "How big a circuit did they actually simulate?",
      a: "Two instances of a hidden shift algorithm on 40 qubits with a few hundred Clifford gates and 40 or 48 T gates. The run took several hours on a laptop, according to the figure caption, and used 2,048 and 4,096 stabilizer terms.",
    },
    {
      q: "Does this mean quantum computers with few T gates are useless?",
      a: "It means their output can be reproduced classically at moderate cost when t is a few dozen, which makes such circuits good test cases but rules them out as evidence of quantum advantage. Useful fault-tolerant algorithms typically need far more T gates, so the result does not threaten them; it sets a floor that an advantage claim must clear.",
    },
  ],
  relatedAlgorithms: ["magic-state-distillation", "bravyi-gosset-koenig-shallow-circuits", "qaoa"],
  relatedHardware: [],
  relatedTerms: ["gottesman-knill-theorem", "magic-state", "t-count", "stabilizer-state", "stabilizer-simulator"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "the-stabilizer-formalism", title: "The Stabilizer Formalism" },
    { slug: "the-clifford-group", title: "The Clifford Group" },
    { slug: "phase-gates-s-and-t", title: "Phase Gates: S, T and the Phase Gate P(λ)" },
    { slug: "universal-gate-sets", title: "Universal Gate Sets" },
  ],
  relatedPapers: [
    "aaronson-gottesman-stabilizer-simulation-2004",
    "gottesman-heisenberg-representation-1998",
    "bravyi-kitaev-magic-states-2005",
    "vidal-slightly-entangled-simulation-2003",
    "terhal-divincenzo-noninteracting-fermions-2002",
  ],
};
