import type { DeepProfile } from "../deepTypes";

export const unitaryCoupledCluster: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "From e^T to e^(T − T†): what the unitary form buys and what it costs",
      body: [
        "Classical coupled cluster writes the state as e^T|HF⟩, where T = T₁ + T₂ + … is a sum of excitation operators with amplitudes. Because every term in T only moves electrons upward, from occupied to virtual orbitals, the transformed Hamiltonian e^(−T) H e^T expands into nested commutators that stop after a few terms. Anand and co-authors’ review states that this expansion truncates at fourth order when the exponent is T, which is why classical CCSD is a polynomial-cost method; the same review quotes its cost as scaling with n²N⁴ in their notation. The amplitudes are fixed by projecting the transformed equation onto the excited configurations and demanding zero, not by minimising an energy, so the CCSD energy is not guaranteed to lie above the exact one.",
        "Unitary coupled cluster replaces T by the anti-Hermitian σ = T − T†. Then e^σ is unitary, the state stays normalised for any amplitudes, and E(t) = ⟨HF|e^(−σ) H e^(σ)|HF⟩ is an honest expectation value bounded below by the ground-state energy. Hoffmann and Simons’ 1987 paper on analytical gradients for their unitary coupled-cluster method states this directly: the unitary nature of the method admits a variational energy functional, and the stationarity of that functional simplified their gradient derivation.",
        "The cost is that σ contains de-excitations as well as excitations, so the commutator series no longer terminates. Anand and co-authors write that for the variational UCC functional no convergent truncation is known; Romero and co-authors write that there is no known method for efficiently evaluating the UCC energy and amplitude equations classically without further approximation; and Lee and co-authors state that exact classical implementation appears to scale exponentially with system size. Classical UCC work therefore uses truncated expansions, while a quantum computer can apply e^σ as gates and measure the energy directly.",
        "Peruzzo and co-authors’ 2014 paper, which introduced the variational eigensolver, used exactly this argument: the authors wrote that the UCC ansatz provides a concrete example where their approach offers an exponential advantage over known classical techniques. That is a claim about state preparation relative to known classical methods, not a proof of a speedup for any chemistry problem, and their own experiment, on HeH⁺ with a two-qubit photonic chip, did not use UCC.",
      ],
    },
    {
      heading: "A four-spin-orbital ionic dimer built for this page",
      body: [
        "The lessons on this site use the symmetric Hubbard dimer and minimal-basis H₂, where a single double excitation is already exact. To show why UCC needs singles, this page breaks the left–right symmetry. The model has two sites with site energies −1 and +1 (an offset Δ = 2), hopping t = 1 between them, an on-site repulsion U = 5 for two electrons of opposite spin on one site, and two electrons in total. All energies are in units of t.",
        "Restricted Hartree–Fock was solved self-consistently: both electrons occupy one spatial orbital, the Fock matrix adds U times the opposite-spin density on each site, and the iteration converged to orbitals with energies 1.4576 and 3.5424, the bonding orbital being 0.8007 on the lower site and 0.5990 on the upper. The Hamiltonian was then rewritten in this orbital basis and mapped with Jordan–Wigner to four qubits in the order (orbital 0 spin up, orbital 0 spin down, orbital 1 spin up, orbital 1 spin down), so |HF⟩ = |1100⟩.",
        "Exact diagonalisation in the two-electron, zero-spin sector gives E₀ = −0.785261 against E_HF = 0.215981, a correlation energy of −1.001242. The ground state has weight on four configurations, listed below. In the symmetric dimer the two singly excited configurations would have zero weight by symmetry; here each carries amplitude ±0.09931, a combined weight of 0.0197.",
      ],
      table: {
        caption: "Exact ground state of the ionic dimer (t = 1, Δ = 2, U = 5) in the Hartree–Fock orbital basis, computed with NumPy for this page. Bit strings list occupations of (0↑, 0↓, 1↑, 1↓). Overall sign is arbitrary.",
        headers: ["Configuration", "Meaning", "Amplitude", "Weight"],
        rows: [
          ["|1100⟩", "Hartree–Fock, both electrons in orbital 0", "−0.907850", "0.8242"],
          ["|0011⟩", "Double excitation, both electrons in orbital 1", "0.395075", "0.1561"],
          ["|0110⟩", "Single excitation, spin up moved to orbital 1", "−0.099309", "0.0099"],
          ["|1001⟩", "Single excitation, spin down moved to orbital 1", "0.099309", "0.0099"],
        ],
      },
      after: [
        "Brillouin’s theorem shows up as a check: at |HF⟩ the energy gradient with respect to each single-excitation amplitude computed to −6 × 10⁻¹³, zero within rounding, while the gradient with respect to the double-excitation amplitude is 4.6015. A gradient-based picture, like the one ADAPT-VQE uses, would pick the double first; the singles only matter once the double has moved the state away from Hartree–Fock.",
      ],
    },
    {
      heading: "Energy against θ, and why one double excitation is not enough",
      body: [
        "Take the single generator τ = a†₁↑a†₁↓a₀↓a₀↑ − h.c. Because τ² acts as −1 on the two-configuration space spanned by |1100⟩ and |0011⟩, the operator e^(θτ) is an exact rotation: e^(θτ)|HF⟩ = cos θ|1100⟩ + sin θ|0011⟩. The energy is then E(θ) = cos²θ E_HF + sin²θ E_D + 2 sin θ cos θ K, where E_D = 5.182471 is the energy of the doubly excited configuration and K = 2.300774 is their coupling. Rewritten, E(θ) = A + B cos 2θ + K sin 2θ with A = 2.699226 and B = −2.483245, so the minimum is A − √(B² + K²) = 2.699226 − 3.385272 = −0.686046, reached at θ = −0.373637.",
        "The slope at θ = 0 is 2K = 4.6015, positive, so the optimiser must move to negative θ; on this page’s sign convention the optimum amplitude is negative. The table traces the curve.",
      ],
      table: {
        caption: "Energy of the one-parameter doubles ansatz e^(θτ)|HF⟩ for the ionic dimer, and its error against E₀ = −0.785261. P(HF) = cos²θ. Computed with NumPy and SciPy on 26 December 2026.",
        headers: ["θ", "E(θ)", "Error E(θ) − E₀", "P(HF)"],
        rows: [
          ["0", "0.215981", "1.001242", "1.000000"],
          ["−0.1", "−0.191613", "0.593648", "0.990033"],
          ["−0.2", "−0.483958", "0.301303", "0.960530"],
          ["−0.3", "−0.649399", "0.135861", "0.912668"],
          ["−0.35", "−0.682264", "0.102997", "0.882421"],
          ["−0.373637 (optimum)", "−0.686046", "0.099215", "0.866772"],
          ["−0.4", "−0.681342", "0.103919", "0.848353"],
          ["−0.5", "−0.578512", "0.206749", "0.770151"],
          ["−π/4", "0.398461", "1.183722", "0.500000"],
        ],
      },
      after: [
        "The best doubles-only energy recovers 90.1% of the correlation energy, and the optimal state has fidelity 0.9789 with the exact ground state. The missing 0.099215 is the singles’ share: no rotation between |1100⟩ and |0011⟩ can reach |0110⟩ or |1001⟩. Adding one spin-adapted singles generator, (a†₁↑a₀↑ − h.c.) + (a†₁↓a₀↓ − h.c.), with its own amplitude makes the ansatz exact: BFGS found amplitudes −0.084790 (singles) and −0.415995 (double) with an energy error of 2 × 10⁻¹⁵. Giving the two spin directions separate amplitudes changes nothing; the optimiser returns equal values.",
        "Trotterising this two-generator ansatz keeps it exact in either order, but moves the amplitudes. Applying the singles factor first gives (−0.099974, −0.420520); applying the double first gives (−0.075638, −0.414356). Three valid parameter sets describe the same exact state, which is why a UCC amplitude means nothing without the circuit it belongs to.",
      ],
    },
    {
      heading: "One excitation as Pauli strings: counting the CNOTs",
      body: [
        "Under Jordan–Wigner, each fermion operator carries a string of Z operators on all lower-numbered qubits. Decomposing the dimer’s double-excitation generator numerically gives 8 Pauli strings, each a product of X and Y on all four qubits with an odd number of Y factors, each with coefficient ±i/8. The 8 strings commute with each other, and the product of their 8 exponentials reproduced e^(θτ) to machine precision at θ = 0.37. Each spin-conserving single, such as a†₁↑a₀↑ − h.c., becomes 2 commuting strings of weight 3 (X Z Y and Y Z X on qubits 0 to 2), the Z coming from the occupied qubit in between.",
        "A Pauli exponential of weight w is usually built from basis changes, a ladder of w − 1 CNOTs that collects the parity onto one qubit, one Rz rotation, and the ladder reversed: 2(w − 1) CNOTs. The double therefore costs 8 × 6 = 48 CNOTs and each single 2 × 4 = 8, so one Trotter step of the dimer’s UCCSD is 64 CNOTs before any compilation. Because the strings within one excitation commute, consecutive ladders share structure that a compiler can cancel; the listing below shows how much.",
      ],
      code: {
        caption: "The dimer’s double excitation at its optimal angle, compiled by Qiskit. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3 and Qiskit 2.6.3; output shown as printed.",
        lines: [
          "labels = ['YXXX', 'XYXX', 'XXYX', 'YYYX', 'XXXY', 'YYXY', 'YXYY', 'XYYY']",
          "signs  = [-1, -1, 1, -1, 1, -1, 1, 1]",
          "G = SparsePauliOp(labels, np.array(signs) / 8)",
          "theta = -0.373637                       # optimum found in check.py",
          "qc = QuantumCircuit(4)",
          "qc.x([0, 1])                            # Hartree-Fock |1100>: spin orbitals 0 and 1 filled",
          "qc.append(PauliEvolutionGate(G, time=-theta), range(4))  # gate = exp(-i·time·G)",
          "tq = transpile(qc, basis_gates=['cx', 'rz', 'sx', 'x'], optimization_level=0)",
          "print('CNOTs, optimisation level 0:', tq.count_ops().get('cx', 0))",
          "tq3 = transpile(qc, basis_gates=['cx', 'rz', 'sx', 'x'], optimization_level=3)",
          "print('CNOTs, optimisation level 3:', tq3.count_ops().get('cx', 0))",
          "probs = Statevector(qc).probabilities_dict()",
          "print({str(k): round(float(v), 6) for k, v in probs.items() if v > 1e-9})",
          "# output:",
          "# CNOTs, optimisation level 0: 18",
          "# CNOTs, optimisation level 3: 14",
          "# {'0011': 0.866772, '1100': 0.133228}",
        ],
      },
      after: [
        "The imports and two comment lines are omitted above; the full 19-line file was run as saved. Qiskit labels are little-endian, so ‘0011’ is |HF⟩ with probability cos²(0.373637) = 0.866772, matching the NumPy calculation. Qiskit’s default synthesis already produced 18 CNOTs instead of 48, and its level-3 optimisation reached 14. For comparison, Nam and co-authors report a template of 13 CNOTs per two-electron term that is not a pair excitation, and implement pair excitations with two XX gates on their trapped-ion hardware. Compilation lowers the constant but not the growth with system size, which the next table shows.",
      ],
    },
    {
      heading: "Eight spin orbitals: UCCSD, Trotter orderings, k-UpCCGSD and classical CCSD",
      body: [
        "To see UCCSD fall short, this page used a four-site ionic Hubbard chain: site energies alternating −0.5, +0.5, −0.5, +0.5 (Δ = 1), hopping t = 1, half filling (four electrons in eight spin orbitals, 36 configurations with zero total spin projection), and repulsion U = 2, 4, 6 and 8. For each U, restricted Hartree–Fock was solved, the Hamiltonian rewritten in its orbitals, and the following computed in the 36-dimensional sector.",
      ],
      bullets: [
        "UCCSD: all 26 spin-conserving singles and doubles (8 singles, 18 doubles) in one exponential, minimised with BFGS and analytic gradients from 4 starting points.",
        "Trotterised UCCSD: one exponential per excitation, singles first or doubles first, also minimised from 4 starting points. Reversing the order of the doubles changed no energy by more than 10⁻⁶.",
        "k-UpCCGSD: k layers of 6 spin-adapted generalised singles and 6 paired doubles (12 parameters per layer), minimised from 16 starting points.",
        "Classical CCSD: the 26 projected amplitude equations solved with SciPy’s root finder from zero amplitudes; residuals below 3 × 10⁻¹⁴ at every U.",
      ],
      table: {
        caption: "Ionic Hubbard chain, 4 sites, 8 spin orbitals, 4 electrons, t = 1, Δ = 1. Exact energy and each method’s error (method minus exact; negative means below the exact energy). Lowest values found from the starting points listed; computed with NumPy and SciPy on 26 December 2026.",
        headers: ["U", "Exact E₀", "RHF", "CCSD", "UCCSD (26)", "tUCCSD singles first", "tUCCSD doubles first", "1-UpCCGSD (12)", "2-UpCCGSD (24)"],
        rows: [
          ["2", "−3.056609", "+0.327961", "+0.000582", "+0.001414", "+0.001512", "+0.001200", "+0.013265", "< 10⁻⁶"],
          ["4", "−2.018584", "+1.377605", "−0.015921", "+0.013255", "+0.014138", "+0.009987", "+0.083291", "< 10⁻⁶"],
          ["6", "−1.460190", "+3.781584", "+4.667445", "+0.050561", "+0.059985", "+0.028831", "+0.072536", "< 10⁻⁶"],
          ["8", "−1.131308", "+8.156418", "+6.370476", "+0.112194", "+0.031620", "+0.046018", "+0.332337", "< 10⁻⁶"],
        ],
      },
      after: [
        "Four observations. First, UCCSD recovers 99.6%, 99.0%, 98.7% and 98.6% of the correlation energy as U grows, but its absolute error rises eighty-fold, from 0.0014 to 0.112. Second, CCSD is the best method at U = 2, falls below the exact energy at U = 4 (a sign that it is not variational) and gives energies above restricted Hartree–Fock at U = 6; the solution reached from zero amplitudes is unphysical once the reference is poor. Third, the single-step Trotterised circuits are not approximations that are always worse than the exact exponential: the doubles-first product beat exact UCCSD at every U, the singles-first product did so at U = 8, and the two orderings differ from each other by 0.031 at U = 6 and 0.014 at U = 8. Fourth, two layers of UpCCGSD, with 24 parameters, were exact at every U, and so were three layers.",
        "The last result agrees with Lee et al., who list 2-UpCCGSD as numerically exact for H₄ in the STO-3G basis, a system of the same size (8 spin orbitals, 4 electrons). It should not be over-read: in a 36-dimensional space 24 well-chosen parameters can be enough, and Lee et al.’s larger examples needed more layers, as the next sections show.",
      ],
    },
    {
      heading: "Growth of parameters, Pauli strings and CNOTs from 4 to 100 spin orbitals",
      body: [
        "For a closed-shell molecule at half filling with N spin orbitals there are o = N/4 occupied and v = N/4 virtual spatial orbitals. Spin-conserving UCCSD then has 2ov singles, 2 × C(o, 2)C(v, 2) same-spin doubles and o²v² opposite-spin doubles. Romero and co-authors’ formula, C(N − η, 2)C(η, 2) + (N − η)η, counts every spin-orbital excitation including those that flip spin, which a spin-conserving Hamiltonian leaves at zero; it gives exactly the 52 parameters their paper reports for H₄, and twice this page’s 26.",
        "For gate counts this page used the interleaved Jordan–Wigner ordering (each spatial orbital’s spin-up and spin-down qubits adjacent). A single from spin orbital q to p gives two strings of weight |p − q| + 1; a double with sorted indices i₁ < i₂ < i₃ < i₄ gives eight strings of weight 4 + (i₂ − i₁ − 1) + (i₄ − i₃ − 1). This formula was checked against explicit Pauli decompositions of all 26 excitations of the eight-spin-orbital chain, which together give 160 strings and 1,312 naive CNOTs.",
      ],
      table: {
        caption: "UCCSD resources per Trotter step at half filling (η = N/2), spin-conserving excitations, Jordan–Wigner with interleaved spins and naive CNOT ladders. k-UpCCGSD column is parameters per layer, N_s(N_s − 1) with N_s = N/2. Counted with Python for this page on 26 December 2026.",
        headers: ["N", "Singles", "Doubles", "UCCSD parameters", "Romero formula", "UpCCGSD per layer", "Pauli strings", "Naive CNOTs"],
        rows: [
          ["4", "2", "1", "3", "5", "2", "12", "64"],
          ["8", "8", "18", "26", "52", "12", "160", "1,312"],
          ["12", "18", "99", "117", "261", "30", "828", "9,024"],
          ["16", "32", "328", "360", "848", "56", "2,688", "36,480"],
          ["20", "50", "825", "875", "2,125", "90", "6,700", "108,800"],
          ["40", "200", "14,050", "14,250", "36,500", "380", "112,800", "3,335,200"],
          ["60", "450", "72,675", "73,125", "190,125", "870", "582,300", "24,979,200"],
          ["100", "1,250", "570,625", "571,875", "1,503,125", "2,450", "4,567,500", "317,720,000"],
        ],
      },
      after: [
        "The local log-log slopes approach 4.0 for parameters and 4.98 for CNOTs between N = 80 and N = 100, matching the N⁴ growth of doubles and the extra factor of N from Jordan–Wigner strings; Anand et al. give O(N⁵) as the upper bound for Trotterised UCCSD gates under Jordan–Wigner, reducible to O(N⁴) with particle-preserving exchange gates. Romero et al.’s own bound is O(N³η²) under Jordan–Wigner and O(N²η²), up to logarithmic factors, under Bravyi–Kitaev. Even at N = 20, a single uncompiled Trotter step needs about 10⁵ CNOTs.",
      ],
    },
    {
      heading: "What the variant papers measured: k-UpCCGSD and Trotter ordering",
      body: [
        "Lee, Huggins, Head-Gordon and Whaley’s k-UpCCGSD keeps two ingredients of UCC, generalised singles (between any pair of spatial orbitals, not only occupied to virtual) and paired doubles (moving an electron pair from one spatial orbital to another), and repeats the product k times with fresh parameters. Their Table 1 gives gate counts of O((N − η)²η²) for UCCSD, O(N⁴) for generalised UCCGSD and O(kN²) for k-UpCCGSD, with depths O((N − η)²η), O(N³) and O(kN). Their energies come from the exact, non-Trotterised exponentials, a point the authors make themselves.",
      ],
      table: {
        caption: "Amplitude counts and ground-state errors (non-parallelity errors, mEh) as reported by Lee et al. (arXiv 1810.02327, Table 9 and text). Values are the authors’ noiseless simulations.",
        headers: ["System (N, η)", "UCCSD amplitudes", "1-UpCCGSD amplitudes", "UCCSD error", "Best reported k-UpCCGSD"],
        rows: [
          ["H₄ STO-3G (8, 4)", "20", "12", "0.79 mEh", "2-UpCCGSD 0.00 mEh"],
          ["H₄ 6-31G (16, 4)", "156", "56", "not quoted here", "3-UpCCGSD 0.05 mEh"],
          ["H₂O STO-3G (12, 8)", "72", "30", "9.75 mEh", "3-UpCCGSD 0.00 mEh (2-UpCCGSD 0.07)"],
          ["N₂ STO-3G (16, 10)", "240", "56", "not quoted here", "k > 4 needed for below 1 mEh"],
        ],
      },
      after: [
        "Lee et al.’s UCCSD amplitude counts (20, 156, 72, 240) are smaller than this page’s spin-conserving counts for the same sizes (26, 198, 92, 315 by the formula above), so their count follows a different convention; comparisons of parameter numbers across papers need the convention stated. Their per-layer k-UpCCGSD counts, 12, 56 and 30, equal N_s(N_s − 1), the formula used in this page’s table.",
        "Grimsley, Claudino, Economou, Barnes and Mayhall studied single-step Trotterised UCCSD for H₆, LiH, BeH₂ and N₂ in STO-3G with many random operator orderings. They report energy variations on a chemical scale, sometimes hundreds of kcal/mol, that grow with the amount of correlation: for LiH all orderings gave excellent curves, while for N₂ the spread jumped near 3.5 Å. Their supplementary analysis found doubles-before-singles generally favourable, raising k-UpCCGSD to k = 2 largely removed the ordering spread for H₆ below 1.1 Å, and they asked authors to report the orderings they use. In this page’s chain, doubles-first was also better at U = 2, 4 and 6 but not at U = 8.",
      ],
    },
    {
      heading: "Hardware runs that used UCC, and the Hartree–Fock contrast",
      body: [
        "The table lists the experiments checked for this page. All numbers are the authors’ reported values. None of them used full UCCSD on more than a minimal model, and every target was solved exactly by classical diagonalisation for comparison.",
      ],
      table: {
        caption: "Hardware experiments related to the UCC ansatz, as reported in the papers opened for this page.",
        headers: ["Paper", "Device", "System", "Ansatz on hardware", "Reported outcome"],
        rows: [
          ["Peruzzo et al., arXiv 2013, Nat. Commun. 2014", "Two-qubit photonic chip", "HeH⁺, STO-3G", "Chip’s own parameterised circuit (UCC proposed, not run)", "E = −2.865 ± 0.008 MJ/mol at 92.3 pm; over 96% of data within chemical accuracy"],
          ["O’Malley et al., arXiv December 2015", "Superconducting Xmon qubits, 2 used for VQE", "H₂, STO-6G, Bravyi–Kitaev", "One-parameter UCC, e^(−iθX₀Y₁)|01⟩, 11 single-qubit and 2 CZ gates", "Dissociation-energy error (8 ± 5) × 10⁻⁴ Ha, below 1.6 × 10⁻³ Ha"],
          ["Hempel et al., arXiv March 2018", "⁴⁰Ca⁺ trapped ions, 2 to 4 qubits", "H₂ (2 and 4 qubits), LiH (3 qubits)", "One UCC exponential for H₂; LiH truncated from 200 UCCSD operators to 2", "Data above the exact curve; aim stated as probing noise, not chemical accuracy"],
          ["Nam et al. (IonQ), arXiv February 2019", "¹⁷¹Yb⁺ trapped-ion processor", "H₂O, STO-3G, 14 spin orbitals", "Single-step UCC with 1 to 3 added terms (HF+1 to HF+3)", "HF+3: −74.985(5) Ha, matching noiseless simulation; 26.6 mHa above FCI"],
          ["Google AI Quantum and collaborators, arXiv April 2020", "Sycamore, up to 12 qubits", "H₆ to H₁₂ chains, diazene", "Hartree–Fock basis rotations (not UCC): 36 parameters, 72 √iSWAP gates for H₁₂", "Fidelity above 0.99 after error mitigation for H₆, H₈ and H₁₂"],
        ],
      },
      after: [
        "The Nam et al. comparison deserves care: their abstract speaks of errors approaching chemical accuracy, and the experimental energies do match their own noiseless simulation of the same short circuit within chemical accuracy (about 1.6 mHa), but the HF+3 value is 26.6 mHa above the exact (full configuration interaction) energy of −75.0116 Ha, more than half of the 49.2 mHa correlation energy. Their simulations needed 17 added terms, 11 qubits and 143 entangling gates to reach chemical accuracy against the exact energy.",
        "The Google experiment is the useful contrast. Its circuits prepare Slater determinants, states of non-interacting electrons that classical computers simulate in O(N³) time, as the authors note. It ran far more two-qubit gates than any UCC experiment above and reached high fidelity only with post-selection, purification and variational relaxation. A correlated UCCSD circuit for the same H₁₂ chain in its minimal basis (24 spin orbitals, 12 electrons) would have 1,818 spin-conserving amplitudes and, by the counting above, 266,784 naive CNOTs per Trotter step, which is why the authors call correlated ansätze the next step rather than a present capability.",
      ],
    },
    {
      heading: "Open questions, and how to read a claim about UCC",
      body: [
        "Three questions are unresolved. Whether any useful molecule exists where UCC-type circuits are accurate, classical methods such as CCSD(T), density-matrix renormalisation group or quantum Monte Carlo are not, and the circuit fits a realistic error budget. Whether optimisation stays tractable as parameters reach thousands, given noisy energies. And whether truncations that keep only important excitations, such as Romero et al.’s pre-screening or adaptive selection, preserve accuracy as molecules grow.",
      ],
      bullets: [
        "Which UCC? Ask for the excitation list (singles and doubles, generalised, paired), the number of Trotter steps and the operator order. Grimsley et al. showed the order alone can matter by chemical amounts.",
        "Exact or Trotterised? Many papers optimise the exact exponential in simulation and then quote circuit costs for a Trotterised version; the energies belong to the first, the gate counts to the second.",
        "Compared with what? A claim of chemical accuracy may be against a noiseless simulation of the same circuit or against the exact energy. The water experiment above meets the first and not the second.",
        "How big? Translate spin orbitals into the counts in this page’s table: a 16-spin-orbital UCCSD circuit has 360 spin-conserving amplitudes and about 36,000 naive CNOTs per step.",
        "Was the classical answer known? Every hardware UCC result checked here was compared against an exact classical solution, which means none of them is beyond classical reach.",
      ],
    },
  ],
  refs: [
    { title: "Analytical energy gradients for a unitary coupled-cluster theory", url: "https://simons.hec.utah.edu/papers/117.pdf", publisher: "M. R. Hoffmann and J. Simons, Chemical Physics Letters 142 (1987), author’s copy", note: "Opened 26 December 2026. Full text: checked the authors, the 25 December 1987 issue date, that the paper extends the authors’ unitary multiconfigurational coupled-cluster method, and the abstract’s statement that the unitary nature of the method admits a variational energy functional used to simplify the gradient derivation." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/pdf/1304.3061", publisher: "A. Peruzzo et al., arXiv:1304.3061, Nature Communications 5, 4213 (2014)", note: "Opened 26 December 2026. Full text and abstract page: checked the April 2013 submission and Nature Communications reference, the two-qubit photonic chip, the HeH⁺ STO-3G target, that the experiment used the chip’s own parameterised circuit while UCC appears as a proposed ansatz with the claimed advantage over known classical techniques, and the reported −2.865 ± 0.008 MJ/mol at 92.3 ± 0.1 pm with over 96% of data within chemical accuracy." },
    { title: "Scalable Quantum Simulation of Molecular Energies", url: "https://arxiv.org/pdf/1512.06860", publisher: "P. J. J. O’Malley et al., arXiv:1512.06860 (Google and collaborators)", note: "Opened 26 December 2026. Full text: checked the two-qubit VQE on superconducting Xmon qubits, H₂ in STO-6G with Bravyi–Kitaev, the one-parameter ansatz e^(−iθX₀Y₁)|01⟩, 11 single-qubit and two CZ gates per sequence, and the dissociation-energy error of (8 ± 5) × 10⁻⁴ Ha against the 1.6 × 10⁻³ Ha chemical-accuracy threshold." },
    { title: "Strategies for quantum computing molecular energies using the unitary coupled cluster ansatz", url: "https://arxiv.org/pdf/1701.02691", publisher: "J. Romero et al., arXiv:1701.02691", note: "Opened 26 December 2026. Full text: checked the definition e^(T − T†)|HF⟩, the Trotterised form with ρ = 1 and 2 steps, the parameter formula C(N−η,2)C(η,2) + C(N−η,1)C(η,1), gate counts O(N³η²) (Jordan–Wigner) and O(N²η²) (Bravyi–Kitaev), the 52-parameter H₄ example with 24 or 26 kept after pre-screening, the history citations (Kutzelnigg 1977, Hoffmann and Simons 1988, Bartlett, Kucharski and Noga 1989), the gold-standard citation and the statement on classical evaluation." },
    { title: "Quantum chemistry calculations on a trapped-ion quantum simulator", url: "https://arxiv.org/pdf/1803.10238", publisher: "C. Hempel et al., arXiv:1803.10238", note: "Opened 26 December 2026. Full text: checked the ⁴⁰Ca⁺ device, H₂ on 2 (Bravyi–Kitaev) and 4 (Jordan–Wigner) qubits and LiH on 3, the single UCC exponentials used, the 32 single and 168 double UCCSD operators for LiH truncated to two, the up to 32 Mølmer–Sørensen gates per Trotter step, measured data lying above the exact curve, and the estimate of at least 15,000 repetitions per measurement." },
    { title: "Generalized Unitary Coupled Cluster Wavefunctions for Quantum Computation", url: "https://arxiv.org/pdf/1810.02327v1", publisher: "J. Lee, W. J. Huggins, M. Head-Gordon and K. B. Whaley, arXiv:1810.02327 (J. Chem. Theory Comput.)", note: "Opened 26 December 2026. Full text: checked the k-UpCCGSD definition, Table 1 gate counts and depths, Table 9 amplitude counts for H₄, H₂O and N₂, the quoted errors (UCCSD 0.79 mEh for H₄ and 9.75 mEh for H₂O), the statement that k > 4 is needed for N₂, the use of exact rather than Trotterised exponentials, and the statement that exact classical UCC appears to scale exponentially." },
    { title: "Is the Trotterized UCCSD Ansatz Chemically Well-Defined?", url: "https://arxiv.org/pdf/1910.10329", publisher: "H. R. Grimsley, D. Claudino, S. E. Economou, E. Barnes and N. J. Mayhall, arXiv:1910.10329 (J. Chem. Theory Comput.)", note: "Opened 26 December 2026. Full text and abstract page: checked the molecules (H₆, LiH, BeH₂, N₂ in STO-3G), the statement that ordering changes energies on a chemical scale, sometimes hundreds of kcal/mol, the growth of the spread with correlation, the doubles-before-singles observation, the k = 2 UpCCGSD result for H₆ and the request that orderings be reported." },
    { title: "Ground-state energy estimation of the water molecule on a trapped ion quantum computer", url: "https://arxiv.org/pdf/1902.10171", publisher: "Y. Nam et al. (IonQ and collaborators), arXiv:1902.10171", note: "Opened 26 December 2026. Full text and abstract page: checked the February 2019 submission, the ¹⁷¹Yb⁺ device, water in STO-3G with 14 spin orbitals, FCI −75.0116 Ha and HF −74.9624 Ha, the single-step UCC ansatz, the experimental HF+1 to HF+3 energies, the 13-CNOT template, and the simulated requirement of 17 terms, 11 qubits and 143 entangling gates for chemical accuracy." },
    { title: "Hartree-Fock on a superconducting qubit quantum computer", url: "https://arxiv.org/pdf/2004.04174", publisher: "Google AI Quantum and Collaborators, arXiv:2004.04174 (Science)", note: "Opened 26 December 2026. Full text and abstract page: checked the Sycamore device, up to 12 qubits, hydrogen chains H₆ to H₁₂ and diazene, Givens-rotation circuits with 36 parameters and 72 √iSWAP gates for H₁₂, the O(N³) classical simulability of non-interacting evolution, the error-mitigation steps and the fidelities in Table I." },
    { title: "A Quantum Computing View on Unitary Coupled Cluster Theory", url: "https://arxiv.org/pdf/2109.15176", publisher: "A. Anand et al., arXiv:2109.15176 (review)", note: "Opened 26 December 2026. Full text (first 100,000 characters read): checked the history (Coester and Kümmel 1960, Čížek 1966, UCC introduced in the late 1980s by Bartlett, Noga, Simons, Hoffmann and Kutzelnigg), the fourth-order truncation for classical coupled cluster, the lack of a known convergent truncation for variational UCC, the n²N⁴ CCSD scaling, the O(N⁵) Jordan–Wigner gate bound for Trotterised UCCSD, and the ordering results it reviews." },
  ],
};
