import type { DeepProfile } from "../deepTypes";

export const omalleyScalableMolecularEnergies2016Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim, stated exactly",
      body: [
        "The paper makes three claims that are easy to blur together. First, it computes the potential energy curve of H₂ on superconducting qubits with gate sequences derived from Hamiltonian coefficients that a classical computer can produce efficiently, instead of from a classically exponentiated matrix. Second, the variational quantum eigensolver with a one-parameter unitary coupled cluster state reproduces the dissociation energy to within chemical accuracy of the exact answer in the same basis. Third, comparing the variational run with a Trotterised phase estimation run on the same kind of hardware, the variational method proves more tolerant of certain systematic errors.",
        "None of these is a claim of speed or of classical intractability. The authors are explicit that phase estimation has the better asymptotic scaling with precision, and that the classical intractability of unitary coupled cluster for big molecules is a belief rather than something this experiment tests. The word scalable in the title refers to how the circuits were produced, not to the size of the experiment.",
        "The device numbers the paper gives make the trade-off concrete. For the two qubits used in the variational run it lists energy relaxation times T₁ of 62.8 and 21.4 μs and dephasing times T₂* of 1.1 and 1.9 μs, single-qubit gates of 25 ns and controlled-Z gates of 55 ns, with a nearest-neighbour coupling of 30 MHz. If every gate of one variational sequence ran one after another, it would take 11 × 25 + 2 × 55 = 385 ns, computed for this page as an upper bound. The single-qubit gates of one phase estimation round alone add up to 51 × 25 = 1,275 ns, already longer than the 0.8 to 1.6 μs T₂* values the paper lists for its three phase estimation qubits. That is the coherence problem the variational method was designed to avoid, in numbers.",
      ],
    },
    {
      heading: "Six Pauli terms from Table I, checked",
      body: [
        "After the Bravyi–Kitaev mapping and the symmetry reduction described in the paper’s Appendix A, the Hamiltonian is H = g₀ + g₁Z₀ + g₂Z₁ + g₃Z₀Z₁ + g₄X₀X₁ + g₅Y₀Y₁, with all six coefficients in hartree and including the repulsion between the two protons in g₀. Table I of the paper lists them at each bond length. The table below copies four rows from the full text and adds three columns computed for this page by diagonalising the 4 × 4 matrix in NumPy.",
        "Two checks make sure the columns were read correctly. At 0.50 Å one of the four eigenvalues comes out as 1.0584 hartree, which is exactly the proton–proton repulsion 1/R at that distance (0.50 Å is 0.9449 bohr, and 1/0.9449 = 1.0584). That eigenvalue belongs to the basis state |00⟩, whose energy g₀ + g₁ + g₂ + g₃ has no electronic part left, consistent with the empty configuration. The same sum at 0.70 Å gives 0.7561 hartree, and 1/R there is 0.7560 (0.70 Å is 1.3228 bohr), so the column order holds across rows.",
      ],
      table: {
        caption: "Hamiltonian coefficients from Table I of O’Malley et al. (2016), full text, in hartree; the last three columns computed for this page. HF energy is the energy of the reference state |01⟩; correlation is the exact ground energy minus the HF energy.",
        headers: ["R (Å)", "g₀", "g₁ (Z₀)", "g₂ (Z₁)", "g₃ (Z₀Z₁)", "g₄ = g₅", "Exact E₀", "HF energy", "Correlation"],
        rows: [
          ["0.50", "0.7381", "0.4325", "−0.7355", "0.6233", "0.0846", "−1.06539", "−1.0532", "−0.0122"],
          ["0.70", "0.2976", "0.3593", "−0.4826", "0.5818", "0.0896", "−1.14496", "−1.1261", "−0.0189"],
          ["1.00", "−0.0172", "0.2779", "−0.2550", "0.5235", "0.0986", "−1.10892", "−1.0736", "−0.0353"],
          ["2.85", "−0.3135", "0.0984", "0.0679", "0.3329", "0.1475", "−0.94297", "−0.6769", "−0.2661"],
        ],
      },
      after: [
        "The correlation column is the part of the energy that the quantum part of the calculation has to supply. Near equilibrium it is small, −0.0189 hartree at 0.70 Å, but that is still about 12 times the 1.6 × 10⁻³ hartree chemical-accuracy threshold, so a run that only prepared the Hartree–Fock state would fail the paper’s test. At 2.85 Å the correlation energy grows to −0.2661 hartree, because a single Hartree–Fock determinant describes two separated atoms badly. The difference between the exact energies at 2.85 and 0.70 Å is 0.2020 hartree; this is not the dissociation energy the paper reports, which uses the minimum of the curve and the separated-atom limit, but it shows the scale of the quantity whose error was (8 ± 5) × 10⁻⁴ hartree.",
      ],
    },
    {
      heading: "Worked example: the one-angle energy landscape at 0.70 Å",
      body: [
        "The trial state is |φ(θ)⟩ = e^(−iθX₀Y₁)|01⟩, where |01⟩ means qubit 0 is in |1⟩ and qubit 1 in |0⟩, the Hartree–Fock state. Applying X₀Y₁ to |01⟩ gives i|10⟩, so the exponential produces cos θ|01⟩ + sin θ|10⟩. The state never leaves the two-dimensional space spanned by |01⟩ and |10⟩, and the Hamiltonian restricted to that space is a 2 × 2 matrix. This was checked against a full 4 × 4 matrix exponential at θ = 0, 0.1, −0.1 and 0.3; the energies agree to six decimals.",
        "Step 1, the diagonal entries. In |01⟩, Z₀ = −1, Z₁ = +1 and Z₀Z₁ = −1, so its energy is A = g₀ − g₁ + g₂ − g₃ = 0.2976 − 0.3593 − 0.4826 − 0.5818 = −1.1261 hartree. In |10⟩ the signs of Z₀ and Z₁ swap, so B = g₀ + g₁ − g₂ − g₃ = 0.5577 hartree. Step 2, the coupling. Both X₀X₁ and Y₀Y₁ swap |01⟩ and |10⟩ with coefficient +1, so the off-diagonal entry is C = g₄ + g₅ = 0.1792 hartree.",
        "Step 3, the landscape. The energy of the trial state is E(θ) = A cos²θ + B sin²θ + C sin 2θ. Writing it as E(θ) = Ē + Δ cos 2θ + C sin 2θ with Ē = (A + B)/2 = −0.2842 and Δ = (A − B)/2 = −0.8419 shows it is a pure sinusoid in 2θ with amplitude r = √(Δ² + C²) = 0.86076. Its minimum is Ē − r = −1.14496 hartree, equal to the exact ground energy in the table, because one angle is enough to reach the exact ground state for this molecule.",
        "Step 4, the best angle. The minimum sits where 2θ points opposite to (Δ, C), giving θ* = −0.10486 rad. The ground state is then 0.9945|01⟩ − 0.1047|10⟩: 98.9% Hartree–Fock and 1.1% doubly excited configuration. That small admixture is worth 0.0189 hartree of correlation energy.",
        "Step 5, the paper’s sweep. A grid of 1,000 angles over [−π, π) has a spacing of 2π/1000 = 0.00628 rad. The best grid point, at 3.03478 rad, is the same state as θ* up to an overall sign (θ and θ + π differ only by a global factor of −1), and lies 0.0020 rad from the exact optimum. Its energy is 6.6 × 10⁻⁶ hartree above the exact minimum, far below the experimental error bars, so the brute-force sweep cost runs but not accuracy.",
      ],
    },
    {
      heading: "Worked example: one calibration error, two very different damages",
      body: [
        "The robustness finding comes down to how an error enters each method. Take three simple coherent errors, the kind that come from a miscalibrated pulse rather than from random noise, and apply them to the 0.70 Å Hamiltonian above. The sizes, in radians, are illustrations chosen for this page.",
        "An over-rotation by δ: the device produces cos(θ + δ)|01⟩ + sin(θ + δ)|10⟩ when asked for angle θ. If the experiment runs the theoretical angle θ*, the energy error is r(1 − cos 2δ) ≈ 2rδ², which is 4.3 × 10⁻³ hartree for δ = 0.05 rad. If the sweep picks the angle, it simply finds θ* − δ and the error vanishes, because the faulty device still produces every member of the trial family. This is the mechanism behind the paper’s jump from 8 × 10⁻⁴ to 1.1 × 10⁻² hartree when the theoretical angles were used.",
        "A stray relative phase φ: the device produces cos θ|01⟩ + e^(iφ) sin θ|10⟩. Now the state leaves the trial family, and the coupling term is reduced to C cos φ. Re-optimising θ cannot undo it; the best reachable energy is Ē − √(Δ² + C² cos²φ), about C²φ²/(2r) above the true minimum. For φ = 0.1 rad that is 1.9 × 10⁻⁴ hartree. The variational principle still helps: the error is second order in φ and the measured energy can only be too high, never too low.",
        "A phase error β on the controlled evolution in phase estimation: if each controlled application of e^(−iHt) carries an extra phase β on the control qubit, phase estimation reads the phase Et + β and reports an energy shifted by β/t. A direct state-vector simulation of the controlled operation with β = 0.05 rad and t = 1 gives an energy of −1.09496 against the true −1.14496 hartree, a shift of exactly 0.0500 hartree. The error is first order in β, has either sign, and no loop exists to correct it.",
      ],
      table: {
        caption: "Energy errors in hartree at R = 0.70 Å, computed for this page with the Table I coefficients. Each phase estimation entry uses a control-phase error of the same size in radians and evolution time t = 1. Chemical accuracy is 1.6 × 10⁻³.",
        headers: ["Coherent error", "Size (rad)", "VQE at theoretical angle", "VQE after re-optimising", "Phase estimation, β = size"],
        rows: [
          ["Over-rotation δ", "0.01", "1.7 × 10⁻⁴", "0", "1.0 × 10⁻²"],
          ["Over-rotation δ", "0.05", "4.3 × 10⁻³", "0", "5.0 × 10⁻²"],
          ["Over-rotation δ", "0.10", "1.7 × 10⁻²", "0", "1.0 × 10⁻¹"],
          ["Relative phase φ", "0.10", "1.9 × 10⁻⁴", "1.9 × 10⁻⁴", "1.0 × 10⁻¹"],
          ["Relative phase φ", "0.20", "7.4 × 10⁻⁴", "7.4 × 10⁻⁴", "2.0 × 10⁻¹"],
          ["Relative phase φ", "0.30", "1.7 × 10⁻³", "1.6 × 10⁻³", "3.0 × 10⁻¹"],
        ],
      },
      code: {
        caption: "The comparison in 19 lines. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "g0, g1, g2, g3, g4, g5 = 0.2976, 0.3593, -0.4826, 0.5818, 0.0896, 0.0896  # Table I, 0.70 Å",
          "A = g0 - g1 + g2 - g3            # energy of |01⟩",
          "B = g0 + g1 - g2 - g3            # energy of |10⟩",
          "C = g4 + g5                      # coupling",
          "def energy(theta):",
          "    return A*np.cos(theta)**2 + B*np.sin(theta)**2 + C*np.sin(2*theta)",
          "E0 = np.linalg.eigvalsh([[A, C], [C, B]])[0]",
          "grid = np.linspace(-np.pi, np.pi, 1000, endpoint=False)",
          "th_best = grid[np.argmin(energy(grid))]",
          "delta = 0.05                     # over-rotation (rad)",
          "fixed = energy(th_best + delta) - E0",
          "reopt = energy(grid + delta).min() - E0",
          "beta, t = 0.05, 1.0              # control-phase error, evolution time",
          "pea = beta / t",
          "print(f\"E0 = {E0:.5f} Ha\")",
          "print(f\"VQE, fixed angle : {fixed:.2e} Ha\")",
          "print(f\"VQE, re-optimised: {reopt:.2e} Ha\")",
          "print(f\"PEA shift        : {pea:.2e} Ha\")",
        ],
      },
      after: [
        "Output: E0 = −1.14496 Ha; VQE, fixed angle: 3.97e-03 Ha; VQE, re-optimised: 8.47e-06 Ha; PEA shift: 5.00e-02 Ha. The fixed-angle figure is a little below the 4.3 × 10⁻³ in the table because the best grid angle already sits 0.002 rad from the exact optimum, and the re-optimised figure is the grid’s own resolution, not a physical error.",
        "The table shows the asymmetry the paper reported. Errors inside the trial family cost the variational method nothing once the angle is re-optimised, errors outside it cost only second-order amounts, and a same-size phase error in phase estimation costs tens of times chemical accuracy. A longer evolution time t would shrink the phase estimation shift, but on real hardware longer evolution also means more gates and more accumulated phase error, which is why the authors tie phase estimation to long coherent sequences.",
      ],
    },
    {
      heading: "Reading an energy one binary digit at a time",
      body: [
        "The phase estimation run used an iterative scheme with one control qubit. Each round measures one binary digit jₖ of the phase, and the paper’s Eq. (8) assembles the energy as E = −(π/t₀) Σ jₖ/2^(k+1). Table I lists t₀ = 0.640 at 0.70 Å. With the exact ground energy −1.14496 hartree the digits to recover are those of 1.14496 × 0.640/π = 0.233249, which in binary is 0.001110111011…, computed for this page.",
        "Keeping only the first b digits, the energy reads −0.9204 hartree with 4 digits, −1.0738 with 6, −1.1313 with 8, −1.1409 with 10 and −1.1445 with 12. The resolution of b digits is (π/t₀)/2^b, and getting it below 1.6 × 10⁻³ hartree takes 12 digits, since π/0.640 = 4.909 and 4.909/2¹² = 1.2 × 10⁻³. Each extra digit doubles the evolution time in its round, which is where phase estimation’s precision advantage and its depth problem both come from.",
        "Each digit was decided by majority vote over 1,000 repetitions, and the arithmetic shows why that works even with a noisy control qubit. If a single shot gives the wrong digit with probability p, the chance that the majority of 1,000 shots is wrong is 8.4 × 10⁻¹¹ for p = 0.40, 7.6 × 10⁻⁴ for p = 0.45 and 0.10 for p = 0.48, computed for this page from the binomial distribution. Majority voting cleans up random errors on the control qubit. It does nothing for a systematic phase error, which shifts every shot the same way and so passes straight through the vote.",
      ],
      table: {
        caption: "Energy error from a first-order Trotter formula at R = 0.70 Å, total time t = 1, terms applied in the order identity, Z₀, Z₁, Z₀Z₁, X₀X₁, Y₀Y₁; computed for this page. The time and ordering are illustrations, not the paper’s settings.",
        headers: ["Trotter steps ρ", "Energy from Trotter evolution (Ha)", "Error (Ha)", "Error ÷ next row"],
        rows: [
          ["1", "−1.14031", "4.65 × 10⁻³", "4.15"],
          ["2", "−1.14384", "1.12 × 10⁻³", "4.06"],
          ["4", "−1.14468", "2.76 × 10⁻⁴", "4.01"],
          ["8", "−1.14489", "6.89 × 10⁻⁵", "4.01"],
          ["16", "−1.14494", "1.72 × 10⁻⁵", "—"],
        ],
      },
      after: [
        "Even in this illustration, one Trotter step misses chemical accuracy by a factor of about three, consistent with the paper’s statement that one step was not enough. The paper says the Trotter error depends linearly on step size; that holds for the error in the evolution operator. For the energy of an exact eigenstate the error here falls by four each time ρ doubles, because the first-order correction, proportional to the commutator of the Z terms with the X₀X₁ and Y₀Y₁ terms, has zero expectation value in that eigenstate (checked numerically to 10⁻¹⁸). This is a property of the eigenvalue estimate, not a correction to the paper.",
      ],
    },
    {
      heading: "Where the 2016 numbers sit among the experiments that followed",
      body: [
        "The table lists chemistry experiments that cite or extend this work, with what each source reports. Qubit counts and outcomes are the authors’ reported values from the pages opened for this summary; where an abstract does not state a number, the table says so rather than fill it in.",
      ],
      table: {
        caption: "Selected variational and phase estimation chemistry experiments, as reported by their authors.",
        headers: ["Year", "Authors", "Platform", "Qubits", "Molecules", "Reported outcome"],
        rows: [
          ["2014", "Peruzzo et al.", "Photonic processor", "Not stated in the abstract", "HeH⁺", "Ground-state energy within chemical accuracy; first VQE"],
          ["2016", "O’Malley et al.", "Superconducting Xmon", "2 (VQE), 3 (phase estimation)", "H₂", "VQE error (8 ± 5) × 10⁻⁴ Ha; phase estimation (1 ± 1) × 10⁻² Ha"],
          ["2017", "Kandala et al.", "Superconducting", "Up to 6", "Molecules up to BeH₂, plus a magnetism model", "Hamiltonians with over 100 Pauli terms; data matched a noisy-device model"],
          ["2018", "Colless et al.", "Superconducting", "Not stated in the abstract", "H₂", "Full spectrum near chemical accuracy with a quantum subspace expansion"],
          ["2018", "Hempel et al.", "Trapped ions", "2 or 4 (H₂), 3 (LiH)", "H₂, LiH", "Studied noise rather than chemical accuracy; at least 15,000 repetitions per measurement estimated for H₂"],
          ["2020", "Arute et al.", "Superconducting", "Up to 12", "H₆ to H₁₂ chains, diazene", "Hartree–Fock with 78 two-qubit and 114 one-qubit gates; N-representability error mitigation"],
        ],
      },
      after: [
        "Two trends stand out. Qubit counts grew from 2 to 12 in four years, but the 2020 experiment prepared Hartree–Fock states, which classical computers find easy, and its authors describe the runs as benchmarks of hardware performance; the correlated part of the energy, which the O’Malley run did capture for H₂, was not the target. And every entry is a benchmark of hardware and method, not a chemistry result that a classical computer could not reproduce.",
      ],
    },
    {
      heading: "What the paper is often said to show, and what it does show",
      body: [
        "Because it is cited so often in arguments for near-term quantum chemistry, the paper is regularly summarised in ways its text does not support. The corrections below are drawn from the paper’s own wording and from the calculation above.",
      ],
      bullets: [
        "Said: VQE is robust to noise. Shown: VQE was robust to certain errors, mainly systematic control errors that the angle sweep could compensate. Decoherence and errors outside the trial family still bias the energy upward.",
        "Said: phase estimation does not work on hardware. Shown: phase estimation with a single Trotter step and three qubits on 2015 hardware missed chemical accuracy. The authors themselves say it has better asymptotic precision scaling.",
        "Said: this was the first quantum chemistry on a quantum computer. Shown: photonic, NMR, nitrogen-vacancy and ion-trap demonstrations came earlier; the authors’ claim is the first without exponentially costly precompilation.",
        "Said: chemical accuracy means the computed energies match real hydrogen. Shown: errors are measured against exact diagonalisation in the STO-6G basis. The error from using such a small basis is a separate question the paper does not address.",
        "Said: the classical optimiser found the minimum. Shown: there was no optimiser in the loop; the experiment swept 1,000 angles and took the lowest point, which only works for one or two parameters.",
      ],
    },
    {
      heading: "Measurement cost and the questions left open",
      body: [
        "The paper does not report how many repetitions each energy took, but the Table I coefficients let us estimate it. In the exact ground state at 0.70 Å, the Z₀, Z₁ and Z₀Z₁ terms can be measured together and have a combined variance of 0.0307 hartree², while X₀X₁ and Y₀Y₁ each need their own setting and have variance 0.0077 hartree². To bring the standard error of the energy down to 1.6 × 10⁻³ hartree with equal shots per setting takes about 18,000 shots per setting, or 54,000 in all, for one angle at one bond length, computed for this page. Hempel and coauthors reached a similar order of magnitude for their trapped-ion H₂, at least 15,000 repetitions per measurement. A 1,000-angle sweep at that precision would need tens of millions of shots per bond length, one reason later experiments replaced sweeps with optimisers.",
        "Three questions the paper raised are still open in 2026. Whether a classical optimiser can find the experimentally best parameters when there are hundreds of them, given shot noise and flat landscapes, is the subject of a large literature on barren plateaus and optimiser design. Whether variational methods will beat classical chemistry on any useful molecule is unresolved; the 2022 review by Tilly and coauthors argues that large constant factors in measurement and optimisation may prevent it. And the robustness result, which is strongest for errors the ansatz can undo, says little about decoherence, which grows with circuit size.",
        "What the paper settled is narrower and has held up: a variational outer loop does absorb systematic control errors that act within the trial family, and the measured energy stays above the true one, as the variational principle guarantees. Later error-mitigation methods, including the N-representability corrections in the 2020 Hartree–Fock experiment, can be read as attempts to deal with the errors that the outer loop alone cannot remove.",
      ],
    },
  ],
  refs: [
    { title: "Scalable Quantum Simulation of Molecular Energies (abstract page)", url: "https://arxiv.org/abs/1512.06860", publisher: "arXiv (O’Malley et al.; DOI 10.1103/PhysRevX.6.031007)", note: "Opened 29 December 2026. Checked the title, the 30-author list from O’Malley to Martinis, submission on 21 December 2015 and version 2 of 4 February 2017, the DOI, and the abstract’s claims: no exponentially costly precompilation, UCC with VQE reaching chemical accuracy for the dissociation energy, phase estimation run alongside, and VQE robust to certain errors." },
    { title: "Scalable Quantum Simulation of Molecular Energies (full text)", url: "https://arxiv.org/pdf/1512.06860", publisher: "arXiv (O’Malley et al.)", note: "Opened 29 December 2026. Read the full text: Eq. (1) and Appendix A for the six-term Hamiltonian, Eq. (3) for the ansatz, 11 single-qubit and two CZ gates for VQE, the 1,000-angle sweep, (8 ± 5) × 10⁻⁴ Ha and 1.1 × 10⁻² Ha, phase estimation on three qubits with one Trotter step, majority vote over 1,000 runs, Eq. (8), at least 51 single-qubit and 14 two-qubit gates, (1 ± 1) × 10⁻² Ha, device coherence and gate times, affiliations, and Table I rows at 0.50, 0.70, 1.00 and 2.85 Å." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al.; Nature Communications 5, 4213, 2014)", note: "Opened 29 December 2026. Abstract page: checked the authors, the photonic processor, the HeH⁺ ground-state energy within chemical accuracy, and the motivation of relaxing phase estimation’s coherence demands." },
    { title: "The theory of variational hybrid quantum-classical algorithms", url: "https://arxiv.org/abs/1509.04279", publisher: "arXiv (McClean, Romero, Babbush, Aspuru-Guzik; DOI 10.1088/1367-2630/18/2/023023)", note: "Opened 29 December 2026. Abstract page: checked submission in September 2015, quantum variational error suppression on pre-threshold devices, the treatment of Hamiltonian averaging cost, and the link of unitary coupled cluster to gate sets." },
    { title: "Hardware-efficient Variational Quantum Eigensolver for Small Molecules and Quantum Magnets", url: "https://arxiv.org/abs/1704.05018", publisher: "arXiv (Kandala et al.; DOI 10.1038/nature23879)", note: "Opened 29 December 2026. Abstract page: checked Hamiltonians of up to six qubits and over a hundred Pauli terms, molecules up to BeH₂, a quantum magnetism problem, and agreement with a noisy-device model." },
    { title: "Robust determination of molecular spectra on a quantum processor", url: "https://arxiv.org/abs/1707.06408", publisher: "arXiv (Colless et al.; DOI 10.1103/PhysRevX.8.011021)", note: "Opened 29 December 2026. Abstract page: checked VQE with a quantum subspace expansion for the full H₂ spectrum, reduction of incoherent errors, and results near chemical accuracy; the abstract gives no qubit count." },
    { title: "Quantum chemistry calculations on a trapped-ion quantum simulator", url: "https://arxiv.org/pdf/1803.10238", publisher: "arXiv (Hempel et al.; DOI 10.1103/PhysRevX.8.031022)", note: "Opened 29 December 2026. Opened the abstract page and the full text: checked H₂ on two qubits (Bravyi–Kitaev) and four (Jordan–Wigner), LiH on three, the UCC ansatz, the focus on noise rather than chemical accuracy, and the estimate of at least 15,000 repetitions per measurement for H₂." },
    { title: "Hartree-Fock on a superconducting qubit quantum computer", url: "https://arxiv.org/abs/2004.04174", publisher: "arXiv (Arute et al.; DOI 10.1126/science.abb9811)", note: "Opened 29 December 2026. Abstract page: checked a dozen qubits, 78 two-qubit and 114 one-qubit gates, H₆ to H₁₂ chains and diazene, Givens-rotation circuits and N-representability error mitigation." },
    { title: "Towards Quantum Chemistry on a Quantum Computer", url: "https://arxiv.org/abs/0905.0887", publisher: "arXiv (Lanyon et al.; DOI 10.1038/nchem.483)", note: "Opened 29 December 2026. Abstract page: checked the photonic implementation, H₂ in a minimal basis, the full iterative phase estimation, and other steps handled with classical help that the authors call non-scalable." },
    { title: "Simulated Quantum Computation of Molecular Energies", url: "https://arxiv.org/abs/quant-ph/0604193", publisher: "arXiv (Aspuru-Guzik, Dutoi, Love, Head-Gordon; Science 309, 1704, 2005)", note: "Opened 29 December 2026. Abstract page: checked simulated phase estimation for water and lithium hydride, the recursive scheme shrinking the readout register from about 20 qubits to 4, and polynomial gate scaling." },
    { title: "The Bravyi-Kitaev transformation for quantum computation of electronic structure", url: "https://arxiv.org/abs/1208.5986", publisher: "arXiv (Seeley, Richard, Love; DOI 10.1063/1.4768229)", note: "Opened 29 December 2026. Abstract page: checked O(log n) qubit operations per fermionic operation against O(n) for Jordan–Wigner, and the worked H₂ example in a minimal basis with fewer gates per Trotter step." },
    { title: "The Variational Quantum Eigensolver: a review of methods and best practices", url: "https://arxiv.org/abs/2111.05176", publisher: "arXiv (Tilly et al.; DOI 10.1016/j.physrep.2022.08.003)", note: "Opened 29 December 2026. Abstract page: checked the scope of the review, the warning that large constant factors may stop VQE beating classical methods, and the four open areas: measurement cost, parallelisation, vanishing gradients and optimiser scaling, and noise." },
  ],
};
