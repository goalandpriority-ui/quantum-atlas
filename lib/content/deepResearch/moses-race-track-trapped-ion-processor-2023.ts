import type { DeepProfile } from "../deepTypes";

export const mosesRaceTrackTrappedIonProcessor2023Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "From a straight trap to a closed loop",
      body: [
        "The H1 machines that came before H2 used a straight linear trap. Pino and colleagues, in their 2021 Nature paper on the first version, showed that ions could be split, moved and recombined between zones while keeping errors low; its abstract reports four- and six-qubit circuits and a quantum volume of 64. In a straight trap, a qubit that has to meet a partner at the far end must travel the length of the line and then back. Bending the line into a loop, as H2 does, gives ions a second route: the paper’s compiler moves them in whichever direction around the oval is shorter.",
        "The loop also changes the wiring problem. In a segmented trap, each electrode normally needs its own voltage source, and the number of sources grows with the length of the trap. The H2 trap has 376 electrodes but only 268 independent voltage sources and a single RF drive, according to the paper. The saving comes from the curved conveyor sections, where three shared signals, which the authors label a, b and c, are broadcast to repeating electrodes and move 20 potential wells on each side like a conveyor belt. That is 108 electrodes that do not need a source of their own, or about 8.4 voltage sources per qubit for 32 qubits, computed for this page from the paper’s counts.",
        "The straight sides hold the working zones. Four gate zones, DG01 to DG04, are spaced 750 µm apart on one side and do every gate, state preparation and measurement. Four more zones on the opposite side, UG01 to UG04, are used only to rearrange ions in this first configuration. The authors write that adding one more pair of two-qubit gate beams would let the other side gate as well, and that the configuration described is “only the first of the H2 series.”",
      ],
      bullets: [
        "Qubit ion: ¹⁷¹Yb⁺, hyperfine clock states |F=0, m_F=0⟩ and |F=1, m_F=0⟩.",
        "Coolant ion: ¹³⁸Ba⁺, one per qubit, cooled with sheet beams during transport and by resolved-sideband cooling before two-qubit gates.",
        "Two-qubit gate: two Yb–Ba pairs merged into a four-ion Yb–Ba–Ba–Yb crystal.",
        "Batches: for 32-qubit circuits, four batches of eight ions, shifted into the four gate zones one batch at a time, so up to four two-qubit gates run per round.",
        "Loading: about 1.2 ms per Yb⁺ ion and 40 ms per Ba⁺ ion; three to four minutes for all 32 pairs; 10 to 15 s to replace a lost pair (paper).",
      ],
    },
    {
      heading: "Where the time in one shot goes",
      body: [
        "Table I of the paper splits the wall-clock time of one shot of each benchmark into three parts: quantum operations (gates, preparation and measurement), transport, and cooling. The split is the clearest picture in the paper of what a QCCD machine spends its time on. The table below takes the authors’ shot times, gate counts and percentages and converts them into seconds and into time per two-qubit gate. The per-gate column is wall-clock time divided by gate count, computed for this page; it is not the duration of a gate pulse.",
      ],
      table: {
        caption: "Shot time budget from the paper’s Table I; the last three columns are computed for this page from the paper’s percentages",
        headers: ["Circuit", "Qubits", "2Q gates", "Shot time", "Transport", "Cooling", "Wall-clock per 2Q gate"],
        rows: [
          ["Quantum volume", "16", "310", "1.23 s", "0.64 s (52%)", "0.58 s (47%)", "3.97 ms"],
          ["Random circuit sampling", "32", "172", "0.72 s", "0.48 s (67%)", "0.23 s (32%)", "4.19 ms"],
          ["Mirror benchmarking, ℓ = 10", "32", "320", "1.05 s", "0.70 s (67%)", "0.34 s (32%)", "3.28 ms"],
          ["GHZ state", "32", "31", "0.18 s", "0.12 s (64%)", "0.06 s (34%)", "5.81 ms"],
          ["Ising dynamics, Jt = 7", "32", "288", "0.59 s", "0.28 s (48%)", "0.30 s (51%)", "2.05 ms"],
          ["QAOA with qubit reuse, p = 1", "32 (130 nodes)", "195", "2.83 s", "2.09 s (74%)", "0.71 s (25%)", "14.5 ms"],
          ["HoloQUADS, t = 24", "32", "2,130", "20.6 s", "13.8 s (67%)", "6.59 s (32%)", "9.67 ms"],
        ],
      },
      after: [
        "Two things stand out. Quantum operations take 1% or 2% of every shot, so even a perfect, instant gate would barely change the run time; faster transport and cooling would. And the time per gate varies by a factor of about seven between circuits, from about 2 ms in the Ising circuit, whose gates are regular and nearby, to 14.5 ms in the qubit-reuse QAOA, whose 130 measurements on 32 qubits need mid-circuit measurement, reset and extra rearranging.",
        "The budget also sets the cost of a benchmark. The quantum volume run used 200 circuits of 100 shots. At 1.23 s per shot that is 24,600 s, about 6.8 hours of machine time, ignoring calibration and reloading (computed for this page). A random circuit sampling run of 10 circuits and 100 shots on 32 qubits is about 720 s at 0.72 s per shot.",
      ],
    },
    {
      heading: "Equation 1: an effective gate error assembled from parts",
      body: [
        "The paper’s central modelling step is short. Its native two-qubit gate is UZZ(θ) = exp(−iθZZ/2) for any θ from 0 to π/2. The authors benchmarked it at angles in steps of π/8 and fitted the average infidelity to a straight line, (2.9(2) θ/π + 0.46(6)) × 10⁻³. The constant 0.46 × 10⁻³ is what remains at very small angles; the slope is the part that grows with how much entangling the gate does.",
        "Every two-qubit gate in a real circuit also involves moving two qubits into a gate zone and later out again. The transport test, which shuffles all 32 qubits as if for two-qubit gates but without firing the gate lasers, gives an error of 2.2(3) × 10⁻⁴ per single-qubit Clifford, which the authors attribute mainly to memory error during transport and waiting. Equation 1 adds twice this value to the gate fit, one for each qubit in the gate: 0.46 + 2 × 0.22 = 0.90, so ε_eff = (2.9 θ̄/π + 0.9) × 10⁻³, where θ̄ is the average gate angle in the circuit.",
        "Table III of the paper then compares this prediction with the effective error inferred from three system benchmarks, each of which has a different average angle. The predicted column below is recomputed for this page from Equation 1; it matches the paper’s printed predictions to the precision shown.",
      ],
      table: {
        caption: "Effective two-qubit error, in units of 10⁻³: average angles, inferred values and printed predictions from the paper’s Table III; recomputed column for this page",
        headers: ["Benchmark", "Average angle θ̄", "Inferred from data", "Predicted (paper)", "Equation 1 recomputed"],
        rows: [
          ["Mirror benchmarking", "0.5π", "2.6(2)", "2.4(1)", "2.35"],
          ["Quantum volume", "0.35π", "1.7(1)", "1.9(1)", "1.92"],
          ["Random circuit sampling", "0.42π", "1.9(2)", "2.1(1)", "2.12"],
        ],
      },
      after: [
        "The model gets the size of the error right in all three cases but is off by about 10% to 13% of the inferred value, in different directions. The authors say exact agreement was never expected, because memory error depends strongly on how a given circuit moves its ions. For quantum volume they add a specific reason: gates there often follow each other on the same qubits with little delay, while the model assumes a full random rearrangement between them, so it charges too much memory error. The value of the exercise is that a reader can see which parts dominate: at θ̄ = 0.5π the gate itself accounts for 1.91 of the 2.35, and transport for the remaining 0.44.",
      ],
    },
    {
      heading: "Worked example: predicting the quantum volume pass from components",
      body: [
        "This example, done for this page, follows one path from component numbers to the 68.2% heavy-output probability the paper reports. It uses a simple model of our choosing, global depolarizing noise, which the paper does not use for this purpose; the point is to show how the numbers connect, not to reproduce the authors’ analysis.",
        "Step 1, the effective gate error. Equation 1 at the quantum volume average angle θ̄ = 0.35π gives ε_eff = (2.9 × 0.35 + 0.9) × 10⁻³ = 1.92 × 10⁻³. The value the paper infers from its quantum volume data is lower, 1.7 × 10⁻³. We carry both.",
        "Step 2, average to process infidelity. Randomized benchmarking reports average infidelity. The chance that a gate leaves the state untouched, which is what multiplies through a circuit, is the process fidelity. For two qubits (dimension d = 4) process infidelity is (d + 1)/d = 5/4 times the average infidelity. So 1.92 × 10⁻³ becomes 2.40 × 10⁻³, and 1.7 × 10⁻³ becomes 2.125 × 10⁻³.",
        "Step 3, circuit fidelity. The quantum volume run averaged 296 two-qubit gates per circuit. If each gate succeeds independently, circuit fidelity F = (1 − 2.40 × 10⁻³)²⁹⁶ ≈ 0.49 with the predicted error, or (1 − 2.125 × 10⁻³)²⁹⁶ ≈ 0.53 with the inferred one.",
        "Step 4, heavy-output probability. Under global depolarizing noise the output is the ideal distribution with probability F and uniform noise otherwise. An ideal random 16-qubit circuit gives heavy outputs with probability close to (1 + ln 2)/2 ≈ 0.847, the value Cross and colleagues derived for large circuits; a uniform distribution gives 0.5. So h ≈ 0.847F + 0.5(1 − F). With F = 0.49 that is about 0.670; with F = 0.53 it is about 0.685. The measured value was 0.682, and the pass line is 2/3 ≈ 0.667.",
        "The example shows how thin the margin was. Using the component-based error, H2 would sit almost exactly on the pass line at 16 qubits; using the error inferred from the data, it clears it by under two percentage points, close to the measured 1.5 points.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output, line by line: 0.8464 / 0.00192 0.492 0.67 / 0.0017 0.533 0.685 (average error, circuit fidelity F, heavy-output probability h; first the Equation 1 prediction, then the value inferred from data).",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(7)",
          "h_ideal = []",
          "for _ in range(20):",
          "    p = rng.exponential(size=2**16)    # Porter-Thomas, 16 qubits",
          "    p /= p.sum()",
          "    h_ideal.append(p[p > np.median(p)].sum())",
          "h_ideal = float(np.mean(h_ideal))",
          "print(round(h_ideal, 4))",
          "theta_bar = 0.35                       # in units of pi (Table III)",
          "eps_pred = 1e-3 * (2.9 * theta_bar + 0.9)",
          "for eps_avg in (eps_pred, 1.7e-3):     # predicted, then inferred",
          "    eps_proc = eps_avg * 5 / 4         # average -> process, d = 4",
          "    F = (1 - eps_proc) ** 296          # mean 2Q gate count",
          "    h = F * h_ideal + (1 - F) * 0.5",
          "    print(round(eps_avg, 5), round(F, 3), round(h, 3))",
        ],
      },
      after: [
        "The listing draws exponential (Porter–Thomas) output probabilities for 2¹⁶ outcomes to estimate the ideal heavy-output probability at 16 qubits, 0.8464, rather than using the large-size formula, 0.8466; the two agree to three decimal places. The model is too crude to say where the pass would stop. Scaling the gate count by 17/16 for a 17-qubit test, as a further illustration, gives h ≈ 0.663 with the predicted error and 0.678 with the inferred one, one on each side of the line.",
      ],
    },
    {
      heading: "How sure is 68.2%? The confidence question",
      body: [
        "Quantum volume, as Cross and colleagues defined it in 2019, passes at a given size when the heavy-output probability exceeds 2/3 with two-sigma confidence. Their appendix uses a normal approximation in which, after some algebra, the standard error of the estimate is √(h(1 − h)/n_c), where n_c is the number of circuits. It treats each circuit as a single trial, whatever the number of shots.",
        "Apply that rule to H2’s result, as a check done for this page. With h = 0.682 and n_c = 200, the standard error is √(0.682 × 0.318 / 200) ≈ 0.033, and the two-sigma lower bound is about 0.616, well below 2/3. To pass by this rule at the same h, a run would need more than 4h(1 − h)/(h − 2/3)² ≈ 3,690 circuits. The earlier 2¹⁵ result in the paper, h = 70.9% over 100 circuits, has the same issue: lower bound about 0.618, and more than about 460 circuits needed.",
        "The paper instead reports that both results clear the threshold with more than two-sigma confidence using a semi-parametric bootstrap. That method follows Baldwin, Mayer, Brown, Ryan-Anderson and Hayes, Quantinuum authors who argued in Quantum in 2022 that the original construction does not give the coverage it claims: it falls short for single-shot experiments and is overly cautious at typical shot numbers. Their method uses the shot-level data and needs fewer circuits to pass.",
      ],
      after: [
        "This is a fair statistical point, and Baldwin and colleagues published it with their reasons. It also means that the 2¹⁶ figure depends on which confidence method a reader accepts. Comparisons of quantum volume between companies that use different interval methods are therefore not exactly like for like, and the 1.5-point margin above 2/3 is thinner than the headline number suggests.",
      ],
    },
    {
      heading: "Random circuits, GHZ states and what a simple model misses",
      body: [
        "The random circuit sampling section offers a neat internal check. The authors fit the decay of the linear cross-entropy score with circuit size and report a process infidelity per two-qubit gate of 2.4(2) × 10⁻³ and, equivalently, an average infidelity of 1.9(2) × 10⁻³. The two numbers are linked by the same 5/4 factor used above: 1.9 × 5/4 = 2.375. The randomized benchmarking value, 1.83 × 10⁻³ average, corresponds to a process infidelity of about 2.29 × 10⁻³.",
        "As an illustration for this page, take the 32-qubit random circuit in Table I, with 172 two-qubit gates. If each gate has process infidelity 2.4 × 10⁻³ and errors multiply independently, the expected circuit fidelity is (1 − 0.0024)¹⁷² ≈ 0.66. The paper shows the measured scores only in a figure, so this page does not quote a measured 32-qubit value. What the estimate says is that roughly a third of the signal is lost at the largest size, which is why the authors could still score the circuits classically and why they call this size classically feasible.",
        "The GHZ state is harder to budget. A 32-qubit log-depth GHZ circuit in Table I has 31 two-qubit gates and 32 measurements. Using Equation 1 at θ = π/2 (2.35 × 10⁻³ average, 2.94 × 10⁻³ process) gives (1 − 0.00294)³¹ ≈ 0.91 for the gates, and the measurement error of 1.6 × 10⁻³ per qubit gives (1 − 0.0016)³² ≈ 0.95, for a product of about 0.87. The measured fidelity was 0.82(1). The paper gives no GHZ error budget, so this page cannot say where the remaining loss comes from. One plausible contributor is that a GHZ state’s coherence is very sensitive to phase errors on any of its 32 qubits during transport, but that is a reasoned guess, not a result from the paper.",
      ],
    },
    {
      heading: "H1 to H2 to Helios in numbers",
      body: [
        "The table lines up the numbers from the sources opened for this page. Each row comes from a different paper or company post, measured at a different time with different methods, so the table shows direction, not a strict comparison. Company posts are marked as claims.",
      ],
      table: {
        caption: "Quantinuum QCCD generations as reported in each source; values are the sources’ own",
        headers: ["Year and source", "Machine", "Qubits", "Two-qubit error", "Quantum volume"],
        rows: [
          ["2021, Pino et al. (Nature)", "Honeywell QCCD system", "Four- and six-qubit circuits", "Not in abstract", "2⁶ = 64"],
          ["2022, Quantinuum news post (claim)", "H1-1", "Not stated", "About 2.9 × 10⁻³ (99.71(3)% fidelity)", "2¹³ = 8,192"],
          ["2023, this paper", "H2", "32", "1.83(5) × 10⁻³", "2¹⁶ = 65,536"],
          ["2024, DeCross et al.", "H2 upgraded", "Up to 56", "About 1.57 × 10⁻³ (99.843(5)% fidelity)", "Not reported"],
          ["2025, Quantinuum blog (claim)", "H2", "Not stated", "Not stated", "2²³ = 8,388,608"],
          ["2025, Ransford et al.", "Helios", "98", "7.9(2) × 10⁻⁴", "Not in abstract"],
        ],
      },
      after: [
        "Read as a sequence, the two-qubit error fell by about 1.6 times from the 2022 H1-1 figure to this paper, and by about 2.3 times again from this paper to Helios (both ratios computed for this page). Measurement error fell faster: Ransford and colleagues report 4.8(6) × 10⁻⁴ for Helios, about a third of H2’s 1.6 × 10⁻³. The single-qubit error, 2.5 × 10⁻⁵, is the same in both papers. Quantum volume rose 128 times on H2 between this paper and May 2025, a rise that reflects compilers, calibration and statistical method as well as hardware.",
        "Helios changed the layout as well as the ion. Its abstract describes ¹³⁷Ba⁺ qubits and a rotatable storage ring linked through a junction to two operation regions, the junction being exactly the feature the H2 paper lists as future work.",
      ],
    },
    {
      heading: "Common misreadings of the H2 paper",
      body: [
        "The paper is long, data-heavy and was widely covered at launch, which has led to some recurring errors in summaries of it.",
      ],
      bullets: [
        "“H2 uses junctions.” It does not, in this paper. The race track is one closed linear channel. The authors name junction transport and truly two-dimensional traps as future directions.",
        "“H2 showed quantum advantage in 2023.” The paper says the 32-qubit random circuits are within the classically feasible regime, and Quantinuum’s launch post says the launch configuration could be emulated classically. The 2024 argument for classical hardness, by DeCross and colleagues, used 56 qubits.",
        "“Quantum volume 2¹⁶ means 32-qubit circuits.” The test used 16-qubit circuits of matching depth. Quantum volume is two to the power of the largest such size that passes, not the machine’s qubit count.",
        "“Two-qubit error 1.8 × 10⁻³ means a 100-gate circuit fails 18% of the time.” That uses average rather than process infidelity and ignores transport and memory error. The paper’s own effective error, 1.7 to 2.6 × 10⁻³ depending on the circuit, is the better number for whole circuits.",
        "“The repetition code showed error correction beating physical qubits.” The paper reports that larger codes do better and that bit-flip codes beat phase-flip codes, not that logical errors fell below physical ones. Repetition codes protect against only one type of error.",
        "“H2’s gates are slow.” Gate pulses are a small part of the time; the paper’s Table I puts quantum operations at 1% to 2% of each shot. The machine is slow because of transport and cooling.",
      ],
    },
    {
      heading: "What the paper left open",
      body: [
        "Transport speed is the first open problem the paper itself points to. The authors write that batch shifts are comparatively slow and dominate circuit time. Any route to deeper circuits on a QCCD machine has to make moving and re-cooling ions faster, or do more of it in parallel, and the paper does not test how far that can go.",
        "Second, the memory error model. The gap between Equation 1 and the inferred system errors, in different directions for different benchmarks, shows that transport-related memory error depends on the circuit. A predictive model that takes the actual ion movements of a compiled circuit as input would be more useful than a single per-gate term; the paper motivates that but does not build it.",
        "Third, scaling the hardware. The authors mention moving beyond free-space optical delivery, meaning laser beams sent through open air to the chip, and the Bruzewicz, Chiaverini, McConnell and Sage review of 2019 frames the same issue more broadly as the work needed to scale trapped ions while limiting decoherence and control errors. H2’s loop reduced control electronics per qubit; whether that approach, or junction-based layouts like Helios, scales further is a question for later machines, not something this paper answers.",
        "Finally, benchmarks. Both quantum volume and random circuit sampling need classical simulation to score, so they stop working at the sizes where a machine becomes interesting. Mirror benchmarking avoids that cost, and the paper’s finding that its effective error does not grow from 20 to 32 qubits is the result that scales best. Whether that holds at hundreds of qubits is still open.",
      ],
    },
  ],
  refs: [
    {
      title: "A Race Track Trapped-Ion Quantum Processor",
      url: "https://arxiv.org/abs/2305.03828",
      publisher: "arXiv 2305.03828 (S. A. Moses, C. H. Baldwin, M. S. Allman and 93 others), DOI 10.1103/PhysRevX.13.041052",
      note: "Opened 30 December 2026. Read the abstract page: title, the 96-author list, submission on 5 May 2023 and version 2 of 16 May 2023, and the Physical Review X DOI. Also opened the full text at arxiv.org/pdf/2305.03828v2 and checked the affiliations, trap description (376 electrodes, 268 voltage sources, gate and sorting zones), Table I time budget, Table II component errors, Equation 1 and Table III, the quantum volume, mirror benchmarking, random circuit sampling and GHZ results, the application results and the outlook.",
    },
    {
      title: "Quantinuum Launches the Most Benchmarked Quantum Computer in the World and Publishes All the Data",
      url: "https://www.quantinuum.com/news/quantinuum-launches-the-most-benchmarked-quantum-computer-in-the-world-and-publishes-all-the-data",
      publisher: "Quantinuum (company news post, claims)",
      note: "Opened 30 December 2026. Checked the date (9 May 2023), the 32-qubit launch, the H1 history of 10 then 20 qubits, the claimed 32-qubit GHZ fidelity of 82.0(7)% and quantum volume of 2¹⁶, the statement that the launch configuration can still be emulated classically, and that H2 was released at a fraction of its capacity.",
    },
    {
      title: "Demonstration of the trapped-ion quantum-CCD computer architecture",
      url: "https://arxiv.org/abs/2003.01293v4",
      publisher: "arXiv 2003.01293 (J. M. Pino, J. M. Dreiling, C. Figgatt and others), DOI 10.1038/s41586-021-03318-4",
      note: "Opened 30 December 2026. Read the abstract page (version 4 of 9 April 2021): the Honeywell cryogenic surface trap, four- and six-qubit circuits, teleported CNOT with mid-circuit measurement, and the quantum volume of 2⁶ = 64.",
    },
    {
      title: "Validating quantum computers using randomized model circuits",
      url: "https://arxiv.org/pdf/1811.12926",
      publisher: "arXiv 1811.12926 (A. W. Cross, L. S. Bishop, S. Sheldon, P. D. Nation, J. M. Gambetta, IBM)",
      note: "Opened 30 December 2026. Opened the full text and checked the definition of quantum volume, heavy outputs as those above the median ideal probability, the 2/3 threshold with z = 2 one-sided confidence and at least 100 circuits, the normal-approximation formula in Appendix C, and the ideal asymptote (1 + ln 2)/2.",
    },
    {
      title: "Re-examining the quantum volume test: Ideal distributions, compiler optimizations, confidence intervals, and scalable resource estimations",
      url: "https://arxiv.org/abs/2110.14808",
      publisher: "arXiv 2110.14808 (C. H. Baldwin, K. Mayer, N. C. Brown, C. Ryan-Anderson, D. Hayes), DOI 10.22331/q-2022-05-09-707",
      note: "Opened 30 December 2026. Read the abstract page: the statement that the original confidence interval construction underachieves its coverage for single-shot experiments and overachieves for typical shot numbers, the new construction needing fewer circuits, and the H1-1 dataset at quantum volume 2¹⁰.",
    },
    {
      title: "Non-Abelian Topological Order and Anyons on a Trapped-Ion Processor",
      url: "https://arxiv.org/abs/2305.03766v2",
      publisher: "arXiv 2305.03766 (M. Iqbal, N. Tantivasadakarn, R. Verresen and others), DOI 10.1038/s41586-023-06934-4",
      note: "Opened 30 December 2026. Read the abstract page: submitted 5 May 2023, run on Quantinuum’s H2 with 27 qubits on a kagome lattice, D4 topological order with fidelity per site above 98.4%, and anyon interferometry detecting non-Abelian braiding.",
    },
    {
      title: "Demonstration of logical qubits and repeated error correction with better-than-physical error rates",
      url: "https://arxiv.org/abs/2404.02280v1",
      publisher: "arXiv 2404.02280 (A. Paetznick, M. P. da Silva and others, Microsoft and Quantinuum)",
      note: "Opened 30 December 2026. Read the abstract page (2 April 2024): logical qubits in the [[7,1,3]] and [[12,2,4]] codes on a trapped-ion QCCD processor, logical error rates 9.8 to 500 and 4.7 to 800 times below physical baselines depending on post-selection, and repeated error correction cycles.",
    },
    {
      title: "The computational power of random quantum circuits in arbitrary geometries",
      url: "https://arxiv.org/abs/2406.02501",
      publisher: "arXiv 2406.02501 (M. DeCross, R. Haghshenas, M. Liu, E. Rinaldi, J. Gray and others), DOI 10.1103/PhysRevX.15.021052",
      note: "Opened 30 December 2026. Read the abstract page: H2 running up to 56 qubits with arbitrary connectivity, two-qubit gate fidelity 99.843(5)%, and the authors’ claim that their random circuit sampling data appear beyond state-of-the-art classical algorithms.",
    },
    {
      title: "Quantinuum Dominates the Quantum Landscape: New World-Record in Quantum Volume",
      url: "https://www.quantinuum.com/blog/quantum-volume-milestone",
      publisher: "Quantinuum (company blog, claims)",
      note: "Opened 30 December 2026. Checked the date (12 May 2025), the claimed quantum volume of 2²³ = 8,388,608 on System Model H2, and the company’s statement that it met its 2020 promise to raise quantum volume tenfold per year for five years. The post gives no qubit count or heavy-output probability.",
    },
    {
      title: "Quantinuum Sets New Record with Highest Ever Quantum Volume",
      url: "https://www.quantinuum.com/news/quantinuum-sets-new-record-with-highest-ever-quantum-volume",
      publisher: "Quantinuum (company news post, claims)",
      note: "Opened 30 December 2026. Checked the date (27 September 2022), the claimed quantum volume of 8,192 on H1-1 with heavy-output probability 69.33% over 220 circuits, and the reported average two-qubit fidelity of 99.71(3)% and single-qubit fidelity of 99.9959(5)%.",
    },
    {
      title: "Helios: A 98-qubit trapped-ion quantum computer",
      url: "https://arxiv.org/abs/2511.05465v1",
      publisher: "arXiv 2511.05465 (A. Ransford, M. S. Allman, J. Arkinstall, J. P. Campora and others)",
      note: "Opened 30 December 2026. Read the abstract page (7 November 2025): 98 ¹³⁷Ba⁺ hyperfine qubits, a rotatable storage ring linked by a junction to two operation regions, and average errors of 2.5(1) × 10⁻⁵ single-qubit, 7.9(2) × 10⁻⁴ two-qubit and 4.8(6) × 10⁻⁴ for state preparation and measurement.",
    },
    {
      title: "Trapped-Ion Quantum Computing: Progress and Challenges",
      url: "https://arxiv.org/abs/1904.04178v1",
      publisher: "arXiv 1904.04178 (C. D. Bruzewicz, J. Chiaverini, R. McConnell, J. M. Sage), DOI 10.1063/1.5088164",
      note: "Opened 30 December 2026. Read the abstract page: a review of trapped-ion quantum computing that discusses what is being done and what may be needed to increase the scale of trapped-ion machines while limiting decoherence and control errors.",
    },
  ],
};
