import type { DeepProfile } from "../deepTypes";

export const quantumStatePreparation: DeepProfile = {
  checkedOn: "December 28, 2026",
  sections: [
    {
      heading: "The four founding results: an integrable-density loader, two CNOT counts and a parameter bound",
      body: [
        "Grover and Rudolph’s 2002 paper sets up the problem for probability distributions. Start with m qubits that already describe 2ᵐ regions of the distribution, add one qubit, and split every region into a left and a right half. Their f(i) is the probability that x lies in the left half of region i, given that it lies in region i, and their angle is θᵢ = arccos √f(i). The circuit computes θᵢ into an ancilla register that starts as |0…0⟩, rotates the new qubit by an amount controlled by that register, and uncomputes the register. Repeating until m = n gives N = 2ⁿ points. The claim is conditional: the process is efficient when the integrals behind f(i) can be computed efficiently, which the authors say holds for log-concave densities such as the normal and exponential families. They also write plainly that they have not solved the general problem of when such a state can be created efficiently.",
        "The arithmetic inside that loop is the expensive part in practice. Computing f(i) coherently means evaluating a cumulative distribution function on the region’s endpoints with reversible adders and multipliers (the quantum arithmetic adders page covers those circuits), then turning the result into a rotation angle. When f has no formula there is nothing to compute, and the method becomes a lookup of 2ⁿ − 1 stored angles.",
        "Möttönen, Vartiainen, Bergholm and Salomaa (arXiv quant-ph/0407010, July 2004) gave the circuit form used by most software. A k-fold uniformly controlled rotation applies a different rotation to one target for each of the 2ᵏ values of k control qubits, and they build it from 2ᵏ CNOTs and 2ᵏ one-qubit rotations. The rotation angles θ follow from the wanted angles α by θ = Mα with M_ij = 2^(−k)(−1)^(b_(j−1)·g_(i−1)), where b is the binary and g the binary reflected Gray code. Stacking these for the RY tree and an RZ tree transforms any n-qubit state into any other with 2ⁿ⁺² − 4n − 4 CNOTs and 2ⁿ⁺² − 5 rotations, and the paper notes that only half are needed when one of the two states is a basis vector. Their parameter count gives a lower bound of ⌈¼(2ⁿ⁺¹ − 3n − 2)⌉ CNOTs, which they attribute to Shende, Markov and Bullock’s argument that each CNOT can bind at most four rotations.",
        "Shende, Bullock and Markov’s 2006 paper (IEEE Transactions on Computer-Aided Design 25, 1000–1010) recasts the same idea as quantum multiplexors, gates that preserve a bit string on their select qubits and apply a different unitary to the data qubits for each string. Their state-preparation theorem is at most 2ⁿ⁺¹ − 2n CNOTs, which they describe as a factor of four from the theoretical lower bound. Plesch and Brukner count parameters slightly differently: a pure n-qubit state has 2ⁿ⁺¹ − 2 real parameters and k CNOTs with surrounding rotations introduce at most 4k + 2n, so k ≥ (2ⁿ⁺¹ − 2n − 2)/4. That is the bound used in the tables on this page; the 3n version differs by at most a few CNOTs (124 against 122 for n = 8).",
      ],
    },
    {
      heading: "Tracing the eight-cell Laplace grid through the angle tree",
      body: [
        "The worked example for this page loads the Laplace density e^(−|x|)/2. Its cumulative distribution is e^x/2 for x < 0 and 1 − e^(−x)/2 for x ≥ 0, so every interval probability has a closed form, which is exactly the condition Grover and Rudolph ask for. The grid is [−4, 4] in eight cells of width 1, cell k = 4q2 + 2q1 + q0 covering [k − 4, k − 3]. The kept mass is 1 − e⁻⁴ = 0.98168, so the tails that are dropped carry 0.01832, and the cell probabilities below are renormalised to sum to 1.",
        "Each cell to the right of 0 carries e⁻¹ times the weight of the one before it, so the right half has probabilities proportional to 1, e⁻¹, e⁻², e⁻³. That geometric pattern is what makes every left-half fraction a logistic number of the form 1/(1 + e^c).",
      ],
      table: {
        caption: "Grover–Rudolph angles for the Laplace grid on [−4, 4] (θ = arccos √f; the gate applied is RY(2θ)). Computed for this page with NumPy 2.5.3 on 28 December 2026; the closed forms were checked against the numerical ratios.",
        headers: ["Level and qubit", "Block", "Left-half fraction f", "Closed form", "θ (rad)", "RY angle 2θ"],
        rows: [
          ["0, q2", "[−4, 4]", "0.50000", "1/2", "0.78540", "1.57080"],
          ["1, q1", "[−4, 0]", "0.11920", "1/(1 + e²)", "1.21828", "2.43657"],
          ["1, q1", "[0, 4]", "0.88080", "1/(1 + e⁻²)", "0.35251", "0.70503"],
          ["2, q0", "[−4, −2] and [−2, 0]", "0.26894", "1/(1 + e)", "1.02559", "2.05118"],
          ["2, q0", "[0, 2] and [2, 4]", "0.73106", "1/(1 + e⁻¹)", "0.54521", "1.09042"],
        ],
      },
      after: [
        "Multiplying down the tree reproduces the amplitudes. For cell 0, [−4, −3], the path is left, left, left: cos(0.78540) · cos(1.21828) · cos(1.02559) = 0.70711 · 0.34526 · 0.51859 = 0.12661, whose square is the cell probability 0.01603. For cell 3, [−1, 0], the path is left, right, right: 0.70711 · sin(1.21828) · sin(1.02559) = 0.70711 · 0.93851 · 0.85502 = 0.56741, square 0.32196. All eight amplitudes from the tree match √p to machine precision in the simulation.",
        "Two features of the table drive the gate count. First, the level-2 fractions repeat within each half, so the rotation on q0 depends on q2 but not on q1. Second, the two level-1 angles add up to π/2 (1.21828 + 0.35251 = 1.57080), and so do the two level-2 angles (1.02559 + 0.54521); this is the mirror symmetry of the density showing up in the angles.",
        "In Möttönen’s compiled form the level-1 multiplexor has mixed angles (1.57080, 0.86577), and the level-2 multiplexor, with wanted angles (2.05118, 2.05118, 1.09042, 1.09042), has mixed angles (1.57080, 0, 0, 0.48038). The Gray code 00, 01, 11, 10 puts the CNOT controls in the order q1, q2, q1, q2; with the two middle rotations equal to zero, the two CNOTs controlled by q1 meet and cancel, leaving 2 + 2 = 4 CNOTs instead of the generic tree’s 2 + 4 = 6. Qiskit’s transpiler at optimisation level 3 reaches the same 4 from the uncompiled tree.",
      ],
    },
    {
      heading: "Why the Laplace grid needs only two CNOTs",
      body: [
        "Four CNOTs is what a generic three-qubit state costs with Qiskit (2³ − 3 − 1 = 4), so the tree has already been squeezed to the generic level. The symmetry allows one more halving. Conditioned on q2 = 1 (the right half), the normalised amplitudes are 0.80244, 0.48671, 0.29520, 0.17905, which factor as (√0.88080, √0.11920) ⊗ (√0.73106, √0.26894): q1 and q0 are independent there. The left half is the same product with both bits flipped.",
        "So the circuit can prepare the left-half product state on both halves and then flip q1 and q0 only where q2 = 1. Before the CNOTs the eight amplitudes are 0.12661, 0.20874, 0.34415, 0.56741 repeated twice; the two CNOTs reverse the second copy, giving the mirrored target. The two RY angles are 2.43657 on q1 and 2.05118 on q0, the same as the left-branch angles in the table, because the starting product is exactly the left-half conditional state.",
        "The two CNOTs cannot be removed. Each qubit of the target is entangled with the rest: the purities of the one-qubit reduced states are 0.66514 for q2, 0.70999 for q1 and 0.89322 for q0 (a product state would give 1 for each). Every single-qubit marginal of the target is an even 50/50 split, and a grid search over real product states finds no better approximation than |+⟩|+⟩|+⟩, the uniform state, whose fidelity with the target is only 0.77739.",
      ],
      code: {
        caption: "Two-CNOT Laplace loader checked against the target and against Qiskit’s StatePreparation. Run on 28 December 2026 with Python 3.13, NumPy 2.5.3 and Qiskit 2.6.3. Output: max amplitude error 3.3e-16; hand-built CNOTs: 2, StatePreparation CNOTs: 2.",
        lines: [
          "import numpy as np",
          "from qiskit import QuantumCircuit, transpile",
          "from qiskit.circuit.library import StatePreparation",
          "from qiskit.quantum_info import Statevector",
          "F = lambda x: 0.5*np.exp(x) if x < 0 else 1 - 0.5*np.exp(-x)  # Laplace CDF",
          "p = np.array([F(k + 1) - F(k) for k in range(-4, 4)])",
          "amp = np.sqrt(p / p.sum())                       # target, index k = 4q2+2q1+q0",
          "f1 = 1 / (1 + np.exp(-2))                         # P(q1=0) in the right half",
          "f0 = 1 / (1 + np.exp(-1))                         # P(q0=0) in the right half",
          "qc = QuantumCircuit(3)",
          "qc.h(2)                                           # sign bit: 50/50",
          "qc.ry(2*np.arccos(np.sqrt(1 - f1)), 1)            # mirrored left-half state",
          "qc.ry(2*np.arccos(np.sqrt(1 - f0)), 0)",
          "qc.cx(2, 1); qc.cx(2, 0)                          # flip both bits if q2 = 1",
          "err = np.max(np.abs(Statevector(qc).data - amp))",
          "gen = QuantumCircuit(3); gen.append(StatePreparation(amp), range(3))",
          "t = transpile(gen, basis_gates=['cx', 'u'], optimization_level=1)",
          "print(f'max amplitude error {err:.1e}')",
          "print('hand-built CNOTs:', qc.count_ops()['cx'], ' StatePreparation CNOTs:', t.count_ops().get('cx', 0))",
        ],
      },
      after: [
        "Two variations show how fragile the saving is. Multiplying amplitude k by the linear phase e^(iπk/4) costs nothing extra by hand, because the phase factorises over the bits: P(π/4) on q0, P(π/2) on q1 and P(π) on q2 keep the circuit at 2 CNOTs. Qiskit’s StatePreparation, given the phased vector, returned 4 CNOTs and depth 9, so a general-purpose synthesis tool does not always find structure that a person can see. Shifting the grid by half a cell, to cells centred on the integers from −3 to 4, makes the probabilities 0.02649, 0.07201, 0.19574, 0.40177, 0.19574, 0.07201, 0.02649, 0.00975; the mirror symmetry is gone, and Qiskit needs the generic 4 CNOTs.",
        "A pure exponential grid, probabilities proportional to e^(−k) for k = 0 to 7, is the extreme case: it is an exact product of three one-qubit states (its fractions are 0.98201, 0.88080 and 0.73106 at every node of each level), and Qiskit returned 0 CNOTs and depth 1.",
      ],
    },
    {
      heading: "CNOT counts from n = 2 to n = 10: Qiskit against the published formulas",
      body: [
        "For generic states structure does not help, so the counts follow the formulas. Random complex vectors were drawn with NumPy’s generator seeded with 2026 (real and imaginary parts standard normal, then normalised), loaded with Qiskit 2.6.3’s StatePreparation and transpiled to CNOT and U gates at optimisation level 1. Every transpiled circuit reproduced its target with fidelity 1 to twelve decimal places. Qiskit’s documentation says StatePreparation uses the isometry synthesis of Iten et al. (2016), and the installed 2.6.3 source routes a plain list of amplitudes through the same Isometry class.",
      ],
      table: {
        caption: "CNOT counts for an arbitrary n-qubit state. Qiskit columns: measured on random complex states, 28 December 2026 (Python 3.13, NumPy 2.5.3, Qiskit 2.6.3). Formula columns evaluated in NumPy. Plesch–Brukner: their table values for n = 4, 5, 6 and their exact even-n formula for n = 8, 10; for odd n they state only the weaker leading bound 115/96 · 2ⁿ. Lower bound: ⌈(2ⁿ⁺¹ − 2n − 2)/4⌉.",
        headers: ["n", "Qiskit CNOTs", "Qiskit depth", "2ⁿ − n − 1 (Bergholm et al.)", "2ⁿ⁺¹ − 2n − 2 (Möttönen et al.)", "2ⁿ⁺¹ − 2n (Shende et al.)", "Plesch–Brukner", "Lower bound"],
        rows: [
          ["2", "1", "3", "1", "2", "4", "–", "1"],
          ["3", "4", "9", "4", "8", "10", "–", "2"],
          ["4", "11", "23", "11", "22", "24", "9", "6"],
          ["5", "26", "53", "26", "52", "54", "26", "13"],
          ["6", "57", "115", "57", "114", "116", "46", "29"],
          ["7", "120", "241", "120", "240", "242", "–", "60"],
          ["8", "247", "495", "247", "494", "496", "215", "124"],
          ["9", "502", "1,005", "502", "1,004", "1,006", "–", "251"],
          ["10", "1,013", "2,027", "1,013", "2,026", "2,028", "919", "507"],
        ],
      },
      after: [
        "Three patterns are worth stating. The Qiskit counts lie exactly on 2ⁿ − n − 1 for every n tried, and the Möttönen column is exactly twice that (2ⁿ⁺¹ − 2n − 2 = 2(2ⁿ − n − 1)). The measured depth is 2ⁿ⁺¹ − 2n − 1, one more than twice the CNOT count, so the circuits are essentially serial. And the ratio of the Qiskit count to the lower bound is 1.97 to 2.00 for every n from 5 to 10, which is the factor that Plesch and Brukner’s 23/24 constant and the open lower-bound question are about.",
        "Scaled to n = 20, a million amplitudes, the formulas give 524,278 CNOTs for the lower bound, 1,002,839 for Plesch and Brukner’s even-n formula, 1,048,555 for 2ⁿ − n − 1 and 2,097,110 for Möttönen et al. None of the exact methods escapes the linear-in-N cost; they differ by a constant factor of at most about 2.",
      ],
    },
    {
      heading: "Trading qubits for depth: Schmidt splits and ancilla-based loaders",
      body: [
        "Plesch and Brukner’s method writes the target as a Schmidt decomposition across two halves of the register, |Ψ⟩ = Σᵢ αᵢ|ψᵢ⟩|φᵢ⟩. It prepares the Schmidt coefficients on the first half, copies the basis labels onto the second half with CNOTs, and then applies one general unitary to each half; the two unitaries act on disjoint qubits and can run at the same time, which is where the depth saving comes from. Their four-qubit circuit uses 1 + 2 + 3 + 3 = 9 CNOTs in depth 5, against 11 CNOTs in depth 11 for the earlier method; for five qubits the count stays at 26 but the depth falls from 26 to 22, and for six qubits the count falls from 57 to 46. Because the halves are prepared with general unitaries, any improvement in unitary synthesis carries over directly.",
        "The ancilla-based papers go much further on depth while leaving the total gate count of order 2ⁿ. Zhang, Li and Yuan’s 2022 Physical Review Letters paper prepares any n-qubit state in depth Θ(n) with an exponential number of ancilla qubits, and a sparse state with d ≥ 2 non-zeros in depth Θ(log(nd)) with O(nd log d) ancillas; they list Hamiltonian simulation, linear systems and QRAM as applications. Sun, Tian, Yang, Yuan and Zhang (arXiv 2108.06150, v3 of February 2023) give a continuous trade-off, depth Õ(2ⁿ/(m + n) + n) with m ancillas and size O(2ⁿ), and depth Θ(4ⁿ/(m + n)) for general unitaries with m = O(2ⁿ/n).",
      ],
      table: {
        caption: "Illustration only: the leading term 2ⁿ/(m + n) + n from Sun et al. for n = 20, with constants and logarithmic factors dropped (computed for this page). It shows the shape of the trade-off, not real circuit depths.",
        headers: ["Ancilla qubits m", "Total qubits n + m", "2ⁿ/(m + n) + n"],
        rows: [
          ["0", "20", "52,449"],
          ["1,024", "1,044", "1,024"],
          ["32,768", "32,788", "52"],
          ["1,048,576", "1,048,596", "21"],
        ],
      },
      after: [
        "Read this way, low-depth loading is a memory-like device: roughly one ancilla per amplitude buys depth close to n. That is why these papers sit close to the QRAM literature, and why a claim of “logarithmic-depth state preparation” should always be read together with its ancilla count.",
      ],
    },
    {
      heading: "Sparse targets: an eight-qubit state with two amplitudes",
      body: [
        "When only a few amplitudes are non-zero, the generic count is wildly pessimistic. Take n = 8 and the state √0.3 |10110010⟩ + √0.7 |01100111⟩, the basis states 178 and 103 (chosen for this page). They differ in bits 0, 2, 4, 6 and 7, a Hamming distance of 5.",
      ],
      bullets: [
        "Write |178⟩ with X gates on the four qubits whose bit is 1 (qubits 1, 4, 5 and 7).",
        "Pick one differing qubit as a pivot, here qubit 0, which is 0 in the first string. Apply RY(1.98231) to it, since 2 arccos √0.3 = 1.98231; the state becomes √0.3 |178⟩ + √0.7 |179⟩.",
        "Apply CNOTs from the pivot to the other differing qubits, 2, 4, 6 and 7. They flip those bits only in the branch where the pivot reads 1, turning 179 into 103.",
        "Total: 4 X gates, 1 RY and 4 CNOTs, h − 1 for Hamming distance h = 5. The simulated state matches the target exactly.",
      ],
      after: [
        "Qiskit’s generic StatePreparation, given the same 256-entry vector, returned a correct circuit with 232 CNOTs and depth 462 in this page’s run, because the isometry method does not look for sparsity. Gleinig and Hoefler’s 2021 Design Automation Conference paper turns the pairwise idea into a general algorithm: it runs in polynomial time and outputs circuits whose size is linear in the number of non-zero amplitudes times the number of qubits. Zhang, Li and Yuan’s sparse result is the low-depth counterpart, at the cost of ancillas.",
      ],
    },
    {
      heading: "Herbert’s objection, measured on the Laplace grid",
      body: [
        "Herbert’s 2021 paper, The Problem with Grover-Rudolph State Preparation for Quantum Monte-Carlo Integration (Physical Review E 103, 063302), asks what happens when the top-level fraction is not known exactly but is estimated by classical sampling, as a generic Monte Carlo pipeline would. Its Theorem 1 states that reaching root-mean-square error ε̂ then needs Ω̃(1/ε̂²) operations, because the mean-squared error from sampling the loaded distribution’s mass falls only like 1/N_s for N_s classical samples, while the quantum estimation error falls like 1/N_q² for N_q queries. The paper exempts densities whose interval integrals can be computed analytically, where the quadratic advantage is kept, and notes that a speed-up may survive for complicated functions of the random variable.",
        "The Laplace grid makes the mechanism concrete. Its grid mean is 0, with left-half and right-half conditional means of −1.00735 and 1.00735 (cell midpoints). If the top fraction is set to 0.5 + δ instead of 0.5, the loaded mean moves by δ · (−1.00735 − 1.00735) = −2.01469 δ, exactly linear in δ, as a direct recomputation confirms (−0.020147 for δ = 0.01).",
      ],
      table: {
        caption: "Classical samples needed so that one standard deviation of a sampled top fraction (σ = √(0.25/N)) shifts the Laplace grid mean by at most ε, compared with estimating the mean directly by classical Monte Carlo (grid variance 1.63133). Computed for this page; an illustration of Herbert’s argument, not a figure from the paper.",
        headers: ["Target ε", "Allowed error in f", "Samples to fix f alone", "Classical samples for the mean itself", "Order of quantum queries, 1/ε"],
        rows: [
          ["10⁻²", "0.0049635", "10,147", "16,313", "100"],
          ["10⁻³", "0.00049635", "1,014,749", "1,631,335", "1,000"],
          ["10⁻⁴", "0.000049635", "101,474,851", "163,133,479", "10,000"],
        ],
      },
      after: [
        "The third and fourth columns differ only by the constant 0.62: fixing a single loader angle by sampling costs about as much as answering the original question classically. With the closed forms 1/(1 + e^c) from the angle table there is no sampling at all, which is the exempt case. The quantum Monte Carlo integration page applies the same theorem to a Gaussian integral; this table shows that the effect does not depend on the Gaussian.",
      ],
    },
    {
      heading: "What the 20-qubit IonQ runs showed, and what they did not",
      body: [
        "The largest loading experiment found for this page is by Jason Iaconis and Sonika Johri of IonQ and Elton Yechao Zhu of Fidelity’s Center for Applied Technology (arXiv 2303.01562, v2 of February 2024, DOI 10.1038/s41534-024-00805-0). They approximate normal distributions by Irwin–Hall distributions, sums of uniform variables whose densities are piecewise polynomials with exact matrix-product-state forms, and compile them to layers of two-qubit blocks of bond dimension 2. Each circuit uses 2(N − 1)D CNOTs for N qubits and D layers. They ran on IonQ’s Aria trapped-ion processor with 10,000 shots per circuit and measured the distance between the sampled and target distributions with the Kolmogorov–Smirnov statistic.",
      ],
      table: {
        caption: "IonQ Aria loading runs as reported by Iaconis, Johri and Zhu (arXiv 2303.01562). The CNOT range is their formula 2(N − 1)D evaluated for this page; all other entries are the authors’ reported values.",
        headers: ["Item", "Reported value"],
        rows: [
          ["Device", "IonQ Aria trapped-ion processor"],
          ["Qubits", "10 to 20 (Irwin–Hall orders 8 and 16; orders 32 and 64 only in noiseless simulation)"],
          ["Layers D", "1 to 3; D = 1 gave the best hardware results"],
          ["CNOTs", "2(N − 1)D: 18 for N = 10, D = 1 up to 114 for N = 20, D = 3; the text says between 20 and 120"],
          ["Shots", "10,000 per circuit"],
          ["Kolmogorov–Smirnov statistic", "Best about 0.09, about 0.15 at the largest sizes, 0.09 to 0.25 over all runs, rising roughly linearly with two-qubit gate count"],
          ["Main error source", "Two-qubit gate noise"],
        ],
      },
      after: [
        "The authors describe this as, to their knowledge, the largest demonstration of state preparation for quantum Monte Carlo applications at the time; that is their claim. What it showed: an approximate loader with a linear number of CNOTs can put a recognisable bell curve on 20 qubits, and the error grows roughly linearly with the number of two-qubit gates, which they identify as the main noise source. What it did not show: an exact loader, a fidelity measurement of the quantum state (the KS statistic only sees the measured distribution, not the phases), or a use of the loaded state inside amplitude estimation. The authors also note that their KS values would pass a 5% significance test only for small sample sizes, about 450 samples at Dₙ = 0.09 and 150 at Dₙ = 0.15.",
      ],
    },
    {
      heading: "How to read a claim of efficient data loading",
      body: [
        "Most announcements about loading data into a quantum computer can be checked against a short list of questions. Each item below points back to a number on this page.",
      ],
      bullets: [
        "Is the target arbitrary or structured? Any loader for arbitrary data must use at least ⌈(2ⁿ⁺¹ − 2n − 2)/4⌉ CNOTs; a much smaller count means the data had structure, and the claim should say which.",
        "Is the count CNOTs, depth or T gates? Depth can be cut to order n with order 2ⁿ ancillas without reducing the total work.",
        "Is the loader exact or approximate? Approximate loaders such as matrix-product-state or trained circuits are shorter, but their error belongs in the final error budget.",
        "Where do the angles come from? If they come from classical sampling, Herbert’s theorem applies to mean estimation; if they come from a closed form, it does not.",
        "Is the state used, or only measured? A hardware histogram shows the probabilities, not the phases, and is not evidence that a later interference step would work.",
        "Would a classical sampler with the same tree do as well? If the task only needs samples, walking the tree classically costs n lookups per sample.",
      ],
    },
  ],
  refs: [
    {
      title: "Creating superpositions that correspond to efficiently integrable probability distributions",
      url: "https://arxiv.org/pdf/quant-ph/0208112",
      publisher: "arXiv:quant-ph/0208112, L. Grover and T. Rudolph (Bell Labs), submitted 15 August 2002",
      note: "Opened 28 December 2026. Full-text PDF and the abstract page. Checked the definition of f(i) as the left-half probability given region i, the angle θᵢ = arccos √f(i), the ancilla register that holds θᵢ and is uncomputed, one qubit added per stage up to n = log N, the log-concave examples (normal and exponential families) and the sentence that the general problem of efficient creation is not solved.",
    },
    {
      title: "Transformation of quantum states using uniformly controlled rotations",
      url: "https://arxiv.org/pdf/quant-ph/0407010",
      publisher: "arXiv:quant-ph/0407010, M. Möttönen, J. J. Vartiainen, V. Bergholm, M. M. Salomaa, submitted 1 July 2004; Quantum Information and Computation 5, 467 (2005) as cited by Plesch and Brukner",
      note: "Opened 28 December 2026. Full-text PDF and the abstract page. Checked the state-to-state counts 2ⁿ⁺² − 4n − 4 CNOTs and 2ⁿ⁺² − 5 rotations, the statement that half the gates suffice when one state is a basis vector, the 2ᵏ-CNOT uniformly controlled rotation, the Gray-code matrix M, the lower bound ⌈¼(2ⁿ⁺¹ − 3n − 2)⌉ attributed to Shende, Markov and Bullock, and the comparisons with Knill’s O(n·2ⁿ) and about 6.3·2ⁿ CNOTs for a QR method.",
    },
    {
      title: "Synthesis of quantum logic circuits",
      url: "https://arxiv.org/pdf/quant-ph/0406176",
      publisher: "arXiv:quant-ph/0406176 (v5, 18 April 2006), V. V. Shende, S. S. Bullock, I. L. Markov; IEEE Transactions on Computer-Aided Design 25(6), 1000–1010 (2006)",
      note: "Opened 28 December 2026. Full-text PDF and the abstract page with the journal reference. Checked the bound of at most 2ⁿ⁺¹ − 2n CNOTs for preparing an arbitrary n-qubit state, the remark that it lies a factor of four from the lower bound, the quantum multiplexor definition, the generic unitary count (23/48)·4ⁿ − (3/2)·2ⁿ + 4/3 and the unitary lower bound ⌈(4ⁿ − 3n − 1)/4⌉.",
    },
    {
      title: "Quantum-state preparation with universal gate decompositions",
      url: "https://arxiv.org/pdf/1003.5760",
      publisher: "arXiv:1003.5760, M. Plesch and Č. Brukner (version dated 17 January 2011)",
      note: "Opened 28 December 2026. Full-text PDF. Checked the bound below 23/24 · 2ⁿ CNOTs for even n and 115/96 · 2ⁿ for odd n, the exact even-n expression, the four-phase Schmidt-decomposition procedure, the table values 11 → 9 (n = 4), 26 → 26 (n = 5) and 57 → 46 (n = 6), depths 11 → 5 and 26 → 22, the lower bounds 6, 13 and 29 from the 4k + 2n parameter count, and that the earlier 2ᵏ − k − 1 count is credited to Möttönen et al. and Bergholm et al. (Physical Review A 71, 052330, 2005).",
    },
    {
      title: "Quantum State Preparation with Optimal Circuit Depth: Implementations and Applications",
      url: "https://arxiv.org/abs/2201.11495v4",
      publisher: "arXiv:2201.11495, X.-M. Zhang, T. Li, X. Yuan; Physical Review Letters 129, 230504 (2022), DOI 10.1103/PhysRevLett.129.230504",
      note: "Opened 28 December 2026. Abstract page only (v4 of 23 April 2023; first submitted 27 January 2022). Checked the depth Θ(n) for any n-qubit state with an exponential number of ancillas, the sparse result Θ(log(nd)) depth with O(nd log d) ancillas for d ≥ 2 non-zeros, the listed applications (Hamiltonian simulation, linear systems, QRAM) and the DOI.",
    },
    {
      title: "Asymptotically Optimal Circuit Depth for Quantum State Preparation and General Unitary Synthesis",
      url: "https://www.arxiv.org/abs/2108.06150",
      publisher: "arXiv:2108.06150, X. Sun, G. Tian, S. Yang, P. Yuan, S. Zhang (v1 13 August 2021, v3 22 February 2023)",
      note: "Opened 28 December 2026. Abstract pages of v3 and v1 only. Checked the state-preparation depth Õ(2ⁿ/(m + n) + n) with m ancillas and size O(2ⁿ), the unitary depth Θ(4ⁿ/(m + n)) for m = O(2ⁿ/n), and the version dates; no journal reference is shown on the page.",
    },
    {
      title: "The Problem with Grover-Rudolph State Preparation for Quantum Monte-Carlo Integration",
      url: "https://arxiv.org/pdf/2101.02240",
      publisher: "arXiv:2101.02240, S. Herbert; Physical Review E 103, 063302 (2021), DOI 10.1103/PhysRevE.103.063302",
      note: "Opened 28 December 2026. Full-text PDF and the v2 abstract page (18 May 2021). Checked Theorem 1 (Ω̃(1/ε̂²) operations for an unbiased estimator when the first-iteration mass is sampled classically), the Θ(1/N_q²) and Θ(1/N_s′) error terms, the exemption for analytically calculable integrals where the quadratic advantage is kept, and the remark that complex functions of the random variable may still give a speed-up.",
    },
    {
      title: "An Efficient Algorithm for Sparse Quantum State Preparation",
      url: "https://www.unixer.de/publications/index.php?pub=420",
      publisher: "N. Gleinig and T. Hoefler, Proceedings of the 58th Design Automation Conference (DAC), ACM, 2021; publication page at unixer.de",
      note: "Opened 28 December 2026. Publication page with abstract. Checked the authors, the DAC 2021 venue, and the abstract’s statements that general-state methods grow exponentially, that many useful states are sparse, and that the algorithm runs in polynomial time and outputs circuits of size linear in the number of non-zero coefficients times the number of qubits.",
    },
    {
      title: "StatePreparation (Qiskit API documentation)",
      url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.circuit.library.StatePreparation",
      publisher: "IBM Quantum documentation, Qiskit 2.6 series",
      note: "Opened 28 December 2026. Checked the constructor StatePreparation(params, num_qubits=None, inverse=False, label=None, normalize=False), the accepted inputs (Statevector, list of amplitudes, label string, integer), the description as complex amplitude state preparation, and the citation of Iten et al., Quantum circuits for isometries, Physical Review A 93, 032318 (2016) as the synthesis method.",
    },
    {
      title: "Quantum State Preparation of Normal Distributions using Matrix Product States",
      url: "https://arxiv.org/pdf/2303.01562",
      publisher: "arXiv:2303.01562, J. Iaconis, S. Johri (IonQ), E. Y. Zhu (Fidelity Center for Applied Technology), v2 16 February 2024, DOI 10.1038/s41534-024-00805-0",
      note: "Opened 28 December 2026. Full-text PDF and the abstract page. Checked the IonQ Aria runs on 10 to 20 qubits with 10,000 shots, Irwin–Hall orders 8 and 16, depths D = 1 to 3, the CX count 2 × (N − 1) × D, the best KS statistic of about 0.09 rising to about 0.15 at the largest sizes and a range of 0.09 to 0.25, D = 1 being best, two-qubit noise as the main error, and the authors’ largest-demonstration statement.",
    },
  ],
};
