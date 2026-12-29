import type { DeepProfile } from "../deepTypes";

export const quantumFingerprinting: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Equality without a shared key: the √n wall and its constants",
      body: [
        "The 2001 paper opens with the classical picture. If Alice and Bob share a random key of about log₂ m bits, both can read the same random position of their codewords; the referee compares two bits, and repeating with fresh key bits reaches error ε with O(log(1/ε)) bits, independent of n. Remove the key and the cost jumps. Ambainis (1996) gave fingerprints of O(√n) bits with private coins, Newman and Szegedy (1996) proved Ω(√n) is necessary, and Babai and Kimmel (1997) showed that in this model randomized and deterministic complexity differ by at most a square, for every function. The Buhrman–Cleve–Massar–de Wolf review in Reviews of Modern Physics also sketches a slightly weaker O(√n log n) protocol built from random polynomial evaluations and the birthday paradox.",
        "Asymptotic notation hides constants, and experiments need them. Three explicit numbers appear in the papers opened for this page, and they differ by more than an order of magnitude, which is why any claim of “beating the classical limit” has to say which limit."
      ],
      bullets: [
        "Arrazola and Touchette (arXiv, 2016), Lemma 8: the total length of both messages in any private-coin protocol with error ε is at least 2√g(ε)·√n − g(ε) − 6, with g(ε) = 2(½ − ε)² log₂ e. At ε = 0.01, g = 0.6928 and the leading coefficient is 1.6647, the paper’s “1.66√n”, which it contrasts with 0.1√n from Babai and Kimmel.",
        "Guan and coauthors (2016) use an optimised bound, (1 − 2√ε)·√(n/(2 ln 2)) − 1, derived in their supplementary material from the Newman–Szegedy and Babai–Kimmel arguments. At ε = 0.01 its leading coefficient is 0.8/√(2 ln 2) ≈ 0.68 per √n, roughly 0.41 of the Arrazola–Touchette value.",
        "Xu and coauthors (2015) quote a lower bound of about √n/20 bits for error below 0.01 and benchmark against the best known protocol, 16√n bits at their error target: a gap they put at about two orders of magnitude between what is proved necessary and what is known to suffice."
      ],
      after: [
        "A quantum protocol that undercuts the best known protocol has beaten engineering, not mathematics; one that undercuts a proved lower bound has beaten every classical protocol in the model. Of the three fibre experiments, only the 2016 one claims the second."
      ]
    },
    {
      heading: "What the 2001 paper proves beyond the basic protocol",
      body: [
        "The protocol most often retold, codeword fingerprints compared by a controlled swap, is Section 2 of the arXiv version. The rest of the paper answers the obvious follow-up questions about size, optimality and error, and its results are what later work builds on."
      ],
      bullets: [
        "Quantum lower bound (Section 2): any bounded-error protocol needs Ω(log n) qubits, because a k-qubit state can be specified to exponential precision with O(k·2ᵏ) classical bits, turning a k-qubit protocol into a deterministic classical one of that length; deterministic SMP protocols for equality need about n bits, so k must be at least about log n.",
        "Short fingerprints exist for any overlap (Section 3): if d ≥ 4n/(δ² log₂ e), random ±1 vectors scaled by 1/√d give 2ⁿ unit vectors with pairwise inner products at most δ in absolute value, by a Chernoff and union bound. That is log₂ n + O(log(1/δ)) qubits. The published PRL version states the same idea as a probabilistic code with signed amplitudes.",
        "Matching lower bound on size: for δ ≥ 2⁻ⁿ, any fingerprint set with overlaps at most δ needs Ω(log(n/δ)) qubits. Part comes from the equality lower bound; the other part takes 1/δ of the vectors, whose Gram matrix is strictly diagonally dominant and hence invertible, so 1/δ ≤ 2ᵇ.",
        "Better use of copies (Section 4): given k copies of each state, projecting all 2k registers onto the symmetric subspace errs with probability ((k!)²/(2k)!) Σⱼ C(k, j)² δ^2j, about √(πk)((1 + δ)/2)^2k, nearly the square of the repeated test’s ((1 + δ²)/2)ᵏ when δ is small. No test can do better than ¼((1 + δ)/2)^2k, by Helstrom’s bound.",
        "Exact fingerprints with shared EPR pairs (Section 5): with O(log n) shared Bell pairs and the promise that x = y or the strings differ in exactly n/2 places, classical fingerprints of O(log n) bits allow zero error, while a shared classical key alone needs Ω(n) bits in that exact setting."
      ]
    },
    {
      heading: "Worked example traced: three 16-bit strings over GF(16)",
      body: [
        "This example differs from the ones elsewhere on the site: the lessons compare single-qubit states such as |0⟩ and |+⟩, the swap test page uses a dephased Bell pair, and the Ronald de Wolf profile estimates sizes for a million-bit string. Here every fingerprint is built explicitly from a real code and every overlap is counted, not bounded.",
        "Field elements of GF(16) are written as the integers 0 to 15, whose binary digits are the coefficients of a polynomial reduced modulo x⁴ + x + 1. A 16-bit string is split into four hexadecimal digits c₀c₁c₂c₃, read as the coefficients of p(a) = c₀ + c₁a + c₂a² + c₃a³. Three strings are traced: x = 0001 0010 0011 0100 (coefficients 1, 2, 3, 4), y = 0001 0010 0011 0101 (1, 2, 3, 5), which differs from x in its last bit only, and z = 1001 0000 0111 0001 (9, 0, 7, 1). The table lists their codewords. Because addition in GF(16) is bitwise XOR, p_y(a) = p_x(a) XOR a³, and the a³ column shows that difference directly."
      ],
      table: {
        caption: "Reed–Solomon codewords of the three example strings at all 16 points of GF(16). QuantumAtlas calculation with NumPy 2.5.3, 29 December 2026.",
        headers: ["Point a", "p_x(a)", "p_y(a)", "a³ (= p_y − p_x)", "p_z(a)"],
        rows: [
          ["0", "1", "1", "0", "9"],
          ["1", "4", "5", "1", "15"],
          ["2", "15", "7", "8", "14"],
          ["3", "1", "14", "15", "14"],
          ["4", "9", "5", "12", "12"],
          ["5", "3", "9", "10", "13"],
          ["6", "0", "1", "1", "14"],
          ["7", "1", "0", "1", "9"],
          ["8", "11", "1", "10", "1"],
          ["9", "13", "2", "15", "3"],
          ["10", "4", "11", "15", "11"],
          ["11", "9", "5", "12", "15"],
          ["12", "14", "6", "8", "10"],
          ["13", "7", "13", "10", "15"],
          ["14", "6", "14", "8", "5"],
          ["15", "4", "8", "12", "6"]
        ]
      },
      after: [
        "Each fingerprint is an 8-qubit state with sixteen amplitudes of 1/4, placed at basis index 16a + p(a). Two fingerprints share an amplitude exactly where their codewords agree, so the inner product is (number of agreements)/16. x and y agree only at a = 0, where a³ = 0: overlap 1/16 = 0.0625. x and z agree nowhere: overlap 0. A one-bit change in the input has moved the fingerprint almost to orthogonal.",
        "The code is linear, so the overlap of any two fingerprints equals the overlap between the fingerprint of their difference and the all-zero fingerprint, which is the number of distinct roots of the difference polynomial divided by 16. A nonzero polynomial of degree at most 3 has at most three roots, giving the worst-case overlap 3/16. Counting all 65,535 nonzero difference polynomials gives the distribution: 22,215 with no root (33.9%), 29,520 with one (45.0%), 5,400 with two (8.2%) and 8,400 with three (12.8%). The last figure is 560 choices of three distinct roots times 15 leading coefficients."
      ]
    },
    {
      heading: "Three encodings of one code, and what each costs",
      body: [
        "The same Reed–Solomon code can be turned into fingerprints in different ways, and the choice changes both the qubit count and the overlap. A binary version replaces each GF(16) symbol s by its 16-bit Hadamard codeword, the parities of s AND u for u = 0 to 15. Codewords of distinct symbols differ in exactly 8 of 16 bits, so two RS codewords that disagree in 16 − r symbols give 256-bit strings at Hamming distance 8(16 − r), at least 104.",
        "The paper’s construction, (1/√m) Σᵢ |i⟩|Eᵢ(x)⟩, has inner product equal to the fraction of positions where the codewords agree, 1 − d/m. For this binary code that is at least ½ for every pair, because Hadamard codewords never disagree in more than half their bits. The signed form, (1/√m) Σᵢ (−1)^Eᵢ(x) |i⟩, has inner product 1 − 2d/m, which here is r/16 again. The table compares all options at error ≤ 1% with the repeated test unless stated."
      ],
      table: {
        caption: "Fingerprint options for 16-bit strings, error target 1% on every unequal pair. QuantumAtlas calculation, 29 December 2026; the random-vector row uses the existence bound of Buhrman et al. (2001) and is not an explicit construction.",
        headers: ["Encoding", "Qubits per copy", "Worst overlap", "Worst pass probability", "Copies needed", "Qubits per party"],
        rows: [
          ["Symbol register (1/4) Σₐ |a⟩|p(a)⟩", "8", "3/16 = 0.1875", "0.5176", "7", "56"],
          ["Same states, symmetrised test", "8", "0.1875", "error 0.0080 at 5 copies", "5", "40"],
          ["Binary code, paper form |i⟩|Eᵢ(x)⟩, m = 256", "9", "152/256 ≈ 0.594", "0.6763", "12", "108"],
          ["Binary code, signed amplitudes", "8", "0.1875", "0.5176", "7", "56"],
          ["Random signed vectors, d ≥ 4n/(δ² log₂ e)", "11", "at most 0.1875", "at most 0.5176", "7", "77"],
          ["Classical: send the string itself", "16 bits", "not applicable", "exact", "1", "16 bits"]
        ]
      },
      after: [
        "Two lessons follow. First, the paper-style register wastes this code: its worst overlap rises from 0.19 to 0.59, nearly doubling the copies. Signed amplitudes are the natural form for codes with distances near half the length. Second, at n = 16 the existence bound of Section 3 is worse than an explicit algebraic code, 11 qubits against 8, because the constant 4/log₂ e and the 1/δ² factor dominate when n is tiny. Every quantum row costs more than sending the 16 bits."
      ]
    },
    {
      heading: "Repetition against symmetrisation, checked exactly",
      body: [
        "Section 4 of the 2001 paper replaces k separate swap tests with one measurement on all 2k registers: put a control register in a uniform superposition over all (2k)! permutations, apply the permutation to the registers, undo the superposition, and accept if the control returns to the identity. That accepts with probability equal to the weight of the input in the symmetric subspace. For the worst overlap of the worked example, δ = 3/16, the table gives the exact error of both methods, the paper’s approximation and its lower bound for any test.",
        "The exact symmetric-subspace formula was checked independently: for k = 1, 2 and 3, averaging the permutation operators over all (2k)! orderings of k copies of |0⟩ and k copies of a qubit state with overlap 3/16 reproduced the formula to within 10⁻¹⁵."
      ],
      table: {
        caption: "Error on the worst unequal pair (overlap 3/16) after k copies from each party. QuantumAtlas calculation with NumPy 2.5.3, 29 December 2026, from the formulas in Section 4 of Buhrman et al. (2001).",
        headers: ["Copies k", "Repeated swap test ((1 + δ²)/2)ᵏ", "Symmetrised test (exact)", "Paper’s approximation √(πk)((1 + δ)/2)^2k", "Lower bound ¼((1 + δ)/2)^2k"],
        rows: [
          ["1", "0.5176", "0.5176", "0.6249", "0.0881"],
          ["2", "0.2679", "0.1903", "0.3115", "0.0311"],
          ["3", "0.1387", "0.0664", "0.1345", "0.0110"],
          ["4", "0.0718", "0.0230", "0.0548", "0.0039"],
          ["5", "0.0371", "0.0080", "0.0216", "0.0014"],
          ["6", "0.0192", "0.0028", "0.0083", "0.00048"],
          ["7", "0.0100", "0.00097", "0.0032", "0.00017"],
          ["8", "0.0052", "0.00034", "0.0012", "0.00006"]
        ]
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13, NumPy 2.5.3. Output: overlap x,y = 0.0625 / unequal pairs by overlap r/16, r = 0..3: [22215 29520 5400 8400] / swap-test pass probabilities: [0.5 0.502 0.5078 0.5176] / average error after 7 tests: 0.008257657663371004",
        lines: [
          "import numpy as np, itertools",
          "EXP, LOG, v = [0]*30, [0]*16, 1          # GF(16) tables, x^4 + x + 1",
          "for i in range(15):",
          "    EXP[i] = EXP[i + 15] = v; LOG[v] = i; v <<= 1",
          "    if v & 16: v ^= 0b10011",
          "mul = lambda a, b: 0 if 0 in (a, b) else EXP[LOG[a] + LOG[b]]",
          "def codeword(c):                         # p(a) = c0 + c1 a + c2 a² + c3 a³",
          "    return [c[0] ^ mul(c[1], a) ^ mul(c[2], mul(a, a)) ^ mul(c[3], mul(a, mul(a, a)))",
          "            for a in range(16)]",
          "def fingerprint(c):                      # (1/4) Σ_a |a⟩|p(a)⟩ on 8 qubits",
          "    s = np.zeros(256)",
          "    for a, pa in enumerate(codeword(c)): s[16*a + pa] = 0.25",
          "    return s",
          "x, y = (1, 2, 3, 4), (1, 2, 3, 5)",
          "print(\"overlap x,y =\", fingerprint(x) @ fingerprint(y))",
          "zero = fingerprint((0, 0, 0, 0))",
          "hist = np.zeros(4, int)",
          "for c in itertools.product(range(16), repeat=4):",
          "    if any(c): hist[round(16 * (fingerprint(c) @ zero))] += 1",
          "print(\"unequal pairs by overlap r/16, r = 0..3:\", hist)",
          "acc = (1 + (np.arange(4) / 16)**2) / 2",
          "print(\"swap-test pass probabilities:\", acc.round(4))",
          "print(\"average error after 7 tests:\", (hist * acc**7).sum() / hist.sum())"
        ]
      },
      after: [
        "To reach 1% on every pair the repeated test needs 7 copies and the symmetrised test 5. The saving is smaller than “nearly quadratic” suggests because δ = 3/16 is not very small and k is modest. The approximation overstates the exact error at small k; at k = 1 it gives 0.625 against the true 0.518. The symmetrised test is also far harder to build: a controlled permutation over 10 registers of 8 qubits each, against seven independent controlled swaps."
      ]
    },
    {
      heading: "Where qubits overtake the classical bound: a scaling table",
      body: [
        "The worked example extends to a family. Take Reed–Solomon codes over GF(2ᵗ) evaluated at all 2ᵗ points, with K coefficients where K = ⌊0.2·2ᵗ⌋ + 1, so that two different codewords agree in at most K − 1 points and every unequal overlap is at most (K − 1)/2ᵗ ≤ 0.2. Strings have n = Kt bits; a symbol-register fingerprint uses 2t qubits. At overlap 0.2 the repeated test needs 8 copies for 1% error and the symmetrised test 5 (the t = 4 row uses the worked example’s K = 4 and 7 copies). The classical columns are lower bounds on the total of both messages at error 0.01; real classical protocols cost more."
      ],
      table: {
        caption: "Qubits for both parties at error ≤ 1% against classical lower bounds. Quantum columns and both bound evaluations are QuantumAtlas calculations, 29 December 2026; bounds from Arrazola and Touchette (2016) and Guan et al. (2016); the code family is an illustration.",
        headers: ["t", "n (bits)", "Qubits per copy", "Both parties, repeated test", "Both parties, symmetrised", "Arrazola–Touchette bound (bits)", "Guan-form bound (bits)", "Random-vector qubits per copy"],
        rows: [
          ["4", "16", "8", "112", "80", "0 (vacuous)", "1.7", "11"],
          ["8", "416", "16", "256", "160", "27.3", "12.9", "15"],
          ["12", "9,840", "24", "384", "240", "158.4", "66.4", "20"],
          ["16", "209,728", "32", "512", "320", "755.7", "310.2", "24"],
          ["20", "4,194,320", "40", "640", "400", "3,402.6", "1,390.5", "29"],
          ["24", "80,530,656", "48", "768", "480", "14,931.9", "6,096.4", "33"],
          ["32", "27,487,790,720", "64", "1,024", "640", "275,986.4", "112,649.3", "41"]
        ]
      },
      after: [
        "Against the Arrazola–Touchette bound, both quantum columns cross below the classical line between n ≈ 10⁴ and n ≈ 2 × 10⁵; against the weaker Guan-form bound, both cross only between 2 × 10⁵ and 4 × 10⁶ bits. Beyond that, the quantum totals grow by a fixed 80 to 128 qubits each time n grows about twentyfold, while the classical bound grows by a factor of about 4.5. The random-vector column shows how much an optimal construction could save over this explicit code: 24 against 32 qubits at n ≈ 2 × 10⁵, but no efficient way to prepare those states is given.",
        "Two cautions apply. The comparison counts qubits against bits, as the papers do, and ignores that each fingerprint copy must be prepared coherently from a codeword of length 2ᵗ. And the table compares against private-coin protocols only; a shared key would replace every classical entry with O(log(1/ε)) bits, independent of n."
      ]
    },
    {
      heading: "Coherent pulses instead of qubits: the Arrazola–Lütkenhaus protocol",
      body: [
        "Arrazola and Lütkenhaus (Physical Review A 89, 062305, 2014) asked whether fingerprints could be sent with laser light. In their protocol Alice’s fingerprint is a train of m weak coherent pulses; pulse i has amplitude (−1)^Eᵢ(x)·α/√m, so the mean photon number per pulse is |α|²/m and the total is |α|², constant in n. Alice and Bob need a common phase reference but no shared randomness. The referee interferes Alice’s and Bob’s pulse i on a balanced beam splitter. Equal codeword bits send all light to one output; unequal bits send it to the other. The referee declares “different” if the second detector ever clicks.",
        "For unequal inputs each disagreeing pulse pair clicks with probability p_c = 1 − exp(−2|α|²/m), so the error is at most [1 − p_c(1 − δ)]ᵐ ≤ exp(−2(1 − δ)|α|²), where 1 − δ is the code’s relative distance. The authors also show that the state is close in trace distance to one living in a space of O(log n) qubits, which is how transmitted information is counted. With realistic imperfections the bound becomes exp(−2|α|²(1 − e^(−2Δq²))) with Δq set by visibility and dark counts. Their Figure 2 reports, for error 10⁻⁶, a total of |α|² = 88.8 photons ideally and 6,651 with detector efficiency 0.1, visibility 0.98 and dark-count probability 4 × 10⁻⁸."
      ],
      table: {
        caption: "Ideal photon budget if the binary version of the worked example’s code (m = 256 pulses, relative distance at least 104/256) were sent as coherent pulses. QuantumAtlas calculation from the Arrazola–Lütkenhaus bounds, 29 December 2026; no losses or dark counts assumed.",
        headers: ["Target error", "|α|² from exp(−2(1 − δ)|α|²)", "|α|² from [1 − p_c(1 − δ)]ᵐ with m = 256", "Mean photons per pulse"],
        rows: [
          ["1%", "5.67", "5.74", "0.022"],
          ["10⁻⁶", "17.0", "17.7", "0.069"]
        ]
      },
      after: [
        "Six photons in total to compare two 16-bit strings at 1% error sounds small, and in an ideal world it is. The catch is the difference between the ideal and realistic numbers in the authors’ own figure: a factor of about 75 between 88.8 and 6,651. Loss is cheap to compensate by sending more light; dark counts and imperfect visibility are not, because each spurious click in the “different” detector looks like evidence of unequal strings. The protocol also needs m = O(n) pulses, so its running time grows linearly in n."
      ]
    },
    {
      heading: "The fibre experiments and what each one measured",
      body: [
        "Three optical experiments were found and opened for this page. All implement the coherent-state protocol, not a gate-based swap test, and all report transmitted quantum information as an upper bound computed from the measured mean photon numbers and the code length, compared with a classical figure. The table lists the authors’ reported values."
      ],
      table: {
        caption: "Reported quantum fingerprinting experiments. All figures are the authors’ reported values from the papers in the references.",
        headers: ["Paper", "Set-up", "Distance", "Input sizes", "Classical comparison", "Reported outcome"],
        rows: [
          ["Xu et al., arXiv March 2015, Nature Communications", "Modified ID Quantique plug-and-play system; InGaAs avalanche photodiodes, about 20% efficiency; visibility about 99%", "5 km fibre from Alice to referee; Bob a few metres away", "1.53 × 10⁶ to 1.42 × 10⁸ bits", "Best known protocol (Babai–Kimmel), 16√n bits", "Ratio 0.83 (no advantage) at the smallest size, rising to 1.66 at the largest; target error 5 × 10⁻⁵"],
          ["Guan et al., Physical Review Letters 116, 240502 (2016)", "Sagnac interferometer; superconducting nanowire detectors, 45.6% efficiency, about 0.11 dark counts per second; visibility over 96%", "0, 10 and 20 km", "2 × 10⁶ to 2 × 10⁹ bits", "Optimised lower bound (1 − 2√ε)√(n/(2 ln 2)) − 1", "Up to 1.84 times below the bound (84%); advantage only at the two largest sizes; error at most 2.6 × 10⁻⁵"],
          ["Zhong, Xu, Lo, Qian, Nature Communications 12, 4464 (2021)", "Six wavelength channels; ID220 avalanche photodiodes, 20% efficiency, 1,000 dark counts per second; visibility 97%", "About 40 km between Alice and Bob", "1.44 × 10⁶ to 1.08 × 10⁹ bits", "Best known protocol (Babai–Kimmel) and the original coherent protocol", "1.03 to 2.5 against the classical protocol; 1.26 to 2.15 against the original coherent protocol; target error 10⁻⁵"]
        ]
      },
      after: [
        "Each paper is careful about its own caveats. Xu and coauthors state that their error probabilities come from a theoretical model of the device rather than from treating it as a black box, and that they did not beat the classical lower bound. Guan and coauthors used a random Toeplitz-matrix code with rate 0.24 and δ = 0.22, ran for hours with visibility held above 96%, and report about 1,300 transmitted photons when two files of about 2 gigabits were compared over 20 km. Zhong and coauthors note that their channels were modulated one after another, so communication time was not reduced, and their own simulations indicate about 100 channels would be needed to beat the classical limit at 40 km, while their set-up tolerates about 12."
      ]
    },
    {
      heading: "Limits of the technique, open questions and how to read claims",
      body: [
        "Gavinsky, Kempe and de Wolf (arXiv, 2006) mapped where fingerprinting stops working. They extended Yao’s result, that classical SMP protocols with shared randomness can be simulated by quantum SMP protocols without it at exponential cost, to many-round protocols with unlimited entanglement. They then tied the power of quantum fingerprinting to arrangements of halfspaces with large margin from learning theory, and concluded that for almost all functions fingerprinting protocols are exponentially worse than classical deterministic SMP protocols. Equality, with its nearly orthogonal code-based states, is the favourable case.",
        "The Reviews of Modern Physics survey adds two contrasts. With shared entanglement and classical messages, a relational problem based on Hidden Matching needs only O(log n) bits, while quantum SMP protocols without entanglement need about (n/log n)^(1/3) qubits; and when only Alice may send quantum messages, Gavinsky, Regev and de Wolf showed equality costs about √(n/log n), so most of the saving disappears. Arrazola and Touchette point to a different use: under parameters they call realistic (visibility 0.98, 0.11 Hz dark counts, transmissivity 0.3, error 0.01), the coherent protocol can leak less information about the inputs than any classical protocol. Gottesman and Chuang’s signature paper, finally, lists fingerprint states with δ ≈ 0.9 as one of three candidate key families.",
        "Open questions remain on the experimental side: a gate-based fingerprinting run at sizes where it matters, error estimates that do not rely on a model of the device, and demonstrations in which encoding time is counted alongside transmitted information."
      ],
      bullets: [
        "Ask which classical figure is the comparison: the best known protocol, an optimised lower bound, or the Arrazola–Touchette bound. They differ by more than a factor of ten.",
        "Check whether a shared random key is excluded. With one, classical equality costs O(log(1/ε)) bits and no quantum saving exists.",
        "Check how quantum information was counted. In the optical experiments it is an upper bound computed from photon numbers and code length, not a count of physical qubits.",
        "Look for the input size. The experiments needed inputs of about 10⁶ bits or more to beat the best known classical protocol, and about 10⁹ bits to beat a lower bound.",
        "Remember the model. A result about message length says nothing about speed, and nothing about functions other than the one tested."
      ]
    }
  ],
  refs: [
    {
      title: "Quantum fingerprinting",
      url: "https://arxiv.org/pdf/quant-ph/0102001",
      publisher: "arXiv (H. Buhrman, R. Cleve, J. Watrous, R. de Wolf), February 2001",
      note: "Opened 29 December 2026. Full text: the SMP model and classical bounds (Ambainis, Newman–Szegedy, Babai–Kimmel), the shared-key O(log(1/ε)) scheme, fingerprints (1/√m) Σᵢ |i⟩|Eᵢ(x)⟩ on log m + 1 qubits, Justesen codes with δ < 9/10 + 1/(15c), the test and its error (1 + δ²)/2, the Ω(log n) quantum lower bound, the Section 3 bound d ≥ 4n/(δ² log e) and Ω(log(n/δ)), the Section 4 symmetrised test with its error formula and lower bound, and Section 5 on EPR-assisted exact fingerprints."
    },
    {
      title: "Quantum Fingerprinting (Physical Review Letters version)",
      url: "https://cs.uwaterloo.ca/~cleve/pubs/fingerprint_prl.pdf",
      publisher: "Physical Review Letters 87, 167902 (2001), copy on R. Cleve’s University of Waterloo page",
      note: "Opened 29 December 2026. Checked the DOI 10.1103/PhysRevLett.87.167902, received date 19 April 2001, the 15 October 2001 issue, the ⌈log₂ m⌉ + 1 qubit count, and the signed-amplitude probabilistic code of Theorem 2 giving log n + O(log(1/δ)) qubits."
    },
    {
      title: "Quantum Fingerprinting with Coherent States and a Constant Mean Number of Photons",
      url: "https://arxiv.org/pdf/1309.5005",
      publisher: "arXiv / Physical Review A 89, 062305 (J. M. Arrazola, N. Lütkenhaus), 2014",
      note: "Opened 29 December 2026. Full text and abstract page: pulse amplitudes (−1)^Eᵢ(x)·α/√m, the beam-splitter decision rule, p_c = 1 − exp(−2|α|²/m), the error bounds [1 − p_c(1 − δ)]ᵐ and exp(−2(1 − δ)|α|²), the imperfect-device bound, the Fig. 2 values 88.8 and 6,651 photons at error 10⁻⁶, and the remark on quadratically longer running time."
    },
    {
      title: "Experimental Quantum Fingerprinting",
      url: "https://arxiv.org/pdf/1503.05499",
      publisher: "arXiv / Nature Communications (F. Xu, J. M. Arrazola, K. Wei, W. Wang, P. Palacios-Avila, C. Feng, S. Sajeed, N. Lütkenhaus, H.-K. Lo), 2015",
      note: "Opened 29 December 2026. Full text and abstract page: the modified ID Quantique system, detector efficiency and dark counts, 5 km fibre, Table III input sizes 1.53 × 10⁶ to 1.42 × 10⁸ bits with ratios 0.83 to 1.66, the 16√n-bit benchmark, the √n/20 lower bound quoted for error below 0.01, the 5 × 10⁻⁵ target, and the authors’ caveats; DOI 10.1038/ncomms9735."
    },
    {
      title: "Observation of quantum fingerprinting beating the classical limit",
      url: "https://arxiv.org/pdf/1603.02089",
      publisher: "arXiv / Physical Review Letters 116, 240502 (J.-Y. Guan, F. Xu, H.-L. Yin et al.), 2016",
      note: "Opened 29 December 2026. Full text and abstract page: Sagnac set-up, detector efficiency 45.6% and about 0.11 Hz dark counts, 0/10/20 km, input sizes 2 × 10⁶ to 2 × 10⁹ bits, the optimised bound (1 − 2√ε)√(n/(2 ln 2)) − 1, maximum ratio 1.84, error at most 2.6 × 10⁻⁵, Toeplitz code with rate 0.24 and δ = 0.22, and about 1,300 photons for two 2-Gbit files."
    },
    {
      title: "Efficient experimental quantum fingerprinting with channel multiplexing and simultaneous detection",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8298536/",
      publisher: "Nature Communications 12, 4464 (X. Zhong, F. Xu, H.-K. Lo, L. Qian), 2021, PubMed Central copy",
      note: "Opened 29 December 2026. Full text: six wavelength channels, ID220 detectors with 20% efficiency and 1,000 Hz dark counts, about 40 km, input sizes 1.44 × 10⁶ to 1.08 × 10⁹, ratios 1.03 to 2.5 and 1.26 to 2.15, target error 10⁻⁵, visibility 97%, and the caveats on sequential modulation and about 100 channels needed at 40 km."
    },
    {
      title: "Quantum Advantage on Information Leakage for Equality",
      url: "https://export.arxiv.org/pdf/1607.07516",
      publisher: "arXiv (J. M. Arrazola, D. Touchette), July 2016",
      note: "Opened 29 December 2026. Full text: the definition of private-coin cost as the sum of both message lengths, Lemma 8’s bound 2√g(ε)√n − g(ε) − 6 with g(ε) = 2(½ − ε)² log e, the 1.66√n versus 0.1√n comparison at ε = 0.01, and the information-leakage result with its stated device parameters."
    },
    {
      title: "Strengths and Weaknesses of Quantum Fingerprinting",
      url: "https://arxiv.org/abs/quant-ph/0603173",
      publisher: "arXiv (D. Gavinsky, J. Kempe, R. de Wolf), March 2006",
      note: "Opened 29 December 2026. Abstract page: extension of Yao’s simulation to many-round protocols with entanglement, the link to halfspace arrangements with maximal margin, and the result that for almost all functions quantum fingerprinting is exponentially worse than classical deterministic SMP protocols."
    },
    {
      title: "Non-locality and Communication Complexity",
      url: "https://arxiv.org/pdf/0907.3584",
      publisher: "arXiv / Reviews of Modern Physics 82, 665 (H. Buhrman, R. Cleve, S. Massar, R. de Wolf), 2010",
      note: "Opened 29 December 2026. Full text, Section 5 on fingerprinting and the SMP model: the history of the equality question, the O(√n log n) birthday protocol, the polynomial-based fingerprints, and later SMP results (Hidden Matching with entanglement, the √(n/log n) bound when only Alice sends qubits); DOI from the abstract page."
    },
    {
      title: "Quantum Digital Signatures",
      url: "https://arxiv.org/pdf/quant-ph/0105032",
      publisher: "arXiv (D. Gottesman, I. Chuang), May 2001",
      note: "Opened 29 December 2026. Full text and abstract page: public keys as quantum states known only to the signer, the three candidate key families including quantum fingerprints with δ ≈ 0.9, and the sentence that names the fingerprinting paper’s comparison circuit the swap test."
    }
  ],
};
