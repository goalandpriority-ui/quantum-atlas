import type { DeepProfile } from "../deepTypes";

export const abramsLloydEigenvaluesEigenvectors1999Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim in four parts, and the one assumption under it",
      body: [
        "The letter has no theorem box, so it helps to pull its argument into separate statements that can each be checked against an equation or a footnote. Read that way, it makes four claims, and all four rest on one assumption that the authors state openly in the first column: an approximate eigenvector V_a can be prepared in polynomial time, and its squared overlap with the wanted eigenvector is not exponentially small.",
      ],
      bullets: [
        "Readout (equations 1 to 7). With U_b = e^(−iHt) applied to the system register a number of times set by an index register, followed by a quantum Fourier transform on the index, a measurement returns an estimate of one eigenphase ω_k of U_b.",
        "Odds (text after equation 7). Eigenvalue k comes out with probability |c_k|² = |⟨V_a|φ_k⟩|², so the expected number of trials to see the ground state is about the inverse of that weight.",
        "Eigenvector (same passage). After the measurement the system qubits are left in the eigenvector φ_k, ready to be measured for chosen properties.",
        "Cost (equations 8 to 10 and footnotes 2 and 3). For Hamiltonians built from one-body and two-body terms, U_b can be built from local pieces with polynomial effort, and the total cost is polynomial in system size, in 1/ε and in the inverse weight; footnote 2 puts the operation count at ε⁻² for precision ε.",
      ],
      after: [
        "The exponential speed increase in the title compares this cost with exact diagonalisation, whose memory alone grows as the dimension of the many-body space. It is not a comparison with the approximate classical methods that chemists and physicists run in practice, and the letter does not claim to be.",
      ],
    },
    {
      heading: "Equations 1 to 7 on a three-spin Ising chain",
      body: [
        "The model is an open chain of three spins with the transverse-field Ising Hamiltonian H = −(Z₁Z₂ + Z₂Z₃) − g(X₁ + X₂ + X₃) at g = 1, the point where the coupling and the field are equal. It is an illustration chosen for this page: small enough that every number can be checked, and with a feature real problems share, a low-lying excited state close to the ground state. The lesson on building phase estimation from scratch uses a two-spin exchange model; this one is different so the two pages can be read together.",
        "NumPy’s eigh on the 8 × 8 matrix gives eight energies, symmetric about zero: ±3.493959, ±2.603875, ±1 and ±0.109916. The gap between the ground state and the first excited state is 0.890084. Every eigenstate is also an eigenstate of the spin-flip operator X₁X₂X₃ with value +1 or −1, and the ground state and first excited state have opposite values. That detail decides which trial states work, as the table shows.",
        "To use phase estimation, take U = e^(−iHτ) with τ = π/4. An eigenvalue E becomes the phase φ = −E/8 taken modulo 1, and because every |E| is below 4 the eight phases land in distinct places with no wrap-around. The ground state sits at φ₀ = 0.43674 and the first excited state at φ₁ = 0.32548, a separation of 0.111 in phase.",
        "Three trial states stand in for the V_a of the paper. The ordered guess |000⟩ is the classical ground state of the coupling term alone. The field guess |+++⟩ is the ground state of the field term alone. The mean-field guess is the best product state (cos(θ/2)|0⟩ + sin(θ/2)|1⟩)⊗3; minimising its energy −2cos²θ − 3 sin θ gives sin θ = 3/4, θ = 2.2935 rad, and an energy of −3.125, the role Hartree–Fock plays for molecules.",
      ],
      table: {
        caption: "Spectrum of the three-spin chain at g = 1, phases for U = e^(−iHπ/4), and the weight |⟨E_k|trial⟩|² of each trial state on each eigenstate. Computed for this page with NumPy 2.5.3.",
        headers: ["Energy E_k", "Spin-flip value", "Phase φ_k", "Weight in |000⟩", "Weight in mean-field state", "Weight in |+++⟩"],
        rows: [
          ["−3.493959", "+1", "0.43674", "0.28354", "0.69704", "0.88177"],
          ["−2.603875", "−1", "0.32548", "0.44089", "0.28268", "0"],
          ["−1", "−1", "0.12500", "0", "0", "0"],
          ["−0.109916", "+1", "0.01374", "0.21114", "0.00259", "0.08364"],
          ["+0.109916", "−1", "0.98626", "0.01730", "0.00147", "0"],
          ["+1", "+1", "0.87500", "0", "0", "0"],
          ["+2.603875", "+1", "0.67452", "0.00533", "0.01131", "0.03459"],
          ["+3.493959", "−1", "0.56326", "0.04182", "0.00491", "0"],
        ],
      },
      after: [
        "The ordered guess puts more weight on the first excited state (0.441) than on the ground state (0.284). The mean-field state does better, 0.697, but still leaks 0.283 into the first excited state because it breaks the spin-flip symmetry. The field guess keeps the symmetry, has zero weight on every state with value −1, and reaches 0.882. In the paper’s language these three numbers are |c₀|² for three choices of V_a.",
      ],
    },
    {
      heading: "The paper’s energy argument, given a number",
      body: [
        "Abrams and Lloyd offer one way to know a trial state is good without knowing the ground state: if its average energy lies below the first excited level by a margin that is not exponentially small, it must hold a real piece of the ground state. The bound behind that sentence is one line. Write the average energy as ⟨H⟩ = Σ p_k E_k with weights p_k summing to 1. Every excited energy is at least E₁, so ⟨H⟩ ≥ p₀E₀ + (1 − p₀)E₁, which rearranges to p₀ ≥ (E₁ − ⟨H⟩)/(E₁ − E₀).",
        "For the mean-field state, ⟨H⟩ = −3.125 and the bound gives p₀ ≥ (−2.603875 + 3.125)/0.890084 = 0.5855. The true weight is 0.697, so the bound holds with room to spare. For the field guess, ⟨H⟩ = −3 and the bound gives p₀ ≥ 0.445, against a true weight of 0.882. For the ordered guess, ⟨H⟩ = −2 lies above E₁, and the bound returns a negative number, which says nothing.",
        "Two lessons follow, both computed for this page. First, the argument works as the paper says: a state with energy clearly below E₁ comes with a guaranteed floor on its overlap. Second, energy is a poor way to rank trial states. The mean-field state has the lower energy, −3.125 against −3.0, yet the higher-energy field guess has the larger ground-state weight, 0.882 against 0.697. A variational method that only lowers the energy can therefore pick a worse starting state for phase estimation. The bound also needs E₁, which is usually as unknown as E₀; in practice it is applied with an estimate or a symmetry argument, and the floor is only as good as that estimate.",
      ],
    },
    {
      heading: "Overlap sets the odds, index qubits set the eigenvector",
      body: [
        "Now run the textbook phase-estimation circuit with m index qubits on each trial state, computed exactly from the outcome probabilities rather than sampled. Call a run a hit if the measured index y gives y/2^m within one grid step 1/2^m of φ₀. Two numbers matter: the probability of a hit, and the fidelity of the system register with the true ground state given a hit. The second number is the eigenvector half of the paper’s title.",
        "Trace one case first: the ordered guess |000⟩ with m = 5, so 32 outcomes and an energy grid of 8/32 = 0.25. The ground phase times 32 is 13.98, so outcome 14 is the nearest grid point, and outcome 13 is also within one step. Outcome 14 has probability 0.2866, of which 0.2830 comes from the ground state and 0.0034 from the first excited state. Outcome 13 adds 0.0068, mostly from the first excited state. The hit probability is 0.2934 and the fidelity after a hit is 0.9651. Outcome 14 reads as φ = 0.4375, or E = −3.5, which is 0.006 from the true −3.493959. The next most likely outcomes, 10 and 11 with 0.2414 and 0.1222, read as −2.5 and −2.75 and belong to the first excited state.",
      ],
      table: {
        caption: "Hit probability P (outcome within one grid step of φ₀) and ground-state fidelity F of the system register after a hit, for m index qubits. Energy grid = 8/2^m. Exact outcome distributions computed for this page with NumPy 2.5.3.",
        headers: ["m", "Energy grid", "|000⟩ P", "|000⟩ F", "Mean-field P", "Mean-field F", "|+++⟩ P", "|+++⟩ F"],
        rows: [
          ["2", "2", "0.6962", "0.3750", "0.9027", "0.7111", "0.8193", "0.9911"],
          ["3", "1", "0.5332", "0.4366", "0.7551", "0.7580", "0.7269", "0.9961"],
          ["4", "0.5", "0.3161", "0.8967", "0.7173", "0.9715", "0.8820", "0.9994"],
          ["5", "0.25", "0.2934", "0.9651", "0.7024", "0.9910", "0.8809", "0.9997"],
          ["6", "0.125", "0.2827", "0.9980", "0.6938", "0.9995", "0.8773", "1.0000"],
          ["7", "0.0625", "0.2785", "0.9986", "0.6839", "0.9996", "0.8648", "1.0000"],
          ["8", "0.03125", "0.2648", "0.9996", "0.6508", "0.9999", "0.8233", "1.0000"],
        ],
      },
      after: [
        "At m = 2 and 3 the hit probability looks high because the grid is too coarse to separate φ₀ from φ₁, so first-excited-state runs land in the ground bins too; the fidelity of 0.375 for |000⟩ at m = 2 shows that a hit there is mostly the wrong state. From m = 5 on, the grid step is finer than the 0.111 phase gap and the hit probability settles near the ground-state weight times the chance that a single eigenphase lands within one step, which is at least 8/π² ≈ 0.81 and here usually higher. That is the paper’s |c_k|² rule in numbers. The slow fall at m = 8 is the one-step window shrinking around a phase that is not on the grid.",
        "Footnote 3 of the letter, that the transform must be large enough to separate the frequencies of distinct eigenvectors, is the m = 4 or 5 threshold seen here. Below it, neither the energy nor the eigenvector can be trusted, however good the overlap.",
      ],
      code: {
        caption: "Exact phase-estimation outcome probabilities for the field guess |+++⟩. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "I, X, Z = np.eye(2), np.array([[0., 1], [1, 0]]), np.diag([1., -1])",
          "def op(n, d): return reduce(np.kron, [d.get(i, I) for i in range(n)])",
          "n = 3                                    # open transverse-field Ising chain, g = 1",
          "H = -sum(op(n, {i: Z, i + 1: Z}) for i in range(n - 1)) - sum(op(n, {i: X}) for i in range(n))",
          "E, V = np.linalg.eigh(H)",
          "phase = (-E * (np.pi / 4) / (2 * np.pi)) % 1    # U = exp(-iH·π/4), so φ = −E/8 mod 1",
          "plus = np.full(2**n, 2**(-n / 2))               # trial state |+++⟩",
          "p = (V.T @ plus)**2                              # weights |⟨E_k|trial⟩|²",
          "for m in (3, 5, 7):",
          "    M = 2**m; j = np.arange(M)",
          "    amp = np.array([[np.exp(2j*np.pi*j*(f - y/M)).sum()/M for y in range(M)] for f in phase])",
          "    P = p @ np.abs(amp)**2                       # outcome distribution of the m ancillas",
          "    err = np.abs((j/M - phase[0] + 0.5) % 1 - 0.5)",
          "    hit = err <= 1/M                             # outcomes within one grid step of φ₀",
          "    fid = (p[0] * np.abs(amp[0])**2)[hit].sum() / P[hit].sum()",
          "    print(f\"m={m}: P(ground bins)={P[hit].sum():.4f}  fidelity after={fid:.4f}\")",
          "print(\"ground-state weight p0 =\", round(p[0], 5))",
        ],
      },
    },
    {
      heading: "How the overlap shrinks as the chain grows",
      body: [
        "The output of the listing above was: m=3: P(ground bins)=0.7269, fidelity after=0.9961; m=5: 0.8809 and 0.9997; m=7: 0.8648 and 1.0000; ground-state weight p0 = 0.88177. Those are the |+++⟩ columns of the previous table.",
        "Three spins flatter every trial state. The assumption in the letter is about what happens as the system grows, so repeat the calculation for chains of 2 to 12 spins at g = 1, keeping the same two product-state guesses. The ground state of a 12-spin chain lives in a 4,096-dimensional space, still easy for eigh.",
      ],
      table: {
        caption: "Ground-state weight of two product-state guesses in open Ising chains at g = 1, and the runs needed for a 99% chance of at least one ground-state outcome, ⌈ln 0.01 / ln(1 − p₀)⌉. Exact diagonalisation computed for this page with NumPy 2.5.3 and SciPy 1.18.1.",
        headers: ["Spins N", "Ground energy E₀", "Gap E₁ − E₀", "Weight, mean-field guess", "Weight, |+…+⟩", "Runs for 99%, |+…+⟩"],
        rows: [
          ["2", "−2.236068", "1.23607", "0.94721", "0.94721", "2"],
          ["3", "−3.493959", "0.89008", "0.69704", "0.88177", "3"],
          ["4", "−4.758770", "0.69459", "0.57949", "0.81345", "3"],
          ["5", "−6.026674", "0.56926", "0.50498", "0.74623", "4"],
          ["6", "−7.296230", "0.48215", "0.45140", "0.68196", "5"],
          ["8", "−9.837951", "0.36907", "0.37658", "0.56526", "6"],
          ["10", "−12.381490", "0.29892", "0.32480", "0.46541", "8"],
          ["12", "−14.925971", "0.25116", "0.28572", "0.38152", "10"],
        ],
      },
      after: [
        "The field guess loses about 9.5% of its weight per added spin by the end of the table: the ratio of the 12-spin weight to the 11-spin weight (0.42157) is 0.905. A constant ratio per site is what Lee and co-authors in 2023 call the orthogonality catastrophe: for a system made of L roughly independent pieces, each with local overlap s below 1, the global overlap behaves like s^L and falls exponentially. At 0.905 per spin, a chain of 100 spins would put the weight near 6 × 10⁻⁵ if the trend held, an extrapolation for illustration only. The gap also closes, from 1.236 to 0.251, so more index qubits are needed just to separate φ₀ from φ₁.",
        "Lee and co-authors also stress that this decay is not a law of nature for every system. Better local guesses, or guesses that include the correlations of the true ground state, can keep the weight polynomially large. In their adiabatic state-preparation study, 17 simple mean-field starting states had ground-state weights from about 4 × 10⁻⁹ to 3 × 10⁻², and they report a weight of order 10⁻⁷ for the FeMoco cofactor. At that weight a 99% chance of one ground-state outcome takes about 4.6 × 10⁷ runs (computed for this page).",
      ],
    },
    {
      heading: "The boron budget from 1998, recomputed",
      body: [
        "The letter closes with the one place it puts numbers on a real problem: the ground state of a boron atom, five electrons, treated in full configuration interaction. The table checks each figure in that estimate against simple arithmetic and sets it beside the first detailed fault-tolerant estimate for a chemistry problem, Reiher and co-workers’ 2017 study of the FeMoco cluster, which also uses phase estimation.",
      ],
      table: {
        caption: "Abrams and Lloyd’s boron estimate (paper’s values), the arithmetic behind it (computed for this page), and Reiher et al. 2017 FeMoco figures for structure 1, serial circuit, 0.1 millihartree (authors’ estimates, not measurements).",
        headers: ["Item", "Abrams and Lloyd 1999", "Check", "Reiher et al. 2017, FeMoco"],
        rows: [
          ["Problem size", "5 electrons, 800 functions each", "20 angular × 40 radial = 800", "54 electrons in 54 orbitals (108 spin orbitals)"],
          ["Many-body space", "About 10^15 states", "800^5 = 3.3 × 10^14", "Not stated in this form"],
          ["System qubits", "10 per electron, 50 total", "2^10 = 1024 ≥ 800; 5 × 10 = 50", "One per spin orbital"],
          ["Readout qubits", "6 or 7", "64 or 128 Fourier points", "Phase estimation as outer loop"],
          ["Total logical qubits", "About 60", "50 + 7 + a few scratch", "111"],
          ["Position-grid variant", "About 100", "2 × 30 + 3 × 10 + 10 = 100", "Not used"],
          ["Gate count", "Not given (open problem)", "None", "1.1 × 10^15 T gates per energy"],
          ["Run time", "Not given", "None", "About 130 days at 10 ns per T gate"],
          ["Error correction", "Not included", "None", "About 1.8 × 10^8 physical qubits at 10⁻³ error rate"],
        ],
      },
      after: [
        "Two checks are worth doing by hand. In the position-grid variant each particle gets 30 qubits, 10 per dimension for a 1024 × 1024 × 1024 grid; the two particles touched by a Coulomb step need 60 qubits, the other three are stored more coarsely with 10 each, and 10 more cover the Fourier and work registers, giving 100. Reiher and co-workers’ run time follows from their own gate rate: 1.1 × 10^15 T gates at one per 10 ns is 1.1 × 10^7 seconds, or 127 days, which matches their figure of about 130 days.",
        "The gap between the two columns is the gap the letter left open. Its qubit count is close to the logical-qubit count that later careful work found for a much larger molecule; what it lacked was any idea of the gate count, which turned out to be of order 10^15, and of the error-correction overhead, which multiplies the qubit count by about a million at a physical error rate of 10⁻³. Reiher and co-workers also assumed the exact ground state could be loaded at no cost, which is the same assumption Abrams and Lloyd made, stated more bluntly.",
      ],
    },
    {
      heading: "Footnote 2: precision as ε⁻², and what changed it",
      body: [
        "Footnote 2 is easy to miss and important. Because U_b(t) has the same eigenvectors for every t, one might hope to use a short t and save work. But the Fourier readout needs U_b applied up to M times, that is U(Mt), and the error in each simulated U_b adds up across those applications. The authors conclude that the operation count to reach eigenvalue precision ε scales as ε⁻². This follows from combining the 1/M accuracy of the readout with the O(t²/ε) cost of first-order product-formula simulation that the letter quotes from Lloyd’s 1996 paper.",
        "Later work separated the two costs and brought the scaling down to the Heisenberg limit, cost proportional to 1/ε. Better simulation methods, described on this site’s Trotter–Suzuki and Hamiltonian simulation pages, brought the cost of e^(−iHt) much closer to linear in t, and phase-estimation schemes that use controlled powers U^(2^j), as in Cleve and co-workers’ 1997 circuit, need total evolution time proportional to 1/ε. Lin and Tong in 2021 showed that one ancilla qubit and classical post-processing can reach Heisenberg-limited ground-state energy estimates, with a maximal evolution time of order ε⁻¹ up to logarithmic factors, given a known lower bound on the ground-state weight.",
      ],
      table: {
        caption: "Illustration of the difference between ε⁻² and ε⁻¹ cost scaling, with all constants set to 1. Computed for this page; real costs depend on the Hamiltonian and method.",
        headers: ["Target precision ε", "Cost ∝ ε⁻² (footnote 2)", "Cost ∝ ε⁻¹ (Heisenberg-limited)", "Ratio"],
        rows: [
          ["10⁻²", "10^4", "10^2", "100"],
          ["10⁻³", "10^6", "10^3", "1,000"],
          ["10⁻⁴", "10^8", "10^4", "10,000"],
        ],
      },
      after: [
        "For chemistry, the usual target of chemical accuracy is 1 kcal/mol, about 1.6 × 10⁻³ hartree (computed with 1 hartree = 627.51 kcal/mol), so the ratio between the two scalings is in the hundreds to thousands before any constants enter. The ε⁻² in the letter is a property of the simulation method it assumed, not of the phase-readout idea, which is why later papers keep its structure while discarding its cost estimate.",
      ],
    },
    {
      heading: "Hydrogen on two qubits, 2010: what was and was not tested",
      body: [
        "Eleven years after the letter, two groups ran phase estimation for a molecular energy on hardware. Both chose molecular hydrogen in the minimal STO-3G basis, where the Hamiltonian breaks into blocks no larger than 2 × 2, so one system qubit carries the problem and one control qubit does the readout. Both used iterative phase estimation, which reads the phase a bit or a few bits at a time with one control qubit instead of a full index register.",
      ],
      table: {
        caption: "Phase-estimation and related molecular-energy experiments, with values as reported by each group.",
        headers: ["Year", "Group", "Platform", "Qubits", "System", "Method", "Reported result"],
        rows: [
          ["2010", "Lanyon et al.", "Photonic, polarisation qubits", "2", "H₂, STO-3G, R = 1.3886 a₀", "Iterative phase estimation, 20 rounds, 31 samples per bit", "20 bits; −0.20399 ± 0.00001 hartree"],
          ["2010", "Du et al.", "NMR, ¹³C-labelled chloroform", "2", "H₂, STO-3G, R = 1.4 a.u.", "Adiabatic preparation in 6 steps, then 6 iterations of 3 bits", "17 precise bits; −1.851569 against −1.8516 hartree"],
          ["2016", "O’Malley et al.", "Superconducting qubits", "Not stated in the abstract", "H₂ across dissociation", "Trotterised phase estimation compared with UCC-VQE", "VQE within chemical accuracy (authors’ claim)"],
        ],
      },
      after: [
        "The numbers need care. Lanyon and co-workers state the precision as 2⁻²⁰ × 2π hartree, which is 6.0 × 10⁻⁶ (computed), and they prepared the register in an eigenstate computed classically in advance; their appendix says the method stays robust for input fidelity of about 0.5 or more. Du and co-workers report −1.851569 against a theoretical −1.8516; adding the nuclear repulsion 1/1.4 gives about −1.1373 hartree (computed for this page), so their figure is the electronic energy alone. They are also one of the few early runs to include the state-preparation step the letter worried about, with an adiabatic path whose fidelity they report as about 98.9%.",
        "What these runs did not test is everything that made the letter interesting: a Hamiltonian too large to diagonalise classically, a trial state with an unknown overlap, and a simulated U_b whose error grows with the number of applications. Du and co-workers note that the imperfect simulation of U limited how many bits they could extract, a small-scale version of footnote 2.",
      ],
    },
    {
      heading: "Four ways the letter is misquoted",
      body: [
        "The paper is short and widely cited, and its title says more than its text. Four readings come up often enough to correct.",
      ],
      bullets: [
        "“Abrams and Lloyd invented phase estimation.” They did not claim to. The letter cites Cleve, Ekert, Macchiavello and Mosca for estimating eigenvalues of unitary operators; Kitaev’s 1995 preprint had the idea first. Their step was to apply it to the evolution operator of a physical Hamiltonian and cost that application.",
        "“It proves an exponential speed-up for chemistry.” The speed-up is relative to exact diagonalisation and holds only if a trial state with non-negligible overlap can be prepared efficiently. The letter states that condition; it does not prove that it holds for any class of molecules.",
        "“A 100-qubit machine would do it.” The 50 to 100 qubits are error-free logical qubits with no gate count attached. The paper lists gate counts and errors as open problems.",
        "“Phase estimation returns the ground state.” It returns a random eigenvalue, with probability equal to the trial state’s weight on that eigenvector. In the worked example above, the ordered guess |000⟩ returns the first excited energy more often than the ground energy.",
      ],
    },
    {
      heading: "What the letter left open, and where each question stands",
      body: [
        "The closing paragraph names two jobs for later work: count the quantum logic gates needed for an interesting problem, and analyse the effect of errors and of error-correcting codes in this setting. Both have since been done in detail for specific molecules. Reiher and co-workers in 2017 gave gate counts and error-correction overheads for FeMoco, and many later papers have lowered those counts; their 2017 table already shows how strongly the answer depends on the assumed physical error rate, from about 2 × 10^5 to 1.8 × 10^8 physical qubits for the same calculation.",
        "The question the letter did not list as open, because it was stated as an assumption, has turned out to be the hardest. Lee and co-authors’ 2023 analysis concluded that evidence for an exponential quantum advantage across chemical space has yet to be found, and that heuristics are needed for efficient ground-state preparation. That conclusion does not rule out useful quantum chemistry or polynomial speed-ups, and the authors say so. It does mean that the word “exponential” in the 1999 title describes a conditional result.",
        "The McArdle, Endo, Aspuru-Guzik, Benjamin and Yuan review in Reviews of Modern Physics (2020) is a good place to see how both paths grew from this letter: phase estimation for fault-tolerant machines, and variational methods for the noisy machines of the near term.",
      ],
    },
  ],
  refs: [
    {
      title: "A quantum algorithm providing exponential speed increase for finding eigenvalues and eigenvectors (Abrams, Lloyd)",
      url: "https://arxiv.org/abs/quant-ph/9807070",
      publisher: "arXiv (published in Physical Review Letters 83, 5162, DOI 10.1103/PhysRevLett.83.5162)",
      note: "Opened 29 December 2026. Checked the title, the two authors, the submission date of 24 July 1998, the DOI and the abstract’s 50 to 100 qubit estimate. The full text at arxiv.org/pdf/quant-ph/9807070 was also opened: checked the m + l + w register layout, the flag-qubit loop over i from 1 to M, the |c_k|² outcome probability, the 1/M accuracy, footnotes 2 (ε⁻²) and 3 (6 or 7 index qubits), the O(t²/ε) citation of Lloyd 1996, the energy argument for trial states, the boron estimate (20 × 40 functions, 800^5 states, 50, 60 and 100 qubits), the open problems and the MIT affiliations.",
    },
    {
      title: "Simulation of many-body Fermi systems on a universal quantum computer (Abrams, Lloyd)",
      url: "https://arxiv.org/abs/quant-ph/9703054",
      publisher: "arXiv (Physical Review Letters 79, 2586, 1997)",
      note: "Opened 29 December 2026. Checked the submission date of 28 March 1997, the journal reference PRL 79, 2586–2589, and the abstract: first- and second-quantised simulation of fermions, an efficient antisymmetrisation procedure and a Hubbard-model example.",
    },
    {
      title: "Quantum measurements and the Abelian Stabilizer Problem (Kitaev)",
      url: "https://arxiv.org/abs/quant-ph/9511026",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the submission date of 20 November 1995 and the abstract: a procedure for measuring an eigenvalue of a unitary operator, used for the Abelian stabilizer problem.",
    },
    {
      title: "Quantum Algorithms Revisited (Cleve, Ekert, Macchiavello, Mosca)",
      url: "https://arxiv.org/abs/quant-ph/9708016",
      publisher: "arXiv (DOI 10.1098/rspa.1998.0164)",
      note: "Opened 29 December 2026. Checked the submission date of 8 August 1997, the DOI and the abstract relating known quantum algorithms to phase estimation; this is the paper Abrams and Lloyd cite for eigenvalues of unitary operators.",
    },
    {
      title: "Simulated Quantum Computation of Molecular Energies (Aspuru-Guzik, Dutoi, Love, Head-Gordon)",
      url: "https://arxiv.org/abs/quant-ph/0604193",
      publisher: "arXiv (Science 309, 1704, 2005; DOI 10.1126/science.1113479)",
      note: "Opened 29 December 2026. Checked the journal reference, the DOI and the abstract: water and lithium hydride simulated, recursive phase estimation cutting the readout register from about 20 qubits to 4, adiabatic state preparation shown on stretched hydrogen.",
    },
    {
      title: "Towards Quantum Chemistry on a Quantum Computer (Lanyon and co-workers)",
      url: "https://arxiv.org/abs/0905.0887",
      publisher: "arXiv (DOI 10.1038/nchem.483)",
      note: "Opened 29 December 2026. Checked the 12 authors, the DOI and the abstract (hydrogen in a minimal basis, iterative phase estimation, photonic). The full text at arxiv.org/pdf/0905.0887 was also opened: checked the two photonic qubits, the 20 bits, the reported −0.20399 ± 0.00001 hartree at R = 1.3886 a₀, the 2⁻²⁰ × 2π precision, n = 31 samples per bit, the 2 × 2 Hamiltonian blocks and the robustness for input fidelity of about 0.5.",
    },
    {
      title: "Implementation of a Quantum-simulation Algorithm of Calculating Molecular Ground-state Energy on an NMR Quantum Computer (Du, Xu, Peng, Wang, Wu, Lu)",
      url: "https://arxiv.org/abs/0907.3642v1",
      publisher: "arXiv (Physical Review Letters 104, 030502, 2010)",
      note: "Opened 29 December 2026. Checked the authors, the submission date of 21 July 2009 and the abstract’s 17 precise bits. The full text at arxiv.org/pdf/0907.3642 was also opened: checked the ¹³C and ¹H qubits in labelled chloroform, R = 1.4 a.u., adiabatic preparation in 6 steps over 5.4 ms with fidelity about 98.9%, −1.851569 against −1.8516, and 3 bits per iteration. The APS DOI link for PRL 104, 030502 was also opened and shows a synopsis dated 25 January 2010 with receipt on 28 July 2009.",
    },
    {
      title: "Scalable Quantum Simulation of Molecular Energies (O’Malley and co-workers)",
      url: "https://arxiv.org/abs/1512.06860",
      publisher: "arXiv (DOI 10.1103/PhysRevX.6.031007)",
      note: "Opened 29 December 2026. Checked the 30-author list led by O’Malley, the DOI and the abstract: superconducting qubits, hydrogen energy surface, Trotterised phase estimation compared with UCC run as VQE, and the claim that VQE reached chemical accuracy.",
    },
    {
      title: "Elucidating Reaction Mechanisms on Quantum Computers (Reiher, Wiebe, Svore, Wecker, Troyer)",
      url: "https://arxiv.org/abs/1605.03590",
      publisher: "arXiv (DOI 10.1073/pnas.1619152114)",
      note: "Opened 29 December 2026. Checked the authors, the DOI and the abstract. The full text at arxiv.org/pdf/1605.03590 was also opened: checked Table I (54 electrons in 54 orbitals, 111 logical qubits, 1.1 × 10^15 T gates and about 130 days for structure 1, serial, 0.1 mHa), the 10 ns T-gate time, Table II physical-qubit counts (about 1.8 × 10^8, 1.2 × 10^6 and 2.3 × 10^5 at error rates 10⁻³, 10⁻⁶, 10⁻⁹) and Appendix E’s assumption that the exact ground state is prepared at negligible cost.",
    },
    {
      title: "Is there evidence for exponential quantum advantage in quantum chemistry? (Lee, Lee, Zhai, Tong and co-authors)",
      url: "https://arxiv.org/abs/2208.02199",
      publisher: "arXiv (Nature Communications 14, 1952, 2023)",
      note: "Opened 29 December 2026. Checked the 18 authors, the journal reference and the abstract’s conclusion. The full text at arxiv.org/pdf/2208.02199 was also opened: checked Eq. 1 with the 1/S² repetition factor for phase estimation, Section 2.3.1 on the orthogonality catastrophe (global overlap s^O(L)), the statement in Section 3.1.1 that the weight is of order 10⁻⁷ for FeMoco, Section 3.1.2 on 17 mean-field starting states with weights from 4 × 10⁻⁹ to 3 × 10⁻², and Section 4 on the need for heuristics and the caveat that polynomial speed-ups are not ruled out.",
    },
    {
      title: "Heisenberg-limited ground state energy estimation for early fault-tolerant quantum computers (Lin, Tong)",
      url: "https://arxiv.org/abs/2102.11340",
      publisher: "arXiv (PRX Quantum 3, 010318, 2022)",
      note: "Opened 29 December 2026. Checked the submission date of 22 February 2021, the DOI 10.1103/PRXQuantum.3.010318 and the abstract (one ancilla qubit, Heisenberg-limited scaling). The full text at arxiv.org/pdf/2102.11340 was also opened: checked Corollary 3, a maximal evolution time of O(ε⁻¹ polylog(ε⁻¹τ⁻¹η⁻¹)) given a lower bound η on the ground-state weight.",
    },
    {
      title: "Quantum computational chemistry (McArdle, Endo, Aspuru-Guzik, Benjamin, Yuan)",
      url: "https://arxiv.org/abs/1808.10402",
      publisher: "arXiv (Reviews of Modern Physics 92, 015003, 2020)",
      note: "Opened 29 December 2026. Checked the authors, the journal reference, the DOI 10.1103/RevModPhys.92.015003 and the abstract: a review for both chemists and quantum-computing readers with a focus on near-term methods.",
    },
  ],
};
