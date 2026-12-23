import type { DeepProfile } from "../deepTypes";

export const bb84Protocol: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What the 1984 Bangalore paper specified, and what it left open",
      body: [
        "The arXiv posting 2003.06557 is a scan of the original paper, pages 175 to 179 of the proceedings of the conference held in Bangalore in December 1984. Reading the scan shows how much of the modern protocol was already there.",
        "Bennett and Brassard use four polarisations: 0° and 90° form the rectilinear basis, 45° and 135° the diagonal basis, with 0° or 45° standing for 0 and 90° or 135° for 1. Bob measures each photon in a random basis, reports which photons arrived and in which basis, and Alice says which guesses were right. The paper notes that only about half of the detected photons give usable data and that losses and detector inefficiency cut this further, the first appearance of the loss problem that dominates every later experiment.",
        "The eavesdropping check is to compare about one third of the matched bits in public, use the rest as a one-time pad if all agree, and start again if any disagree. Eve’s expected gain is at most half a bit per photon, any measurement giving her b bits causes a disagreement with probability at least b/2, and intercept-resend in the rectilinear basis learns half the polarisations while causing disagreements in a quarter of the re-measured photons.",
        "Two later essentials are missing. The 1984 check tolerates no errors, so it cannot run over a noisy link; error correction and privacy amplification came later. And the argument treats measurements on individual photons; a proof covering joint attacks with quantum memory had to wait for the proofs in the next section. The authentication answer, however, is already there: with a small shared secret key, Wegman–Carter tags protect the public channel, and the consumed key is replaced from the new quantum key. The paper also proposes quantum coin tossing and notes that EPR pairs can subvert it.",
      ],
    },
    {
      heading: "From the 11% threshold to a key-length formula: the Shor–Preskill reduction",
      body: [
        "Shor and Preskill’s 2000 proof starts from an entanglement-based protocol: Alice prepares EPR pairs, sends one half of each to Bob, and the two purify the pairs with Calderbank–Shor–Steane (CSS) codes. A random sample checked in both bases estimates the bit-flip and phase-flip rates; because Eve cannot tell check pairs from code pairs, the sample is representative. The argument builds on Lo and Chau’s earlier proof, which needed a quantum computer.",
        "For CSS codes the bit-flip and phase-flip corrections separate. The bit-flip part becomes classical error correction on the measured key; the phase-flip part becomes classical privacy amplification, a hash on bit strings. Once nobody needs to process qubits, Alice can measure her half of each pair before sending, which is ordinary prepare-and-measure BB84.",
        "The paper states that codes exist correcting δn random bit and phase errors while encoding [1 − 2H(δ)]n qubits, and that the scheme works while the measured error rates are below 11%, where 1 − 2H(δ) reaches zero; solving numerically gives 11.003%. In practice the two halves are paid separately: a real code leaks f·h(Q) per bit, and privacy amplification removes h(e_ph) for a bound e_ph on the phase-error rate. The paper also states that its proof assumes perfect single-photon sources and that no known proof then covered weak coherent pulses. The error rates in the table were chosen to avoid the 2%, 5% and 11% points used in the lessons.",
      ],
      table: {
        caption: "Secret fraction 1 − (1 + f)·h(Q) per sifted, tested bit, ideal single photons, asymptotic (computed for this page)",
        headers: ["QBER Q", "h(Q)", "f = 1.0 (Shor–Preskill)", "f = 1.1", "f = 1.2"],
        rows: [
          ["0.5%", "0.0454", "0.909", "0.905", "0.900"],
          ["1.2%", "0.0938", "0.812", "0.803", "0.794"],
          ["3%", "0.1944", "0.611", "0.592", "0.572"],
          ["6%", "0.3274", "0.345", "0.312", "0.280"],
          ["9%", "0.4365", "0.127", "0.083", "0.040"],
          ["Threshold", "–", "11.0%", "10.2%", "9.5%"],
        ],
      },
      after: [
        "At 9% the code efficiency decides whether a link is useful: going from f = 1.0 to f = 1.2 cuts the key to under a third. At the low error rates of good links loss matters far more, which is why the records later on this page span orders of magnitude in rate while their QBERs stay between 0.4% and 2.1%.",
      ],
    },
    {
      heading: "A finite-size run traced step by step: 75 km, 5 × 10⁹ pulses",
      body: [
        "This example was built for this page and does not repeat the 50 km simulation of the project lesson or the 450,000-bit example of the dictionary entry. Every parameter is an illustration: an ideal single-photon source at 500 MHz (so the Shor–Preskill fraction applies with no decoy estimation), 75 km of fibre at 0.18 dB/km, 1.5 dB of receiver loss, 30% detector efficiency, dark counts of 5 × 10⁻⁸ per detector per slot and 1.2% misalignment. The test sample is 10⁶ bits, f = 1.1, and each statistical step may fail with probability ε = 10⁻⁹, the value Boaron and colleagues report using.",
        "Alice and Bob see the error rate only on the k test bits, but must size privacy amplification for the n key bits. This page treats errors as independent with unknown probability p and applies Hoeffding’s inequality twice: the test rate underestimates p by at most √(ln(1/ε)/2k), and the key rate exceeds p by at most √(ln(1/ε)/2n). Rigorous finite-key proofs against general attacks use their own bounds; this shows the size of the effect, not a certified key length.",
      ],
      table: {
        caption: "Trace of the illustrative run (computed with the script below; parameters chosen for this page)",
        headers: ["Step", "Formula", "Result"],
        rows: [
          ["Pulses sent", "N at 500 MHz for 10 s", "5,000,000,000"],
          ["Fibre transmission", "10^(−0.18 × 75 / 10), 13.5 dB", "0.04467"],
          ["Total detection probability", "fibre × 10^(−0.15) × 0.30", "η = 9.487 × 10⁻³ (20.2 dB)"],
          ["Clicks", "N·η signal + N·10⁻⁷ dark", "47,434,165 + 500"],
          ["Expected QBER", "(η·0.012 + 0.5 × 10⁻⁷)/(η + 10⁻⁷)", "1.2005%"],
          ["Sifted bits", "half the clicks", "23,717,332"],
          ["Test sample", "k bits revealed; 12,100 errors seen", "k = 1,000,000; Q_obs = 1.21%"],
          ["Key bits", "n = sifted − k", "22,717,332"],
          ["Error bound", "Q_obs + 0.32% + 0.07%", "Q_U = 1.599%"],
          ["Error-correction leak", "1.1 × n × h(0.0121)", "2,359,309 bits"],
          ["Privacy amplification", "n × h(0.01599)", "2,687,828 bits"],
          ["Verification and margins", "log₂(1/ε) + 2 log₂(1/2ε)", "about 88 bits"],
          ["Final key ℓ", "n − leak − PA − margins", "17,670,108 bits (1.77 Mbit/s)"],
          ["Asymptotic comparison", "sifted × (1 − 2h(1.2005%))", "19,267,456 bits"],
        ],
      },
      code: {
        caption: "Finite-size key length for the 75 km run. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "h = lambda x: -x*np.log2(x) - (1-x)*np.log2(1-x)",
          "N, L, alpha = 5e9, 75, 0.18                 # pulses, km, dB/km",
          "eta = 10**(-alpha*L/10) * 10**(-0.15) * 0.30  # fibre, Bob optics, detector",
          "Y0, e_mis = 1e-7, 0.012                     # dark clicks/pulse, misalignment",
          "Q = (eta*e_mis + Y0/2) / (eta + Y0)",
          "sifted = N*(eta + Y0)/2",
          "k = 1e6; n = sifted - k                     # test bits, key bits",
          "Q_obs = 12100/k                             # errors seen in the test sample",
          "eps = 1e-9",
          "Q_U = Q_obs + np.sqrt(np.log(1/eps)/(2*k)) + np.sqrt(np.log(1/eps)/(2*n))",
          "leak = 1.1*n*h(Q_obs)                       # error correction, f = 1.1",
          "pa = n*h(Q_U)                               # phase-error term",
          "ell = n - leak - pa - np.log2(1/eps) - 2*np.log2(1/(2*eps))",
          "print(f\"eta = {eta:.3e}, expected QBER = {Q:.4%}\")",
          "print(f\"sifted = {sifted:,.0f}, key bits n = {n:,.0f}\")",
          "print(f\"Q_obs = {Q_obs:.2%}, Q_U = {Q_U:.3%}\")",
          "print(f\"EC leak = {leak:,.0f}, PA removes {pa:,.0f}\")",
          "print(f\"final key = {ell:,.0f} bits ({ell/n:.3f} of n)\")",
          "print(f\"asymptotic 1-2h(Q) key = {sifted*(1-2*h(Q)):,.0f} bits\")",
        ],
      },
      after: [
        "The 12,100 test errors, fixed by hand for reproducibility, sit 0.9 standard deviations above the 12,005 expected. The finite run keeps 92% of the asymptotic key, and its largest single loss is the 0.32% sampling margin, which costs more than the gap between f = 1.1 and a perfect code. The 88 bits of verification and hashing margin are negligible here but not at a few thousand bits.",
      ],
    },
    {
      heading: "How much key survives at each block size",
      body: [
        "The same link was rerun for different numbers of pulses N, with the test fraction re-optimised for each N on a grid (more of a small block has to be spent on testing, less of a large one). The per-pulse rate is compared with the asymptotic rate with f = 1.1, 3.81 × 10⁻³ secret bits per pulse at 75 km. The expected QBER of 1.2005% is used in place of a sampled one so that the trend is not blurred by noise.",
      ],
      table: {
        caption: "Finite-size key against block size, illustrative 75 km link of the previous section (computed for this page)",
        headers: ["Pulses N", "Time at 500 MHz", "Sifted bits", "Best test fraction", "Q_U", "Final key", "Share of asymptotic rate"],
        rows: [
          ["10⁶", "2 ms", "4,743", "25%", "15.9%", "851 bits", "22%"],
          ["10⁷", "20 ms", "47,434", "12%", "6.99%", "about 22,000 bits", "58%"],
          ["10⁸", "0.2 s", "474,342", "6.2%", "3.57%", "about 300,000 bits", "79%"],
          ["10⁹", "2 s", "4.74 × 10⁶", "3.0%", "2.21%", "3.42 × 10⁶ bits", "90%"],
          ["5 × 10⁹", "10 s", "2.37 × 10⁷", "1.8%", "1.76%", "1.79 × 10⁷ bits", "94%"],
          ["10¹¹", "200 s", "4.74 × 10⁸", "0.7%", "1.39%", "3.73 × 10⁸ bits", "98%"],
        ],
      },
      after: [
        "With the optimised test fraction the 5 × 10⁹ block keeps 94% instead of the 92% of the hand-picked 10⁶-bit sample in the trace. In this model the key disappears entirely below about 3.3 × 10⁵ pulses, under a millisecond of sending. Real systems sit much further from the asymptote than this table suggests, because they also have to estimate single-photon yields from decoy statistics, which adds more sampling margins; the 421 km experiment’s finite-key blocks ranged from 2.0 × 10⁵ to 8.2 × 10⁶ bits. When a paper quotes only an asymptotic key rate, the finite-size number for a realistic block can be much lower.",
      ],
    },
    {
      heading: "Distance in this model, and the repeaterless bound",
      body: [
        "Varying the fibre length with the same receiver shows the two regimes of every BB84 link. While signal clicks dominate, the QBER stays at the misalignment value and the rate follows transmission, falling tenfold every 10 dB, here every 55.6 km. When signal clicks approach dark counts, which are wrong half the time, the QBER climbs and the rate collapses; the key (f = 1.1) ends at 315.7 km, or 318.2 km with a perfect code.",
        "The last column compares with the Pirandola–Laurenza–Ottaviani–Banchi limit −log₂(1 − T) secret bits per use of a pure-loss channel, explained in the Quantum Key Distribution dictionary entry. The ratio of about 17 is the product of the receiver’s 0.212 efficiency, sifting’s ½, the 0.80 secret fraction and the limit’s 1.44 T at high loss (1.44 × 2 / (0.212 × 0.80) ≈ 17). Twin-field QKD is designed to beat this scaling.",
      ],
      table: {
        caption: "Asymptotic BB84 rate against fibre length, ideal single photons, 500 MHz, illustrative receiver (computed for this page)",
        headers: ["Fibre", "Total loss incl. receiver", "QBER", "Secret bits per pulse (f = 1.1)", "Key rate", "Repeaterless limit ÷ BB84 rate"],
        rows: [
          ["25 km", "11.2 dB", "1.200%", "3.03 × 10⁻²", "15.1 Mbit/s", "20.9"],
          ["50 km", "15.7 dB", "1.200%", "1.07 × 10⁻²", "5.37 Mbit/s", "18.1"],
          ["100 km", "24.7 dB", "1.201%", "1.35 × 10⁻³", "676 kbit/s", "17.1"],
          ["150 km", "33.7 dB", "1.212%", "1.70 × 10⁻⁴", "84.9 kbit/s", "17.0"],
          ["200 km", "42.7 dB", "1.291%", "2.11 × 10⁻⁵", "10.6 kbit/s", "17.1"],
          ["250 km", "51.7 dB", "1.916%", "2.43 × 10⁻⁶", "1.2 kbit/s", "18.8"],
          ["300 km", "60.7 dB", "6.361%", "1.34 × 10⁻⁷", "67 bit/s", "43"],
        ],
      },
      after: [
        "These rates are far above the records below because a loss-free single-photon source at 500 MHz is an idealisation. Real long-distance systems use weak laser pulses, at a cost the next section explains.",
      ],
    },
    {
      heading: "Weak laser pulses, photon-number splitting and decoy states",
      body: [
        "A phase-randomised laser pulse with mean photon number μ holds n photons with Poisson probability e^(−μ)μⁿ/n!. At μ = 0.1, 0.47% of pulses hold two or more photons, 4.9% of the non-empty ones. At μ = 0.8, the signal intensity reported for Micius, 19.1% hold two or more, 34.7% of the non-empty ones (computed for this page).",
        "Hwang’s 2003 paper describes the photon-number-splitting attack in its simplest form. Eve counts the photons in each pulse without touching the encoded bit, blocks single-photon pulses, keeps one photon from each multi-photon pulse and sends the rest to Bob through a lossless channel, so Bob sees the arrival rate he expects. After the bases are announced she measures her photons and knows those bits without causing errors. The paper’s security condition is that the yield (the fraction of pulses that cause a click) must exceed the multi-photon probability. Its remedy: Alice randomly substitutes decoy pulses of a different intensity, which Eve cannot tell from signals with the same photon number, and aborts if the decoys show abnormally low loss.",
        "Lo, Ma and Chen’s 2005 paper made this a full analysis with a vacuum decoy, one weak decoy and the signal. Without decoys, μ must be of order η and the rate scales as O(η²); with them the optimal μ is of order 1 and the rate scales as O(η). With the GYS experiment’s parameters, its Figure 1 gives about 30 km with prior methods against over 140 km with decoys, an optimal μ near 0.5, and an upper bound of 208 km where the single-photon error rate reaches ¼. The Decoy State dictionary entry reproduces that calculation.",
        "Both records below are decoy-state experiments. Micius sent signals with probability 50% and decoys of μ = 0.1 and 0 with 25% each, according to its authors. The 421 km experiment used one decoy and a three-state time-bin encoding, a simplified relative of four-state BB84.",
      ],
    },
    {
      heading: "Detector control attacks and the MDI-QKD response",
      body: [
        "The proofs model Bob’s detectors as devices that click with some probability when a photon arrives. Lydersen and colleagues showed in 2010 that the avalanche photodiodes in two commercial systems, named in their full text as ID Quantique’s Clavis2 and MagiQ Technologies’ QPN 5505, could be fully controlled remotely. Continuous bright light lowers the bias across the photodiode until it never enters single-photon (Geiger) mode; they report blinding thresholds of about 397 µW and 765 µW for Clavis2’s two detectors. A blinded detector ignores single photons but clicks on a bright trigger pulse. Eve measures Alice’s pulses with a copy of Bob’s receiver and resends her results as trigger pulses that make Bob click only when his basis matches hers; half the bits are lost, which looks like channel loss, and after sifting she holds the key without raising the error rate.",
        "The attack broke no step of the proof; it broke the assumption that the device matched the model. The paper proposes an optical power meter with a threshold at Bob’s input, whose output must enter the security proof, and reports that ID Quantique implemented countermeasures after notification while MagiQ said the QPN 5505 had been discontinued.",
        "Lo, Curty and Qi’s 2012 MDI-QKD removes detectors from the trusted set. Alice and Bob send decoy-state BB84 pulses to a relay, Charlie, who may be Eve. He performs a linear-optics Bell-state measurement that identifies two of the four Bell states and announces the outcomes, which correlates Alice’s and Bob’s bits; the full text states that his detectors may be untrusted or arbitrarily flawed. The price is near-perfect state preparation at the sources. The authors claim it doubles the secure distance of standard decoy BB84 with ordinary lasers, tolerating over 40 dB of loss (about 200 km) in simulations with 0.2 dB/km fibre, 1.5% misalignment and 14.5% relay efficiency. Fully device-independent QKD, covered on its own page, trusts neither sources nor detectors but needs near-perfect detectors.",
      ],
    },
    {
      heading: "Reported records: 421 km of fibre and the Micius satellite",
      body: [
        "Two experiments mark the reported reach of decoy-state BB84-type key distribution without trusted relays: a point-to-point fibre link by Boaron and colleagues (Physical Review Letters, 2018) and a satellite-to-ground downlink by Liao and colleagues (Nature, 2017, arXiv 1707.00542). All numbers in the table are the authors’ reported values from the full texts on arXiv; they are a snapshot of those two papers, not of the current state of the field.",
      ],
      table: {
        caption: "Reported values from two long-distance decoy-state experiments (authors’ figures)",
        headers: ["Experiment", "Distance", "Channel loss", "QBER", "Block or pass", "Secret key rate"],
        rows: [
          ["Boaron et al. 2018, fibre", "251.7 km", "42.7 dB", "0.5%", "8.2 × 10⁶ bits", "4.9 kbit/s"],
          ["Boaron et al. 2018, fibre", "302.1 km", "51.3 dB", "0.4%", "8.2 × 10⁶ bits", "0.79 kbit/s"],
          ["Boaron et al. 2018, fibre", "354.5 km", "60.6 dB", "0.7%", "6.2 × 10⁶ bits", "62 bit/s"],
          ["Boaron et al. 2018, fibre", "404.9 km", "69.3 dB", "1.0%", "4.1 × 10⁵ bits", "6.5 bit/s"],
          ["Boaron et al. 2018, fibre", "421.1 km", "71.9 dB", "2.1%", "2.0 × 10⁵ bits", "0.25 bit/s (0.49 counting transmission time only)"],
          ["Liao et al. 2017, Micius downlink", "645–1,200 km in one pass", "About 22 dB from diffraction plus 3–8 dB atmosphere and under 3 dB pointing, at 1,200 km", "1.1% average on 19 December 2016", "273 s pass, 300,939 secure bits", "About 1.1 kbit/s"],
        ],
      },
      after: [
        "The fibre experiment ran at 2.5 GHz with nanowire detectors of 40–60% efficiency and 0.1 Hz dark counts over fibre of about 0.16 dB/km (0.17 with connections), with ε_sec = ε_cor = 10⁻⁹. At 421.1 km it kept 25 of 39 error-correction blocks and extracted 22,124 secret bits in 24.2 hours of acquisition, 12.7 hours of transmission: 0.254 and 0.484 bit/s, matching the reported 0.25 and 0.49. The 71.9 dB over 421.1 km is 0.171 dB/km.",
        "Micius was launched on 16 August 2016 into a sun-synchronous orbit at about 500 km and sent 100 MHz pulses. Its authors report sifted rates from about 12 kbit/s at 645 km to about 1 kbit/s at 1,200 km in one pass, QBERs of 1–3% over 23 days, and 300,939 secure bits in 273 seconds (1.10 kbit/s). They estimate the link to be about twenty orders of magnitude more efficient than 1,200 km of 0.2 dB/km fibre, whose 240 dB loss would leave 10⁻²⁴. Passes are short and weather-dependent, and a satellite relaying keys between two ground stations must be trusted.",
      ],
    },
    {
      heading: "What the NSA and NCSC say, and where BB84 sits next to post-quantum cryptography",
      body: [
        "BB84 is often presented as the answer to quantum computers breaking RSA and elliptic-curve key exchange. The two agencies whose positions were opened for this page reject that use for their own systems.",
        "The NSA’s post-quantum resources page says it does not recommend QKD for National Security Systems unless its limitations are overcome, does not expect to certify or approve QKD products for them, and sees post-quantum cryptography as cheaper and easier to maintain. Its five limitations are paraphrased below.",
        "The UK NCSC’s white paper on quantum networking technologies (version 1.0, 5 August 2025) says the NCSC will not support QKD for government or military use and calls post-quantum cryptography the best mitigation, since it provides both authentication and key agreement. In other sectors, it advises, QKD should not be the only key-distribution method and needs robust quantum-resistant authentication.",
      ],
      bullets: [
        "Partial solution: QKD only generates keying material and cannot authenticate the sender, so asymmetric cryptography or pre-placed keys are still required (NSA).",
        "Special-purpose equipment: it depends on dedicated fibre or free-space links, cannot be delivered as software or a network service, and is hard to patch or upgrade (NSA).",
        "Cost and insider risk: networks often need trusted relay nodes, which need secure facilities and expose the network to insiders (NSA).",
        "Hard to secure and validate: real security depends on hardware and engineering rather than idealised physics, and several published attacks have exploited commercial systems (NSA).",
        "Denial of service: the sensitivity to eavesdropping that gives QKD its security claims also makes it easy to disrupt (NSA).",
      ],
      after: [
        "The two technologies are not simply rivals. BB84’s confidentiality rests on no computational assumption, which post-quantum cryptography cannot offer; but BB84 cannot run without authentication, and between parties without pre-shared keys that means a digital signature, in a quantum-safe system a post-quantum one such as ML-DSA. The Learning Centre lesson on the NIST post-quantum standards is the companion to this page.",
      ],
    },
    {
      heading: "Open questions and how to read a BB84 headline",
      body: [
        "The open problems are mostly about the distance between proof and device and between link and network. Finite-key analyses that keep tight constants with decoy states and realistic sources remain an active area, because, as the block-size table shows, the constants decide whether short bursts of key are usable. Characterising sources well enough that MDI-QKD’s remaining assumption, a trusted source, holds in practice is unfinished. Quantum repeaters, which would remove trusted nodes from long links, are still research. And certification, the question of how an outside lab could test that a QKD box matches its proof, is exactly the gap the NSA lists as making QKD hard to validate.",
        "When a news story reports a QKD result, a few questions separate a record from a press release.",
      ],
      bullets: [
        "Is the key rate finite-key, with a stated ε, or asymptotic? An asymptotic rate can overstate what a real block delivers, as the block-size table above shows.",
        "Is the protocol four-state BB84, a three-state variant, decoy-state, MDI or twin-field? Each has different assumptions and different scaling with loss.",
        "Is the distance point-to-point, or are there trusted relay nodes (including a satellite acting as one)? A chain of trusted nodes is only as secure as its least secure node.",
        "What is the rate at the quoted distance, in bits per second, and how long did it take to collect the key? 22,124 bits over 24.2 hours is a record, not a product.",
        "How is the classical channel authenticated, and with what?",
        "Are the figures from a peer-reviewed paper, or a company’s claim about a product?",
      ],
    },
  ],
  refs: [
    { title: "Quantum cryptography: Public key distribution and coin tossing", url: "https://arxiv.org/pdf/2003.06557", publisher: "arXiv scan of Proc. IEEE Int. Conf. on Computers, Systems and Signal Processing, Bangalore, 1984, pp. 175–179 (C. H. Bennett, G. Brassard)", note: "Opened 23 December 2026. Opened the PDF scan and its arXiv abstract page: the four polarisations 0°, 45°, 90°, 135°; about half of detected photons usable; about one third of matched bits compared; Eve’s gain at most ½ bit per photon and disagreement at least b/2; rectilinear intercept-resend causes disagreement in a quarter of re-measured photons; Wegman–Carter authentication; coin tossing subvertible with EPR pairs; venue, pages and the 2014 Theoretical Computer Science reprint from the comments field." },
    { title: "Simple Proof of Security of the BB84 Quantum Key Distribution Protocol", url: "https://arxiv.org/pdf/quant-ph/0003004", publisher: "arXiv / Physical Review Letters 85, 441 (2000) (P. W. Shor, J. Preskill)", note: "Opened 23 December 2026. Opened the abstract page and the full PDF: reduction from a CSS-code entanglement-purification protocol to BB84; codes encoding [1 − 2H(δ)]n qubits; security while measured bit and phase error rates are below 11%; check bits as a random sample; earlier proofs by Mayers and by Biham et al. described as complicated; Lo–Chau proof needs a quantum computer; proofs require perfect single-photon sources and no proof then covered weak coherent sources." },
    { title: "Quantum Key Distribution with High Loss: Toward Global Secure Communication", url: "https://arxiv.org/pdf/quant-ph/0211153", publisher: "arXiv / Physical Review Letters 91, 057901 (2003) (W.-Y. Hwang)", note: "Opened 23 December 2026. Opened the abstract page and the full PDF: decoy-state method against the photon-number-splitting attack; description of the attack (block single-photon pulses, keep one photon of each multi-photon pulse, forward the rest losslessly); security condition that the yield exceed the multi-photon probability; abort if decoy loss is abnormally low." },
    { title: "Decoy State Quantum Key Distribution", url: "https://arxiv.org/pdf/quant-ph/0411004", publisher: "arXiv / Physical Review Letters 94, 230504 (2005) (H.-K. Lo, X. Ma, K. Chen)", note: "Opened 23 December 2026. Opened the abstract page and the full PDF: most existing experiments described as insecure in principle; vacuum-plus-weak-decoy protocol; key rate O(η²) without decoys against O(η) with them; with GYS parameters about 30 km with prior methods and over 140 km with decoys; optimal μ about 0.5; upper bound 208 km where e₁ reaches ¼." },
    { title: "Hacking commercial quantum cryptography systems by tailored bright illumination", url: "https://arxiv.org/pdf/1008.4593", publisher: "arXiv / Nature Photonics (2010) (L. Lydersen, C. Wiechers, C. Wittmann, D. Elser, J. Skaar, V. Makarov)", note: "Opened 23 December 2026. Opened the abstract page and the full PDF: detectors of ID Quantique Clavis2 and MagiQ QPN 5505 fully remote-controlled; blinding mechanism and Clavis2 thresholds of about 397 µW and 765 µW; faked-state intercept-resend with trigger pulses giving Eve an identical key without a trace; optical power meter proposed as countermeasure; ID Quantique countermeasures after notification, QPN 5505 discontinued." },
    { title: "Measurement-device-independent quantum key distribution", url: "https://arxiv.org/pdf/1109.1473", publisher: "arXiv / Physical Review Letters 108, 130503 (2012) (H.-K. Lo, M. Curty, B. Qi)", note: "Opened 23 December 2026. Opened the abstract page and the full PDF: removes all detector side channels; linear-optics Bell-state measurement identifying two of four Bell states; relay may be untrusted; sources need almost perfect state preparation; doubles secure distance with conventional lasers; key rate formula; simulation with 0.2 dB/km, 1.5% misalignment, 14.5% relay efficiency, f = 1.16; over 40 dB of loss, about 200 km." },
    { title: "Secure quantum key distribution over 421 km of optical fiber", url: "https://arxiv.org/pdf/1807.03222", publisher: "arXiv / Physical Review Letters 121, 190502 (2018) (A. Boaron, G. Boso, D. Rusca, … H. Zbinden)", note: "Opened 23 December 2026. Opened the abstract page and the full PDF: 2.5 GHz clock, three-state time-bin protocol with one decoy; Table I distances 251.7–421.1 km with attenuation, block size, QBER and secret key rate; fibre about 0.16 dB/km (0.17 with connections); detector efficiency 40–60% and 0.1 Hz dark counts; ε_sec = ε_cor = 10⁻⁹; 22,124 bits from 25 of 39 blocks over 24.2 h (12.7 h of transmission)." },
    { title: "Satellite-to-ground quantum key distribution", url: "https://arxiv.org/pdf/1707.00542", publisher: "arXiv / Nature 549 (2017) (S.-K. Liao, W.-Q. Cai, W.-Y. Liu, … J.-W. Pan)", note: "Opened 23 December 2026. Opened the abstract page and the full PDF: launch on 16 August 2016, about 500 km sun-synchronous orbit; 100 MHz decoy-state source with mean photon numbers 0.8, 0.1, 0 sent with probabilities 50%, 25%, 25%; 645–1,200 km in one pass; sifted rate about 12 kbit/s to about 1 kbit/s; average QBER 1.1% on 19 December 2016, 1–3% over 23 days; 300,939 secure bits in 273 s; loss budget at 1,200 km; comparison with 0.2 dB/km fibre." },
    { title: "Post-Quantum Cybersecurity Resources (Quantum Key Distribution and Quantum Cryptography)", url: "https://www.nsa.gov/Cybersecurity/Post-Quantum-Cybersecurity-Resources/", publisher: "US National Security Agency", note: "Opened 23 December 2026. Checked the QKD section: NSA does not recommend QKD for National Security Systems unless limitations are overcome and does not expect to certify QKD or QC products for them; the five listed limitations (partial solution, special-purpose equipment, cost and insider risk from trusted relays, hard to secure and validate, denial of service); post-quantum cryptography preferred. The page shows no date of its own." },
    { title: "Quantum networking technologies (white paper)", url: "https://www.ncsc.gov.uk/whitepaper/quantum-networking-technologies", publisher: "UK National Cyber Security Centre", note: "Opened 23 December 2026. Checked the version date (1.0, 5 August 2025); NCSC will not support QKD for government or military applications; post-quantum cryptography called the best mitigation, providing authentication and key agreement; QKD should not be the sole key-distribution method in other sectors and needs quantum-resistant authentication; QKD does not establish identity; specialised hardware adds complexity and attack surface." },
  ],
};
