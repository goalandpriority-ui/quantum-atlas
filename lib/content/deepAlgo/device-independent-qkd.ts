import type { DeepProfile } from "../deepTypes";

export const deviceIndependentQkd: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What the 2007 collective-attack bound proves, and what it leaves out",
      body: [
        "The protocol analysed by Acín, Brunner, Gisin, Massar, Pironio and Scarani is a modified Ekert protocol. Alice’s box has three binary measurements, A₀, A₁ and A₂; Bob’s has two, B₁ and B₂. The raw key comes from rounds where Alice uses A₀ and Bob uses B₁, and the error rate is Q = P(a₀ ≠ b₁). The CHSH value is formed from the other four combinations, S = ⟨a₁b₁⟩ + ⟨a₁b₂⟩ + ⟨a₂b₁⟩ − ⟨a₂b₂⟩, and the paper treats S and Q as independent parameters.",
        "Their starting point is the Devetak–Winter rate for one-way post-processing from Bob to Alice: r ≥ I(A₀ : B₁) − χ(B₁ : E), the mutual information between Alice and Bob minus the Holevo information between Bob’s key bit and Eve’s quantum system. With unbiased outputs and error rate Q, the first term is 1 − h(Q). The new result is the second term: after the marginals are symmetrised, χ(B₁ : E) ≤ h((1 + √((S/2)² − 1))/2), a bound that depends on S alone. Nothing about the dimension of the systems or the form of the measurements enters.",
        "The authors state that the bound is tight: an explicit attack with a two-qubit Bell-diagonal state reaches it. In the 2009 follow-up, Pironio and the same co-authors give the full argument. A lemma splits any pair of two-outcome measurements into blocks of dimension at most two, which reduces Eve’s collective strategy to mixtures of two-qubit states with a classical register, then to Bell-diagonal states, and shows that Bob’s best key measurement is σz on those qubits.",
        "Three limits come with the result, and both papers state them. First, the attack model is collective: Eve treats every round the same way and independently, then measures her systems jointly at the end. In 2007 the authors wrote that extending the result to general attacks would need a de Finetti-type theorem not yet shown in this setting. Second, only one-way error correction is covered; the 2009 paper lists two-way reconciliation as open. Third, detection: in 2007 the authors noted that their proof did not yet apply to existing devices because missing clicks open the detection loophole, and that the fair-sampling assumption common in Bell tests is not justified when the devices come from Eve.",
        "The 2007 paper places itself after Barrett, Hardy and Kent, whose pioneering proof it describes as applying only to the zero-error case and to an eavesdropper limited only by no-signalling. The self-testing idea goes back further, to Mayers and Yao’s 1998 FOCS paper, whose abstract describes tests that certify a photon source even when the testing apparatus is imperfect, through a structural theorem that a state satisfying certain EPR-type equations is essentially an orthogonal sum of EPR pairs.",
      ],
      bullets: [
        "Proved in 2007: a tight bound on Eve’s Holevo information as a function of S, for collective attacks and one-way post-processing, with no assumption about the devices’ inner workings.",
        "Not proved in 2007: security against general attacks, finite-size key lengths, or tolerance to detector loss in practice.",
      ],
    },
    {
      heading: "Tracing one key round: S = 2.70 and Q = 2.5% through the formula",
      body: [
        "The existing QuantumAtlas pages evaluate the 2007 formula only along the depolarised line S = 2√2(1 − 2Q), where one number fixes both. Real devices do not sit on that line: an imperfect key measurement raises Q without changing S, and a misaligned test setting lowers S without changing Q. This page therefore picks S and Q separately. The values S = 2.70 and Q = 2.5% are illustrations, chosen to lie off the depolarised line, which would pair Q = 2.5% with S = 2.687.",
        "The table follows the arithmetic one operation at a time. All values were computed in NumPy 2.5.3 on 25 December 2026 and rounded only for display.",
      ],
      table: {
        caption: "Step-by-step evaluation of the Acín et al. (2007) bound at S = 2.70, Q = 2.5% (QuantumAtlas calculation, 25 December 2026).",
        headers: ["Step", "Quantity", "Value", "Meaning"],
        rows: [
          ["1", "(S/2)²", "1.8225", "Squared half-CHSH value"],
          ["2", "(S/2)² − 1", "0.8225", "Zero at the local bound S = 2, one at S = 2√2"],
          ["3", "√((S/2)² − 1)", "0.9069", "How far the boxes are from a local model, on a 0 to 1 scale"],
          ["4", "p = (1 + 0.9069)/2", "0.9535", "Argument of the binary entropy"],
          ["5", "χ(B₁ : E) ≤ h(p)", "0.2715 bit", "Most Eve can know about each of Bob’s key bits"],
          ["6", "h(Q) = h(0.025)", "0.1687 bit", "Bits per round revealed by ideal error correction"],
          ["7", "r = 1 − 0.1687 − 0.2715", "0.5598 bit", "Secret key per key round, many rounds, collective attacks"],
          ["8", "0.9 × 10⁶ × 0.5598", "about 503,800 bits", "Illustration: 10⁶ rounds with 10% spent on tests, finite-size terms ignored"],
        ],
      },
      after: [
        "Step 8 is an upper reference, not a forecast. A real run also pays for statistical margins on S and Q, for error correction above the Shannon limit, and for the security parameter of the extractor. The ion experiment discussed below shows how large those costs are in practice.",
        "Two features of the formula are visible in the trace. Eve’s term depends only on S, so improving the test correlations helps even if the key measurement is unchanged. And the error term grows quickly at small Q: going from Q = 2.5% to 5% raises h(Q) from 0.169 to 0.286, a loss of 0.118 bit per round with S held fixed.",
      ],
    },
    {
      heading: "Key rate when S and Q move separately",
      body: [
        "The grid below holds S at six values and Q at five, so that the two effects can be read off independently. Negative entries mean no key can be extracted with this bound. Each row also gives Eve’s Holevo term h((1 + √((S/2)² − 1))/2), which depends on S alone.",
      ],
      table: {
        caption: "Secret fraction r = 1 − h(Q) − h((1 + √((S/2)² − 1))/2) per key round on an S–Q grid (QuantumAtlas calculation, 25 December 2026). Negative values mean no key.",
        headers: ["S", "Eve’s term", "Q = 0%", "Q = 1%", "Q = 3%", "Q = 5%", "Q = 7%"],
        rows: [
          ["2.30", "0.7529", "0.2471", "0.1663", "0.0527", "−0.0393", "−0.1188"],
          ["2.40", "0.6539", "0.3461", "0.2653", "0.1517", "0.0597", "−0.0198"],
          ["2.50", "0.5436", "0.4564", "0.3756", "0.2620", "0.1700", "0.0905"],
          ["2.60", "0.4184", "0.5816", "0.5008", "0.3872", "0.2952", "0.2157"],
          ["2.70", "0.2715", "0.7285", "0.6477", "0.5341", "0.4421", "0.3626"],
          ["2.80", "0.0815", "0.9185", "0.8377", "0.7241", "0.6321", "0.5526"],
        ],
      },
      after: [
        "Solving r = 0 for S at fixed Q gives the smallest CHSH value that still yields key: 2.061 at Q = 0.5%, 2.107 at 1%, 2.181 at 2%, 2.242 at 3%, 2.295 at 4%, 2.341 at 5% and 2.419 at 7%. At Q = 0 every S above 2 gives a positive rate, but a small one: S = 2.05 leaves Eve a bound of 0.963 bit, so only 0.037 bit per round survives.",
        "The 7.1% critical error rate that Acín and colleagues quote is where the depolarised line crosses this boundary; this page finds 7.15% with S = 2.424 there. A device with S = 2.60 and Q = 7% is off that line and still gives 0.216 bit per key round, so the critical error rate is a property of a noise model, not of the protocol alone.",
      ],
    },
    {
      heading: "How much detector loss the standard protocol survives",
      body: [
        "Photons get lost, and a box that sometimes gives no output opens the detection loophole: a local model can choose to stay silent when its pre-written answer would hurt S. Device-independent proofs cannot simply drop those rounds, because the decision to drop could be made by Eve’s hardware. Pironio and colleagues instead record a missed click as the output −1, which keeps every round and turns a three-outcome box back into a two-outcome one.",
        "For a perfect maximally entangled source and the same efficiency η at both sides, this rule gives a simple model, derived here. Both detectors click with probability η², and then the ideal correlation E appears. Exactly one clicks with probability 2η(1 − η); the clicked outcome is unbiased and the other is fixed, so the product averages to zero. Neither clicks with probability (1 − η)², and the product is (−1)(−1) = +1. Each correlator becomes η²E + (1 − η)², so S(η) = 2√2·η² + 2(1 − η)², because the four CHSH terms carry signs + + + −. In key rounds the outputs ideally agree; they disagree half the time when exactly one detector clicks, so Q(η) = η(1 − η).",
      ],
      table: {
        caption: "Standard DIQKD with a perfect source seen through detector efficiency η, missed clicks counted as −1 (QuantumAtlas model and calculation, 25 December 2026).",
        headers: ["η", "S(η)", "Q(η)", "h(Q)", "Eve’s term", "Rate r"],
        rows: [
          ["1.00", "2.8284", "0.0000", "0.0000", "0.0000", "1.0000"],
          ["0.98", "2.7172", "0.0196", "0.1392", "0.2430", "0.6178"],
          ["0.96", "2.6099", "0.0384", "0.2349", "0.4050", "0.3601"],
          ["0.95", "2.5577", "0.0475", "0.2757", "0.4735", "0.2508"],
          ["0.94", "2.5064", "0.0564", "0.3130", "0.5361", "0.1510"],
          ["0.93", "2.4561", "0.0651", "0.3474", "0.5936", "0.0591"],
          ["0.9231", "2.4220", "0.0710", "0.3696", "0.6307", "0.0000"],
          ["0.90", "2.3110", "0.0900", "0.4365", "0.7425", "−0.1789"],
          ["0.8284", "2.0000", "0.1422", "0.5899", "1.0000", "−0.5899"],
        ],
      },
      code: {
        caption: "Run on 25 December 2026 with Python 3.13, NumPy 2.5.3. Output: eta=1.00 S=2.8284 Q=0.0000 r=+1.0000; eta=0.97 S=2.6631 Q=0.0291 r=+0.4811; eta=0.94 S=2.5064 Q=0.0564 r=+0.1510; eta=0.92 S=2.4068 Q=0.0736 r=-0.0260; key threshold eta = 0.9231.",
        lines: [
          "import numpy as np",
          "def h(x):",
          "    return 0.0 if x <= 0 or x >= 1 else -x*np.log2(x) - (1-x)*np.log2(1-x)",
          "def rate(S, Q):                      # Acín et al. 2007, collective attacks",
          "    x = (S/2)**2 - 1",
          "    return 1 - h(Q) - (h((1 + np.sqrt(x))/2) if x > 0 else 1.0)",
          "def lossy(eta):                      # no-click counted as outcome -1",
          "    S = 2*np.sqrt(2)*eta**2 + 2*(1 - eta)**2",
          "    Q = eta*(1 - eta)",
          "    return S, Q",
          "for eta in (1.00, 0.97, 0.94, 0.92):",
          "    S, Q = lossy(eta)",
          "    print(f\"eta={eta:.2f}  S={S:.4f}  Q={Q:.4f}  r={rate(S, Q):+.4f}\")",
          "lo, hi = 0.85, 1.0                   # bisection for r = 0",
          "for _ in range(60):",
          "    mid = (lo + hi)/2",
          "    lo, hi = (lo, mid) if rate(*lossy(mid)) > 0 else (mid, hi)",
          "print(f\"key threshold eta = {hi:.4f}\")",
        ],
      },
      after: [
        "Three readings. First, Bell violation alone needs η > 0.8284, which is 2/(1 + √2) and matches the 82.8% that Pironio and colleagues quote for CHSH; a key needs much more, 0.9231 in this model. The caption of their figure 3 gives 0.924; the small difference may come from rounding or a modelling detail this page did not reproduce. Second, at the threshold the lossy statistics land at S = 2.422 and Q = 7.10%, almost exactly the depolarised-line threshold of S = 2.424 and Q = 7.15%. Third, fibre loss counts as inefficiency, so in this model a photonic link has very little loss budget left once detector efficiency is subtracted.",
        "Better numbers come from changing the protocol. The 2023 review by Primaatmaja and colleagues lists critical efficiencies of 86.5% for the standard protocol and 82.6% with noisy preprocessing, under models in which other imperfections are removed and, in many works, the two-qubit state is optimised to minimise the requirement; the review calls these benchmarks for experimental requirements, not assumptions of the security analysis. Those optimised figures are not comparable with this page’s maximally entangled model.",
      ],
    },
    {
      heading: "From collective to general attacks: entropy accumulation",
      body: [
        "A collective-attack proof assumes that the boxes behave identically and independently in every round. Untrusted devices need not: they may have memory and adapt from one round to the next. Vazirani and Vidick’s paper, posted in October 2012 and published in Physical Review Letters (volume 113), states that its protocol extracts a linear amount of key under a constant noise rate, assuming only spatially isolated laboratories and quantum mechanics, in contrast to earlier proofs that needed many independent pairs of devices or no noise.",
        "Arnon-Friedman, Dupuis, Fawzi, Renner and Vidick (Nature Communications, January 2018) made the general-attack case practical. Their entropy accumulation theorem says, roughly, that in a sequential process the smooth min-entropy of the outputs, given everything Eve holds, is at least n times a per-round quantity minus a correction of order √n. To first order in n this matches what an independent, identical device would give, so the collective-attack rate is recovered for general attacks when n is large.",
        "Their protocol is built on the CHSH game. Test rounds occur with probability γ, and the protocol aborts if too few test rounds are won. For an honest Werner-state device with noise ν they use a winning probability ω = (2 + √2(1 − ν))/4 and an error rate Q = ν/2. Converting with S = 8(ω − 1/2) shows that this is the same depolarised line as before: Q = 2.5% gives ω = 0.8359 and S = 2.687, and Q = 5% gives ω = 0.8182 and S = 2.546 (QuantumAtlas calculation).",
        "The paper reports that, for very large n, the protocol tolerates error rates up to 7.1%, the same as the collective-attack bound, while the explicit rates of Vazirani and Vidick reach at most 1.6% even as n grows without limit. It also states that its rates are comparable to those of device-dependent protocols and that small-distance, low-rate proof-of-principle experiments should be feasible. The trapped-ion experiment below used a version of the entropy accumulation theorem for its finite-size analysis.",
      ],
    },
    {
      heading: "The three 2022 experiments, read against the formula",
      body: [
        "Nadlinger and colleagues (Nature 607, 682–686, published 27 July 2022; arXiv 2109.14600) entangled two strontium-88 ions in nodes about 2 m apart, each linked by 1.75 m of fibre to a heralding station. Entanglement attempts ran at 1 MHz with success probability 1.6 × 10⁻⁴, and they report a fidelity of 96.0% to the closest maximally entangled state. Over 1.5 million Bell pairs they produced 95,884 secret bits, which they give as 6.39% per pair, with a finite-size analysis secure against general attacks at soundness error 10⁻¹⁰. A characterisation run gave S = 2.677 and Q = 1.44%; the security analysis used the more conservative S = 2.64 and Q = 1.8%.",
        "Zhang and colleagues (Nature 607, 687–691, 27 July 2022) used single rubidium-87 atoms in buildings about 400 m apart, joined by 700 m of fibre, with heralded entanglement swapping. They report 3,342 rounds over 75 hours, S = 2.578(75) and Q = 0.078(9). Their protocol uses two key-generation settings, the random key basis, which they say raises the tolerable error from 7.1% to 8.2%. They report an asymptotic rate of 0.07 per entanglement event; finite-size security was not reached, and they simulate at least 1.75 × 10⁵ rounds for a security error of 10⁻⁵, which they say would take months.",
        "Liu and colleagues (Physical Review Letters 129, 050502; arXiv 2110.01480) used 1,560 nm polarisation-entangled photon pairs from a Sagnac source and superconducting nanowire detectors with efficiencies of 87.16% and 87.82%. They report a CHSH winning probability of 0.7559, 0.0059 above the local 0.75, and positive asymptotic rates of 2.33 × 10⁻⁴, 5.37 × 10⁻⁵ and 1.30 × 10⁻⁶ bit per pulse over 20, 80 and 220 m of fibre. Their analysis assumes collective attacks with memoryless, identical devices, ignores finite-key effects, assumes error correction at the Shannon limit, and adds random post-selection and noisy preprocessing.",
      ],
      table: {
        caption: "Reported values from the three 2022 papers (authors’ figures) and checks computed on this page with the standard 2007 bound (QuantumAtlas calculation, 25 December 2026). The standard bound is not the analysis any of the groups used, so the last column is a cross-check, not their result.",
        headers: ["Experiment", "Reported statistics", "Reported key", "Security claim", "This page’s check"],
        rows: [
          ["Ions, Oxford (Nadlinger et al.)", "S = 2.677, Q = 1.44%; analysis used S = 2.64, Q = 1.8%", "95,884 bits from 1.5 × 10⁶ pairs", "Finite-size, general attacks", "95,884 / 1.5 × 10⁶ = 0.0639; standard bound at (2.64, 1.8%) gives 0.507 per key round"],
          ["Atoms, Munich (Zhang et al.)", "S = 2.578(75), Q = 0.078(9), 3,342 rounds", "0.07 per event, asymptotic", "Asymptotic only", "3,342 × 82 s ≈ 76 h; standard bound 0.158 at the central values, 0.034 with both moved one reported uncertainty the wrong way, negative at two"],
          ["Photons, Hefei (Liu et al.)", "Winning probability 0.7559, efficiency about 87.5%", "2.33 × 10⁻⁴ bit per pulse at 20 m", "Asymptotic, collective attacks", "S = 8 × 0.2559 = 2.047; standard bound needs Q < 0.364%; 2.33 × 10⁻⁴ × 2.4 × 10⁸ = 55,920 bits"],
        ],
      },
      after: [
        "The ion run is the only one of the three with a finite-size key against general attacks. Its delivered 0.0639 bit per pair is about 13% of the 0.507 that the asymptotic bound gives at the same conservative statistics, which measures the combined cost of test rounds, finite statistics, practical error correction and the extractor at 1.5 million rounds.",
        "The atom result is statistically thin. With central values the standard bound is positive, but moving S and Q one reported uncertainty in the unfavourable direction leaves 0.034 and two leave nothing, which is why the authors quote positivity with a stated tail probability and plan longer runs. The depolarised line would pair Q = 7.8% with S = 2.387, so this device’s S is well above what pure depolarising noise would allow; its errors are mostly in the key measurement.",
        "The photonic result shows the efficiency wall. A winning probability of 0.7559 is S = 2.047, which under the standard protocol would allow almost no error, and its 87.5% efficiency is below the 92.3% this page computes for the standard protocol. Random post-selection is what makes a positive rate possible there, and it currently comes with collective-attack security only.",
      ],
    },
    {
      heading: "Assumptions that no Bell violation can check",
      body: [
        "The 2023 review by Primaatmaja and colleagues lists the assumptions of device-independent QKD: quantum theory is correct; the honest parties work in secure locations and their devices, though uncharacterised, cannot broadcast inputs or outputs; there is an authenticated classical channel; inputs come from trusted private random number generators; and the detection, measurement-dependence and locality loopholes are closed. Each of these sits outside the statistics.",
        "The ion experiment is explicit about two of them. Its authors call isolation of each node an unavoidable assumption that device-independent methods cannot verify, and they estimate a photon leakage probability of about 2.5 × 10⁻³ per measurement, bounding leaked information to about 0.025 bit, below their key rate of 0.064. They also state that one party’s measurements were not space-like separated from the other party’s setting choice, so the locality loophole was handled by the isolation assumption rather than by relativity.",
        "Device reuse is a separate issue. A malicious box could store this run’s key and leak it through the public outputs of a later run. The review notes that reuse of devices raises operational problems, citing work by Barrett and colleagues (2013) and Portmann and Renner (2021), which are still being resolved.",
      ],
      bullets: [
        "Checked by the statistics: what state the source sends, what the measurements are, the dimension of the systems, how the boxes behave from round to round (in general-attack proofs).",
        "Not checked by the statistics: leakage from the labs, the privacy of input randomness, authentication of the classical channel, safe reuse of the same boxes, and quantum theory itself.",
      ],
    },
    {
      heading: "Protocol variants that trade rate, noise and loss",
      body: [
        "Most improvements since 2009 keep the CHSH test and change what is done with the outputs. The review by Primaatmaja and colleagues tabulates them with critical error rates (under a depolarising model) and critical detection efficiencies (with other imperfections removed). The figures below are the review’s and are benchmarks under its stated models.",
      ],
      table: {
        caption: "Variants of CHSH-based DIQKD as listed in the 2023 review by Primaatmaja et al. (reported values, not recomputed here). A dash means the review excerpt gave no figure.",
        headers: ["Variant", "Idea", "Critical error rate", "Critical efficiency"],
        rows: [
          ["Standard (Acín et al. 2007; Pironio et al. 2009)", "Key from one fixed setting pair, Eve bounded by S", "7.1%", "86.5%"],
          ["Noisy preprocessing", "Alice flips her raw bits at random before error correction, which costs Eve more than Bob", "8.1%", "82.6%"],
          ["Random key basis", "Both of Alice’s CHSH settings also give key", "8.4%", "92.5% (SPDC model)"],
          ["Advantage distillation", "Two-way processing of blocks before key extraction", "9.1%", "89.1%"],
          ["Random post-selection", "Discard some outcomes at random to cut loss effects", "—", "68.5% (collective attacks only)"],
          ["Noisy preprocessing with generalised CHSH and bias", "Combines several of the above", "—", "80.3%"],
        ],
      },
      after: [
        "Zhang and colleagues quote 8.2% for the random key basis protocol they ran, against 8.4% in the review’s table; the two figures come from different papers and models, and this page does not reconcile them. The general lesson is consistent across sources: every gain in noise or loss tolerance so far has come with extra assumptions, extra processing, or, for random post-selection, a security proof that covers only collective attacks.",
      ],
    },
    {
      heading: "Reading a device-independent QKD claim",
      body: [
        "Numbers in this field are easy to compare wrongly, because experiments report different quantities under different models. The checklist below is what this page uses when reading a new result; each item points to a difference visible among the 2022 papers.",
      ],
      bullets: [
        "Asymptotic or finite-size? A positive asymptotic rate (Zhang et al., Liu et al.) says a key would exist with enough rounds; a finite-size key (Nadlinger et al.) says one was produced, with a stated security error.",
        "Which attacks? Collective-attack proofs assume identical, independent rounds; general-attack proofs, usually through entropy accumulation, do not.",
        "Per what? Bits per Bell pair, per heralded event, per pulse and per second are different units; a heralding rate of one event per 82 s or a success probability of 1.6 × 10⁻⁴ changes everything.",
        "Distance of what? Separation between nodes, fibre length and line-of-sight distance are reported separately in the papers.",
        "Which loopholes were closed, and how? Heralding, detector efficiency, space-like separation or an isolation assumption.",
        "How conservative are S and Q in the proof? The ion paper used S = 2.64 and Q = 1.8% in its analysis while measuring 2.677 and 1.44%.",
        "What remains assumed? Leakage, private randomness, authentication and device reuse are outside any Bell test.",
      ],
      after: [
        "Open questions named in the sources include security with two-way reconciliation (Pironio et al. 2009), finite-size keys at distance and at useful rates, general-attack security for loss-tolerant variants such as random post-selection, and safe reuse of devices (Primaatmaja et al. 2023). This page makes no prediction about when these will be settled.",
      ],
    },
  ],
  refs: [
    { title: "Device-independent security of quantum cryptography against collective attacks (full text)", url: "https://arxiv.org/pdf/quant-ph/0702152", publisher: "A. Acín, N. Brunner, N. Gisin, S. Massar, S. Pironio, V. Scarani, arXiv:quant-ph/0702152 (Phys. Rev. Lett. 98, 230501, 2007)", note: "Opened 25 December 2026. Read: full PDF. Checked the inputs A₀, A₁, A₂ and B₁, B₂, key from (A₀, B₁), the Devetak–Winter starting point, the bound χ(B₁:E) ≤ h((1 + √((S/2)² − 1))/2), the depolarised example S = 2√2(1 − 2Q), the critical error rates of about 7.1% and 11%, the tightness claim, the collective-attack limit and the remarks on the detection loophole and on Barrett, Hardy and Kent." },
    { title: "Device-independent quantum key distribution secure against collective attacks (full text)", url: "https://arxiv.org/pdf/0903.4460", publisher: "S. Pironio, A. Acín, N. Brunner, N. Gisin, S. Massar, V. Scarani, arXiv:0903.4460 (2009)", note: "Opened 25 December 2026. Read: full PDF. Checked the reduction to two-qubit Bell-diagonal states, the key-rate formula, the treatment of a missing click as outcome −1, the figure 3 caption giving an efficiency threshold of 0.924, the 82.8% CHSH efficiency figure, and the statements that two-way reconciliation and general attacks were open." },
    { title: "Quantum Cryptography with Imperfect Apparatus", url: "https://www.arxiv.org/abs/quant-ph/9809039", publisher: "D. Mayers, A. Yao, arXiv:quant-ph/9809039 (FOCS 98)", note: "Opened 25 December 2026. Read: abstract page. Checked the authors, the submission date of 15 September 1998, the FOCS 98 comment, the self-checking source proposal and the structural theorem that states satisfying EPR-type equations are essentially orthogonal sums of EPR pairs." },
    { title: "Quantum cryptography based on Bell’s theorem", url: "https://link.aps.org/doi/10.1103/PhysRevLett.67.661", publisher: "A. K. Ekert, Physical Review Letters 67, 661 (1991)", note: "Opened 25 December 2026. Read: journal abstract page. Checked volume 67, page 661, the 1991 copyright, the received date of 18 April 1991, and the abstract’s description of a generalised Bell’s theorem applied to Bohm’s EPR set-up to test for eavesdropping." },
    { title: "Fully device independent quantum key distribution", url: "https://arxiv.org/abs/1210.1810", publisher: "U. Vazirani, T. Vidick, arXiv:1210.1810 (DOI 10.1103/PhysRevLett.113.140501)", note: "Opened 25 December 2026. Read: abstract page. Checked the submission date of 5 October 2012, the journal DOI, and the abstract’s claims of a linear amount of key under constant noise, assuming only isolated laboratories and quantum mechanics." },
    { title: "Practical device-independent quantum cryptography via entropy accumulation", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5792631", publisher: "R. Arnon-Friedman, F. Dupuis, O. Fawzi, R. Renner, T. Vidick, Nature Communications (2018), DOI 10.1038/s41467-017-02307-4", note: "Opened 25 December 2026. Read: full text on PubMed Central. Checked the publication date of 31 January 2018, the entropy accumulation statement with an order √n correction, the CHSH-game protocol with test probability γ, the Werner model ω = (2 + √2(1 − ν))/4 with Q = ν/2, the 7.1% tolerance, the 1.6% figure for Vazirani and Vidick, and the claim of rates comparable to device-dependent QKD." },
    { title: "Experimental quantum key distribution certified by Bell’s theorem (full text)", url: "https://arxiv.org/pdf/2109.14600", publisher: "D. P. Nadlinger et al., arXiv:2109.14600 (Nature 607, 682–686, 2022)", note: "Opened 25 December 2026. Read: full PDF, plus the Oxford repository record for the Nature volume, pages and 27 July 2022 date. Checked the strontium-88 ions about 2 m apart, 1.75 m fibres, 1 MHz attempts at success probability 1.6 × 10⁻⁴, 96.0% fidelity, S = 2.677 and Q = 1.44% measured, S = 2.64 and Q = 1.8% in the analysis, 1.5 × 10⁶ pairs, 95,884 bits, soundness 10⁻¹⁰, entropy accumulation, the leakage estimate and the isolation and space-like separation statements." },
    { title: "A device-independent quantum key distribution system for distant users", url: "https://pmc.ncbi.nlm.nih.gov/articles/9329124", publisher: "W. Zhang et al., Nature 607, 687–691 (2022)", note: "Opened 25 December 2026. Read: full text on PubMed Central, plus the arXiv full text 2110.00575. Checked rubidium-87 atoms about 400 m apart with 700 m of fibre, heralded entanglement swapping, 3,342 rounds over 75 hours, S = 2.578(75), Q = 0.078(9), one event per about 82 s, the asymptotic rate of 0.07, the random key basis raising the tolerable error from 7.1% to 8.2%, and the simulated 1.75 × 10⁵ rounds for a finite-size key." },
    { title: "Toward a photonic demonstration of device-independent quantum key distribution (full text)", url: "https://www.arxiv.org/pdf/2110.01480", publisher: "W.-Z. Liu et al., arXiv:2110.01480 (Phys. Rev. Lett. 129, 050502, 2022)", note: "Opened 25 December 2026. Read: full PDF, plus the journal abstract page for volume, article number and the 4 January 2022 received date. Checked the 1,560 nm Sagnac source, detector efficiencies of 87.16% and 87.82%, winning probability 0.7559, rates of 2.33 × 10⁻⁴, 5.37 × 10⁻⁵ and 1.30 × 10⁻⁶ bit per pulse at 20, 80 and 220 m, 2.4 × 10⁸ rounds per setting combination, the collective-attack and no-finite-key scope, and the random post-selection and noisy preprocessing steps." },
    { title: "Security of device-independent quantum key distribution protocols: a review", url: "https://arxiv.org/pdf/2206.04960", publisher: "I. W. Primaatmaja, K. T. Goh, E. Y.-Z. Tan, J. T.-F. Khoo, S. Ghorai, C. C.-W. Lim, Quantum 7, 932 (2023)", note: "Opened 25 December 2026. Read: full PDF, plus the Quantum journal page for volume 7, article 932, 2 March 2023. Checked the list of DIQKD assumptions, the table of protocol variants with critical error rates and detection efficiencies and the models behind them, and the remark that device reuse is still being resolved." },
  ],
};
