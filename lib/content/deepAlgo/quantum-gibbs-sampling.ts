import type { DeepProfile } from "../deepTypes";

// Rewritten 25 December 2026. All simulation numbers come from this page’s own scripts
// (exact diagonalisation and Lindbladian superoperators), run with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1.
export const quantumGibbsSampling: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "Filtering a purification versus running a quantum Markov chain",
      body: [
        "The purified route starts from the maximally entangled state of the n system qubits with n copy qubits, (1/√N) Σ_k |E_k⟩|E_k*⟩ with N = 2ⁿ, which is a purification of the infinite-temperature state I/N. Applying the operator e^{−β(H−E₀)/2} to the system half and renormalising gives Σ_k e^{−β(E_k−E₀)/2}|E_k⟩|E_k*⟩, the thermal-field-double state; tracing out the copy leaves ρ_β exactly. The filter is not unitary, so it is applied as a block of a larger unitary (a block-encoding), and the branch where it succeeded is post-selected. The success probability is p = Tr e^{−β(H−E₀)}/N, and amplitude amplification needs of order √(1/p) rounds.",
        "Chowdhury and Somma’s 2016 abstract states a running time nearly linear in √(Nβ/Z) with only polylogarithmic dependence on the precision, built from Hamiltonian simulation, spectral gap amplification and linear-system techniques. Poulin and Wocjan’s 2009 paper states a universal thermalisation-time bound of D^α with α < 1/2 proportional to the Helmholtz free-energy density, which is exponential in n whenever α stays above zero. The 2018 QSVT paper of Gilyén, Su, Low and Wiebe notes in its introduction that the same spectral-transformation ideas prepare Gibbs states, and its table of contents gives Gibbs sampling its own applications subsection (5.3).",
        "The table below computes p for open chains of the page’s model, H = Σ(XᵢXᵢ₊₁ + YᵢYᵢ₊₁ + 0.5 ZᵢZᵢ₊₁) + 0.4 Σ Zᵢ + 0.6 X₁, at three temperatures. The energy shift by E₀ is the best case: it makes the ground-state branch succeed with certainty.",
      ],
      table: {
        caption: "Success probability p = Tr e^{−β(H−E₀)}/2ⁿ of one purified filtering step, and the amplitude-amplification factor √(1/p). Computed for this page on 25 December 2026 by exact diagonalisation.",
        headers: ["n", "p (β = 0.5)", "√(1/p)", "p (β = 1)", "√(1/p)", "p (β = 2)", "√(1/p)"],
        rows: [
          ["2", "0.3953", "1.6", "0.2843", "1.9", "0.2528", "2.0"],
          ["4", "0.1613", "2.5", "0.09047", "3.3", "0.06798", "3.8"],
          ["6", "0.06483", "3.9", "0.02888", "5.9", "0.01925", "7.2"],
          ["8", "0.02586", "6.2", "0.009102", "10.5", "0.005479", "13.5"],
          ["10", "0.01025", "9.9", "0.002834", "18.8", "0.001532", "25.6"],
        ],
      },
      after: [
        "At β = 1, going from eight to ten qubits divides p by 3.21, a factor of about 1.79 per added qubit, because Z′ = Tr e^{−β(H−E₀)} grows much more slowly than 2ⁿ. The purified method is therefore exact but exponential, and it is practical only for small systems or as a subroutine where N/Z stays bounded. A Markov-chain sampler has no such factor; its cost is the mixing time, which the rest of this page studies.",
      ],
    },
    {
      heading: "Davies generators, KMS detailed balance and the energy–time problem",
      body: [
        "A Lindbladian is the generator L of a continuous-time quantum Markov process, dρ/dt = L(ρ) = −i[B, ρ] + Σ_j (L_j ρ L_j† − ½{L_j†L_j, ρ}), the form covered in the dictionary entry on the Lindblad master equation. For a jump operator A and a Bohr frequency ω (a difference E_j − E_i of two eigenvalues of H), define A_ω as the part of A that maps eigenstate |E_i⟩ to |E_j⟩ with E_j − E_i = ω. Then σ A_ω σ⁻¹ = e^{−βω} A_ω for the Gibbs state σ, and the Davies generator with jumps √γ(ω) A_ω and rates satisfying γ(−ω) = e^{βω}γ(ω) has σ as a fixed point.",
        "The property that makes this work is KMS detailed balance: the dissipative part D satisfies σ^{1/2} D†(X) σ^{1/2} = D(σ^{1/2} X σ^{1/2}) for every operator X, where D† is the adjoint in the Hilbert–Schmidt inner product. Setting X = I and using D†(I) = 0, which is trace preservation, gives D(σ) = 0. The same identity says D is self-adjoint for the weighted inner product Tr(X†σ^{1/2}Yσ^{1/2}), so its spectrum is real and non-positive. Ding, Li and Lin’s 2024 abstract describes building samplers from a structural characterisation of exactly these KMS-detailed-balanced Lindbladians due to Fagnola and Umanità.",
        "The difficulty is in the definition of A_ω. Splitting A by exact Bohr frequency is equivalent to measuring energy differences with unlimited precision. Chen, Kastoryano, Brandão and Gilyén describe the earlier problems of Monte Carlo-style quantum samplers as tied to energy–time uncertainty. The table shows the issue for this page’s chain model: the number of distinct Bohr frequencies grows as roughly N², and the closest pair of them moves together quickly.",
      ],
      table: {
        caption: "Distinct Bohr frequencies of the open-chain model (counted with tolerance 10⁻⁹) and the separation an exact Davies filter would have to resolve. Computed for this page on 25 December 2026.",
        headers: ["n", "Levels N", "Distinct Bohr frequencies", "Closest pair of Bohr frequencies", "Smallest level spacing"],
        rows: [
          ["2", "4", "13", "5.7 × 10⁻²", "0.833"],
          ["3", "8", "57", "2.8 × 10⁻²", "0.211"],
          ["4", "16", "241", "3.5 × 10⁻⁵", "0.142"],
          ["5", "32", "993", "1.4 × 10⁻⁵", "0.0252"],
          ["6", "64", "4,033", "4.1 × 10⁻⁶", "0.0199"],
          ["7", "128", "16,257", "1.5 × 10⁻⁸", "0.00173"],
          ["8", "256", "65,277", "2.3 × 10⁻⁹", "0.00272"],
        ],
      },
      after: [
        "Up to seven qubits the count equals N(N − 1) + 1, the generic value when no two level differences coincide; at eight qubits it is four short, from pairs that coincide within the tolerance. Resolving a separation δ needs Hamiltonian simulation for a time of order 1/δ, which for eight qubits is already about 4 × 10⁸ in the units of H. That is why the practical samplers replace the exact split by a smooth filter.",
      ],
    },
    {
      heading: "The three-qubit chain: spectrum and exact Gibbs states",
      body: [
        "The worked example on this page is the n = 3 case of the chain above: H = X₁X₂ + Y₁Y₂ + 0.5 Z₁Z₂ + X₂X₃ + Y₂Y₃ + 0.5 Z₂Z₃ + 0.4(Z₁ + Z₂ + Z₃) + 0.6 X₁. It is chosen to differ from the site’s other thermal examples: the quantum Boltzmann machine page uses a three-qubit transverse-field model fitted to data, and the quantum imaginary-time evolution page uses a four-site Ising chain with fields 0.7 and 0.25. Here the XY couplings move excitations along the chain, the field 0.6 X₁ on the end qubit breaks every symmetry, and the spectrum has no degeneracy.",
        "Exact diagonalisation gives the eight levels −3.9922, −2.8604, −0.7205, 0.0941, 0.3049, 1.8054, 2.2919 and 3.0769. At β = 1 the Boltzmann factors e^{−E_k} are 54.17, 17.47, 2.06, 0.91, 0.74, 0.16, 0.10 and 0.046, which sum to Z = 75.66; dividing gives populations 0.7160, 0.2309, 0.0272, 0.0120, 0.0097, 0.0022, 0.0013 and 0.0006. The energy is ⟨H⟩ = Σ p_k E_k = −3.5256.",
      ],
      table: {
        caption: "Exact Gibbs states of the three-qubit chain. S is the von Neumann entropy in nats; ground weight p₀ equals the fidelity ⟨E₀|ρ_β|E₀⟩; negativity is the sum of the magnitudes of the negative eigenvalues of the partial transpose on qubit 1; F(ρ_β, ρ₁) is the Uhlmann fidelity (Tr√(√ρ σ √ρ))² with the β = 1 state. Computed for this page on 25 December 2026.",
        headers: ["β", "⟨H⟩", "S", "p₀", "Z = Tr e^{−βH}", "Negativity 1|23", "F(ρ_β, ρ₁)"],
        rows: [
          ["0", "0.0000", "2.0794", "0.1250", "8.000", "0", "0.4085"],
          ["0.25", "−1.3967", "1.9044", "0.2849", "9.522", "0", "0.6808"],
          ["0.5", "−2.5374", "1.4865", "0.4681", "15.72", "0.1003", "0.8875"],
          ["1", "−3.5256", "0.8006", "0.7160", "75.66", "0.2385", "1.0000"],
          ["2", "−3.8796", "0.3257", "0.9042", "3,245", "0.3014", "0.9239"],
          ["4", "−3.9800", "0.0592", "0.9893", "8.70 × 10⁶", "0.3281", "0.7950"],
        ],
      },
      after: [
        "At β = 0 the entropy is ln 8 = 2.0794 and every level has weight 1/8, as it must. The negativity is exactly zero up to β ≈ 0.321 for the cut between qubit 1 and the rest, and up to β ≈ 0.326 for the cut between qubit 3 and the rest; above that the Gibbs state is provably entangled. The last column shows how sharply the state changes with temperature: halving or doubling β from 1 lowers the fidelity to 0.89 or 0.92.",
      ],
    },
    {
      heading: "A Davies sampler for the chain, built and checked",
      body: [
        "The sampler uses nine jump operators, X, Y and Z on each qubit, and the Metropolis rate γ(ω) = min(1, e^{−βω}), where ω is the energy increase. Each jump is split over the 57 Bohr frequencies, giving a 64 × 64 superoperator for L. The coherent part is −i[H, ·], which gives zero on σ because σ commutes with H. Two checks were run at β = 0.5, 1 and 2. The largest entry of L(σ) was at most 3.0 × 10⁻¹⁵, so σ is a fixed point to machine precision. For a random complex 8 × 8 matrix X, the KMS identity σ^{1/2}D†(X)σ^{1/2} = D(σ^{1/2}Xσ^{1/2}) held to 5.5 × 10⁻¹⁵, 3.8 × 10⁻¹⁵ and 5.0 × 10⁻¹⁵.",
        "The listing below is the whole construction. Its output gives the spectral gap λ, the smallest non-zero decay rate, at three temperatures.",
      ],
      code: {
        caption: "Davies generator with Metropolis rates for the three-qubit chain. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "P = {\"I\": np.eye(2), \"X\": np.array([[0, 1], [1, 0]]), \"Y\": np.array([[0, -1j], [1j, 0]]), \"Z\": np.diag([1, -1])}",
          "pauli = lambda s: reduce(np.kron, [P[c] for c in s]).astype(complex)",
          "H = sum(pauli(s) for s in [\"XXI\", \"YYI\", \"IXX\", \"IYY\"]) + 0.5 * (pauli(\"ZZI\") + pauli(\"IZZ\"))",
          "H += 0.4 * (pauli(\"ZII\") + pauli(\"IZI\") + pauli(\"IIZ\")) + 0.6 * pauli(\"XII\")",
          "E, V = np.linalg.eigh(H); d = len(E); I = np.eye(d)",
          "jumps = [pauli(\"\".join(c if k == i else \"I\" for k in range(3))) for i in range(3) for c in \"XYZ\"]",
          "def D(L):  # dissipator superoperator, column-stacking convention",
          "    LdL = L.conj().T @ L",
          "    return np.kron(L.conj(), L) - 0.5 * np.kron(I, LdL) - 0.5 * np.kron(LdL.T, I)",
          "def davies(beta):",
          "    nu = E[:, None] - E[None, :]           # nu[j, i] = E_j - E_i",
          "    gen = -1j * (np.kron(I, H) - np.kron(H.T, I))",
          "    for A in jumps:",
          "        Ae = V.conj().T @ A @ V",
          "        for w in np.unique(np.round(nu, 9)):",
          "            Aw = V @ np.where(np.abs(nu - w) < 1e-8, Ae, 0) @ V.conj().T",
          "            gen += min(1.0, np.exp(-beta * w)) * D(Aw)",
          "    return gen",
          "for beta in [0.5, 1.0, 2.0]:",
          "    rates = np.sort(-np.linalg.eigvals(davies(beta)).real)",
          "    print(f\"beta = {beta}: spectral gap = {rates[1]:.4f}\")",
        ],
      },
      after: [
        "Output: beta = 0.5: spectral gap = 2.7734 / beta = 1.0: spectral gap = 2.1930 / beta = 2.0: spectral gap = 2.1396 (three printed lines).",
      ],
    },
    {
      heading: "Trace distance against time from the state |111⟩",
      body: [
        "Each run starts from the product state |111⟩, whose energy is −0.2, close to the middle of the spectrum, and applies e^{tL} exactly with a matrix exponential. The trace distance ½‖ρ(t) − σ‖₁ is the largest difference in the probability of any measurement outcome between the evolved state and the Gibbs state. Under KMS detailed balance it obeys ‖ρ(t) − σ‖ ≤ (1/√σ_min) e^{−λt}, where σ_min is the smallest Gibbs eigenvalue, so reaching distance ε takes at most t = (1/λ) ln(1/(ε√σ_min)).",
      ],
      table: {
        caption: "Trace distance ½‖e^{tL}(|111⟩⟨111|) − σ‖₁ for the Davies sampler with Metropolis rates, the first time it drops below 0.01 (time step 0.01), and the bound above. Computed for this page on 25 December 2026.",
        headers: ["β", "Gap λ", "t = 0", "t = 0.5", "t = 1", "t = 2", "t = 4", "First t with distance < 0.01", "Bound, ε = 0.01"],
        rows: [
          ["0.5", "2.7734", "0.9269", "0.1773", "0.0432", "0.0026", "< 0.0001", "1.53", "2.43"],
          ["1", "2.1930", "0.9801", "0.3119", "0.1028", "0.0130", "0.0002", "2.13", "3.79"],
          ["2", "2.1396", "0.9971", "0.4108", "0.1751", "0.0277", "0.0005", "2.53", "5.48"],
        ],
      },
      after: [
        "The bound grows with β mainly through ln(1/√σ_min): 1/√σ_min is 8.56, 40.5 and 1,236 at the three temperatures because the highest level becomes very unlikely. The observed times grow more slowly, from 1.53 to 2.53, since the slowest mode is barely excited by this starting state. At t = 8 the Uhlmann fidelity with σ was 1.000000 at all three temperatures and the energy error was below 3 × 10⁻⁷.",
      ],
    },
    {
      heading: "The spectral gap against β: an easy chain and a ring with a barrier",
      body: [
        "To show what low temperature does, the same construction was applied to a second model: a four-qubit ferromagnetic ring H = −Σ ZᵢZᵢ₊₁ − 0.2 Σ Xᵢ − 0.05 Σ Zᵢ, with X, Y and Z on each site as jumps (twelve in all) and Metropolis rates. Its two lowest levels, −4.2391 and −3.8412, are the two magnetised wells: the ground state has weight 0.9904 on |0000⟩ and the next state has weight 0.9894 on |1111⟩. The next level is −0.5684, so leaving the upper well by single-site moves means climbing about 3.27.",
      ],
      table: {
        caption: "Spectral gap of the Davies generator against inverse temperature. Chain: the three-qubit model of this page with Metropolis or Glauber rates. Ring: the four-qubit ferromagnetic model with Metropolis rates. Computed for this page on 25 December 2026.",
        headers: ["β", "Chain, Metropolis", "Chain, Glauber", "Ring, Metropolis"],
        rows: [
          ["0", "5.8828", "2.9414", "6.562"],
          ["0.25", "4.0052", "2.9342", "2.680"],
          ["0.5", "2.7734", "2.3446", "1.011"],
          ["1", "2.1930", "1.9888", "0.1437"],
          ["2", "2.1396", "1.9231", "3.229 × 10⁻³"],
          ["3", "2.0905", "1.9142", "1.722 × 10⁻⁴"],
          ["4", "2.0502", "1.8978", "9.077 × 10⁻⁵"],
          ["6", "2.0311", "1.8567", "8.048 × 10⁻⁵"],
        ],
      },
      after: [
        "For the chain, the gap settles near 2 because every excited level can relax downhill to the ground state at rate of order one; Glauber rates are half of Metropolis rates at ω = 0, which explains the factor of two at β = 0. For the ring the gap falls by 44.5 between β = 1 and 2 and by 18.8 between β = 2 and 3, the signature of thermally activated escape over a barrier. It then levels off: at β = 10 it is 7.51 × 10⁻⁵. The plateau matches the summed squared matrix element Σ|⟨E₀|A|E₁⟩|² = 7.37 × 10⁻⁵ of the jumps between the two wells, a direct downhill transition that is weak because the transverse field of 0.2 connects the two wells only at high order. At β = 4 the ring needs about 23,000 times longer than the chain to converge, with only one more qubit.",
      ],
    },
    {
      heading: "Finite energy resolution: Gaussian filters and the fixed-point error",
      body: [
        "Chen, Kastoryano, Brandão and Gilyén replace the exact split by a smooth one: the jump for energy change ω weights each matrix element ⟨E_j|A|E_i⟩ by a filter of the energy difference, which can be implemented by an operator Fourier transform over Hamiltonian simulation of finite duration. Their 2023 abstract describes a framework of non-asymptotic secular approximation and approximate detailed balance, with costs that depend provably on temperature, accuracy and the mixing time or spectral gap. The cost of finer resolution is longer Hamiltonian simulation, of order 1/σ for width σ.",
        "This page tested a simplified version on the three-qubit chain: each matrix element is multiplied by f(ν − ω) = (2πσ²)^{−1/4} exp(−(ν − ω)²/(4σ²)), where ν is the element’s true energy change, the result is integrated over ω on a grid of spacing σ/8 with the Metropolis rate, and the coherent part is H alone. This is not the authors’ algorithm, which treats the coherent part more carefully; it isolates the effect of the blur. The fixed point of the resulting Lindbladian was found as its null vector and compared with σ.",
      ],
      table: {
        caption: "Trace distance between the fixed point of the Gaussian-filtered Lindbladian and the true Gibbs state, and the energy error at β = 1. Simplified construction described above; computed for this page on 25 December 2026.",
        headers: ["Filter width σ", "Simulation time scale 1/σ", "Distance, β = 0.5", "Distance, β = 1", "Distance, β = 2", "Energy error, β = 1"],
        rows: [
          ["1.0", "1", "0.0286", "0.0798", "0.1430", "+0.1956"],
          ["0.5", "2", "0.0085", "0.0263", "0.0496", "+0.0533"],
          ["0.25", "4", "0.0022", "0.0066", "0.0115", "+0.0131"],
          ["0.1", "10", "0.0003", "0.0011", "0.0018", "+0.0021"],
          ["0.05", "20", "0.0001", "0.0003", "0.0004", "+0.0005"],
        ],
      },
      after: [
        "Each halving of σ cut the error by a factor of three to four, close to σ² scaling, and the error grows with β, consistent with a blurred rate overestimating uphill moves most when they are strongly suppressed. The energy error is always positive: the blurred sampler runs slightly hot. Chen, Kastoryano and Gilyén’s November 2023 construction removes this error altogether; their abstract describes a Lindbladian with exact detailed balance for arbitrary non-commuting Hamiltonians, presented as a continuous-time analogue of Metropolis–Hastings, needing Hamiltonian simulation time roughly proportional to the mixing time times β up to polylogarithmic factors. Ding, Li and Lin state that the energy resolution in that construction depends only logarithmically on precision and mixing time, and their own family achieves comparable cost with a finite set of jump operators, as few as one, and a simpler error analysis.",
      ],
    },
    {
      heading: "High temperature: rapid mixing and unentangled Gibbs states",
      body: [
        "Rouzé, Stilck França and Alhambra (arXiv:2403.12691, March 2024) analysed a recently proposed efficiently implementable dissipative evolution and proved that, at high enough temperature, it converges to the Gibbs state in time polynomial in system size for any Hamiltonian obeying a Lieb–Robinson bound, which includes local lattice Hamiltonians. Their abstract says the proof maps the generator to a Hamiltonian and relates its convergence to the infinite-temperature limit, and that the purifications (thermal-field-double states) can then be prepared adiabatically.",
        "Bakshi, Liu, Moitra and Tang (arXiv:2403.16850, March 2024) approached the same regime from the other side. For a local Hamiltonian on a graph of maximum degree d they prove the Gibbs state is a classical mixture of product states whenever β < 1/(cd), for a constant c, and that for β < 1/(cd²) a state within ε of it in trace distance can be prepared by a depth-one quantum circuit after poly(n, 1/ε) classical work. Above that temperature there is no entanglement to exploit, and sampling is easy in the classical sense too.",
        "The three-qubit chain gives a small illustration but not a test of either theorem. Its Gibbs state has zero negativity up to β ≈ 0.32, consistent with an unentangled high-temperature phase, but zero negativity does not prove separability for a qubit paired with a four-dimensional system, and the constant c is not given in the abstract, so no threshold can be compared. What the example does show is that the Davies gap is largest, 5.88, at β = 0 and falls fastest as β rises from 0 to 1, the range the high-temperature proofs cover.",
      ],
    },
    {
      heading: "Low temperature: hardness results and where quantum samplers might help",
      body: [
        "The same 2024 paper by Rouzé, Stilck França and Alhambra shows that implementing the dissipative evolution for inverse temperatures polynomial in system size is computationally equivalent to polynomial-time quantum computation, using a zero-temperature perturbation and circuit-to-Hamiltonian mappings of the kind used for adiabatic universality. That is evidence that no classical algorithm can simulate these samplers at low temperature, under the standard assumption that quantum computers are not classically simulable. It is not a proof that the sampler mixes fast for models of physical interest. Closer still to zero temperature the Gibbs state approaches the ground state, and estimating ground-state energies of local Hamiltonians is QMA-complete, as the site’s Quantum Complexity Theory lesson explains, so worst-case efficiency is not expected.",
      ],
      table: {
        caption: "What is known in each temperature range, as stated in the abstracts opened for this page.",
        headers: ["Regime", "Quantum result", "Classical position", "Source"],
        rows: [
          ["Any β, purified filtering", "Cost nearly linear in √(Nβ/Z), polylog in 1/ε", "Exact diagonalisation, exponential in n", "Chowdhury and Somma, 2016"],
          ["Any β, universal bound", "Thermalisation time ≤ D^α, α < 1/2", "Exponential in n", "Poulin and Wocjan, 2009"],
          ["β < 1/(cd²), degree-d graphs", "Depth-one circuit plus poly(n, 1/ε) classical work", "Gibbs state is a mixture of product states", "Bakshi, Liu, Moitra and Tang, 2024"],
          ["High temperature, Lieb–Robinson Hamiltonians", "Mixing in time polynomial in n", "Also easy above the separability threshold", "Rouzé, Stilck França and Alhambra, 2024"],
          ["β polynomial in n", "Dynamics equivalent to polynomial-time quantum computation", "Believed hard to simulate", "Rouzé, Stilck França and Alhambra, 2024"],
          ["Any β, exact sampler", "Simulation time ∝ mixing time × β, up to polylog", "Classical Monte Carlo only for sign-free models", "Chen, Kastoryano and Gilyén, 2023"],
        ],
      },
      after: [
        "The open question is the middle range: temperatures low enough that the state is entangled and classical methods struggle, yet high enough that a Lindbladian sampler still mixes in polynomial time. Proving gap bounds there for a two-dimensional model with a sign problem would be the clearest sign of usefulness. The ring example above shows the other risk: a metastable well can make the gap tiny even for four qubits, and real materials with glassy or frustrated landscapes will have many such wells.",
      ],
    },
    {
      heading: "Hardware tests so far and how to read a Gibbs-sampling claim",
      body: [
        "Shtanko and Movassagh (IBM Quantum; posted to arXiv in December 2021) proposed thermal-state algorithms that couple the system to ancillas which are repeatedly reset, and ran two small tests on IBM’s seven-qubit ibm_casablanca device. One used one system qubit and one ancilla with H = Z₁, a coupling λ = 0.1 in the first cycle decreasing linearly with cycle number, and 150 random circuit configurations of 8,192 shots each. The other used two system qubits and three ancillas with H = X₁X₂ − Z₁ − Z₂ and 100 configurations of 8,192 shots. The paper reports the hardware results as histograms compared with theory, without fidelity values in the text.",
        "Robertson, Consiglio, Stevens, Doucet, Apollaro and Deffner (arXiv, March 2026) prepared variational Gibbs states of the transverse-field Ising model on IonQ trapped-ion computers, with parameters trained by classical simulation and fidelity estimated by state tomography. They report that fidelity falls, non-monotonically, as β rises and as the system grows, and attribute an effective temperature increase to hardware noise, which they call digital heating. Neither experiment ran a KMS-detailed-balanced sampler of the 2023–2024 kind, and neither reached a size that classical exact diagonalisation cannot handle in seconds.",
      ],
      bullets: [
        "Which method: a Lindbladian sampler with stated detailed balance, a purified QSVT filter, quantum Metropolis, imaginary-time evolution or a variational ansatz? Only the first two have accuracy guarantees.",
        "What temperature, in units of the couplings? Results above the separability threshold of Bakshi and colleagues say little about quantum advantage.",
        "Is a gap or mixing time stated or bounded? A fixed point alone, as the Davies and filtered examples above show, says nothing about run time.",
        "How was thermality checked: tomography, energy only, or histograms? Energy can match while the state is wrong.",
        "How big was the system, and could exact diagonalisation (about 10 qubits in this page’s scripts, in seconds) or a tensor network have done the same?",
        "Is a resource estimate a paper’s analysis or a company’s claim, and does it include the operator Fourier transform and the coherent correction?",
      ],
    },
  ],
  refs: [
    { title: "Quantum Thermal State Preparation", url: "https://arxiv.org/abs/2303.18224", publisher: "arXiv (Chen, Kastoryano, Brandão, Gilyén), 2023", note: "Opened 25 December 2026. Abstract page: submitted 31 March 2023, revised November 2023, 79 pages; continuous-time Gibbs samplers simulating Lindbladians, earlier problems tied to energy–time uncertainty, provable dependence on temperature, accuracy and mixing time, thermal-field-double preparation with a quantum walk speedup, non-asymptotic secular approximation and approximate detailed balance." },
    { title: "An efficient and exact noncommutative quantum Gibbs sampler", url: "https://arxiv.org/abs/2311.09207", publisher: "arXiv (Chen, Kastoryano, Gilyén), 2023", note: "Opened 25 December 2026. Abstract page: submitted 15 November 2023; exact detailed balance for arbitrary non-commuting Hamiltonians, continuous-time Metropolis–Hastings analogue, Hamiltonian simulation time about mixing time × β up to polylog factors, quasi-local jumps of radius about β on lattices, frustration-free parent Hamiltonians and an adiabatic path to the thermal field double." },
    { title: "Efficient quantum Gibbs samplers with Kubo–Martin–Schwinger detailed balance condition", url: "https://arxiv.org/abs/2404.05998", publisher: "arXiv (Ding, Li, Lin), 2024", note: "Opened 25 December 2026. Abstract page: submitted 9 April 2024; KMS detailed balance, Fagnola–Umanità structural characterisation, finite set of jump operators (as few as one), comparable cost with simpler implementation and error analysis, logarithmic energy-resolution dependence of the Chen–Kastoryano–Gilyén sampler, which is a special case." },
    { title: "Efficient thermalization and universal quantum computing with quantum Gibbs samplers", url: "https://arxiv.org/abs/2403.12691", publisher: "arXiv (Rouzé, Stilck França, Alhambra), 2024", note: "Opened 25 December 2026. Abstract page: submitted 19 March 2024; polynomial-time convergence at high temperature for Hamiltonians with a Lieb–Robinson bound, adiabatic preparation of thermofield doubles, equivalence to polynomial-time quantum computation for β polynomial in system size, and the proof techniques named." },
    { title: "High-Temperature Gibbs States are Unentangled and Efficiently Preparable", url: "https://arxiv.org/abs/2403.16850", publisher: "arXiv (Bakshi, Liu, Moitra, Tang), 2024", note: "Opened 25 December 2026. Abstract page: submitted 25 March 2024; separability for β < 1/(cd) on degree-d graphs, preparation within ε by a depth-one circuit and poly(n, 1/ε) classical overhead for β < 1/(cd²)." },
    { title: "Sampling from the thermal quantum Gibbs state and evaluating partition functions with a quantum computer", url: "https://arxiv.org/abs/0905.2199", publisher: "arXiv (Poulin, Wocjan); Physical Review Letters 103, 2009", note: "Opened 25 December 2026. Abstract page: submitted May 2009, DOI 10.1103/PhysRevLett.103.220502; thermalisation-time bound D^α with α < 1/2 proportional to the Helmholtz free-energy density, partition-function algorithm with time proportional to thermalisation time and inverse square of accuracy." },
    { title: "Quantum algorithms for Gibbs sampling and hitting-time estimation", url: "https://arxiv.org/abs/1603.02940", publisher: "arXiv (Chowdhury, Somma), 2016", note: "Opened 25 December 2026. Abstract page: submitted 9 March 2016; Gibbs state preparation in time nearly linear in √(Nβ/Z), polynomial in log(1/ε), exponential improvement in precision and quadratic in β over earlier quantum methods, built from Hamiltonian simulation, spectral gap amplification and linear-system solvers." },
    { title: "Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics", url: "https://arxiv.org/pdf/1806.01838", publisher: "arXiv (Gilyén, Su, Low, Wiebe), 2018", note: "Opened 25 December 2026. Full text (PDF) read through Section 4: the introduction states that similar spectral-transformation ideas prepare Gibbs states, and the table of contents lists Subsection 5.3, Applications: fractional queries and Gibbs sampling; Section 5.3 itself was beyond the portion read, so no cost formula is taken from it." },
    { title: "Preparing thermal states on noiseless and noisy programmable quantum processors", url: "https://arxiv.org/pdf/2112.14688", publisher: "arXiv (Shtanko, Movassagh; IBM Quantum)", note: "Opened 25 December 2026. Full text (PDF): hardware runs on IBM’s seven-qubit ibm_casablanca, one system qubit plus one ancilla with H = Z₁ (λ = 0.1, 150 configurations × 8,192 samples) and two system qubits plus three ancillas with H = X₁X₂ − Z₁ − Z₂ (100 configurations × 8,192 samples); results shown as histograms with no fidelity numbers in the text." },
    { title: "Variational Gibbs State Preparation on Trapped-Ion Devices", url: "https://arxiv.org/abs/2603.03801v1", publisher: "arXiv (Robertson, Consiglio, Stevens, Doucet, Apollaro, Deffner), 2026", note: "Opened 25 December 2026. Abstract page: submitted 4 March 2026; variational transverse-field Ising Gibbs states on IonQ trapped-ion computers, classical training, tomography, fidelity falling non-monotonically with β and with size, effective heating attributed to hardware noise. The abstract gives no qubit counts or fidelity values." },
  ],
};
