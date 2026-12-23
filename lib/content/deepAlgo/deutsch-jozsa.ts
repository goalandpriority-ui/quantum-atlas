import type { DeepProfile } from "../deepTypes";

export const deutschJozsa: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "Four papers, four versions: what 1985, 1992 and 1998 each established",
      body: [
        "The algorithm taught today is not the one first published. Deutsch’s 1985 paper (Proceedings of the Royal Society A, volume 400, pages 97–117, received 13 July 1984) handled a single input bit. In its section on parallel processing on a serial computer it computes f(0) ⊕ f(1) with one evaluation of f applied to a superposition, and the final measurement has four possible outcomes. Deutsch states that whatever f is, the outcome “fail” has probability 1/2, in which case nothing can be inferred, and that the probability of the outcome “error” can be made arbitrarily small. His point was that one run could yield a joint property of two function values.",
        "Deutsch and Jozsa’s 1992 paper (volume 439, pages 553–558, DOI 10.1098/rspa.1992.0167) generalised the question to f on n bits with the constant-or-balanced promise. Its abstract claims a class of problems that quantum computation solves with certainty in exponentially less time than any classical deterministic computation. The restriction to deterministic computation is in the abstract itself.",
        "Cleve, Ekert, Macchiavello and Mosca, in “Quantum algorithms revisited” (arXiv quant-ph/9708016, submitted 8 August 1997), recast these algorithms as multi-particle interference. Their Section 2 describes Deutsch’s original as giving a definite answer with probability 1/2 and “inconclusive” otherwise, and replaces it with a version whose auxiliary qubit starts in |0⟩ − |1⟩ and is never altered, so the answer is always definite. They credit Alain Tapp with a similar algorithm found independently. Section 3 gives the n-bit network with a single f-controlled-NOT and calls it a slight improvement on Deutsch and Jozsa’s original, which involved two. The same section states that any classical algorithm would need 2ⁿ⁻¹ + 1 evaluations in the worst case to answer with certainty.",
        "Collins, Kim and Holton (arXiv quant-ph/9807012, submitted 3 July 1998, Physical Review A) went one step further and removed what they called a redundancy: the auxiliary qubit. The signs (−1)^f(x) are applied directly to an n-qubit register: the phase-oracle form most software now uses.",
      ],
      table: {
        caption: "The four published versions, as each paper states them (all four papers opened on 23 December 2026)",
        headers: ["Version", "Input size", "Oracle uses", "Outcome on a promised function", "Claim as stated"],
        rows: [
          ["Deutsch, 1985", "1 bit", "1 evaluation on a superposition", "Correct with probability 1/2; flags “fail” otherwise", "f(0) ⊕ f(1) from one run"],
          ["Deutsch and Jozsa, 1992", "n bits", "2 f-controlled-NOTs (per Cleve et al.)", "Correct with certainty", "Exponentially less time than any classical deterministic computation"],
          ["Cleve, Ekert, Macchiavello, Mosca, 1997–98", "n bits", "1 f-controlled-NOT, ancilla in |0⟩ − |1⟩", "Correct with certainty", "Classical certainty needs 2ⁿ⁻¹ + 1 evaluations in the worst case"],
          ["Collins, Kim, Holton, 1998", "n bits", "1 phase oracle, no ancilla", "Correct with certainty", "No ancilla; n ≤ 2 needs no entanglement"],
        ],
      },
    },
    {
      heading: "The range test 3 ≤ x ≤ 10 on four qubits, amplitude by amplitude",
      body: [
        "The example for this page is a comparator: f(x) = 1 when the four-bit integer x satisfies 3 ≤ x ≤ 10, and 0 otherwise. Bits are written x₃x₂x₁x₀, with x₃ the most significant, which is also the order Qiskit prints. The function is 1 on x = 3, 4, …, 10, eight of the sixteen inputs, so it is balanced. The site’s lesson, dictionary entry and lab guides use parities, majority, a multiplexer and x₀ ⊕ (x₁ AND x₂); a range test is closer to how oracles appear in real programs, where f is often a comparison.",
        "Step 1. Four Hadamards give amplitude 1/4 on each of the 16 inputs. Step 2. The phase oracle multiplies each amplitude by (−1)^f(x), giving signs + + + − − − − − − − − + + + + + for x = 0 to 15. Step 3. The second Hadamard layer sends this to output amplitudes a(z) = (1/16) Σₓ (−1)^(f(x) ⊕ z·x). Step 4. Measure; P(z) = a(z)².",
        "The table lists, for every z, the 16 products (−1)^(f(x) ⊕ z·x) in groups of four inputs (0–3, 4–7, 8–11, 12–15), their sum, the amplitude and the probability.",
      ],
      table: {
        caption: "Full trace of Deutsch–Jozsa for f(x) = 1 on 3 ≤ x ≤ 10, n = 4. QuantumAtlas calculation (exact fractions, checked against a Qiskit 2.6.3 statevector) on 23 December 2026",
        headers: ["Output z", "Parity compared", "Products for x = 0…15", "Sum", "Amplitude a(z)", "P(z)"],
        rows: [
          ["0000", "(all +)", "+++− −−−− −−−+ ++++", "0", "0", "0"],
          ["0001", "x₀", "+−++ −+−+ −+−− +−+−", "0", "0", "0"],
          ["0010", "x₁", "++−+ −−++ −−+− ++−−", "0", "0", "0"],
          ["0011", "x₁ ⊕ x₀", "+−−− −++− −+++ +−−+", "0", "0", "0"],
          ["0100", "x₂", "+++− ++++ −−−+ −−−−", "0", "0", "0"],
          ["0101", "x₂ ⊕ x₀", "+−++ +−+− −+−− −+−+", "0", "0", "0"],
          ["0110", "x₂ ⊕ x₁", "++−+ ++−− −−+− −−++", "0", "0", "0"],
          ["0111", "x₂ ⊕ x₁ ⊕ x₀", "+−−− +−−+ −+++ −++−", "0", "0", "0"],
          ["1000", "x₃", "+++− −−−− +++− −−−−", "−4", "−1/4", "1/16"],
          ["1001", "x₃ ⊕ x₀", "+−++ −+−+ +−++ −+−+", "+4", "1/4", "1/16"],
          ["1010", "x₃ ⊕ x₁", "++−+ −−++ ++−+ −−++", "+4", "1/4", "1/16"],
          ["1011", "x₃ ⊕ x₁ ⊕ x₀", "+−−− −++− +−−− −++−", "−4", "−1/4", "1/16"],
          ["1100", "x₃ ⊕ x₂", "+++− ++++ +++− ++++", "+12", "3/4", "9/16"],
          ["1101", "x₃ ⊕ x₂ ⊕ x₀", "+−++ +−+− +−++ +−+−", "+4", "1/4", "1/16"],
          ["1110", "x₃ ⊕ x₂ ⊕ x₁", "++−+ ++−− ++−+ ++−−", "+4", "1/4", "1/16"],
          ["1111", "x₃ ⊕ x₂ ⊕ x₁ ⊕ x₀", "+−−− +−−+ +−−− +−−+", "−4", "−1/4", "1/16"],
        ],
      },
      after: [
        "Three things can be read off. First, the row z = 0000 sums to 0, so the all-zeros string never appears and every shot says “balanced”, as the promise guarantees. Second, all eight strings with z₃ = 0 vanish. That is not a coincidence: f(x ⊕ 1000) = 1 ⊕ f(x) for every x (moving the window by 8 flips it), and for any z with z₃ = 0 the inputs x and x ⊕ 1000 contribute equal parities with opposite signs, so they cancel in pairs. Any function with such an antisymmetry f(x ⊕ s) = 1 ⊕ f(x) is automatically balanced, and its output always satisfies z·s = 1.",
        "Third, the dominant string 1100 has probability 9/16. The parity x₃ ⊕ x₂ is exactly the range test 4 ≤ x ≤ 11, the same window shifted up by one, and it agrees with f on 14 of the 16 inputs (they differ only at x = 3 and x = 11). Agreement on 14 and disagreement on 2 gives amplitude (14 − 2)/16 = 3/4. In general the output distribution is the squared Walsh–Hadamard spectrum of f: P(z) measures how strongly f correlates with the parity z·x, and the decision rule looks only at z = 0…0.",
      ],
    },
    {
      heading: "Breaking the promise: an off-by-one comparator and a bent function",
      body: [
        "The amplitude formula never used the promise, so the circuit’s behaviour on any function can be computed. If f is 1 on k of the N = 2ⁿ inputs, a(0…0) = (N − 2k)/N and P(0…0) = (1 − 2k/N)². Two four-bit cases show what that means, one realistic and one extreme.",
        "Off-by-one. Suppose the oracle was meant to be the balanced range test above but was written with ≤ 11 instead of ≤ 10. It is now 1 on 9 inputs. P(0000) = ((16 − 18)/16)² = (−1/8)² = 1/64. The rest of the probability is 49/64 on 1100 (the function now differs from x₃ ⊕ x₂ only at x = 3, so the amplitude is (15 − 1)/16 = 7/8) and 1/64 on each of the other 14 strings. A user who trusts the promise reads “balanced” on 63 shots in 64 and “constant” on the 64th; neither label is true.",
        "Bent function. Take f(x) = x₀x₁ ⊕ x₂x₃, the inner product of (x₀, x₂) with (x₁, x₃), which is 1 on 6 inputs. Every one of the 16 output strings has amplitude ±1/4 and probability exactly 1/16, including 0000. Functions whose Walsh spectrum is perfectly flat like this are called bent; they are as far as possible from every parity, so the Hadamard layer spreads them evenly. For Deutsch–Jozsa this is the least informative case: the output is a uniformly random 4-bit string, and P(0000) = 1/16 agrees with the formula (1 − 12/16)² = 1/16.",
      ],
      table: {
        caption: "Output statistics for four-bit oracles inside and outside the promise. QuantumAtlas calculation in exact fractions, 23 December 2026",
        headers: ["Oracle f", "Inputs with f = 1 (k)", "Promise holds?", "P(0000)", "Largest single outcome", "Strings with P > 0"],
        rows: [
          ["Constant 0", "0", "Yes (constant)", "1", "0000, probability 1", "1"],
          ["Range test 3 ≤ x ≤ 10", "8", "Yes (balanced)", "0", "1100, probability 9/16", "8"],
          ["Off-by-one range test 3 ≤ x ≤ 11", "9", "No", "1/64 ≈ 0.016", "1100, probability 49/64", "16"],
          ["Bent function x₀x₁ ⊕ x₂x₃", "6", "No", "1/16 = 0.0625", "All 16 tied at 1/16", "16"],
        ],
      },
      after: [
        "So what do the output probabilities mean once the promise fails? Repeating the circuit m times and counting the fraction of 0…0 estimates (1 − 2k/N)², the squared bias of f. That is a statistical test of how unbalanced f is, not an exact decision, and its accuracy improves only like 1/√m. A classical sampler counting ones in m random queries estimates k/N just as well, so outside the promise there is no query advantage. No output string ever certifies that the promise held.",
      ],
    },
    {
      heading: "Exact, zero-error and bounded-error classical algorithms compared",
      body: [
        "The size of the quantum advantage depends on which classical standard is used: a deterministic algorithm must always be right and uses no randomness; a zero-error randomised (Las Vegas) algorithm may use randomness but must never be wrong, and is charged its expected number of queries; a bounded-error (Monte Carlo) algorithm may be wrong with probability at most ε on every input.",
      ],
      bullets: [
        "Deterministic: 2ⁿ⁻¹ + 1 queries in the worst case. An adversary answers 0 to the first 2ⁿ⁻¹ distinct queries; both the constant-0 function and a balanced function that is 1 on every unqueried input remain possible. At n = 4 that is 9 queries; at n = 20, 524,289; at n = 50, 562,949,953,421,313.",
        "Zero-error randomised: no better in the worst case. On a constant function the algorithm only ever sees equal answers, and it may not stop until it has seen 2ⁿ⁻¹ + 1 distinct inputs, whatever its random choices. On a balanced function it can stop as soon as two answers differ. Querying distinct random inputs, the expected number of queries on a balanced function is 7/3 at n = 2, 13/5 at n = 3, 25/9 ≈ 2.78 at n = 4 and approaches 3 from below as n grows (2.996 at n = 10); a simulation of 100,000 runs on the range test gave 2.781.",
        "Bounded-error randomised: query k random inputs and answer “constant” only if all k agree. A constant function is never misjudged; a balanced function is misjudged when all k answers happen to agree. With independent inputs that probability is 2 × (1/2)ᵏ = 2^(1−k), independent of n.",
      ],
      table: {
        caption: "One-sided error of the k-query sampler on a balanced function. Independent inputs: 2^(1−k). Distinct inputs: 2·C(N/2, k)/C(N, k), N = 2ⁿ. QuantumAtlas calculation, 23 December 2026",
        headers: ["Queries k", "Error, independent inputs (any n)", "Error, distinct inputs, n = 4", "Error, distinct inputs, n = 20"],
        rows: [
          ["2", "0.5", "7/15 ≈ 0.467", "≈ 0.4999995"],
          ["3", "0.25", "1/5 = 0.2", "≈ 0.2499993"],
          ["4", "0.125", "1/13 ≈ 0.0769", "≈ 0.1249993"],
          ["5", "0.0625", "1/39 ≈ 0.0256", "≈ 0.0624994"],
          ["8", "0.0078", "1/6,435 ≈ 0.000155", "≈ 0.0078123"],
          ["9", "0.0039", "0 (9 = 2³ + 1, deterministic bound reached)", "≈ 0.0039061"],
          ["11", "0.00098", "0", "≈ 0.00097651"],
          ["21", "9.5 × 10⁻⁷", "0", "≈ 9.53 × 10⁻⁷"],
        ],
      },
      after: [
        "Reading the table: to push the error below 1% takes 8 queries, below 0.1% takes 11, and below one in a million takes 21, and none of these numbers grows with n. At n = 20 the two columns differ only in the sixth or seventh significant figure, because 21 draws from a million inputs rarely repeat. The quantum algorithm uses one query with zero error. Against the bounded-error sampler the saving is therefore a constant: 1 query against about 1 + log₂(1/ε). The exponential gap is between exact quantum and deterministic (or zero-error) classical computation only; Simon’s problem is the usual first example of a gap against randomised algorithms.",
      ],
    },
    {
      heading: "What the single query costs in gates: phase oracle against bit-flip oracle",
      body: [
        "Query counting hides the oracle’s cost. The oracles on this page were built in Qiskit three ways and transpiled to {CX, RZ, SX, X} at optimisation level 3 with all-to-all connectivity (five transpiler seeds gave identical counts): a phase oracle from the algebraic normal form (ANF), with a Z per single-variable term and a multi-controlled Z per product term; a generic diagonal gate built from the 16-entry sign table; and the bit-flip oracle on an ancilla, with a CNOT or multi-controlled X per ANF term. Qiskit’s Operator check confirmed the ANF and truth-table oracles are the same unitary.",
        "The range test has ANF x₃ ⊕ x₂ ⊕ x₀x₁ ⊕ x₀x₁x₂, so its phase oracle is Z on x₃, Z on x₂, a CZ on x₀ and x₁ and a CCZ on x₀, x₁ and x₂. The off-by-one version needs six ANF terms, including x₀x₁x₂x₃, so for it the truth-table circuit is cheaper. The bent function needs two CZ gates; the parity needs no two-qubit gates at all.",
      ],
      table: {
        caption: "CX counts for the oracle alone (not the Hadamards), four input bits. QuantumAtlas transpilation with Qiskit 2.6.3, optimisation level 3, basis CX/RZ/SX/X, all-to-all connectivity, 23 December 2026",
        headers: ["Oracle f", "ANF terms", "Phase oracle from ANF: CX", "Generic truth-table diagonal: CX", "Bit-flip oracle with ancilla: CX"],
        rows: [
          ["Parity x₀ ⊕ x₁ ⊕ x₂ ⊕ x₃", "4 (all linear)", "0", "6", "4"],
          ["Bent x₀x₁ ⊕ x₂x₃", "2", "2", "14", "12"],
          ["Range test 3 ≤ x ≤ 10", "4", "7", "12", "19"],
          ["Off-by-one 3 ≤ x ≤ 11", "6", "33", "14", "69"],
        ],
      },
      code: {
        caption: "Build the range-test phase oracle, run Deutsch–Jozsa on a statevector and count the oracle’s gates. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3 and Qiskit 2.6.3",
        lines: [
          "from qiskit import QuantumCircuit, transpile",
          "from qiskit.circuit.library import DiagonalGate",
          "from qiskit.quantum_info import Statevector",
          "def anf_phase_oracle(terms, n=4):          # (-1)^f(x) from the ANF of f",
          "    qc = QuantumCircuit(n)",
          "    for t in terms:                          # each term is a tuple of qubits",
          "        if len(t) == 1: qc.z(t[0])",
          "        else: qc.mcp(3.141592653589793, list(t[:-1]), t[-1])   # multi-controlled Z",
          "    return qc",
          "window = [(0, 1), (2,), (0, 1, 2), (3,)]   # f = x0x1 + x2 + x0x1x2 + x3, true on 3..10",
          "f = [1 if 3 <= x <= 10 else 0 for x in range(16)]",
          "dj = QuantumCircuit(4); dj.h(range(4))",
          "dj.compose(anf_phase_oracle(window), inplace=True); dj.h(range(4))",
          "probs = Statevector(dj).probabilities_dict()",
          "print({str(k): round(float(v), 4) for k, v in probs.items() if v > 1e-12})",
          "basis = ['cx', 'rz', 'sx', 'x']",
          "diag = QuantumCircuit(4); diag.append(DiagonalGate([(-1) ** b for b in f]), range(4))",
          "for name, qc in [('ANF phase oracle', anf_phase_oracle(window)),",
          "                 ('truth-table diagonal', diag)]:",
          "    t = transpile(qc, basis_gates=basis, optimization_level=3, seed_transpiler=7)",
          "    ops = t.count_ops()",
          "    print(f'{name}: cx={ops.get('cx', 0)}, 1q={sum(v for k, v in ops.items() if k != 'cx')}, depth={t.depth()}')",
        ],
      },
      after: [
        "Output of that run: the probabilities {1000: 0.0625, 1001: 0.0625, 1010: 0.0625, 1011: 0.0625, 1100: 0.5625, 1101: 0.0625, 1110: 0.0625, 1111: 0.0625}, then “ANF phase oracle: cx=7, 1q=15, depth=16” and “truth-table diagonal: cx=12, 1q=8, depth=19”. The probabilities match the trace table.",
        "How the generic construction scales was checked on random balanced functions, three per size, with the same settings: 0 CX at n = 2 (every balanced two-bit function is a parity or its complement), 2 to 4 at n = 3, 11 to 14 at n = 4, 24 to 28 at n = 5, 56 to 62 at n = 6 and 124 to 126 at n = 7, close to 2ⁿ − 2. A one-query algorithm with an arbitrary truth-table oracle still costs about 2ⁿ two-qubit gates, the same order as reading the truth table classically. Query counts are a fair measure only when the oracle is a cheap circuit, like the range test’s 7 CX.",
      ],
    },
    {
      heading: "Where entanglement enters, and where it does not",
      body: [
        "Collins, Kim and Holton used their ancilla-free form to ask whether Deutsch–Jozsa needs entanglement at all. From the full text: a constant function’s oracle is ± the identity and creates none; for N = 2 (two input bits) the f-controlled gate does not entangle the qubits, so the one- and two-bit cases can run on uncoupled two-state systems and amount to independent one-qubit parity checks; and for more than two bits some balanced functions do create entanglement. They concluded that only cases with more than two input bits are a meaningful test of quantum computation. They added that the 1998 NMR runs could have used a single spin.",
        "The examples on this page fit that picture. The parity oracle is a product of single-qubit Z gates, so the state after it is a product state and the whole circuit is classical in disguise. The bent function’s state after the oracle is also unentangled across the cut x₃x₂ | x₁x₀ (a single Schmidt coefficient of 1), because each CZ acts within one half; it is entangled within each half. The range test is entangled across that cut, with Schmidt coefficients 0.866 and 0.5. Its top qubit x₃ is not entangled with the rest (the purity of its reduced state is exactly 1, because x₃ enters f only as a linear term), while x₀, x₁ and x₂ each have reduced-state purity 0.625. (NumPy, 23 December 2026.)",
      ],
    },
    {
      heading: "What the separation does and does not show about BQP and BPP",
      body: [
        "An oracle separation is a proof that two models differ when both may query the same black box and only queries are counted. Deutsch–Jozsa gives one between exact quantum query algorithms and deterministic classical ones: 1 query against 2ⁿ⁻¹ + 1. In complexity terms that is black-box evidence that exact quantum computation can beat deterministic classical computation. It does not separate BQP from BPP relative to that oracle, because the k-query sampler above puts the problem in BPP with a constant number of queries.",
        "The stronger separations came from the same circuit pattern with other promises. Raz and Tal’s 2019 paper “Oracle Separation of BQP and PH” (STOC 2019) records the line of results: Bernstein and Vazirani proved that in the black-box model BQP is not contained in BPP, and conjectured that it is not contained in the polynomial hierarchy PH; Raz and Tal proved that conjecture. Their quantum algorithm makes one query and runs in O(log N) time, distinguishing their distribution (a variant of Aaronson’s Forrelation) from uniform with advantage Ω(1/log N), while no quasi-polynomial-size constant-depth classical circuit does better than polylog(N)/√N. A one-query algorithm is still at the centre of that separation, with a promise built so that randomness does not help the classical side.",
        "None of this settles the unrelativised questions. BPP versus BQP for ordinary, fully specified inputs remains open, and Deutsch–Jozsa says nothing about it.",
      ],
    },
    {
      heading: "Hardware runs from 1998 to 2024 and what each reported",
      body: [
        "Every hardware run found for this entry is the one-bit case, on two qubits or one ion. The values are the authors’ reported values. QuantumAtlas has not reproduced them.",
      ],
      table: {
        caption: "Published Deutsch–Jozsa runs on hardware, authors’ reported values (papers opened 23 December 2026)",
        headers: ["Year", "Authors", "Platform", "Qubits and instance", "Reported values"],
        rows: [
          ["1998", "Jones and Mosca (Oxford)", "NMR, cytosine in D₂O, two ¹H spins, 500 MHz", "2 spins; one-bit problem, all four functions", "J = 7.2 Hz, resonance difference 763 Hz; errors described only qualitatively"],
          ["1998", "Chuang, Vandersypen, Zhou, Leung, Lloyd", "NMR, ¹³C-labelled chloroform, ¹H and ¹³C spins", "2 spins; one-bit case", "J ≈ 215 Hz; run ≈ 7 ms against T₂ ≈ 7 s (¹H) and 0.3 s (¹³C); errors qualitative, RF inhomogeneity largest"],
          ["2003", "Gulde et al. (Innsbruck, with Chuang)", "Ion trap, one calcium ion", "Electronic and motional states of one ion; one-bit case", "Full algorithm run with NMR-derived techniques; no numbers on the pages opened"],
          ["2009", "DiCarlo et al. (Yale)", "Superconducting, two qubits with a flux-pulsed controlled-phase gate", "2 qubits; f(x) = 0, 1, x, 1 − x", "Population of the correct output: 0.93(1), 0.93(1), 0.909(6), 0.841(9); T₁ = 1.3 and 0.8 µs"],
          ["2024", "Singh and Prakash (Dayalbagh Educational Institute)", "IonQ Aria-1 trapped-ion computer via Amazon Braket", "One-bit case, bare and encoded in the [[4,2,2]] error-detecting code", "4,096 shots per run; statistical distance from ideal fell by (88.7 ± 4.6)% on average with encoding; post-selection kept 0.950 to 0.958 of shots"],
        ],
      },
      after: [
        "What these runs showed: that the gates of each new platform could be controlled precisely enough to make a known interference pattern appear, and later, that an error-detecting code could reduce the noise on a small algorithm. What they did not show: any computational advantage. A one-bit Deutsch problem needs two classical queries against one quantum query, and by Collins, Kim and Holton’s analysis such small instances need no entanglement. Chuang and colleagues note that their one-bit instance is also the simplest case of Simon’s algorithm, a reminder that these were demonstrations of a pattern rather than of a size.",
      ],
    },
    {
      heading: "Reading a noisy Deutsch–Jozsa result, and claims built on one",
      body: [
        "On real hardware the all-zeros rule must be replaced by a vote over several shots. The 2009 Yale table makes this concrete. In their two-qubit circuit the answer sits on one qubit; adding the populations of the two output states that share the correct value of that qubit gives a per-shot probability of reading the right answer of 0.98 and 0.97 for the two constant functions, 0.94 for f(x) = x and 0.881 for f(x) = 1 − x. That is a QuantumAtlas calculation from their Table I, not a number the authors state. If each shot is independent with success probability p, a majority vote over m shots (m odd) is wrong with probability Σ C(m, j) pʲ (1 − p)^(m−j) over j ≤ (m − 1)/2.",
      ],
      table: {
        caption: "Majority-vote error over m independent shots, using per-shot success probabilities derived from DiCarlo et al. (2009), Table I. QuantumAtlas calculation, 23 December 2026",
        headers: ["Shots m", "Error at p = 0.881 (worst function)", "Error at p = 0.98 (best function)"],
        rows: [
          ["1", "0.119", "0.02"],
          ["3", "0.039", "0.0012"],
          ["5", "0.014", "7.8 × 10⁻⁵"],
          ["9", "0.0020", "3.8 × 10⁻⁷"],
          ["11", "0.00077", "2.7 × 10⁻⁸"],
          ["15", "0.00012", "1.5 × 10⁻¹⁰"],
        ],
      },
      after: [
        "On that 2009 device, then, a verdict with error below 0.1% for every function would take 11 shots, about the same as the 11 classical queries needed for the same error. The comparison is loose (shots and queries are different resources, and newer devices have lower error), but it shows why “one query” is an ideal-machine statement. When a paper or news story cites a Deutsch–Jozsa run, three questions settle most of it: how many input bits, which balanced functions, and how many shots stood behind each verdict.",
      ],
    },
    {
      heading: "Teaching role and open threads",
      body: [
        "Deutsch–Jozsa stays in courses because it is the smallest algorithm in which all four ingredients of the hidden-subgroup family appear and can be checked by hand: a uniform superposition, a phase oracle produced by kickback, a Hadamard transform that turns the oracle’s signs into a spectrum, and a measurement that reads one coefficient of that spectrum. The range test adds a fifth idea that parity examples hide: the output is the whole squared Walsh spectrum of f, of which the answer uses one coefficient.",
        "Questions it raises are about the model rather than the algorithm: which promise problems admit exact one-query quantum algorithms, and how much smaller exact quantum query complexity can be than deterministic complexity. For hardware, the open question is still Collins, Kim and Holton’s: does a run use enough input bits, and a hard enough function, to need entanglement? The lessons on phase kickback and interference in circuits cover the building blocks; the Bernstein–Vazirani and Simon pages continue the line.",
      ],
    },
  ],
  refs: [
    { title: "Quantum theory, the Church–Turing principle and the universal quantum computer", url: "https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf", publisher: "D. Deutsch, Proceedings of the Royal Society of London A 400, 97–117 (1985); author’s copy", note: "Opened 23 December 2026. Read Section 3 on parallel processing: the computation of f(0) ⊕ f(1), the four outcomes zero, one, fail and error, the probability 1/2 of “fail” whatever f is, and the journal details with the received date of 13 July 1984." },
    { title: "Rapid solution of problems by quantum computation", url: "https://scilit.com/publications/5da96c454eb366f4c68a8ce572679ddb", publisher: "D. Deutsch and R. Jozsa, Proceedings of the Royal Society of London A 439, 553–558 (1992); Scilit record", note: "Opened 23 December 2026. Checked volume 439, issue 1907, pages 553–558, publication date 8 December 1992, DOI 10.1098/rspa.1992.0167, and the abstract’s claim of certainty in exponentially less time than any classical deterministic computation. The full paper was not available there." },
    { title: "Quantum algorithms revisited (full text)", url: "https://arxiv.org/pdf/quant-ph/9708016", publisher: "R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, arXiv quant-ph/9708016 (1997); Proc. R. Soc. A (1998)", note: "Opened 23 December 2026. Read the full PDF and abstract page and checked Section 2 (original has probability 1/2 of an inconclusive result; new version always definite; Tapp’s independent algorithm), Section 3 (auxiliary qubit |0⟩ − |1⟩ never altered, single f-controlled-NOT against two in the 1992 version, 2ⁿ⁻¹ + 1 classical evaluations), submission date 8 August 1997 and DOI 10.1098/rspa.1998.0164." },
    { title: "Deutsch–Jozsa algorithm as a test of quantum computation (full text)", url: "https://arxiv.org/pdf/quant-ph/9807012", publisher: "D. Collins, K. W. Kim, W. C. Holton, arXiv quant-ph/9807012 (1998); Physical Review A", note: "Opened 23 December 2026. Read the full PDF and abstract page and checked the removal of the auxiliary qubit, the statements that constant oracles and all two-bit cases create no entanglement while some balanced functions on more bits do, the conclusion that only more than two bits is a meaningful test, the remark about the 1998 NMR runs, the submission date 3 July 1998 and DOI 10.1103/PhysRevA.58.R1633." },
    { title: "Implementation of a quantum algorithm to solve Deutsch’s problem on a nuclear magnetic resonance quantum computer (full text)", url: "https://arxiv.org/pdf/quant-ph/9801027", publisher: "J. A. Jones and M. Mosca, arXiv quant-ph/9801027 (1998); Journal of Chemical Physics", note: "Opened 23 December 2026. Read the full PDF and abstract page and checked the cytosine sample (50 mM in D₂O), the two ¹H spins, the 500 MHz home-built spectrometer at Oxford, J = 7.2 Hz and the 763 Hz frequency difference, that all four functions were run, and that imperfections are described only qualitatively; submitted 14 January 1998, DOI 10.1063/1.476739." },
    { title: "Experimental realization of a quantum algorithm", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9801037", publisher: "I. L. Chuang, L. M. K. Vandersypen, X. Zhou, D. W. Leung, S. Lloyd, arXiv quant-ph/9801037 (1998); Nature", note: "Opened 23 December 2026. Read the full text (ar5iv HTML) and the arXiv abstract page and checked the ¹³C-labelled chloroform sample at 200 mM in d6-acetone, J ≈ 215 Hz, T₁ and T₂ values, the ≈ 7 ms experiment length, three summed experiments, the qualitative error discussion, the remark that the instance is also the simplest Simon’s case, and DOI 10.1038/30181." },
    { title: "Implementation of the Deutsch–Jozsa algorithm on an ion-trap quantum computer", url: "https://ideas.repec.org/a/nat/nature/v421y2003i6918d10.1038_nature01336.html", publisher: "S. Gulde et al., Nature 421, 48–50 (2003); RePEc/IDEAS record", note: "Opened 23 December 2026. Checked the full author list, Nature volume 421 issue 6918 pages 48–50, January 2003, DOI 10.1038/nature01336, and the abstract: one calcium ion, electronic and motional states as qubits, NMR-derived techniques. The full text was paywalled, so no numerical results are quoted." },
    { title: "Demonstration of two-qubit algorithms with a superconducting quantum processor (full text)", url: "https://arxiv.org/pdf/0903.2030", publisher: "L. DiCarlo et al., arXiv 0903.2030 (2009); Nature", note: "Opened 23 December 2026. Read the full PDF and checked Table I’s Deutsch–Jozsa rows (populations 0.93(1), 0.93(1), 0.909(6), 0.841(9) for f₀ to f₃ with all four output populations each), that constant functions put the answer qubit in |1⟩ and balanced in |0⟩, T₁ of 1.3 and 0.8 µs, T₂* of 1.8 and 1.2 µs, and the 30 ns controlled-phase pulse." },
    { title: "Fault-tolerant implementation of the Deutsch–Jozsa algorithm (full text)", url: "https://arxiv.org/pdf/2412.04791", publisher: "D. Singh and S. Prakash, arXiv 2412.04791 (2024, v2 2025)", note: "Opened 23 December 2026. Read the full PDF and abstract page and checked the IonQ Aria-1 device accessed through Amazon Braket, the [[4,2,2]] code without ancillae, the four one-bit oracles, 4,096 shots, Table III statistical distances and post-selection ratios, and the average noise reduction of (88.7 ± 4.6)%; first submitted 6 December 2024." },
    { title: "Oracle separation of BQP and PH", url: "https://par.nsf.gov/servlets/purl/10121211", publisher: "R. Raz and A. Tal, STOC 2019; NSF Public Access Repository copy", note: "Opened 23 December 2026. Read the full paper and checked the abstract (one-query, O(log N)-time quantum algorithm, advantage Ω(1/log N), classical constant-depth bound polylog(N)/√N, oracle with BQP not in PH) and the introduction’s statements that Bernstein and Vazirani proved BQP is not in BPP in the black-box model and conjectured the PH separation, and that the distribution is a variant of Aaronson’s Forrelation." },
  ],
};
