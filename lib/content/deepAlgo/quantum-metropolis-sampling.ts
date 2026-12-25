import type { DeepProfile } from "../deepTypes";

export const quantumMetropolisSampling: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What Temme and colleagues proved in 2009, and what they left open",
      body: [
        "The target is the Gibbs state ρ_G = e^(−βH)/Z of a Hamiltonian H. Written in the eigenbasis of H it is diagonal, with weight e^(−βE_j)/Z on eigenstate |ψ_j⟩. So if a procedure could hop between eigenstates with the right probabilities, the long-run mixture would be ρ_G. The 2009 paper builds such a procedure as a completely positive map ℰ that is applied over and over, and its central result is about that map’s fixed point.",
        "The paper defines quantum detailed balance with respect to a state σ: the map ℰ_σ[ρ] = ℰ[σ^(1/2) ρ σ^(1/2)] must be Hermitian in the Hilbert–Schmidt inner product. It shows that this property makes σ a fixed point, gives an eigenbasis criterion that is enough to check it, and then checks it separately for the accept branch and for each rejection branch of the algorithm. The accept branch satisfies it when the proposal distribution gives C and C† the same weight. Uniqueness of the fixed point is argued from the use of a universal gate set, through the Solovay–Kitaev theorem, which makes the map primitive at any finite β.",
        "The analysis assumes exact or cleanly rounded energies. With an r-bit register the paper says the Gibbs weights change by roughly a factor e^(β2^(−r)), and it bounds the deviation from detailed balance by order β(4π/t)2^(−r) per accepted step, where t is the evolution-time parameter of phase estimation. A trace-norm contraction assumption then turns per-step errors into a bound on how far the true fixed point σ* sits from ρ_G. To handle the spread of phase-estimation outcomes, it uses a median of several pointer registers, which puts the result in one of the two r-bit values that bracket the true energy with failure probability 2^(−η) for η pointers.",
      ],
      bullets: [
        "Proved, under the rounding assumption: the map is detailed balanced with respect to ρ_G up to precision errors, and its fixed point is unique.",
        "Not proved: that the chain mixes in polynomial time. The paper writes the mixing bound as C(1 − Δ)^m for gap Δ, says the constant C may grow exponentially with system size, and calls gap scaling an open problem.",
        "Claimed in the abstract (2009): sampling eigenstates directly evades the sign problem, and a small-scale implementation is feasible with then-current technology.",
        "Proposed but not run: a five-qubit circuit for a two-spin Heisenberg ferromagnet, where phase estimation is exact because e^(−iHt) is a SWAP at t = π/2 and the Metropolis rotation uses two controlled R_y gates with cos θ_β = e^(−β).",
      ],
    },
    {
      heading: "A three-qubit XXZ chain at β = 0.5: levels, weights and the proposal matrix",
      body: [
        "The example is built for this page and differs from the Quantum Annealing page (a nine-bit scheduling QUBO), the Quantum Boltzmann Machine page (fitting three-bit data) and the Thermal State dictionary entry (a two-level system). Here H = Σ_{i=1,2} (X_iX_{i+1} + Y_iY_{i+1} + 0.5 Z_iZ_{i+1}) + 0.4 Z_1 + 0.2 Z_2 − 0.3 Z_3 on three qubits, and β = 0.5. The XX + YY terms move a 1 between neighbours, so H conserves the number of 1s; the uneven Z fields remove degeneracies. The two lowest levels are only 0.0612 apart, which will matter for the energy register.",
        "The proposal set is the nine single-qubit Paulis, each with probability 1/9; each is its own adjoint, so the C ↔ C† symmetry holds trivially. The proposal matrix A_ki = Σ_C p(C)|⟨ψ_k|C|ψ_i⟩|² was computed from exact eigenvectors and is symmetric to machine precision, as the detailed-balance argument requires. The table shows the row for moves out of the ground state, with f = min(1, e^(−β(E_k − E_0))).",
      ],
      table: {
        caption: "Levels of the example Hamiltonian, Gibbs weights at β = 0.5, and moves out of the ground state (computed for this page with exact eigenstates; Z = 15.018)",
        headers: ["Level", "Energy", "Main basis content", "Gibbs weight", "Proposal weight from ground", "Acceptance f", "Proposal × f"],
        rows: [
          ["0 (ground)", "−3.4668", "101 (0.537), 110 (0.326), 011 (0.137)", "0.3769", "0.0727 (stay)", "1", "0.0727"],
          ["1", "−3.4056", "010 (0.592), 100 (0.280), 001 (0.128)", "0.3655", "0.2517", "0.9699", "0.2442"],
          ["2", "−0.2403", "110 (0.525), 011 (0.417), 101 (0.057)", "0.0751", "0.1152", "0.1992", "0.0229"],
          ["3", "0.1258", "100 (0.571), 001 (0.373), 010 (0.056)", "0.0625", "0.1332", "0.1659", "0.0221"],
          ["4", "0.7", "111 (1.000)", "0.0469", "0.2222", "0.1245", "0.0277"],
          ["5", "1.3", "000 (1.000)", "0.0348", "0", "0.0922", "0"],
          ["6", "2.4070", "011 (0.446), 101 (0.406), 110 (0.148)", "0.0200", "0.1454", "0.0530", "0.0077"],
          ["7 (top)", "2.5799", "001 (0.499), 010 (0.352), 100 (0.149)", "0.0183", "0.0595", "0.0486", "0.0029"],
        ],
      },
      after: [
        "The proposal × f column sums to 0.4002: that is the probability that the accept flag reads 1 from the ground state, counting the 0.0727 chance that the proposal leaves the system where it was. The ground state holds two 1s, a single Pauli changes the count by at most one, so |000⟩ (no 1s) gets proposal weight exactly 0. The chain is still irreducible, because |000⟩ is reachable in two steps through the one-1 levels. From the top level every proposal goes downhill and is accepted, so its accept probability is 1. Averaged over the Gibbs weights, a step is accepted with probability 0.5122.",
      ],
    },
    {
      heading: "Twenty Metropolis steps from the top level, traced",
      body: [
        "With exact eigenstates in place of phase estimation (the idealisation used in this section and the next), one step of the algorithm acts on the populations of the eigenstates as a classical column-stochastic matrix T with T_ki = A_ki f_ki for k ≠ i and the leftover probability on the diagonal. Rewinding is taken to succeed, so a rejected move leaves the state unchanged. The check script confirms that T times the Gibbs vector returns the Gibbs vector to 7 × 10^(−18) and that the flows T_ki g_i are symmetric. The second-largest eigenvalue of T is 0.6878, so the spectral gap is 0.3122.",
        "The run starts in the top eigenstate, the worst start for this chain. Distance is total variation, half the sum of absolute differences between the populations and the Gibbs weights.",
      ],
      table: {
        caption: "Populations and energy after each number of steps, idealised chain started in level 7 (computed for this page; Gibbs values 0.3769, 0.3655, mean energy −2.3881)",
        headers: ["Steps", "Level 0", "Level 1", "Levels 2–7 together", "Mean energy", "Distance to Gibbs"],
        rows: [
          ["0", "0", "0", "1", "2.5799", "0.9817"],
          ["1", "0.0595", "0.1395", "0.8010", "0.4377", "0.5903"],
          ["2", "0.1490", "0.2095", "0.6415", "−0.6059", "0.3839"],
          ["3", "0.2184", "0.2567", "0.5249", "−1.2101", "0.2673"],
          ["5", "0.3031", "0.3117", "0.3851", "−1.8464", "0.1275"],
          ["10", "0.3663", "0.3564", "0.2773", "−2.3059", "0.0197"],
          ["20", "0.3766", "0.3653", "0.2581", "−2.3861", "0.00047"],
          ["40", "0.3769", "0.3655", "0.2576", "−2.3881", "below 10^(−6)"],
        ],
      },
      code: {
        caption: "The idealised chain in 22 lines. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3",
        lines: ["import numpy as np", "I, X = np.eye(2), np.array([[0, 1], [1, 0]])", "Y, Z = np.array([[0, -1j], [1j, 0]]), np.diag([1.0, -1.0])", "def op(*ps):                       # ops[j] on qubit j, identity elsewhere", "    out = np.eye(1)", "    for p in ps: out = np.kron(out, p)", "    return out", "H = sum(op(*[P if q in (i, i + 1) else I for q in range(3)]) * c", "        for i in (0, 1) for P, c in ((X, 1), (Y, 1), (Z, 0.5)))", "H = H + 0.4 * op(Z, I, I) + 0.2 * op(I, Z, I) - 0.3 * op(I, I, Z)", "E, V = np.linalg.eigh(H); beta = 0.5", "moves = [op(*[P if q == j else I for q in range(3)]) for P in (X, Y, Z) for j in range(3)]", "A = sum(np.abs(V.conj().T @ C @ V) ** 2 for C in moves) / len(moves)", "f = np.minimum(1, np.exp(-beta * (E[:, None] - E[None, :])))", "T = A * f; np.fill_diagonal(T, 0); T += np.diag(1 - T.sum(0))", "g = np.exp(-beta * E); g /= g.sum()", "p = np.eye(8)[7]                   # start in the top eigenstate", "for step in range(21):", "    if step in (0, 5, 10, 20):", "        print(step, np.round(p[:2], 4), 'TV =', round(0.5 * abs(p - g).sum(), 5))", "    p = T @ p", "print('Gibbs', np.round(g[:2], 4), 'gap', round(1 - np.sort(abs(np.linalg.eigvals(T)))[-2], 4))"],
      },
      after: [
        "Output: step 0 gives populations [0, 0] and TV = 0.98167; step 5 gives [0.3031, 0.3117] and 0.12753; step 10 gives [0.3663, 0.3564] and 0.0197; step 20 gives [0.3766, 0.3653] and 0.00047; the last line prints Gibbs [0.3769, 0.3655] and gap 0.3122.",
        "The distance first drops below 0.01 at step 12 and below 0.001 at step 18. After the first few steps it shrinks by close to the second eigenvalue, 0.69, per step. A small chain like this mixes in tens of steps; the open question for the algorithm is how the gap behaves for N spins at low temperature, where classical intuition from glassy systems suggests it can become exponentially small.",
      ],
    },
    {
      heading: "The rewinding loop: why failure falls by d² + (1 − d)² per round",
      body: [
        "Call |s⟩ the state at the start of a step: system in |ψ_i⟩, pointer and accept qubit in |0⟩. Let U be the proposal, the coherent phase estimation and the accept rotation, and let d = ⟨s|U†Q_1U|s⟩ be the probability that the accept flag reads 1 for this choice of C. Two projectors matter: P_1 = |s⟩⟨s| (the system is back at the old energy with clean ancillas) and Π = U†Q_0U (in the rewound frame, the flag would read reject). By Jordan’s lemma, the space splits into blocks of size one or two that both projectors leave invariant, and because P_1 has rank one, |s⟩ lives in a single two-dimensional block. Inside it Π projects onto a vector |v⟩ at angle θ from |s⟩ with cos²θ = 1 − d.",
        "After a rejection the rewound state is |v⟩. Measuring P succeeds with probability cos²θ = 1 − d. On failure the state is |s⊥⟩. Measuring Π then gives |v⟩ with probability sin²θ or |v⊥⟩ with probability cos²θ, and the next P measurement succeeds with probability cos²θ or sin²θ respectively, so each extra round succeeds with probability 2 sin²θ cos²θ and fails with probability d² + (1 − d)². Including the probability 1 − d of being rejected in the first place, the chance that the step is still unrecovered after n extra rounds is d(1 − d)(d² + (1 − d)²)^n, which is the expression in Temme and colleagues’ analysis. For this page it was also checked by brute force: a 128-dimensional state-vector simulation (8 system levels, an 8-valued exact energy label, one accept qubit) reproduced the formula to machine precision for three different starts and proposals.",
        "For any fixed d strictly between 0 and 1 the failure falls exponentially, but the rate depends on d. Maximising over d gives the worst case, which the paper approximates by 1/(2e(n + 1)) and which decays only like 1/n. Moves with d close to 1, such as those out of high levels where almost every proposal is downhill, are slow to recover when they are rejected.",
      ],
      table: {
        caption: "Probability that a step ends unrecovered, after n extra rounds, averaged over the nine proposals (computed for this page, idealised energies)",
        headers: ["Extra rounds n", "Start in level 0", "Start in level 3", "Start in level 6", "Averaged over Gibbs weights", "Worst case over d", "Paper’s 1/(2e(n + 1))"],
        rows: [
          ["0", "0.2106", "0.1638", "0.0223", "0.1895", "0.2500", "0.1839"],
          ["1", "0.1159", "0.0939", "0.0208", "0.1064", "0.1250", "0.0920"],
          ["2", "0.0650", "0.0558", "0.0194", "0.0612", "0.0741", "0.0613"],
          ["5", "0.0136", "0.0162", "0.0158", "0.0141", "0.0335", "0.0307"],
          ["10", "0.0023", "0.0061", "0.0111", "0.0028", "0.0175", "0.0167"],
          ["20", "0.00038", "0.0025", "0.0056", "0.00058", "0.0090", "0.0088"],
          ["50", "0.000004", "0.00026", "0.00071", "0.00003", "0.0036", "0.0036"],
        ],
      },
      after: [
        "From the ground state the nine proposals have accept probabilities d between 0.0762 (Z on qubit 2) and 0.5867 (Z on qubit 1), so recovery is fast. Level 6 is the slow case in the table: most of its moves are downhill, d is close to 1, and the rare rejection is hard to undo. Level 7 never appears, because from the top every move is accepted and nothing needs rewinding.",
        "Budgeting the loop: with 20 extra rounds, a 50-step run at equilibrium avoids any failure with probability (1 − 0.00058)^50 ≈ 0.971. The paper’s general rule, n* > m_mix/(2e(1 − c)) rounds for overall success probability c across m_mix steps, asks for more than 1,839 rounds when m_mix = 1,000 and c = 0.9, because it must cover the worst d.",
      ],
    },
    {
      heading: "How a finite energy register heats the chain",
      body: [
        "To see what phase estimation does, the exact projection was replaced by textbook phase estimation with r counting bits. Energies were mapped to phases φ_j = (E_j − E_lo)/W, with W = 1.2 times the spread of the spectrum (6.0466), so all phases lie between 0.083 and 0.917 and the energy grid spacing is W/2^r. Each energy reading m produces the estimate E_lo + Wm/2^r, and the system is left in the coherent superposition that the measurement selects, not in an eigenstate. Acceptance uses the two readings, old and new. Rejected moves are restored perfectly; that is the remaining idealisation. The chain was run for 300 steps from the top level, by which point its state had stopped changing to four decimals.",
        "A second, gentler model is also shown: exact eigenstates, but each energy rounded to the nearest grid point. That is the clean rounding the original analysis assumes. Its fixed point is the Gibbs state of the rounded energies.",
      ],
      table: {
        caption: "Stationary state against energy-register bits r, three-qubit example at β = 0.5 (computed for this page; Gibbs values: levels 0 and 1 together 0.7424, levels 6 and 7 together 0.0383, mean energy −2.3881)",
        headers: ["Bits r", "Grid spacing", "Levels 0+1", "Levels 6+7", "Mean energy", "Trace distance, phase estimation model", "Trace distance, rounding only"],
        rows: [
          ["2", "1.814", "0.4483", "0.3814", "−0.5353", "0.3434", "0.0566"],
          ["3", "0.907", "0.6340", "0.1274", "−1.7848", "0.1111", "0.0373"],
          ["4", "0.4535", "0.6960", "0.0757", "−2.1336", "0.0478", "0.0151"],
          ["5", "0.2267", "0.7203", "0.0579", "−2.2604", "0.0231", "0.0088"],
          ["6", "0.1134", "0.7359", "0.0433", "−2.3506", "0.0069", "0.0061"],
          ["7", "0.0567", "0.7372", "0.0417", "−2.3607", "0.0052", "0.0016"],
          ["8", "0.0283", "0.7397", "0.0401", "−2.3737", "0.0027", "0.0011"],
          ["10", "0.0071", "0.7419", "0.0387", "−2.3854", "0.0005", "0.0004"],
        ],
      },
      after: [
        "Two effects show up. First, when both readings fall in the same bin the rule sees ΔE = 0 and accepts, so uphill moves within a bin are free; with 2 bits the two top levels end up holding 0.38 of the probability instead of 0.04, and the mean energy is −0.54 instead of −2.39. Second, the outcome spread of phase estimation, which gives the nearest grid value only with probability around 0.4 or more when the phase is between grid points, adds noise to every energy difference and acts like extra temperature. That is why the phase-estimation column is several times worse than the rounding column at small r.",
        "The two nearly degenerate ground levels are 0.0612 apart, and the grid only resolves them from r = 7 (spacing 0.0567). The error keeps falling by roughly a factor two per bit from there, consistent with the paper’s 2^(−r) error scaling. Each added bit doubles the controlled evolution time in one phase estimation, and halving β-dependent errors at lower temperature needs more bits again. Chen and colleagues’ 2023 objection is about exactly this column: the clean bins of the rounding model cannot be produced in general, so the guarantees built on them do not carry over.",
      ],
    },
    {
      heading: "Szegedy walks, quantum-quantum Metropolis and quantum rejection sampling",
      body: [
        "The Temme algorithm has the same 1/Δ dependence on the gap as a classical chain. Three lines of work aim at that dependence or at the cost of each step. Szegedy’s 2004 quantized walks replace a symmetric Markov chain with a product of two reflections; for deciding whether a chain with gap δ has no marked states or a fraction at least ε of them, the classical cost factor 1/(δε) becomes 1/√(δε). Somma, Boixo and Barnum used quantum walks, phase estimation and the quantum Zeno effect in 2007 to simulate classical annealing with cost scaling as 1/√δ instead of 1/δ for the minimum gap δ of the stochastic matrix.",
        "Those constructions start from a classical chain, whose states can be copied. Yung and Aspuru-Guzik asked in 2010 whether the same speed-up survives when the states are quantum eigenstates, and proposed a quantum-quantum Metropolis algorithm that quantizes the Metropolis chain itself; their abstract claims a quadratic speed-up in the eigenvalue gap of the corresponding Metropolis chain for any quantum Hamiltonian. Ozols, Roetteler and Roland’s 2011 quantum rejection sampling addresses a different part: transforming a superposition with one set of amplitudes into one with target amplitudes, which their abstract says can speed up the main step of the Temme algorithm.",
      ],
      table: {
        caption: "Relatives of the quantum Metropolis algorithm, as their papers describe them (abstract-level claims unless stated)",
        headers: ["Paper", "Year (arXiv)", "Target", "Stated gain", "What it assumes or leaves open"],
        rows: [
          ["Szegedy", "2004", "Marked states of a symmetric classical Markov chain", "1/(δε) to 1/√(δε)", "Walk built from the chain’s transition probabilities"],
          ["Somma, Boixo and Barnum", "2007", "Classical simulated annealing", "1/δ to 1/√δ", "Classical cost function; uses phase estimation and the Zeno effect"],
          ["Temme, Osborne, Vollbrecht, Poulin and Verstraete", "2009", "Gibbs state of a quantum Hamiltonian", "None claimed over classical; sign problem evaded", "Rounding of energies; mixing time open"],
          ["Yung and Aspuru-Guzik", "2010", "Gibbs state, coherent version", "Quadratic in the Metropolis chain’s gap", "Builds on quantum simulated annealing and chain quantization"],
          ["Ozols, Roetteler and Roland", "2011", "Amplitude transformation (rejection sampling)", "Faster main step of the Temme algorithm", "Query-complexity setting"],
          ["Gilyén, Chen, Doriguello and Kastoryano", "2024", "Exactly detailed-balanced Glauber and Metropolis dynamics", "Gap constant at high temperature for one sampler", "Constructions said to be efficiently implementable"],
        ],
      },
      after: [
        "For the three-qubit chain on this page the square-root rule would change 1/Δ ≈ 3.2 into 1/√Δ ≈ 1.8, a gain far smaller than the overhead of building a walk operator. The rule matters only when the gap is tiny, which is the low-temperature, many-spin regime where nobody knows the gap.",
      ],
    },
    {
      heading: "Quantum proposals on ibmq_mumbai: what the 2023 experiment measured",
      body: [
        "The closest hardware experiment in the sources opened for this page is the quantum-enhanced Markov chain Monte Carlo of Layden, Mazzola, Mishmash, Motta, Wocjan, Kim and Sheldon (posted March 2022). It is a relative of the Metropolis family with the roles split: the target is the Boltzmann distribution of a classical Ising model, the quantum processor proposes a move by evolving the current bit string under a Hamiltonian that mixes the problem with a transverse field and measuring the result, and a classical computer applies the accept/reject rule. Because the proposal is symmetric on average, the chain still converges to the right distribution, and errors that keep that symmetry only slow it down.",
      ],
      table: {
        caption: "Values reported by Layden and colleagues (read from the full text on arXiv); last column computed for this page from their fitted exponents as an illustration",
        headers: ["Quantity", "Reported value", "Note"],
        rows: [
          ["Device", "ibmq_mumbai, 27 superconducting qubits, heavy-hexagon layout", "Experiment used one illustrative 10-qubit 1D instance; 8- and 9-qubit instances in the supplement"],
          ["Simulated instances", "500 random fully connected instances per n, 3 ≤ n ≤ 10", "Gaps computed exactly in simulation"],
          ["Gap scaling fit at T = 1", "δ ∝ 2^(−kn): quantum k = 0.264(4), local k = 0.94(4), uniform k = 0.948(7)", "Ratio 0.948/0.264 ≈ 3.6, the reported enhancement factor 3.6(1)"],
          ["Circuit", "Up to 48 layers of two-qubit gates, second-order product formula, Δt = 0.8", "Evolution time t drawn from [2, 20], mixing weight γ from [0.25, 0.6]"],
          ["Data", "5.76 × 10^7 recorded quantum transitions", "Magnetisation experiment at T = 0.1"],
          ["Illustration at n = 10", "2^(−2.64) ≈ 0.160 against 2^(−9.48) ≈ 0.0014", "About 115 times larger gap for quantum proposals, if the fits held exactly"],
        ],
      },
      after: [
        "What it showed: on small instances, quantum proposals gave a chain whose gap shrinks much more slowly with n than local or uniform classical proposals, an empirical polynomial enhancement the authors describe as roughly cubic to quartic at low temperature. What it did not show: an advantage over the best classical samplers for these models, behaviour beyond 10 qubits, or anything about Gibbs states of quantum Hamiltonians. The authors note that noise is expected to grow with n without error correction and that its net effect at larger sizes is unknown, and that gaps cannot be measured for large instances. With fully depolarising noise the method reduces to uniform-proposal Monte Carlo.",
      ],
    },
    {
      heading: "The 2023 critique and exactly detailed-balanced Metropolis samplers",
      body: [
        "Chen, Kastoryano, Brandão and Gilyén’s Quantum Thermal State Preparation (arXiv 2303.18224) starts from the energy-time uncertainty principle: phase estimation run for time T resolves energies only to about 1/T, so for a noncommuting Hamiltonian the energies the Metropolis rule needs are never known exactly. Their introduction calls the rounding promise used in earlier work not physically motivated, says it does not hold in general, and notes that the boosted, shift-invariant phase estimation the Temme analysis relies on is provably impossible; they conclude that it is not known whether quantum Metropolis sampling as stated actually works. They also point out that the Marriott–Watrous rewinding, invoked several times per step, adds to the cost.",
        "Their alternative is to simulate a continuous-time Lindbladian, an open-system master equation whose jump operators are filtered in energy with a Gaussian-weighted operator Fourier transform. Rejection then happens automatically as part of the dynamics, and the fixed-point error is controlled by the Fourier time, the temperature and the mixing time; their Table I lists a cost of order (β t_mix/ε) × t_mix up to logarithmic factors for one of their results. The full treatment of those samplers is on the Quantum Gibbs Sampling page.",
        "The Metropolis idea did not disappear. Gilyén, Chen, Doriguello and Kastoryano (arXiv 2405.20322, May 2024, revised January 2026) give a discrete-time version of any continuous-time Gibbs sampler without loss of gap, a more coherent detailed-balanced sampler whose gap is constant at high temperature, and a way to make Metropolis-style samplers that estimate the energy before and after a jump exactly detailed balanced. In that sense the 2009 structure of propose, compare energies, accept survives, with the energy comparison redesigned so that the fixed point is exactly the Gibbs state.",
      ],
      bullets: [
        "Still open for every variant: mixing-time bounds at low temperature for physically interesting Hamiltonians, which decide whether any of these samplers is efficient.",
        "Still open for the original: a proof that it works with phase estimation that can actually be built.",
        "Still missing on hardware: a run of the full Temme algorithm, with rewinding, on a quantum Hamiltonian, in the sources opened for this page.",
      ],
    },
    {
      heading: "Reading a claim about quantum Metropolis sampling",
      body: [
        "News and preprints use quantum Metropolis for several different things. These questions separate them, with the numbers from this page as a reference point.",
      ],
      bullets: [
        "Is the target a quantum Gibbs state or a classical Boltzmann distribution? Quantum-proposal Monte Carlo on hardware, like the 2023 IBM experiment, targets the classical one.",
        "Where is the accept/reject decision made? If a classical computer makes it from measured bit strings, there is no rewinding loop and no phase estimation of a quantum Hamiltonian.",
        "How many energy bits are used, and how is the error stated? In the three-qubit example 4 bits leave a 0.048 trace distance; a claim with no stated resolution says little about the fixed point.",
        "Is mixing time measured, bounded or assumed? A fast run on 3 to 10 qubits says little about the gap at 100 spins and low temperature.",
        "Is the comparison with the best classical method for that model, or with local-update Metropolis only? The 2023 experiment compared against local and uniform proposals.",
        "Are the reported values the authors’ own fits? Exponents such as k = 0.264(4) are fits over n ≤ 10 and should be quoted as such.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Metropolis Sampling (full text)", url: "https://arxiv.org/pdf/0911.3635", publisher: "arXiv (K. Temme, T. J. Osborne, K. G. Vollbrecht, D. Poulin, F. Verstraete)", note: "Opened 25 December 2026. Full text: register list in step 0, steps 1 to 4 with f = min(1, exp(−β(E_k − E_i))) and the C ↔ C† condition, the P and Q rewinding measurements and failure bound d(1 − d)(d² + (1 − d)²)^n with worst case about 1/(2e(n + 1)), the rule n* > m_mix/(2e(1 − c)), the r-bit precision error of order β(4π/t)2^(−r), median-of-pointers boosting, the detailed-balance definition and uniqueness argument, gap scaling left open, and the proposed five-qubit two-spin Heisenberg circuit." },
    { title: "Quantum Metropolis Sampling (abstract page)", url: "https://arxiv.org/abs/0911.3635", publisher: "arXiv", note: "Opened 25 December 2026. Submission 18 November 2009, version 2 of 4 October 2010, DOI 10.1038/nature09770, and the abstract’s statements that sampling eigenstates evades the sign problem and that a small-scale implementation is feasible." },
    { title: "Quantum Arthur-Merlin Games", url: "https://arxiv.org/abs/cs/0506068", publisher: "arXiv (C. Marriott, J. Watrous)", note: "Opened 25 December 2026. Abstract page: submitted 15 June 2005; errors of one-message games (QMA) reduced exponentially without increasing the length of Merlin’s message, the in-place amplification the rewinding loop adapts." },
    { title: "Spectra of Quantized Walks and a √(δε) rule", url: "https://arxiv.org/abs/quant-ph/0401053", publisher: "arXiv (M. Szegedy)", note: "Opened 25 December 2026. Abstract page: submitted 10 January 2004; symmetric Markov chain with gap δ and marked fraction ε, classical cost factor 1/(δε) against quantized 1/√(δε)." },
    { title: "Quantum Simulated Annealing", url: "https://arxiv.org/abs/0712.1008", publisher: "arXiv (R. Somma, S. Boixo, H. Barnum)", note: "Opened 25 December 2026. Abstract page: submitted 6 December 2007; combines quantum walks, phase estimation and the quantum Zeno effect; cost scales as 1/√δ against 1/δ for the classical stochastic matrix’s minimum gap." },
    { title: "A Quantum-Quantum Metropolis Algorithm", url: "https://arxiv.org/abs/1011.1468", publisher: "arXiv (M.-H. Yung, A. Aspuru-Guzik)", note: "Opened 25 December 2026. Abstract page: submitted 5 November 2010; combines Markov chain quantization with quantum simulated annealing and claims a quadratic speed-up in the Metropolis chain’s gap for any quantum Hamiltonian; DOI 10.1073/pnas.1111758109 listed." },
    { title: "Quantum rejection sampling", url: "https://arxiv.org/abs/1103.2774", publisher: "arXiv (M. Ozols, M. Roetteler, J. Roland)", note: "Opened 25 December 2026. Abstract page: submitted 14 March 2011, version 4 of 13 December 2011; defines quantum rejection sampling and lists speeding up the main step of the Temme quantum Metropolis algorithm among its applications, with no stated complexity figure in the abstract." },
    { title: "Quantum Thermal State Preparation", url: "https://arxiv.org/pdf/2303.18224", publisher: "arXiv (C.-F. Chen, M. J. Kastoryano, F. G. S. L. Brandão, A. Gilyén)", note: "Opened 25 December 2026. Full text, introduction and Table I: energy-time uncertainty, the rounding promise described as not physically motivated, boosted shift-invariant phase estimation called provably impossible, the statement that it is not known whether quantum Metropolis as stated works, Marriott–Watrous rewinding adding cost, the Lindbladian alternative with Gaussian-weighted operator Fourier transform, and the listed cost of order (β t_mix/ε) × t_mix." },
    { title: "Quantum generalizations of Glauber and Metropolis dynamics", url: "https://arxiv.org/abs/2405.20322", publisher: "arXiv (A. Gilyén, C.-F. Chen, J. F. Doriguello, M. J. Kastoryano)", note: "Opened 25 December 2026. Abstract page: submitted 30 May 2024, version 2 of 23 January 2026; discrete-time version of continuous-time samplers without gap loss, a coherent sampler with constant gap at high temperature, and exact detailed balance for Metropolis-style samplers that estimate energies before and after jumps." },
    { title: "Quantum-enhanced Markov chain Monte Carlo", url: "https://arxiv.org/pdf/2203.12497", publisher: "arXiv (D. Layden, G. Mazzola, R. V. Mishmash, M. Motta, P. Wocjan, J.-S. Kim, S. Sheldon)", note: "Opened 25 December 2026. Full text: ibmq_mumbai (27 qubits), experiment on a 10-qubit 1D instance, 500 random instances per n for 3 ≤ n ≤ 10, fitted gap exponents k = 0.264(4) quantum, 0.94(4) local, 0.948(7) uniform at T = 1, enhancement 3.6(1), up to 48 two-qubit layers, Δt = 0.8, 5.76 × 10^7 transitions, and the authors’ statements on noise robustness and unknown behaviour at larger n." },
  ],
};
