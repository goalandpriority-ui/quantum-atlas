import type { DeepProfile } from "../deepTypes";

export const vqe: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What the 2014 photonic experiment did and what the 2016 theory paper added",
      body: [
        "Peruzzo and co-authors framed the problem as finding eigenvalues of an operator whose dimension grows exponentially with system size. Quantum phase estimation can do this but needs fully coherent evolution for the whole run. Their proposal keeps only state preparation and measurement on the quantum device: prepare a state from a parameterised family, estimate ⟨H⟩ by measuring each tensor product of Pauli matrices separately, and let a classical routine choose the next parameters. The paper does not claim a speedup. It argues that the coherence needed per circuit is much smaller, and it states two costs: a molecular Hamiltonian in N single-particle basis functions has O(N⁴) terms, and estimating ⟨H⟩ to precision p needs on the order of |h|²/p² repetitions, where |h| is the size of the largest coefficient, so the total grows with the number of terms as well.",
        "The full text describes the hardware: a two-qubit photonic chip with eight voltage-driven phase shifters and one CNOT, able to prepare any two-qubit pure state. The target was HeH⁺ in the minimal STO-3G basis, whose full configuration-interaction Hamiltonian is a 4 × 4 matrix, written as single- and two-qubit Pauli terms with coefficients that depend on the bond length. The optimiser was Nelder–Mead with restarts; the authors report that gradient descent failed to converge under experimental noise. Each optimisation took about 100 measured points, ground states were found for 79 Hamiltonians along the dissociation curve, and the whole experiment took about 158 hours, roughly two hours per Hamiltonian.",
        "The reported results are an equilibrium bond length of 92.3 ± 0.1 pm and an energy of −2.865 ± 0.008 MJ/mol, after correcting a systematic shift of about 50 kJ/mol, with more than 96% of the data within chemical accuracy of the theoretical curve, as the authors state. A correction of that size is a reminder that hardware energies are rarely raw measurements.",
        "McClean, Romero, Babbush and Aspuru-Guzik then wrote the general framework (arXiv 2015, published 2016). Their abstract lists a variational adiabatic ansatz; an analysis of unitary coupled cluster that connects its second-order form to universal gate sets by relaxing the exponential splitting; quantum variational error suppression, by which the optimisation itself absorbs some coherent errors on pre-threshold hardware; truncation and correlated sampling to reduce the cost of Hamiltonian averaging; and derivative-free optimisers that, by their account, saved up to three orders of magnitude in computation over previous choices.",
      ],
    },
    {
      heading: "A six-term two-qubit Hamiltonian, solved exactly first",
      body: [
        "The worked example on this page is our own illustration, not a molecule, and differs from the site’s other VQE examples: the VQE lesson uses a different set of two-qubit coefficients with XX and YY terms, the dictionary entry uses a one-qubit model, and the H₂ project uses molecular integrals. Here H = 0.4 ZI − 0.6 IZ + 0.5 ZZ + 0.7 XX + 0.3 XI + 0.2 ZX, with the first letter on qubit A and the second on qubit B. It has no Y terms, so the matrix is real and a circuit of RY rotations and CNOTs, which keeps amplitudes real, can represent its ground state.",
        "In the basis |00⟩, |01⟩, |10⟩, |11⟩ (qubit A written first) the diagonal comes from the Z terms: 0.4 − 0.6 + 0.5 = 0.3 for |00⟩, 0.5 for |01⟩, −0.4 − 0.6 − 0.5 = −1.5 for |10⟩ and 0.7 for |11⟩. The off-diagonal entries come from XX (0.7, linking |00⟩ with |11⟩ and |01⟩ with |10⟩), XI (0.3, flipping A) and ZX (0.2 or −0.2, flipping B with a sign set by A). The rows are (0.3, 0.2, 0.3, 0.7), (0.2, 0.5, 0.7, 0.3), (0.3, 0.7, −1.5, −0.2) and (0.7, 0.3, −0.2, 0.7).",
        "NumPy’s eigvalsh gives eigenvalues −1.800962, −0.160865, 0.552965 and 1.408861. The ground state is −0.156452|00⟩ − 0.289807|01⟩ + 0.931723|10⟩ + 0.153062|11⟩ (overall sign chosen so the largest amplitude is positive). Its Schmidt coefficients are 0.967087 and 0.254447, giving an entanglement entropy of 0.346 bits: mostly |10⟩, but entangled enough that no product state reaches it. Minimising over all product states, with complex amplitudes allowed, gives −1.656874, which is 0.144088 above E₀; a product of two RY rotations reaches the same value.",
      ],
      table: {
        caption: "Each term’s share of the ground energy at the optimised angles (computed for this page; ⟨P⟩ is the exact expectation value)",
        headers: ["Term", "Coefficient", "⟨P⟩ at optimum", "Contribution c⟨P⟩", "Measurement setting"],
        rows: [
          ["ZI", "0.4", "−0.783070", "−0.313228", "Z on A, Z on B"],
          ["IZ", "−0.6", "0.785168", "−0.471101", "Z on A, Z on B"],
          ["ZZ", "0.5", "−0.904190", "−0.452095", "Z on A, Z on B"],
          ["XX", "0.7", "−0.587933", "−0.411553", "X on A, X on B"],
          ["XI", "0.3", "−0.380256", "−0.114077", "X on A, X on B"],
          ["ZX", "0.2", "−0.194542", "−0.038908", "Z on A, X on B"],
          ["Total", "", "", "−1.800962", "3 settings"],
        ],
      },
      after: [
        "The total matches the exact eigenvalue to six decimals, which is the check that the optimised circuit prepares the ground state and that the terms were read in the right basis.",
      ],
    },
    {
      heading: "Optimising the four-angle circuit: a traced descent",
      body: [
        "The ansatz is RY(θ₁) on A and RY(θ₂) on B, a CNOT with A as control, then RY(θ₃) on A and RY(θ₄) on B, all acting on |00⟩. In a separate test it reached each of 300 random real two-qubit states with fidelity above 0.99999999, so any error here would come from the optimiser, not the ansatz. All angles start at 0.1, where E = 0.451915.",
        "Gradients use the parameter-shift rule: for a gate RY(θ), ∂E/∂θ = [E(θ + π/2) − E(θ − π/2)] / 2, exact rather than a finite-difference approximation, and each value is itself a measurable energy. At the start the four components are 0.714844, 0.308192, 0.316407 and 0.282066, equal to six decimals to a central finite difference. On hardware each component costs two energy estimates, so one gradient of this circuit costs eight energy estimates, or 24 batches of shots across the three measurement settings.",
        "Plain gradient descent with step 0.2 and exact (noise-free) energies gives the trace below. The energy falls by roughly 0.1 to 0.15 per step for the first twenty steps; after that the gradient shrinks and the error drops by a roughly constant factor per step (about 0.74 between iterations 50 and 100), the linear convergence expected of fixed-step descent near a minimum.",
      ],
      table: {
        caption: "Gradient descent on the worked example, step 0.2, exact energies (computed for this page with NumPy)",
        headers: ["Iteration", "Energy E(θ)", "Gradient norm", "Error E − E₀"],
        rows: [
          ["0", "0.451915", "0.886", "2.25"],
          ["1", "0.299164", "0.835", "2.10"],
          ["3", "0.050778", "0.715", "1.85"],
          ["10", "−0.667126", "0.796", "1.13"],
          ["20", "−1.458725", "0.415", "0.342"],
          ["30", "−1.690878", "0.275", "0.110"],
          ["50", "−1.799756", "0.0399", "1.2 × 10⁻³"],
          ["100", "−1.800962", "2.4 × 10⁻⁵", "4.3 × 10⁻¹⁰"],
        ],
      },
      code: {
        caption: "The same problem solved with BFGS and parameter-shift gradients. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: “VQE energy -1.800962 (13 energy+gradient calls)” and “exact ground -1.800962 error 1.8e-12”.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import minimize",
          "I, X, Z = np.eye(2), np.array([[0., 1], [1, 0]]), np.diag([1., -1])",
          "P = {'I': I, 'X': X, 'Z': Z}",
          "terms = {'ZI': 0.4, 'IZ': -0.6, 'ZZ': 0.5, 'XX': 0.7, 'XI': 0.3, 'ZX': 0.2}",
          "H = sum(c * np.kron(P[s[0]], P[s[1]]) for s, c in terms.items())",
          "def ry(t): return np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]])",
          "CX = np.array([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])",
          "def state(t):",
          "    s = CX @ np.kron(ry(t[0]), ry(t[1])) @ np.array([1., 0, 0, 0])",
          "    return np.kron(ry(t[2]), ry(t[3])) @ s",
          "def energy(t): s = state(t); return s @ H @ s",
          "def grad(t):  # parameter-shift rule: two energy evaluations per angle",
          "    sh = np.pi / 2 * np.eye(4)",
          "    return np.array([(energy(t + sh[k]) - energy(t - sh[k])) / 2 for k in range(4)])",
          "res = minimize(energy, np.full(4, 0.1), jac=grad, method='BFGS')",
          "exact = np.linalg.eigvalsh(H)[0]",
          "print(f'VQE energy   {res.fun:.6f}  ({res.nfev} energy+gradient calls)')",
          "print(f'exact ground {exact:.6f}  error {res.fun - exact:.1e}')",
        ],
      },
      after: [
        "With a tighter gradient tolerance BFGS used 11 iterations and 15 calls; COBYLA, which needs no gradient, used 138 energy evaluations to reach the same value. From 200 random starting angles BFGS reached E₀ every time, within 10⁻¹⁰. That is a property of this small, well-behaved problem, not of VQE in general.",
      ],
    },
    {
      heading: "How many shots the final energy needs",
      body: [
        "On hardware each setting returns bit strings, not expectation values. For the Z-on-both setting, a shot with outcome (a, b) gives z_A = ±1 and z_B = ±1, and the same shot supplies ZI = z_A, IZ = z_B and ZZ = z_A z_B. The group’s per-shot value is 0.4 z_A − 0.6 z_B + 0.5 z_A z_B, whose variance in the optimal state is σ² = ⟨H_g²⟩ − ⟨H_g⟩². Because the three terms are read from the same shot, their covariances are included automatically.",
        "If group g gets N_g shots, the variance of the energy estimate is Σ σ_g² / N_g. Minimising this for a fixed total N (a Lagrange-multiplier step) gives N_g proportional to σ_g, and the total needed for standard error ε is N = (Σ σ_g)² / ε². Here the three group standard deviations are 0.677626 (Z on both), 0.679407 (X on both) and 0.196179 (Z on A, X on B), so Σ σ_g = 1.553211. At ε = 1.6 × 10⁻³ this gives N ≈ 942,369 shots, split 411,131, 412,212 and 119,026.",
        "To check the formula we sampled it: 2,000 independent estimates, each drawing multinomial counts with the optimal split, had mean −1.800930 and standard deviation 1.605 × 10⁻³, matching the target. Because N scales as 1/ε², the same state needs about 24,125 shots for ε = 0.01 and about 2.4 × 10⁸ for ε = 10⁻⁴.",
      ],
      table: {
        caption: "Total shots for a standard error of 1.6 × 10⁻³ on the worked example’s ground state, by measurement strategy (computed for this page)",
        headers: ["Strategy", "How shots are assigned", "Total shots"],
        rows: [
          ["Grouped into 3 settings, optimal split", "N_g ∝ σ_g", "942,369"],
          ["Grouped into 3 settings, equal split", "N/3 each", "1,124,129"],
          ["6 terms measured separately, optimal split", "N_i ∝ |c_i|σ_i", "1,371,518"],
          ["6 terms measured separately, equal split", "N/6 each", "1,597,639"],
          ["Worst case, no knowledge of the state", "(Σ|c_i|)² / ε², all variances 1", "2,847,656"],
        ],
      },
      after: [
        "Grouping saves about 31% against measuring terms separately, and it does so even though correlations inside the groups work against it here: in the Z-on-both group the covariances add 0.214 to a variance that would otherwise be 0.246. The saving comes from reading three terms from every shot. The worst-case row is what you would budget before knowing the state. Real molecules have hundreds to thousands of terms and larger coefficient sums, which is how the same formula produces the billions of measurements in the molecular estimates below.",
      ],
    },
    {
      heading: "Shot noise inside the optimisation loop",
      body: [
        "A second question is how noisy energies affect the search itself. We reran gradient descent (step 0.2, 150 iterations, from the same start) with every energy estimated from n shots per measurement setting, so each gradient used 8 × 3 × n shots, and then computed the exact energy of the final angles. Fifty runs with different random seeds were made at each n.",
      ],
      table: {
        caption: "Noisy parameter-shift gradient descent on the worked example, 50 runs per row (simulation for this page; errors are exact energies of the final angles minus E₀)",
        headers: ["Shots per setting per energy", "Total shots per run", "Median error", "Largest error", "Runs within 1.6 × 10⁻³"],
        rows: [
          ["100", "3.6 × 10⁵", "1.1 × 10⁻³", "4.3 × 10⁻³", "64%"],
          ["1,000", "3.6 × 10⁶", "9.1 × 10⁻⁵", "4.0 × 10⁻⁴", "100%"],
          ["10,000", "3.6 × 10⁷", "8.0 × 10⁻⁶", "4.5 × 10⁻⁵", "100%"],
        ],
      },
      after: [
        "Two lessons follow. First, near a minimum the energy is quadratic in the parameter error, so noisy angles still give accurate exact energies; the optimisation is cheaper than its noise level suggests. Second, you never see that exact energy on hardware. To report it you need a final estimate, and that costs the 9.4 × 10⁵ shots from the previous section, more than the whole 100-shot optimisation run. When we gave COBYLA the same noisy energies at 10,000 shots per setting with its default settings and 300 evaluations, the median final error was 0.047 and no run came within 1.6 × 10⁻³, a reminder that the choice of optimiser matters under noise, as Peruzzo et al. found when gradient descent failed on their chip and Kandala et al. chose SPSA.",
      ],
    },
    {
      heading: "Ansatz families: hardware-efficient, coupled cluster and adaptive",
      body: [
        "Hardware-efficient ansatzes, as Kandala et al. described them in 2017, alternate single-qubit rotations with the entangling interactions the processor offers natively, so depth is small for a given chip. Their supplementary material gives noiseless critical depths, the number of entangling layers needed for chemical accuracy: 1 for H₂, 8 for LiH and 28 for BeH₂ with their device’s connectivity. On hardware they found the best depth was 0 to 2 layers because decoherence and sampling error grew faster than expressiveness helped. The worked example here is a depth-1 hardware-efficient circuit and needs nothing more.",
        "Unitary coupled cluster, discussed in the McClean et al. 2016 theory paper and used by O’Malley et al. for H₂, builds the state as exp(T − T†) applied to the Hartree–Fock reference, where T excites electrons from occupied to virtual orbitals (with singles and doubles this is UCCSD). It keeps particle number and follows chemical intuition, but compiled into gates it becomes deep for anything beyond a few orbitals.",
        "ADAPT-VQE, from Grimsley, Economou, Barnes and Mayhall (2019), drops the fixed ansatz. It starts from the reference state, picks from an operator pool the excitation with the largest energy gradient, adds it, reoptimises, and repeats until the gradients are small. The authors’ abstract claims arbitrary accuracy with few parameters and reports that in numerical simulations, including a strongly correlated molecule, it beat a UCC ansatz in both circuit depth and accuracy. The cost moves into measuring the gradients of every pool operator at each step.",
        "McClean, Boixo, Smelyanskiy, Babbush and Neven (2018) showed the main risk of expressive circuits. For random parameterised circuits that behave like 2-designs, the probability that a gradient component is noticeably nonzero falls exponentially with qubit count, so the optimiser sees a flat landscape and needs exponentially many shots to find a direction. The worked example is far too small for this to show: its gradient norm at the start is 0.886.",
      ],
      bullets: [
        "Hardware-efficient: shallow on the target chip; no guarantee the ground state is reachable; most exposed to barren plateaus when deep and randomly initialised.",
        "UCCSD: physically motivated and particle-number preserving; deep after compilation.",
        "ADAPT-VQE: grows only what is needed; extra measurement rounds to choose each operator.",
      ],
    },
    {
      heading: "Hardware runs in the papers, with their reported numbers",
      body: [
        "The table lists the experiments opened for this page with figures as their authors report them. None treats a system beyond exact classical solution, and several authors say so directly.",
      ],
      table: {
        caption: "Selected VQE-type hardware experiments (authors’ reported values)",
        headers: ["Year", "Group and platform", "System", "Qubits and Hamiltonian", "Reported result"],
        rows: [
          ["2014", "Peruzzo et al., photonic chip", "HeH⁺, STO-3G, 79 bond lengths", "2 qubits, 4 × 4 Hamiltonian", "Bond length 92.3 ± 0.1 pm; over 96% of points within chemical accuracy after a systematic-shift correction; about 158 hours in total"],
          ["2016", "O’Malley et al., superconducting qubits", "H₂ dissociation curve", "Qubit count not stated in the abstract", "UCC VQE within chemical accuracy of the exact curve; also ran phase estimation, which was less robust to certain errors"],
          ["2017", "Kandala et al. (IBM), superconducting qubits", "H₂, LiH, BeH₂ and a magnetism model", "2, 4 and 6 qubits; 4, 99 and 164 Pauli terms in 2, 25 and 44 measurement sets", "Deviations from exact curves explained by noisy simulations of the device; SPSA with 10³ samples per evaluation and 10⁵ for final energies"],
          ["2020", "Google (Arute et al.), superconducting qubits", "Hartree–Fock for H₆ to H₁₂ chains and diazene isomerisation", "12 qubits, 78 two-qubit and 114 one-qubit gates", "Variationally optimised Givens-rotation circuits; N-representability mitigation substantially improved fidelity"],
        ],
      },
      after: [
        "Read together, these runs show steady growth in circuit size and better error mitigation, and they show the variational loop working end to end on real devices. They do not show a chemistry result that classical computers cannot produce. The Google paper is explicit that non-interacting fermion circuits are classically simulable, which is why they make a good benchmark. Kandala et al. estimated that chemical accuracy on their problems would need about 10⁶ samples per energy and much lower noise than their device had.",
      ],
    },
    {
      heading: "Measurement cost at molecular scale: the Gonthier et al. estimates",
      body: [
        "Gonthier, Radin, Buda, Doskocil, Abuan and Romero (posted 2020, revised 2022) asked what VQE would need to compute combustion energies of small organic molecules to chemical accuracy, using the best measurement reductions then known. In the full text, the number of measurements per energy is M = K/ε², where K depends on the Hamiltonian, the state and the measurement scheme. Their table uses basis rotation grouping, a low-rank factorisation of the two-electron terms, plus an extra factor of one half that they say approximately accounts for reduced density matrix constraints, and a target of ε = 0.5 mHa. Runtime assumes 100 ns two-qubit gates: t = 10⁻⁷ × M × (5N_q − 3) seconds. Their qubit counts follow N_q ≈ 13 per active electron, which they call optimistic.",
      ],
      table: {
        caption: "Selected rows of Gonthier et al.’s estimates for one energy evaluation at ε = 0.5 mHa (authors’ values; we recomputed M and the runtime from their K, ε and formula)",
        headers: ["Molecule", "Qubits", "K", "Measurements M", "Days per energy"],
        rows: [
          ["Methane", "104", "1.6 × 10³", "3.2 × 10⁹", "1.9"],
          ["Water", "104", "1.9 × 10³", "3.9 × 10⁹", "2.3"],
          ["Ethyne", "130", "3.1 × 10³", "6.2 × 10⁹", "4.6"],
          ["Ethene", "156", "6.6 × 10³", "13 × 10⁹", "12"],
          ["Methanol", "182", "8.4 × 10³", "17 × 10⁹", "18"],
          ["Ethanol", "260", "24 × 10³", "48 × 10⁹", "71"],
        ],
      },
      after: [
        "Our recomputation gives 3.2 × 10⁹ measurements and 1.91 days for methane, 3.8 × 10⁹ and 2.27 days for water, and 4.8 × 10¹⁰ and 72.1 days for ethanol; the one-day difference for ethanol comes from K being rounded in the published table. The authors add that a full VQE run, with many energy evaluations, would take about a month even for the smallest molecules, and they conclude that the measurement reductions they used will not be enough for practical advantage on their set. They point to estimation methods that use quantum coherence, such as enhanced likelihood functions, as a possible way forward.",
        "The comparison with the worked example is direct: the same (Σσ)²/ε² logic that gives 9.4 × 10⁵ shots for six terms on two qubits gives billions once K reaches thousands and ε shrinks to 0.5 mHa.",
      ],
    },
    {
      heading: "Open problems, and questions to ask of a new VQE claim",
      body: [
        "The 2022 review by Tilly and co-authors concludes that the parts of VQE have good asymptotic scaling but prefactors that may be too large for practical advantage. It names four open areas: measurement schemes that cut circuit repetitions, parallelisation across many quantum computers, vanishing gradients and how the number of optimisation steps scales with system size, and how much noise harms the result and how far mitigation can help. None of these has a settled answer, and no experiment so far shows VQE beating the best classical method on a problem chemists care about.",
        "When a press release reports a VQE result, these questions separate a benchmark from a claim of usefulness:",
      ],
      bullets: [
        "Is the system solvable exactly on a classical computer? If yes, the result is a hardware test, which can be valuable, but not new chemistry.",
        "What is the comparison method: Hartree–Fock only, or coupled cluster, DMRG or full configuration interaction?",
        "Is the reported energy raw, mitigated or shifted? Peruzzo et al. corrected about 50 kJ/mol; mitigation can push values below the true ground energy.",
        "How many shots went into the final energy, and does its error bar include sampling and systematic error?",
        "Was the ansatz chosen with knowledge of the answer, for example by tuning a reduced active space until it fits?",
        "Do the authors give runtime, including the optimisation loop, and compare it with a classical run on the same problem?",
      ],
    },
  ],
  refs: [
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo, McClean, Shadbolt, Yung, Zhou, Love, Aspuru-Guzik, O’Brien); Nature Communications 5:4213 (2014)", note: "Opened 23 December 2026. Abstract page: authors, April 2013 submission, journal reference, HeH⁺ on a photonic processor within chemical accuracy, and the aim of reducing the coherence that phase estimation needs." },
    { title: "A variational eigenvalue solver on a quantum processor (full text)", url: "https://arxiv.org/pdf/1304.3061", publisher: "arXiv PDF (Peruzzo et al.)", note: "Opened 23 December 2026. Full text: two-qubit chip with eight phase shifters and one CNOT, STO-3G 4 × 4 Hamiltonian, Nelder–Mead after gradient descent failed, about 100 points per optimisation, 79 Hamiltonians in about 158 hours, 92.3 ± 0.1 pm and −2.865 ± 0.008 MJ/mol after a 50 kJ/mol correction, over 96% within chemical accuracy, O(N⁴) terms and |h|²/p² repetitions." },
    { title: "The theory of variational hybrid quantum-classical algorithms", url: "https://arxiv.org/abs/1509.04279", publisher: "arXiv (McClean, Romero, Babbush, Aspuru-Guzik); DOI 10.1088/1367-2630/18/2/023023", note: "Opened 23 December 2026. Abstract page: variational adiabatic ansatz, unitary coupled cluster, quantum variational error suppression, truncation and correlated sampling, and the reported saving of up to three orders of magnitude from derivative-free optimisers." },
    { title: "Scalable Quantum Simulation of Molecular Energies", url: "https://arxiv.org/abs/1512.06860", publisher: "arXiv (O’Malley, Babbush, Kivlichan, Romero, McClean and co-authors); DOI 10.1103/PhysRevX.6.031007", note: "Opened 23 December 2026. Abstract page: superconducting qubit array, UCC VQE for the H₂ dissociation curve within chemical accuracy, phase estimation run alongside, and the robustness comparison. The abstract gives no qubit count." },
    { title: "Hardware-efficient Variational Quantum Eigensolver for Small Molecules and Quantum Magnets", url: "https://arxiv.org/pdf/1704.05018", publisher: "arXiv PDF (Kandala et al., IBM); DOI 10.1038/nature23879", note: "Opened 23 December 2026. Full text and supplement: qubit and Pauli-term counts for H₂, LiH and BeH₂, measurement-set counts, SPSA with 10³ and 10⁵ samples, about 10⁶ samples estimated for chemical accuracy, critical depths 1, 8 and 28, best hardware depth 0 to 2, function-call estimates. The abstract page was also opened." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://arxiv.org/abs/1803.11173", publisher: "arXiv (McClean, Boixo, Smelyanskiy, Babbush, Neven); Nature Communications 9:4812 (2018)", note: "Opened 23 December 2026. Abstract page: gradients of random parameterised circuits are exponentially small in qubit number for a broad class of circuits, linked to the 2-design property." },
    { title: "An adaptive variational algorithm for exact molecular simulations on a quantum computer", url: "https://arxiv.org/abs/1812.11173", publisher: "arXiv (Grimsley, Economou, Barnes, Mayhall); DOI 10.1038/s41467-019-10988-2", note: "Opened 23 December 2026. Abstract page: ADAPT-VQE grows the ansatz operator by operator, claims arbitrary accuracy with few parameters, and outperformed a UCC ansatz in depth and accuracy in the authors’ simulations." },
    { title: "Hartree-Fock on a superconducting qubit quantum computer", url: "https://arxiv.org/abs/2004.04174", publisher: "arXiv (Arute, Arya, Babbush, Bacon and about 75 co-authors); DOI 10.1126/science.abb9811", note: "Opened 23 December 2026. Abstract page: 12 qubits, 78 two-qubit and 114 one-qubit gates, H₆ to H₁₂ chains and diazene, Givens-rotation circuits optimised variationally, N-representability error mitigation, classical simulability used for benchmarking." },
    { title: "Measurements as a roadblock to near-term practical quantum advantage in chemistry: resource analysis", url: "https://arxiv.org/pdf/2012.04001", publisher: "arXiv PDF (Gonthier, Radin, Buda, Doskocil, Abuan, Romero); DOI 10.1103/PhysRevResearch.4.033154", note: "Opened 23 December 2026. Full text: Table II values of qubits, K, measurements and days at 0.5 mHa, M = K/ε², the factor of one half for reduced density matrix constraints, the 100 ns runtime formula, the 13-qubits-per-electron estimate, the month-long full run and the conclusion on advantage. The abstract page was also opened." },
    { title: "The Variational Quantum Eigensolver: a review of methods and best practices", url: "https://arxiv.org/abs/2111.05176", publisher: "arXiv (Tilly, Chen, Cao, Picozzi, Setia, Li, Grant, Wossnig, Rungger, Booth, Tennyson); DOI 10.1016/j.physrep.2022.08.003", note: "Opened 23 December 2026. Abstract page: strong scaling of components but possibly prohibitive prefactors, and the four open research areas (measurement, parallelisation, gradients and iteration scaling, noise)." },
  ],
};
