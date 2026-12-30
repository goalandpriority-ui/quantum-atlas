import type { DeepProfile } from "../deepTypes";

export const morvanPhaseTransitionsRandomCircuitSampling2024Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The two claims, with the conditions attached",
      body: [
        "The paper is often summarised as “Google showed RCS is still hard”. Its actual claims are narrower and more useful, and each comes with a condition. Pulled apart, the argument has four statements, and the last one is where the headline comes from.",
      ],
      bullets: [
        "Noise-driven transition. For noisy random circuits there is a critical value of εn, the expected number of errors in one cycle across the whole chip. Below it, the average XEB is dominated by correlations that span the whole system and equals the circuit fidelity. Above it, XEB is dominated by patterns in which the chip splits into weakly correlated regions, and the score overstates the fidelity.",
        "Weak-link solution. In a model where two halves of n/2 qubits meet through one entangling gate every T cycles, the critical point is εn ≈ (4/T) ln 2, and experiments at T = 8, 12 and 18 follow the predicted fall of the critical value with T.",
        "Depth-driven transition. At fixed noise, XEB plotted against cycles for several qubit counts has one crossing point, at a depth that does not depend on n in the way the noise transition does; in one dimension the authors write it as d ≈ log₂ n. It continues the noiseless anti-concentration point into the noisy setting.",
        "Where the big runs sit. For two-dimensional chips the numerics put the critical value at about 0.5 to 0.6 errors per cycle, with 0.47 as a lower bound, and the SYC-67 and SYC-70 runs plot well inside the weak-noise side. From that, and from tensor-network cost estimates, the authors argue the 67-qubit, 32-cycle run is beyond existing supercomputers.",
      ],
      after: [
        "None of these says that the sampling problem has been proved hard, or that the cost estimates are final. The first three are physics statements about what the XEB score measures; the fourth combines them with a claim about the best known classical algorithms, which is the part that later work revised.",
      ],
    },
    {
      heading: "Equation 2 traced at T = 12 and 48 cycles",
      body: [
        "The weak-link formula is XEB ≈ 2λ^(d/T)·F^(d/2) + F^d. Here F = e^(−εn) is the fidelity per cycle for the whole system, λ = 1/4 is the chance that one iSWAP-like link gate fails to entangle the two halves, T is the number of cycles between link gates and d is the total depth. The second term, F^d, is the true circuit fidelity: the signal from the whole chip acting as one system. The first term collects patterns in which the halves are treated separately; each half has fidelity F^(d/2), the penalty λ is paid once per link, and the factor 2 counts the two halves.",
        "The illustration chosen for this page uses T = 12, the period of the paper’s Figure 2 experiment, and d = 48 cycles, so there are four link gates. The two terms are equal in size when λ^(d/T) = F^(d/2), that is when (d/T) ln λ = −εn d/2, giving εn = −(2/T) ln λ = (4/T) ln 2 = 0.231 for T = 12. The depth cancels, which is why the critical point is a property of the noise rate and the link frequency, not of the circuit length. At that point the first term, with its factor 2, is twice the second, so XEB is three times the fidelity.",
        "The listing below evaluates both terms for six noise levels. Every number in the table comes from that run; the absolute XEB values at high noise are far too small to measure in practice, which is why the experiment scans T and noise rather than depth.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (weaklink.py). Output is in the table below.",
        lines: [
          "import numpy as np",
          "lam, T = 0.25, 12          # iSWAP-like link, one link gate every 12 cycles",
          "d = 48                     # 4 links in all",
          "print('eps*n  global F^d   split 2*lam^(d/T)*F^(d/2)  XEB/F^d')",
          "for en in [0.05, 0.10, 0.20, 0.231, 0.30, 0.50]:",
          "    F = np.exp(-en)",
          "    glob = F**d",
          "    split = 2 * lam**(d / T) * F**(d / 2)",
          "    print(f'{en:5.3f}  {glob:.3e}    {split:.3e}               {(glob+split)/glob:9.3f}')",
          "print('critical eps*n = (4/T) ln 2 =', round(4 / T * np.log(2), 4))",
        ],
      },
      table: {
        caption: "Weak-link model at T = 12, d = 48, λ = 1/4 (computed for this page; illustration, not the paper’s data)",
        headers: ["Errors per cycle εn", "Whole-system term F^d", "Split term 2λ^(d/T)F^(d/2)", "XEB ÷ true fidelity"],
        rows: [
          ["0.05", "9.07 × 10⁻²", "2.35 × 10⁻³", "1.026"],
          ["0.10", "8.23 × 10⁻³", "7.09 × 10⁻⁴", "1.086"],
          ["0.20", "6.77 × 10⁻⁵", "6.43 × 10⁻⁵", "1.949"],
          ["0.231 (critical)", "1.53 × 10⁻⁵", "3.06 × 10⁻⁵", "2.998"],
          ["0.30", "5.57 × 10⁻⁷", "5.83 × 10⁻⁶", "11.46"],
          ["0.50", "3.78 × 10⁻¹¹", "4.80 × 10⁻⁸", "1,273"],
        ],
      },
      after: [
        "Read the last column as “how much the score flatters the device”. At 0.05 errors per cycle the score is within 3 percent of the true fidelity. At 0.5 it is more than a thousand times too high, because almost all of it now comes from the halves acting separately, something a classical computer can reproduce half by half.",
        "The switch sharpens with depth, the signature of a phase transition rather than a gradual drift. With the same check script, the ratio at εn = 0.20, 0.231 and 0.26 is 1.95, 3.00 and 5.01 at d = 48; 1.45, 3.00 and 9.03 at d = 96; and 1.10, 2.99 and 33.2 at d = 192. Below the critical point the ratio tends to 1, above it the ratio blows up, and the crossing value stays near 3. In the full chip the role of depth here is played by system size, which is why the Google Research blog describes the transition as sharpening with the number of qubits.",
      ],
    },
    {
      heading: "When leaving out the link gates beats the chip",
      body: [
        "The same formula shows where a cheap classical trick wins. A spoofer that simply omits every link gate can simulate each half exactly, with fidelity 1 inside each half, and its expected XEB is about 2λ^(d/T): the split term with F set to 1. The noisy experiment scores F^d + 2λ^(d/T)F^(d/2). Ignoring the small second part, the spoofer wins once F^d < λ^(d/T), which is F^T < λ = 1/4, or εn > (ln 4)/T. That is the spoofing threshold the paper states as 1/4 per T cycles, against 1/16 per T cycles for the point where XEB stops estimating fidelity.",
        "At T = 12 this gives εn > 0.1155, half the estimator threshold of 0.231. Solving the full expression including the factor 2 and the second part, computed for this page with SciPy’s brentq, gives crossovers at εn = 0.1029 for d = 48, 0.1084 for d = 96 and 0.1119 for d = 192, approaching 0.1155 as depth grows. A direct check at d = 48: at εn = 0.08 the experiment scores 2.26 × 10⁻² against the spoofer’s 7.81 × 10⁻³, so the chip wins; at εn = 0.15 it scores 9.60 × 10⁻⁴ against the same 7.81 × 10⁻³, so the spoofer wins.",
        "So there are two lines, not one. Between them the score still roughly tracks fidelity, yet a patch-wise spoofer already does better than the device. This is the precise sense in which the paper warns that, past the spoofing threshold, a high XEB is no evidence that the device did something a patch-wise classical program cannot. It also explains why the authors want the real chips far from both lines, not just below the larger one, and why they argue global correlations protect RCS in the weak-noise regime, in contrast to the patch-type spoofers of Gao and colleagues.",
      ],
      table: {
        caption: "Thresholds in the weak-link model (computed for this page from the paper’s formulas)",
        headers: ["Link period T", "Spoofer wins above εn = (ln 4)/T", "XEB stops tracking fidelity above εn = (4/T) ln 2", "F^T at the estimator threshold"],
        rows: [
          ["8", "0.173", "0.347", "0.0625 (= 1/16)"],
          ["12", "0.116", "0.231", "0.0625"],
          ["18", "0.077", "0.154", "0.0625"],
        ],
      },
    },
    {
      heading: "A 12-qubit toy of the depth-driven crossing",
      body: [
        "The second transition is easier to see in a small simulation than in prose. The toy chosen for this page is a one-dimensional brickwork of Haar-random two-qubit gates on n = 4, 6, 8, 10 and 12 qubits, starting from |0…0⟩, run in NumPy for 0 to 12 layers with 400 random instances per size (seed 2026). Noise is modelled the simplest way: a global depolarising channel with error ε = 0.02 per qubit per layer, so the state after d layers is e^(−εnd) times the ideal state plus the rest spread uniformly. For that noise the expected XEB is exactly e^(−εnd)·(2ⁿΣp² − 1), where Σp² is the ideal collision probability, so the simulation only has to track Σp².",
        "This is a cruder noise model than the paper’s and a different gate set from Sycamore’s, and it is labelled as an illustration. It is chosen because it isolates the two competing effects the paper names. At d = 0 all probability sits on one string, so XEB = 2ⁿ − 1: 15 for four qubits and 4,095 for twelve. As layers are added, 2ⁿΣp² falls towards its anti-concentrated value of about 2, so the noiseless part of XEB falls towards 1, while the noise factor e^(−εnd) decays faster for larger n. Dalzell, Hunter-Jones and Brandão proved in 2022 that this kind of anti-concentration, measured by the collision probability, needs and is reached at depth of order log n for one-dimensional and long-range random circuits, which is the noiseless point the paper’s depth transition continues.",
      ],
      table: {
        caption: "Average XEB in the toy model, 400 instances per size (computed for this page with Python 3.13 and NumPy 2.5.3; simulation, not the paper’s data)",
        headers: ["Layers d", "n = 4", "n = 6", "n = 8", "n = 10", "n = 12"],
        rows: [
          ["0", "15", "63", "255", "1,023", "4,095"],
          ["1", "1.322", "2.760", "4.714", "7.672", "12.477"],
          ["2", "1.076", "1.808", "2.737", "3.958", "5.583"],
          ["3", "0.823", "1.248", "1.717", "2.124", "2.839"],
          ["4", "0.734", "0.947", "1.170", "1.403", "1.655"],
          ["5", "0.627", "0.747", "0.841", "0.887", "0.970"],
          ["6", "0.576", "0.623", "0.620", "0.625", "0.615"],
          ["7", "0.530", "0.492", "0.476", "0.434", "0.421"],
          ["8", "0.481", "0.417", "0.369", "0.318", "0.280"],
          ["10", "0.399", "0.317", "0.239", "0.183", "0.139"],
          ["12", "0.344", "0.237", "0.160", "0.108", "0.073"],
        ],
      },
      after: [
        "Up to five layers the order is “more qubits, higher score”. From seven layers on it is reversed. At six layers all five curves lie between 0.576 and 0.625, a spread of 0.049, against a spread of over 4,000 at d = 0 and of 0.27 at d = 12. Pairwise, the larger system first drops below the smaller one at d = 6 or 7 for every neighbouring pair. That is the single crossing point the paper reports in its Figure 2a and 2b, here on a toy.",
        "Two cautions carry over from the paper. A crossing alone does not prove a phase transition; the authors lean on the statistical model and its scaling variable d / log₂ n for that. And the location of the crossing depends on the gate set and noise: on Sycamore-type two-dimensional circuits the paper uses d / log₄ n, and log₄ 67 is only about 3.03 cycles, which is why 32-cycle circuits are far past this transition and the noise transition is the one that matters for the headline run.",
      ],
    },
    {
      heading: "Counting errors per cycle on the 67-qubit run",
      body: [
        "The weak-noise claim for SYC-67 rests on εn being well below the critical value. The paper obtains εn by fitting the decay of fidelity; the Nature text opened for this page does not print the fitted number. A rough budget from the paper’s own error rates shows the size of the margin. It is an illustration computed for this page, not the paper’s method.",
        "Step 1: gates per cycle. 880 two-qubit gates over 32 cycles is 27.5 per cycle, touching 55 of the 67 qubits; the other 12 qubits get only a single-qubit gate. Step 2: errors per cycle. The dressed two-qubit Pauli error of 5.5 × 10⁻³ already includes the single-qubit gates on those qubits, so 27.5 × 0.0055 = 0.151, plus 12 × 0.001 = 0.012 for the rest, gives εn ≈ 0.163. Step 3: circuit fidelity. e^(−0.163 × 32) = 5.4 × 10⁻³. Step 4: readout. (1 − 0.013)^67 = 0.416. Step 5: total. 5.4 × 10⁻³ × 0.416 ≈ 2.2 × 10⁻³; multiplying the gate fidelities directly instead of using the exponential gives the same 2.2 × 10⁻³.",
        "That lands within a factor of about 1.5 to 2.2 of the paper’s 1.0 to 1.5 × 10⁻³, which is as close as a budget that ignores idle errors, leakage and crosstalk can be expected to get. The useful output is step 2: about 0.16 errors per cycle, roughly 2.9 times below the 0.47 lower bound and about 8.5 times below the ln 4 ≈ 1.39 scale the paper uses to describe the strong-noise regime. Even if the true εn were twice this rough figure, the run would still sit on the weak-noise side, consistent with the red stars in Figure 3g.",
      ],
    },
    {
      heading: "The arithmetic inside Table 1",
      body: [
        "Table 1 converts FLOP counts into runtimes by dividing by Frontier’s theoretical single-precision peak, 1.685 × 10¹⁸ FLOP per second, at an assumed 20 percent efficiency, which is 3.37 × 10¹⁷ useful FLOP per second. Redoing that division for this page reproduces the Google rows to the table’s one-significant-figure rounding, as the right-hand column shows.",
      ],
      table: {
        caption: "Google’s Table 1 (Nature 2024) and the same division redone for this page; runtimes are Google’s estimates for one million noisy samples",
        headers: ["Experiment", "Cycles", "FLOPs, 1 million samples", "XEB fidelity", "Google’s time", "FLOPs ÷ 3.37 × 10¹⁷ per s"],
        rows: [
          ["SYC-53 (2019)", "20", "2 × 10¹⁸", "2 × 10⁻³", "6 s", "5.9 s"],
          ["ZCZ-56", "20", "7 × 10²⁰", "6 × 10⁻⁴", "20 min", "34.6 min"],
          ["ZCZ-60", "24", "3 × 10²³", "3 × 10⁻⁴", "40 days", "10.3 days"],
          ["SYC-70", "24", "5 × 10²⁶", "2 × 10⁻³", "50 years", "47 years"],
          ["SYC-67, main", "32", "1 × 10³⁸", "1 × 10⁻³", "1 × 10¹³ years", "9.4 × 10¹² years"],
          ["SYC-67, all RAM", "32", "1 × 10²⁹", "1 × 10⁻³", "1 × 10⁴ years", "9.4 × 10³ years"],
          ["SYC-67, all storage", "32", "1 × 10²⁶", "1 × 10⁻³", "12 years", "9.4 years"],
        ],
      },
      after: [
        "The five Google rows match. The two Zuchongzhi rows do not: the simple division gives 34.6 minutes instead of 20 and 10.3 days instead of 40. The caption text read for this page does not explain the difference, so this page reports the rows as printed and flags the gap rather than guessing at a cause.",
        "The SYC-67 rows show why memory dominates the story. The FLOP count falls by nine orders of magnitude, from 10³⁸ to 10²⁹, just by assuming the contraction can use all of Frontier’s RAM, and by three more if it can use all of its disk, with bandwidth ignored in both. For scale, storing the full 67-qubit state vector at 8 bytes per complex amplitude would take 2⁶⁷ × 8 ≈ 1.18 × 10²¹ bytes, about 128,000 times the 9.2 PB memory figure later used by the Zuchongzhi 3.0 team for Frontier. Tensor-network methods avoid storing that vector, and the paper reports that its parallel per-GPU contraction approach broke down for the 32-cycle circuits under those memory limits.",
        "The circuit volume, qubits times cycles, is a cruder but checkable measure: 67 × 32 = 2,144 against 53 × 20 = 1,060 in 2019, a ratio of 2.02, which matches the paper’s phrase “more than doubling the circuit volume” at the same fidelity. For SYC-70 the volume is 70 × 24 = 1,680; the paper notes that for both 67 and 70 qubits, 24 cycles were enough to saturate the exponential growth of the simulation cost, which is why the shallower 70-qubit run still carries a large estimate.",
      ],
    },
    {
      heading: "Records and re-estimates around the paper",
      body: [
        "The paper sits in a sequence of RCS experiments and classical counter-attacks. The table lists only figures read on the sources opened for this page; each cost is the claim of the group named, under its own assumptions, and the column is not a like-for-like comparison.",
      ],
      table: {
        caption: "Selected RCS experiments and classical results, as reported by each source",
        headers: ["Year", "Group and source", "Size", "Fidelity reported", "Classical cost as claimed"],
        rows: [
          ["2019", "Google, Arute et al. (SYC-53, as listed in Morvan et al. Table 1)", "53 qubits, 20 cycles", "2 × 10⁻³", "6 s on Frontier in Google’s 2024 table"],
          ["2022", "Pan, Chen and Zhang (Physical Review Letters)", "Same 53-qubit, 20-cycle circuits", "About 0.0037 (classical samples)", "About 15 hours on 512 GPUs, run"],
          ["2023 to 2024", "Google, Morvan et al. (SYC-70)", "70 qubits, 24 cycles", "2 × 10⁻³ (Table 1)", "50 years on Frontier, Google’s estimate"],
          ["2023 to 2024", "Google, Morvan et al. (SYC-67)", "67 qubits, 32 cycles, 880 two-qubit gates", "About 1 to 1.5 × 10⁻³", "12 years to 1 × 10¹³ years, Google’s estimate"],
          ["2024", "USTC, Gao et al. re-estimate of Google runs (Zuchongzhi 3.0 preprint)", "SYC-67 and SYC-70", "Not re-measured", "7.2 years and 62.1 years on Frontier with 9.2 PB"],
          ["2024", "USTC, Zuchongzhi 3.0 (Gao et al.)", "83 qubits of a 105-qubit chip, 32 cycles", "0.025% (2.5 × 10⁻⁴)", "6.4 × 10⁹ years with 9.2 PB; USTC’s estimate"],
          ["2024", "Google, Willow announcement (blog)", "105-qubit chip", "Not given on the page opened", "About 10²⁵ years on Frontier vs under 5 minutes; Google’s claim"],
        ],
      },
      after: [
        "Two things stand out. First, the Zuchongzhi 3.0 team’s re-estimate of SYC-67 at 7.2 years is close to Google’s own 12-year all-storage figure and nowhere near the 10¹³-year headline, so the choice of memory assumption decides the story. Second, by USTC’s count their 83-qubit run needs 8.4 × 10³³ FLOPs against 4.7 × 10²⁷ for SYC-67, a factor of about 1.8 million, which is the “six orders of magnitude” in their abstract. Both groups’ figures are estimates for algorithms known at the time.",
      ],
    },
    {
      heading: "Common misreadings of the result",
      body: [
        "Because the paper combines a physics result with a cost claim, it is easy to quote one as if it were the other. These are the readings that do not survive a look at the text.",
      ],
      bullets: [
        "“It refutes the polynomial-time algorithm for noisy RCS.” It does not. Aharonov and co-authors work in the limit of growing n with a fixed error per gate, where εn grows without bound and must eventually cross any critical value. Morvan and colleagues make a statement about where finite chips sit today.",
        "“It proves the 67-qubit experiment would take 10¹³ years.” That is one row of an estimate table, under one memory assumption; the same table gives 12 years under another, and a later outside estimate gives 7.2 years.",
        "“The fidelity was measured at 0.15 percent.” Full XEB at 67 qubits was not computed. The fidelity is a model estimate, given as about 0.1 percent in the main text and Table 1 and 1.5 × 10⁻³ in the conclusion.",
        "“XEB is now a trustworthy fidelity measure.” Only in the weak-noise phase, and only against spoofers that exploit weak correlations between regions. The weak-link analysis also shows a lower spoofing line, at half the estimator threshold in that model.",
        "“The phase diagram was measured on the full chip.” The two-dimensional diagram comes from numerics on small grids and a 4 × 4 experiment; the big runs are placed on it by their fitted error per cycle.",
      ],
    },
    {
      heading: "What remains open after the paper",
      body: [
        "The first open question is where the critical point really sits for large two-dimensional chips with realistic, correlated noise. The 0.47 bound comes from simulations with a simplified noise model, and the paper notes that its discrete gate set transitions at higher noise than a continuous one, so the margin for a given device depends on details that the toy models leave out. Ware and colleagues’ result that the critical εN depends on the entangling power of the gates points the same way.",
        "The second is verification. In the weak-noise regime the score is meaningful, but at 67 qubits it cannot be computed, so the evidence for the headline run is an error model checked on patches. Larger runs, such as the 83-qubit Zuchongzhi 3.0 experiment and Google’s Willow benchmark, push further into territory where no full check is possible, and the Hangleiter and Eisert review in Reviews of Modern Physics treats verification as one of the main themes, alongside its list of open questions, for the whole field of quantum random sampling.",
        "The third is the classical side. Every cost in the tables above is an estimate for the best known algorithms on a named machine, and the history since 2019 shows how fast such estimates move: the 53-qubit circuits presented as beyond classical reach in 2019 were sampled in about 15 hours on 512 GPUs by Pan, Chen and Zhang in 2022, and Google’s own 2024 table puts them at 6 seconds on Frontier. The phase-transition picture says which classical tricks cannot work in the weak-noise phase, namely those that treat regions as independent; it does not rule out new methods that track global correlations more cleverly. Readers comparing claims can use the site’s lesson on judging quantum advantage claims as a checklist.",
      ],
    },
  ],
  refs: [
    {
      title: "Phase transition in Random Circuit Sampling (Morvan, Villalonga, Mi, et al.)",
      url: "https://arxiv.org/abs/2304.11119",
      publisher: "arXiv (published in Nature 634, 328–333, 2024, DOI 10.1038/s41586-024-07998-6)",
      note: "Opened 29 December 2026. Checked the arXiv title, the 185-author list from A. Morvan to S. Boixo, v1 of 21 April 2023 and v2 of 22 December 2023, the DOI, and the abstract’s two transitions, weak-link model and 67-qubit, 32-cycle experiment. The full text at arxiv.org/pdf/2304.11119 was also opened and read: the weak-link equation XEB ≈ 2λ^(d/T)F^(d/2) + F^d with λ = 1/4, the critical εn ≈ (4/T) ln 2, T = 8, 12, 18, the 0.47 lower bound and 0.5 to 0.6 band from 2D numerics, the scaling variables d/log₂ n and d/log₄ n, the spoofing thresholds 1/4 and 1/16 per T cycles, the SYC-67 error rates, over 70 million samples, the 6 × 10⁴-year all-RAM and 12-year storage estimates of v2, and the stated limitations.",
    },
    {
      title: "Phase transitions in random circuit sampling (Nature version)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11464376",
      publisher: "PubMed Central (Nature 634, 328–333, 9 October 2024)",
      note: "Opened 29 December 2026. Read the published text: the plural title, volume 634, issue 8033, pages 328–333, Table 1 row by row (SYC-53, ZCZ-56, ZCZ-60, SYC-70, SYC-67 with 1 × 10¹³, 1 × 10⁴ and 12 years), the Frontier 1.685 × 10¹⁸ FLOP per second and 20 percent efficiency assumptions, the Figure 2 and 3 captions, and the 1.5 × 10⁻³ fidelity in the conclusion.",
    },
    {
      title: "Validating random circuit sampling as a benchmark for measuring quantum progress",
      url: "https://research.google/blog/validating-random-circuit-sampling-as-a-benchmark-for-measuring-quantum-progress/",
      publisher: "Google Research blog (K. Kechedzhi and A. Morvan, Google Quantum AI)",
      note: "Opened 29 December 2026. Checked the date of 10 October 2024, the authors, the 67-qubit, 32-cycle and 880-gate figures, the 1.5 × 10⁻³ fidelity, the twofold circuit-volume claim and the description of weak- and strong-noise regimes; read as Google’s own account.",
    },
    {
      title: "Quantum supremacy using a programmable superconducting processor (Arute et al.)",
      url: "https://arxiv.org/abs/1910.11333",
      publisher: "arXiv (Nature 574, 505–510, 2019)",
      note: "Opened 29 December 2026. Checked the title, the first authors, the submission date of 23 October 2019 and the DOI 10.1038/s41586-019-1666-5; the 53-qubit, 20-cycle figures used here are from Morvan et al. Table 1.",
    },
    {
      title: "Solving the sampling problem of the Sycamore quantum circuits (Pan, Chen, Zhang)",
      url: "https://arxiv.org/abs/2111.03011",
      publisher: "arXiv (Physical Review Letters 129, 090502, 2022)",
      note: "Opened 29 December 2026. Checked the authors, the DOI, and the abstract’s one million uncorrelated samples of the 53-qubit, 20-cycle circuits at fidelity about 0.0037 in about 15 hours on 512 GPUs.",
    },
    {
      title: "A polynomial-time classical algorithm for noisy random circuit sampling (Aharonov, Gao, Landau, Liu, Vazirani)",
      url: "https://arxiv.org/abs/2211.03999",
      publisher: "arXiv (DOI 10.1145/3564246.3585234)",
      note: "Opened 29 December 2026. Checked the five authors, the 8 November 2022 date, and the abstract: constant noise per gate, the anti-concentration regime, and the authors’ statement that the algorithm is not practical and does not address finite-size experiments.",
    },
    {
      title: "Limitations of linear cross-entropy as a measure for quantum advantage (Gao, Kalinowski, Chou, Lukin, Barak, Choi)",
      url: "https://arxiv.org/abs/2112.01657",
      publisher: "arXiv (PRX Quantum 5, 010334)",
      note: "Opened 29 December 2026. Checked the authors, the 3 December 2021 date, and the abstract’s spoofing algorithm running on one GPU in about 2 seconds and reaching 2 to 12 percent of experimental XEB values.",
    },
    {
      title: "A sharp phase transition in linear cross-entropy benchmarking (Ware, Deshpande, Hangleiter, Niroula, Fefferman, Gorshkov, Gullans)",
      url: "https://arxiv.org/abs/2305.04954",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the seven authors, the 8 May 2023 date, and the abstract: XEB stops tracking fidelity at a critical εN that depends on architecture and entangling power, found through statistical-mechanics mappings of two-copy quantities.",
    },
    {
      title: "Random quantum circuits anti-concentrate in log depth (Dalzell, Hunter-Jones, Brandão)",
      url: "https://arxiv.org/abs/2011.12277",
      publisher: "arXiv (PRX Quantum 3, 010333, 2022)",
      note: "Opened 29 December 2026. Checked the authors, the DOI, and the abstract: anti-concentration defined through the collision probability, Ω(n log n) gates needed and O(n log n) sufficient for 1D and long-range architectures, via an Ising-like statistical model.",
    },
    {
      title: "Meet Willow, our state-of-the-art quantum chip",
      url: "https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/",
      publisher: "Google blog (Hartmut Neven, Google Quantum AI)",
      note: "Opened 29 December 2026. Checked the date of 9 December 2024, the author, and the claim that Willow ran a random circuit sampling benchmark in under five minutes that would take Frontier about 10²⁵ years; read as Google’s claim.",
    },
    {
      title: "Establishing a new benchmark in quantum computational advantage with 105-qubit Zuchongzhi 3.0 processor (Gao, Fan, Zha, et al.)",
      url: "https://arxiv.org/html/2412.11924v1",
      publisher: "arXiv (USTC-led team)",
      note: "Opened 29 December 2026. Checked the 16 December 2024 date, 83 qubits and 32 cycles, fidelity 0.025 percent, about 4.1 × 10⁸ bitstrings, Frontier estimates of 6.4 × 10⁹ years (9.2 PB) and 5.7 × 10⁷ years (762.2 PB), 8.4 × 10³³ against 4.7 × 10²⁷ FLOPs, and the re-estimates of 7.2 years for SYC-67 and 62.1 years for SYC-70; read as USTC’s claims.",
    },
    {
      title: "Computational advantage of quantum random sampling (Hangleiter, Eisert)",
      url: "https://arxiv.org/abs/2206.04079v4",
      publisher: "arXiv (Reviews of Modern Physics 95, 035001, 2023)",
      note: "Opened 29 December 2026. Checked the authors, v4 of 10 March 2023, the journal reference, and the abstract’s coverage of complexity, verification, superconducting and photonic experiments, classical simulation and open questions.",
    },
  ],
};
