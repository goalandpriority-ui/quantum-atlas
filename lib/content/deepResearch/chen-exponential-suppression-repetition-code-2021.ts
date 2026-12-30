import type { DeepProfile } from "../deepTypes";

export const chenExponentialSuppressionRepetitionCode2021Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Google’s claim, stated exactly",
      body: [
        "The paper makes a narrow claim and supports it carefully. On a superconducting processor, a repetition code that is checked round after round loses its stored bit exponentially less often as the code grows, with a constant suppression factor Λ near 3, and that behaviour holds steady for 50 rounds. The published title says “bit or phase errors”, and the word “or” carries the main caveat: each experiment protected against one error type that was chosen in advance.",
        "Everything else in the paper is support for that claim, or a check on how far it can be trusted. The list below separates the claims by what they rest on, so that a reader can see which ones are measured and which are modelled.",
      ],
      bullets: [
        "Measured: Λ = 3.18 ± 0.08 (phase-flip code) and 2.99 ± 0.09 (bit-flip code), from exponential fits to experiments with more than 10 rounds.",
        "Measured: logical error per round 8.7 × 10⁻³ at distance 3 and 6.7 × 10⁻⁵ at distance 11.",
        "Measured: the detection-event fraction stays flat over 50 rounds, which the paper ties to resetting measure qubits every round.",
        "Measured, then interpreted: pair correlations of detection events show mostly local errors, with leakage and crosstalk correlations near 3 × 10⁻³.",
        "Modelled: a Pauli error model built from component error rates reproduces about 85% of the observed 1/Λ, and an error budget ranks which operations matter most.",
        "Measured with post-selection: a distance-2 surface code detects errors in both bases, with logical error near 2 × 10⁻³ per round among the runs kept.",
      ],
    },
    {
      heading: "One 21-qubit chain, twenty-five codes",
      body: [
        "The experiment ran only the largest code, 11 data qubits and 10 measure qubits. Smaller codes were obtained by subsampling: a distance-3 code is any stretch of the chain with 3 neighbouring data qubits and the 2 measure qubits between them, and its detection events are just the matching subset of the big code’s events. The supplement states that a distance-d_s code can be cut from a distance-d code in d − d_s + 1 ways.",
        "The table applies that rule to the 21-qubit chain. Every row is computed for this page from the paper’s formula; the qubit count is 2d − 1, d data qubits plus d − 1 measure qubits.",
      ],
      table: {
        caption: "Codes that can be cut from the distance-11 chain. Number of placements from the rule d − d_s + 1 stated in the paper’s supplement; computed for this page on 30 December 2026.",
        headers: ["Distance d_s", "Qubits (2d_s − 1)", "Measure qubits", "Placements in the chain"],
        rows: [
          ["3", "5", "2", "9"],
          ["5", "9", "4", "7"],
          ["7", "13", "6", "5"],
          ["9", "17", "8", "3"],
          ["11", "21", "10", "1"],
        ],
      },
      after: [
        "The placements add up to 25, so one dataset stands in for 25 separate code experiments. That matches the factor of 25 saving the supplement mentions. It also means the small codes are averaged over many positions, so a weak qubit at one end of the chain affects a few of the distance-3 placements but every distance-11 run. Readers comparing Λ between distances should keep in mind that the codes share hardware and are not independent samples.",
        "The same chain gives a simple count that the Google blog post quotes. A 50-round run of the 21-qubit code has 10 measure qubits measured 50 times, or 500 measurements, and each measure qubit takes two CZ gates per round, or 1,000 entangling gates. The blog gives these as about 500 and 1,000, and the arithmetic, done for this page, agrees.",
      ],
    },
    {
      heading: "Worked example: predicting the 11% detection fraction from edge probabilities",
      body: [
        "The paper reports two kinds of number that look unrelated: about 11% of detectors fire in each round of the phase-flip code, and the probability of each kind of error edge is a few percent. They are linked by one formula, and checking the link is a good way to see what a detection event is.",
        "A detector in the middle of the chain, at a round in the middle of the run, is touched by six kinds of single error. Two spacelike edges come from errors on its two data neighbours, which light it together with the detector on the other side. Two timelike edges come from measurement errors, in its own round or the round before, which light it together with itself one round over. Two spacetimelike edges come mostly from CZ gate errors, which light it together with a neighbour one round later. This count of six follows from the paper’s definitions of the three edge types; the paper does not list it as a number.",
        "The detector fires when an odd number of its edges flip. If edges flip independently with probabilities p₁ to p₆, the chance of an odd number is (1 − Π(1 − 2pₖ))/2. Plugging in the medians the supplement reports gives the steps below.",
      ],
      table: {
        caption: "Medians as reported in the supplement of arXiv:2102.06132 (phase-flip code); edge counts from its edge definitions; products computed for this page on 30 December 2026.",
        headers: ["Edge type", "Typical cause", "Edges at a bulk detector", "Median p (reported)", "(1 − 2p) per edge"],
        rows: [
          ["Spacelike (S)", "Data-qubit error", "2", "3.0 × 10⁻²", "0.940"],
          ["Timelike (T)", "Measurement error", "2", "2.7 × 10⁻²", "0.946"],
          ["Spacetimelike (ST)", "CZ gate error", "2", "3.7 × 10⁻³", "0.9926"],
        ],
      },
      after: [
        "Step 1: multiply the six factors, 0.940² × 0.946² × 0.9926² = 0.7791. Step 2: the probability of an odd number of flips is (1 − 0.7791)/2 = 0.110. Step 3: compare with the paper, which reports a detection fraction of about 11% in steady state. The match is exact to the precision given. Dropping the spacetimelike edges gives 10.5%, so those small CZ terms supply about half a percentage point.",
        "The spacelike median can be checked one step further. The supplement attributes S-edge errors mainly to data-qubit dephasing during the 880 ns measure-and-reset window and estimates them as τ/2T₂. With τ = 0.88 µs and the average T₂ of about 16 µs that the correlation section uses, τ/2T₂ = 0.88/32 = 0.0275, close to the measured 0.030. This is also why dynamical decoupling of idle data qubits dominates the error budget later in the paper.",
      ],
    },
    {
      heading: "Worked example, reversed: reading an error probability out of correlations",
      body: [
        "The previous section went from edge probabilities to detection rates. The paper’s correlation analysis goes the other way: from the measured averages ⟨xᵢ⟩, ⟨xⱼ⟩ and ⟨xᵢxⱼ⟩ of two detectors, it estimates p_ij, the probability of a single error that lights both. This is how the authors show that errors are local without trusting any device model.",
        "A two-detector example traced by hand, with numbers chosen for this page as an illustration: detector i fires from its other edges with probability a = 0.08, detector j with b = 0.09, and a shared edge fires both with c = 0.03. Combining independent flips uses g(u, v) = u + v − 2uv, the rule the supplement gives.",
      ],
      bullets: [
        "⟨xᵢ⟩ = g(0.08, 0.03) = 0.1052 and ⟨xⱼ⟩ = g(0.09, 0.03) = 0.1146.",
        "⟨xᵢxⱼ⟩ = c(1 − a)(1 − b) + (1 − c)ab = 0.0321, and the covariance ⟨xᵢxⱼ⟩ − ⟨xᵢ⟩⟨xⱼ⟩ = 0.02004.",
        "Taking the covariance itself as p_ij would give 0.020, a third too low, because background firings hide some of the shared ones.",
        "The paper’s approximate estimator divides the covariance by (1 − 2⟨xᵢ⟩)(1 − 2⟨xⱼ⟩) = 0.6087 and gives 0.0329, about 10% high, matching the supplement’s remark that it overestimates by roughly 1/(1 − 3p_ij) = 1.099.",
        "The exact estimator, p_ij = 1/2 − 1/2 √(1 − 4(⟨xᵢxⱼ⟩ − ⟨xᵢ⟩⟨xⱼ⟩)/(1 − 2⟨xᵢ⟩ − 2⟨xⱼ⟩ + 4⟨xᵢxⱼ⟩)), returns 0.0300, the true value.",
      ],
      code: {
        caption: "Simulated distance-5 bit-flip repetition code with independent data flips (p = 0.03) and readout flips (q = 0.02), then the exact pair estimator applied to its detection events. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: detection fraction 0.0933 / S edge (mq1,mq2) 0.0302 true 0.03 / T edge (mq1, t, t+1) 0.0203 true 0.02 / non-edge (mq0,mq2) 0.0001 true 0.",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(7)",
          "d, R, shots, p, q = 5, 20, 200_000, 0.03, 0.02      # data flip p, readout flip q",
          "flips = rng.random((shots, R, d)) < p               # data flips before each round",
          "err = np.cumsum(flips, axis=1) % 2                  # accumulated data errors",
          "true_syn = err[:, :, :-1] ^ err[:, :, 1:]           # parities of neighbours",
          "meas = true_syn ^ (rng.random((shots, R, d - 1)) < q)",
          "x = np.concatenate([np.zeros((shots, 1, d - 1), bool), meas], 1)",
          "x = (x[:, 1:] ^ x[:, :-1]).astype(float)            # detection events",
          "def pij(a, b):                                      # exact pair estimator (Eq. S11 form)",
          "    xa, xb, xab = a.mean(), b.mean(), (a * b).mean()",
          "    return 0.5 - 0.5 * np.sqrt(1 - 4 * (xab - xa * xb) / (1 - 2 * xa - 2 * xb + 4 * xab))",
          "t = 10                                              # a round in the bulk",
          "print(\"detection fraction\", round(x[:, t, 1].mean(), 4))",
          "print(\"S edge (mq1,mq2)\", round(pij(x[:, t, 1], x[:, t, 2]), 4), \"true\", p)",
          "print(\"T edge (mq1, t, t+1)\", round(pij(x[:, t, 1], x[:, t + 1, 1]), 4), \"true\", q)",
          "print(\"non-edge (mq0,mq2)\", round(pij(x[:, t, 0], x[:, t, 2]), 4), \"true 0\")",
        ],
      },
      after: [
        "The simulation recovers both edge types to within sampling noise and finds essentially nothing for a pair of detectors that share no edge. In the real device that last kind of entry is the interesting one. The supplement reports a noise floor near 2 × 10⁻⁴ and excess entries of about 2 × 10⁻³ to 3 × 10⁻³ that the simple model does not predict: pairs two rounds apart on the same detector, from leaked data qubits, and long-range “scar” pairs from crosstalk. The point of the method is that it finds such correlations directly from data.",
        "The simulated detection fraction, 0.0933, also agrees with the formula of the previous section for a phenomenological model with two S and two T edges: (1 − 0.94² × 0.96²)/2 = 0.0928.",
      ],
    },
    {
      heading: "From a fitted Λ to qubit counts",
      body: [
        "The supplement fits each code’s logical error probability after n rounds with P = ½[1 − (1 − 2ε_L)ⁿ], where ε_L is the logical error per round. That formula makes the per-round numbers concrete. At ε_L = 8.7 × 10⁻³, the distance-3 code gives the wrong answer in 29.2% of 50-round runs; at 6.7 × 10⁻⁵, the distance-11 code does so in 0.33% (both computed for this page).",
        "The paper’s outlook says a practical machine wants Λ ≈ 10, so that about 1,000 physical qubits per logical qubit, a distance-23 surface code estimated as roughly 2d² qubits, reaches the 10⁻¹² level. The table repeats that reasoning from the paper’s own distance-3 starting point, for its measured Λ values and for Λ = 10. It counts how many steps of two in distance are needed to fall from 8.7 × 10⁻³ to each target, rounding up.",
      ],
      table: {
        caption: "Distance needed if Λ stayed constant from the reported distance-3 error of 8.7 × 10⁻³. Repetition-code qubits 2d − 1; surface-code qubits ≈ 2d², the paper’s rough estimate. Computed for this page on 30 December 2026 as an illustration; no experiment has tested Λ held constant this far.",
        headers: ["Λ", "Target per round", "Steps of 2", "Distance d", "Repetition qubits", "Surface ≈ 2d²"],
        rows: [
          ["2.99", "10⁻⁶", "9", "21", "41", "882"],
          ["3.18", "10⁻⁶", "8", "19", "37", "722"],
          ["3.18", "10⁻⁹", "14", "31", "61", "1,922"],
          ["3.18", "10⁻¹²", "20", "43", "85", "3,698"],
          ["10", "10⁻⁶", "4", "11", "21", "242"],
          ["10", "10⁻¹²", "10", "23", "45", "1,058"],
        ],
      },
      after: [
        "The last row recovers the paper’s distance-23 figure and its estimate of about 1,000 qubits, so the outlook is internally consistent. The surface-code column, though, borrows the repetition code’s Λ, which is not how real surface codes behave: a surface code has to fight both error types at once and has heavier checks, and Google’s 2024 distance-7 surface code reported Λ = 2.14, below the 2021 repetition-code values. The repetition column is the only one this paper’s data speaks to directly, and only for one error type.",
      ],
    },
    {
      heading: "The error budget as arithmetic",
      body: [
        "The supplement linearises 1/Λ around the operating point: each component error rate gets a weight, its contribution is weight times rate, and the contributions add up to the model’s 1/Λ. Tables S3 and S4 list the contributions. Because the budget is linear, it can be read like a household account, which is what the table and the steps after it do.",
      ],
      table: {
        caption: "Error budget for 1/Λ as reported in Tables S3 and S4 of arXiv:2102.06132. Totals and implied Λ computed for this page on 30 December 2026 from the dynamical-decoupling contribution and its share.",
        headers: ["Component", "Bit-flip contribution", "Bit-flip share", "Phase-flip contribution", "Phase-flip share"],
        rows: [
          ["Data idling under dynamical decoupling during measure and reset", "0.179", "58%", "0.144", "54%"],
          ["CZ gates", "0.077", "25%", "0.079", "29%"],
          ["Measurement", "0.030", "10%", "0.029", "11%"],
          ["Reset", "not listed here", "3%", "not listed here", "3%"],
          ["Hadamard", "not listed here", "1%", "not listed here", "3%"],
          ["Idle during gates", "not listed here", "2%", "weight set to zero", "0%"],
          ["Total 1/Λ (computed)", "0.309", "100%", "0.267", "100%"],
          ["Implied Λ (computed)", "3.24", "", "3.75", ""],
        ],
      },
      after: [
        "The phase-flip total implies Λ = 3.75, close to the simulated 3.78 the paper quotes. The bit-flip total implies 3.24 against a simulated 3.34, a reminder that the linear budget is approximate. Both are above the measured 3.18 and 2.99; the measured 1/Λ values, 0.314 and 0.334, are larger than the modelled ones, which is the unexplained remainder the paper calls stray error.",
        "Used as a guide, the budget says where effort pays. Halving the decoupled-idle error alone would raise Λ to about 4.6 for the bit-flip code and 5.1 for phase-flip; halving CZ error alone would give about 3.7 and 4.4. Removing the idle term entirely would give about 7.7 and 8.2 (all computed for this page by subtracting from the totals, and valid only to the extent the linearisation holds). The supplement also reports that dynamical decoupling itself raised Λ by about 1.7 times, so the idle term would be larger still without it.",
        "One more lever sits outside the hardware. The supplement compares ways of weighting edges in the matching decoder: uniform weights gave Λ ≈ 2.79 (phase-flip) and 2.75 (bit-flip), against about 3.0 to 3.2 for weights from correlations, bootstrapping or first principles. Using the measured p_ij to weight the decoder is worth roughly 8% to 12% in Λ by these numbers.",
      ],
    },
    {
      heading: "High-energy events: what the removed 0.5% was",
      body: [
        "Figure 2 of the paper shows a time series in which detection events across the whole device jump together and then decay. The authors identify these as high-energy events, say they affect roughly 0.5% of the data, and remove the affected stretches before computing logical errors. The supplement shows Λ unchanged within fit uncertainty when the data are kept.",
        "A separate Google paper by McEwen and colleagues, dated April 2021, studied the same phenomenon on 26 qubits of a Sycamore chip. It reports about one event every 10 seconds on average (415 events across 100 datasets), errors spreading from about 4 simultaneous qubits at baseline to all 26 in the largest events, T1 dropping below 1 µs from a typical 15 µs, and a return to baseline with a time constant of about 25 ms. Its title attributes the bursts to cosmic rays, and the text describes them as chip-wide quasiparticle poisoning.",
      ],
      bullets: [
        "A 50-round run of the 21-qubit code lasts about 48 µs (50 rounds of about 0.96 µs), so the chance that an event starts during any given run is about 48 µs / 10 s ≈ 5 × 10⁻⁶ (computed for this page).",
        "The damage comes from the aftermath: each event spoils every run for tens of milliseconds. If each one spoils about two decay times, 50 ms out of every 10 s, that is 0.5% of all runs, the same size as the fraction the 2021 paper removed (a consistency check done for this page, not a claim from either paper).",
        "For a long computation the arithmetic turns against the code: at one event per 10 seconds an hour-long algorithm meets about 360 events, and each 25 ms decay time spans about 25,000 rounds of 1 µs (computed for this page), which is why McEwen and colleagues call the problem existential.",
      ],
      after: [
        "The follow-ups show the problem being measured and then reduced. Google’s 2023 paper found its distance-25 repetition code limited to 1.7 × 10⁻⁶ per round by a single event, ten times worse than the 1.6 × 10⁻⁷ obtained without it. Its 2024 paper attributes the disappearance of that floor to gap-engineered Josephson junctions, and finds a new, lower floor near 10⁻¹⁰ from bursts about once an hour whose cause it says it does not yet understand.",
      ],
    },
    {
      heading: "Repetition and surface codes on Google hardware, 2015 to 2024",
      body: [
        "The 2021 paper sits in the middle of a sequence of experiments, most of them by the same group. The table gives each one’s headline as its authors reported it, with the source opened for this page. The 2020 row is by a different group and is included because the 2021 paper compares its surface code with it.",
      ],
      table: {
        caption: "Headline numbers as reported by each paper’s authors; checked on the pages listed in the references on 30 December 2026. Not a ranking: codes, error types and metrics differ between rows.",
        headers: ["Year", "Group and paper", "Code and size", "Reported headline"],
        rows: [
          ["2015", "Kelly, Barends, Fowler and colleagues, Nature", "Repetition code, 5 and 9 qubits, 8 cycles", "Failure rate down 2.7 times (5 qubits) and 8.5 times (9 qubits) versus one physical qubit"],
          ["2020", "Andersen, Wallraff and colleagues, Nature Physics 16, 875", "Distance-2 surface code, 7 qubits", "Repeated detection of any single error; 96.1% average logical fidelity for prepared states"],
          ["2021", "McEwen and colleagues (companion paper)", "Bit-flip code, 21-qubit chain, up to 30 rounds", "Λ settles at 2.80 with multi-level reset, against 1.98 without"],
          ["2021", "This paper", "Repetition codes d = 3 to 11; d = 2 surface code", "Λ = 3.18 ± 0.08 and 2.99 ± 0.09; 50 rounds; about 2 × 10⁻³ post-selected surface-code error"],
          ["2023", "Google Quantum AI, scaling a surface code", "Surface code d = 3 and 5; repetition code d = 25", "2.914% vs 3.028% per cycle; repetition floor 1.7 × 10⁻⁶ from one high-energy event"],
          ["2024", "Google Quantum AI, below the surface code threshold", "Surface code d = 7 on 101 qubits; repetition codes to d = 29", "Λ = 2.14 ± 0.02, 0.143% per cycle; repetition Λ = 8.4 ± 0.1, floor near 10⁻¹⁰"],
        ],
      },
      after: [
        "Two trends stand out. Repetition-code Λ rose from about 3 in 2021 to 8.4 in 2024, a factor of about 2.6 to 2.8 depending on which 2021 value is used (computed for this page). And the surface code went from detection only, at distance 2, to clear suppression at distance 7, though its Λ in 2024 was still lower than the 2021 repetition-code values. The repetition code’s higher numbers reflect that it fights one error type with weight-2 checks, not that the surface code regressed.",
      ],
    },
    {
      heading: "What the 2021 result is often taken to say",
      body: [
        "Short descriptions of the paper sometimes stretch it. The corrections below are each supported by the paper’s own text or by the follow-ups listed in the references.",
      ],
      bullets: [
        "“Google corrected quantum errors.” It corrected one type of error on a stored bit. The phase-flip code cannot see bit flips and the reverse, so the stored information was never protected as a full qubit.",
        "“Google crossed the threshold.” The conclusion says the architecture is within striking distance of the surface code threshold, a deliberately weaker statement. A surface code that improved with size came in 2023, and clear below-threshold scaling in 2024.",
        "“Errors fell 100-fold.” True for the logical error per round between 5 and 21 qubits, as the abstract says. It does not mean the hardware’s physical errors fell, and the factor depends on the high-energy data being removed.",
        "“Λ = 3 means each extra qubit triples the protection.” Λ is per increase of two in distance, which is four more qubits in this chain, not one.",
        "“The decoder ran in real time.” Matching was applied to stored data afterwards. Real-time decoding on Google hardware was reported in 2024, with an average latency of 63 µs at distance 5.",
      ],
    },
    {
      heading: "Questions the paper left, and where they stood in late 2026",
      body: [
        "The paper closes by naming what has to improve. Most of those items have since been worked on in public, and the list below records where each stood on the pages opened for this summary.",
      ],
      bullets: [
        "Surface code below threshold: open in 2021; Google reported Λ = 2.14 at distance 7 in 2024. Λ near 10 for a surface code, the paper’s practical target, had not been reported in the sources checked here.",
        "High-energy events: unsolved in 2021; Google’s 2024 paper credits gap-engineered junctions with removing that floor, and reports new rare bursts of unknown cause instead.",
        "Leakage: handled for measure qubits by reset in 2021, while the paper still saw data-qubit leakage signatures lasting more than 5 rounds.",
        "Logical operations: the 2021 paper stored a bit and did nothing else with it. Logical operations on encoded qubits are the subject of other summaries on this site, such as the one on Postler and colleagues’ 2022 paper on fault-tolerant universal gates.",
        "Model gap: the Pauli model explained about 85% of 1/Λ. Whether the remaining 15% is leakage, crosstalk or something not yet named was left open, and the 2024 bursts show that rare correlated events can still dominate once ordinary errors are small.",
      ],
    },
  ],
  refs: [
    { title: "Exponential suppression of bit or phase flip errors with repetitive error correction (arXiv:2102.06132)", url: "https://arxiv.org/abs/2102.06132", publisher: "arXiv (Google Quantum AI; Zijun Chen and 90 co-authors), submitted 11 February 2021", note: "Opened 30 December 2026. Abstract page: 91 authors starting with Zijun Chen, Kevin J. Satzinger and Juan Atalaya and ending with Julian Kelly; single version of 11 February 2021; DOI 10.1038/s41586-021-03588-y; abstract’s 5-to-21-qubit range, more than 100-fold suppression, 50 rounds and the small surface code. Also opened the full text at arxiv.org/pdf/2102.06132 and read the main text and supplement: Λ values, 8.7 × 10⁻³ and 6.7 × 10⁻⁵, 880 ns and 280 ns timings, CZ errors, T1 and T2, detection fractions, the 0.5% high-energy data, subsampling rule, p_ij estimator and medians, error-budget tables, edge-weighting comparison, distance-2 surface code numbers and the Λ ≈ 10 outlook." },
    { title: "Exponential suppression of bit or phase errors with cyclic error correction", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8279951", publisher: "Nature 595, 383–387 (2021), open copy at PubMed Central", note: "Opened 30 December 2026. Published title, Nature volume 595 issue 7867 pages 383–387, published 14 July 2021 (received 11 January, accepted 28 April), credited to Google Quantum AI; the published Λ values, error-per-round values, T1 and T2, CZ error and the threshold sentence match the arXiv version." },
    { title: "Demonstrating the Fundamentals of Quantum Error Correction", url: "https://research.google/blog/demonstrating-the-fundamentals-of-quantum-error-correction/", publisher: "Google Research blog (Jimmy Chen and Matt McEwen), 11 August 2021", note: "Opened 30 December 2026. Company post, read as Google’s claims: multi-level reset against leakage, rounds of about one microsecond, Λ 3.18 and 2.99 measured against 3.78 and 3.34 simulated, about 1,000 entangling gates and 500 measurements in the largest run, surface code named as the next step." },
    { title: "Removing leakage-induced correlated errors in superconducting quantum error correction", url: "https://arxiv.org/pdf/2102.06131", publisher: "arXiv (Matt McEwen and colleagues, Google Quantum AI), submitted 11 February 2021", note: "Opened 30 December 2026. Full text: swap-hold-return reset of about 250 ns with error near 10⁻³ from |1⟩, |2⟩ or |3⟩; per-round leakage rates near 0.09% (data) and 0.11% (measure); 21-qubit bit-flip chain up to 30 rounds; Λ settling at 1.98 without reset and 2.80 with it." },
    { title: "Resolving catastrophic error bursts from cosmic rays in large arrays of superconducting qubits", url: "https://arxiv.org/pdf/2104.05219", publisher: "arXiv (Matt McEwen, Lara Faoro, Rami Barends and colleagues), April 2021", note: "Opened 30 December 2026. Full text: 26 qubits of a Sycamore chip, 415 events in 100 datasets (about one per 10 s), errors spreading to all 26 qubits in the largest events, T1 below 1 µs, decay time about 25 ms, and the description of the events as an existential challenge to error correction." },
    { title: "State preservation by repetitive error detection in a superconducting quantum circuit", url: "https://arxiv.org/abs/1411.7403v1", publisher: "arXiv (J. Kelly, R. Barends, A. G. Fowler and 19 others), submitted 26 November 2014", note: "Opened 30 December 2026. Abstract page: nine-qubit linear array, eight cycles of parity measurements, failure rate down 2.7 times with five qubits and 8.5 times with nine versus a single physical qubit, bit-flip protection of classical states, DOI 10.1038/nature14270." },
    { title: "Repeated Quantum Error Detection in a Surface Code", url: "https://arxiv.org/abs/1912.09410v1", publisher: "arXiv (Christian Kraglund Andersen, Ants Remm, Stefania Lazar and 6 others, ending with Andreas Wallraff), submitted 19 December 2019", note: "Opened 30 December 2026. Abstract page: seven superconducting qubits, four data and three ancilla, the smallest surface code that repeatedly detects any single error; 96.1% average logical fidelity for the prepared cardinal states; DOI 10.1038/s41567-020-0920-y." },
    { title: "Repeated quantum error detection in a surface code (journal page)", url: "https://www.nature.com/articles/s41567-020-0920-y", publisher: "Nature Physics 16, 875–880 (2020)", note: "Opened 30 December 2026. Journal, volume 16, pages 875–880 and year 2020; first authors Andersen, Remm and Lazar; the same seven-qubit and 96.1% figures as the abstract." },
    { title: "Suppressing quantum errors by scaling a surface code logical qubit", url: "https://arxiv.org/abs/2207.06431", publisher: "arXiv (Google Quantum AI; first author Rajeev Acharya), submitted 13 July 2022", note: "Opened 30 December 2026. Abstract page: distance-5 logical error 2.914% ± 0.016% per cycle against 3.028% ± 0.023% for the distance-3 average over 25 cycles; distance-25 repetition code floor of 1.7 × 10⁻⁶ from one high-energy event and 1.6 × 10⁻⁷ without it; DOI 10.1038/s41586-022-05434-1." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv (Google Quantum AI; first author Rajeev Acharya), submitted 24 August 2024", note: "Opened 30 December 2026. Abstract page: Λ = 2.14 ± 0.02, distance-7 code on 101 qubits at 0.143% ± 0.003% per cycle, 2.4 ± 0.3 times the best physical qubit, 63 µs average decoder latency at distance 5, 1.1 µs cycle, repetition codes to distance 29 limited by events about once an hour. Also opened the full text at arxiv.org/pdf/2408.13687 for the repetition-code section: Λ = 8.4 ± 0.1 fitted over d = 5 to 11, 72-qubit processor, apparent floor of 10⁻¹⁰, cause of the bursts not yet understood, gap-engineered junctions credited for removing high-energy failures." },
    { title: "Awesome Quantum Computing Experiments: Benchmarking Experimental Progress Towards Fault-Tolerant Quantum Computation", url: "https://web3.arxiv.org/abs/2507.03678", publisher: "arXiv (François-Marie Le Régent), submitted 4 July 2025", note: "Opened 30 December 2026. Abstract page and full text: survey across trapped ions, superconducting circuits, neutral atoms, NV centres and semiconductors; repetition codes described as early demonstrations and test beds for surface codes, with this paper cited in that group; Google’s 2023 and 2024 surface-code numbers quoted." },
  ],
};
