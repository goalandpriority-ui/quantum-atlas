import type { DeepProfile } from "../deepTypes";

export const quantumAnnealing: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What Kadowaki and Nishimori simulated in 1998, and what they left for later",
      body: [
        "The paper that named quantum annealing, Kadowaki and Nishimori’s “Quantum annealing in the transverse Ising model” (arXiv cond-mat/9804280, 25 April 1998; Physical Review E 58, 5355), is short and numerical. It takes an Ising energy H₀ = −Σ Jᵢⱼσᶻᵢσᶻⱼ − h Σ σᶻᵢ, with a small longitudinal field h = 0.1 added only to break the up–down symmetry, and adds a transverse term, so that H(t) = H₀ − Γ(t) Σ σˣᵢ. The transverse field Γ(t) plays the part that temperature plays in simulated annealing: large at the start, where it mixes all configurations, and falling to zero, where only H₀ is left.",
        "The authors tried schedules of the forms c/t, c/√t, c/log(t + 1) and −ct, and ran the same functional forms for the temperature of a classical master-equation annealing with Glauber-type single-spin-flip rates. For 8 spins they integrated the Schrödinger equation exactly and measured the overlap of the final state with the ground state of H₀. With a uniform ferromagnet and the schedule 3/√t, the quantum run converged and the classical one stuck in a local minimum with noticeable probability; with a frustrated model (one antiferromagnetic bond) and with random Gaussian couplings of variance 1/N, the quantum run was again better in the cases shown. Their summary is that quantum annealing reached the ground state with larger probability than classical annealing in almost all cases tested under the same schedule.",
        "Two features of the paper framed what followed. The comparison was schedule-for-schedule in arbitrary time units, which the authors themselves flag for the logarithmic schedule. And they note that exact simulation costs 2ᴺ while classical annealing has efficient Monte Carlo versions. What is the fair unit of time, and can classical methods simulate the quantum process well enough to compete, became the field’s two main questions.",
      ],
    },
    {
      heading: "The programmable annealer: its Hamiltonian, its controls and its graph",
      body: [
        "D-Wave’s documentation page “Annealing Implementation and Controls” writes the processor’s Hamiltonian as H = −(A(s)/2) Σ σˣᵢ + (B(s)/2) (Σ hᵢσᶻᵢ + Σ Jᵢⱼσᶻᵢσᶻⱼ), where s, the normalised anneal fraction, runs from 0 (A much larger than B) to 1 (A much smaller than B). The user sets the fields hᵢ and couplings Jᵢⱼ; the shapes of A(s) and B(s) are fixed by the hardware. For a representative Advantage processor the page plots A falling from about 6.5 × 10⁻²⁴ J to zero and B rising from about 0.2 × 10⁻²⁴ to 6.3 × 10⁻²⁴ J, and it states that the QPU generally operates below 20 mK. These are the company’s published figures.",
        "What the user can change is the timing. The same page and the solver-parameter page describe an annealing_time in microseconds (one example processor allows 0.5 to 2,000 µs), pauses and quenches at a chosen s, per-qubit anneal offsets, reverse annealing from a supplied state, an h-gain schedule, and a nanosecond fast-anneal mode for problems with all hᵢ = 0. The auto_scale option, on by default, rescales h and J into range; the example processor lists h in [−4, 4].",
        "The graph is the other fixed ingredient. Johnson and colleagues’ 2011 experiment, as D-Wave’s publication page summarises it, used eight flux qubits with programmable couplings and identified quantum annealing through the way the freeze-out time depended on temperature. Production chips then tiled unit cells into larger graphs, and the table lists the three that D-Wave’s topology page describes.",
      ],
      table: {
        caption: "D-Wave qubit graphs as described on D-Wave’s “QPU Architecture: Topologies” page (company documentation, opened 24 December 2026). The 2,048 figure is this site’s arithmetic, 16 × 16 cells of 8 qubits; the page says “more than 2000 qubits”.",
        headers: ["Graph", "Couplers per qubit", "Unit cell", "System named on the page", "Size stated or computed"],
        rows: [
          ["Chimera", "6", "K₄,₄ bipartite cell of 8 qubits", "D-Wave 2000Q (C16)", "16 × 16 cells = 2,048 qubit sites"],
          ["Pegasus", "15", "24-qubit cell", "Advantage (P16)", "P3 has 144 nodes; P16 total not given in the part read"],
          ["Zephyr", "20 (16 internal, 2 external, 2 odd)", "Two groups of eight half-qubits", "Described as next generation", "Z3 has 336 nodes"],
        ],
      },
      after: [
        "King and colleagues’ 2024–2025 paper adds two concrete instances: an Advantage processor on Pegasus with 5,627 qubits and an Advantage2 prototype on Zephyr with 1,222 qubits, the latter used for most of their main-text results. These are the counts the authors report for their devices.",
      ],
    },
    {
      heading: "A three-job scheduling QUBO, from penalties to Ising fields",
      body: [
        "The instance for this page is a small timetabling task, chosen because it has constraints, unlike the Max-Cut examples in the site’s lessons and lab guides, and because its penalties create the kind of barriers that annealing studies argue about. Three jobs A, B and C each need one of three slots. A and B share an instrument and B and C share a technician, so those pairs must not share a slot. The slot costs, picked for this page so that every job wants slot 1, are A: (0, 2, 3), B: (0, 1, 3), C: (0, 1, 3).",
        "Use bits x_A1, x_A2, x_A3, x_B1, …, x_C3 in that order. The cost to minimise is Σ cⱼₛxⱼₛ + P Σⱼ (Σₛ xⱼₛ − 1)² + P Σₛ (x_Asx_Bs + x_Bsx_Cs). Because x² = x for a bit, each one-hot square expands to P(1 − Σₛ xⱼₛ + 2 Σ_{s<t} xⱼₛxⱼₜ). With P = 4 the diagonal of the upper-triangular QUBO matrix is (−4, −2, −1, −4, −3, −1, −4, −3, −1), each within-job pair has 8, each conflict pair has 4 and the constant is 3P = 12. Every valid schedule then scores exactly its slot cost, which the check script confirms for all 12 valid strings.",
        "Substituting xᵢ = (1 + zᵢ)/2 gives hᵢ = Qᵢᵢ/2 + (sum of i’s couplings)/4 and Jᵢⱼ = Qᵢⱼ/4: h = (3, 4, 4.5, 4, 4.5, 5.5, 3, 3.5, 4.5), J = 2 within each job and 1 on each conflict, offset 24.5, with Ising and QUBO energies checked equal on all 512 strings. Dividing by the largest magnitude, 5.5, mimics automatic scaling and turns the best-to-second gap of 2 into 0.364.",
      ],
      table: {
        caption: "Lowest energies of the 9-bit scheduling QUBO with P = 4, found by enumerating all 512 strings (NumPy 2.5.3, 24 December 2026). Bit order A1 A2 A3 B1 B2 B3 C1 C2 C3.",
        headers: ["Bits", "Schedule", "Energy", "Valid?"],
        rows: [
          ["100 010 100", "A1, B2, C1", "1", "Yes (unique optimum)"],
          ["010 100 010", "A2, B1, C2", "3", "Yes"],
          ["100 001 100", "A1, B3, C1", "3", "Yes"],
          ["001 100 010", "A3, B1, C2", "4", "Yes"],
          ["100 001 010", "A1, B3, C2", "4", "Yes"],
          ["100 010 001", "A1, B2, C3", "4", "Yes"],
          ["001 010 100", "A3, B2, C1", "4", "Yes"],
          ["100 000 100", "A1, B unassigned, C1", "4", "No (lowest invalid string)"],
        ],
      },
      after: [
        "The penalty weight has to be checked. At P = 1 the string 100 000 100, with B unassigned, scores 1 and ties with the optimum; at P = 2 and 3 the optimum is already unique. P = 4 leaves the lowest invalid string 3 units above the optimum, a margin paid for with larger coefficients that compress cost differences after scaling.",
        "The penalties also shape the landscape. Under single bit flips there are 16 local minima: all 12 valid schedules (any one flip breaks a one-hot rule and costs at least 2) and 4 invalid strings. A search over all single-flip paths finds that leaving the second-best schedule A2, B1, C2 for the optimum requires climbing at least 3 units, while leaving A1, B3, C1 needs only 1. These barriers are what the next two sections’ algorithms must get past.",
      ],
    },
    {
      heading: "Simulated annealing on the same instance, schedule stated",
      body: [
        "The classical baseline is Metropolis simulated annealing on the scaled Ising energy. One sweep proposes a flip of each of the 9 spins in turn and accepts it with probability min(1, e^(−βΔE)). The inverse temperature β rises geometrically from 0.1 to 10 over the chosen number of sweeps, in units of 1/(largest coefficient). Each setting was run 20,000 times from random starts, and a run counts as a success only if it ends exactly on A1, B2, C1.",
      ],
      code: {
        caption: "sa_listing_shown.py (the lines below plus “import numpy as np”). Run on 24 December 2026 with Python 3.13, NumPy 2.5.3; output columns are sweeps, success probability p and TTS = sweeps × ln(0.01)/ln(1 − p).",
        lines: [
          "c = np.array([[0, 2, 3], [0, 1, 3], [0, 1, 3]]); P = 4.0; Q = np.zeros((9, 9))",
          "for j in range(3):",
          "    for s in range(3):",
          "        Q[3*j+s, 3*j+s] += c[j, s] - P",
          "        for t in range(s+1, 3): Q[3*j+s, 3*j+t] += 2*P",
          "        if j < 2: Q[3*j+s, 3*j+3+s] += P",
          "lin = np.diag(Q).copy(); W = Q - np.diag(lin)",
          "h = lin/2 + (W.sum(0) + W.sum(1))/4; J = W/4",
          "k = max(abs(h).max(), abs(J).max()); h, J = h/k, (J + J.T)/k",
          "rng = np.random.default_rng(1); target = np.array([1, -1, -1, -1, 1, -1, 1, -1, -1])",
          "for sweeps in [1, 2, 5, 10, 20, 100, 1000]:",
          "    z = rng.choice([-1.0, 1.0], size=(20000, 9))",
          "    for beta in np.geomspace(0.1, 10.0, sweeps):",
          "        for i in range(9):",
          "            dE = -2*z[:, i]*(h[i] + z @ J[:, i])",
          "            flip = rng.random(20000) < np.exp(-beta*np.clip(dE, 0, None))",
          "            z[:, i] = np.where(flip, -z[:, i], z[:, i])",
          "    p = np.all(z == target, axis=1).mean()",
          "    print(sweeps, round(p, 4), round(sweeps*np.log(0.01)/np.log(1 - p), 1))",
          "# output: 1 0.0031 1483.2 | 2 0.038 237.4 | 5 0.2246 90.5 | 10 0.3339 113.3",
          "#         20 0.4599 149.5 | 100 0.674 410.9 | 1000 0.8612 2331.6",
        ],
      },
      after: [
        "Its shape is the standard one in annealing benchmarks: success probability rises with run length, but time-to-solution first falls and then rises, because beyond a point a longer run buys less extra probability than it costs. Here the optimum is 5 sweeps, 45 single-spin updates per run and about 815 updates in total for 99% confidence. One sweep, at p = 0.31%, is only a little better than guessing a random string (p = 1/512 ≈ 0.20%, needing 2,356 guesses).",
        "The final temperature matters as much as the run length. With the same code but β ending at 5 instead of 10, the success rate at 1,000 sweeps levels off at 49.5% in a separate run, close to the 50.4% that a Boltzmann distribution at β = 5 assigns to the optimum: the walker has reached equilibrium at a temperature where the two cost-3 schedules still hold a large share. That is the classical picture of what finite temperature does to an annealer, and it reappears in the hardware section below.",
      ],
    },
    {
      heading: "A simulated transverse-field anneal at eleven anneal times",
      body: [
        "The quantum counterpart was simulated exactly on the 512-dimensional state space, with no noise: H(s) = −((1 − s)/2) Σ Xᵢ + (s/2) E(z), where E is the scaled Ising energy, s = t/T rises linearly, and the state starts in the uniform superposition that is the ground state at s = 0. The Schrödinger equation was integrated in piecewise-constant steps (20 per unit of time, at least 200) with SciPy 1.18.1’s expm_multiply; at T = 20, four times as many steps gave the same success probability to four decimals (0.0962). Time is in units of ħ divided by the largest scaled coefficient, an illustration with no hardware calibration.",
        "Scanning the two lowest eigenvalues of H(s) at 401 values of s gives a minimum gap of g = 0.0930 near s ≈ 0.80 (at s = 1 the gap is 0.182, half of 0.364 because of the factor 1/2 on B). The rough adiabatic estimate T ~ 1/g² ≈ 116 marks where the table below passes 60% success.",
      ],
      table: {
        caption: "Closed-system transverse-field anneal of the 9-bit scheduling instance, linear schedule, exact state-vector simulation (Python 3.13, NumPy 2.5.3, SciPy 1.18.1, 24 December 2026). TTS uses the continuous formula T × ln(0.01)/ln(1 − p); the last column rounds the number of runs up to a whole number, as Rønnow et al. do.",
        headers: ["Anneal time T", "P(optimum)", "P(any valid schedule)", "Runs for 99%", "TTS", "TTS with whole runs"],
        rows: [
          ["1", "0.0025", "0.0287", "1,874.3", "1,874", "1,875"],
          ["2", "0.0044", "0.0479", "1,054.3", "2,109", "2,110"],
          ["5", "0.0201", "0.1619", "226.8", "1,134", "1,135"],
          ["10", "0.0415", "0.1939", "108.6", "1,086", "1,090"],
          ["20", "0.0962", "0.3144", "45.5", "910", "920"],
          ["50", "0.3105", "0.6129", "12.4", "619", "650"],
          ["100", "0.6093", "0.8787", "4.9", "490", "500"],
          ["150", "0.7653", "0.9535", "3.2", "477", "600"],
          ["200", "0.8596", "0.9804", "2.35", "469", "600"],
          ["300", "0.9462", "0.9967", "1.6", "473", "600"],
          ["500", "0.9920", "0.9995", "1.0", "500", "500"],
        ],
      },
      after: [
        "Three things are visible. Short anneals mostly land on valid but wrong schedules or on invalid strings, as one expects when amplitude leaves the ground state at the small gap. The continuous TTS has a broad minimum around T = 200 (469 units), so for this instance there is little to gain by tuning T precisely anywhere between 100 and 300. And rounding runs up to whole numbers moves the optimum: with whole runs, T = 100 (5 runs) and T = 500 (1 run) tie at 500, while T = 150 to 300 cost 600. A benchmark that reports one form but optimises the other can shift its answer by 20% on an instance this small.",
        "The table is not a comparison with simulated annealing: a sweep of 9 Metropolis updates and a unit of ħ/E are different things, and turning either into seconds needs a clock rate on one side and a calibrated energy scale on the other. Real benchmarks time both on actual equipment, and the choice of classical equipment changes the ratio by orders of magnitude.",
      ],
    },
    {
      heading: "Finite temperature, freeze-out and why a real annealer is a sampler",
      body: [
        "A real processor is not the closed system of the previous section. Its qubits exchange energy with an environment below 20 mK, a temperature D-Wave’s documentation states, which is small but not negligible next to problem energies after scaling. Early in the anneal, when the transverse term is large, the environment can relax the qubits toward low-energy states of H(s); late in the anneal, as A(s) falls, the dynamics slow and eventually freeze, and the distribution of answers stops changing. Johnson and colleagues’ 2011 signature of quantum annealing was precisely about how that freeze-out time depends on temperature.",
        "A crude but useful model of the output is a Boltzmann distribution of the problem energy at some effective temperature set by where freeze-out happens. The model is an illustration for this page, not a description of any device; the table applies it to the 9-bit instance, with kT in units of the largest scaled coefficient.",
      ],
      table: {
        caption: "Boltzmann probabilities for the scaled 9-bit scheduling instance at four effective temperatures (NumPy 2.5.3, 24 December 2026; an illustration, not a device model fitted to data).",
        headers: ["Effective kT", "P(optimum)", "P(any valid schedule)", "Runs for 99%"],
        rows: [
          ["0.10", "0.926", "0.992", "1.77"],
          ["0.25", "0.349", "0.731", "10.71"],
          ["0.50", "0.090", "0.380", "48.72"],
          ["1.00", "0.025", "0.171", "180.96"],
        ],
      },
      after: [
        "Two consequences follow. A slower anneal cannot push the success rate above the equilibrium value at the freeze-out temperature, so time-to-solution on hardware can plateau where the closed-system table keeps improving. And scaling matters: making P larger to protect the constraints shrinks the scaled gap between good and bad schedules, which raises the effective temperature in problem units. This is one reason practitioners tune penalty weights and use features such as anneal pauses near freeze-out, and why the ground-state probability on hardware is measured rather than predicted.",
      ],
    },
    {
      heading: "Time-to-solution and the five kinds of speed-up Rønnow and colleagues defined",
      body: [
        "Rønnow, Wang, Job, Boixo, Isakov, Wecker, Martinis, Lidar and Troyer (arXiv:1401.2910; Science 2014) gave the field its vocabulary. The number of repetitions needed to find the ground state at least once with probability p is R = ⌈log(1 − p)/log(1 − s)⌉ for single-run success s, with p = 0.99; pure annealing time is R·tₐ, and wall-clock time adds programming per gauge and readout per run. Speed-up is the ratio of classical to quantum time as a function of size N, and the paper distinguishes provable speed-up (no classical algorithm can do better), strong speed-up (against the best classical algorithm, known or not), quantum speed-up (against the best available classical algorithm), potential speed-up (against some chosen classical algorithm, easily inflated by a weak choice) and limited speed-up (against classical algorithms that implement the same idea, such as SA or simulated quantum annealing against QA).",
        "The study ran random spin glasses with fields hᵢ = 0 and couplings drawn from 2r values ±1/r, …, ±1 for ranges r = 1, 3 and 7, the upper limit set by about four bits of coupler precision, on a D-Wave Two with 503 working qubits of 512, against SA and path-integral simulated quantum annealing on classical hardware. It found time-to-solution scaling as exp(c√N) for all three, consistent with the √N treewidth of the Chimera graph, and no evidence of limited quantum speed-up across the data set. Instance-by-instance, at r = 1 the hardest instances hinted at a possible advantage, which the authors called inconclusive.",
        "Its most reused point concerns anneal time: the D-Wave Two’s shortest anneal, 20 µs, was always longer than optimal, which inflates small-N times, flattens the measured scaling and can fake a speed-up, as the authors show with simulated quantum annealing at a fixed long time.",
      ],
      table: {
        caption: "Repetitions for 99% confidence, R = ln(0.01)/ln(1 − p), and the whole-number version used by Rønnow et al. (computed with Python 3.13, 24 December 2026). The last row multiplies a 20 µs anneal by the continuous R.",
        headers: ["Single-run success p", "R (continuous)", "R (whole runs)", "Pure anneal time at 20 µs per run"],
        rows: [
          ["0.5", "6.64", "7", "133 µs"],
          ["0.1", "43.71", "44", "874 µs"],
          ["0.01", "458.21", "459", "9.16 ms"],
          ["0.001", "4,602.87", "4,603", "92.1 ms"],
        ],
      },
    },
    {
      heading: "Benchmark and simulation claims from 2011 to 2026, as the authors report them",
      body: [
        "Each row gives the authors’ own numbers; rows are not comparable, since instances, devices, rivals and timing rules differ.",
      ],
      table: {
        caption: "Selected annealing experiments and responses. All figures are the authors’ reported values from the arXiv pages or full texts opened on 24 December 2026; D-Wave figures are the company’s or its researchers’ claims.",
        headers: ["Year", "Authors (device)", "Instances and size", "Reported result", "Stated caveat"],
        rows: [
          ["2011", "Johnson et al., D-Wave (8 flux qubits)", "Programmable 8-spin Ising networks", "Freeze-out time’s temperature dependence distinguished quantum from thermal annealing", "A physics demonstration, not a speed test"],
          ["2014", "Rønnow et al. (D-Wave Two, 503 qubits)", "Random spin glasses, r = 1, 3, 7, up to 503 spins", "No evidence of limited quantum speed-up over SA; all methods scale as exp(c√N)", "20 µs minimum anneal was longer than optimal, so scaling is a lower bound"],
          ["2016", "Denchev et al., Google (D-Wave 2X, 1,152 sites)", "Weak–strong cluster networks, 180 to 945 variables", "About 1.8 × 10⁸ faster than single-core SA at 99% success, 945 variables; similar prefactor over quantum Monte Carlo", "Same scaling as QMC; other classical heuristics are faster, so no quantum speed-up claimed"],
          ["2018", "Albash and Lidar (D-Wave 2000Q, over 2,000 qubits)", "Instances built so the optimal anneal time is visible", "Scaling advantage over SA with 95% confidence over the sizes tested", "No quantum speed-up; simulated quantum annealing scaled best"],
          ["2024–25", "King et al., D-Wave and collaborators (Advantage 5,627 and Advantage2 prototype 1,222 qubits)", "Quench dynamics of spin glasses on 2D, 3D, diamond (up to 567 spins) and biclique lattices", "Correlation errors that MPS, PEPS and neural states did not match in reasonable time; MPS cost extrapolated to millions of years on Frontier", "A simulation claim, not optimisation; classical methods keep improving"],
          ["2025–26", "Tindall et al. (classical tensor networks)", "Spin-glass annealing dynamics like those of the Advantage2 experiments, hundreds of qubits", "Belief-propagation tensor networks reach state-of-the-art accuracy with modest resources", "Abstract does not say every King et al. case was reproduced"],
        ],
      },
      after: [
        "Denchev and colleagues report that SA needed about 10⁹ restarts for the median 945-variable instance, each of 945 × 5 × 10⁴ spin updates at about 0.2 ns. Multiplying, which is this site’s arithmetic, gives 4.7 × 10¹⁶ updates, about 9.5 × 10⁶ seconds or 109 days on one core. The paper notes the restarts could run in parallel and that the Hamze–de Freitas–Selby algorithm, which groups qubits into large blocks, avoids the barrier that makes these instances hard for SA.",
        "King and colleagues report, for one 6 × 6 instance, a correlation error of 0.059 for the processor against 0.081 for a matrix-product-state simulation with bond dimension 64, at quench times near 2, 7 and 20 ns; their extrapolation needs bond dimensions near 10⁷ for 3D and biclique problems and 10¹¹ for diamond lattices. Tindall and colleagues instead used belief propagation on lattice-shaped tensor networks, which avoids one long chain of tensors; their fourth version is dated 27 May 2026.",
      ],
    },
    {
      heading: "Embedding the scheduling instance on sparse hardware",
      body: [
        "The 9-bit instance has 15 couplings: three triangles (one per job, from the one-hot squares) and six conflict edges linking A to B and B to C slot by slot. Every B bit has 4 partners and every A or C bit has 3, well under Chimera’s 6 couplers per qubit, so degree is not the obstacle. The obstacle is the triangles. Chimera is bipartite: colouring each vertical qubit in cell (row, column) by the parity of row + column and each horizontal qubit by the opposite parity gives every coupler two different colours, which the check script confirms on a 3 × 3 Chimera patch. A bipartite graph has no odd cycles, so no triangle can sit on three single qubits; at least one bit in each job must become a chain of two or more physical qubits.",
        "Vicky Choi’s 2008 paper on minor embedding (arXiv:0804.4884) frames this in two parts: find a minor embedding of the problem graph in the hardware graph, then set the parameters of the embedded Hamiltonian so that its ground state still encodes the answer, which includes the ferromagnetic strength that holds each chain together. Her worked case is maximum independent set. For the scheduling instance that means one more weight to tune on top of P: the chain coupling must be strong enough that breaking a chain costs more than any gain from breaking it, yet not so strong that, after scaling to the hardware range, the slot costs of 1 and 2 become smaller than the device’s precision allows.",
        "Pegasus and Zephyr have odd couplers, so triangles can be placed directly, which is one practical reason the newer graphs embed constraint-heavy QUBOs more compactly. The site’s lesson on annealing and gate models works the counting for a 150-variable complete graph on Pegasus; this page does not repeat it.",
      ],
    },
    {
      heading: "Reading an annealing headline: questions with numbers attached",
      body: [
        "Each question below comes from a failure mode named in one of the cited papers.",
      ],
      bullets: [
        "Which kind of speed-up? Rønnow et al.’s five definitions separate a win over simulated annealing (limited or potential) from a win over the best classical method (quantum or strong).",
        "Was the anneal time optimised at every size? If the shortest available time is longer than optimal, as with the D-Wave Two’s 20 µs, small sizes look slow and the scaling looks better than it is.",
        "Is the result a prefactor or a slope? Denchev et al.’s 10⁸ was a constant factor against quantum Monte Carlo, with the same scaling.",
        "What was timed? Pure anneal time R·tₐ, or wall-clock including programming and readout, and on how many classical cores?",
        "Is the claim about optimisation or about simulating the device’s own physics? King et al.’s claim is the second kind.",
        "Has a classical group answered yet? Tindall et al. posted their tensor-network study within about a year of the King et al. preprint and revised it into 2026.",
        "How large is the success probability? On this page’s instance, moving p from 0.10 to 0.86 cut the repetition count from 45.5 to 2.35; at p = 0.001 a 20 µs anneal needs about 92 ms of pure anneal time for 99% confidence.",
      ],
      after: [
        "These questions do not settle whether annealing will become useful for optimisation; they show exactly what was compared with what.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Annealing in the Transverse Ising Model", url: "https://arxiv.org/pdf/cond-mat/9804280", publisher: "arXiv PDF (T. Kadowaki, H. Nishimori); DOI 10.1103/PhysRevE.58.5355", note: "Opened 24 December 2026. Full text: H(t) = H₀ − Γ(t)Σσˣ with h = 0.1, schedules c/t, c/√t, c/log(t + 1) and −ct, the master-equation SA comparison with Glauber rates, N = 8 ferromagnetic, frustrated and SK-type models, the conclusion that QA reached the ground state with higher probability in almost all cases, and the remark that exact simulation scales as 2ᴺ. The abstract page (submitted 25 April 1998) was also opened." },
    { title: "Quantum Annealing with Manufactured Spins", url: "https://www.dwavequantum.com/resources/publication/quantum-annealing-with-manufactured-spins/", publisher: "D-Wave publication page (M. W. Johnson et al., 2011)", note: "Opened 24 December 2026. Company page summarising the 2011 paper: eight superconducting flux qubits with programmable couplings, a quantum annealing signature distinguished from thermal annealing by the temperature dependence of the freeze-out time; links to the article at nature.com." },
    { title: "Annealing Implementation and Controls", url: "https://docs.dwavequantum.com/en/latest/quantum_research/annealing.html", publisher: "D-Wave documentation", note: "Opened 24 December 2026. The H = −A(s)/2 Σσˣ + B(s)/2(Σhσᶻ + ΣJσᶻσᶻ) form, s as normalised anneal fraction, operation below 20 mK, representative Advantage A(s) and B(s) values near 6.5 × 10⁻²⁴ J, anneal offsets, pause and quench, reverse annealing, h-gain, fast anneal limited to h = 0, and an example annealing_time_range of 0.5 to 2,000 µs. The solver-parameters page (auto_scale default, example h_range [−4, 4]) was opened the same day." },
    { title: "D-Wave QPU Architecture: Topologies", url: "https://docs.dwavesys.com/docs/latest/c_gs_4.html", publisher: "D-Wave documentation", note: "Opened 24 December 2026. Chimera degree 6 with K₄,₄ 8-qubit cells and the 2000Q’s C16 graph, Pegasus degree 15 with 24-qubit cells and Advantage’s P16 graph, Zephyr degree 20 (16 internal, 2 external, 2 odd), P3 = 144 nodes and Z3 = 336 nodes." },
    { title: "Minor-Embedding in Adiabatic Quantum Computation: I. The Parameter Setting Problem", url: "https://arxiv.org/abs/0804.4884", publisher: "arXiv (V. Choi), 2008", note: "Opened 24 December 2026. Abstract page: QUBO solvable on an Ising adiabatic processor if minor-embedded in the hardware graph; the reduction split into finding the embedding and setting parameters; maximum independent set as the worked case; submitted 30 April 2008." },
    { title: "Defining and detecting quantum speedup", url: "https://arxiv.org/pdf/1401.2910", publisher: "arXiv PDF (T. F. Rønnow, Z. Wang, J. Job, S. Boixo, S. V. Isakov, D. Wecker, J. M. Martinis, D. A. Lidar, M. Troyer); DOI 10.1126/science.1252319", note: "Opened 24 December 2026. Full text: R = ⌈log(1 − p)/log(1 − s)⌉ with p = 0.99, pure and wall-clock time definitions, the provable, strong, quantum, potential and limited speed-up definitions, D-Wave Two with 503 of 512 qubits, couplings at ranges r = 1, 3, 7 with h = 0, the 20 µs minimum anneal being longer than optimal, exp(c√N) scaling and no evidence of limited speed-up." },
    { title: "What is the Computational Value of Finite Range Tunneling?", url: "https://arxiv.org/pdf/1512.02206", publisher: "arXiv PDF (V. S. Denchev, S. Boixo, S. V. Isakov, N. Ding, R. Babbush, V. Smelyanskiy, J. Martinis, H. Neven); DOI 10.1103/PhysRevX.6.031015", note: "Opened 24 December 2026. Full text: weak–strong cluster construction on Chimera cells, sizes 180 to 945, D-Wave 2X with 1,152 sites at about 12 mK and 20 µs anneals, the 1.8 × 10⁸ factor over single-core SA at 99% success, SA restart and update counts, the QMC prefactor with equal scaling, and the statement that faster classical heuristics such as Hamze–de Freitas–Selby exist so no quantum speed-up is claimed." },
    { title: "Demonstration of a scaling advantage for a quantum annealer over simulated annealing", url: "https://arxiv.org/abs/1705.07452", publisher: "arXiv (T. Albash, D. A. Lidar); DOI 10.1103/PhysRevX.8.031016", note: "Opened 24 December 2026. Abstract page (v3, 6 August 2018): instances with verifiable optimal anneal time on a D-Wave 2000Q with more than 2,000 qubits, scaling advantage over SA with 95% confidence over the tested sizes, no quantum speed-up, simulated quantum annealing scaling best." },
    { title: "Beyond-classical computation in quantum simulation", url: "https://arxiv.org/pdf/2403.00910", publisher: "arXiv PDF (A. D. King et al.); DOI 10.1126/science.ado6285", note: "Opened 24 December 2026. Full text (first 100,000 characters): Advantage (Pegasus, 5,627 qubits) and Advantage2 prototype (Zephyr, 1,222 qubits), 2D, 3D, diamond (up to 567 spins) and biclique lattices, quench times near 2, 7 and 20 ns, the correlation error metric with a 6 × 6 example of 0.059 against 0.081 for MPS at χ = 64, and the extrapolated MPS cost of millions of years on Frontier. The abstract page (v1 1 March 2024, v2 14 October 2025) was also opened." },
    { title: "Dynamics of disordered quantum systems with two- and three-dimensional tensor networks", url: "https://arxiv.org/abs/2503.05693", publisher: "arXiv (J. Tindall, A. Mello, M. Fishman, M. Stoudenmire, D. Sels)", note: "Opened 24 December 2026. Abstract page (submitted 7 March 2025, v4 27 May 2026): belief-propagation tensor-network simulation of spin-glass annealing dynamics of the kind run on Advantage2, scaling in 2D and 3D to hundreds of qubits, state-of-the-art accuracy with modest resources, and a Kibble–Zurek check." },
  ],
};
