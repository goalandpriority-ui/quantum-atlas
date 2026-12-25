import type { DeepProfile } from "../deepTypes";

export const kitaevSixStateProtocol: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "Who proposed the six-state protocol, and why the “Kitaev” label is wrong",
      body: [
        "The web address of this page contains “kitaev”, a label inherited from an earlier version of the site. The papers opened for this revision tell a consistent story that does not involve Alexei Kitaev. Dagmar Bruß posted “Optimal eavesdropping in quantum cryptography with six states” to arXiv on 7 May 1998, and it appeared in Physical Review Letters 81, 3018 the same year. Helle Bechmann-Pasquinucci and Nicolas Gisin of the University of Geneva posted their analysis of the same scheme on 16 July 1998; it appeared in Physical Review A 59, 4238 in 1999. None of these, nor Lo’s 2001 security proof, the review by Scarani and colleagues or the 2026 threshold paper by Shi and colleagues, as read for this page, credits Kitaev with the protocol.",
        "The review by Scarani, Bechmann-Pasquinucci, Cerf, Dušek, Lütkenhaus and Peev adds one earlier date: it says the six-state idea was first mentioned in 1984 as an extension of BB84, and credits the detailed studies to Bruß (1998) and Bechmann-Pasquinucci and Gisin (1999). This page therefore names the protocol after the 1998–1999 authors and keeps the old address only so that links from other pages still work. If a reader meets “Kitaev six-state protocol” elsewhere, the safest reading is that it means this protocol, mislabelled.",
      ],
      table: {
        caption: "Milestones of the six-state protocol, each from a source opened for this page.",
        headers: ["Year", "Authors", "Result", "Where it is stated"],
        rows: [
          ["1984", "Not named in the review", "Six states first mentioned as an extension of BB84", "Scarani et al. review, section on the six-state protocol"],
          ["1998", "D. Bruß", "Three bases; optimal single-qubit eavesdropping computed; safer than BB84 against such attacks", "arXiv quant-ph/9805019, Phys. Rev. Lett. 81, 3018"],
          ["1998–1999", "H. Bechmann-Pasquinucci, N. Gisin", "All incoherent attacks classified; universal cloner optimal at D = 1/6; coherent attacks do not raise Eve’s Shannon information", "arXiv quant-ph/9807041, Phys. Rev. A 59, 4238"],
          ["2001", "H.-K. Lo", "Security against all attacks up to 12.7% with one-way processing", "arXiv quant-ph/0102138"],
          ["2002", "D. G. Enzer, P. G. Hadley, R. J. Hughes, C. G. Peterson, P. G. Kwiat", "Six-state QKD with entangled photons", "New Journal of Physics 4, 45"],
          ["2005", "R. Renner, N. Gisin, B. Kraus", "14.1% with noisy preprocessing, one-way", "arXiv quant-ph/0502064"],
          ["2016", "G. Kato, K. Tamaki", "Security with threshold detectors, about 12.611%", "Scientific Reports 6, 30044"],
          ["2026", "Z. Shi, X. Ling, Q. Gu, Z. Du, X. Ma", "Exact two-way threshold (5 − √5)/10 ≈ 27.64%", "arXiv 2612.15380"],
        ],
      },
    },
    {
      heading: "Six states on an octahedron and the cost of sifting",
      body: [
        "The six states are the eigenstates of the three Pauli operators. On the Bloch sphere they are the points (±1, 0, 0), (0, ±1, 0) and (0, 0, ±1). Bruß describes them as the Bloch vectors along the positive and negative x, y and z directions, sent with equal probability. For any state in one basis and either state of another basis the overlap squared is 1/2, which is the definition of mutually unbiased bases; for a qubit, three is the largest number of such bases, so the six-state protocol uses every unbiased direction a qubit has.",
        "With each basis chosen with probability 1/3 by both parties, the chance of a match is 3 × (1/3)² = 1/3. Bruß puts it as losing two thirds of the signals instead of one half. Lo’s paper describes an efficient variant in which the bases are chosen with unequal probabilities; then the error rate must be estimated separately in each basis, because the symmetry argument that lets the standard protocol use a single error rate no longer applies.",
      ],
      table: {
        caption: "The six states, written as polarisation and as qubit states. The bit assignment is a convention chosen for this page.",
        headers: ["Basis", "Bit 0", "Bit 1", "Bloch vectors", "Polarisation (one common mapping)"],
        rows: [
          ["Z", "|0⟩", "|1⟩", "(0, 0, +1), (0, 0, −1)", "horizontal, vertical"],
          ["X", "|+⟩ = (|0⟩ + |1⟩)/√2", "|−⟩ = (|0⟩ − |1⟩)/√2", "(+1, 0, 0), (−1, 0, 0)", "diagonal, antidiagonal"],
          ["Y", "|+i⟩ = (|0⟩ + i|1⟩)/√2", "|−i⟩ = (|0⟩ − i|1⟩)/√2", "(0, +1, 0), (0, −1, 0)", "right-circular, left-circular"],
        ],
      },
      after: [
        "Sifted fraction for a few basis choices, computed for this page as p_Z² + p_X² + p_Y²: equal choice 0.333; 80% Z with 10% each for X and Y gives 0.66; 90% Z with 5% each gives 0.815; 98% Z with 1% each gives 0.9606. The price of a biased choice is that the X and Y samples used to estimate the channel grow slowly, which matters for finite blocks.",
        "The intercept-resend numbers, 1/3 error for six-state against 1/4 for BB84, are worked through in the Quantum Cryptography lesson and are not repeated here; this page’s enumeration over every state, eavesdropper basis and outcome returned the same values.",
      ],
    },
    {
      heading: "Single-qubit attacks: Bruß’s information curves and the cloning point",
      body: [
        "Before general security proofs existed, the benchmark was the strongest attack on each qubit separately, followed by one-way key distillation. If Eve’s information about Alice’s bit is below Bob’s, a key can be extracted against that attack. Bruß gives Bob’s information as I_AB = 1 + D log₂D + (1 − D) log₂(1 − D), where D is the disturbance (the error rate Bob sees), the same for both protocols. For the optimal six-state attack she gives Eve’s information as I_AE = 1 + (1 − D)[f log₂f + (1 − f) log₂(1 − f)] with f = ½(1 + √(D(2 − 3D))/(1 − D)), and notes that this attack needs a two-qubit probe, whereas the BB84 attack needs only one.",
        "Bruß states the BB84 crossing as D = ½(1 − 1/√2) ≈ 14.64%, the point where the CHSH value of the shared state reaches 2. The paper does not print a number for the six-state crossing, so this page solved I_AB = I_AE from her formulas and found D = 15.64%. The table lists both curves at several disturbances.",
        "Bechmann-Pasquinucci and Gisin approach the same attacks through fidelity. At D = 1/6, so Bob’s fidelity F = 5/6, they find that the optimal incoherent attack is the universal quantum cloning machine, which gives Eve and Bob copies of equal quality. They also note that Alice’s and Bob’s qubits stay entangled for D < 1/3 by the Peres–Horodecki criterion, and that D = 1/3 is what simple intercept-resend produces. Their coherent-attack analysis found that probes on two or three qubits cannot increase Eve’s Shannon information, though they can increase her Rényi information.",
      ],
      table: {
        caption: "Bob’s and Eve’s information per sifted bit under Bruß’s optimal single-qubit attack on the six-state protocol. Values computed for this page from the formulas in Bruß (1998).",
        headers: ["Disturbance D", "I_AB (bits)", "I_AE, six-state (bits)", "Key possible against this attack?"],
        rows: [
          ["5%", "0.7136", "0.1215", "yes"],
          ["10%", "0.5310", "0.2415", "yes"],
          ["15%", "0.3902", "0.3595", "yes, barely"],
          ["15.64%", "0.3744", "0.3744", "crossing point"],
          ["16.67% (1/6)", "0.3500", "0.3984", "no"],
          ["25%", "0.1887", "0.5875", "no"],
        ],
      },
      after: [
        "These figures concern one class of attack only. The general one-way threshold, about 12.6%, is lower than 15.64% because an eavesdropper who holds her probes until the end, or attacks many qubits together, is covered by Lo’s proof and not by this table. The same pattern holds for BB84, where 14.64% for single-qubit attacks becomes 11.0% in general.",
      ],
    },
    {
      heading: "Why a third basis raises the threshold: the Bell-diagonal picture",
      body: [
        "Every security proof for these protocols can be read in the entanglement-based picture: Alice and Bob share pairs that would ideally be |Φ⁺⟩, and Eve controls the source. After the standard symmetrisation, the pairs are a mixture of the four Bell states with weights λI, λX, λY and λZ, one for no error and one for each Pauli error on Bob’s qubit. The measured error rates are sums of these weights: the Z basis sees e_Z = λX + λY, the X basis e_X = λZ + λY, and the Y basis e_Y = λX + λZ.",
        "For one-way post-processing on such a state, the secret fraction is one minus the Shannon entropy of the four weights, 1 − H(λ). In BB84 only e_Z and e_X are measured, so one weight is free. This page minimised 1 − H(λ) over that free weight with e_Z = e_X = Q and found the minimum at λY = Q², with value exactly 1 − 2h(Q), the Shor–Preskill rate. BB84’s worst case is therefore the channel in which bit and phase errors happen independently. In the six-state protocol the third equation removes the freedom: for equal error rates the weights are 1 − 3Q/2 and Q/2 three times, which is a depolarising channel, and the rate is 1 − H(1 − 3Q/2, Q/2, Q/2, Q/2).",
        "Lo’s proof reaches the same rate through his fidelity condition. He writes the depolarising fidelity as f = 1 − 3p/2 and states that the hashing method gives a positive rate when f > 0.81071; solving gives p < 12.619%, matching the zero of the formula above. His modified codes, built from the degenerate codes of DiVincenzo, Shor and Smolin, push the figure to 12.7%.",
      ],
      table: {
        caption: "Bell-diagonal weights (λI, λX, λY, λZ) that each protocol must assume, and the resulting secret fraction per sifted bit, at three error rates. Computed for this page in NumPy; asymptotic, one-way.",
        headers: ["QBER Q", "BB84 worst case λ", "BB84 rate 1 − 2h(Q)", "Six-state λ (depolarising)", "Six-state rate"],
        rows: [
          ["3%", "0.9409, 0.0291, 0.0009, 0.0291", "0.6112", "0.955, 0.015, 0.015, 0.015", "0.6639"],
          ["6%", "0.8836, 0.0564, 0.0036, 0.0564", "0.3451", "0.910, 0.030, 0.030, 0.030", "0.4209"],
          ["9%", "0.8281, 0.0819, 0.0081, 0.0819", "0.1271", "0.865, 0.045, 0.045, 0.045", "0.2150"],
        ],
      },
      after: [
        "A channel that is not depolarising shows the effect more sharply. Take a channel that applies only Y errors, with probability 9%. Z and X each show 9% errors and Y shows none. BB84 sees 9% and 9%, must assume the worst case above, and keeps 0.1271 secret bits per sifted bit. A six-state analysis with separate estimates per basis recovers λ = (0.91, 0, 0.09, 0) and keeps 1 − h(0.09) = 0.5635. Lo’s standard symmetric protocol, which pools the three error rates, would see an average of 6% and keep 0.4209. All three numbers were computed for this page; the point is that what the parties can measure decides what they can keep.",
      ],
    },
    {
      heading: "Worked example: one block of 600,000 detections at 9% QBER",
      body: [
        "This trace follows a single block through sifting, error correction and privacy amplification for both protocols. The inputs are illustrations chosen for this page: 600,000 detected single photons, a depolarising channel giving Q = 9% in every basis, and the asymptotic formulas with no finite-size corrections. The QBER sample is ignored here so that the comparison isolates the effect of the third basis; the Project: A BB84 Simulation with Noise lesson treats sampling and finite blocks for BB84 with different numbers.",
        "Error correction is charged h(Q) = 0.43647 bits per sifted bit for an ideal code, and 1.1 times that for a code of efficiency 1.1, in line with the review’s advice to add 10 to 20%. Privacy amplification removes the rest of the entropy: for BB84 another h(Q) per bit, and for six-state H(λ) − h(Q) = Q + (1 − Q)h((1 − 3Q/2)/(1 − Q)) = 0.34849 per bit, which this page checked both ways.",
      ],
      table: {
        caption: "Trace of one block, computed for this page. Counts rounded to whole bits.",
        headers: ["Stage", "BB84", "Six-state", "How the number is obtained"],
        rows: [
          ["Detected photons", "600,000", "600,000", "Input (illustration)"],
          ["Sifted bits", "300,000", "200,000", "× 1/2 and × 1/3"],
          ["Error correction leak, ideal", "130,941", "87,294", "sifted × h(0.09)"],
          ["Privacy amplification", "130,941", "69,699", "sifted × h(Q) for BB84; sifted × 0.34849 for six-state"],
          ["Final key, ideal code", "38,118", "43,007", "sifted × 0.12706 and × 0.21504"],
          ["Error correction leak, f = 1.1", "144,035", "96,023", "1.1 × ideal leak"],
          ["Final key, f = 1.1", "25,024", "34,278", "sifted − leak − privacy amplification"],
          ["Key per detection, ideal code", "0.0635", "0.0717", "final key ÷ 600,000"],
        ],
      },
      after: [
        "At 9% the six-state protocol wins by 13% with an ideal code and by 37% with the real one, because a less efficient code hurts BB84 more when its secret fraction is already small. The same block at 6% gives the opposite result: 0.1726 key bits per detection for BB84 against 0.1403 for six-state. With one sifted bit in three, the six-state fraction has to be at least 1.5 times BB84’s to break even, and that happens at Q = 8.34%.",
        "One practical point the trace hides: in a lossy optical system the six-state receiver may register fewer than 600,000 detections from the same number of sent pulses, because its three-way analysis adds components. The Scarani review gives this as the reason the six-state protocol performs worse in optical setups, where losses are a greater concern than noise.",
      ],
    },
    {
      heading: "Key rate against QBER, computed side by side",
      body: [
        "The listing evaluates both asymptotic rates on a grid that avoids the error rates used in the BB84 lab guides and the cryptography lesson, finds where each reaches zero, and finds the error rate at which the six-state protocol starts giving more key per detection. It uses only the two formulas derived above.",
      ],
      code: {
        caption: "Run on 25 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import brentq",
          "",
          "def H(ps):  # Shannon entropy in bits",
          "    ps = np.array([p for p in ps if p > 0])",
          "    return float(-(ps * np.log2(ps)).sum())",
          "",
          "def h(q): return H([q, 1 - q])",
          "def bb84(q): return 1 - 2 * h(q)                      # Shor-Preskill rate",
          "def six(q): return 1 - H([1 - 1.5*q, q/2, q/2, q/2])   # Lo 2001 hashing rate",
          "",
          "print('Q      BB84    six    BB84/det  six/det')",
          "for q in (0.03, 0.06, 0.09, 0.11, 0.123):",
          "    a, b = max(bb84(q), 0), max(six(q), 0)",
          "    print(f'{q:.3f}  {a:.4f}  {b:.4f}  {a/2:.4f}     {b/3:.4f}')",
          "print('zero of BB84 rate:', round(brentq(bb84, 0.05, 0.2), 5))",
          "print('zero of six-state rate:', round(brentq(six, 0.05, 0.2), 5))",
          "print('per-detection crossover:',",
          "      round(brentq(lambda q: six(q)/3 - bb84(q)/2, 0.05, 0.11), 5))",
        ],
      },
      after: [
        "Output: Q 0.030: BB84 0.6112, six 0.6639, per detection 0.3056 and 0.2213. Q 0.060: 0.3451, 0.4209, 0.1726, 0.1403. Q 0.090: 0.1271, 0.2150, 0.0635, 0.0717. Q 0.110: 0.0002, 0.0923, 0.0001, 0.0308. Q 0.123: 0.0000, 0.0178, 0.0000, 0.0059. Zero of BB84 rate: 0.11003. Zero of six-state rate: 0.12619. Per-detection crossover: 0.0834.",
        "Reading the output: per sifted bit, the six-state protocol keeps 8.6% more key than BB84 at 3% QBER, 22% more at 6% and 69% more at 9%; between 11.0% and 12.6% it is the only one of the two that gives any key. Per detection, the factor 1/3 against 1/2 means BB84 leads until 8.34%. With a 1.1-efficient code the two zeros move to 10.23% for BB84 and 11.69% for six-state (computed for this page).",
      ],
    },
    {
      heading: "Thresholds under different post-processing and detector models",
      body: [
        "“The” threshold of a QKD protocol depends on what Alice and Bob are allowed to do with their classical data and on the detector model. The table collects the figures from the papers opened for this page, with the conditions each assumes. All are asymptotic and assume equal error rates in the bases unless stated.",
        "Renner, Gisin and Kraus showed in 2005 that Alice can improve the one-way rate by deliberately flipping each of her raw bits with a small probability before error correction. The added noise hurts Eve’s correlation with Alice more than Bob’s, and the thresholds rise to 12.4% for BB84 and 14.1% for six-state. Two-way processing, in which Alice and Bob compare parities of blocks before deciding what to keep, goes much further. Shi and colleagues, in a paper posted on 10 December 2026, prove matching upper bounds: with general classical post-processing the BB84 threshold is exactly 1/5 and the six-state threshold exactly (5 − √5)/10, and at or above these values a suitable Pauli attack leaves no positive net key. They note that these equal Chau’s earlier lower bounds, which had raised Gottesman and Lo’s 18.9% and 26.4%. This page checked that (5 − √5)/10 = 0.5 − 0.1√5 = 0.27639, the 27.6% in the title of Chau’s 2002 paper.",
      ],
      table: {
        caption: "Tolerable QBER for BB84 and the six-state protocol under different assumptions. Reported values are the cited authors’; computed values are this page’s.",
        headers: ["Setting", "BB84", "Six-state", "Source"],
        rows: [
          ["Single-qubit attacks, one-way (I_AB = I_AE)", "14.64%", "15.64% (computed from Bruß’s formulas)", "Bruß 1998"],
          ["All attacks, one-way, ideal code", "11.0%", "12.6% (12.7% with modified codes)", "Lo 2001; Renner, Gisin and Kraus 2005"],
          ["All attacks, one-way, code efficiency 1.1", "10.23%", "11.69%", "Computed for this page"],
          ["Threshold detectors instead of photon-number-resolving", "11.002%", "12.611%", "Kato and Tamaki 2016"],
          ["One-way with noisy preprocessing", "12.4%", "14.1%", "Renner, Gisin and Kraus 2005"],
          ["General two-way classical processing", "20% (1/5)", "27.64% ((5 − √5)/10)", "Shi et al. 2026"],
          ["Two-qubit local quantum checks (LOCC limit)", "25%", "33.3% (1/3)", "Shi et al. 2026"],
        ],
      },
      after: [
        "The Kato and Tamaki result deserves a sentence of its own. Their paper states that a squash operator, the tool that lets a proof treat real threshold detectors as ideal qubit measurements, has been proved not to exist for the six-state measurement. They work round this by having the protocol pick two of the three bases at random and applying the BB84 squash operator, and they find a threshold of about 12.611%, almost the same as the 12.619% of the ideal analysis. For BB84 with threshold detectors they give about 11.002%.",
      ],
    },
    {
      heading: "What has been built: six-state experiments and their limits",
      body: [
        "Experimental work on the six-state protocol is thin compared with BB84, and the sources found for this page are laboratory demonstrations. They show that the six states can be prepared and measured with ordinary polarisation optics and that the error rate behaves as predicted. None of them reports a field link, a long fibre distance, or a finite-key secret key rate with a full composable security analysis.",
      ],
      table: {
        caption: "Six-state experiments found for this page, with the authors’ reported values.",
        headers: ["Year", "Group", "What was done", "Reported numbers"],
        rows: [
          ["2002", "Enzer, Hadley, Hughes, Peterson, Kwiat (New Journal of Physics 4, 45)", "Six-state QKD with polarisation-entangled photon pairs, each photon measured in one of three random bases; several incoherent eavesdropping strategies tested", "The abstract reports the predicted rise in error under eavesdropping and that at low error rates the four-state protocol generates secret key more efficiently; it gives no numerical rates"],
          ["2019", "Tannous, Ye, Jin, Kuntz, Lütkenhaus, Jennewein (Waterloo, Tsinghua)", "Reference-frame-independent QKD with six states at Alice and four at Bob; Sagnac source of entangled pairs (405 nm pump, 776 and 840 nm photons) and polarisation-maintaining fibre", "Average QBER 0.021 undisturbed and 0.036 with an induced phase drift; numerical key rate averaging 1,722 bits per second, against about 2,400 from their analytical formula"],
        ],
      },
      after: [
        "The 2002 result is a useful check on the theory in this page: it confirms in the laboratory both halves of the trade-off, more errors from an eavesdropper and less key at low noise. The 2019 experiment uses the six states for a different purpose, letting the parties tolerate an unknown, slowly drifting rotation between their reference frames while keeping Bob’s receiver simpler; the authors say their current pump limits the fibre distance to a few kilometres.",
        "Finite blocks are the other gap. Scarani and Renner’s 2008 analysis for one-way post-processing finds that both BB84 and the six-state protocol need about 10⁵ signals before any secret key is possible under their parameters, and they illustrate the cost with an experiment they cite in which about 4,100 secret bits came from a raw block of about 10⁵ at Q ≈ 5%, roughly 2% against the 43% the asymptotic bound predicts. Any six-state rate quoted without block size should be read with that gap in mind.",
      ],
    },
    {
      heading: "Open questions and how to read claims about six-state QKD",
      body: [
        "Most questions about the ideal protocol are settled: the one-way, noisy-preprocessing and two-way thresholds are known, the last exactly since December 2026. What remains open is practical, and claims in news or product material are best checked against the points below.",
      ],
      bullets: [
        "Ask which threshold is meant. 12.6%, 14.1% and 27.64% are all correct six-state thresholds under different post-processing; 33% is the intercept-resend error rate, not a tolerable QBER.",
        "Ask whether a rate is per sifted bit or per sent or detected signal. The six-state advantage per sifted bit becomes a disadvantage per detection below about 8.3% QBER with equal basis choice.",
        "Ask about loss. In fibre the error rate is often a few percent and loss dominates, the regime in which the Scarani review rates the six-state protocol as worse than BB84 because of its extra components.",
        "Ask about the source. The proofs cited here assume single photons; with weak laser pulses a decoy-state analysis is needed, as for BB84.",
        "Ask about block size. Scarani and Renner’s bound needs about 10⁵ signals before any key appears, and practical rates at moderate block sizes sit far below the asymptotic ones.",
        "Ask about the detectors. Kato and Tamaki show that threshold detectors cost almost nothing in threshold, but their proof changes the protocol slightly; a claim of six-state security with real detectors should name the analysis it relies on.",
        "Check the name. A source that credits the protocol to Kitaev has not been checked against the original papers.",
      ],
      after: [
        "Open research directions, as far as the opened papers indicate, include finite-key security for biased-basis six-state variants, reference-frame-independent schemes with fewer measurement settings, as in the 2019 Waterloo experiment, and whether the two-qubit local checks that Shi and colleagues show reach the 1/3 limit can be made practical.",
      ],
    },
  ],
  refs: [
    { title: "Optimal eavesdropping in quantum cryptography with six states (full text)", url: "https://arxiv.org/pdf/quant-ph/9805019", publisher: "D. Bruß, arXiv:quant-ph/9805019 (Phys. Rev. Lett. 81, 3018, 1998)", note: "Opened 25 December 2026. Read the full PDF, and the abstract page for dates and DOI. Checked the six Bloch vectors along ±x, ±y, ±z sent with equal probability; I_AB = 1 + D log D + (1 − D) log(1 − D); Eve’s optimal information I_AE with f(D) = ½(1 + √(D(2 − 3D))/(1 − D)); the two-qubit probe requirement; the BB84 crossing D = ½(1 − 1/√2) where |S| = 2; the loss of 2/3 of signals instead of 1/2. The six-state crossing of 15.64% was computed on this page." },
    { title: "Incoherent and coherent eavesdropping in the 6-state protocol of quantum cryptography", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9807041", publisher: "H. Bechmann-Pasquinucci and N. Gisin, arXiv:quant-ph/9807041 (Phys. Rev. A 59, 4238, 1999)", note: "Opened 25 December 2026. Read the ar5iv full text, and the arXiv abstract page for the 16 July 1998 submission date and DOI 10.1103/PhysRevA.59.4238. Checked the classification of incoherent attacks; the universal cloning machine as optimal attack at disturbance 1/6 (F = 5/6); entanglement of Alice’s and Bob’s qubits for D < 1/3 by Peres–Horodecki; coherent attacks not increasing Eve’s Shannon information but increasing Rényi information." },
    { title: "Proof of unconditional security of six-state quantum key distribution scheme (full text)", url: "https://arxiv.org/pdf/quant-ph/0102138", publisher: "H.-K. Lo, arXiv:quant-ph/0102138", note: "Opened 25 December 2026. Read the full PDF, and the abstract page for the February 2001 submission. Checked the 12.7% bit error rate with one-way communication using modified degenerate codes, about 12.6% for random hashing, the comparison with about 11% for BB84, depolarising fidelity f = 1 − 3p/2 with the hashing condition f > 0.81071, the cyclic permutation of bases that symmetrises the channel, the efficient unequal-probability variant needing per-basis error rates, and the note that Inamori’s proof needs two-way communication." },
    { title: "An information-theoretic security proof for QKD protocols (full text)", url: "https://arxiv.org/pdf/quant-ph/0502064", publisher: "R. Renner, N. Gisin, B. Kraus, arXiv:quant-ph/0502064", note: "Opened 25 December 2026. Read the full PDF. Checked the thresholds Q ≤ 0.110 for BB84 and Q ≤ 0.126 for six-state without preprocessing, and Q ≤ 0.124 and Q ≤ 0.141 with noisy preprocessing, and that the preprocessing is Alice flipping her raw bits with a chosen probability before error correction." },
    { title: "The security of practical quantum key distribution (full text)", url: "https://arxiv.org/pdf/0802.4155", publisher: "V. Scarani, H. Bechmann-Pasquinucci, N. J. Cerf, M. Dušek, N. Lütkenhaus, M. Peev, arXiv:0802.4155", note: "Opened 25 December 2026. Read the PDF text in two parts; the section with protocol-specific bounds and the appendix did not come through, so no number is taken from them. Checked the description of the six-state protocol as BB84 plus a third mutually unbiased basis, the tomographically complete channel estimation and higher noise tolerance, Lo’s 2001 proof, the first mention in 1984, the statement that losses matter more than noise in optical setups and that the extra lossy components make the protocol worse there, the one-way rate r = I(A:B) − min(I_EA, I_EB), and the advice to add 10–20% for error correction." },
    { title: "Quantum cryptography with finite resources: unconditional security bound for discrete-variable protocols with one-way post-processing (full text)", url: "https://arxiv.org/pdf/0708.0709", publisher: "V. Scarani and R. Renner, arXiv:0708.0709", note: "Opened 25 December 2026. Read the full PDF. Checked the six-state conditional entropy H(X|E) = (1 − e0)[1 − h((1 − e1 − e0/2)/(1 − e0))], which this page confirmed equals 1 − H(λ) + h(Q) for equal error rates; that BB84 and six-state need about 10⁵ signals for a positive key; and the cited example of about 2% secret fraction at Q ≈ 5% against 43% asymptotically." },
    { title: "Security of six-state quantum key distribution protocol with threshold detectors", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4957092", publisher: "G. Kato and K. Tamaki, Scientific Reports 6, 30044 (2016), DOI 10.1038/srep30044", note: "Opened 25 December 2026. Checked the statement that a squash operator for the six-state measurement does not exist, the random choice of two of three bases so the BB84 squash operator can be used, the threshold of about 12.611% with threshold detectors against about 12.619% with photon-number-resolving detectors, about 11.002% for BB84 with threshold detectors, and that the analysis is asymptotic." },
    { title: "Entangled-photon six-state quantum cryptography", url: "https://experts.illinois.edu/en/publications/entangled-photon-six-state-quantum-cryptography/", publisher: "D. G. Enzer, P. G. Hadley, R. J. Hughes, C. G. Peterson, P. G. Kwiat, New Journal of Physics 4, 45 (2002), DOI 10.1088/1367-2630/4/1/345 (University of Illinois record)", note: "Opened 25 December 2026. Checked the author list, journal, year and DOI, and the abstract: six-state QKD with polarisation-entangled pairs measured in three random bases, a higher error rate for a given eavesdropping level but fewer key-producing events, several incoherent eavesdropping strategies tested, and the four-state protocol more efficient at low error rates. The record gives no numerical rates." },
    { title: "Demonstration of a 6 state-4 state reference frame independent channel for quantum key distribution (full text)", url: "https://arxiv.org/pdf/1905.09197", publisher: "R. Tannous, Z. Ye, J. Jin, K. B. Kuntz, N. Lütkenhaus, T. Jennewein, arXiv:1905.09197 (DOI 10.1063/1.5125700)", note: "Opened 25 December 2026. Read the full PDF and abstract page. Checked six states at Alice and four at Bob; the Sagnac entangled-pair source with 405 nm pump and 776 and 840 nm photons over polarisation-maintaining fibre; average QBERs 0.021(6) and 0.036(8); numerical key rate averaging 1,722 bits per second against about 2,400 from their Eq. 5; distance limited to a few kilometres by the pump; motivation for satellite or mobile links." },
    { title: "Tight error tolerance thresholds for quantum key distribution (full text)", url: "https://arxiv.org/pdf/2612.15380", publisher: "Z. Shi, X. Ling, Q. Gu, Z. Du, X. Ma, arXiv:2612.15380", note: "Opened 25 December 2026. Read the full PDF, and the abstract page for the 10 December 2026 submission date. Checked the BB84 threshold of exactly 1/5 and the six-state threshold of (5 − √5)/10 ≈ 27.64% with general classical post-processing and equal error rates; that one-sided quantum operations leave them unchanged; that two-qubit bilateral parity checks raise them to 1/4 and 1/3; and that the bounds match Chau’s lower bounds, which improved on Gottesman and Lo’s 18.9% and 26.4%." },
  ],
};
