import type { DeepProfile } from "../deepTypes";

export const lanyonDigitalQuantumSimulationTrappedIons2011Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What the experiment claims, and how far “universal” reaches",
      body: [
        "The paper makes three kinds of claim, and they have different strength. The first is a set of measurements: for named spin models on two, three, four and six ions, a sequence of laser gates reproduced the exact time evolution with a stated process fidelity, or with process fidelity inside stated bounds. These are the numbers a reader can quote, always with the model, the number of Trotter steps and the uncertainty in brackets attached.",
        "The second is a demonstration of programmability. With one entangling operation that couples every pair of ions and three kinds of single-ion or global rotation, the authors built XY and XYZ couplings, a time-dependent field, an inhomogeneous three-spin model, a nearest-neighbour chain and three-body and six-body terms. None of these is the native interaction of the ion string. This is what “universal” refers to in the title: the gate set can build the evolution of any local Hamiltonian, as Lloyd argued in 1996. The experiment shows the construction working on small cases; it does not show it at scale.",
        "The third is an argument about scaling. Because each operation can be characterised on its own, the authors argue that the error of a long sequence can be estimated by chaining the errors of its parts, so a large digital simulation need not be verified by simulating it classically. That argument is stated in the paper and supported by the error models in the supplement, but no larger instance was run to test it.",
        "What the paper does not claim is just as clear once the claims are separated. It reports no per-gate fidelities, no computational speed-up and no system that a classical computer could not reproduce instantly. Six spins have 2⁶ = 64 amplitudes.",
      ],
    },
    {
      heading: "Four laser operations as the whole instruction set",
      body: [
        "Everything in the paper is written in terms of four operations, labelled O1 to O4. They map directly onto what the lasers do to ⁴⁰Ca⁺ ions held in a linear trap, with the qubit stored in the S1/2 ground state and the metastable D5/2 state and driven at 729 nm. The paper gives two trap settings, with axial frequencies of 1.2 MHz and 1.1 MHz and radial frequencies near 3 MHz; all runs with more than two ions used the second.",
        "The Mølmer–Sørensen operation O4 is the only one that entangles. Its angle θ₄ is set by the laser strength and detuning, and it acts on all pairs at once, so for N ions it produces N(N − 1)/2 equal couplings in a single pulse. That is a large advantage for all-to-all models and a burden for nearest-neighbour ones. The paper lists Mølmer–Sørensen gate durations of 120, 60, 40 and 30 µs for the two-spin runs; these follow 120/n µs for n = 1 to 4, which matches a step angle of θ/n, a reading made for this page from the listed values.",
      ],
      table: {
        caption: "The paper’s four operations (definitions and timings as reported by Lanyon et al., 2011)",
        headers: ["Label", "Operation", "How it is made", "Role in the simulations"],
        rows: [
          ["O1(θ, j)", "exp(−iθ σzʲ) on ion j", "AC-Stark shift from a tightly focused beam; switching the beam takes about 30 µs", "Single-ion fields; the middle of every many-body sandwich"],
          ["O2(θ)", "exp(−iθ Σ σz)", "Global AC-Stark shift; an O2(π) pulse takes about 30 µs", "Uniform transverse field B"],
          ["O3(θ, φ)", "exp(−iθ Σ σφ)", "Global resonant pulse on the 729 nm transition", "Frame rotations that turn σx couplings into σy or σz couplings"],
          ["O4(θ, φ)", "exp(−iθ Σ_{i<j} σφⁱ σφʲ)", "Mølmer–Sørensen-type bichromatic pulse, duration 1/δ with δ between 10 and 100 kHz", "All-to-all Ising coupling J; the only entangling resource"],
        ],
      },
      after: [
        "Each data point was repeated at least 200 times. The paper puts qubit coherence at about 30 ms and a full simulation at 1–2 ms, which is why the authors could rule out plain dephasing as the main problem and look instead at the stability of the laser intensity.",
      ],
    },
    {
      heading: "Worked example: re-running the two-spin Ising sequence",
      body: [
        "The two-spin experiment is small enough to repeat exactly, and doing so shows what the paper’s 61% and 98% ideal values mean. Take H = J σx¹σx² + B(σz¹ + σz²) with J = 2B. In the paper’s units the O4 angle per step is θ/n and the O2 angle is θ/(2n), so the evolution is exp(−iθ(X₁X₂ + ½(Z₁ + Z₂))) with total phase θ = π/(2√2) ≈ 1.1107. The calculations below were done for this page with NumPy 2.5.3 and SciPy 1.18.1.",
        "Step 1, why this total phase. The Hamiltonian X₁X₂ + ½(Z₁ + Z₂) has eigenvalues ±√2 and ±1. On the pair |00⟩ and |11⟩ it acts as the 2 × 2 matrix with rows (1, 1) and (1, −1), whose eigenvalues are ±√2. At θ = π/(2√2), the phase √2·θ equals π/2, and the exact evolution sends either of these product states to an equal superposition of |00⟩ and |11⟩ with a relative phase, which is maximally entangled (concurrence 1.000). So the chosen run ends at the point where the target produces a Bell state. The paper does not say this in these words; it was worked out for this page.",
        "Step 2, the Trotter product. One step is exp(−iθ X₁X₂/n) followed by exp(−iθ(Z₁ + Z₂)/(2n)), repeated n times. The two parts do not commute: the commutator of X₁X₂ and ½(Z₁ + Z₂) has operator norm 2. The textbook first-order bound on the operator-norm error is (θ²/2n)·2 = θ²/n, which is 1.234 for n = 1 and 0.308 for n = 4. The actual distances are 0.935 and 0.199, so the bound is loose by roughly a factor of 1.3 to 1.6 here.",
        "Step 3, the process fidelity. For two unitaries on d = 4 dimensions the process fidelity is |Tr(U†V)|²/16. Computing it for the Trotter product against the exact evolution gives 0.610 for n = 1 and 0.980 for n = 4, which reproduces the paper’s ideal 61% and 98%. The values at n = 2 and n = 3, which this page computes, are 0.917 and 0.964. Starting from |11⟩, the single-step output has state fidelity exactly 0.500 with the exact output and concurrence 0.796: one coarse step produces a lot of entanglement, but the wrong entangled state.",
        "Step 4, adding errors. To see why the measured four-step value was 91% rather than 98%, assume an illustrative error model, chosen for this page and not taken from the paper: after each gate, the two-qubit state is replaced by the maximally mixed state with probability p. For k gates this gives process fidelity (1 − p)ᵏ F_ideal + (1 − (1 − p)ᵏ)/16, a closed form that was checked against an explicit simulation of the channel for n = 2 and p = 0.02 (both 0.8504). Each step has two gates, so k = 2n.",
      ],
      table: {
        caption: "Process fidelity of the two-spin Ising sequence against the exact evolution, θ = π/(2√2), J = 2B (computed for this page; p is an illustrative depolarising error per gate, not a value from the paper)",
        headers: ["Trotter steps n", "Gates", "Ideal (p = 0)", "p = 1%", "p = 3%"],
        rows: [
          ["1", "2", "0.610", "0.600", "0.578"],
          ["2", "4", "0.917", "0.883", "0.819"],
          ["3", "6", "0.964", "0.912", "0.814"],
          ["4", "8", "0.980", "0.909", "0.782"],
          ["5", "10", "0.988", "0.899", "0.745"],
          ["6", "12", "0.991", "0.886", "0.707"],
          ["8", "16", "0.995", "0.857", "0.635"],
        ],
      },
      code: {
        caption: "The two-spin sequence with an illustrative depolarising error per gate. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for expm); columns are n, then fidelity for p = 0, 0.01 and 0.03, and the output was 1 0.610 0.600 0.578 / 2 0.917 0.883 0.819 / 3 0.964 0.912 0.814 / 4 0.980 0.909 0.782 / 5 0.988 0.899 0.745 / 6 0.991 0.886 0.707 / 7 0.994 0.871 0.670 / 8 0.995 0.857 0.635.",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "X = np.array([[0, 1], [1, 0]]); Z = np.diag([1, -1]); I = np.eye(2)",
          "XX = np.kron(X, X); Zs = np.kron(Z, I) + np.kron(I, Z)",
          "theta = np.pi / (2 * np.sqrt(2))           # total phase used in the paper's Fig. 1A",
          "U = expm(-1j * theta * (XX + 0.5 * Zs))    # exact evolution, J = 2B",
          "def trotter(n):",
          "    step = expm(-1j * theta / n * XX) @ expm(-1j * theta / (2 * n) * Zs)",
          "    return np.linalg.matrix_power(step, n)",
          "def fid(n, p):                             # p: illustrative depolarising error per gate",
          "    f = abs(np.trace(U.conj().T @ trotter(n)))**2 / 16",
          "    k = 2 * n                              # two gates per step",
          "    return (1 - p)**k * f + (1 - (1 - p)**k) / 16",
          "for n in range(1, 9):",
          "    print(n, f\"{fid(n, 0):.3f}\", f\"{fid(n, 0.01):.3f}\", f\"{fid(n, 0.03):.3f}\")",
        ],
      },
      after: [
        "Read across the table and two things stand out. With no gate error the fidelity climbs steadily towards 1. With p = 1% it peaks at n = 3 (0.912) and then falls, because each extra step adds two error opportunities while removing less and less Trotter error. Solving the same model for the p that gives 0.91 at n = 4 returns p ≈ 0.0099, about 1% per gate, and that p predicts 0.600 at n = 1, close to the measured 61(1)%.",
        "That agreement is a property of the toy model, not evidence about the real error budget. The measured numbers also contain state-preparation and measurement errors absorbed into tomography, and the authors’ own analysis points to coherent coupling-strength noise from laser intensity, which behaves differently from depolarising noise. What the exercise shows is the shape of the trade-off the paper was built to expose: for any fixed per-gate error, there is a best number of slices.",
      ],
    },
    {
      heading: "Where the best number of Trotter steps sits for a longer run",
      body: [
        "In the two-spin run above, the target was short enough that three or four steps sufficed. To see the optimum move, extend the same model to three times the total phase, 3π/(2√2) ≈ 3.332, and repeat the calculation for this page with the same illustrative depolarising model.",
        "With perfect gates the fidelity starts at 0.136 for one step, passes 0.91 at six steps and is still rising at 24 steps (0.995). With p = 1% per gate the best value is 0.822 at n = 7; with p = 3% it is 0.653 at n = 5. A longer evolution needs more steps for the same Trotter accuracy, so for a given hardware error the reachable fidelity drops and the optimum shifts. Tripling the error rate from 1% to 3% moves the best step count only from 7 to 5, because the Trotter error falls roughly as 1/n² in infidelity while the gate error grows roughly as n.",
        "A simple model makes the scaling explicit. If infidelity is about a/n² from Trotter error plus b·n from gates, the minimum is at n* = (2a/b)^(1/3). Halving the gate error b raises the best step count by a factor of 2^(1/3) ≈ 1.26, not 2. This is a heuristic for intuition; the exact curves above were computed directly.",
        "Hardware saw the same shape soon after. Salathé and colleagues, running a two-transmon Ising simulation in 2015, report a best fidelity of 98.3% at one step for a short evolution (2|J|τ = π/4) but, for a longer one (2|J|τ = 3π/2), a best of 80.7% at five steps. The 2011 paper does not run far enough past its optimum to show the downturn in one model, but its Ising, XY and XYZ comparison at four steps shows the gate-count side of the trade-off directly.",
      ],
      table: {
        caption: "Best step count for the two-spin model run to three times the paper’s phase (computed for this page; illustrative depolarising error per gate)",
        headers: ["Error per gate p", "Best n", "Best process fidelity", "Fidelity at n = 3", "Fidelity at n = 12"],
        rows: [
          ["0 (ideal)", "beyond 24", "0.995 at n = 24", "0.544", "0.980"],
          ["1%", "7", "0.822", "0.516", "0.783"],
          ["3%", "5", "0.653", "0.464", "0.504"],
        ],
      },
    },
    {
      heading: "Building three-body and six-body terms from one entangling gate",
      body: [
        "The many-body results rest on one identity. Put a single-ion phase rotation exp(−iφ Z₁) between two Mølmer–Sørensen gates at angle π/4. Because Z₁ anticommutes with every coupling X₁Xⱼ that touches ion 1 and commutes with the rest, conjugation turns Z₁ into a product of Z₁, X₁ raised to the power N − 1, and X on every other ion, times the phase iᴺ⁻¹. For N = 3 that is −Z₁X₂X₃; for N = 6 it is −Y₁X₂X₃X₄X₅X₆, because Z₁X₁ = iY₁. The sandwich therefore applies exp(±iφ P) with P a three-body or six-body Pauli string, which is exactly the pair of interactions in the paper’s three-ion and six-ion figures.",
        "This page checked the identity numerically for N = 3, 4 and 6 at φ = 0.3: the sandwiched operation matched exp(−iφP) or exp(+iφP) to process fidelity 1.000000; for N = 3 both orders give the same sign, while for N = 4 and 6 the order flips it. The cost does not grow with N: three operations make an N-body term on any number of ions, which is why a six-body interaction was within reach of a 2011 experiment at all.",
        "Checking the result is the harder part. Full process tomography needs 12ⁿ settings, 1,728 for three qubits and 2,985,984 for six. The bounding method in the supplement needs 2ⁿ(n + 1) + 2ⁿ = 2ⁿ(n + 2) settings. The table reproduces both counts, computed for this page, and they match the paper’s 40 and 512.",
      ],
      table: {
        caption: "Measurement settings for full process tomography against the paper’s fidelity bounds (formulas from Lanyon et al., 2011; values computed for this page)",
        headers: ["Qubits n", "Full tomography 12ⁿ", "Bounds 2ⁿ(n + 2)", "Ratio"],
        rows: [
          ["2", "144", "16", "9"],
          ["3", "1,728", "40", "43.2"],
          ["4", "20,736", "96", "216"],
          ["6", "2,985,984", "512", "5,832"],
        ],
      },
      after: [
        "The price of the cheaper check is that it gives a range rather than a value. For the six-body term the range is 56(1)% to 77(1)%, a spread of 21 points. The supplement adds average output-state fidelities in two bases, 0.792(4) in the eigenbasis of the interaction and 0.767(6) in a GHZ-type basis, with individual entries from 0.61 to 0.87.",
      ],
    },
    {
      heading: "The reported numbers, model by model",
      body: [
        "The table collects the paper’s headline figures in one place. All values are the authors’ reported values from the arXiv full text; brackets give the uncertainty in the last digit. The gate counts for four steps follow from the gates per step listed in the paper (2, 4 and 7 for Ising, XY and XYZ) and were checked for this page.",
      ],
      table: {
        caption: "Results reported by Lanyon et al. (2011)",
        headers: ["Model", "Ions", "Steps or setting", "Gates", "Reported quality"],
        rows: [
          ["Ising, J = 2B", "2", "1 step", "2", "Process fidelity 61(1)% (ideal 61%)"],
          ["Ising, J = 2B", "2", "4 steps", "8", "Process fidelity 91(1)% (ideal 98%)"],
          ["Ising, J ramped 0 to 4B", "2", "θ = π/2 in slices of π/16", "24 (main text)", "State fidelity ≥ 91(2)%; ground-state overlap ≥ 91(2)%; tangle 0(1)% to 63(6)%"],
          ["Ising, slice π/16", "2", "4 steps", "8", "Process fidelity 88(1)%"],
          ["XY, slice π/16", "2", "4 steps", "16", "Process fidelity 85(1)%"],
          ["XYZ, slice π/16", "2", "4 steps (12 steps run, 84 gates)", "28", "Process fidelity 79(1)%"],
          ["Three-body σz σx σx", "3", "θ = π/4", "3 per step", "85(1)% ≤ process fidelity ≤ 91(1)%"],
          ["Six-body σy σx⁵", "6", "bounded at 0.25", "3 per step", "56(1)% ≤ process fidelity ≤ 77(1)%"],
        ],
      },
      after: [
        "Two patterns hold across the table. Quality falls with the number of gates per simulated time, from 88% for two gates per step to 79% for seven, while the authors state that Trotter error alone would be under 1% in these runs. And many-body terms cost little in gate count but more in fidelity, because the Mølmer–Sørensen gates act on more ions at once and the GHZ-like states they create are more sensitive to noise; the supplement notes that the most sensitive input states are about six times more sensitive to magnetic-field rotations than a single qubit.",
      ],
    },
    {
      heading: "Later digital simulations, from two transmons to 56 ions",
      body: [
        "The method spread quickly to other hardware and to larger models. The table lists follow-ups whose pages were opened for this summary, with each group’s own reported figures. The figures of merit differ (process fidelity, population left in a valid subspace, two-qubit gate fidelity), so the rows show progress in scale, not a ranking.",
      ],
      table: {
        caption: "Selected digital simulations after Lanyon et al. (authors’ reported values; sources in the reference list)",
        headers: ["Year", "Group (first author)", "Platform", "Qubits", "What was simulated", "Reported figure"],
        rows: [
          ["2011", "Lanyon", "⁴⁰Ca⁺ ions", "2 to 6", "Ising, XY, XYZ, many-body terms", "Up to 100 gates; 91(1)% at 4 Ising steps"],
          ["2015", "Salathé", "Superconducting transmons", "2", "Ising and Heisenberg spin models", "XY gate process fidelity 95.7%; Heisenberg 86.3%"],
          ["2015", "Barends", "Superconducting qubits", "4", "Fermionic Hubbard models, up to four modes", "More than 300 single- and two-qubit gates"],
          ["2016", "Martinez", "⁴⁰Ca⁺ ions", "4", "Schwinger model (1D lattice QED)", "Over 200 gates; 222 pulses for 4 steps; 69(1)% in valid subspace after 4 steps"],
          ["2025", "Haghshenas", "Quantinuum H2, trapped ions", "56", "2D transverse-field Ising, second-order Trotter", "Over 2,000 two-qubit gates; entangler fidelity 99.94(1)%"],
        ],
      },
      after: [
        "Martinez and colleagues also fitted a phase-flip error of 0.038 per qubit per step when the coupling was on, a per-step error figure that the 2011 paper did not give. In the 2025 H2 work each Trotter step has four layers of 28 two-qubit gates on 56 qubits, so 20 steps are 2,240 gates, consistent with the paper’s “over 2,000”. As an illustration only, 0.9994 raised to the power 2,240 is about 0.26, the chance that a circuit that deep sees no entangling-gate error if errors were independent; that is not the authors’ own error analysis, which this page did not reproduce.",
        "The 2011 paper quoted whole-process fidelities on two to six qubits, a figure of merit that cannot be measured at 56 qubits. Later large experiments therefore compare particular observables with classical numerics, or rely on per-gate benchmarks chained together, which is the scaling argument Lanyon and colleagues made in 2011.",
      ],
    },
    {
      heading: "Common misreadings of the 2011 result",
      body: [
        "Because the paper is short and widely cited, a few of its numbers travel without their conditions. The points below are each checked against the full text.",
      ],
      bullets: [
        "“The first quantum simulation.” Analogue quantum simulations with ions and atoms came earlier, and Barreiro and colleagues in the same group had already used gates and optical pumping to simulate open-system dynamics on up to five ions. This paper is an early systematic test of the digital, Trotter-based route on closed spin models.",
        "“Six qubits at 77% fidelity.” 77% is the upper bound for one six-body interaction; the lower bound is 56%. It is not a fidelity for a six-qubit simulation of a full model.",
        "“100 high-fidelity gates.” The abstract says sequences of up to 100 gates. The paper gives no per-gate fidelities, and the XYZ model at 28 gates already sits at 79% process fidelity.",
        "“Trotter error limited the results.” The authors state the opposite for the four-step runs: with perfect operations the Trotter error would be under 1%. Experimental error, mainly laser intensity noise in their models, dominates.",
        "“It proved digital simulation scales.” It argued that errors of separately characterised operations can be chained to estimate larger runs. The demonstration itself never left the regime a classical computer handles instantly.",
        "“The 61% at one step was an experimental failure.” It matched the ideal one-step value of 61%. One coarse step is simply a poor approximation of this evolution, as the worked example on this page shows.",
      ],
    },
    {
      heading: "Questions the experiment left open",
      body: [
        "How large can Trotter steps be in practice? Worst-case bounds, like the θ²/n bound in the worked example, overstate the error. Heyl, Hauke and Zoller argued in 2019 that for local observables in many-body systems the Trotter error stays controlled below a sharp threshold in step size, and that above it the dynamics become chaotic. That gives a reason, after the fact, for why the coarse slices used in 2011 worked, and it remains an active question for each new model.",
        "How should a large digital simulation be verified? The bounding method needed 512 settings at six qubits, and its cost still grows as 2ⁿ. The chaining argument avoids that but trusts that errors combine as assumed. Large experiments since then have leaned on comparisons with classical methods, which only works while classical methods can keep up.",
        "What would a first useful simulation cost? Childs, Maslov, Nam, Ross and Su estimated in 2018 the resources for a spin-system simulation beyond classical reach and found that higher-order product formulas are the cheapest choice when empirical error estimates are accepted, with quantum signal processing preferred among methods with rigorous guarantees. Their circuits are far smaller than those for classically hard factoring or chemistry, but still far beyond the 100 gates of 2011.",
        "Which hardware feature matters most? The 2011 paper turned the all-to-all Mølmer–Sørensen gate into an advantage for long-range models and many-body terms. Monroe and colleagues’ 2021 review of trapped-ion spin simulation describes the same long-range couplings, tuned by shaping the laser fields, as the platform’s main tool. Whether that advantage survives as ion strings grow, and how it compares with nearest-neighbour hardware for a given model, is a matter of engineering and of the specific Hamiltonian, not something the 2011 paper settled.",
      ],
    },
  ],
  refs: [
    { title: "Universal digital quantum simulation with trapped ions (Lanyon et al.)", url: "https://arxiv.org/abs/1109.1512", publisher: "arXiv:1109.1512; Science 334, 57 (2011)", note: "Opened 29 December 2026. Abstract page: checked the title, the 14 authors in order, submission on 7 September 2011 and v2 on 7 October 2011, the DOI 10.1126/science.1208001, and the abstract’s statements about sequences of up to 100 gates on 6 qubits and interactions beyond those native to the simulator." },
    { title: "Universal digital quantum simulation with trapped ions, full text with supplementary material", url: "https://arxiv.org/pdf/1109.1512", publisher: "arXiv:1109.1512 (2011)", note: "Opened 29 December 2026. Read the full text: affiliations, the O1 to O4 definitions and pulse timings, the two-spin Ising runs (61(1)% and 91(1)% against ideal 61% and 98%), the ramped-J run and tangle values, the Ising, XY and XYZ four-step fidelities and gate counts, the three-body and six-body bounds, the 12ⁿ and 2ⁿ(n + 1) + 2ⁿ setting counts, the output-state fidelity tables, the trap parameters, coherence and run times, and the laser intensity error models." },
    { title: "Universal digital quantum simulation with trapped ions (news item)", url: "https://www.uibk.ac.at/en/exphys/research/quantumoptics/news/universal-digital-quantum-simulation-with-trapped-ions/", publisher: "University of Innsbruck, Quantum Optics and Spectroscopy group", note: "Opened 29 December 2026. Checked the citation Science 334, 57 (2011), the description of strings of two to six ions, the Ising and Heisenberg-type constructions, and the remark that full process tomography was done only for two-qubit operations with bounds used for more qubits." },
    { title: "Nature Physics Insight: Quantum simulation (including Blatt and Roos, “Quantum simulations with trapped ions”)", url: "https://www.nature.com/nphys/insight/quantum-simulation/index.html", publisher: "Nature Physics", note: "Opened 29 December 2026. Checked the list of Insight articles, including the review by R. Blatt and C. F. Roos on pages 277–284 and its description as a review of proof-of-principle trapped-ion simulations and future directions." },
    { title: "An Open-System Quantum Simulator with Trapped Ions (Barreiro et al.)", url: "https://arxiv.org/abs/1104.1146", publisher: "arXiv:1104.1146; Nature, DOI 10.1038/nature09801", note: "Opened 29 December 2026. Abstract page: checked the authors, submission on 6 April 2011, up to five qubits, the combination of multi-qubit gates with optical pumping, and the three demonstrations listed." },
    { title: "Digital quantum simulation of spin models with circuit quantum electrodynamics (Salathé et al.)", url: "https://ar5iv.labs.arxiv.org/html/1502.06778", publisher: "arXiv:1502.06778; Physical Review X, DOI 10.1103/PhysRevX.5.021027", note: "Opened 29 December 2026. HTML full text (also opened the arXiv abstract page for the authors and DOI): checked two transmon qubits, the XY gate process fidelity of 95.7%, the Heisenberg result of 86.3% against 87.1% predicted, and the Ising fidelities 98.3% at one step for 2|J|τ = π/4 and 80.7% at five steps for 3π/2." },
    { title: "Digital quantum simulation of fermionic models with a superconducting circuit (Barends et al.)", url: "https://arxiv.org/abs/1501.07703", publisher: "arXiv:1501.07703; Nature Communications, DOI 10.1038/ncomms8654", note: "Opened 29 December 2026. Abstract page: checked the authors including E. Solano and J. M. Martinis, submission on 30 January 2015, Hubbard models with up to four fermionic modes on four qubits, and more than 300 single- and two-qubit gates." },
    { title: "Real-time dynamics of lattice gauge theories with a few-qubit quantum computer (Martinez et al.)", url: "https://arxiv.org/pdf/1605.04570", publisher: "arXiv:1605.04570; Nature, DOI 10.1038/nature18318", note: "Opened 29 December 2026. Full text (and the abstract page for authors, date and DOI): checked four ⁴⁰Ca⁺ qubits, the Schwinger model, over 200 gates and 222 pulses for four steps, the populations of 86, 79, 73 and 69% left in the physical subspace after one to four steps, and the fitted phase-flip error of 0.038 per qubit per step." },
    { title: "Quantum localization bounds Trotter errors in digital quantum simulation (Heyl, Hauke and Zoller)", url: "https://arxiv.org/abs/1806.11123", publisher: "arXiv:1806.11123; Science Advances, DOI 10.1126/sciadv.aau8342", note: "Opened 29 December 2026. Abstract page: checked the authors, the claim that Trotter errors in local observables can stay bounded in system size and time, and the sharp threshold in step size between localized and chaotic regimes." },
    { title: "Toward the first quantum simulation with quantum speedup (Childs, Maslov, Nam, Ross and Su)", url: "https://arxiv.org/abs/1711.10980", publisher: "arXiv:1711.10980; PNAS, DOI 10.1073/pnas.1801723115", note: "Opened 29 December 2026. Abstract page: checked the authors, the focus on spin systems, the finding that quantum signal processing is preferred among rigorously bounded methods and higher-order product formulas when empirical errors are accepted, and the comparison with factoring and chemistry circuit sizes." },
    { title: "Digital quantum magnetism on a trapped-ion quantum computer (Haghshenas et al.)", url: "https://arxiv.org/html/2503.20870v2", publisher: "arXiv:2503.20870, Quantinuum; DOI 10.1038/s41586-026-10445-3", note: "Opened 29 December 2026. HTML full text v2 (also opened the abstract page for authors, dates and DOI): checked 56 qubits on the H2 processor, the transverse-field Ising model with second-order Trotter steps, dt = 0.25/|J| and 20 steps, four layers of N/2 two-qubit gates per step, over 2,000 two-qubit gates in the deepest circuits, and the 99.94(1)% entangler fidelity. Company-affiliated work; figures are the authors’ reported values." },
    { title: "Programmable Quantum Simulations of Spin Systems with Trapped Ions (Monroe et al.)", url: "https://arxiv.org/abs/1912.07845", publisher: "arXiv:1912.07845; Reviews of Modern Physics 93, 025001 (2021)", note: "Opened 29 December 2026. Abstract page: checked the 13 authors, the journal reference, and the review’s scope: spins encoded in ion levels, long-range tunable couplings from optical dipole forces, state preparation, dynamics and applications." },
  ],
};
