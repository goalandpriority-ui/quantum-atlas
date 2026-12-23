import type { DeepProfile } from "../deepTypes";

export const bernsteinVazirani: DeepProfile = {
  "checkedOn": "December 23, 2026",
  "sections": [
    {
      "heading": "What Bernstein and Vazirani proved in 1993 and 1997",
      "body": [
        "“Quantum complexity theory” is mostly about machines, not this circuit. The SIAM Journal on Computing version (volume 26, number 5, October 1997, received March 1996) defines quantum Turing machines carefully, constructs a universal one with only polynomial slowdown, shows that O(log T) bits of precision per amplitude are enough for a T-step computation, and proves BPP ⊆ BQP ⊆ P^#P. A footnote records the preliminary version in the proceedings of the 25th ACM Symposium on Theory of Computing, 1993.",
        "The oracle result is the part that made the parity problem famous. The basic task, finding s from f(x) = s·x, is called the Fourier sampling problem in IBM’s course, because measuring after the Hadamard transform samples from the Fourier spectrum of (−1)^f, and for a parity that spectrum has a single nonzero entry. On its own this gives only 1 query against n. Bernstein and Vazirani therefore built a tree: the answer bits that the top-level parity needs are not handed over by the oracle but must each be computed by solving a smaller Fourier sampling instance, and so on down several levels. The journal version states the outcome as a problem solvable in polynomial time on a quantum Turing machine that cannot be solved in n^(o(log n)) time on a probabilistic Turing machine with any fixed error probability below 1/2, relative to an oracle.",
        "Two remarks put that result in context. First, it is a statement relative to an oracle, so it shows what cannot be proved by methods that work for every oracle, not that quantum computers beat classical ones on unrelativized problems; the dictionary entry on oracle separation explains this distinction. Second, the stated classical bound, n^(o(log n)), is superpolynomial but far below exponential. Scott Aaronson’s 2002 paper argues from the other side that the Bernstein–Vazirani algorithm for recursive Fourier sampling is not far from optimal, introducing a quantity he calls the nonparity coefficient, and suggests that the cost of uncomputing garbage at each level is a real limit, not an artefact of the construction.",
        "The recursion counts, with the classical n^h strategy against the quantum 2^h or 4^h queries, are worked through in the Learning Centre lesson The Bernstein-Vazirani Algorithm, so this page does not repeat them. The journal paper also notes that Simon strengthened the separation in the time parameter soon afterwards; the Simon’s algorithm page covers that exponential case."
      ]
    },
    {
      "heading": "Tracing s = 11001 through every stage",
      "body": [
        "The example uses five input qubits q₁ to q₅, written left to right in the same order as the characters of s, and one ancilla a. With s = 11001 the oracle is CNOT(q₁→a), CNOT(q₂→a), CNOT(q₅→a), in that order. The lessons on this site use secrets such as 100, 101, 110, 1011 and 1101; 11001 was chosen because it has a 0 in the middle, a 1 at both ends and a weight of three, so the ancilla error case below removes a bit from the end rather than the start.",
        "Every number in the table was computed with a six-qubit state vector in NumPy. The column “readout if stopped here” applies the final Hadamard layer to the inputs at that point and records what the measurement would give; it shows each CNOT writing exactly one bit."
      ],
      "table": {
        "caption": "Amplitude trace for s = 11001 (QuantumAtlas calculation in NumPy 2.5.3). Amplitudes are for the input register with the ancilla factored out as |−⟩ from row 2 on.",
        "headers": [
          "Stage",
          "Input-register state",
          "Non-zero amplitudes",
          "Values",
          "Readout if stopped here"
        ],
        "rows": [
          [
            "Start",
            "|00000⟩, ancilla |1⟩",
            "1",
            "1",
            "00000"
          ],
          [
            "H on all six qubits",
            "Σₓ |x⟩ / √32",
            "32",
            "+0.1768 each",
            "00000 (H undoes H)"
          ],
          [
            "After CNOT(q₁→a)",
            "Σₓ (−1)^(x₁) |x⟩ / √32",
            "32",
            "16 at +0.1768, 16 at −0.1768",
            "10000"
          ],
          [
            "After CNOT(q₂→a)",
            "Σₓ (−1)^(x₁⊕x₂) |x⟩ / √32",
            "32",
            "16 positive, 16 negative",
            "11000"
          ],
          [
            "After CNOT(q₅→a)",
            "Σₓ (−1)^(x₁⊕x₂⊕x₅) |x⟩ / √32",
            "32",
            "16 positive, 16 negative",
            "11001"
          ],
          [
            "H on the five inputs",
            "|11001⟩",
            "1",
            "1.0000",
            "11001 with probability 1"
          ]
        ]
      },
      "after": [
        "The sixteen inputs that carry a minus sign at the end are those with an odd number of 1s among positions 1, 2 and 5. In the final step, output y collects (1/32) Σₓ (−1)^((s ⊕ y)·x). For y = s the exponent is always 0 and the sum is 32; for any other y, s ⊕ y is a nonzero string, exactly half of the 32 inputs give an odd dot product with it, and the sum is 0. NumPy gives every one of the 31 wrong outputs a probability below 10⁻³².",
        "The per-qubit view gives the same answer with less arithmetic. Each CNOT with the ancilla in |−⟩ turns its control from |+⟩ into |−⟩ and leaves everything else as it was, so after the oracle the register is the product |−⟩|−⟩|+⟩|+⟩|−⟩. Every qubit is in an eigenstate of X throughout the middle of the circuit, a fact the next section uses."
      ]
    },
    {
      "heading": "One error on one oracle CNOT, computed",
      "body": [
        "A real CNOT can fail. The simplest question is what happens if exactly one Pauli error strikes the two qubits of one oracle CNOT, just after it acts, with everything else perfect. Because every qubit between the Hadamard layers is in |+⟩ or |−⟩, a bit flip X on any of them only multiplies the state by +1 or −1, a global sign that no measurement can see. A phase flip Z is different: it swaps |+⟩ and |−⟩. On an input qubit it flips that output bit. On the ancilla it turns |−⟩ into |+⟩, after which the remaining CNOTs kick back nothing, so the bits they would have written are lost. Y = iXZ behaves like Z.",
        "The table lists the computed output for each case and each of the three oracle CNOTs of s = 11001. Every entry in the first seven rows is a single output with probability 1."
      ],
      "table": {
        "caption": "Output of the s = 11001 circuit with one error placed right after one oracle CNOT (QuantumAtlas calculation in NumPy 2.5.3). CNOT 1 has control q₁, CNOT 2 has control q₂, CNOT 3 has control q₅; all target the ancilla.",
        "headers": [
          "Error",
          "After CNOT 1",
          "After CNOT 2",
          "After CNOT 3"
        ],
        "rows": [
          [
            "X on the control",
            "11001",
            "11001",
            "11001"
          ],
          [
            "X on the ancilla",
            "11001",
            "11001",
            "11001"
          ],
          [
            "X on both qubits",
            "11001",
            "11001",
            "11001"
          ],
          [
            "Z on the control",
            "01001",
            "10001",
            "11000"
          ],
          [
            "Z on the ancilla",
            "10000",
            "11000",
            "11001"
          ],
          [
            "Y on the control",
            "01001",
            "10001",
            "11000"
          ],
          [
            "Y on the ancilla",
            "10000",
            "11000",
            "11001"
          ],
          [
            "X on the ancilla halfway through a CNOT built as H, CZ, H",
            "00000",
            "10000",
            "11000"
          ],
          [
            "One of the 15 two-qubit Paulis, uniformly at random: P(11001)",
            "3/15 = 0.200",
            "3/15 = 0.200",
            "7/15 ≈ 0.467"
          ],
          [
            "That CNOT suffers such an error with probability 1%: P(11001)",
            "0.99200",
            "0.99200",
            "0.99467"
          ]
        ]
      },
      "code": {
        "caption": "Single-error check for s = 11001; after=1 places the error after the second oracle CNOT (control q₂). Run on 23 December 2026 with Python 3.13, NumPy 2.5.3.",
        "lines": [
          "import numpy as np",
          "from functools import reduce",
          "I, X, Z, H = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1, -1]), np.array([[1, 1], [1, -1]]) / 2**0.5",
          "s, n = '11001', 5                      # qubits 0-4 hold s left to right, qubit 5 is the ancilla",
          "def on(g, q): return reduce(np.kron, [g if k == q else I for k in range(n + 1)])",
          "def cx(c, t):",
          "    U = np.zeros((64, 64))",
          "    for i in range(64):",
          "        b = [int(ch) for ch in format(i, '06b')]; b[t] ^= b[c]",
          "        U[int(''.join(map(str, b)), 2), i] = 1",
          "    return U",
          "def run(err=None, after=None):         # err: Pauli on one qubit, applied after oracle CNOT number `after`",
          "    st = reduce(np.kron, [H] * 6) @ np.eye(64)[1]",
          "    for k, c in enumerate([i for i, ch in enumerate(s) if ch == '1']):",
          "        st = cx(c, 5) @ st",
          "        if k == after: st = err @ st",
          "    st = on(H, 0) @ on(H, 1) @ on(H, 2) @ on(H, 3) @ on(H, 4) @ st",
          "    p = (st**2).reshape(32, 2).sum(1)",
          "    return {format(y, '05b'): round(float(v), 3) for y, v in enumerate(p) if v > 1e-9}",
          "print('no error      ', run())",
          "print('X on ancilla  ', run(on(X, 5), after=1))",
          "print('X on control  ', run(on(X, 1), after=1))",
          "print('Z on control  ', run(on(Z, 1), after=1))",
          "print('Z on ancilla  ', run(on(Z, 5), after=1))"
        ]
      },
      "after": [
        "Output of the listing: no error gives {'11001': 1.0}; X on the ancilla and X on the control both give {'11001': 1.0}; Z on the control gives {'10001': 1.0}; Z on the ancilla gives {'11000': 1.0}.",
        "Three lessons follow. Which Pauli occurs matters more than where: only errors with a Z component do damage. Position still matters for ancilla errors, because a Z on the ancilla after the last CNOT does nothing, while one after the first CNOT of a longer secret wipes every later bit. And “bit flip” depends on the frame: the row with X inside a CNOT compiled as H, CZ, H shows that a bit flip on the ancilla while it sits in the computational basis acts like a Z on the outer circuit just before that CNOT, deleting the CNOT’s own bit too. Under uniform two-qubit depolarizing noise on CNOT 1 or 2, the wrong outputs split evenly, 4/15 ≈ 0.267 each, between the three strings that lose the control’s bit, the later bits, or both."
      ]
    },
    {
      "heading": "A simulated noisy run of the 11001 circuit",
      "body": [
        "Single-error tables explain the shape of the output; a noise model gives its size. The runs below use Qiskit Aer’s noise model with three ingredients, all stated so the numbers can be reproduced: depolarizing_error(p₁, 1) after every H and X gate, depolarizing_error(p₂, 2) after every CNOT, and a symmetric readout error that flips each measured bit with probability r. In Qiskit’s convention depolarizing_error(p) replaces the state by the maximally mixed state with probability p. The circuit was mapped so that the printed bit strings read in the same order as s. These are QuantumAtlas simulations, not device data."
      ],
      "table": {
        "caption": "QuantumAtlas simulation, Qiskit 2.6.3 with Qiskit Aer 0.18.4, 20,000 shots per row, simulator seed 7, secret s = 11001. “Distance 1” is the total share of outputs that differ from s in exactly one bit.",
        "headers": [
          "Noise model (p₁ / p₂ / r)",
          "P(11001)",
          "Distance 1",
          "Two most common wrong outputs"
        ],
        "rows": [
          [
            "None",
            "1.0000",
            "0.0000",
            "none"
          ],
          [
            "0 / 0 / 2%",
            "0.9058",
            "0.0906",
            "10001 (0.0196), 11000 (0.0187)"
          ],
          [
            "0.1% / 1% / 0",
            "0.9757",
            "0.0158",
            "11000 (0.0076), 10000 (0.0053)"
          ],
          [
            "0.1% / 1% / 2%",
            "0.8785",
            "0.1082",
            "11000 (0.0257), 10001 (0.0221)"
          ],
          [
            "0.3% / 3% / 2%",
            "0.8330",
            "0.1343",
            "11000 (0.0406), 01001 (0.0273)"
          ],
          [
            "0.5% / 5% / 5%",
            "0.6762",
            "0.2490",
            "11000 (0.0682), 01001 (0.0517)"
          ]
        ]
      },
      "after": [
        "The readout-only row checks the simulator against arithmetic: five independent 2% bit flips leave all five bits right with probability 0.98⁵ = 0.9039, and the run gave 0.9058 from 20,000 shots. The gate-noise rows show the fingerprint of the previous section. The most common wrong answer is 11000, the string that loses the last bit, because Z-type errors on the q₅ control and on the ancilla before the last CNOT both produce it, and 10000 appears because a Z on the ancilla after CNOT 1 deletes two bits. Readout errors, by contrast, spread evenly over single-bit flips.",
        "The second table scales the same model, 0.1% / 1% / 2%, to more input bits, comparing the hardest secret (all 1s, n CNOTs) with the easiest nonzero one (a single 1, one CNOT). The majority column estimates what five repeated runs with a bitwise majority vote would give, by resampling the simulated shots in groups of five, 20,000 groups per row."
      ]
    },
    {
      "heading": "Scaling the noisy simulation to 16 input bits",
      "body": [
        "Even the one-CNOT secret loses accuracy as n grows, because every extra qubit adds Hadamard and readout errors; the all-ones secret loses more, because each extra CNOT is another chance for a Z-type error. A bitwise majority over five runs recovers most of the loss at these sizes, which is consistent with the hardware papers that report success above a 2/3 threshold rather than per-shot certainty."
      ],
      "table": {
        "caption": "QuantumAtlas simulation, Qiskit 2.6.3 with Qiskit Aer 0.18.4, model 0.1% / 1% / 2% as above, 20,000 shots per secret, seed 7. Majority column: bitwise majority of 5 shots, estimated by resampling (shots treated as independent).",
        "headers": [
          "n",
          "Secret",
          "Oracle CNOTs",
          "P(s), one shot",
          "P(s), majority of 5"
        ],
        "rows": [
          [
            "4",
            "1111",
            "4",
            "0.8921",
            "0.9986"
          ],
          [
            "4",
            "1000",
            "1",
            "0.9125",
            "0.9995"
          ],
          [
            "8",
            "11111111",
            "8",
            "0.7946",
            "0.9935"
          ],
          [
            "8",
            "10000000",
            "1",
            "0.8374",
            "0.9994"
          ],
          [
            "12",
            "111111111111",
            "12",
            "0.7093",
            "0.9863"
          ],
          [
            "12",
            "100000000000",
            "1",
            "0.7685",
            "0.9990"
          ],
          [
            "16",
            "1111111111111111",
            "16",
            "0.6370",
            "0.9748"
          ],
          [
            "16",
            "1000000000000000",
            "1",
            "0.7067",
            "0.9987"
          ]
        ]
      },
      "after": [
        "Five runs are still far fewer than n classical queries at n = 16, but the comparison is no longer 1 against n, and on real devices errors are correlated between shots and between qubits, so majority voting helps less than this independent model suggests."
      ]
    },
    {
      "heading": "Gate counts, routing and what a single query hides",
      "body": [
        "Counting gates instead of queries removes most of the apparent advantage. With a bit oracle, the circuit needs n + 1 qubits, one X and n + 1 Hadamards before the query, n Hadamards after it (2n + 2 single-qubit gates in all), and one CNOT per 1 in s. Over all 32 five-bit secrets the CNOT count averages 2.5 = n/2. Linke and co-authors’ 2017 table lists 10 single-qubit gates for four-bit secrets on the IBM star layout, matching 2n + 2 = 10.",
        "All CNOTs share the ancilla, so on hardware without direct links they need routing. Linke and co-authors list 0 to 4 two-qubit gates for four-bit secrets on a star or fully connected device and 0 to 10 on a linear nearest-neighbour layout. A QuantumAtlas transpile with Qiskit 2.6.3 at optimization level 3, best of 20 seeds, placed s = 1111 on a five-qubit line with 6 CNOTs and s = 11001 on a six-qubit line with 4. Pokharel and Lidar report that their 26-bit circuit needed 44 CNOTs, against 80 with standard three-CNOT swaps, because they moved the ancilla instead of the data qubits and merged each CNOT with the following swap."
      ],
      "table": {
        "caption": "Resources for the bit-oracle circuit. Counts from 2n + 2 and the weight of s are QuantumAtlas arithmetic; routed counts are labelled with their source.",
        "headers": [
          "n",
          "Secret",
          "Qubits",
          "Single-qubit gates",
          "Logical CNOTs",
          "Routed two-qubit count"
        ],
        "rows": [
          [
            "4",
            "1111",
            "5",
            "10",
            "4",
            "6 on a line (QuantumAtlas transpile); 0–10 range on a linear layout (Linke et al., 2017)"
          ],
          [
            "5",
            "11001",
            "6",
            "12",
            "3",
            "4 on a line (QuantumAtlas transpile)"
          ],
          [
            "10",
            "any of 1,024",
            "11",
            "22",
            "0–10",
            "no routing needed on a fully connected ion chain (Wright et al., 2019)"
          ],
          [
            "16",
            "all ones",
            "17",
            "34",
            "16",
            "not computed"
          ],
          [
            "26",
            "all ones",
            "27",
            "54",
            "26",
            "44 CNOTs on a 27-qubit heavy-hex device (Pokharel and Lidar, 2022)"
          ]
        ]
      },
      "after": [
        "The table also shows why the oracle model matters. A classical computer handed the same gate list would read s from the CNOT positions in n steps. The one-query count is meaningful only when the oracle is a black box, or in the learning setting of the next section, where examples come from an outside source that the learner cannot inspect."
      ]
    },
    {
      "heading": "Learning parity with noise: where the quantum edge grows",
      "body": [
        "Suppose that instead of choosing inputs, a learner receives random examples (x, s·x), and each label is wrong with probability η. Recovering s is then the learning-parity-with-noise problem. Without noise, about n examples suffice, solved by Gaussian elimination. With constant noise, the best known classical method is the algorithm of Blum, Kalai and Wasserman, whose Theorem 2 gives 2^(O(n/log n)) time and samples for any constant η below 1/2; their paper also shows that parities depending on only the first O(log n log log n) bits can be learned in polynomial time. No polynomial-time classical algorithm is known.",
        "Cross, Smith and Smolin (IBM, 2014) asked what happens when the examples are quantum: the state 2^(−n/2) Σₓ |x, f(x)⟩ over all n + 1 qubits. Applying a Hadamard to every qubit gives (|0…0, 0⟩ + |s, 1⟩)/√2, so a measurement shows s whenever the label qubit reads 1, half the time. Under classification noise that flips the label, the computed outcome probabilities do not change at all: a QuantumAtlas check with a three-bit secret gave P(s, 1) = P(0…0, 0) = 0.5 both at η = 0 and at η = 0.2, because a bit flip on the label before the Hadamards is a phase flip after them. This is the same X-versus-Z effect as in the CNOT error table.",
        "Their main case is depolarizing noise of strength η on every qubit. Because depolarizing noise looks the same in every basis, each measured bit after the Hadamards is flipped independently with probability η. Keeping only shots whose label reads 1 leaves strings drawn from a mixture of s with bit noise (weight 1 − η) and 0…0 with bit noise (weight η), and a bitwise majority over k retained strings recovers s; the paper shows k = O(log n) suffices. The table below evaluates that procedure exactly with binomial sums, for the hardest secret, all 1s, and a target of 99% for the whole string."
      ],
      "table": {
        "caption": "Quantum learner of Cross, Smith and Smolin under depolarizing noise η, evaluated by QuantumAtlas (exact binomial sums in SciPy 1.18.1). A retained bit is right with probability (1 − η)² + η² where sⱼ = 1 and 1 − η where sⱼ = 0. Entries: odd number of retained strings for P(all bits right) ≥ 0.99, with about twice as many queries in total, since the label reads 1 on half the shots.",
        "headers": [
          "η",
          "Right-bit probability (sⱼ = 1 / sⱼ = 0)",
          "n = 10",
          "n = 100",
          "n = 1,000"
        ],
        "rows": [
          [
            "0.05",
            "0.905 / 0.950",
            "9 (about 18 queries)",
            "13 (about 26)",
            "17 (about 34)"
          ],
          [
            "0.10",
            "0.820 / 0.900",
            "19 (about 38)",
            "27 (about 54)",
            "35 (about 70)"
          ],
          [
            "0.20",
            "0.680 / 0.800",
            "69 (about 138)",
            "101 (about 202)",
            "131 (about 262)"
          ]
        ]
      },
      "after": [
        "Each tenfold increase in n adds a roughly constant number of retained strings (4, 8 and about 30 for the three noise levels), the signature of logarithmic growth, while even noiseless classical learning needs at least n examples. The comparison is between query counts and known algorithms, not a proof: the classical hardness of LPN is a conjecture backed by decades of failed attempts, and the quantum learner needs coherent quantum examples, which a classical data source does not supply.",
        "Ristè and co-authors (BBN and IBM, posted 2015) tested the idea on five superconducting transmon qubits, with two or three data qubits in the main text and four in an extended figure. They report two-qubit gate fidelities of 88–94% and data-qubit readout errors of 20–40%. For n = 2 and key 11, the quantum learner needed less than half as many queries as the classical one to reach 1% error; for n = 3 the best classical solver needed almost an order of magnitude more; and as ancilla noise grew, the classical query count rose by up to two orders of magnitude while the quantum one changed by about a factor of 3. These are the authors’ reported values at very small n; the asymptotic advantage is their theoretical expectation, not something the experiment measured."
      ]
    },
    {
      "heading": "Hardware runs from 2015 to 2022",
      "body": [
        "Because the ideal output is one known string, Bernstein–Vazirani circuits have been run on most hardware types. The table collects runs whose papers were opened for this page. All figures are the authors’ reported values; the experiments differ in secret size, number of secrets tested, whether results were conditioned on the ancilla, and error suppression, so the rows are not a ranking."
      ],
      "table": {
        "caption": "Reported Bernstein–Vazirani and parity-learning experiments. Values as reported by each paper’s authors; years are arXiv posting years.",
        "headers": [
          "Year",
          "Authors",
          "Platform",
          "Secret size",
          "Reported result"
        ],
        "rows": [
          [
            "2015",
            "Ristè et al.",
            "5 superconducting transmons (BBN and IBM)",
            "2 and 3 (4 in extended data)",
            "Quantum learner needed less than half the classical queries for n = 2, key 11, at 1% error"
          ],
          [
            "2016",
            "Fallek et al.",
            "Two- and three-ion ¹⁷¹Yb⁺ chains moved through a surface trap (Georgia Tech Research Institute)",
            "1 and 2",
            "97.6(8)% for n = 1, 80.9(3)% for n = 2; 1.10(3) bits gained per query against 1 classically"
          ],
          [
            "2017",
            "Linke et al.",
            "5-qubit ion trap and IBM Quantum Experience 5-qubit device",
            "4 (all 16 secrets)",
            "85.1(1)% on ions, 72.8(5)% on the superconducting device"
          ],
          [
            "2019",
            "Wright et al.",
            "11-qubit ¹⁷¹Yb⁺ ion system",
            "10 (all 1,024 secrets, 500 shots each)",
            "78% average after conditioning on the ancilla, 73% raw; 899 of 1,024 secrets above 2/3"
          ],
          [
            "2022",
            "Pokharel and Lidar",
            "27-qubit IBM devices ibmq_montreal and ibmq_cairo",
            "up to 26 (Montreal) and 23 (Cairo), n + 1 secrets of form 1…10…0",
            "Time-to-solution exponent λ = 0.60 ± 0.03 on Montreal with dynamical decoupling, below the classical λ = 1"
          ]
        ]
      },
      "after": [
        "Linke and co-authors also report the error budgets behind their comparison: single- and two-qubit gate fidelities of 99.1(5)% and 97(1)% with 95.7(1)% five-qubit readout on the ions, against 99.7% and 96.5% with about 80% readout on the IBM device, and they note that the IBM star layout suits this algorithm because all CNOTs target the central qubit. Wright and co-authors report that success fell as the number of two-qubit gates in the oracle rose, matching the all-ones versus one-hot gap in the simulation above.",
        "Pokharel and Lidar changed the game to make a scaling claim. In their single-shot version the secret changes after every query and the player gets one query and one guess, so a classical player who learns one bit and guesses the rest succeeds with probability 2^(1−n), 1/16 for n = 5 and about 3.0 × 10⁻⁸ for n = 26. They fit the time to solution to 2^(λn): without dynamical decoupling they found λ = 1.13 ± 0.11 on Montreal and 1.28 ± 0.08 on Cairo, a slowdown; with it, 0.98 ± 0.02 on Cairo, indistinguishable from classical, and 0.60 ± 0.03 on Montreal. The authors describe this as a polynomial speedup in the oracle setting over the sizes tested, not the ideal linear scaling, and note that without fault tolerance decoherence will eventually dominate."
      ]
    },
    {
      "heading": "How to read a Bernstein–Vazirani claim",
      "body": [
        "These questions separate what a result showed from what it did not."
      ],
      "bullets": [
        "Which problem? The basic hidden-parity problem has a 1-versus-n query gap. Superpolynomial statements belong to recursive Fourier sampling, and exponential ones to Simon’s problem or to a modified game such as single-shot Bernstein–Vazirani.",
        "Who built the oracle? If the oracle is a gate list the experimenters wrote from s, the run tests hardware, not a computational advantage, because s is visible in the circuit.",
        "Which secrets were tested? Wright and co-authors ran all 1,024 ten-bit secrets and Linke and co-authors all 16 four-bit ones; Pokharel and Lidar ran n + 1 secrets and relied on permutation symmetry. Secrets with more 1s are harder, as the simulation tables show.",
        "Was the output conditioned or post-processed? Wright and co-authors report 78% after conditioning on the ancilla and 73% without it. Majority voting over repeated shots, readout correction and dynamical decoupling all change the headline number.",
        "Queries, gates or time? A one-query claim says nothing about gate count or wall-clock time; a learning claim may count queries while the classical comparison is about running time on noisy data.",
        "Is the classical side proved or conjectured? The 1-versus-n bound and the recursive separation are proofs relative to an oracle; the hardness of learning parity with noise is a well-supported conjecture."
      ],
      "after": [
        "Open questions remain on each strand. For recursive Fourier sampling, Aaronson calls the known quantum algorithm not far from optimal, which leaves its exact quantum cost open. For learning with noise, Cross, Smith and Smolin suggested that several hundred noisy qubits without error correction might give a demonstration beyond classical reach; that has not been reported in the sources opened here. For benchmarking, the open issue is whether scaling results such as Pokharel and Lidar’s extend beyond the 26 bits tested, which the authors themselves flag as untested."
      ]
    }
  ],
  "refs": [
    {
      "title": "Quantum complexity theory (SIAM Journal on Computing 26(5), 1997)",
      "url": "https://cs.miami.edu/home/burt/learning/csc595.251/Bernstein-Vazirani-QTM.pdf",
      "publisher": "SIAM, copy hosted by the University of Miami",
      "note": "Opened 23 December 2026. Checked the journal header (vol. 26, no. 5, pp. 1411–1473, October 1997), received and accepted dates, the footnote on the STOC 1993 preliminary version (pp. 11–20), the n^(o(log n)) probabilistic lower bound stated in the introduction, BPP ⊆ BQP ⊆ P^#P, and the remark crediting Simon’s strengthening and its use by Shor."
    },
    {
      "title": "Fundamentals of quantum algorithms: The Deutsch–Jozsa algorithm (section on the Bernstein–Vazirani problem)",
      "url": "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm",
      "publisher": "IBM Quantum Learning",
      "note": "Opened 23 December 2026. Checked the statement of the problem, that the Deutsch–Jozsa circuit solves it with one query, the one-bit-per-query argument for the classical n-query bound, the name Fourier sampling, and the remarks that the problem is the base case of recursive Fourier sampling and that calling it a separate algorithm is misleading."
    },
    {
      "title": "Quantum Lower Bound for Recursive Fourier Sampling",
      "url": "https://arxiv.org/abs/quant-ph/0209060",
      "publisher": "arXiv (Scott Aaronson, 2002)",
      "note": "Opened 23 December 2026. Abstract page only: checked the claim that the Bernstein–Vazirani algorithm for recursive Fourier sampling is not far from optimal, the role of uncomputing garbage, and the introduction of the nonparity coefficient."
    },
    {
      "title": "Quantum learning robust to noise",
      "url": "https://arxiv.org/pdf/1407.5088",
      "publisher": "arXiv (Cross, Smith and Smolin, IBM, 2014)",
      "note": "Opened 23 December 2026. Full text: checked the quantum example state, the Hadamard-then-postselect learner, the classification-noise and depolarizing-noise analyses, the retained-string mixture with weights 1 − η and η, the O(log n) query claim, and the suggestion of a demonstration with several hundred noisy qubits."
    },
    {
      "title": "Noise-Tolerant Learning, the Parity Problem, and the Statistical Query Model",
      "url": "https://arxiv.org/pdf/cs/0010022",
      "publisher": "arXiv (Blum, Kalai and Wasserman)",
      "note": "Opened 23 December 2026. Full text: checked Theorem 2 (2^(O(k/log k)) samples and time for length-k parity with constant noise below 1/2) and the polynomial-time case for parities on the first O(log n log log n) bits."
    },
    {
      "title": "Demonstration of quantum advantage in machine learning",
      "url": "https://ar5iv.arxiv.org/html/1512.06069",
      "publisher": "arXiv via ar5iv (Ristè et al., 2015)",
      "note": "Opened 23 December 2026. Checked the five-transmon device, data register sizes 2 and 3 (4 in extended data), two-qubit fidelities 88–94%, readout errors, the less-than-half query result for n = 2 and key 11, the order-of-magnitude result for n = 3, and the factor-of-3 versus two-orders-of-magnitude ancilla-noise comparison."
    },
    {
      "title": "Transport Implementation of the Bernstein-Vazirani Algorithm with Ion Qubits",
      "url": "https://ar5iv.arxiv.org/html/1603.05672",
      "publisher": "arXiv via ar5iv (Fallek et al., Georgia Tech Research Institute, 2016)",
      "note": "Opened 23 December 2026. Checked the two- and three-ion surface-trap setup, success of 97.6(8)% for n = 1 and 80.9(3)% for n = 2, the 1.10(3) bits per query figure, and the gate fidelity table."
    },
    {
      "title": "Experimental Comparison of Two Quantum Computing Architectures",
      "url": "https://arxiv.org/pdf/1702.01852",
      "publisher": "arXiv (Linke et al., 2017)",
      "note": "Opened 23 December 2026. Full text: checked the Bernstein–Vazirani success rates 85.1(1)% (ions) and 72.8(5)% (IBM), gate and readout fidelities for both devices, and Table I gate counts (10 single-qubit gates on the star layout; 0–4 two-qubit gates star or fully connected, 0–10 linear)."
    },
    {
      "title": "Benchmarking an 11-qubit quantum computer",
      "url": "https://arxiv.org/pdf/1903.08181",
      "publisher": "arXiv (Wright et al., 2019)",
      "note": "Opened 23 December 2026. Full text: checked the 10-qubit register plus ancilla, all 1,024 oracles at 500 shots each, 78% average success conditioned on the ancilla and 73% raw, 899 of 1,024 above 2/3, and the decline with two-qubit gate count."
    },
    {
      "title": "Demonstration of algorithmic quantum speedup",
      "url": "https://arxiv.org/pdf/2207.07647",
      "publisher": "arXiv (Pokharel and Lidar, 2022)",
      "note": "Opened 23 December 2026. Full text: checked the single-shot game and its 2^(1−n) classical baseline, the devices ibmq_montreal and ibmq_cairo, maximum sizes 26 and 23 with dynamical decoupling, the λ values with and without decoupling, the 44-versus-80 CNOT count for 26 bits, and the authors’ description of the result as a polynomial speedup."
    }
  ]
};
