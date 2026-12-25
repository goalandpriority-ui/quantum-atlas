import type { DeepProfile } from "../deepTypes";

export const quantumRejectionSampling: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What Ozols, Roetteler and Roland defined and proved",
      body: [
        "The full text of arXiv 1103.2774 was opened for this entry. Its basic problem, called QSampling from π to σ, gives an oracle O with O|0̄⟩ = |π^ξ⟩ = Σₖ πₖ|ξₖ⟩|k⟩. The vectors π and σ in ℝⁿ are non-negative with ‖π‖₂ = ‖σ‖₂ = 1 and are known to the algorithm; the d-dimensional states |ξₖ⟩ are not. The goal is a final state whose overlap with |σ^ξ⟩|0̄⟩ has real part at least √p, so p plays the role of a squared fidelity. The cost Q is the number of calls to O or O†.",
        "The hidden states make the problem non-trivial: if every |ξₖ⟩ were known, one could ignore O and build the target directly. Any algorithm must work for every oracle O_ξ,u = V_ξ O u, where u leaves |0̄⟩ alone and V_ξ attaches |ξₖ⟩ to |k⟩, and the paper turns that symmetry, which includes a continuous unitary group, into the lower bound by extending the automorphism principle to continuous groups.",
        "Definition 5 of the paper introduces the quantities that every later statement uses, collected in the table. The function p(γ) decreases monotonically from p_max at γ = γ_min to p_min at γ = γ_max, so for each target p in between there is exactly one water level γ̄, and the optimal vector is ε^p = ε(γ̄).",
      ],
      table: {
        caption: "Key definitions and results of Ozols, Roetteler and Roland (arXiv 1103.2774, full text opened 25 December 2026). Notation as in the paper",
        headers: ["Item", "Statement", "What it means"],
        rows: [
          ["Definition 5", "p_min = (σᵀπ)², p_max = Σ over πₖ>0 of σₖ², γ_min = min πₖ/σₖ, γ_max = max πₖ/σₖ", "The range of reachable overlaps and of water levels"],
          ["Definition 5", "εₖ(γ) = min{πₖ, γσₖ}, p(γ) = (σᵀε(γ)/‖ε(γ)‖₂)²", "The water-filling vector and the overlap it gives"],
          ["Lemma 1", "max Tr M subject to M ⪰ 0, Mₖₖ ≤ πₖ², Tr[(σσᵀ − pI)M] ≥ 0 has value ‖ε^p‖₂², attained by M = ε^p(ε^p)ᵀ", "The SDP behind the cost has a rank-one solution"],
          ["Theorem 1", "Q at success p is Θ(1/‖ε^p‖₂) for p_min ≤ p ≤ p_max; 1 for p ≤ p_min; infinite for p > p_max", "Tight query complexity, up to constant factors"],
          ["Lemma 3", "Using rε^p with r in [1/2, 1] gives success exactly p at cost O(1/‖ε^p‖₂)", "Exact landing of amplitude amplification"],
          ["Lemma 4", "Strong variant: one copy plus a reflection, random round counts with c = 8/7; α = 1 gives success 1 at expected cost O(1/‖π∘τ‖₂)", "Works when only ratios τ are known"],
          ["Theorems 2, 3, 4", "HHL step, quantum Metropolis move, Boolean hidden shift as instances", "The three applications"],
        ],
      },
      after: [
        "Exact preparation is the case p = 1, which needs p_max = 1, that is, πₖ > 0 wherever σₖ > 0. Then γ̄ = γ_min, ε = γ_min σ, ‖ε‖₂ = γ_min and the cost is 1/γ_min = maxₖ σₖ/πₖ. The paper’s own comparison with classical rejection sampling, where the expected number of samples is maxₖ sₖ/pₖ on probabilities, makes the quadratic relation explicit: the quantum formula is the same expression on amplitudes.",
      ],
    },
    {
      heading: "Why amplitudes give a square root: both samplers on one water line",
      body: [
        "The square-root relation holds along the whole trade-off curve, not only at exact output, and the reason fits in a few lines. This is a reading of the paper’s definitions worked out for this page and checked numerically below, not a theorem quoted from the paper.",
        "Take the classical sampler that draws k with probability Pₖ = πₖ² and keeps it with probability min(1, c Sₖ/Pₖ), where Sₖ = σₖ² and c is a constant. Its acceptance rate is Σₖ min(Pₖ, c Sₖ) and its output distribution is proportional to min(Pₖ, c Sₖ). Now set c = γ². Then min(Pₖ, γ²Sₖ) = εₖ(γ)², so the classical acceptance rate is exactly ‖ε(γ)‖², and the classical output distribution is exactly the measurement distribution of the quantum output ε/‖ε‖.",
        "Measured by the squared Bhattacharyya overlap (Σₖ √(qₖSₖ))², the classical output is as close to the target as the quantum output is in squared state overlap: both equal p(γ). So at every water level the two procedures produce equally good outputs, the classical one after 1/‖ε‖² expected draws and the quantum one after about 1/‖ε‖ oracle calls. The NumPy check for this page confirmed the equality of the two overlaps to six decimals at every row of the trade-off table.",
        "Grover’s 2000 synthesis fits as the uniform-source case. With πₖ = 1/√N, the exact cost is maxₖ σₖ/πₖ = √N maxₖ σₖ, which is at most √N because no entry of a unit vector exceeds 1. That reproduces the O(√N) steps stated in the abstract of Grover’s Physical Review Letters paper, and shows when it can be beaten: a target with no large entry costs √N maxₖ σₖ, and a flat target costs a single call.",
      ],
    },
    {
      heading: "Reshaping (6, 5, 4, 3, 3, 2, 1, 1) into (2, 3, 4, 4, 3, 2, 2, 1), entry by entry",
      body: [
        "The Amplitude Amplification page uses four biased coins with a = 0.0272, the Monte Carlo integration page uses an 8-cell Gaussian grid, and the QRAM and Data Loading lesson builds the vector (1, 3, 2, 2, 4, 1, 1, 2)/√40 with a rotation tree. This page uses a different pair: a source that decays from |000⟩ to |111⟩ and a target that rises and falls, so that the two vectors disagree most in the tail.",
        "Source: π = (6, 5, 4, 3, 3, 2, 1, 1)/√101, since 36 + 25 + 16 + 9 + 9 + 4 + 1 + 1 = 101. Target: σ = (2, 3, 4, 4, 3, 2, 2, 1)/√63, since 4 + 9 + 16 + 16 + 9 + 4 + 4 + 1 = 63. Both vectors are illustrations chosen for this page. Their overlap is σ·π = 0.890077, so the source alone already has squared overlap p_min = 0.792236 with the target.",
        "The table lists every entry. The ratio column σₖ/πₖ decides the exact quantum cost, and the column Sₖ/Pₖ, its square, decides the classical one. Entry 6 (|110⟩) has source amplitude 1/√101 = 0.099504 but target 2/√63 = 0.251976, giving the largest ratio 2.532331; that single entry sets both costs.",
      ],
      table: {
        caption: "The worked example entry by entry. ε is the exact water-filling vector γ_min σ with γ_min = 0.394893; the coin angle is the RY angle 2 arcsin(εₖ/πₖ). Computed for this page on 25 December 2026 with Python 3.13 and NumPy 2.5.3",
        headers: ["k", "Basis state", "πₖ", "σₖ", "σₖ/πₖ", "Sₖ/Pₖ", "εₖ", "Coin amplitude εₖ/πₖ", "Coin angle (rad)"],
        rows: [
          ["0", "|000⟩", "0.597022", "0.251976", "0.422055", "0.178131", "0.099504", "1/6", "0.334896"],
          ["1", "|001⟩", "0.497519", "0.377964", "0.759699", "0.577143", "0.149256", "0.3", "0.609385"],
          ["2", "|010⟩", "0.398015", "0.503953", "1.266165", "1.603175", "0.199007", "1/2", "1.047198"],
          ["3", "|011⟩", "0.298511", "0.503953", "1.688220", "2.850088", "0.199007", "2/3", "1.459455"],
          ["4", "|100⟩", "0.298511", "0.377964", "1.266165", "1.603175", "0.149256", "1/2", "1.047198"],
          ["5", "|101⟩", "0.199007", "0.251976", "1.266165", "1.603175", "0.099504", "1/2", "1.047198"],
          ["6", "|110⟩", "0.099504", "0.251976", "2.532331", "6.412698", "0.099504", "1", "3.141593"],
          ["7", "|111⟩", "0.099504", "0.125988", "1.266165", "1.603175", "0.049752", "1/2", "1.047198"],
        ],
      },
      after: [
        "Reading the table: γ_min = π₆/σ₆ = √63/(2√101) = 0.394893, so ε = (2, 3, 4, 4, 3, 2, 2, 1)/(2√101) and ‖ε‖ = √63/(2√101). The coin amplitudes come out as simple fractions because both vectors are built from small integers: entry 6 gets a full rotation to |1⟩ (angle π), and the over-supplied entry 0 keeps only one sixth of its amplitude.",
        "Classical rejection keeps entry k with probability εₖ²/πₖ², the square of the coin column: 1/36 for entry 0, 0.09 for entry 1, 1/4 for the four entries with ratio 1.266, 4/9 for entry 3 and 1 for entry 6. Summed with weights Pₖ this gives an acceptance rate of 63/404 = 0.155941 and an expected 404/63 = 6.412698 draws, the classical constant M.",
      ],
    },
    {
      heading: "Two rounds and a scale factor of 0.78253: landing exactly on the target",
      body: [
        "With ‖ε‖ = 0.394893 the amplification angle is θ = arcsin 0.394893 = 0.405952 radians, or 23.259°. The real number of rounds that would land on 90° is π/(4θ) − 1/2 = 1.4347, so one round falls short and two overshoot. Plain rounds give success probability sin²((2t + 1)θ): 0.155941, 0.880519, 0.803736 and 0.087294 after 0, 1, 2 and 3 rounds.",
        "The NumPy simulation for this page built the 16-dimensional unitary A from a Householder reflection for O (first column π) and eight 2 × 2 coin rotations, then applied Q = −A S₀ A† S₁ directly. Its success probabilities matched the formula to 15 decimals, and in every case the normalised good branch had squared overlap 1.000000 with σ: plain rounds change how often the coin reads 1, not what the register holds when it does.",
        "To land exactly, Lemma 3 of the paper rescales ε. With t = 2 rounds the angle must be θ′ = π/(4t + 2) = π/10 = 18°, so ‖ε′‖ = sin 18° = 0.309017 and r = 0.309017/0.394893 = 0.782533, inside the paper’s range [1/2, 1]. Every coin amplitude is multiplied by r (entry 6 now rotates to amplitude 0.782533 rather than 1), and two rounds give success probability 1.000000 with the register equal to σ to within 2 × 10⁻¹⁶.",
      ],
      table: {
        caption: "Ways to obtain the target σ from the source π in the worked example. Quantum rows count calls to O or O†; classical rows count draws from P. Computed for this page on 25 December 2026",
        headers: ["Method", "Calls or draws", "Probability of holding the target afterwards", "Output when it succeeds"],
        rows: [
          ["Coin only, no amplification", "1", "0.155941", "Exactly σ"],
          ["1 plain round", "3", "0.880519", "Exactly σ"],
          ["2 plain rounds", "5", "0.803736", "Exactly σ"],
          ["2 rounds with ε scaled by r = 0.782533", "5", "1.000000", "Exactly σ"],
          ["Classical rejection, 5 draws", "5", "0.571585", "One sample from S"],
          ["Classical rejection, 13 draws", "13", "0.889630", "One sample from S"],
          ["Classical rejection, 28 draws", "28", "0.991322", "One sample from S"],
        ],
      },
      after: [
        "The outputs differ in kind: a classical row yields one sample from S, a quantum row yields the state itself, which a later step can use coherently. Counted only as a sampler, the quantum version needs 5 calls for certainty against 28 classical draws for 99%.",
      ],
    },
    {
      heading: "The fidelity–cost curve: water-filling checked against a numerical SDP",
      body: [
        "Raising the water level above γ_min fills the tanks in the order set by πₖ/σₖ: entry 6 is full at γ = 0.394893, entry 3 at 0.592340, entries 2, 4, 5 and 7 together at 0.789786 (they share the ratio 1.266), entry 1 at 1.316310 and entry 0 at 2.369359 = γ_max, where ε = π and the procedure is just one call to O.",
        "For each target overlap p the table gives the water level found by root-finding on p(γ), the norm ‖ε‖, the bound 1/‖ε‖, the number of rounds t that exact amplification needs, and the classical expected draws at the same water level. The last two columns check Lemma 1 independently: the SDP max Tr M subject to M ⪰ 0, Mₖₖ ≤ πₖ² and Tr[(σσᵀ − pI)M] ≥ 0 was solved numerically by writing M = LLᵀ with a full 8 × 8 matrix L (which covers every positive semidefinite M) and maximising with SciPy’s SLSQP from 8 random starts. The numerical optimum matched ‖ε‖² to at least five decimals at every p, and in each case only one eigenvalue of the optimal M was non-zero, as the rank-one solution predicts.",
      ],
      table: {
        caption: "Trade-off between squared overlap p and cost for the worked example. Computed for this page on 25 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1",
        headers: ["Target p", "Water level γ", "Full entries", "‖ε‖", "1/‖ε‖", "Exact rounds t", "Calls 2t + 1", "Classical draws 1/‖ε‖²", "SDP optimum (numerical)", "‖ε‖²"],
        rows: [
          ["1", "0.394893", "1", "0.394893", "2.5323", "2", "5", "6.4127", "0.155943", "0.155941"],
          ["0.999", "0.453217", "1", "0.449739", "2.2235", "2", "5", "4.9440", "0.202265", "0.202265"],
          ["0.99", "0.645304", "2", "0.619057", "1.6154", "1", "3", "2.6094", "0.383232", "0.383232"],
          ["0.98", "0.738116", "2", "0.686198", "1.4573", "1", "3", "2.1237", "0.470868", "0.470868"],
          ["0.95", "1.026552", "6", "0.783258", "1.2767", "1", "3", "1.6300", "0.613492", "0.613492"],
          ["0.90", "1.312728", "6", "0.866967", "1.1534", "1", "3", "1.3304", "0.751632", "0.751632"],
          ["0.792236 (p_min)", "2.369359", "8", "1.000000", "1.0000", "0", "1", "1.0000", "1.000000", "1.000000"],
        ],
      },
      code: {
        caption: "Water-filling trade-off for the worked example. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3 (and SciPy 1.18.1). Output: classical constant 6.412698; quantum cost 2.532331; p=1.0: γ 0.3949, ‖ε‖ 0.3949, 2 rounds, 5 queries, 6.413 classical trials; p=0.99: 0.6453, 0.6191, 1, 3, 2.609; p=0.95: 1.0266, 0.7833, 1, 3, 1.630; p=0.9: 1.3127, 0.8670, 1, 3, 1.330",
        lines: [
          "import numpy as np",
          "from scipy.optimize import brentq",
          "pi = np.array([6, 5, 4, 3, 3, 2, 1, 1]) / np.sqrt(101)   # source amplitudes",
          "si = np.array([2, 3, 4, 4, 3, 2, 2, 1]) / np.sqrt(63)    # target amplitudes",
          "print(\"classical constant max S/P:\", round(max(si**2 / pi**2), 6))",
          "g_min, g_max = min(pi / si), max(pi / si)",
          "print(\"quantum cost 1/gamma_min:\", round(1 / g_min, 6))",
          "eps = lambda g: np.minimum(pi, g * si)                   # water-filling vector",
          "p_of = lambda g: (si @ eps(g) / np.linalg.norm(eps(g)))**2",
          "for p in [1.0, 0.99, 0.95, 0.9]:",
          "    g = g_min if p == 1 else brentq(lambda x: p_of(x) - p, g_min, g_max)",
          "    n = np.linalg.norm(eps(g))",
          "    t = int(np.ceil(np.pi / (4 * np.arcsin(n)) - 0.5))   # exact rounds",
          "    print(f\"p={p}: gamma={g:.4f} ||eps||={n:.4f} rounds={t} \"",
          "          f\"queries={2*t+1} classical trials={1/n**2:.3f}\")",
        ],
      },
      after: [
        "The calls column moves in steps because round counts are whole numbers. The more useful question is therefore the reverse one: for a fixed budget, what is the best overlap? Exact landing after t rounds needs ‖ε‖ = sin(π/(4t + 2)). With 1 call (t = 0) that is ‖ε‖ = 1, so the best is p_min = 0.792236. With 3 calls (t = 1) it is ‖ε‖ = 1/2, reached at γ = 0.506337, where p = 0.997046; the simulation confirmed success probability 1 and squared overlap 0.997046. With 5 calls or more, p = 1 is reachable. Three classical draws at that same water level succeed with probability 0.578125, and three draws of the exact classical sampler with probability 0.398661.",
        "Between p = 0.999 and p = 1, giving up one part in a thousand of squared overlap removes about 23% of the classical cost (6.41 to 4.94 draws) but saves no quantum calls, since both need 2 rounds: whole round counts blunt the benefit of small errors.",
      ],
    },
    {
      heading: "HHL, quantum Metropolis and Boolean hidden shift, each with small numbers",
      body: [
        "Linear systems. The paper’s Table 1 maps step 2 of Harrow, Hassidim and Lloyd onto the strong variant: after phase estimation the state is Σⱼ bⱼ|λⱼ⟩|uⱼ⟩, the eigenvectors |uⱼ⟩ play the role of the unknown states, and the known ratios are τ_λ = 1/(κλ), so that the target amplitudes are proportional to bⱼ/λⱼ. Theorem 2 gives cost O(κ/‖w‖₂) with wⱼ = bⱼ/λⱼ when the cut-off κ̃ equals κ, which is at most O(κ). A small instance computed for this page: eigenvalues 1, 1/2, 1/4 and 1/8 (so κ = 8) with equal weights bⱼ = 1/2. Then τ = (0.125, 0.25, 0.5, 1), the success amplitude is ‖b∘τ‖ = 0.576222, the success probability 85/256 = 0.332031 and the cost 1/0.576222 = 1.7354, which equals κ/‖w‖₂ = 8/4.6098. The real round count π/(4 arcsin 0.576222) − 1/2 is 0.779, so one round with the paper’s rescaling lands exactly, for 3 calls in all.",
        "Quantum Metropolis. Temme, Osborne, Vollbrecht, Poulin and Verstraete (arXiv 0911.3635, with the DOI 10.1038/nature09770 on its arXiv page) proposed a quantum Metropolis algorithm that samples from eigenstates of a Hamiltonian to prepare ground and Gibbs states. In their scheme a rejected move must be undone, because the energy measurement has disturbed the state. Ozols, Roetteler and Roland treat the accept step as an instance of the strong variant and show in Theorem 3 that each move can be performed with success probability 1 at cost O(1/‖w^(i)‖₂). The paper describes this as removing the unwinding of rejected moves and as a quadratic speedup in the number of attempted moves, under the assumptions of perfect phase estimation and a non-degenerate spectrum. The Quantum Metropolis Sampling and Quantum Gibbs Sampling pages cover the rest of the algorithm.",
        "Boolean hidden shift. For a known function f and an oracle for g(x) = f(x ⊕ s), Hadamards around one call to g give Σ_w f̂(w)(−1)^(w·s)|w⟩. Removing the known weights |f̂(w)|, with signs fixed by a known phase gate, leaves the uniform superposition with phases (−1)^(w·s), and a final layer of Hadamards reveals s. That is QSampling with π_w = |f̂(w)| and σ_w = 1/√2ⁿ, and Theorem 4 gives cost O(1/‖ε^p‖₂). The paper notes that a flat spectrum (bent functions) recovers Rötteler’s algorithm for bent functions and a peaked spectrum recovers Grover search.",
      ],
      table: {
        caption: "The three applications as instances of quantum rejection sampling, with the small instances computed for this page on 25 December 2026. Paper statements from the full text of arXiv 1103.2774",
        headers: ["Application", "Source π", "Target or ratios", "Cost in the paper", "Small instance computed here"],
        rows: [
          ["HHL step 2", "Weights bⱼ of b in the eigenbasis of A", "τ_λ = 1/(κλ)", "O(κ/‖w‖₂), at most O(κ)", "λ = 1, 1/2, 1/4, 1/8, b uniform: amplitude 0.576222, cost 1.7354"],
          ["Quantum Metropolis move", "Amplitudes of proposed moves from eigenstate i", "Metropolis acceptance ratios", "O(1/‖w^(i)‖₂), success 1", "Not computed: needs a Hamiltonian and phase estimation"],
          ["Boolean hidden shift", "|f̂(w)|", "Uniform 1/√2ⁿ", "O(1/‖ε^p‖₂)", "f = AND of 3 bits: cost √2, exact in 3 queries for all 8 shifts"],
        ],
      },
      after: [
        "The hidden-shift instance in the last row, worked out for this page: f(x) = (−1)^(x₁x₂x₃) has Fourier coefficients f̂(000) = 0.75 and ±0.25 elsewhere, so π = (0.75, 0.25, …, 0.25) and γ_min = 0.25/(1/√8) = 0.707107. The success amplitude is 0.707107 (θ = 45°), one round with r = 0.707107 lands exactly, and a 16-dimensional simulation recovered every one of the 8 possible shifts with probability 1 using 3 calls to g. For this function the problem is really search for the single x with f(x ⊕ s) = −1, and plain Grover search on 8 items reaches 0.945313 after 2 calls, so the rejection-sampling route is not cheaper here; it buys exactness, and its advantage appears for functions whose spectrum is neither flat nor a single spike.",
      ],
    },
    {
      heading: "Making the coin cheap: comparators, reference functions and direct loaders",
      body: [
        "Query counts hide the cost of the coin rotation, which must compute an angle from εₖ/πₖ for every k in superposition. Sanders, Low, Scherer and Berry, in “Black-box quantum state preparation without arithmetic” (arXiv 1807.03206, full text opened), keep Grover’s black-box setting but replace the arcsine computation with an inequality test: the oracle’s n-bit output a is compared with a register b in uniform superposition, and the comparison result flags the good branch. The fraction of flagged values of b is proportional to a, so the amplitude is set without arithmetic.",
        "Their stated costs are about (π/2) n √d/‖α‖₂ Toffolis plus O(1) for preparing amplitudes proportional to d integers α with n bits each, and (π/2) n √d/‖α‖₁ + O(n log(1/ε)) when the amplitudes should be proportional to the square roots of the integers, with 3n + 1 qubits. Their Table I, which quotes arcsine costs from Häner et al., is reproduced below. The authors note that the comparison ignores the controlled rotations themselves, so it understates the cost of the arithmetic route.",
      ],
      table: {
        caption: "Non-Clifford cost of one coin step: comparator against arcsine arithmetic, as reported in Table I of Sanders, Low, Scherer and Berry (arXiv 1807.03206). Authors’ reported values",
        headers: ["Bits of precision n", "Comparator Toffolis", "Arcsine Toffolis", "Ratio"],
        rows: [
          ["17", "17", "4,872", "286"],
          ["23", "23", "7,784", "338"],
          ["30", "30", "11,264", "375"],
        ],
      },
      after: [
        "Lemieux, Lostaglio, Pallister, Pol, Seetharam, Sim and Şahinoğlu (arXiv 2405.11436, posted 19 May 2024) build state preparation on quantum rejection sampling directly. Their target has amplitudes proportional to f(x), their source is a reference state for a function g with g(x) ≥ |f(x)| that is cheap to prepare (piecewise-constant “ziggurat” and exponential-tail shapes are their main examples), and the success probability is (N_f/N_g)², the squared ratio of the two norms. Their round count R = ⌈π/(4 arcsin(N_f/N_g)) − 1/2⌉ is the same formula used for the worked example above. They report success probabilities of about 0.529 for a Gaussian and about 0.704 for a hyperbolic tangent, so one round suffices in both, and a lower bound of ln 2 for a power law with exponent 1/2. Their Table 1 counts 1 + 2R reference preparations, matching 2t + 1 here.",
        "When there is no good source, the competitor is a direct loader. Grover and Rudolph (arXiv quant-ph/0208112) prepare discretised densities whose interval integrals are efficiently computable, adding one qubit per stage with an angle arccos √f(i) per region; the QRAM and Data Loading lesson works such trees by hand. For arbitrary data, Low, Kliuchnikov and Schaeffer (arXiv 1812.00954, DOI 10.22331/q-2024-06-17-1375) prepare any N-entry state with O(log(N/ε)) clean qubits, about λ log(log N/ε) dirty qubits and O(N/λ + λ log(N/ε) log(log N/ε)) T gates, which they describe as optimal up to logarithmic factors. Quantum rejection sampling is attractive only when its source plus a few rounds costs less than that.",
      ],
    },
    {
      heading: "What has been run, and what the 2011 paper leaves open",
      body: [
        "A search on 25 December 2026 found no experiment presented as a demonstration of quantum rejection sampling, with its water-filling coin and exact amplification schedule, on quantum hardware. The ingredient it shares with many small experiments, a controlled rotation of an ancilla followed by post-selection on that ancilla, appears in small linear-systems and state-preparation circuits, but those runs post-select rather than amplify, and they test the circuit, not the query-complexity claim. A query bound is a counting result in any case; an experiment can only show that a given A and Q produce the predicted state with some fidelity.",
        "The paper’s conclusion lists questions it does not settle. Its hidden-shift algorithm is not proven optimal for general Boolean functions; the authors call this open, together with the optimality of the checking procedure behind their refined Theorem 5, which uses a controlled-SWAP test. They also ask whether the adversary method, known to be tight for evaluating functions, can be extended to problems in which the oracle encodes quantum states, as here.",
        "Two practical questions remain beside these: how errors from finite-precision phase estimation in HHL and Metropolis carry through the reweighting, and how to choose a source that never badly under-supplies any entry, the problem Lemieux et al. address with reference functions.",
      ],
    },
    {
      heading: "Checking a claim that relies on quantum rejection sampling",
      body: [
        "Claims that a step gains a quadratic speedup from quantum rejection sampling can be checked with a few numbers, because the bound is tight and easy to evaluate.",
      ],
      bullets: [
        "Find the worst ratio. The exact cost is maxₖ σₖ/πₖ. If any entry has a tiny source amplitude and a sizeable target amplitude, the cost is large however clever the rest of the circuit is. In the worked example one entry out of eight set the whole cost.",
        "Ask what the speedup is measured against. The quadratic gain is over classical rejection sampling that sees only samples. It is not a gain over loading a known vector directly, and not a gain over a classical algorithm that can compute the target distribution’s structure.",
        "Check whether the output needs to be coherent. If the next step only measures the register, a quantum computer is producing samples, and the comparison is samples per call against samples per draw. If the next step interferes branches, as in HHL or Metropolis, coherence is the point and the classical comparison is less direct.",
        "Look for the cost of the coin. Query counts treat the controlled rotation as free. Arithmetic for an arcsine at 30 bits costs thousands of Toffolis per round in the figures Sanders et al. quote; a comparator costs n.",
        "Check the error model. Theorem 1 is about squared overlap p with the target. A claim of exact output should say how the round count was made to land exactly (Lemma 3’s rescaling, or the randomised schedule of Lemma 4 with an expected cost).",
      ],
    },
  ],
  refs: [
    { title: "Quantum rejection sampling (full text)", url: "https://arxiv.org/pdf/1103.2774", publisher: "M. Ozols, M. Roetteler, J. Roland, arXiv:1103.2774", note: "Opened 25 December 2026. Full text: checked the problem definition with oracle O|0̄⟩ = Σₖ πₖ|ξₖ⟩|k⟩ and unknown |ξₖ⟩, Definition 5 (p_min, p_max, γ_min, γ_max, εₖ(γ) = min{πₖ, γσₖ}), the SDP of Lemma 1 with rank-one optimum, Theorem 1 (Θ(1/‖ε^p‖₂)), Lemma 3 (rescaling by r in [1/2, 1]), Lemma 4 (c = 8/7), the classical comparison max sₖ/pₖ, Theorems 2 to 4 for HHL, quantum Metropolis and hidden shift, the author affiliations and the open problems in the conclusion." },
    { title: "Quantum rejection sampling (abstract page)", url: "https://arxiv.org/abs/1103.2774", publisher: "arXiv", note: "Opened 25 December 2026. Abstract page: checked the first submission date of 14 March 2011, version 4 dated 13 December 2011, the DOI 10.1145/2090236.2090261, and that the abstract names the SDP analysis, the lower bound via the automorphism principle for continuous groups and the three applications." },
    { title: "Quantum Rejection Sampling (publication page)", url: "https://www.microsoft.com/en-us/research/?p=166312", publisher: "Microsoft Research", note: "Opened 25 December 2026. Checked that the page lists the paper by Maris Ozols, Martin Roetteler and Jeremie Roland in ACM Transactions on Computation Theory; the page gives no year or volume." },
    { title: "Synthesis of quantum superpositions by quantum computation", url: "https://www.nokia.com/bell-labs/publications-and-media/publications/synthesis-of-quantum-superpositions-by-quantum-computation", publisher: "Nokia Bell Labs publications page for L. K. Grover’s paper, Physical Review Letters 85, 1334 (2000)", note: "Opened 25 December 2026. Checked the publication date of 7 August 2000, the DOI 10.1103/PhysRevLett.85.1334, and the abstract’s statement that an arbitrarily specified superposition on a space of size N can be created in O(√N) steps, as an extension of quantum search." },
    { title: "Creating superpositions that correspond to efficiently integrable probability distributions (full text)", url: "https://arxiv.org/pdf/quant-ph/0208112", publisher: "L. Grover, T. Rudolph, arXiv:quant-ph/0208112 (2002)", note: "Opened 25 December 2026. Full text: checked the stage-by-stage halving of regions, the angle θᵢ = arccos √f(i) from ratios of interval integrals, the use of a coherent classical integrator, and the focus on log-concave densities; the note gives no explicit gate count." },
    { title: "Quantum Metropolis Sampling", url: "https://arxiv.org/abs/0911.3635", publisher: "K. Temme, T. J. Osborne, K. G. Vollbrecht, D. Poulin, F. Verstraete, arXiv:0911.3635", note: "Opened 25 December 2026. Abstract page: checked the authors, the submission date of 18 November 2009, the DOI 10.1038/nature09770, and that the abstract proposes a quantum Metropolis algorithm sampling from eigenstates of the Hamiltonian to prepare ground and Gibbs states while avoiding the sign problem." },
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "A. W. Harrow, A. Hassidim, S. Lloyd, arXiv:0811.3171", note: "Opened 25 December 2026. Abstract page: checked the submission date of 19 November 2008, the DOI 10.1103/PhysRevLett.103.150502, and the abstract’s comparison of O(N√κ) classical time with a quantum running time polynomial in log N and κ for estimating expectation values of the solution." },
    { title: "Black-box quantum state preparation without arithmetic (full text)", url: "https://arxiv.org/pdf/1807.03206", publisher: "Y. R. Sanders, G. H. Low, A. Scherer, D. W. Berry, arXiv:1807.03206", note: "Opened 25 December 2026. Full text: checked the comparator replacing arcsine arithmetic, the round count of about (π/4)√d/‖α‖₂, the Toffoli costs (π/2) n √d/‖α‖₂ + O(1) and (π/2) n √d/‖α‖₁ + O(n log(1/ε)), the 3n + 1 qubits, Table I (17, 23 and 30 bits; 4,872, 7,784 and 11,264 arcsine Toffolis) and the remark that the comparison ignores controlled rotations." },
    { title: "Trading T gates for dirty qubits in state preparation and unitary synthesis", url: "https://arxiv.org/abs/1812.00954", publisher: "G. H. Low, V. Kliuchnikov, L. Schaeffer, arXiv:1812.00954", note: "Opened 25 December 2026. Abstract page: checked the submission date of 3 December 2018, the DOI 10.22331/q-2024-06-17-1375, and the stated T-gate cost O(N/λ + λ log(N/ε) log(log N/ε)) with O(log(N/ε)) clean and about λ log(log N/ε) dirty qubits, described as optimal up to logarithmic factors." },
    { title: "Quantum sampling algorithms for quantum state preparation and matrix block-encoding", url: "https://arxiv.org/html/2405.11436v1", publisher: "J. Lemieux, M. Lostaglio, S. Pallister, W. Pol, K. Seetharam, S. Sim, B. Şahinoğlu, arXiv:2405.11436 (2024)", note: "Opened 25 December 2026. HTML full text (first part read): checked the reference condition g(x) ≥ |f(x)|, the success probability (N_f/N_g)², the round count R = ⌈π/(4 arcsin(N_f/N_g)) − 1/2⌉, the call counts of Table 1 (1 + 2R reference preparations), the success probabilities of about 0.529 (Gaussian) and 0.704 (tanh) with one round, and the ln 2 bound for the power law with exponent 1/2." },
  ],
};
