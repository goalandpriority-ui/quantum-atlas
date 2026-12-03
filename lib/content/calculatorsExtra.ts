import type { CalculatorInfo } from "./calculators";

export const extraCalculators: CalculatorInfo[] = [
  {
    slug: "qaoa-depth-quality-calculator",
    title: "QAOA Depth and Quality Calculator",
    category: "algorithms",
    level: "Intermediate",
    tagline: "Pick a small graph and a number of QAOA layers, then see how good the answers get, how many shots you need, and how hardware noise eats the benefit.",
    summary: "Explore the trade-off at the heart of the Quantum Approximate Optimization Algorithm: more layers give better Max-Cut answers, and also mean more two-qubit gates and more noise. The values come from exact simulations of six small graphs.",
    sections: [
      { heading: "What this calculator does", paragraphs: [
        "QAOA is a hybrid algorithm for problems such as Max-Cut, where you split the vertices of a graph into two groups to cut as many edges as possible. A circuit with p layers has 2p tunable angles. A classical optimiser tunes the angles, and the quantum device samples bit strings. The central question for anyone planning an experiment is: how large should p be?",
        "This calculator lets you choose one of six small graphs (rings of 4, 6, 8 and 10 vertices, the cube graph and the Petersen graph) and a depth of one, two or three layers. It shows the average cut value the circuit reaches, the ratio to the best possible cut, the chance that a single shot lands on an optimal cut, and the number of shots needed to see an optimal cut with 99 percent confidence. It then converts the circuit into two-qubit gates and applies a gate error rate you choose to estimate how noise reduces the benefit.",
        "The graph values are not formulas. I ran an exact statevector simulation of QAOA on each graph and optimised the angles with the Nelder-Mead method from six random starting points, keeping the best result. Because the optimiser can get stuck, a few values might be improved with more starts. The tool stores the results of those simulations, and everything that depends on your slider choices is computed on the page.",
      ] },
      { heading: "How to use it", paragraphs: [
        "Start with the Petersen graph at p = 3. The average cut is 11.65 out of a best possible 12, a ratio of 0.971, and 76.3 percent of shots are optimal cuts. A random guess finds an optimal cut only 0.98 percent of the time, so the circuit concentrates probability on good answers.",
        "Then move the gate-error slider. With 0.5 percent error per CNOT, the 90 two-qubit gates of this circuit run without a fault only 63.7 percent of the time, and the noisy chance of an optimal shot falls to about 48.6 percent. Lower p and the circuit gets shorter, but the ideal quality falls too. Try the preset for 0.1 percent error to see how much better hardware helps. The sweet spot depends on the error rate, and finding it is the practical skill the tool is meant to teach.",
        "Use the bar chart to compare depths for the same graph. On rings of 8 and 10 vertices, the ratio climbs from 0.75 to 0.833 to 0.875 as p goes from 1 to 3, a pattern that fits the formula (2p + 1) ÷ (2p + 2). I did not open a source to confirm that this formula is a known result, so treat it as a pattern in my numbers.",
      ] },
      { heading: "What the noise estimate assumes", paragraphs: [
        "The noisy numbers use a deliberately simple model. Every cost-layer gate between two vertices is compiled into two CNOT gates, so a graph with E edges and p layers has 2Ep CNOTs. The calculator assumes that if any CNOT fails, the shot is useless, so the chance of a clean run is (1 − error) raised to the number of CNOTs. The noisy chance of an optimal shot is then the ideal chance multiplied by the no-fault chance.",
        "This is crude. Some errors do not change the answer, a few errors may even cancel, and real devices need extra swap gates when qubits are not directly connected, which would add more CNOTs than the tool counts. Readout errors are ignored. The estimate is a planning aid, and not a prediction for a particular machine.",
      ] },
      { heading: "Why these graphs are not a test of advantage", paragraphs: [
        "A computer checks all 1,024 assignments of the Petersen graph in a fraction of a millisecond, so brute force wins easily. Even random sampling finds an optimal cut with 99 percent confidence in about 470 draws, because 10 of the 1,024 assignments are optimal. QAOA needs about four shots at p = 3 in the ideal case, but each shot is a full circuit run on a quantum device. The tool therefore illustrates how the algorithm behaves, and it makes no claim of a speed-up. Whether QAOA helps on graphs with hundreds of vertices, where classical heuristics are strong, is an open question.",
      ] },
    ],
    formulas: [
      { name: "Cut ratio", expression: "ratio = average cut ÷ best cut", note: "How close the average sampled answer is to the optimum. A uniformly random assignment averages half the edges." },
      { name: "Shots for confidence", expression: "n = ⌈ ln(0.01) ÷ ln(1 − P) ⌉", note: "Shots needed to see at least one optimal string with 99 percent probability, if each shot is optimal with probability P." },
      { name: "Two-qubit gate count", expression: "CNOTs = 2 · E · p", note: "Each of the E edges contributes one ZZ rotation per layer, compiled into two CNOT gates." },
      { name: "No-fault probability", expression: "F = (1 − ε)^(2Ep)", note: "Chance that every CNOT succeeds, with error ε per gate. Ignores routing and readout errors." },
      { name: "Noisy success", expression: "P_noisy ≈ P · F", note: "A rough estimate that treats any fault as ruining the shot." },
    ],
    examples: [
      { title: "Petersen graph, three layers", steps: [
        "From the stored simulation: average cut 11.6489 of 12, chance of an optimal shot 0.7626.",
        "Shots for 99% confidence: ln(0.01) ÷ ln(1 − 0.7626) = 3.2, so 4 shots.",
        "CNOTs: 2 × 15 × 3 = 90. With 0.5% error, F = 0.995⁹⁰ = 0.637.",
        "Noisy chance of an optimal shot: 0.7626 × 0.637 = 0.486, so about 7 shots for 99% confidence.",
      ], result: "Noise roughly halves the benefit of the third layer, but the circuit still beats random guessing by a wide margin." },
      { title: "A ring of 10 vertices, one layer", steps: [
        "Average cut 7.5 of 10, ratio 0.75. Chance of an optimal shot 0.0775.",
        "Only 2 of 1,024 assignments are optimal, so a random guess succeeds 0.195% of the time.",
        "CNOTs: 2 × 10 × 1 = 20. With 0.5% error, F = 0.905.",
      ], result: "One layer already makes optimal cuts about 40 times more likely than guessing, with a short circuit." },
      { title: "Better hardware", steps: [
        "Petersen graph, p = 3, CNOT error 0.1%.",
        "F = 0.999⁹⁰ = 0.914. Noisy chance of an optimal shot = 0.7626 × 0.914 = 0.697.",
      ], result: "Lower gate error recovers most of the ideal quality and lets a deeper circuit pay off." },
    ],
    faq: [
      { q: "Is QAOA faster than classical methods?", a: "Not on the tiny graphs here, where brute force is instant. Whether it offers an advantage on large, hard instances is an open research question." },
      { q: "Why does a bigger p not always help?", a: "Each layer adds gates, and the gates add noise. On a perfect machine deeper is better, but on a real one the benefit can reverse beyond a certain depth." },
      { q: "Can I enter my own graph?", a: "Not here. Exact simulation of arbitrary graphs would need an optimiser running in your browser, so the tool offers six graphs I simulated in advance." },
      { q: "Where do the numbers come from?", a: "My own NumPy simulation with angles tuned by Nelder-Mead from six random starts. They are not measurements from hardware." },
    ],
    references: [
      "Farhi, E., Goldstone, J., & Gutmann, S. (2014). A Quantum Approximate Optimization Algorithm. arXiv:1411.4028. (Cited from memory; I did not open it for this page.)",
      "Simulation data: my own exact statevector calculations for the six graphs, angles optimised with the Nelder-Mead method from six random starts.",
    ],
    links: [
      { label: "Lesson: QAOA: Quantum Approximate Optimization", href: "/learn/qaoa-quantum-approximate-optimization" },
      { label: "Algorithm: QAOA", href: "/algorithms/qaoa" },
      { label: "Paper: A Quantum Approximate Optimization Algorithm", href: "/research/farhi-qaoa-2014" },
      { label: "Term: QAOA", href: "/dictionary/qaoa" },
      { label: "Calculator: Circuit Success Probability", href: "/calculators/circuit-success-probability-calculator" },
      { label: "Calculator: Shot Count", href: "/calculators/shot-count-calculator" },
    ],
    words: 1285,
  },
  {
    slug: "phase-estimation-precision-calculator",
    title: "Phase Estimation Precision Calculator",
    category: "algorithms",
    level: "Intermediate",
    tagline: "Choose an eigenphase and a number of counting qubits, and see exactly which binary results quantum phase estimation returns and how often.",
    summary: "Compute the exact output distribution of quantum phase estimation for any phase and register size, see why phases that do not fit in the register produce a spread of results, and find how many counting qubits a target precision needs.",
    sections: [
      { heading: "What this calculator does", paragraphs: [
        "Quantum phase estimation reads an eigenvalue of a unitary operator U. If U acts on an eigenstate and gives a phase e^(2πiφ), the algorithm uses t counting qubits to produce a t-bit binary approximation of φ, a number between 0 and 1. It is the core of Shor's algorithm and of fault-tolerant quantum chemistry, and it is the algorithm where reading the output distribution carefully matters most.",
        "This tool computes the distribution exactly. You set the true phase φ and the number of counting qubits t. It lists the most likely outputs as binary strings together with their decimal fractions, the probability of the most likely output, the probability of landing within one step of it, the error of the best estimate, and the number of controlled-U applications the circuit needs.",
        "The probabilities come from a closed-form expression. For a measured integer m out of T = 2^t outcomes, the probability is [sin(πTδ) ÷ (T sin(πδ))]², where δ = φ − m/T. When δ is zero the phase fits exactly and the probability is one. I checked the numbers against the browser circuit simulator used in the lessons on this site, and they agree.",
      ] },
      { heading: "How to use it", paragraphs: [
        "Choose the preset φ = 1/8 with t = 3. The phase fits exactly in three bits, the output is 001 with probability 100 percent, and the tool marks it as exact. Now choose φ = 1/3 with t = 3. The phase 1/3 has no exact binary form, so the output spreads: 011 (0.375) appears 68.78 percent of the time and 010 (0.25) appears 17.49 percent, with a few percent on the other outcomes. The probability of the best output or its two neighbours is 90.97 percent.",
        "Next raise t while keeping φ = 1/3. The probability of the single best output barely changes: 68.78 percent at t = 3 and 68.40 percent at t = 6. What improves is the precision. The best output's error falls from 0.0417 at t = 3 to 0.0052 at t = 6. A common misunderstanding is that more counting qubits make the best outcome certain. They do not, unless the phase is exactly representable. They make the answer closer to the truth.",
        "The halfway case is instructive. Choose φ = 5/16 with t = 3. The phase sits exactly between two grid points, so 010 and 011 each get 41.05 percent. With t = 4 the phase fits exactly and the answer is certain. A phase halfway between grid points is the worst case for a given register size.",
      ] },
      { heading: "How many counting qubits do you need?", paragraphs: [
        "The calculator also answers the planning question. Enter how many binary digits of φ you want to be correct and how large a failure probability you accept. The tool applies a standard textbook rule: use t = n + ⌈log₂(2 + 1/(2ε))⌉ counting qubits, where n is the target precision in bits and ε is the allowed failure probability. I quote this rule from memory and did not re-open a source for it here, so check it against a textbook before relying on it for a published claim.",
        "For eight bits of precision with a 1 percent failure probability, the rule adds six extra qubits, so t = 14, and the circuit needs 2¹⁴ − 1 = 16,383 applications of controlled-U in its largest block. The cost doubles with each added counting qubit, which is why phase estimation needs deep circuits and, for useful problem sizes, error correction.",
      ] },
      { heading: "What the calculator leaves out", paragraphs: [
        "The calculator assumes the input register holds an exact eigenstate of U. If the input is a mixture of eigenstates, such as an approximate ground state in chemistry, the output is a mixture of several phase distributions weighted by the overlaps, and the chance of reading the ground-state energy equals the squared overlap. It also assumes a noiseless machine. Real circuits accumulate gate errors, and the controlled-U powers dominate the cost. Treat the tool as a way to understand the ideal behaviour.",
      ] },
    ],
    formulas: [
      { name: "Output probability", expression: "P(m) = [ sin(πTδ) ÷ (T · sin(πδ)) ]²,  δ = φ − m/T,  T = 2^t", note: "Exact probability of reading the integer m from t counting qubits. If δ = 0, P(m) = 1." },
      { name: "Resolution", expression: "step = 1 ÷ 2^t", note: "Spacing of the binary fractions the register can represent." },
      { name: "Controlled-U applications", expression: "2^t − 1", note: "Number of applications of U in the largest controlled block, from the powers U, U², U⁴ and so on." },
      { name: "Extra counting qubits (textbook rule)", expression: "t = n + ⌈ log₂( 2 + 1/(2ε) ) ⌉", note: "Counting qubits for n correct bits with failure probability ε. Quoted from memory." },
    ],
    examples: [
      { title: "A phase that does not fit", steps: [
        "φ = 1/3 with t = 3. The grid has steps of 1/8.",
        "Nearest grid point: 3/8 = 0.375, error 0.0417.",
        "P(011) = 0.6878, P(010) = 0.1749, P(100) = 0.0469.",
      ], result: "About 91% of runs land on 010, 011 or 100, and the best guess is off by about 0.04." },
      { title: "A phase halfway between grid points", steps: [
        "φ = 5/16 with t = 3. The grid points 2/8 and 3/8 are equally close.",
        "P(010) = P(011) = 0.4105.",
        "With t = 4, 5/16 is exactly 0101 in binary, so P = 1.",
      ], result: "One extra counting qubit turns an ambiguous result into a certain one." },
      { title: "Planning a precision target", steps: [
        "Target: 8 correct bits, failure probability 1%.",
        "Extra qubits: ⌈log₂(2 + 50)⌉ = 6, so t = 14.",
        "Controlled-U applications: 2¹⁴ − 1 = 16,383.",
      ], result: "Fourteen counting qubits and about sixteen thousand applications of the operator." },
    ],
    faq: [
      { q: "Why is the best output not certain when φ does not fit the register?", a: "The register can only represent multiples of 1/2^t. A phase in between is represented by a superposition of nearby values, so measurement returns one of them at random, with the closest ones most likely." },
      { q: "Does adding counting qubits make the answer exact?", a: "No. It makes the best estimate closer to the truth, but the probability of the single best output stays near the same value unless the phase is exactly representable." },
      { q: "What does this have to do with Shor's algorithm?", a: "Shor's algorithm finds the period of a function by estimating a phase, and the same distribution of nearby outputs appears there. A continued-fraction step then recovers the exact fraction." },
      { q: "Is this the same as running the circuit?", a: "For an ideal eigenstate and a noiseless machine, yes: the probabilities are those of the circuit. Real devices add noise." },
    ],
    references: [
      "Kitaev, A. Yu. (1995). Quantum measurements and the Abelian stabilizer problem. arXiv:quant-ph/9511026. (Cited from memory; I did not open it for this page.)",
      "Cleve, R., Ekert, A., Macchiavello, C., & Mosca, M. (1998). Quantum algorithms revisited. Proceedings of the Royal Society A, 454, 339-354. (Cited from memory.)",
      "The closed-form probabilities are my own derivation from the standard amplitude sum, checked against the in-browser circuit simulator on this site.",
    ],
    links: [
      { label: "Lesson: Quantum Phase Estimation", href: "/learn/quantum-phase-estimation" },
      { label: "Algorithm: Quantum Phase Estimation", href: "/algorithms/quantum-phase-estimation" },
      { label: "Algorithm: Quantum Fourier Transform", href: "/algorithms/quantum-fourier-transform" },
      { label: "Paper: Quantum Measurements and the Abelian Stabilizer Problem", href: "/research/kitaev-abelian-stabilizer-phase-estimation-1995" },
      { label: "Term: Quantum Phase Estimation", href: "/dictionary/quantum-phase-estimation" },
      { label: "Lesson: Practice Set 2, Quantum Algorithms", href: "/learn/practice-set-algorithms" },
    ],
    words: 1230,
  },
  {
    slug: "readout-error-correction-calculator",
    title: "Readout Error Correction Calculator",
    category: "error-correction",
    level: "Beginner",
    tagline: "Enter how often your device misreads a qubit and the counts you observed, and recover the probabilities you would have seen with a perfect readout.",
    summary: "Correct measurement errors on one or two qubits by inverting a confusion matrix, see when the correction produces impossible negative probabilities, and learn what the correction costs in extra shots.",
    sections: [
      { heading: "What this calculator does", paragraphs: [
        "Every quantum computation ends with a measurement, and measurements are imperfect. A qubit prepared in state 0 may be reported as 1 a small fraction of the time, and a qubit prepared in state 1 may be reported as 0 with a different probability. These readout errors bias every result you collect. A standard first step in error mitigation is to measure how the device misreads each state and then undo the effect mathematically.",
        "This tool does the arithmetic. Enter the chance that a true 0 reads as 1 and the chance that a true 1 reads as 0 for each qubit, then enter the counts you observed. It builds the confusion matrix, inverts it and returns the corrected probabilities. It supports one qubit, or two qubits with independent errors, where the full matrix is the tensor product of the two single-qubit matrices. Bit strings use Qiskit's order, with qubit 0 as the right-hand bit.",
        "The correction can produce small negative probabilities when the data are noisy. The tool flags this, and shows a clipped and renormalised version. It also reports the noise amplification: how much the correction increases the statistical uncertainty, and the extra shots needed to compensate.",
      ] },
      { heading: "How to use it", paragraphs: [
        "Try the one-qubit preset: errors of 2 percent (0 read as 1) and 4 percent (1 read as 0), with observed counts of 620 zeros and 380 ones. The corrected result is 61.70 percent and 38.30 percent. The shift is only 0.3 percentage points, but when you compare an experiment with a precise theoretical prediction, shifts of this size matter.",
        "Next try the Bell-pair preset. An ideal Bell pair gives 00 and 11 with 50 percent each. With the same errors on both qubits, the predicted raw readout is 48.1 percent for 00, 2.9 percent each for 01 and 10, and 46.1 percent for 11. The tool recovers the ideal 50, 0, 0, 50 from those numbers. Notice how readout error alone creates counts in 01 and 10 that look like gate errors, which is one reason to correct readout before judging a circuit.",
        "Finally use the third preset, where the observed result is 995 zeros and 5 ones. Inverting gives a corrected probability of 1.016 for state 0 and −0.016 for state 1. The negative value signals that the true probability of 1 is close to zero and that the shot noise pushed the estimate below it. The tool clips the negative value, renormalises and shows 100 percent and 0 percent.",
      ] },
      { heading: "What the correction costs", paragraphs: [
        "Correction is not free. For one qubit the inverse of the confusion matrix has entries larger than one, and statistical noise in the counts is multiplied by 1 ÷ (1 − e₀ − e₁), where e₀ and e₁ are the two error probabilities. With 2 percent and 4 percent that factor is 1.064. The variance grows by its square, 1.13, so you need about 13 percent more shots to regain the same precision. For two qubits the factors multiply, and for n qubits with independent errors the amplification grows exponentially with n. That is why practical methods for larger devices use simpler assumptions or approximate corrections.",
      ] },
      { heading: "Limits and cautions", paragraphs: [
        "The confusion matrix is measured at one time and can drift, so a correction built from stale data may be wrong. The tool assumes the readout errors are independent between qubits, which real devices violate through crosstalk. It corrects only the misreading at the end of the circuit. It does not touch errors that occurred during the circuit, and readout correction alone cannot make a noisy computation correct. A good check is to run a circuit with a known answer, such as a single X gate, before and after correction. The example values on this page are illustrative and do not describe any particular device.",
      ] },
    ],
    formulas: [
      { name: "Single-qubit confusion matrix", expression: "M = [[1 − e₀, e₁], [e₀, 1 − e₁]]", note: "Columns are the true state (0, 1) and rows are the reported state. e₀ is the chance a true 0 reads as 1, and e₁ the chance a true 1 reads as 0." },
      { name: "Correction", expression: "p_true = M⁻¹ · p_observed", note: "For one qubit M⁻¹ = 1/(1 − e₀ − e₁) · [[1 − e₁, −e₁], [−e₀, 1 − e₀]]." },
      { name: "Two qubits", expression: "M = M₁ ⊗ M₀", note: "Assumes the two qubits misread independently. Qubit 0 is the right-hand bit." },
      { name: "Noise amplification", expression: "factor = 1 ÷ (1 − e₀ − e₁)", note: "Statistical error is multiplied by this factor, so the shots needed to keep the same precision grow by its square." },
    ],
    examples: [
      { title: "One qubit", steps: [
        "e₀ = 2%, e₁ = 4%. Observed: 620 zeros and 380 ones, so (0.62, 0.38).",
        "1 − e₀ − e₁ = 0.94.",
        "Corrected P(0) = (0.96 × 0.62 − 0.04 × 0.38) ÷ 0.94 = 0.6170.",
      ], result: "True probabilities 61.70% and 38.30%." },
      { title: "A Bell pair", steps: [
        "Both qubits have e₀ = 2% and e₁ = 4%.",
        "Ideal state: 00 and 11 at 50% each.",
        "Raw readout: 00 = 48.1%, 01 = 2.9%, 10 = 2.9%, 11 = 46.1%.",
        "Apply the inverse of the tensor-product matrix.",
      ], result: "The correction returns 50%, 0%, 0%, 50%. The stray 01 and 10 counts were readout error, not gate error." },
      { title: "A negative result", steps: [
        "Observed 995 zeros and 5 ones: (0.995, 0.005).",
        "Corrected P(0) = (0.96 × 0.995 − 0.04 × 0.005) ÷ 0.94 = 1.016, so P(1) = −0.016.",
      ], result: "Clip to 0 and renormalise: the true state is almost certainly a clean 0." },
    ],
    faq: [
      { q: "Where do I find my readout errors?", a: "Prepare each basis state many times and count how often the device reports the wrong value. Many providers also publish a readout error for each qubit, which changes over time." },
      { q: "Why can corrected probabilities be negative?", a: "Because the inverse amplifies statistical noise. If the true probability is near zero, noise can push the estimate slightly below it. Clipping and renormalising is a simple fix." },
      { q: "Does this correct gate errors?", a: "No. It corrects only the final misreading. Errors during the circuit change the true state, and no correction at the output can undo them." },
      { q: "What about more than two qubits?", a: "With independent errors the matrix is a tensor product of single-qubit matrices, so the method extends. The cost of the correction and the failure of the independence assumption grow with size." },
    ],
    references: [
      "Bravyi, S., Sheldon, S., Kandala, A., McKay, D. C., & Gambetta, J. M. (2021). Mitigating measurement errors in multiqubit experiments. Physical Review A, 103, 042605. (Cited from memory; I did not open it for this page.)",
      "Temme, K., Bravyi, S., & Gambetta, J. M. (2017). Error mitigation for short-depth quantum circuits. Physical Review Letters, 119, 180509. (Cited from memory.)",
      "Worked examples: my own arithmetic with illustrative error rates, checked with NumPy.",
    ],
    links: [
      { label: "Lesson: From Simulator to Real Hardware", href: "/learn/from-simulator-to-real-hardware" },
      { label: "Algorithm: Quantum Error Mitigation", href: "/algorithms/quantum-error-mitigation" },
      { label: "Paper: Error Mitigation for Short-Depth Quantum Circuits", href: "/research/temme-error-mitigation-short-depth-2017" },
      { label: "Term: Readout Error", href: "/dictionary/readout-error" },
      { label: "Calculator: Shot Count", href: "/calculators/shot-count-calculator" },
      { label: "Calculator: Error Mitigation Overhead", href: "/calculators/error-mitigation-overhead-calculator" },
    ],
    words: 1210,
  },
];
