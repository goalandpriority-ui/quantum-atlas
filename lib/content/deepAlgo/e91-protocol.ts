import type { DeepProfile } from "../deepTypes";

export const e91Protocol: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What Ekert’s 1991 letter and the 1992 reply established",
      body: [
        "Ekert’s letter, “Quantum cryptography based on Bell’s theorem”, was received by Physical Review Letters on 18 April 1991 and appeared in volume 67, pages 661–663. Its abstract makes three claims: the scheme is a practical application of a generalised Bell’s theorem to key distribution; it is built on Bohm’s spin version of the Einstein–Podolsky–Rosen thought experiment; and Bell’s theorem is used to test for eavesdropping. The setting is a source of spin-½ singlets, two remote observers and a public channel.",
        "The concrete angles most textbooks repeat are given in Nikolina Ilic’s 2007 review of the protocol: Alice’s analyser directions a₁ = 0°, a₂ = 45°, a₃ = 90° and Bob’s b₁ = 45°, b₂ = 90°, b₃ = 135°, all measured from the x-axis. The review writes the test quantity as S = E(a₁,b₁) − E(a₁,b₃) + E(a₃,b₁) + E(a₃,b₃) and states that local realism bounds it by 2 while an undisturbed singlet gives 2√2 in magnitude.",
        "One detail in that review needs care. It speaks of a 1/3 chance that Alice and Bob choose compatible bases. With the angles it lists, only two of the nine equally likely direction pairs coincide, so the chance is 2/9 ≈ 0.222, not 1/3 ≈ 0.333. Gisin, Ribordy, Tittel and Zbinden’s 2002 review in Reviews of Modern Physics states the 2/9 figure directly: adding the third basis for the Bell test lowers the probability of matching bases from 1/2 to 2/9.",
        "The same 2002 review places Ekert’s idea in context. It notes that Ekert found quantum cryptography independently of Bennett and Brassard, building on a suggestion by David Deutsch, that the Bell test is meant to check that the source really emits the entangled state rather than product states, and, in a footnote, that only a maximal violation rules out tampering completely, since a maximal violation forces the error rate to zero. With the partial violations seen in experiments, error correction and privacy amplification are still needed.",
        "Bennett, Brassard and Mermin’s reply (received 26 September 1991, published 3 February 1992) changed how the protocol is built in practice. Their abstract presents an entangled-pair scheme that does not use Bell’s theorem, argues that it resists stronger attacks including a fake source of entanglement, and shows that it is equivalent to BB84. The point is that if Alice measures her half of a pair first, she has in effect prepared a BB84 state for Bob; the Bell inequality is not needed to detect Eve, the error rate in two conjugate bases is enough.",
      ],
      bullets: [
        "Proved or argued in 1991–1992: a Bell violation is incompatible with outcomes fixed at the source (Ekert); an entangled-pair scheme can be made equivalent to BB84 and needs no Bell test (Bennett, Brassard and Mermin).",
        "Not proved in 1991–1992: a key rate as a function of S, security against general attacks, or security without trusting the measuring devices. Those came from later work described below.",
      ],
    },
    {
      heading: "Worked example: a Werner source at visibility 0.94, traced round type by round type",
      body: [
        "Existing QuantumAtlas pages already work through the perfect singlet, the E91 lab’s nine-pair table at visibilities 1 and 0.9, and an intercept-and-resend attack. This page uses a different, fixed operating point: a source whose pairs are the Werner state ρ = 0.94·|ψ⁻⟩⟨ψ⁻| + 0.06·I/4. The value 0.94 is an illustration, not a measured figure from any experiment. The Werner state is the simplest model of a real source: with probability v the pair is a perfect singlet, otherwise it is completely random.",
        "Step 1, the correlations. For spin observables n(φ)·σ in the x–z plane, the singlet part gives −cos(a − b) and the random part gives 0, so E(a,b) = −0.94·cos(a − b). The table lists all nine direction pairs, each with probability 1/9 under uniform choices, their correlation computed from the 4 × 4 density matrix in NumPy, and what the pair is used for.",
      ],
      table: {
        caption: "The nine direction pairs of E91 for a Werner source with v = 0.94 (QuantumAtlas calculation, 23 December 2026). Error probability on key rows is P(same result) = (1 + E)/2.",
        headers: ["Alice", "Bob", "a − b", "E(a,b)", "Use", "Share (uniform)"],
        rows: [
          ["0°", "45°", "−45°", "−0.6647", "CHSH, term +E(a₁,b₁)", "1/9"],
          ["0°", "90°", "−90°", "0.0000", "discarded", "1/9"],
          ["0°", "135°", "−135°", "+0.6647", "CHSH, term −E(a₁,b₃)", "1/9"],
          ["45°", "45°", "0°", "−0.9400", "key, error 3.0%", "1/9"],
          ["45°", "90°", "−45°", "−0.6647", "discarded", "1/9"],
          ["45°", "135°", "−90°", "0.0000", "discarded", "1/9"],
          ["90°", "45°", "+45°", "−0.6647", "CHSH, term +E(a₃,b₁)", "1/9"],
          ["90°", "90°", "0°", "−0.9400", "key, error 3.0%", "1/9"],
          ["90°", "135°", "−45°", "−0.6647", "CHSH, term +E(a₃,b₃)", "1/9"],
        ],
      },
      after: [
        "Step 2, the Bell value. S = (−0.6647) − (+0.6647) + (−0.6647) + (−0.6647) = −2.6587. This equals −2√2 × 0.94 to four decimals. The magnitude exceeds the local bound 2 by 0.659, or by 33%.",
        "Step 3, the key error rate. On the two key rows E = −0.94, so Alice and Bob get opposite results with probability (1 + 0.94)/2 = 0.97 and equal results with probability 0.03. Bob flips his bit, so the QBER is Q = 0.03 = (1 − v)/2.",
        "Step 4, the sifting budget. Two rows of nine give key, four give the Bell test and three are thrown away: 22.2%, 44.4% and 33.3% of detected pairs. In a real run the error estimate also uses up part of the key rows, which this asymptotic count ignores.",
        "Step 5, the secret fraction. With the stated assumption (depolarising noise, so the phase error rate equals the bit error rate; infinitely many rounds; error correction at the Shannon limit), the Shor–Preskill rate is 1 − 2h(0.03). The binary entropy is h(0.03) = −0.03·log₂0.03 − 0.97·log₂0.97 = 0.1518 + 0.0426 = 0.1944, so the rate is 0.6112 secret bits per sifted bit, and 0.2222 × 0.6112 = 0.1358 secret bits per detected pair.",
        "Step 6, the device-independent bound. Plugging |S| = 2.6587 into h((1 + √((S/2)² − 1))/2) gives Eve’s Holevo bound 0.3355, and with error-correction cost h(Q) = 0.1944 the rate is 1 − 0.1944 − 0.3355 = 0.4701 per key bit, or 0.1045 per detected pair. It is lower because it trusts nothing about the devices.",
        "Step 7, a sanity check on the result. The Werner state is entangled for v > 1/3 (the smallest eigenvalue of its partial transpose is −0.005 at v = 0.34 and +0.01 at v = 0.32), violates CHSH for v > 0.7071, gives BB84-style key for v > 0.7799 and device-independent key for v > 0.8570. At 0.94 it clears all four lines.",
      ],
    },
    {
      heading: "Visibility sweep: where the Bell test and the two key-rate formulas give out",
      body: [
        "The table below follows the same Werner source as v falls. The rate columns use the two asymptotic formulas from the previous section; a dash means the formula is negative and no key can be claimed with it. The visibilities chosen (0.97, 0.94, 0.85, 0.80, 0.75) are spaced to show the three thresholds and differ from the rows in the E91 lab guides.",
      ],
      table: {
        caption: "Werner-source sweep for E91 with uniform choices (QuantumAtlas calculation in NumPy and SciPy, 23 December 2026). BB84-style rate assumes phase error = bit error; device-independent rate is the Acín et al. (2007) collective-attack bound.",
        headers: ["v", "|S|", "QBER Q", "1 − 2h(Q) per key bit", "DI rate per key bit", "BB84-style bits per detected pair"],
        rows: [
          ["1.00", "2.8284", "0.00%", "1.0000", "1.0000", "0.2222"],
          ["0.97", "2.7436", "1.50%", "0.7753", "0.6909", "0.1723"],
          ["0.94", "2.6587", "3.00%", "0.6112", "0.4701", "0.1358"],
          ["0.8570", "2.4240", "7.15%", "0.2571", "0 (threshold)", "0.0571"],
          ["0.85", "2.4042", "7.50%", "0.2314", "—", "0.0514"],
          ["0.80", "2.2627", "10.00%", "0.0620", "—", "0.0138"],
          ["0.7799", "2.2062", "11.00%", "0 (threshold)", "—", "0"],
          ["0.75", "2.1213", "12.50%", "—", "—", "0"],
          ["0.7071", "2.0000", "14.64%", "—", "—", "0"],
        ],
      },
      after: [
        "Three thresholds sit in a fixed order for this noise model. The device-independent key dies first, at |S| = 2.424 and Q = 7.15%, matching the roughly 7.1% that Acín and colleagues report. The BB84-style key dies at Q = 11.00%, matching Shor and Preskill’s statement that their protocol works while the bit and phase error rates are below 11%. The Bell violation itself survives longest, to |S| = 2 at v = 0.7071.",
        "The gap between the last two lines matters for reading experiments. A link with v = 0.75 would report a clear CHSH violation, |S| = 2.12, and still deliver no key under either formula. A Bell violation is necessary for E91’s eavesdropping test but far from sufficient for a key.",
      ],
    },
    {
      heading: "Paying for the Bell test: uniform versus biased direction choices",
      body: [
        "Uniform choices waste 7/9 of the detected pairs on testing or nothing. A natural fix, used in later entanglement-based and device-independent proposals, is to choose the key directions more often. This page tries one illustrative bias: Alice picks (0°, 45°, 90°) with probabilities (0.10, 0.45, 0.45) and Bob picks (45°, 90°, 135°) with (0.45, 0.45, 0.10). The key share becomes 0.45 × 0.45 + 0.45 × 0.45 = 0.405, while the four CHSH pairs get 0.045, 0.010, 0.2025 and 0.045 of the rounds.",
        "The catch is the rare pair (0°, 135°), which now appears in only 1% of rounds. The standard error of the estimated S is √(Σ (1 − E²)/n) over the four test pairs, where n is the number of rounds of each pair. The table gives the number of detected pairs N needed for |S| − 2 to equal five standard errors, assuming independent rounds and the Werner correlations above.",
      ],
      table: {
        caption: "Detected pairs needed for a 5-standard-error Bell violation, and the asymptotic key share (QuantumAtlas calculation, 23 December 2026). Biased choice: Alice (0.10, 0.45, 0.45), Bob (0.45, 0.45, 0.10).",
        headers: ["v", "|S| − 2", "N, uniform", "N, biased", "Key share, uniform", "Key share, biased"],
        rows: [
          ["0.94", "0.659", "1,158", "4,804", "22.2%", "40.5%"],
          ["0.85", "0.404", "3,519", "14,604", "22.2%", "40.5%"],
          ["0.75", "0.121", "43,949", "182,369", "22.2%", "40.5%"],
        ],
      },
      after: [
        "At v = 0.94 the biased scheme needs about 4.1 times as many pairs to reach the same confidence in S, but every pair is worth 0.405/0.222 ≈ 1.8 times as much key. Over a long run, where the Bell test is a small fixed overhead, the bias wins; for a short satellite pass, where the whole data set may be a few thousand coincidences, the uniform scheme certifies the violation sooner.",
        "The 1,158-pair figure was checked by simulation: 4,000 simulated runs of 1,158 rounds each at v = 0.94 gave a mean S of −2.661 with a spread of 0.1315, against a predicted standard error of 0.1317. The calculation assumes the rounds are independent and identically distributed, which a real security proof cannot assume of an adversary; finite-key proofs use more conservative bounds.",
      ],
    },
    {
      heading: "The Werner-source numbers in seventeen lines of Python",
      body: [
        "The listing builds the Werner density matrix, computes the correlations from the trace rather than the closed formula, forms S with Ekert’s sign pattern, reads the QBER from the matched pair, counts the key pairs, and finds the two visibility thresholds with a root finder. Measurement directions are spin directions in the x–z plane, n(φ) = cos φ·Z + sin φ·X.",
      ],
      code: {
        caption: "e91_werner.py. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1; the output is shown in the comment lines at the end.",
        lines: [
          "import numpy as np; from scipy.optimize import brentq",
          "Z = np.diag([1., -1]); X = np.array([[0., 1], [1, 0]])",
          "psi = np.array([0, 1, -1, 0]) / np.sqrt(2)          # singlet",
          "def rho(v): return v*np.outer(psi, psi) + (1 - v)*np.eye(4)/4",
          "def n(d): t = np.radians(d); return np.cos(t)*Z + np.sin(t)*X",
          "def E(v, a, b): return np.trace(rho(v) @ np.kron(n(a), n(b))).real",
          "def h(q): return -q*np.log2(q) - (1 - q)*np.log2(1 - q)",
          "A, B, v = (0, 45, 90), (45, 90, 135), 0.94",
          "S = E(v,0,45) - E(v,0,135) + E(v,90,45) + E(v,90,135)",
          "Q = (1 + E(v, 45, 45)) / 2                    # same result = error",
          "key = sum(a == b for a in A for b in B) / 9",
          "print(f\"S = {S:.4f}, QBER = {Q:.4f}, key share = {key:.4f}\")",
          "print(f\"1-2h(Q) = {1 - 2*h(Q):.4f}, per pair = {key*(1 - 2*h(Q)):.4f}\")",
          "v_bell = brentq(lambda x: abs(E(x,0,45)-E(x,0,135)+E(x,90,45)+E(x,90,135))-2, .5, 1)",
          "v_key = brentq(lambda x: 1 - 2*h((1 + E(x, 45, 45))/2), .6, .99)",
          "print(f\"|S| = 2 at v = {v_bell:.4f}; 1-2h(Q) = 0 at v = {v_key:.4f}\")",
          "# S = -2.6587, QBER = 0.0300, key share = 0.2222",
          "# 1-2h(Q) = 0.6112, per pair = 0.1358",
          "# |S| = 2 at v = 0.7071; 1-2h(Q) = 0 at v = 0.7799",
        ],
      },
      after: [
        "For photon polarisation the same calculation holds with polariser angles halved, because a polariser at angle α corresponds to the Bloch direction 2α. Ekert’s spin directions 0°, 45°, 90° and 45°, 90°, 135° become polariser settings 0°, 22.5°, 45° and 22.5°, 45°, 67.5°, and a polarisation Φ⁺ pair gives E = cos 2(α − β), again with |S| = 4 × cos 45° = 2√2.",
      ],
    },
    {
      heading: "From Ekert’s intuition to theorems: BBM92, Shor–Preskill and the 2007 device-independent bound",
      body: [
        "Three later results decide what an E91 run can claim. Each keeps different assumptions, and the worked example above used two of them side by side.",
        "Shor and Preskill (2000) proved BB84 secure by first proving an entanglement-based protocol secure: Alice makes EPR pairs, applies a Hadamard to the half she sends whenever a random bit says so, and the parties later measure in the Z or X basis. CSS codes that correct a fraction δ of bit errors and δ of phase errors encode [1 − 2H(δ)]n qubits, so the protocol works while the measured bit and phase error rates are below 11%, where 1 − 2H(δ) reaches zero. This is the proof behind entanglement-based systems that run BBM92-style key rounds in two conjugate bases.",
        "Acín, Brunner, Gisin, Massar, Pironio and Scarani (2007) analysed a modified Ekert scheme: Alice has three measurements A₀, A₁, A₂ and Bob two, B₁ and B₂. The raw key comes from A₀ and B₁ and the CHSH value from A₁, A₂, B₁, B₂, so one of Bob’s test settings doubles as his key setting. Against collective attacks the key rate is at least the Devetak–Winter rate I(A₀:B₁) − χ(B₁:E), and their Eq. 3 bounds Eve’s Holevo information by h((1 + √((S/2)² − 1))/2), a function of S alone.",
      ],
      table: {
        caption: "Assumptions behind the three security statements used on this page, as stated in the opened papers.",
        headers: ["Statement", "What it trusts", "What it measures", "Zero-key point for depolarising noise"],
        rows: [
          ["BBM92 (1992)", "Each party’s measurement devices; source untrusted", "Error rates in two conjugate bases", "Same as BB84"],
          ["Shor–Preskill (2000)", "Qubit devices that measure Z and X as intended", "Bit and phase error rates", "11% (1 − 2H(δ) = 0)"],
          ["Acín et al. (2007)", "Quantum theory, free and secret settings, no leaks from the labs", "CHSH value S and QBER", "About 7.1%; |S| ≈ 2.42"],
        ],
      },
      after: [
        "Acín and colleagues also show where the 11% comes from in their own language: if the devices are trusted qubit measurements, the correlations S = 2√2(1 − 2Q) of a depolarised Φ⁺ give a phase error equal to Q, and the usual bound returns the 11% threshold. Dropping the trust costs the gap between 11% and 7.1%.",
        "Ekert’s original three-by-three geometry fits neither proof exactly. Its two key directions, 45° and 90°, are 45° apart on the Bloch sphere rather than conjugate, so the key rounds do not measure a phase error rate as Shor–Preskill requires. And it has two key pairs, with Alice’s 90° and Bob’s 45° serving in both the key and the test, whereas the 2007 analysis uses one key pair (A₀, B₁) and gives Alice a dedicated key setting. Later versions keep Ekert’s Bell test but arrange the settings to fit a proof.",
      ],
    },
    {
      heading: "Hardware record: what entanglement-based key experiments reported",
      body: [
        "The table lists experiments whose papers were opened for this page, with the numbers as their authors report them. They are a sample, not a complete list, and none of them is a device-independent key.",
      ],
      table: {
        caption: "Reported values from entanglement-based QKD and entanglement distribution experiments (authors’ reported values; QuantumAtlas has not reproduced them).",
        headers: ["Year", "Team and venue", "Setting", "Test used", "Reported results"],
        rows: [
          ["2000", "Jennewein et al., PRL 84, 4729", "Two independent users 360 m apart, polarisation-entangled photons", "Wigner inequality, analysers −30°, 0° (Alice) and 0°, 30° (Bob)", "Wigner value −0.112 ± 0.014 vs quantum prediction −1/8; QBER 3.4%; 2,162 raw bits at 420 bit/s; BB84 variant 2.5% QBER at 850 bit/s"],
          ["2017", "Yin et al., Science 356, 1140", "Micius satellite, two downlinks, stations 1,203 km apart", "Bell test under strict Einstein locality", "Bell violation 2.37 ± 0.09; no key reported in the abstract"],
          ["2020", "Joshi et al., Science Advances 6, eaba0959", "Bristol, 8 users, 28 links, separations 16.6 km to about 10 m", "BBM92", "All 28 pairings connected; 16 wavelength channels; security parameter 10⁻⁵; 7-hour metropolitan run"],
          ["2020", "Yin et al., Nature 582, 501", "Micius, ground stations Delingha and Nanshan 1,120 km apart, no trusted relay", "Entanglement-based QKD, finite-key analysis", "QBER 4.5%; finite-key rate 0.12 bit/s; about 6.0% QBER needed for positive key with 3,100 s of data"],
        ],
      },
      after: [
        "Some arithmetic on these reported values, done for this page. For Jennewein and colleagues’ Wigner test, the standard form ½[sin²30° + sin²30° − sin²60°] for anticorrelated photons gives −0.125, which is the −1/8 they quote; their measured −0.112 is about 0.9 standard errors from it. The authors add a caution that Wigner’s inequality assumes perfect anticorrelation, so it must be applied carefully, which is one reason CHSH is preferred.",
        "For the 2017 Micius value, a Werner source with |S| = 2.37 would have v = 2.37/2√2 = 0.838 and Q = 8.1%. Under that model 1 − 2h(Q) = 0.19 per key bit but the device-independent formula is negative (−0.09). The mapping is only a way to place the number on the sweep table; the 2017 experiment was a Bell test, not a key exchange.",
        "For the 2020 Micius key, 0.12 bit/s over the 3,100 s of data is about 370 secret bits in total. The reported QBER of 4.5% is well under the asymptotic 11% line, where 1 − 2h(0.045) would be 0.47 per sifted bit, but the authors state that with this little data the QBER had to be below about 6.0% for any key at all. Finite statistics, not the asymptotic formula, set the margin in that experiment. The abstract claims security for realistic devices, based on receivers designed for fair sampling and immunity to all known side channels, including a monitor against detector blinding.",
      ],
    },
    {
      heading: "Loopholes and trusted stations: why practical E91 is not device independent",
      body: [
        "A Bell test only certifies what its assumptions allow. Three assumptions are relevant to E91 as it is built with photons.",
      ],
      bullets: [
        "Fair sampling. Most photons are lost in fibre, free space and detectors. If only detected pairs are counted, a device that chooses when to click can fake a violation. Acín and colleagues state that their device-independent proof could not be applied to any existing device in 2007 for this reason, and that replacing no-clicks with a fixed outcome tolerated much less inefficiency than experiments had.",
        "Free and secret settings. The direction choices must be independent of the source and unknown to Eve in advance. Jennewein and colleagues used physical random generators and fast modulators on each side for this reason; their abstract stresses two fully independent users.",
        "No leaks from the laboratories. Outcomes must not escape through side channels, for example detector timing or back-reflections. The 2020 Micius receivers monitored for blinding attacks, a known attack on single-photon detectors.",
      ],
      after: [
        "When the stations are trusted, these loopholes are engineering problems: Alice and Bob certify their own detectors, and the Bell test (or BBM92’s error estimate) checks only the source and channel. That is the security model of the satellite and metropolitan links above. When the stations are not trusted, the loopholes must be closed in the experiment itself, which is the subject of the device-independent QKD page.",
        "The difference has a measurable cost in the sweep table: for the same depolarising source, the trusted-device rate at v = 0.94 is 0.6112 per key bit and the device-independent rate 0.4701, and the tolerable error rate falls from 11% to about 7.1%.",
      ],
    },
    {
      heading: "Reading news and vendor claims about entanglement-based keys",
      body: [
        "Headlines about entanglement-based QKD often mix up four different quantities. A few questions sort them out.",
      ],
      bullets: [
        "Was a key produced, or only a Bell violation? The 2017 Micius result is a Bell test; the 2020 result is a key at 0.12 bit/s. They are different milestones.",
        "Is the rate asymptotic or finite-key, and per second or per detected pair? This page’s 0.136 bits per pair is an asymptotic illustration; the 2020 figure is a finite-key rate per second of link time.",
        "Which devices are trusted? A “Bell-test-secured” link with photonic detectors and fair sampling is not device independent.",
        "Is the source in the middle or with one party, and is there a trusted relay? The Micius 2020 key used no trusted relay; many long-distance QKD networks do.",
        "What is the QBER relative to the threshold of the proof actually used? 4.5% means little without the 6.0% finite-size limit that came with it.",
      ],
      after: [
        "Open questions remain practical rather than conceptual: higher pair rates with low noise, longer coherent links without trusted nodes, and bringing device-independent security from laboratory demonstrations to deployable rates. None of these is settled by a larger CHSH value alone.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum cryptography based on Bell’s theorem (A. K. Ekert, Phys. Rev. Lett. 67, 661, 1991)",
      url: "https://link.aps.org/doi/10.1103/PhysRevLett.67.661",
      publisher: "American Physical Society",
      note: "Opened 23 December 2026. APS abstract page: checked the received date (18 April 1991) and the abstract’s three claims (generalised Bell’s theorem applied to key distribution, Bohm’s version of EPR, Bell’s theorem used to test for eavesdropping). The full text was not available there. The Scilit record of the same paper (scilit.net) was also opened for volume 67, issue 6, pages 661–663 and the publication date of 5 August 1991.",
    },
    {
      title: "Quantum cryptography without Bell’s theorem (C. H. Bennett, G. Brassard, N. D. Mermin, Phys. Rev. Lett. 68, 557, 1992)",
      url: "https://link.aps.org/abstract/PRL/v68/p557",
      publisher: "American Physical Society",
      note: "Opened 23 December 2026. Abstract page: checked the dates (received 26 September 1991, published 3 February 1992), the simpler entangled-pair scheme without a Bell test, the claim of security against a fake entanglement source, and the equivalence with BB84.",
    },
    {
      title: "Quantum cryptography (N. Gisin, G. Ribordy, W. Tittel, H. Zbinden, Rev. Mod. Phys. 2002), arXiv:quant-ph/0101098",
      url: "https://arxiv.org/pdf/quant-ph/0101098",
      publisher: "arXiv",
      note: "Opened 23 December 2026. Full text, section II D 3: checked Ekert’s independent discovery following Deutsch, the drop of matching-basis probability from 1/2 to 2/9 with a third basis, equivalence with BB84 for a trusted source, and footnote 13 on maximal violation and zero QBER.",
    },
    {
      title: "The Ekert protocol (N. Ilic, 2007)",
      url: "https://www.ux1.eiu.edu/~nilic/Nina's-article.pdf",
      publisher: "Eastern Illinois University (author’s copy)",
      note: "Opened 23 December 2026. Checked the analyser angles (Alice 0°, 45°, 90°; Bob 45°, 90°, 135°), the form of S, the quantum value 2√2, and the text’s 1/3 compatible-basis figure, which this page finds inconsistent with those angles (2/9).",
    },
    {
      title: "Simple proof of security of the BB84 quantum key distribution protocol (P. W. Shor, J. Preskill, 2000), arXiv:quant-ph/0003004",
      url: "https://arxiv.org/pdf/quant-ph/0003004",
      publisher: "arXiv",
      note: "Opened 23 December 2026. Full text: checked the entanglement-purification protocol with Hadamards on half the pairs, CSS codes encoding [1 − 2H(δ)]n qubits, the 11% bit and phase error threshold, and the equivalence argument to BB84.",
    },
    {
      title: "Device-independent security of quantum cryptography against collective attacks (A. Acín et al., Phys. Rev. Lett. 98, 230501, 2007), arXiv:quant-ph/0702152",
      url: "https://arxiv.org/pdf/quant-ph/0702152",
      publisher: "arXiv",
      note: "Opened 23 December 2026. Full text: checked the settings (A₀, A₁, A₂; B₁, B₂; key from A₀ and B₁), the Devetak–Winter rate, the Holevo bound h((1 + √((S/2)² − 1))/2) in Eq. 3, the 7.1% versus 11% thresholds, S = 2√2(1 − 2Q) for depolarised Φ⁺, the assumptions kept, and the statement on the detection loophole.",
    },
    {
      title: "Quantum cryptography with entangled photons (T. Jennewein et al., Phys. Rev. Lett. 84, 4729, 2000), arXiv:quant-ph/9912117",
      url: "https://arxiv.org/pdf/quant-ph/9912117",
      publisher: "arXiv",
      note: "Opened 23 December 2026. Full text and abstract page: checked the 360 m separation, Wigner-inequality value −0.112 ± 0.014 against −1/8, analyser angles, QBER 3.4% and 2.5%, raw rates of 420 and 850 bit/s, modulator rise time under 15 ns and submission on 28 December 1999.",
    },
    {
      title: "Satellite-based entanglement distribution over 1200 kilometers (J. Yin et al., Science 356, 1140, 2017), arXiv:1707.01339",
      url: "https://arxiv.org/abs/1707.01339",
      publisher: "arXiv",
      note: "Opened 23 December 2026. Abstract page: checked the 1,203 km separation, the two-downlink path of 1,600 to 2,400 km and the Bell violation of 2.37 ± 0.09 under strict Einstein locality conditions.",
    },
    {
      title: "Entanglement-based secure quantum cryptography over 1,120 kilometres (J. Yin et al., Nature 582, 501, 2020)",
      url: "https://www.nature.com/articles/s41586-020-2401-y",
      publisher: "Nature",
      note: "Opened 23 December 2026. Article page with abstract and extended-data captions: checked the 1,120 km separation, QBER 4.5%, finite-key rate 0.12 bit/s, the 6.0% QBER limit for 3,100 s of data, the claims of fair sampling and side-channel immunity, and the blinding monitor.",
    },
    {
      title: "A trusted node–free eight-user metropolitan quantum communication network (S. K. Joshi et al., Science Advances 6, eaba0959, 2020)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7467697",
      publisher: "PubMed Central",
      note: "Opened 23 December 2026. Full text: checked the eight users and 28 pairwise links in Bristol, the BBM92 protocol, the Sagnac-loop polarisation-entangled source producing Φ⁺, 16 wavelength channels, separations from 16.6 km to about 10 m, the coincidence window of about 130 ps, the 10⁻⁵ security parameter and the 7-hour metropolitan run. Per-link rates are in supplementary tables that were not part of the text read.",
    },
  ],
};
