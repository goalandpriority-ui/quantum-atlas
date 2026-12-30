import type { DeepProfile } from "../deepTypes";

export const googleHartreeFockSuperconducting2020Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Five sentences the paper actually supports",
      body: [
        "Google’s August 2020 blog post called this “the largest chemical simulation performed on a quantum computer to date”. The Science paper is more careful. Its claims reduce to five statements, each tied to a place in the text where it can be checked.",
      ],
      bullets: [
        "Circuit (main text and Appendix B). Any Slater determinant of η electrons in N orbitals can be prepared exactly from a computational basis state with η(N − η) nearest-neighbour Givens rotations on a line of qubits, each compiled into two √iSWAP gates and three Z rotations.",
        "Scale (abstract and Fig. 1). The largest run used 12 qubits; its basis rotation had 72 √iSWAP gates, 108 Z rotations and 36 free angles, and the abstract counts 78 two-qubit and 114 one-qubit gates in all.",
        "Damage (Table I). Without mitigation, the fidelity bound falls quickly with size, from 0.674 at 6 qubits to 0.010 at 12.",
        "Repair (Table I and Fig. 2). Post-selection on electron number, McWeeny purification of the 1-RDM and on-device variational relaxation together bring the bounds to between 0.983 and 0.9991, and the H₆ and H₈ binding curves to chemical accuracy.",
        "Chemistry (Fig. 3). For diazene the device resolved which of two isomerisation transition states is lower, with a gap of 41 ± 6 mHa against 40.2 mHa exact, within the Hartree–Fock model.",
      ],
      after: [
        "None of the five says that a quantum computer computed something a classical computer could not, and none concerns electron correlation. The paper’s value is in the second through fourth statements: a measured error budget for a circuit primitive that larger algorithms will reuse.",
      ],
    },
    {
      heading: "Thouless’s theorem and why one determinant is one basis rotation",
      body: [
        "A Slater determinant for η electrons is fixed by η orthonormal orbitals, each a vector of N coefficients over the N basis orbitals. Stack them as the rows of an η × N matrix Q. Two facts make this object easy to handle. First, mixing the occupied orbitals among themselves, replacing Q by VQ for an η × η unitary V, changes the many-electron state only by the phase det V, so Q matters only up to such mixing. Second, Thouless’s theorem, which the paper uses, says the same state can be written as e^κ|ω⟩, where |ω⟩ is a computational basis state with η ones and κ = Σ κ_pq a†_p a_q is a one-body operator whose coefficient matrix is anti-Hermitian.",
        "Counting free parameters shows where η(N − η) comes from. Rotations among occupied orbitals do nothing, and rotations among empty orbitals do nothing either, because they act on orbitals that hold no electron. Only occupied–virtual mixing changes the state, and there are η × (N − η) such pairs. The paper therefore has exactly as many circuit angles as the state has real parameters (for real orbitals), which is the sense in which Jiang and colleagues call these circuits optimal.",
        "The same structure explains why the problem is classically easy. Under e^κ each creation operator transforms linearly, a†_j → Σ_k u_kj a†_k with u = e^κ an N × N matrix, so the whole circuit acts on the 1-RDM as D → u D u†. Tracking a determinant through the circuit costs matrix products of size N, of order N³ operations, as the paper notes. A 12-orbital determinant is a 12 × 12 matrix, while the qubit register it lives in has 4,096 amplitudes.",
        "Kivlichan and colleagues’ 2018 paper, whose full text this page opened, gives the recipe that turns u into gates. A Givens rotation acting on rows p and q of u corresponds exactly to a Givens gate on qubits p and q (their Eq. 10), so one can zero the entries of the coefficient matrix one by one with adjacent rotations, as in a QR decomposition, and then run the sequence backwards as a circuit. They credit the QR idea to Wecker and colleagues in 2015, who needed about N² gates with arbitrary connectivity, and their contribution was the ordering that keeps every gate between neighbours on a line and runs many in parallel.",
      ],
    },
    {
      heading: "Worked example: four Hückel orbitals compiled into four Givens rotations",
      body: [
        "To see the whole pipeline with numbers small enough to check by hand, take four sites in a row with hopping between neighbours, the Hückel model of a short chain, and put two electrons of one spin in it. This is an illustration chosen for this page, not a system from the paper, but it is a mean-field problem of exactly the paper’s type: the one-electron Hamiltonian h has −1 on the off-diagonals, and its eigenvalues are −1.618, −0.618, 0.618 and 1.618. The two lowest orbitals are occupied, ψ₁ = (0.3717, 0.6015, 0.6015, 0.3717) and ψ₂ = (0.6015, 0.3717, −0.3717, −0.6015), and the mean-field energy is their sum, −2.2361, which equals −√5 in units of the hopping.",
        "Step 1, the target state. With qubits 0 to 3 standing for the four sites, the determinant has an amplitude on each of the six two-electron bit strings, equal to a 2 × 2 minor of Q. The probabilities come out exactly as 0.05 for 1100 and 0011, 0.25 for 1010 and 0101, and 0.20 for 1001 and 0110; they add to 1. Even this four-qubit determinant is spread over every allowed bit string, which is what the paper means when it calls these states highly entangled in the computational basis.",
        "Step 2, the free row mix. Mixing ψ₁ and ψ₂ with a 2 × 2 rotation of determinant 1 leaves the state unchanged. Choose it so that the first row ends in zero: the rows become (−0.6325, −0.7071, −0.3162, 0) and (−0.3162, 0, 0.6325, 0.7071).",
        "Step 3, four eliminations. Rotate columns 1 and 2 by 24.09° to zero the first row’s third entry, then columns 0 and 1 by 50.77° to zero its second entry; the first row is now (−1, 0, 0, 0), and orthonormality forces the second row’s first entry to zero. Rotate columns 2 and 3 by 50.77° and then columns 1 and 2 by 65.91°, and the second row becomes (0, 1, 0, 0). The angles have closed forms: arctan(1/√5), arctan(√(3/2)) twice, and arctan(√5). Four rotations, which is η(N − η) = 2 × 2.",
        "Step 4, the circuit. Start in |1100⟩ and apply the rotations in reverse order. The first gate, on qubits 1 and 2 at 65.91°, has cos θ = 1/√6 and sin θ = √(5/6), so it makes 0.4082|1100⟩ + 0.9129|1010⟩. The gates on qubits 2,3 and 0,1 at 50.77° act on separate pairs and run in one time step, and a last gate on qubits 1,2 at 24.09° finishes the job. The pattern 1-2-1 is the smallest version of the paper’s diamond. A full fermionic simulation of the four gates, done for this page, gives overlap 1.000000 with the target determinant.",
        "In the paper’s gate set each Givens rotation costs two √iSWAP gates and three Z rotations, so this example would need 8 √iSWAP gates and 12 Z rotations. The listing below repeats steps 2 and 3 and checks step 4 by rebuilding the six amplitudes from the angles.",
      ],
      code: {
        caption: "Givens decomposition of the two occupied Hückel orbitals and a check of the six amplitudes. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
            "import numpy as np, itertools",
            "N, eta = 4, 2",
            "h = -(np.eye(N, k=1) + np.eye(N, k=-1))           # 4-site Hückel chain",
            "w, C = np.linalg.eigh(h); C = C * np.sign(C[0])",
            "Q = C[:, :eta].T                                   # rows = 2 occupied orbitals",
            "a, b = Q[0, 3], Q[1, 3]; r = np.hypot(a, b)",
            "M = np.array([[b, -a], [a, b]]) / r @ Q            # row mix: makes M[0,3] = 0",
            "R, angles = np.eye(N), []",
            "for row, p, q, z in [(0, 1, 2, 2), (0, 0, 1, 1), (1, 2, 3, 3), (1, 1, 2, 2)]:",
            "    x, y = M[row, p], M[row, q]",
            "    th = np.arctan2(y, x) if z == q else np.arctan2(-x, y)",
            "    th = (th + np.pi / 2) % np.pi - np.pi / 2       # keep angle in [-90°, 90°)",
            "    G = np.eye(N); G[[p, q], [p, q]] = np.cos(th)",
            "    G[p, q], G[q, p] = -np.sin(th), np.sin(th)",
            "    M, R = M @ G, R @ G",
            "    angles.append(round(float(np.degrees(th)), 2))",
            "print('angles (deg):', angles)",
            "print('final M:', np.round(M, 6).tolist())",
            "E = np.eye(N)[:eta] @ R.T                          # Slater rows rebuilt from |1100>",
            "for c in itertools.combinations(range(N), eta):",
            "    print(c, round(np.linalg.det(Q[:, c]), 4), round(np.linalg.det(E[:, c]), 4))",
        ],
      },
      after: [
        "Output: angles (deg): [24.09, 50.77, 50.77, 65.91]; final M: [[−1.0, 0.0, 0.0, 0.0], [0.0, 1.0, 0.0, 0.0]]; then for each bit-string pair the target minor and the rebuilt minor: (0, 1) −0.2236 and 0.2236, (0, 2) −0.5 and 0.5, (0, 3) −0.4472 and 0.4472, (1, 2) −0.4472 and 0.4472, (1, 3) −0.5 and 0.5, (2, 3) −0.2236 and 0.2236. The rebuilt state equals the target up to an overall sign of −1, which comes from the −1 left in the final matrix and has no physical effect.",
      ],
    },
    {
      heading: "How the gate count grows: the half-filled network from 4 to 20 qubits",
      body: [
        "At half filling η = N/2, so the network has N²/4 Givens rotations. The table applies the paper’s compilation rule of two √iSWAP gates and three Z rotations per Givens rotation. The 12-qubit row reproduces the paper’s Figure 1 counts of 72, 108 and 36, and the 6-, 8- and 10-qubit rows give the sizes of the H₆, H₈ and H₁₀ circuits. The last two columns show how many bit strings the state can occupy, C(N, N/2), and the size of the whole register, 2^N.",
      ],
      table: {
        caption: "Half-filled basis-rotation circuits by the paper’s rule (computed for this page; the N = 12 row matches the paper’s Fig. 1)",
        headers: ["Qubits N", "Occupied η", "Givens rotations", "√iSWAP gates", "Z rotations", "Free angles", "Allowed bit strings", "Register size 2^N"],
        rows: [
          ["4", "2", "4", "8", "12", "4", "6", "16"],
          ["6", "3", "9", "18", "27", "9", "20", "64"],
          ["8", "4", "16", "32", "48", "16", "70", "256"],
          ["10", "5", "25", "50", "75", "25", "252", "1,024"],
          ["12", "6", "36", "72", "108", "36", "924", "4,096"],
          ["16", "8", "64", "128", "192", "64", "12,870", "65,536"],
          ["20", "10", "100", "200", "300", "100", "184,756", "1,048,576"],
        ],
      },
      after: [
        "Gates grow as N², while the classical cost of the same simulation grows as N³ and the space of allowed bit strings grows exponentially. That gap is why the experiment is a hardware test: a quantum circuit with a few hundred gates prepares a state spread over a large space, but a classical program can still describe it exactly with a small matrix.",
        "A 12-site Hückel chain at half filling, again an illustration for this page, shows how spread out such states are. Of its 924 allowed bit strings, 922 have nonzero amplitude, the largest single probability is 0.0156, and it takes the 298 most likely bit strings to reach 90% of the weight and 543 to reach 99%. Estimating the energy by sampling bit strings directly would be hopeless, which is why the paper measures the 1-RDM instead.",
        "The abstract’s totals for the largest run, 78 two-qubit and 114 one-qubit gates, are six of each more than the Figure 1 basis rotation. The paper’s measurement appendix adds gates to rotate into the measurement basis, but this page could not find an itemised count that accounts for exactly six and six, so the difference is reported here without an explanation.",
      ],
    },
    {
      heading: "Reading Table I: the witness, the error estimate and what each stage repaired",
      body: [
        "The numbers in Table I are not fidelities but lower bounds from a witness the authors define in Appendix D. In the rotated frame where the ideal state is the bit string ω, the witness subtracts from 1 every bit of occupation that sits in the wrong place: F_W = 1 − Σ_j ([u†Du]_jj + ω_j − 2ω_j[u†Du]_jj). For the exact state every term vanishes and F_W = 1. If noise leaves 0.9 of an electron in each occupied orbital and 0.1 in each empty one, as in this page’s four-orbital example after 20% depolarising noise, each of the four terms is 0.1 and F_W = 0.6. The bound is cheap, because it needs only the 1-RDM, and it becomes loose when the true fidelity is small.",
        "The table below sets the authors’ reported values side by side with two quantities computed for this page: the drop in the infidelity bound (1 − F_W) from raw to fully mitigated, and a naive error estimate that multiplies 0.99 per two-qubit gate, 0.995 per one-qubit gate and 0.97 per readout, using gate totals that match the abstract’s 78 and 114 at 12 qubits.",
      ],
      table: {
        caption: "Fidelity-witness bounds from the paper’s Table I, with two columns computed for this page",
        headers: ["System", "Authors’ estimate", "Naive estimate (this page)", "Raw", "+ Post-selection", "+ Purification", "+ Variational", "Infidelity drop, raw to final (this page)"],
        rows: [
          ["H₆", "0.571", "0.580", "0.674(2)", "0.906(2)", "0.9969(1)", "0.99910(9)", "0.326 → 0.0009, about 360×"],
          ["H₈", "0.412", "0.421", "0.464(2)", "0.827(2)", "0.9879(3)", "0.99911(8)", "0.536 → 0.0009, about 600×"],
          ["H₁₀", "0.277", "0.284", "0.316(2)", "0.784(3)", "0.9704(5)", "0.9834(4)", "0.684 → 0.0166, about 41×"],
          ["H₁₂", "0.174", "0.179", "0.010(2)", "0.654(3)", "0.9424(9)", "0.9913(3)", "0.990 → 0.0087, about 114×"],
        ],
      },
      after: [
        "The naive product comes within 0.01 of the authors’ estimate but sits slightly above it in every row, so their estimate counts something this page’s simple model does not; the paper does not spell out the arithmetic. The raw H₆, H₈ and H₁₀ values beat both estimates, a sign that the witness, the error rates or both are approximate. And the H₁₂ raw value of 0.010 is far below its estimate, which the authors attribute to the looseness of the witness at low fidelity and to day-to-day changes in qubit performance; they state that they report all datasets without selection.",
        "Purification does most of the work in every row, and it is also the step that relies most on the state being a single determinant. The variational step adds a large further gain for H₈ and H₁₂ and a smaller one for H₁₀, which fits the authors’ picture of variational relaxation as a correction for coherent errors that vary between devices and days.",
      ],
    },
    {
      heading: "Post-selection and purification on a damaged density matrix",
      body: [
        "Post-selection is the simplest filter. The ideal circuit conserves the number of electrons, so any shot that reads out the wrong number of ones must contain an error and can be dropped. The cost is shots. Appendix I of the paper lists the surviving fraction of the 250,000 shots per circuit, and multiplying gives the number of useful shots, a calculation done for this page.",
      ],
      table: {
        caption: "Shots kept by post-selection (fractions from the paper’s Table II; kept shots computed for this page)",
        headers: ["System", "Fraction kept", "Shots kept per circuit (of 250,000)"],
        rows: [
          ["H₆", "0.764(7)", "191,000"],
          ["H₈", "0.66(1)", "165,000"],
          ["H₁₀", "0.56(1)", "140,000"],
          ["H₁₂", "0.46(2)", "115,000"],
          ["Diazene", "0.44(1)", "110,000"],
        ],
      },
      after: [
        "Purification then works on the averaged 1-RDM. The test case for this page is the four-orbital Hückel determinant from the worked example, whose exact 1-RDM D has eigenvalues 1, 1, 0, 0 and energy −2.2361 (all energies in units of the hopping). Two damaged versions were made. The first is pure depolarising noise, D′ = 0.8D + 0.2 × (1/2)I, which keeps the electron count at 2 but moves the eigenvalues to 0.9, 0.9, 0.1, 0.1; its energy is too high by 0.4472 and its witness is 0.600. The second adds a random symmetric matrix of size 0.03 (NumPy seed 7) on top, giving eigenvalues 0.931, 0.876, 0.115, 0.084, an electron count of 2.0058, an energy error of 0.4589 and a witness of 0.608.",
        "Each McWeeny step D → 3D² − 2D³ maps an eigenvalue x to 3x² − 2x³, which sends 0.9 to 0.972, then 0.9977, then 0.999984, while 0.1 goes the other way to 0.028, 0.0023 and 0.000016. For the depolarised matrix the energy error falls from 0.4472 to 0.1252, 0.0103, 0.00007 and then 3 × 10⁻⁹ after four steps, and the witness climbs from 0.600 to 0.888, 0.9908, 0.99994 and 0.999999997: depolarising noise shrinks eigenvalues without turning eigenvectors, so purification undoes it completely. For the second matrix the error falls to 0.1370, 0.0145 and 0.00074 and then stops at 0.00056, with the witness stuck at 0.99948. The random part has tilted the eigenvectors, and purification cannot see that, because a tilted determinant is still a valid determinant.",
        "That residual is the job of the variational step: tilted orbitals are exactly what a small change of circuit angles can fix. The paper’s Appendix E also gives a convergence condition for purification under a Gaussian noise model, σ² ≲ 0.048, and Appendix F shows that random Z-rotation noise above about 0.22 radians makes purification converge to the wrong 1-RDM.",
      ],
    },
    {
      heading: "Diazene: two routes between cis and trans",
      body: [
        "Diazene, HN=NH, exists as a cis form with both hydrogens on the same side of the N=N bond and a trans form with them on opposite sides. The paper follows two routes between them. In the first, one hydrogen swings within the molecular plane (labelled TS1). In the second, the molecule twists about the N=N bond, changing the HNNH dihedral angle out of the plane (TS2). Each route was sampled at nine geometries.",
        "In the STO-3G basis the molecule has 12 spatial orbitals. Freezing the two lowest left 10 qubits, and each basis rotation had 50 √iSWAP gates and 80 Z rotations, arranged as a parallelogram rather than a diamond because the problem is not at half filling. The authors also ran the unfrozen 12-qubit problem and report that it shows the same features. Optimisation took 30 iterations per point, or 60 for two in-plane points, and after mitigation the average fidelity bound was above 0.98.",
        "The result that matters chemically is the ordering of the two transition states. The measured gap was 41 ± 6 mHa against an exact Hartree–Fock value of 40.2 mHa, so the experiment placed them correctly with an uncertainty of about 15% of the gap. The authors say the needed accuracy was about 40 mHa, which is a coarse target; it is large because the two barriers differ a lot. A correlated method could change the gap, so the result is a statement about the model, not about the real molecule.",
      ],
    },
    {
      heading: "Google’s chemistry and fermion experiments before and after",
      body: [
        "The Hartree–Fock run sits in a sequence of experiments, most of them by overlapping Google teams. The table lists those whose abstract pages were opened for this page, with numbers as their authors report them.",
      ],
      table: {
        caption: "Selected chemistry and fermion simulations on hardware, as reported by their authors",
        headers: ["Year", "Group and paper", "Qubits", "System", "Reported result", "Source opened"],
        rows: [
          ["2016", "O’Malley et al., Google and collaborators", "Not stated in the abstract", "H₂ energy curve, VQE with unitary coupled cluster and phase estimation", "VQE dissociation energy within chemical accuracy of the exact result", "arXiv 1512.06860 (Physical Review X)"],
          ["2017", "Kandala et al., IBM", "Up to 6", "H₂, LiH, BeH₂ and a magnetism model", "Over a hundred Pauli terms; results agree with a noisy model of the device", "arXiv 1704.05018 (Nature)"],
          ["2020", "Google AI Quantum, this paper", "Up to 12", "H₆ to H₁₂ chains and diazene, Hartree–Fock", "78 two-qubit and 114 one-qubit gates; mitigated witness bounds 0.983 to 0.9991", "arXiv 2004.04174 (Science)"],
          ["2020", "Arute et al., Google", "16", "1D Fermi–Hubbard dynamics", "Separate charge and spin spreading; over 600 two-qubit gates", "arXiv 2010.07965"],
          ["2022", "Huggins et al., Google", "Up to 16", "Quantum-assisted fermionic quantum Monte Carlo", "Chemical systems with up to 120 orbitals", "arXiv 2106.16235 (Nature)"],
          ["2023", "O’Brien et al., Google", "Up to 20", "Seniority-zero (electron-pair) models", "Echo verification and virtual distillation cut errors one to two orders of magnitude below post-selection", "arXiv 2210.10799 (Nature Physics)"],
        ],
      },
      after: [
        "The direction is clear in the last row. O’Brien and colleagues replaced purification that only works for determinants with methods that work for any state, at the price of doubling resources in time or in space, and moved from a mean-field model to one with genuine pair correlation.",
      ],
    },
    {
      heading: "What the experiment is often said to show, and what it did not",
      body: [
        "Because it was the largest chemistry run of its time, the paper is often summarised loosely. The following readings are common and each needs a correction from the paper itself.",
      ],
      bullets: [
        "“Google simulated a chemical reaction better than classical computers.” The energies are Hartree–Fock energies, which classical computers produce exactly and quickly. Physics Today’s 2020 news story on the work states that classical computers can model all of the systems in the study.",
        "“The quantum computer found the ground state of H₁₂.” It prepared the best single determinant, which is not the true ground state: Hartree–Fock leaves out electron correlation by construction, and correlation is what matters when bonds stretch.",
        "“Error mitigation made the hardware 99% accurate.” The 0.9913 bound for H₁₂ is after post-selection, purification and on-device relaxation. The raw bound was 0.010, and purification relies on a property that correlated states lack.",
        "“VQE scaled to 12 qubits.” The variational loop started from the classically optimal angles; it corrected coherent errors near a known minimum rather than searching for one.",
        "“This was the largest chemical simulation on a quantum computer.” That is Google’s claim in its blog post, true by qubit and gate count against the experiments the paper cites in 2020. Later experiments in the table above are larger.",
      ],
      after: [
        "The open questions the paper leaves are concrete. Can N-representability conditions that hold for correlated pure states be imposed cheaply enough to repair noisy data the way McWeeny purification repaired determinants? How does the shot cost of post-selection grow as the surviving fraction falls with size, from 0.764 at 6 qubits to 0.46 at 12? And does variational relaxation remain useful when the starting point is not already optimal? The authors list extending the method to more correlated ansätze, such as the generalised swap network, and combining it with noise extrapolation as next steps. Later Google work, above, has taken up the first of those.",
      ],
    },
  ],
  refs: [
    {
      title: "Hartree-Fock on a superconducting qubit quantum computer (Google AI Quantum and Collaborators)",
      url: "https://arxiv.org/abs/2004.04174",
      publisher: "arXiv (Science 369, 1084, 2020; DOI 10.1126/science.abb9811)",
      note: "Opened 29 December 2026. Checked the title, the 82-name author list starting Arute, Arya, Babbush, the submission date of 8 April 2020 and version 4 of 18 September 2020, the DOI, and the abstract’s 12 qubits, 78 two-qubit and 114 one-qubit gates, hydrogen chains H₆ to H₁₂ and diazene. The full text at arxiv.org/pdf/2004.04174 was also opened: checked the affiliations, the Thouless form, the η(N − η) Givens count and N/2 depth statement, the 72 √iSWAP, 108 Z-rotation and 36-parameter H₁₂ circuit, the 54-qubit array and 12-qubit line, STO-3G, the diazene details (10 qubits, 50 √iSWAP and 80 Z rotations, nine points per path, 41 ± 6 vs 40.2 mHa), the 250,000 shots per circuit, Table I, the witness formula (Eq. D4), McWeeny purification and σ² ≲ 0.048, Appendix F error models, Table II post-selection ratios and the outlook.",
    },
    {
      title: "Scaling Up Fundamental Quantum Chemistry Simulations on Quantum Hardware",
      url: "https://www.research.google/blog/scaling-up-fundamental-quantum-chemistry-simulations-on-quantum-hardware/",
      publisher: "Google Research blog (N. Rubin and C. Neill), 27 August 2020; company claims",
      note: "Opened 29 December 2026. Checked the date and authors, the claim of the largest chemical simulation on a quantum computer to date, the statements of about twice the size and about ten times the gate count of earlier work, the description of post-selection, purification and variational relaxation, the statement that the primitive is classically equivalent to Hartree–Fock, the pointers to OpenFermion and to ReCirq (hfvqe), and the Science volume 369, issue 6507, page 1084 citation in its journal link. The Science article page itself did not open in this session.",
    },
    {
      title: "Quantum computer models a chemical reaction",
      url: "https://physicstoday.aip.org/news/quantum-computer-models-a-chemical-reaction",
      publisher: "Physics Today (H. M. Hill), 8 September 2020",
      note: "Opened 29 December 2026. Checked the date and author, the 12 qubits compared with up to 6 in earlier electronic-structure runs, the 72 two-qubit gates, the 99% gate and 97% readout fidelities, the description of post-selection and projection onto valid states, and the statement that classical computers can model all of the systems in the study.",
    },
    {
      title: "Quantum Simulation of Electronic Structure with Linear Depth and Connectivity (Kivlichan, McClean, Wiebe, Gidney, Aspuru-Guzik, Chan, Babbush)",
      url: "https://arxiv.org/abs/1711.04789",
      publisher: "arXiv (Physical Review Letters 120, 110501, 2018)",
      note: "Opened 29 December 2026. Checked the authors, the November 2017 submission, the abstract’s fermionic swap network (one Trotter step in depth N with N²/2 entangling gates) and Slater determinants in depth at most N/2 on a line. The full text at arxiv.org/pdf/1711.04789 was also opened: checked the Givens-rotation correspondence (Eq. 10), the QR-style elimination of matrix entries with adjacent rotations, the count of η(N − η) rotations in a fixed-electron-number sector, and the credit to Wecker et al. (2015) for the N²-gate QR approach.",
    },
    {
      title: "Quantum algorithms to simulate many-body physics of correlated fermions (Jiang, Sung, Kechedzhi, Smelyanskiy, Boixo)",
      url: "https://arxiv.org/abs/1711.05395",
      publisher: "arXiv (Physical Review Applied 9, 044036, 2018)",
      note: "Opened 29 December 2026. Checked the authors and dates, and the abstract’s improved Slater-determinant preparation using a unitary symmetry, fermionic Gaussian states with O(N²) gates and O(N) depth, and the statement that both preparations are optimal because their parameter counts match those of the states.",
    },
    {
      title: "Scalable Quantum Simulation of Molecular Energies (O’Malley, Babbush, Kivlichan and others)",
      url: "https://arxiv.org/abs/1512.06860",
      publisher: "arXiv (Physical Review X 6, 031007, 2016)",
      note: "Opened 29 December 2026. Checked the author list (30 names including Neven, Aspuru-Guzik and Martinis), the DOI, and the abstract: H₂ energy surface on superconducting qubits with UCC-based VQE and with phase estimation, and VQE within chemical accuracy of the exact dissociation energy.",
    },
    {
      title: "Hardware-efficient Variational Quantum Eigensolver for Small Molecules and Quantum Magnets (Kandala et al.)",
      url: "https://arxiv.org/abs/1704.05018",
      publisher: "arXiv (Nature, 2017; DOI 10.1038/nature23879)",
      note: "Opened 29 December 2026. Checked the authors and the abstract: up to six-qubit problems with over a hundred Pauli terms, molecules up to BeH₂, a magnetism problem, and agreement with a noisy model of the device. This is the experiment the 2020 paper compares its size against.",
    },
    {
      title: "Observation of separated dynamics of charge and spin in the Fermi-Hubbard model (Arute et al.)",
      url: "https://arxiv.org/abs/2010.07965",
      publisher: "arXiv preprint, October 2020",
      note: "Opened 29 December 2026. Checked the submission date of 15 October 2020, the long Google author list, and the abstract: 16 qubits, one-dimensional Fermi–Hubbard dynamics, charge and spin spreading at different speeds, fast recalibration of drifting gate parameters, error mitigation and circuits with over 600 two-qubit gates.",
    },
    {
      title: "Unbiasing Fermionic Quantum Monte Carlo with a Quantum Computer (Huggins, O’Gorman, Rubin, Reichman, Babbush, Lee)",
      url: "https://arxiv.org/abs/2106.16235",
      publisher: "arXiv (Nature, DOI 10.1038/s41586-021-04351-z)",
      note: "Opened 29 December 2026. Checked the authors, the June 2021 submission, the DOI, and the abstract: experiments on up to 16 qubits, unbiased calculations on chemical systems with up to 120 orbitals, described by the authors as more than doubling earlier correlated calculations on quantum computers.",
    },
    {
      title: "Purification-based quantum error mitigation of pair-correlated electron simulations (O’Brien et al.)",
      url: "https://arxiv.org/abs/2210.10799",
      publisher: "arXiv (Nature Physics, DOI 10.1038/s41567-023-02240-y)",
      note: "Opened 29 December 2026. Checked the October 2022 submission, the DOI, and the abstract: seniority-zero simulations on up to 20 superconducting qubits, echo verification and virtual distillation compared, one to two orders of magnitude less error than post-selection, and the extrapolation that classically intractable chemistry needs significant hardware improvements.",
    },
    {
      title: "The Variational Quantum Eigensolver: a review of methods and best practices (Tilly et al.)",
      url: "https://arxiv.org/abs/2111.05176",
      publisher: "arXiv (Physics Reports, DOI 10.1016/j.physrep.2022.08.003)",
      note: "Opened 29 December 2026. Checked the authors, the 2021 submission and 2022 revision, and the abstract: a survey of Hamiltonian and wavefunction representations, optimisation and error-mitigation post-processing, the caution that large constant factors may prevent a practical advantage, and four open research areas.",
    },
    {
      title: "Quantum computational chemistry (McArdle, Endo, Aspuru-Guzik, Benjamin, Yuan)",
      url: "https://arxiv.org/abs/1808.10402",
      publisher: "arXiv (Reviews of Modern Physics 92, 2020)",
      note: "Opened 29 December 2026. Checked the authors, the August 2018 submission and January 2020 revision, the journal reference, and the abstract’s scope: an introduction for both chemists and quantum-computing readers, with emphasis on methods for near-term devices and on mapping chemistry problems onto qubits.",
    },
  ],
};
