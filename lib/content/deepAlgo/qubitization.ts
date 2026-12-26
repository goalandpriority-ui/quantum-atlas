import type { DeepProfile } from "../deepTypes";

export const qubitization: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "What Low and Chuang’s qubitization paper states and proves",
      body: [
        "The paper is Hamiltonian Simulation by Qubitization by Guang Hao Low and Isaac L. Chuang, arXiv 1610.06546, first posted on 20 October 2016, with version 3 dated 11 July 2019 and published in Quantum (DOI 10.22331/q-2019-07-12-163). I read the full text of version 2. Its setting is more general than a sum of Pauli strings: a unitary Û on q qubits and a state-preparation unitary Ĝ with Ĝ|0⟩ = |G⟩, such that the projection ⟨G|Û|G⟩ is an operator on n ≤ q system qubits. The Hamiltonian is the Hermitian part of that projection.",
        "Theorem 1 says that e^(−iĤt) can then be simulated to trace-distance error ε, with failure probability O(ε), using q + 2 qubits in total, Θ(N) queries to controlled Ĝ, controlled Û and their inverses, and O(N) further one- and two-qubit gates, where N = t + log(1/ε)/log log(1/ε). The abstract rounds this to O(t + log(1/ε)), describes it as optimal in both the asymptotic and the non-asymptotic regime, and states that only two additional ancilla qubits are needed in total.",
        "The construction is built on an iterate of the form Ŵ = (2|G⟩⟨G| − Î)·Ŝ·Û, the paper’s Eq. 6, where Ŝ is a fixed unitary acting on the ancillas. Theorem 2 gives the exact condition for this form to work: ⟨G|ŜÛ|G⟩ must equal Ĥ and ⟨G|ŜÛŜÛ|G⟩ must equal Î. For signed Pauli strings, ŜÛ is just SELECT, which squares to the identity, so both conditions hold with Ŝ = Î. When the projection is not Hermitian, Theorem 3 doubles the oracle into |0⟩⟨0| ⊗ Û + |1⟩⟨1| ⊗ Û† with one extra qubit, and the signal operator becomes the Hermitian part.",
        "Eq. 14 diagonalises a phased version of the iterate as a rotation by the inverse cosine of Ĥ, and the surrounding text shows that for each eigenvalue the span of |G_λ⟩ and an orthogonal partner |G_λ^⊥⟩ is invariant, with eigenvectors (|G_λ⟩ ± e^(iφ)|G_λ^⊥⟩)/√2. This is the invariant SU(2) subspace of the abstract and the origin of the name.",
      ],
      bullets: [
        "Corollary 8, linear combinations: with Ĝ|0⟩ = Σ_j √(α_j/α)|j⟩, α = Σ_j α_j and Û = Σ_j |j⟩⟨j| ⊗ Û_j, the cost is O(αt + log(1/ε)/log log(1/ε)) queries. The α of the paper is the λ used on this page.",
        "Corollary 9, density matrices as Hamiltonians: given Ĝ that prepares a purification of ρ, evolution under ρ costs O(t + log(1/ε)/log log(1/ε)) queries; the paper compares this with t²/ε for the earlier sample-based method.",
        "Ancillas: the abstract’s two extra qubits are counted beyond the oracles; the paper’s Table 1 lists ⌈log₂ d⌉ + 2 ancillas for the linear-combination case, where d is the number of terms.",
      ],
      after: [
        "What the paper does not do is estimate gates for any specific molecule or lattice; it counts queries. Gate counts for chemistry came in the later papers summarised below.",
      ],
    },
    {
      heading: "A five-term two-qubit Hamiltonian, encoded",
      body: [
        "The lesson Qubitization and Hamiltonian Simulation uses a three-term transverse-field model with λ = 1, and the dictionary entry uses a two-term one-qubit example. To show the features those examples skip (negative coefficients, an index register with unused labels, and a ground state that is not a product state), this page uses H = −0.4 Z⊗I − 0.2 I⊗Z + 0.25 Z⊗Z + 0.2 X⊗X + 0.1 Y⊗Y, chosen for illustration.",
        "The model splits into two 2 × 2 blocks. On |01⟩ and |10⟩ the diagonal entries are −0.45 and −0.05 and the X⊗X and Y⊗Y terms couple them with strength 0.2 + 0.1 = 0.3, so the eigenvalues are −0.25 ± √(0.2² + 0.3²) = −0.25 ± √0.13 = −0.6106 and 0.1106. On |00⟩ and |11⟩ the diagonal entries are −0.35 and 0.85 and the coupling is 0.2 − 0.1 = 0.1, giving 0.25 ± √(0.6² + 0.1²) = 0.25 ± √0.37 = −0.3583 and 0.8583. NumPy’s eigensolver returned the same four numbers. The ground state −0.8817|01⟩ + 0.4719|10⟩ is entangled, and the gap to the next level is 0.2523.",
      ],
      table: {
        caption: "PREPARE and SELECT for the worked example (λ = 1.15). Amplitudes computed in NumPy; their squares sum to 1. Labels 5, 6 and 7 of the three-qubit index register get amplitude 0 and SELECT applies the identity there.",
        headers: ["Index label j", "Term", "α_j", "Signed unitary in SELECT", "PREPARE amplitude √(α_j/λ)"],
        rows: [
          ["0", "−0.4 Z⊗I", "0.4", "−Z⊗I", "0.5898"],
          ["1", "−0.2 I⊗Z", "0.2", "−I⊗Z", "0.4170"],
          ["2", "+0.25 Z⊗Z", "0.25", "+Z⊗Z", "0.4663"],
          ["3", "+0.2 X⊗X", "0.2", "+X⊗X", "0.4170"],
          ["4", "+0.1 Y⊗Y", "0.1", "+Y⊗Y", "0.2949"],
          ["5, 6, 7", "unused", "0", "I", "0"],
        ],
      },
      after: [
        "Three checks passed to machine precision: SELECT is Hermitian with SELECT² = I (so it is a reflection, which is what Theorem 2 needs); the 4 × 4 block ⟨G|SELECT|G⟩ multiplied by λ = 1.15 equals H entry by entry; and W = ((2|G⟩⟨G| − I) ⊗ I)·SELECT satisfies W†W = I.",
        "A practical point the example makes visible: an identity term must not be put into the combination. If the model had come with an extra 0.5 I, encoding it would raise λ to 1.65, a factor of 1.435, and every phase-estimation cost below would grow by the same factor, while the energies would only shift by 0.5. Subtracting the constant classically costs nothing.",
      ],
    },
    {
      heading: "The walk’s spectrum, checked against arccos(E/λ)",
      body: [
        "With three index qubits and two system qubits the walk is a 32 × 32 unitary. The invariant-subspace argument predicts that every eigenvalue E of H with |E| < λ contributes the pair e^(±i arccos(E/λ)), and that all other eigenvalues of W sit on states outside the planes reached from |G⟩ ⊗ |ψ⟩.",
      ],
      table: {
        caption: "Eigenphases of the 32 × 32 walk for the worked example, computed by diagonalising W in NumPy 2.5.3, against the prediction ±arccos(E_k/λ) with λ = 1.15. The remaining 24 eigenvalues are +1 (six) and −1 (eighteen).",
        headers: ["Energy E_k", "E_k/λ", "arccos(E_k/λ)", "In degrees", "Eigenphases of W found"],
        rows: [
          ["−0.6106 (ground)", "−0.5309", "2.1305 rad", "122.07°", "±2.1305"],
          ["−0.3583", "−0.3115", "1.8876 rad", "108.15°", "±1.8876"],
          ["+0.1106", "+0.0961", "1.4745 rad", "84.48°", "±1.4745"],
          ["+0.8583", "+0.7463", "0.7283 rad", "41.73°", "±0.7283"],
        ],
      },
      code: {
        caption: "Building PREPARE, SELECT and the walk for the worked example and comparing its spectrum with arccos(E/λ). Run on 26 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "I, X = np.eye(2), np.array([[0, 1], [1, 0]])",
          "Y, Z = np.array([[0, -1j], [1j, 0]]), np.diag([1, -1])",
          "coef = [-0.4, -0.2, 0.25, 0.2, 0.1]",
          "terms = [np.kron(Z, I), np.kron(I, Z), np.kron(Z, Z), np.kron(X, X), np.kron(Y, Y)]",
          "H = sum(c * P for c, P in zip(coef, terms))",
          "lam = sum(abs(c) for c in coef)                      # 1.15",
          "G = np.zeros(8); G[:5] = np.sqrt(np.abs(coef) / lam)  # PREPARE|0>",
          "SEL = np.zeros((32, 32), complex)",
          "for j in range(8):                                   # labels 5-7 apply I",
          "    U = np.sign(coef[j]) * terms[j] if j < 5 else np.eye(4)",
          "    SEL[4*j:4*j+4, 4*j:4*j+4] = U",
          "R = np.kron(2 * np.outer(G, G) - np.eye(8), np.eye(4))",
          "W = R @ SEL",
          "E = np.linalg.eigvalsh(H)",
          "ph = np.sort(np.abs(np.angle(np.linalg.eigvals(W))))",
          "moving = ph[(ph > 1e-9) & (ph < np.pi - 1e-9)]",
          "print(\"E/lambda       \", np.round(E / lam, 5))",
          "print(\"arccos(E/lam)  \", np.round(np.sort(np.arccos(E / lam)), 5))",
          "print(\"W phases (abs) \", np.round(np.unique(moving.round(9)), 5))",
          "print(\"phases at 0, pi:\", np.sum(ph < 1e-9), np.sum(ph > np.pi - 1e-9))",
        ],
      },
      after: [
        "Output: E/lambda [−0.53092 −0.31154 0.09613 0.74633]; arccos(E/lam) [0.72827 1.47451 1.88761 2.13048]; W phases (abs) [0.72827 1.47451 1.88761 2.13048]; phases at 0, pi: 6 18. The four distinct moving phases equal the four predicted angles to every printed digit.",
        "The ordering is reversed relative to energy: the ground state has the largest angle. That matters for reading phase estimation output, because two phases close to π (energies close to −λ) are separated by a small angle only if their energies differ enough; near E = ±λ the cosine is flat and a phase error δ changes the energy by only about λ sin θ × δ.",
      ],
    },
    {
      heading: "Phase estimation on the walk, bit by bit",
      body: [
        "Textbook phase estimation with m counting qubits applies controlled W, W², W⁴ and so on, 2^m − 1 controlled walk steps in total, followed by an inverse Fourier transform. It returns an integer j between 0 and 2^m − 1, and the energy estimate is λ cos(2πj/2^m). The input |G⟩ ⊗ |ground⟩ is an equal mixture of the two walk eigenvectors with phases +θ and −θ, so the output has two symmetric peaks, at j and 2^m − j, and both give the same cosine: the sign ambiguity costs nothing.",
        "I simulated the full output distribution exactly, by expanding the input in the eigenvectors of W and summing the standard phase-estimation amplitudes. The worst-case rounding error of an m-bit grid is half a grid step, π/2^m in phase, which bounds the energy error by λπ/2^m.",
      ],
      table: {
        caption: "Qubitized phase estimation on the ground state of the worked example (exact E₀ = −0.61056, θ = 2.13048 rad), computed in NumPy. P(top pair) is the probability of the two most likely outcomes, which give the same energy.",
        headers: ["Counting qubits m", "Controlled walk steps", "Most likely j (of 2^m)", "P(top pair)", "Energy estimate", "Error", "Bound λπ/2^m"],
        rows: [
          ["4", "15", "5 and 11 (of 16)", "0.536", "−0.44009", "+0.17047", "0.22580"],
          ["6", "63", "22 and 42 (of 64)", "0.738", "−0.63891", "−0.02835", "0.05645"],
          ["8", "255", "87 and 169 (of 256)", "0.879", "−0.61525", "−0.00469", "0.01411"],
          ["10", "1,023", "347 and 677 (of 1,024)", "0.858", "−0.60927", "+0.00128", "0.00353"],
        ],
      },
      after: [
        "Each two extra bits shrink the error bound by four and quadruple the number of walk steps: cost proportional to λ/ΔE, the Heisenberg-limited scaling that Babbush and co-authors state as O(λ/ε). The probability of the top pair moves between 0.54 and 0.88 because the true phase sits at different places between grid points (θ × 2^m/2π is 5.43, 21.70, 86.80 and 347.2 for m = 4, 6, 8, 10); production estimates use refined estimators, such as the robust and iterative variants listed on the phase estimation pages, rather than this textbook version.",
        "An imperfect starting state shows the other cost. The product state |01⟩ is easy to prepare and has overlap |⟨E₀|01⟩|² = 0.7774 with the ground state and 0.2226 with the level at 0.1106. With m = 8, the simulated output put 0.7244 of the probability within 0.02 of the ground energy and 0.2184 within 0.02 of 0.1106. The walk does exactly what it should; the overlap decides how often it is asked the right question.",
      ],
    },
    {
      heading: "Walk steps against Trotter steps for the same energy target",
      body: [
        "The lesson compares walk steps with Trotter steps for time evolution. For energies the comparison is different, because Trotter error shows up as a shift of every eigenvalue rather than as an error in a state. I set up both methods for the worked example with one rule each, labelled here as my conventions.",
        "Walk: choose the smallest m with λπ/2^m ≤ ΔE and count 2^m − 1 controlled walk steps; the smooth estimate is πλ/ΔE. Trotter: run phase estimation on U = S₂(δ), the symmetric second-order product of the five term exponentials. Give half the error budget to Trotter: find the largest step δ for which every eigenvalue of S₂(δ), read as an energy −arg/δ, is within ΔE/2 of the exact one. Give the other half to phase estimation, which then needs a total simulated time of 2π/ΔE, so the Trotter step count is (2π/ΔE)/δ. I found δ by scanning in steps of 0.001; the measured eigenvalue error scaled as δ² (ratio 4.000 between δ = 0.1 and 0.05), as expected for a second-order formula.",
      ],
      table: {
        caption: "Steps needed for qubitized and Trotter-based phase estimation on the worked example, computed in NumPy 2.5.3 under the conventions in the text. Trotter rotations count 2 × 5 − 1 = 9 Pauli rotations per step without merging. Illustration for a two-qubit model, not a gate count.",
        headers: ["Target ΔE", "Walk: m, steps 2^m − 1", "Walk: πλ/ΔE", "Trotter step δ", "Trotter steps", "Trotter rotations", "Trotter steps ÷ πλ/ΔE"],
        rows: [
          ["10⁻²", "9, 511", "361", "1.705", "369", "3,317", "1.02"],
          ["10⁻³", "12, 4,095", "3,613", "0.547", "11,487", "103,380", "3.18"],
          ["10⁻⁴", "16, 65,535", "36,128", "0.173", "363,190", "3,268,709", "10.05"],
        ],
      },
      after: [
        "The walk column grows by 10 for each factor of 10 in precision; the Trotter column grows by about 31, close to 10^1.5, because the allowed step shrinks as √ΔE. So the ratio grows as ΔE^(−1/2): level at 10⁻², about 3 at 10⁻³ and about 10 at 10⁻⁴. The power-of-two rounding in the walk column (4,095 against a smooth 3,613) is an artefact of textbook phase estimation.",
        "Step counts are not gate counts. One walk step here is a SELECT over five controlled Pauli strings on a three-qubit index plus a reflection with PREPARE, PREPARE† and a three-qubit controlled Z, all controlled again for phase estimation. One Trotter step is nine Pauli rotations, each needing an arbitrary-angle rotation to be synthesised. For a real model, both columns must be costed in Toffoli or T gates before the comparison means anything, which is what the chemistry papers below do.",
      ],
    },
    {
      heading: "FeMoco and other chemistry estimates, 2017 to 2025",
      body: [
        "FeMoco, the iron-molybdenum cofactor of nitrogenase, became the standard benchmark after Reiher, Wiebe, Svore, Wecker and Troyer’s 2017 PNAS paper Elucidating reaction mechanisms on quantum computers, which used a Trotter-based method. Two active spaces recur: the Reiher Hamiltonian with 54 electrons in 108 spin orbitals (54 orbitals), and the larger Li Hamiltonian with 113 electrons in 152 spin orbitals (76 orbitals), as described by Lee and co-authors. Low and co-authors label them FeMoco-54 and FeMoco-76.",
        "The table combines the comparison table in Lee and co-authors’ 2021 PRX Quantum paper (their Table III) with Table 1 of Low and co-authors’ 2025 spectrum-amplification paper. Every number is the authors’ reported value. Where the two tables disagree (the double-factorisation rows, including the FeMoco-76 Toffoli count, printed as 6.4 × 10¹⁰ in one and 5.3 × 10¹⁰ in the other) I give both.",
      ],
      table: {
        caption: "Published FeMoco ground-state energy estimates by year: logical qubits and Toffoli gates. Sources: Lee et al. 2021 Table III (L) and Low et al. 2025 Table 1 (W). Authors’ reported values; targets are chemical accuracy, 0.0016 Hartree, in Lee et al.",
        headers: ["Year", "Method (original paper)", "FeMoco-54 logical qubits", "FeMoco-54 Toffolis", "FeMoco-76 logical qubits", "FeMoco-76 Toffolis", "Source"],
        rows: [
          ["2017", "Trotter (Reiher et al.)", "111", "5.0 × 10¹³", "—", "—", "L, W"],
          ["2019", "Qubitization, single factorisation (Berry et al.)", "3,320", "9.5 × 10¹⁰", "3,628", "1.2 × 10¹¹", "L, W"],
          ["2019", "Qubitization, sparse (Berry et al.)", "2,190", "8.8 × 10¹⁰", "2,489", "4.4 × 10¹⁰", "L"],
          ["2020", "Qubitization, double factorisation (von Burg et al.), as re-analysed by Lee et al.", "3,725", "1.0 × 10¹⁰", "6,404", "6.4 × 10¹⁰", "L"],
          ["2020", "Qubitization, double factorisation (von Burg et al.), as listed by Low et al.", "3,600", "2.3 × 10¹⁰", "6,404", "5.3 × 10¹⁰", "W"],
          ["2020", "Qubitization, tensor hypercontraction (Lee et al.)", "2,142", "5.3 × 10⁹", "2,196", "3.2 × 10¹⁰", "L, W"],
          ["2024", "Symmetry compression of double factorisation", "1,994", "2.6 × 10⁹", "—", "—", "W"],
          ["2025", "Symmetry compression of tensor hypercontraction", "—", "—", "1,512", "4.3 × 10⁹", "W"],
          ["2025", "Spectrum amplification with a new factorisation (Low et al.)", "1,137", "3.41 × 10⁸", "1,459", "9.99 × 10⁸", "W"],
        ],
      },
      after: [
        "Lee and co-authors write that their double-factorisation figures differ from von Burg and co-authors’ own because they used a tighter criterion for truncating the factorisation and corrected some errors in the published algorithm, and that they re-costed it at a phase-estimation error of 0.001 Hartree for a fair comparison. They also explain that the 2017 row is half of Reiher and co-authors’ T count, because a Toffoli costs roughly twice a T gate in the surface code; Berry and co-authors’ paper states that Reiher and co-authors needed roughly 10¹⁴ T gates.",
        "Read across a row, the trade-off between qubits and gates is visible: the Trotter estimate needs the fewest qubits and the most gates. Berry and co-authors’ own paper makes the same point inside one method: for the Reiher Hamiltonian their low-rank walk needs 378 logical qubits and 2.1 × 10¹³ Toffolis with dirty ancillas, or 3,024 qubits and 1.2 × 10¹² Toffolis with a large clean ancilla register, eight times the qubits for 17.5 times fewer gates.",
        "Physical resources: Lee and co-authors report about four million physical qubits and under four days for their FeMoco-54 circuit at 0.1 per cent physical error and a 1 µs cycle, and about one million qubits and under two days at 0.01 per cent. Berry and co-authors, counting distillation only, report about 3 million physical qubits for at least a week for their lowest Toffoli count of 8.4 × 10¹⁰ (sparse, Li Hamiltonian), and about 700 times less surface-code spacetime volume than Reiher and co-authors.",
        "Outside FeMoco: Babbush and co-authors (2018) estimate about a million superconducting qubits running for hours for interesting Hubbard and electronic-structure instances at a 10⁻³ gate error rate; von Burg and co-authors (2021) estimate costs for intermediates of a ruthenium catalyst that turns CO₂ into methanol, claiming more than an order of magnitude improvement over the best previous algorithms; Low and co-authors (2025) report speedups of 4 to 195 times over the previous best for iron–sulfur complexes and a CO₂-fixation catalyst.",
      ],
    },
    {
      heading: "Where λ comes from, and how the papers have cut it",
      body: [
        "Because qubitized phase estimation needs a number of walk steps proportional to λ/ΔE, the total cost is roughly λ/ΔE times the cost of one step. Each method in the table above is a different way of writing the same electronic Hamiltonian as a linear combination, and each choice moves both factors. The papers define λ for their own representations, so the values below are not all one-norms of the same expansion; they are the normalisations the authors used.",
      ],
      table: {
        caption: "Normalisation λ reported for FeMoco Hamiltonians by representation. Berry et al. 2019 give atomic units (Hartree); Lee et al. 2021 Tables IV and V do not state units. Authors’ reported values.",
        headers: ["Hamiltonian", "Representation", "λ", "Source"],
        rows: [
          ["Reiher (FeMoco-54)", "Low-rank (single) factorisation", "36,042", "Berry et al. 2019"],
          ["Reiher (FeMoco-54)", "Sparse, unfactorised", "9,863", "Berry et al. 2019"],
          ["Reiher (FeMoco-54)", "Tensor hypercontraction, rank 350", "306.3", "Lee et al. 2021"],
          ["Li (FeMoco-76)", "Low-rank (single) factorisation", "24,192", "Berry et al. 2019"],
          ["Li (FeMoco-76)", "Sparse, unfactorised", "7,614", "Berry et al. 2019"],
          ["Li (FeMoco-76)", "Tensor hypercontraction, rank 450", "1,201.5", "Lee et al. 2021"],
        ],
      },
      after: [
        "Within Berry and co-authors’ paper, the sparse representation has a λ 3.65 times smaller than the low-rank one for the Reiher Hamiltonian, and their lowest Toffoli counts come from it. Tensor hypercontraction cuts λ further and keeps each step cheap, giving Lee and co-authors’ Toffoli complexity of roughly Nλ/ε, with N the number of orbitals.",
        "A rough cross-check of the per-step cost: Low and co-authors write the phase-estimation cost as π/(2σ) × λ × (cost of one block encoding), with σ the target error. Taking λ = 306.3 and σ = 0.001 Hartree gives about 481,000 walk steps, and dividing Lee and co-authors’ 5.3 × 10⁹ Toffolis by that gives about 11,000 Toffolis per step. This is my arithmetic with a formula from a different paper, so it shows only the order of magnitude.",
        "Spectrum amplification attacks λ itself. Low and co-authors write the Hamiltonian as a sum of squares plus a constant E_SOS, chosen so that H − E_SOS is positive semidefinite, and report that the effective normalisation drops from Λ to about √(2Λ E_gap), where E_gap, the lowest energy of the sum-of-squares part, is much smaller than Λ. Combined with their new factorisation, which sits between double factorisation and tensor hypercontraction, this gives the 2025 row of the table: a Toffoli count 15.5 times lower than tensor hypercontraction on FeMoco-54 (5.3 × 10⁹ against 3.41 × 10⁸, my division of the tabulated values).",
      ],
    },
    {
      heading: "What has run on hardware, and what it did not show",
      body: [
        "The closest experiment I found is Kikuchi, Mc Keever, Coopmans, Lubasch and Benedetti, Realization of quantum signal processing on a noisy quantum computer (arXiv 2303.05533, npj Quantum Information 2023), from Quantinuum and RIKEN. They used Quantinuum’s H1-1 trapped-ion machine, on which 20 qubits were available, and simulated time evolution of small transverse-field Ising chains with longitudinal fields by quantum signal processing on a block encoding. The paper builds its signal-processing sequence from a reflection-type block-encoding unitary interleaved with phase rotations and cites qubitization; it does not present a separate walk operator.",
      ],
      bullets: [
        "Experiment 1: 3 spins plus 2 ancillas (5 qubits), a variationally compressed block encoding with error 1.8 × 10⁻², polynomial degrees from 4 to 14 for Jt from 0.1 to 0.7, and 98 to 328 two-qubit gates. Error-mitigated values agreed with the exact and noiseless results up to Jt = 0.6; unmitigated data drifted from about Jt = 0.1.",
        "Experiment 2: 4 spins plus 3 ancillas (7 qubits), an exact linear-combination block encoding whose two-qubit gate count was compiled down from 125 to 44, degrees 2, 4 and 8, and 102, 204 and 408 two-qubit gates. Mitigated data matched noiseless signal processing except at Jt = 0.7, the 408-gate circuit.",
        "Two-qubit gate infidelity was about 2.6 × 10⁻³ and later 2.2 × 10⁻³ after a device update; mitigation assumed global depolarising noise and its sample cost grows exponentially with the number of two-qubit gates, as the authors note.",
      ],
      after: [
        "What this shows: block encodings and signal-processing sequences compile to real two-qubit gates and give recognisable results at this size with mitigation. What it does not show: phase estimation on a walk, any chemistry Hamiltonian, error correction, or anything beyond classical reach; the authors claim no advantage. I found no published hardware run of qubitized phase estimation on a molecule.",
      ],
    },
    {
      heading: "Open questions, and how to read a qubitization resource claim",
      body: [
        "The open problems sit around the walk rather than in it. The walk is exact and its query cost is optimal, so progress has come and will come from smaller λ, cheaper steps, better initial states and cheaper error correction. Classical methods for the same molecules also improve, and no paper on this page claims that a particular FeMoco calculation would beat all classical methods; the classical side is outside the scope of these resource papers.",
      ],
      bullets: [
        "Logical or physical qubits? The table counts logical qubits; physical counts are hundreds to thousands of times larger and depend on assumed error rates and cycle times.",
        "Toffoli, T or something else? Berry and co-authors report Toffolis and say T counts are about four times larger; Lee and co-authors convert T to Toffoli by halving, on surface-code cost. A headline gate count means little without its unit.",
        "Which Hamiltonian? FeMoco-54 and FeMoco-76 differ by a factor of about 6 in Toffoli count for the same method (tensor hypercontraction: 5.3 × 10⁹ against 3.2 × 10¹⁰).",
        "What precision, and where does the error budget go? Lee and co-authors split 0.0016 Hartree into 0.001 for phase estimation and 0.0006 for the factorisation; a looser target reduces cost in proportion.",
        "What about the initial state? The resource counts assume one phase-estimation run succeeds; the overlap of the trial state with the true ground state multiplies the expected number of runs, as the |01⟩ example above shows on a small scale.",
        "Is it a re-analysis? As the two double-factorisation rows show, the same method can carry different numbers in different papers.",
      ],
      after: [
        "A useful habit when reading a new estimate is to ask for λ, ΔE and the Toffoli cost of one walk step separately. If those three are given, the rest of the headline follows from the λ/ΔE scaling, and any claimed improvement can be traced to the factor that changed.",
      ],
    },
  ],
  refs: [
    {
      title: "Hamiltonian Simulation by Qubitization",
      url: "https://arxiv.org/abs/1610.06546v3",
      publisher: "G. H. Low, I. L. Chuang, arXiv:1610.06546 (2016), Quantum 3, 163 (2019), DOI 10.22331/q-2019-07-12-163",
      note: "Opened 26 December 2026. Abstract page: checked the submission date of 20 October 2016, version 3 of 11 July 2019, the DOI, the O(t + log(1/ε)) query complexity described as optimal, the at most two additional ancilla qubits, the generalisation of d-sparse and linear-combination methods, density-matrix Hamiltonians, and the invariant SU(2) subspace description.",
    },
    {
      title: "Hamiltonian Simulation by Qubitization (full text)",
      url: "https://arxiv.org/pdf/1610.06546v2",
      publisher: "G. H. Low, I. L. Chuang, arXiv:1610.06546v2",
      note: "Opened 26 December 2026. Full-text PDF: checked Theorem 1 (q + 2 qubits, Θ(N) queries, N = t + log(1/ε)/log log(1/ε)), Eq. 6 for the iterate (2|G⟩⟨G| − I)ŜÛ, Theorem 2’s two conditions, Theorem 3 for non-Hermitian projections with one extra qubit, Eq. 14 with the inverse-cosine eigenphases, Corollary 8 with O(αt + log(1/ε)/log log(1/ε)), Corollary 9 for density matrices versus t²/ε, and Table 1’s ⌈log₂ d⌉ + 2 ancillas.",
    },
    {
      title: "Encoding Electronic Spectra in Quantum Circuits with Linear T Complexity",
      url: "https://arxiv.org/abs/1805.03662",
      publisher: "R. Babbush, C. Gidney, D. W. Berry, N. Wiebe, J. McClean, A. Paler, A. Fowler, H. Neven, arXiv:1805.03662 (2018), Physical Review X 8, 041015, DOI 10.1103/PhysRevX.8.041015",
      note: "Opened 26 December 2026. Abstract page: checked the use of the circuits as oracles for qubitization with phase estimation at O(λ/ε) queries, T complexity O(N + log(1/ε)) for the Hubbard model and diagonal-Coulomb electronic structure, and the estimate of about a million superconducting qubits running for hours at a 10⁻³ error rate.",
    },
    {
      title: "Qubitization of Arbitrary Basis Quantum Chemistry Leveraging Sparsity and Low Rank Factorization",
      url: "https://arxiv.org/pdf/1902.02134",
      publisher: "D. W. Berry, C. Gidney, M. Motta, J. R. McClean, R. Babbush, arXiv:1902.02134 (2019), Quantum 3, 208 (2019)",
      note: "Opened 26 December 2026. Full-text PDF: checked the Õ(N^(3/2)λ) T complexity, Table 1 of FeMoco λ values (36,042 and 9,863 for RWSWT; 24,192 and 7,614 for LLDUC), logical qubits and Toffolis for each variant (378 and 2.1 × 10¹³; 3,024 and 1.2 × 10¹²; lowest 8.4 × 10¹⁰ with 2,903 qubits), T about four times Toffoli, roughly 10¹⁴ T for Reiher et al., the 700-fold spacetime-volume reduction, and the distillation-only estimate of 3 million qubits for at least a week or 23 million for a day.",
    },
    {
      title: "Even more efficient quantum computations of chemistry through tensor hypercontraction (full text)",
      url: "https://arxiv.org/pdf/2011.03494",
      publisher: "J. Lee, D. W. Berry, C. Gidney, W. J. Huggins, J. R. McClean, N. Wiebe, R. Babbush, arXiv:2011.03494 (2020)",
      note: "Opened 26 December 2026. Full-text PDF: checked Table III (logical qubits and Toffolis for Trotter, qDRIFT, single factorisation, sparse, double factorisation and THC on the Reiher and Li Hamiltonians), λ = 306.3 at rank 350 and 1,201.5 at rank 450 (Tables IV and V), 108 and 152 spin orbitals, the 0.0016 Hartree target split 0.001 and 0.0006, the re-analysis of von Burg et al., the halving of Reiher et al.’s T count, and the four-million-qubit, four-day estimate.",
    },
    {
      title: "Even more efficient quantum computations of chemistry through tensor hypercontraction",
      url: "https://arxiv.org/abs/2011.03494v2",
      publisher: "J. Lee et al., arXiv:2011.03494v2, PRX Quantum 2, 030305 (2021), DOI 10.1103/PRXQuantum.2.030305",
      note: "Opened 26 December 2026. Abstract page: checked the author list, submission on 6 November 2020, the DOI, roughly linear Toffoli complexity per block encoding, phase estimation with about λ/ε repetitions, and the FeMoco estimate of about four million physical qubits and under four days at 1 µs cycles and 0.1 per cent gate error.",
    },
    {
      title: "Elucidating Reaction Mechanisms on Quantum Computers",
      url: "https://arxiv.org/abs/1605.03590v2",
      publisher: "M. Reiher, N. Wiebe, K. M. Svore, D. Wecker, M. Troyer, arXiv:1605.03590 (2016), PNAS (2017), DOI 10.1073/pnas.1619152114",
      note: "Opened 26 December 2026. Abstract page: checked the authors, the May 2016 submission, the PNAS DOI, the nitrogenase case study, and that the resource estimates include error-correction overhead and compilation to a discrete gate set.",
    },
    {
      title: "Quantum computing enhanced computational catalysis",
      url: "https://arxiv.org/abs/2007.14460v2",
      publisher: "V. von Burg, G. H. Low, T. Häner, D. S. Steiger, M. Reiher, M. Roetteler, M. Troyer, arXiv:2007.14460 (2020), DOI 10.1103/PhysRevResearch.3.033055",
      note: "Opened 26 December 2026. Abstract page: checked the ruthenium catalyst for CO₂ to methanol as the example, the new algorithms for double-factorised four-index integrals, and the claim of more than an order of magnitude improvement over the best previous algorithms.",
    },
    {
      title: "Fast quantum simulation of electronic structure by spectrum amplification",
      url: "https://arxiv.org/html/2502.15882v1",
      publisher: "G. H. Low, R. King, D. W. Berry, Q. Han, A. E. DePrince, A. White, R. Babbush, R. D. Somma, N. C. Rubin, arXiv:2502.15882 (2025), DOI 10.1103/pb2g-j9cw",
      note: "Opened 26 December 2026. HTML full text: checked Table 1 of FeMoco-54 and FeMoco-76 estimates by year (111 and 5.0 × 10¹³ for 2017 Trotter through 1,137 and 3.41 × 10⁸, and 1,459 and 9.99 × 10⁸, for this work), the sum-of-squares form with E_SOS, the normalisation falling from Λ to about √(2Λ E_gap), the phase-estimation cost π/(2σ) × λ × block-encoding cost, and the 4 to 195 times speedup claim.",
    },
    {
      title: "Realization of quantum signal processing on a noisy quantum computer",
      url: "https://arxiv.org/pdf/2303.05533",
      publisher: "Y. Kikuchi, C. Mc Keever, L. Coopmans, M. Lubasch, M. Benedetti, arXiv:2303.05533 (2023), npj Quantum Information (2023)",
      note: "Opened 26 December 2026. Full-text PDF: checked the Quantinuum H1-1 device with 20 qubits available, the 5- and 7-qubit experiments on 3- and 4-site Ising chains, block-encoding error 1.8 × 10⁻², degrees 4 to 14 and 98 to 328 two-qubit gates, the 125-to-44 gate compilation, 102 to 408 two-qubit gates in Experiment 2, two-qubit infidelities near 2.6 × 10⁻³ and 2.2 × 10⁻³, the depolarising mitigation, the agreement up to Jt = 0.6, and that no advantage is claimed.",
    },
  ],
};
