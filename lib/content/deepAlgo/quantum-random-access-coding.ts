import type { DeepProfile } from "../deepTypes";

export const quantumRandomAccessCoding: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What the 1998 dense-coding paper proved, and what Nayak sharpened in 1999",
      body: [
        "Ambainis, Nayak, Ta-Shma and Vazirani define an m→n encoding with success p as a map from m-bit strings to n-qubit states, together with m measurements, such that measurement i applied to the encoding of x returns x_i with probability at least p, for every x and every i. The guarantee is worst-case over inputs and needs p > ½ to be meaningful, because guessing already gives ½. (The paper writes m for the number of bits and n for qubits; the rest of this page writes n for bits and m for qubits, as in the core text above.)",
        "Their arXiv preprint, revised in November 1998, contains four results that still frame the subject. Lemma 3.1 gives the 2→1 quantum code, two pairs of non-orthogonal qubit states decoded in two different bases, with success cos²(π/8) ≈ 0.85. Lemma 3.2 proves that no classical 2→1 encoding reaches p > ½. Theorems 2.1 and 2.2 settle classical encodings: n bits need at least (1 − H(p))n bits, and (1 − H(p))n + O(log n) bits suffice. Theorem 1.2 shows that a quantum encoding with constant p > ½ still needs Ω(n/log n) qubits.",
        "The automata result that motivated the work is Theorem 1.3. The language of strings wa with w over {a, b} and |w| ≤ n is accepted by a deterministic automaton with O(n) states (the paper draws one with 2n + 3 states), but any one-way quantum finite automaton accepting it with constant probability above ½ needs 2^Ω(n/log n) states. The proof turns the automaton’s internal state, read after each input letter, into a serial random access code for the input.",
        "Nayak’s single-author 1999 paper, Optimal lower bounds for quantum automata and random access codes, closes the logarithmic gap. Using entropy arguments and Holevo’s theorem it proves that any quantum random access code needs at least (1 − H(p))n qubits, which is the classical figure, and it raises the automaton lower bound to 2^Ω(n) states, even when intermediate measurements are allowed. The journal version of the four-author paper, Dense Quantum Coding and Quantum Finite Automata in the Journal of the ACM, volume 49, issue 4 (July 2002), pages 496–511, summarises the outcome: quantum encoding saves at most a logarithmic additive factor over the best classical encoding.",
      ],
      bullets: [
        "Possible: 2 bits in 1 qubit at p ≈ 0.854, and 3 bits in 1 qubit at p ≈ 0.789 (the latter credited in the paper to Ike Chuang, personal communication, 1997).",
        "Impossible classically: 2 bits in 1 bit with p > ½ on every input.",
        "Impossible quantumly: n bits in fewer than (1 − H(p))n qubits, for any p > ½ (Nayak, 1999).",
        "Side effect: some regular languages need exponentially more states on a one-way quantum automaton than on a classical one.",
      ],
      after: [
        "To see what the bound means in numbers, take 1,000 bits. At p = 0.75 Nayak’s bound asks for at least 188.7, so 189 qubits; at p = 0.9 it asks for 531.0, so 532; at p = 0.99 it asks for 919.2, so 920. The one-qubit codes sit well above the bound: the 2→1 code spends 1 qubit where the bound asks for 2 × (1 − H(0.854)) ≈ 0.80, and the 3→1 code spends 1 where it asks for 3 × (1 − H(0.789)) ≈ 0.77. The bound is a statement about long strings and says nothing about why four bits fail on one qubit; that needed a separate geometric proof.",
      ],
    },
    {
      heading: "Tracing the 3→1 code on the string 101",
      body: [
        "This example was computed for this page with NumPy and checked again with a Qiskit Aer simulation. It uses the 3→1 code rather than the 2→1 code because the Bit vs Qubit lesson already works through a 0.854 calculation for distinguishing |0⟩ from |+⟩, and the 3→1 code needs the complex phase that the 2→1 code does not.",
        "Assign bit 1 to the Z axis, bit 2 to X and bit 3 to Y. The string 101 maps to the Bloch vector r = (r_x, r_y, r_z) = ((−1)^0, (−1)^1, (−1)^1)/√3 = (+0.5774, −0.5774, −0.5774). Its density matrix ρ = (I + r_x X + r_y Y + r_z Z)/2 has entries ρ₀₀ = 0.2113, ρ₁₁ = 0.7887 and ρ₀₁ = 0.2887 + 0.2887i. The eigenvalues are 1 and 0, so the state is pure: |ψ⟩ ≈ 0.460|0⟩ + (0.628 − 0.628i)|1⟩, with polar angle 125.26° and azimuth −45°.",
        "Decoding bit 1 means measuring Z. The outcome 1 has probability ρ₁₁ = (1 − r_z)/2 = 0.7887, which is the right answer since x₁ = 1. Decoding bit 2 means measuring X: the probability of eigenvalue +1, which decodes to 0, is (1 + r_x)/2 = 0.7887, again right since x₂ = 0. Decoding bit 3 means measuring Y: eigenvalue −1, decoding to 1, has probability (1 − r_y)/2 = 0.7887. The expectation values are ⟨Z⟩ = −0.5774, ⟨X⟩ = +0.5774 and ⟨Y⟩ = −0.5774, each exactly the Bloch component.",
        "The table lists all eight codewords. The four strings with x₁ = 0 sit on the upper cone at 54.74° from |0⟩ and the four with x₁ = 1 on the lower cone at 125.26°; the azimuth, a multiple of 45° that is never a multiple of 90°, carries bits 2 and 3. Every string and every bit gives the same success 0.7887, so worst case and average case coincide.",
      ],
      table: {
        caption: "The eight 3→1 codewords (bit 1 on Z, bit 2 on X, bit 3 on Y), computed for this page",
        headers: ["String x₁x₂x₃", "Bloch vector (x, y, z) × √3", "Polar angle", "Azimuth", "P(Z gives 0)", "Success on each bit"],
        rows: [
          ["000", "(+1, +1, +1)", "54.74°", "45°", "0.7887", "0.7887"],
          ["001", "(+1, −1, +1)", "54.74°", "−45°", "0.7887", "0.7887"],
          ["010", "(−1, +1, +1)", "54.74°", "135°", "0.7887", "0.7887"],
          ["011", "(−1, −1, +1)", "54.74°", "−135°", "0.7887", "0.7887"],
          ["100", "(+1, +1, −1)", "125.26°", "45°", "0.2113", "0.7887"],
          ["101", "(+1, −1, −1)", "125.26°", "−45°", "0.2113", "0.7887"],
          ["110", "(−1, +1, −1)", "125.26°", "135°", "0.2113", "0.7887"],
          ["111", "(−1, −1, −1)", "125.26°", "−135°", "0.2113", "0.7887"],
        ],
      },
      after: [
        "Averaging the eight states gives the maximally mixed state I/2, so an observer who does not know x sees a fair coin in every basis. Each pure codeword has zero entropy, so the Holevo quantity of the ensemble is exactly 1 bit. A receiver who measures the bit-i axis learns 1 − H(0.7887) ≈ 0.256 bits about x_i; summed over three bits that is 0.768 bits, under the 1-bit ceiling, and it cannot be collected anyway because only one measurement can be made.",
      ],
    },
    {
      heading: "The classical side: every one-bit code enumerated",
      body: [
        "A fair comparison needs the best classical scheme with the same message size. A deterministic one-bit code is a rule that turns x into a bit m, plus for each index i a decoder that maps m to a guess. Each decoder is one of four functions of one bit (always 0, always 1, copy m, flip m), so for n bits there are 4ⁿ decoder choices; for each, the best encoder simply picks, string by string, the message that makes the most guesses right. The script for this page runs through all of them for n = 1 to 6.",
        "Without shared randomness the guarantee must hold on the worst input, and Lemma 3.2 of the 1998 paper shows that even n = 2 fails: some input and index is always wrong. The best two-bit decoder found by the enumeration (always guess 0 for bit 1, copy the message for bit 2) gives average ¾ but certainty of error on strings with x₁ = 1. Shared randomness repairs this. In the construction in Ambainis, Leung, Mancinska and Ozols, the sender XORs x with a shared random string and the receiver shifts the requested index by a shared random amount modulo n, so every input then sees the average success.",
        "The enumerated optimum matches the closed form that Ambainis, Leung, Mancinska and Ozols prove for one-bit codes with shared randomness, majority encoding with identity decoding: ½ + ½·C(n−1, ⌊(n−1)/2⌋)/2^(n−1). For n = 3 majority voting is right on 18 of the 24 bit-requests, which is ¾.",
      ],
      table: {
        caption: "Best average success per requested bit, n bits into one bit or one qubit (enumeration and formulas computed for this page; quantum columns from the cited papers)",
        headers: ["n", "Best classical 1-bit code (enumerated)", "Majority formula", "Known one-qubit QRAC", "Quantum ceiling with shared randomness ½ + 1/(2√n)"],
        rows: [
          ["1", "1.0000", "1.0000", "1 (trivial)", "1.0000"],
          ["2", "0.7500", "0.7500", "0.8536 (no shared randomness needed)", "0.8536"],
          ["3", "0.7500", "0.7500", "0.7887 (no shared randomness needed)", "0.7887"],
          ["4", "0.6875", "0.6875", "0.7415 (shared randomness, numerical)", "0.7500"],
          ["5", "0.6875", "0.6875", "≈ 0.7136 (shared randomness, numerical)", "0.7236"],
          ["6", "0.6563", "0.6563", "≈ 0.6940 (shared randomness, numerical)", "0.7041"],
        ],
      },
      after: [
        "Two things stand out. For n = 2 and 3 the known codes meet the ceiling, so they are optimal. From n = 4 on, the best known codes in the 2008–2009 paper sit slightly below the ceiling, and that paper does not claim its 4→1 code is optimal. The quantum lead over classical is 0.104 at n = 2, 0.039 at n = 3 and 0.054 at n = 4, and both columns fall toward ½ roughly like 1/√n.",
      ],
    },
    {
      heading: "The 3→1 code in nineteen lines of Qiskit",
      body: [
        "The listing prepares each of the eight codewords with a single U(θ, φ, 0) gate, rotates the requested axis onto Z (a Hadamard for X, S† then Hadamard for Y), measures, and counts how often the outcome equals the requested bit. It prints the counts for the string 101 used above and the average over all 24 string-and-bit cases.",
      ],
      code: {
        caption: "Run on 25 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4 (ideal simulator, seed 25, 4,000 shots per circuit)",
        lines: [
          "import itertools, math",
          "from qiskit import QuantumCircuit",
          "from qiskit_aer import AerSimulator",
          "theta = 2 * math.acos(math.sqrt(0.5 + 0.5 / math.sqrt(3)))  # polar angle for r_z = +1/sqrt(3)",
          "sim, shots, wins, total = AerSimulator(seed_simulator=25), 4000, 0, 0",
          "for x in itertools.product([0, 1], repeat=3):",
          "    sx, sy, sz = (-1) ** x[1], (-1) ** x[2], (-1) ** x[0]   # X carries bit 2, Y bit 3, Z bit 1",
          "    th = theta if sz > 0 else math.pi - theta",
          "    phi = math.atan2(sy, sx)",
          "    for i in range(3):                       # bit i is read by measuring Z, X or Y",
          "        qc = QuantumCircuit(1, 1)",
          "        qc.u(th, phi, 0, 0)",
          "        if i == 1: qc.h(0)",
          "        if i == 2: qc.sdg(0); qc.h(0)",
          "        qc.measure(0, 0)",
          "        counts = sim.run(qc, shots=shots).result().get_counts()",
          "        wins += counts.get(str(x[i]), 0); total += shots",
          "        if x == (1, 0, 1): print('x=101, bit', i + 1, counts)",
          "print('average success', round(wins / total, 4), 'exact', round(0.5 + 0.5 / math.sqrt(3), 4))",
        ],
      },
      after: [
        "Output: for x = 101, bit 1 gave {'1': 3150, '0': 850}, bit 2 gave {'1': 841, '0': 3159} and bit 3 gave {'1': 3150, '0': 850}; the average success was 0.7886 against the exact 0.7887. The scatter is shot noise: with 4,000 shots the standard error of a 0.789 estimate is about 0.0065, and over 96,000 shots it is about 0.0013. This is an ideal simulation, so it says nothing about hardware noise; the next section covers what experiments measured.",
      ],
    },
    {
      heading: "Why four bits do not fit on one qubit, and what shared randomness and larger systems change",
      body: [
        "The 1998 paper left open whether a 4→1 qubit code with p > ½ exists. Hayashi, Iwama, Nishimura, Raymond and Yamashita answered no in 2006 (Theorem 3.1 of their paper). Their argument is geometric: each two-outcome measurement on a qubit splits the Bloch ball with a plane, and the decoder must put the 16 strings into 16 different cells, one for every pattern of the four answers. Four planes cannot cut a ball into 16 nonempty regions, so some pattern has no cell and some string and bit fail. The same paper generalises this to no (2^(2m), m, p) code with p > ½ (Theorem 3.4), builds a (6, 2, 0.79) code from two independent 3→1 codes, and gives a (7, 2, 0.54) construction.",
        "Shared randomness changes the picture completely. Ambainis, Leung, Mancinska and Ozols show that once the sender and receiver share random bits, an n→1 qubit code with p > ½ exists for every n, and that no such code, even with general POVM decoding, can exceed ½ + 1/(2√n). Their numerical 4→1 code decodes bits 1 and 2 along two axes of the 2→1 code and bits 3 and 4 with one shared third measurement. If x₃ = x₄ the sender uses a 3→1-style state stretched toward the third axis; if x₃ ≠ x₄ it uses the 2→1 state for x₁x₂. With input randomisation this reaches ½ + (1 + √3)/(8√2) ≈ 0.7415, below the 0.75 ceiling.",
        "For long strings they compare two families: random measurement directions, giving roughly ½ + √(2/(3πn)), and measurements along coordinate axes, which their paper reports to be better for most n. At n = 10 the random-direction formula gives about 0.646, the paper’s best numerical code 0.6482 and the ceiling 0.6581.",
        "Larger systems lead to a family of open problems. Farkas, Miklin and Tavakoli (arXiv 2023, published in Quantum in 2025) study codes where n symbols from a d-letter alphabet are sent in a D-dimensional system. They prove the bound P ≤ min{1/d + (D − 1)/√(ndD), (1/n)(1 + (n − 1)√D/d)}, which reproduces the known exact values ½(1 + 1/√d) for two symbols in dimension d and ½(1 + 1/√3) for the qubit 3→1 code. Even the case of three trits in a qutrit is not settled: the best known code reaches about 0.6971 while the best numerical upper bound for projective measurements is about 0.69853.",
      ],
      bullets: [
        "One qubit, no shared resources: n ≤ 3 works, n = 4 provably fails.",
        "One qubit, shared randomness: every n works, success at most ½ + 1/(2√n).",
        "Several qubits: repeat small codes (two 3→1 codes give 6→2 at 0.789), but Nayak’s bound caps the gain for long strings.",
        "Higher dimensions: tight values are known only in a few cases; most are open.",
      ],
    },
    {
      heading: "Photons, contextuality and semi-device-independent keys: what experiments reported",
      body: [
        "The first demonstrations of the 2→1 and 3→1 codes were reported by Spekkens, Buzacott, Keehn, Toner and Pryde (arXiv 2008; Physical Review Letters 102, 010401, 2009). They framed the codes as parity-oblivious multiplexing: the sender must also reveal nothing about any parity of two or more input bits. Their Theorem 2 shows that any theory with a preparation-noncontextual hidden-variable model is limited to success (n + 1)/(2n) on this task, so ¾ for two bits and ⅔ for three, while the qubit codes reach 0.8536 and 0.7887.",
        "The experiment encoded qubits in the polarisation of single photons from a parametric down-conversion source (a BiBO crystal pumped by a 410 nm laser, giving 820 nm photon pairs), with one photon of each pair used as a herald. The authors report the success rates below, and a worst-case parity leakage of 0.504 ± 0.002 after accounting for two-photon events, close to the ideal 0.5.",
      ],
      table: {
        caption: "Spekkens et al. (2009), single-photon QRACs: authors’ reported values, with the fraction of the gap computed for this page",
        headers: ["Code", "Noncontextual bound", "Ideal quantum value", "Measured success (authors)", "Violation (authors)", "Share of the gap from bound to ideal"],
        rows: [
          ["2→1", "0.75", "0.853553", "0.851929 ± 0.000030", "3,410 standard deviations", "98.4%"],
          ["3→1", "0.666667", "0.788675", "0.786476 ± 0.000017", "6,922 standard deviations", "98.2%"],
        ],
      },
      after: [
        "What this did and did not show: it showed that real photon preparations and measurements reach within 2% of the ideal QRAC values and violate a noncontextuality inequality by a wide margin. It did not test the codes on a computing platform, did not involve more than one qubit, and the violation assumes the parity-obliviousness condition holds, which the authors checked by tomography.",
        "Noise sets a simple threshold. If depolarising noise shrinks the Bloch vector by a factor v, the success becomes ½ + v/(2√n), equivalent to the (1 − η)P + η/d model that Farkas and coauthors write for d = 2 with v = 1 − η. To beat the classical ¾ the 2→1 code needs v > 0.7071 and the 3→1 code needs v > 0.8660; to beat the ⅔ noncontextual bound the 3→1 code needs only v > 0.5774. The photon experiment’s figures correspond to v ≈ 0.995 for the 2→1 code and v ≈ 0.992 for the 3→1 code.",
        "Pawłowski and Brunner (arXiv 2011; Physical Review A 84, 010302) used the link between random access codes and dimension witnesses for cryptography. They show that one-way, prepare-and-measure key distribution cannot be made fully device independent, and then prove security against individual attacks in a semi-device-independent setting, where the devices are uncharacterised but the systems are assumed to have bounded dimension. In this setting the observed random access success, not a trusted description of the devices, is what certifies the key.",
      ],
    },
    {
      heading: "Quantum random access optimization, with a cube-graph example",
      body: [
        "Fuller, Hadfield, Glick, Imamichi, Itoko, Thompson, Jiao, Kagele, Blom-Schieber, Raymond and Mezzacapo (arXiv November 2021; IEEE Transactions on Quantum Engineering, volume 5, 2024) turn the 3→1 code into an optimisation method for MaxCut. Each graph vertex becomes one of the three Pauli operators Z, X or Y on some qubit. Vertices sharing a qubit must not be joined by an edge, so the graph is first coloured greedily (largest degree first) and each colour class c gets its own ⌈|V_c|/3⌉ qubits. Each edge (u, v) contributes ½(I − 3 P_u P_v), where P_u and P_v act on different qubits. On a product of 3→1 codeword states, ⟨P_u⟩ = ±1/√3, so 3⟨P_u P_v⟩ = ±1 and the Hamiltonian’s expectation equals the cut value of the encoded bit string.",
        "Because the space of states is larger than the set of codewords, the largest eigenvalue can exceed the best cut: the problem is a relaxation. A ground-state solver (a variational circuit in the paper) prepares a high-energy state, and a rounding step returns a cut. Pauli rounding sets each vertex to the sign of its estimated ⟨P_v⟩. Magic-state rounding measures each qubit in a randomly chosen one of the codeword bases; the paper proves an expected approximation ratio of at least 5/9 ≈ 0.556 for the 3→1 relaxation and 5/8 = 0.625 for a 2→1 relaxation, for states with high enough relaxed energy.",
        "A small example computed for this page shows each piece. The 3-dimensional cube graph has 8 vertices and 12 edges and is bipartite, with colour classes {0, 3, 5, 6} and {1, 2, 4, 7} (vertices labelled by 3-bit binary numbers, edges between labels differing in one bit). Each class of 4 vertices needs ⌈4/3⌉ = 2 qubits, so the graph fits on 4 qubits instead of 8, a factor of 2 rather than 3 because of the rounding up. The 16 × 16 relaxed Hamiltonian has largest eigenvalue 14.710, while the true maximum cut, found by checking all 256 bipartitions, is 12, so the relaxation overshoots by 22.6%. Checking all 256 encoded product states confirms that each one has energy exactly equal to its cut value.",
      ],
      table: {
        caption: "Cube-graph QRAO example, computed for this page with NumPy: expectation of each vertex’s Pauli operator in a top eigenvector of the relaxed Hamiltonian, and its Pauli rounding",
        headers: ["Vertex", "Qubit and Pauli", "⟨P_v⟩", "Rounded bit"],
        rows: [
          ["0", "qubit 0, Z", "−0.4129", "1"],
          ["3", "qubit 0, X", "−0.5994", "1"],
          ["5", "qubit 0, Y", "−0.5994", "1"],
          ["6", "qubit 1, Z", "−0.9986", "1"],
          ["1", "qubit 2, Z", "+0.4129", "0"],
          ["2", "qubit 2, X", "+0.5994", "0"],
          ["4", "qubit 2, Y", "+0.5994", "0"],
          ["7", "qubit 3, Z", "+0.9986", "0"],
        ],
      },
      after: [
        "Pauli rounding puts the even-parity vertices on one side and the odd-parity vertices on the other, which cuts all 12 edges, the optimum. The top eigenvalue is twofold degenerate; the vector NumPy returned gives the values in the table, and 2,000 random vectors drawn from the same two-dimensional eigenspace all rounded to the cut of 12. A bipartite graph is an easy case, so this example shows the mechanics, not the method’s power.",
        "On hardware, Fuller and coauthors report a 40-node unweighted 3-regular graph encoded on 15 qubits of the 27-qubit ibmq_dublin, with 8,192 measurements per basis and up to 500 optimiser iterations. They report an approximation ratio of 0.905 on hardware against 51/53 ≈ 0.962 in simulation, and, for a 40-node weighted planar graph from an aircraft stacking-sequence design problem, a hardware cut of 617 against an optimum of 641 (≈ 0.963). Across random 3-regular graphs the encoding used about 2.6 times fewer qubits on average. These are the authors’ reported values on instances that classical solvers handle exactly; the paper is about qubit savings with guarantees, not about beating classical MaxCut solvers.",
        "Qiskit’s optimization module packages the method as QuantumRandomAccessEncoding and QuantumRandomAccessOptimizer, with SemideterministicRounding (the default, Pauli-style) and MagicRounding. Its tutorial encodes a 6-node 3-regular MaxCut instance with max_vars_per_qubit = 3 onto 2 qubits (compression ratio 3.0) and reports the optimal objective value 9 with both rounding schemes.",
      ],
    },
    {
      heading: "Open questions and how to read claims about packing bits into qubits",
      body: [
        "Several basic questions are still open in the papers opened for this page. The optimal one-qubit success with shared randomness is known exactly only for n ≤ 3; the 2008–2009 numerical codes for n ≥ 4 are not proved optimal. For codes on qudits and multi-qubit systems, Farkas, Miklin and Tavakoli’s general bound is tight only in a few cases, and the three-trits-in-a-qutrit value lies somewhere between 0.6971 and 0.69853. For optimisation, whether quantum relaxations plus rounding ever beat the best classical approximation algorithms on instances that matter is an open empirical question, and the 2021 results do not address it.",
        "News items and vendor pages sometimes describe these codes loosely. A few checks keep the claims honest.",
      ],
      bullets: [
        "“n bits in one qubit” should come with a success probability and the resources used. Without shared randomness the answer stops at three; with it, any n is possible but success approaches ½.",
        "Any claim of storing data more compactly than classical bits for later full retrieval contradicts the Holevo bound; for one-bit retrieval Nayak’s bound allows at most a logarithmic saving.",
        "A QRAC experiment that reports success above ¾ for the 2→1 code shows quantum behaviour in a prepare-and-measure setting; it does not show a computing advantage.",
        "A QRAO result should state the graph size, the qubit count, the rounding method, the approximation ratio, and what a classical solver achieves on the same instance. Ratios on small graphs that classical methods solve exactly are demonstrations of the pipeline.",
        "Semi-device-independent protocols trust a dimension bound. A claim of device-independent security for a prepare-and-measure QRAC protocol conflicts with the Pawłowski–Brunner impossibility result for one-way schemes.",
      ],
    },
  ],
  refs: [
    { title: "Dense Quantum Coding and a Lower Bound for 1-way Quantum Automata", url: "https://arxiv.org/pdf/quant-ph/9804043", publisher: "arXiv quant-ph/9804043v2 (Ambainis, Nayak, Ta-Shma, Vazirani), November 1998", note: "Opened 25 December 2026. Full text (PDF): Lemma 3.1 (2→1 code, success cos²(π/8) ≈ 0.85), the 3→1 code at about 0.79 credited to Ike Chuang as a 1997 personal communication, Lemma 3.2 (no classical 2→1 code with p > ½), Theorems 2.1 and 2.2 (classical (1 − H(p)) bounds), Theorem 1.2 (Ω(n/log n) quantum lower bound) and Theorem 1.3 (automata size gap, DFA with 2n + 3 states)." },
    { title: "Dense Quantum Coding and Quantum Finite Automata (Journal of the ACM record)", url: "https://authors.library.caltech.edu/records/36h91-pre89", publisher: "Caltech Authors repository record for J. ACM 49(4):496–511, 2002", note: "Opened 25 December 2026. Checked the journal, volume 49, issue 4, pages 496–511, July 2002, DOI 10.1145/581771.581773, and the abstract’s statement that quantum encoding saves at most a logarithmic additive factor over the best classical encoding." },
    { title: "Optimal lower bounds for quantum automata and random access codes", url: "https://arxiv.org/abs/quant-ph/9904093", publisher: "arXiv quant-ph/9904093 (Ashwin Nayak), 1999", note: "Opened 25 December 2026. Abstract page: submitted 27 April 1999 (v3 dated 7 September 1999); the (1 − H(p))n lower bound for random access codes, the improvement of the automata bound to 2^Ω(n) even with intermediate measurements, and the use of entropy and Holevo’s theorem." },
    { title: "(4,1)-Quantum Random Access Coding Does Not Exist", url: "https://arxiv.org/abs/quant-ph/0604061", publisher: "arXiv quant-ph/0604061 (Hayashi, Iwama, Nishimura, Raymond, Yamashita), 2006; DOI 10.1088/1367-2630/8/8/129", note: "Opened 25 December 2026. Abstract page for the authors, date (10 April 2006) and DOI; the full-text PDF at arxiv.org/pdf/quant-ph/0604061 was also opened for Theorem 3.1 (no (4,1,p) code with p > ½, via four planes and 16 regions), Theorem 3.4 (no (2^(2m), m, p) code), the (6,2,0.79) and (7,2,0.54) constructions and the 3→1 value ½ + √3/6." },
    { title: "Quantum Random Access Codes with Shared Randomness", url: "https://www.arxiv.org/pdf/0810.2937", publisher: "arXiv 0810.2937v3 (Ambainis, Leung, Mancinska, Ozols), 2009", note: "Opened 25 December 2026. Full text (PDF): n→1 QRACs with p > ½ for every n with shared randomness, the upper bound ½ + 1/(2√n), the classical majority-encoding optimum, the input randomisation (XOR with a shared string and index shift) in Lemma 1, the numerical 4→1 code ½ + (1 + √3)/(8√2) ≈ 0.741481 and its construction, numerical values up to n = 12, and the applications listed in Section 1.2." },
    { title: "Preparation contextuality powers parity-oblivious multiplexing", url: "https://www.arxiv.org/abs/0805.1463", publisher: "arXiv 0805.1463 (Spekkens, Buzacott, Keehn, Toner, Pryde); Phys. Rev. Lett. 102, 010401 (2009)", note: "Opened 25 December 2026. Abstract page for the journal reference and the claim of first demonstrations of 2→1 and 3→1 QRACs; the full-text PDF was also opened for the noncontextual bound (n + 1)/(2n), the measured 0.851929 ± 0.000030 and 0.786476 ± 0.000017, the 3,410 and 6,922 standard-deviation violations, the photon source and the parity leakage 0.504 ± 0.002." },
    { title: "Semi-device-independent security of one-way quantum key distribution", url: "https://arxiv.org/abs/1103.4105", publisher: "arXiv 1103.4105 (Pawłowski, Brunner); Phys. Rev. A 84, 010302 (2011)", note: "Opened 25 December 2026. Abstract page: one-way QKD cannot be fully device independent; security against individual attacks in a semi-device-independent setting with bounded dimension; the proof uses analogies with dimension witnesses and random access codes." },
    { title: "Approximate Solutions of Combinatorial Problems via Quantum Relaxations", url: "https://arxiv.org/pdf/2111.03167", publisher: "arXiv 2111.03167 (Fuller, Hadfield et al., IBM Quantum and Boeing), 2021", note: "Opened 25 December 2026. Full text (PDF): the (3,1) encoding with p = ½ + 1/(2√3), colouring and ⌈|V_c|/3⌉ qubits per class, the relaxed Hamiltonian ½(I − 3 P_u P_v), magic-state rounding bounds 5/9 and 5/8, Pauli rounding, the 40-node graph on 15 qubits of ibmq_dublin with ratio 0.905 (0.962 simulated), the 617 of 641 weighted cut and the 2.6× average compression. The submission date came from the abstract page and the journal details (IEEE Transactions on Quantum Engineering, vol. 5, 2024) from its DOAJ record, both opened the same day." },
    { title: "Quantum Random Access Optimization tutorial", url: "https://qiskit-community.github.io/qiskit-optimization/tutorials/12_quantum_random_access_optimizer.html", publisher: "Qiskit Optimization documentation (qiskit-community)", note: "Opened 25 December 2026. Checked the classes QuantumRandomAccessEncoding, QuantumRandomAccessOptimizer, SemideterministicRounding and MagicRounding, and the 6-node 3-regular example encoded with max_vars_per_qubit = 3 on 2 qubits (ratio 3.0), with objective 9.0 from both rounding schemes." },
    { title: "Simple and general bounds on quantum random access codes", url: "https://arxiv.org/pdf/2312.14142", publisher: "arXiv 2312.14142 (Farkas, Miklin, Tavakoli); Quantum, 2025, DOI 10.22331/q-2025-02-25-1643", note: "Opened 25 December 2026. Full text (PDF): the general bound for n symbols of d letters in dimension D, the exact values ½(1 + 1/√d) and ½(1 + 1/√3), the open n = d = D = 3 case (0.6971 known code against an SDP upper bound of about 0.69853), the depolarising model (1 − η)P + η/d, and the applications listed (contextuality, dimension tests, semi-device-independent QKD). The abstract page gave the dates and DOI." },
  ],
};
