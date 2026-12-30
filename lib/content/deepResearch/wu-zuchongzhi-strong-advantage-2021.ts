import type { DeepProfile } from "../deepTypes";

export const wuZuchongzhiStrongAdvantage2021Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim, and the three numbers it rests on",
      body: [
        "Stripped to its core, the paper claims this: a superconducting chip produced samples from 56-qubit, 20-cycle random circuits with a small but clearly non-zero fidelity, in about 1.2 hours per circuit, and the best classical methods the authors knew of in mid-2021 would need about 8 years on Summit to produce samples of the same quality. The word “strong” in the title is relative to Google’s 2019 Sycamore result: the authors say their task is 2 to 3 orders of magnitude harder to simulate.",
        "Three numbers carry the claim, and each has a different status. The sampling time, about 230 seconds per million bit strings, is a measurement. The fidelity, (6.62 ± 0.72) × 10⁻⁴, is an estimate that combines a direct statistical average with an extrapolation from circuits that can be checked. The 8 years is a projection: a FLOP count from a contraction-order search, multiplied by a sample count and a fidelity, then scaled from a timing that another group measured on Summit. Most of what happened to this paper after 2021 happened to the third number.",
        "It helps to separate the claim from the language around it. The title and abstract say “quantum computational advantage”, and the introduction notes that the term is also known as quantum supremacy. The paper does not claim a useful computation, a speedup for any practical problem, or anything about error correction beyond noting that the layout suits the surface code.",
      ],
    },
    {
      heading: "Inside Zuchongzhi: the chip and the gate sequence",
      body: [
        "The processor is a transmon device with qubits on an 11-row, 6-column grid, and neighbouring qubits are joined by tunable couplers that are themselves transmons. Tuning a coupler sets the effective interaction between its two qubits, from about +5 MHz through zero to about −50 MHz according to the paper. Parking the interaction near zero lets idle pairs sit quietly while other pairs run gates, which is what makes it possible to run a whole layer of gates at once.",
        "The two-qubit gate is not a textbook gate. It is whatever unitary results from bringing two neighbours into resonance for 26 ns of interaction plus rise and fall time, characterised by five parameters: a swap angle θ close to π/2 (average deviation about 0.036 radians), a conditional phase φ near π/6, and three phase terms written Δ+, Δ− and Δ−,off. Each pair’s gate therefore differs slightly from an ideal iSWAP, and from every other pair’s gate.",
        "The table below collects the device numbers the paper reports. The two-qubit and readout errors differ between the full 66-qubit calibration and the 56-qubit subset used for the benchmark, so both are given where the paper gives both.",
      ],
      table: {
        caption: "Zuchongzhi device figures as reported by Wu et al. (2021), full text and supplement, opened 29 December 2026.",
        headers: ["Quantity", "Reported value", "Note"],
        rows: [
          ["Functional qubits", "66", "11 × 6 grid"],
          ["Tunable couplers", "110", "All reported working"],
          ["Qubits used for the benchmark", "56", "Trade-off between sample count and sampling time"],
          ["Median idle frequency", "4.653 GHz", "Median anharmonicity −246.5 MHz"],
          ["Average T1 at idle", "30.6 μs", "Median 30.8 μs"],
          ["Average T2*", "5.3 μs", "Median 5.1 μs"],
          ["Two-qubit gate time", "32 ns", "About 10 MHz coupling during the gate"],
          ["Single-qubit Pauli error", "0.14%", "Simultaneous, 56-qubit subset"],
          ["Two-qubit Pauli error", "0.59% (56 qubits); 0.76% (all 110 couplers)", "Simultaneous"],
          ["Readout error", "4.52% average", "|0⟩ 3.46%, |1⟩ 6.08% in the 66-qubit calibration"],
        ],
      },
      after: [
        "Each cycle applies one layer of random single-qubit gates and one layer of two-qubit gates from pattern A, B, C or D, in the order ABCDCDAB. Over 20 cycles the sequence runs two and a half times, so each pattern is used five times. That fact matters for the error budget in the next section but one.",
      ],
    },
    {
      heading: "Worked example: is 6.62 × 10⁻⁴ really nine standard errors?",
      body: [
        "A fidelity of 0.066% sounds too small to measure. This page checks the paper’s error bar from first principles, using only the sample count and one property of random circuits.",
        "Step 1. Linear XEB for one circuit is the average, over the samples x, of D·p(x) − 1, where D = 2⁵⁶ is the number of bit strings and p(x) is the ideal probability of x. When the device is almost uniform, as it is here, x is close to a random bit string and D·p(x) is drawn from the exponential (Porter–Thomas) distribution, which has mean 1 and variance 1. So each sample contributes a number with mean near the fidelity and a standard deviation of about 1. This page confirmed the variance by drawing a Porter–Thomas distribution on 2¹⁶ outcomes with NumPy and sampling it uniformly 200,000 times: the variance came out at 1.008.",
        "Step 2. With N = 1.9 × 10⁷ samples per circuit, the standard error of one circuit’s score is 1/√N = 2.29 × 10⁻⁴. A single circuit’s score of about 6.6 × 10⁻⁴ is therefore only about 2.9 standard errors from zero.",
        "Step 3. Averaging ten circuits divides the error by √10: 2.29 × 10⁻⁴ / 3.162 = 7.25 × 10⁻⁵. The paper reports ± 0.72 × 10⁻⁴, which matches. The signal is 6.62 / 0.725 = 9.1 standard errors, the paper’s “9σ”.",
        "Step 4. How many samples would a bare 5-standard-error result have needed? Setting F·√M = 5 gives M = (5 / 6.62 × 10⁻⁴)² = 5.7 × 10⁷ samples in total, or 5.7 × 10⁶ per circuit. The team took about 3.3 times that. At 230 seconds per million, 1.9 × 10⁷ samples take 4,370 seconds, or 1.21 hours, which is where the abstract’s 1.2 hours comes from.",
        "The calculation shows why the sample count is in the classical cost at all. The device needed millions of samples to make a tiny fidelity visible; a classical competitor must reproduce the same visible signal, not the same number of perfect samples.",
      ],
    },
    {
      heading: "Worked example: rebuilding the error budget for 20 cycles",
      body: [
        "The paper predicts fidelity as a product of (1 − error) factors over every gate and every readout, using the three average error rates, and says the measured decay matches “quite well”. It does not print the gate counts or the predicted value for the largest circuit, so this page rebuilt them under one stated assumption: each of the 94 two-qubit gate positions in the 56-qubit layout belongs to exactly one of the four patterns. That makes the numbers below an illustration computed for this page, not the paper’s own figure.",
        "Single-qubit gates: 56 qubits × (20 cycles + 1 final layer) = 1,176 gates. Factor: 0.9986¹¹⁷⁶ = 0.1925.",
        "Two-qubit gates: each pattern is used 5 times in 20 cycles, so 5 × 94 = 470 gates. Factor: 0.9941⁴⁷⁰ = 0.0620.",
        "Readout: 56 qubits at 4.52% error. Factor: 0.9548⁵⁶ = 0.0750. The supplement adds a further factor of 0.93 for the readout of random bit strings.",
        "Product: 0.1925 × 0.0620 × 0.0750 = 8.95 × 10⁻⁴, or 8.32 × 10⁻⁴ with the 0.93 factor. The measured value, 6.62 × 10⁻⁴, is 80% of that. Given that the gate counts are reconstructed, a 20% gap is a reasonable match. Another way to read the same arithmetic: the expected number of errors per run is 1.65 from single-qubit gates, 2.77 from two-qubit gates and 2.53 from readout, about 7 in total, and fidelity is roughly the chance that a run suffers none.",
      ],
      table: {
        caption: "Illustrative error-budget fidelity at 56 qubits for the depths the paper measured, using the paper’s average error rates and this page’s reconstructed gate counts. Computed for this page on 29 December 2026; not the paper’s figures.",
        headers: ["Cycles", "Single-qubit gates", "Two-qubit gates", "Predicted fidelity"],
        rows: [
          ["12", "728", "282", "4.7 × 10⁻³"],
          ["14", "840", "329", "3.1 × 10⁻³"],
          ["16", "952", "376", "2.0 × 10⁻³"],
          ["18", "1,064", "423", "1.3 × 10⁻³"],
          ["20", "1,176", "470", "8.3 × 10⁻⁴ (measured 6.62 × 10⁻⁴)"],
        ],
      },
      after: [
        "Each extra cycle multiplies the prediction by about 0.80. Two cycles cost a factor of about 1.55. That sensitivity to size and depth is the background to Zuchongzhi’s fidelity being about 30% of Sycamore’s reported 0.224%, although the two chips also had different error rates, so this page does not attribute the whole gap to circuit size.",
      ],
    },
    {
      heading: "From FLOP per sample to 8.2 years, step by step",
      body: [
        "The classical estimate follows a chain of four multiplications, all from figures printed in the paper. Tracing it shows which links later work attacked.",
        "Link 1, perfect samples needed. A classical sampler that matches fidelity F with N samples can mix F·N exact samples with N − F·N random ones. For Zuchongzhi, 6.62 × 10⁻⁴ × 1.9 × 10⁷ = 12,578 perfect samples. For Sycamore, the paper uses 0.00224 × 3 × 10⁶ = 6,720.",
        "Link 2, cost per perfect sample. cotengra’s contraction-order search gave 1.65 × 10²⁰ FLOP for one 56-qubit sample and 1.63 × 10¹⁸ for one Sycamore sample, a ratio of about 100.",
        "Link 3, total work. 12,578 × 1.65 × 10²⁰ = 2.08 × 10²⁴ FLOP, against 1.10 × 10²² for Sycamore. The ratio is 189, or 2.28 orders of magnitude.",
        "Link 4, time. The paper scales from a published Summit run that contracted 6.66 × 10¹⁸ FLOP in 833.75 seconds, an effective rate of 8.0 × 10¹⁵ FLOP per second. That turns 2.08 × 10²⁴ into 2.6 × 10⁸ seconds, or 8.23 years, and Sycamore’s 1.10 × 10²² into 15.9 days.",
        "The Schrödinger–Feynman estimate runs separately: 5.76 × 10¹⁷ core-hours divided by 7,630,848 cores gives about 8.6 million years, against 1,332 years for Sycamore. Its ratio, about 6,470, is 3.8 orders of magnitude, outside the 2-to-3 range quoted in the introduction, which comes from the tensor-network ratio. For scale, simply storing the 56-qubit state vector at 8 bytes per amplitude needs 2⁵⁶ × 8 bytes = 5.8 × 10¹⁷ bytes (576 petabytes), eight times the 53-qubit figure; this page computed that number to show why neither estimate stores the full state.",
        "The listing reproduces the error bar and the cost chain. Its last loop shows the weak link: the cost is linear in the target fidelity, so any method that reaches the same score more cheaply, or that is allowed a lower score, cuts the years in proportion.",
      ],
      code: {
        caption: "The error bar and classical cost chain from the paper’s figures. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3; output below is what it printed.",
        lines: [
          "import math",
          "# Inputs reported by Wu et al. (2021); see the table above for sources.",
          "F, N, circuits = 6.62e-4, 1.9e7, 10       # XEB, samples per circuit, circuits",
          "flop_per_sample = 1.65e20                 # one perfect 56-qubit sample",
          "ref_flop, ref_sec = 6.66e18, 833.75       # Summit reference contraction",
          "sigma = 1 / math.sqrt(N * circuits)       # Porter-Thomas: variance about 1",
          "print(f'standard error {sigma:.2e}, signal {F / sigma:.1f} sigma')",
          "print(f'sampling time {N / 1e6 * 230 / 3600:.2f} hours at 230 s per million')",
          "perfect = F * N                           # samples a classical spoofer must match",
          "flop = perfect * flop_per_sample",
          "years = flop / ref_flop * ref_sec / (365.25 * 86400)",
          "print(f'perfect samples {perfect:,.0f}, total {flop:.2e} FLOP, {years:.2f} years')",
          "for f in (F, F / 2, F / 10):              # cost falls in step with fidelity",
          "    print(f'target fidelity {f:.2e}: {f * N * flop_per_sample / ref_flop * ref_sec / (365.25 * 86400):.2f} years')",
          "",
          "# Output:",
          "# standard error 7.25e-05, signal 9.1 sigma",
          "# sampling time 1.21 hours at 230 s per million",
          "# perfect samples 12,578, total 2.08e+24 FLOP, 8.23 years",
          "# target fidelity 6.62e-04: 8.23 years",
          "# target fidelity 3.31e-04: 4.12 years",
          "# target fidelity 6.62e-05: 0.82 years",
        ],
      },
    },
    {
      heading: "How the classical estimate fell, in dated steps",
      body: [
        "The 8-year figure assumed one independent contraction per perfect sample, at a throughput scaled from one Summit run. Three ideas broke that assumption. First, contract the network once for a large batch of correlated amplitudes, then sample from the batch. Second, aim directly at the low target fidelity, for example by dropping part of the network, instead of computing exact samples and diluting them. Third, use large clusters of modern GPUs. The table lists the opened sources in date order. Rows marked as projections were not run in full.",
      ],
      table: {
        caption: "Classical responses relevant to the 56-qubit Zuchongzhi task, as reported by their authors (snapshot as of 29 December 2026).",
        headers: ["Date", "Authors", "Target", "Reported result", "Status"],
        rows: [
          ["June 2021", "Wu et al.", "ZCZ-56, 1.9 × 10⁷ samples per circuit", "About 8.2 years on Summit", "Projection"],
          ["November 2021", "Pan, Chen, Zhang", "Sycamore 53 qubits, 20 cycles", "10⁶ samples at fidelity about 0.0037 in about 15 hours on 512 GPUs", "Run"],
          ["December 2021", "Gao, Kalinowski, Chou, Lukin, Barak, Choi", "XEB of experimental circuit families", "2 to 12% of reported XEB values in about 2 seconds on one GPU, without simulating the circuit", "Run (spoofing)"],
          ["January 2022", "Kalachev, Panteleev, Zhou, Yung", "ZCZ-56", "10⁶ samples at fidelity 0.066% in about 4 days on 4,480 A100 GPUs", "Projection"],
          ["January 2022", "Kalachev, Panteleev, Zhou, Yung", "Sycamore 53 qubits", "10⁶ samples at fidelity bounded by 0.2% in about 14.5 days on 32 V100 GPUs", "Run"],
          ["November 2022", "Aharonov, Gao, Landau, Liu, Vazirani", "Noisy RCS with constant noise per gate", "Polynomial-time classical sampling when circuits anti-concentrate", "Asymptotic theorem, not a practical run"],
          ["2023", "Morvan et al. (Google)", "ZCZ-56, ZCZ-60, SYC-53", "About 20 minutes, 40 days and 6 seconds on Frontier for 10⁶ noisy samples", "Projection"],
        ],
      },
      after: [
        "This page checked the Frontier row’s arithmetic. Google’s table assumes 1.685 × 10¹⁸ single-precision FLOP per second, 20% efficiency and 8 machine operations per complex operation. For ZCZ-56 it lists 6 × 10¹⁹ operations for a million noisy samples, which gives 6 × 10¹⁹ × 8 / (0.2 × 1.685 × 10¹⁸) = 1,424 seconds, about 24 minutes; the table rounds its inputs and states about 20 minutes. Against the original 8.2 years, that is a factor of about 2 × 10⁵.",
        "Two cautions apply to comparing these rows. Google’s and Kalachev’s figures are for one million samples, while the experiment took 19 million per circuit; under the paper’s own linear cost model, matching every sample would cost about 19 times more, which turns 4 days into roughly 76 days and 20 minutes into several hours. That scaling is an illustration computed for this page, since a batched method may not scale linearly. And none of the ZCZ-56 rows above reports a full classical run at the experiment’s fidelity and sample count.",
      ],
    },
    {
      heading: "The Zuchongzhi line next to Sycamore",
      body: [
        "The 2021 paper is the first of three Zuchongzhi random-circuit results, each larger in qubits and cycles. The table puts them next to Google’s experiments, using only figures their authors reported in the papers opened for this page. Classical-cost columns are each team’s claim at the time, made with different machines and methods, so they are not directly comparable across rows.",
      ],
      table: {
        caption: "Random circuit sampling experiments referred to on this page, with figures as reported by each team (snapshot as of 29 December 2026).",
        headers: ["Experiment", "Qubits × cycles", "Reported XEB fidelity", "Samples and time", "Team’s classical claim at the time"],
        rows: [
          ["Sycamore, 2019 (fidelity and samples as quoted by Wu et al.)", "53 × 20", "0.224%", "3 × 10⁶ samples", "About 10,000 years on Summit, as recounted by Kalachev et al."],
          ["Zuchongzhi, 2021 (this paper)", "56 × 20", "(6.62 ± 0.72) × 10⁻⁴", "About 1.9 × 10⁷ per circuit, about 1.2 hours", "About 8.2 years on Summit"],
          ["Zuchongzhi 2.1, 2021 preprint", "60 × 24", "(3.66 ± 0.345) × 10⁻⁴", "About 7.0 × 10⁷ per circuit, about 4.2 hours", "About 48,000 years on Summit"],
          ["Google SYC-67, 2023 (Morvan et al.)", "67 × 32", "About 1 × 10⁻³", "10⁶ samples", "About 12 years even with all secondary storage, ignoring bandwidth"],
          ["Zuchongzhi 3.0, 2024 preprint", "83 × 32", "Not given in the abstract", "10⁶ samples in a few hundred seconds", "About 6.4 × 10⁹ years on Frontier"],
        ],
      },
      after: [
        "Zuchongzhi 2.1 mainly improved readout: average readout fidelity rose to 97.74% (error 2.26%) on the 60 selected qubits, with simultaneous gate errors of 0.16% and 0.60%, and the two-qubit gate was shortened from about 32 ns to about 24 ns. Zuchongzhi 3.0’s abstract reports 99.90% single-qubit, 99.62% two-qubit and 99.18% readout fidelities on a 105-qubit chip, and claims a classical cost six orders of magnitude above Google’s SYC-67 and SYC-70 experiments. This page does not assess those later claims; they are the teams’ own figures.",
      ],
    },
    {
      heading: "What the paper is often misquoted as showing",
      body: [
        "Short summaries of this paper easily drift from what it says. Each statement below is a common compression, followed by what the full text and the later sources actually support.",
      ],
      bullets: [
        "“A 66-qubit quantum advantage.” The chip had 66 qubits; the advantage claim uses 56. The 60-qubit result is a different paper on an upgraded chip.",
        "“It would take a supercomputer 8 years.” That was a projection with mid-2021 methods. By the opened 2022 and 2023 sources it had fallen to days on a GPU cluster or about 20 minutes on Frontier for a million samples.",
        "“The XEB score proves the chip sampled correctly.” Linear XEB is consistent with faithful sampling but can be partly spoofed; Gao and colleagues reached 2 to 12% of experimental scores without simulating the circuits.",
        "“Zuchongzhi beat Sycamore on every measure.” It ran a task the authors estimated was about 190 times harder by tensor networks, but its per-sample fidelity was about a third of Sycamore’s.",
        "“The device solved a useful problem.” Random circuit sampling is a benchmark with no known application, and the paper does not claim otherwise.",
        "“The result shows advantage that will keep growing with size.” Aharonov and colleagues proved in 2022 that, with a constant noise rate per gate, noisy random circuit sampling becomes classically easy asymptotically; growth requires error rates that fall as devices grow.",
      ],
    },
    {
      heading: "Open questions the result left behind",
      body: [
        "The first is verification. The full-circuit fidelity can only be inferred, and each step up in size widens the gap between what can be checked and what is claimed. Hangleiter and Eisert’s 2023 review in Reviews of Modern Physics surveys this problem, along with the complexity arguments behind random sampling and the classical simulation methods that test the experiments.",
        "The second is the noise regime. Google’s 2023 phase-transition paper argues that XEB tracks fidelity only when the error per cycle is low enough relative to how fast entanglement spreads, and it places its own 67- and 70-qubit runs well inside the low-noise phase. It does not classify the Zuchongzhi runs. As a rough indicator computed for this page, the 56-qubit layout carries about 0.08 expected single-qubit errors and 0.14 two-qubit errors per cycle, about 0.22 in total; deciding where that sits needs the phase-transition paper’s own definitions, which this page does not apply.",
        "The third is the moving baseline. Every advantage claim in this line names a supercomputer and a method from its own year. A fair comparison needs the best classical method applied to the same fidelity and sample count, and for the 56-qubit task the opened sources give projections rather than a completed run at full sample count. Until someone reports one, the honest summary is that the 2021 claim was overtaken in estimate, not demonstrated to be wrong by a full simulation.",
      ],
    },
  ],
  refs: [
    { title: "Strong quantum computational advantage using a superconducting quantum processor (arXiv abstract page)", url: "https://arxiv.org/abs/2106.14734", publisher: "arXiv", note: "Opened 29 December 2026. Confirmed the title, the 54-author list from Yulin Wu to Jian-Wei Pan, submission on 28 June 2021 (single version), the DOI 10.1103/PhysRevLett.127.180501, and the abstract’s 66 functional qubits, 56 qubits and 20 cycles, about 1.2 hours against at least 8 years, and 2 to 3 orders of magnitude over Sycamore." },
    { title: "Strong quantum computational advantage using a superconducting quantum processor (full text with supplement)", url: "https://arxiv.org/pdf/2106.14734", publisher: "arXiv", note: "Opened 29 December 2026. Full text and supplement read. Checked the affiliations, the 11 × 6 grid and 110 couplers, T1 and T2*, the 32 ns gate and its parameters, the error rates for 66 and 56 qubits, the ABCDCDAB sequence, XEB (6.62 ± 0.72) × 10⁻⁴ over ten circuits and the logarithmic value, 1.9 × 10⁷ samples and 230 s per million, patch and elided ratios 1.05 and 1.10, the KS p-values, the cotengra FLOP counts, the Summit scaling from 6.66 × 10¹⁸ FLOP in 833.75 s, and the Schrödinger–Feynman core-hours on 7,630,848 cores." },
    { title: "Strong Quantum Computational Advantage Using a Superconducting Quantum Processor (PubMed record 34767433)", url: "https://www.pubmed.gov/34767433/", publisher: "PubMed, US National Library of Medicine", note: "Opened 29 December 2026. Checked the journal (Physical Review Letters 127, issue 18, article 180501), publication on 29 October 2021, the DOI, and the published abstract’s figures." },
    { title: "Quantum Computational Advantage via 60-Qubit 24-Cycle Random Circuit Sampling", url: "https://arxiv.org/pdf/2109.03494", publisher: "arXiv", note: "Opened 29 December 2026. Full text read, and the abstract page checked for the 53 authors and submission on 8 September 2021. Checked 60 qubits and 24 cycles, 12 circuits, XEB (3.66 ± 0.345) × 10⁻⁴, about 7.0 × 10⁷ samples and 4.2 hours, readout fidelity 97.74%, gate errors 0.16% and 0.60%, gate time cut from 32 to 24 ns, 48,000 years on Summit, and the comparisons of 6 orders over Sycamore and 5,000 times over Zuchongzhi 2.0." },
    { title: "Classical Sampling of Random Quantum Circuits with Bounded Fidelity", url: "https://arxiv.org/pdf/2112.15083", publisher: "arXiv", note: "Opened 29 December 2026. Full text read. Checked the authors (Kalachev, Panteleev, Zhou, Yung) and affiliations, the 3 January 2022 date, the projection of 10⁶ Zuchongzhi samples at fidelity 0.066% in about 4 days on 4,480 A100 GPUs at 50% efficiency, and the Sycamore run of about 14.5 days on 32 V100 GPUs." },
    { title: "Solving the sampling problem of the Sycamore quantum circuits", url: "https://arxiv.org/abs/2111.03011", publisher: "arXiv (DOI 10.1103/PhysRevLett.129.090502)", note: "Opened 29 December 2026. Checked the authors (Feng Pan, Keyang Chen, Pan Zhang), submission on 4 November 2021, the DOI, one million samples at fidelity about 0.0037 in about 15 hours on 512 GPUs, and the single-contraction approach." },
    { title: "Limitations of Linear Cross-Entropy as a Measure for Quantum Advantage", url: "https://arxiv.org/abs/2112.01657", publisher: "arXiv (DOI 10.1103/PRXQuantum.5.010334)", note: "Opened 29 December 2026. Checked the six authors, submission on 3 December 2021, the DOI, the claim of 2 to 12% of experimental XEB values in about 2 seconds on one GPU, and the conclusion that high XEB does not imply faithful simulation." },
    { title: "A polynomial-time classical algorithm for noisy random circuit sampling", url: "https://arxiv.org/abs/2211.03999", publisher: "arXiv (DOI 10.1145/3564246.3585234)", note: "Opened 29 December 2026. Checked the five authors, submission on 8 November 2022, the constant-noise and anti-concentration assumptions, and the authors’ statements that the algorithm is not practical and does not address finite-size experiments." },
    { title: "Phase Transitions in Random Circuit Sampling", url: "https://arxiv.org/pdf/2304.11119", publisher: "arXiv (Google Quantum AI and collaborators)", note: "Opened 29 December 2026. Full text read. Checked Table I and its caption: ZCZ-56 at 6 × 10¹⁹ FLOP and about 20 minutes, ZCZ-60 about 40 days, SYC-53 about 6 seconds, SYC-67 figures, the Frontier assumptions of 1.685 × 10¹⁸ FLOP per second, 20% efficiency and 8 machine operations per complex operation, the weak-noise and strong-noise phases, and the 15-hour, 512-GPU Sycamore sampling it cites." },
    { title: "Establishing a New Benchmark in Quantum Computational Advantage with 105-qubit Zuchongzhi 3.0 Processor", url: "https://arxiv.org/abs/2412.11924", publisher: "arXiv", note: "Opened 29 December 2026. Checked the first authors (Dongxin Gao, Daojin Fan, Chen Zha) and senior authors, submission on 16 December 2024, 105 qubits, fidelities 99.90%, 99.62% and 99.18%, the 83-qubit, 32-cycle benchmark, a million samples in a few hundred seconds, about 6.4 × 10⁹ years on Frontier, and the comparison with SYC-67 and SYC-70 cited as Nature 634, 328 (2024)." },
    { title: "Computational advantage of quantum random sampling", url: "https://arxiv.org/abs/2206.04079", publisher: "arXiv (Reviews of Modern Physics 95, 035001 (2023))", note: "Opened 29 December 2026. Checked the authors (Hangleiter, Eisert), submission on 8 June 2022 and revision on 10 March 2023, the journal reference and DOI, and the review’s scope: complexity theory, verification, superconducting and photonic experiments, and classical simulation." },
    { title: "Quantum supremacy using a programmable superconducting processor (arXiv record of the supplementary information)", url: "https://arxiv.org/abs/1910.11333", publisher: "arXiv (Nature, DOI 10.1038/s41586-019-1666-5)", note: "Opened 29 December 2026. Checked that the record is the updated supplementary information to Google’s 2019 Nature article, its 77 authors led by Frank Arute, the dates 23 October and 28 December 2019, and the DOI. The Sycamore fidelity and sample count on this page are taken from Wu et al.’s comparison, not from this record." },
  ],
};
