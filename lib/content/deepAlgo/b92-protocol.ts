import type { DeepProfile } from "../deepTypes";

export const b92Protocol: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What Bennett’s 1992 letter claimed, and the interferometric version it proposed",
      body: [
        "Charles H. Bennett’s single-author letter, “Quantum cryptography using any two nonorthogonal states”, was published in Physical Review Letters on 25 May 1992. The abstract, as IBM Research lists it, places the work against two earlier designs: BB84, which used four non-orthogonal single-photon or low-intensity states, and entanglement-based schemes using two-photon states. Its claim is short: in principle any two non-orthogonal quantum states suffice. It then describes a practical interferometric realisation using low-intensity coherent light pulses.",
        "The 2002 review by Nicolas Gisin, Grégoire Ribordy, Wolfgang Tittel and Hugo Zbinden in Reviews of Modern Physics describes how that version works. A macroscopic bright pulse and a dim pulse carrying less than one photon on average travel together, and the key bit sits in their relative phase. Bob monitors the bright pulses, so Eve cannot simply remove them, and she cannot remove a dim pulse unnoticed either, because interfering the bright pulse with an empty slot would produce errors.",
        "Two warnings in the review matter for everything below. First, non-orthogonal states can be distinguished unambiguously at the cost of some losses, a result it credits to Ivanovic (1987) and Peres (1988) and reports as demonstrated in experiments by Huttner and colleagues (1996) and Clarke and colleagues (2000); users of a two-state protocol therefore have to monitor the attenuation of the quantum channel. Second, polarisation-dependent loss in fibre components can turn non-orthogonal states into orthogonal ones, which the review says an eavesdropper could exploit against the two-state protocol in particular.",
        "What the letter did not supply was a security proof against general attacks. That needed the entanglement-distillation methods later developed for BB84, adapted to B92’s lack of symmetry.",
      ],
    },
    {
      heading: "Two ways for Bob to measure, and the Ivanovic–Dieks–Peres limit",
      body: [
        "Write the two signal states as linear polarisations an angle φ apart, so their overlap is s = cos φ. Anthony Chefles’s review of state discrimination gives the two benchmarks. A measurement that must always answer is wrong at least a fraction P_E = [1 − √(1 − s²)]/2 of the time (Helstrom’s bound, equal priors). A measurement that may never be wrong must sometimes answer “don’t know”, and the smallest possible probability of that is s, so the best success probability is 1 − s; Chefles credits this to Ivanovic, Dieks and Peres.",
        "Bennett’s polarisation-style receiver uses two ordinary tests chosen at random. Testing “orthogonal to |ψ₁⟩” never fires on |ψ₁⟩ and fires on |ψ₀⟩ with probability 1 − s², so each round is conclusive with probability (1 − s²)/2. The optimal receiver is a three-outcome POVM: E₀ = |ψ₁⊥⟩⟨ψ₁⊥|/(1 + s), E₁ = |ψ₀⊥⟩⟨ψ₀⊥|/(1 + s) and E? = I − E₀ − E₁. For s = 0.8 the inconclusive element has eigenvalues 0 and 2s/(1 + s) = 0.889, so it is positive and the measurement is physical; it is conclusive with probability 0.2 for either state and never wrong.",
        "The table puts the three numbers next to each other, together with the loss at which Eve’s unambiguous measurement explains every detection Bob sees (transmittance 1 − s, derived in the section on Eve’s budget below).",
      ],
      table: {
        caption: "Bob’s conclusive fraction per detected photon, Eve’s best guessing error and the loss that allows a complete unambiguous-discrimination attack, by angle between the two polarisations (computed for this page in NumPy; fibre lengths at 0.2 dB/km are illustrative).",
        headers: ["Angle φ", "Overlap s = cos φ", "Bennett’s two tests, (1 − s²)/2", "Optimal POVM, 1 − s", "Helstrom error", "Loss for complete attack"],
        rows: [
          ["15°", "0.9659", "0.0335", "0.0341", "0.3706", "14.68 dB (73 km)"],
          ["22.5°", "0.9239", "0.0732", "0.0761", "0.3087", "11.18 dB (56 km)"],
          ["30°", "0.8660", "0.1250", "0.1340", "0.2500", "8.73 dB (44 km)"],
          ["36.87°", "0.8000", "0.1800", "0.2000", "0.2000", "6.99 dB (35 km)"],
          ["45°", "0.7071", "0.2500", "0.2929", "0.1464", "5.33 dB (27 km)"],
          ["60°", "0.5000", "0.3750", "0.5000", "0.0670", "3.01 dB (15 km)"],
          ["75°", "0.2588", "0.4665", "0.7412", "0.0170", "1.30 dB (6.5 km)"],
        ],
      },
      after: [
        "Two patterns stand out. Small angles make the key cheap to attack by guessing harder (Helstrom error near 0.37 at 15°) but leave Bob almost no key and give Eve a huge loss budget. Large angles give Bob more key and Eve less room in loss, but the states become nearly orthogonal, so the Helstrom error falls towards zero and a guessing attack causes few errors. The 36.87° row is where the two optimal measurements give the same number, 0.2, which is why it is used as this page’s example: an error-causing attack and a loss-hiding attack start from the same success rate.",
      ],
    },
    {
      heading: "Worked example: overlap 0.8 traced over 10,000 photons",
      body: [
        "Setting: ideal single photons, two polarisations 36.87° apart, Bob using the optimal POVM, 10,000 pulses per run. The honest channel has transmittance η = 0.5, an illustrative 3 dB, about 15 km of fibre at 0.2 dB/km. Detector noise is left out so that every error comes from Eve. Five runs share one seeded random generator.",
        "Run 1, no eavesdropper: about 5,000 photons arrive and a fraction 0.2 of them are conclusive, so about 1,000 key bits, all correct. BB84 on the same channel would sift about 2,500.",
        "Run 2, partial unambiguous attack: Eve wants Bob to see the same 5,000 arrivals. She intercepts a fraction f of pulses, measures them with the same POVM Bob uses, and resends a fresh copy of the state whenever she is conclusive; she passes the rest to Bob through a lossless line. Arrivals are f(1 − s) + (1 − f) = 1 − fs, which equals η when f = (1 − η)/s = 0.625. She then knows a fraction f(1 − s)/η = 0.25 of what Bob receives, with no errors.",
        "Runs 3 and 4, complete attack: at η = 0.2 = 1 − s, f reaches 1 and every arrival is one Eve identified. At η = 0.15 she has more conclusive results than Bob expects and discards a quarter of them.",
        "Run 5, Helstrom intercept-resend on a lossless link: Eve guesses every pulse, wrong with probability 0.2, and resends her guess. A wrong resent state is |ψ₁⟩ when Alice sent |ψ₀⟩, and Bob’s POVM then answers 1 whenever it answers at all, so the error rate in the key equals Eve’s guessing error, 20% expected.",
      ],
      table: {
        caption: "Trace of the five runs: expected values from the formulas in the text and one seeded simulation of 10,000 pulses each (computed for this page; illustrative parameters).",
        headers: ["Run", "What Bob’s channel looks like", "Expected arrivals / key bits", "Simulated arrivals / key bits", "Errors in key (expected, simulated)", "Key bits Eve knows (expected, simulated)"],
        rows: [
          ["1. Honest", "η = 0.5", "5,000 / 1,000", "5,066 / 1,011", "0, 0", "0, 0"],
          ["2. Partial USD, f = 0.625", "η = 0.5", "5,000 / 1,000", "5,087 / 1,012", "0, 0", "250, 259"],
          ["3. Complete USD at the edge", "η = 0.2", "2,000 / 400", "1,972 / 405", "0, 0", "400, 405"],
          ["4. Complete USD, extra loss", "η = 0.15", "1,500 / 300", "1,565 / 342", "0, 0", "300, 342"],
          ["5. Helstrom intercept-resend", "η = 1", "10,000 / 2,000", "10,000 / 2,021", "400, 385", "1,600, 1,636"],
        ],
      },
      code: {
        caption: "b92_sim.py. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. Output as printed is in the last five comment lines.",
        lines: [
          "import numpy as np",
          "s, N = 0.8, 10_000                       # overlap |<psi0|psi1>|, pulses sent",
          "pe = (1 - np.sqrt(1 - s**2)) / 2         # Helstrom guessing error = 0.2",
          "r = np.random.default_rng(27122026)    # one generator for all runs",
          "def run(eta, eve):",
          "    a = r.integers(0, 2, N)",
          "    sent, known = a.copy(), np.zeros(N, bool)",
          "    arrive = r.random(N) < eta           # honest channel",
          "    if eve == 'usd':                     # USD on fraction f, rest sent losslessly",
          "        f = min(1.0, (1 - eta) / s); hit = r.random(N) < f",
          "        known = hit & (r.random(N) < 1 - s); arrive = (~hit) | known",
          "        if f == 1.0: arrive = known & (r.random(N) < eta / (1 - s))",
          "    if eve == 'helstrom':                # guess every pulse, resend the guess",
          "        sent = np.where(r.random(N) < pe, 1 - a, a); known[:] = True",
          "    key = arrive & (r.random(N) < 1 - s)  # Bob’s optimal (IDP) POVM",
          "    err = key & (sent != a)",
          "    print(f'{eve:8s} eta={eta:4.2f} arrive={arrive.sum():5d} key={key.sum():4d} '",
          "          f'errors={err.sum():3d} eve_knows={(key & known & ~err).sum():4d}')",
          "for eta, eve in [(.5, 'none'), (.5, 'usd'), (.2, 'usd'), (.15, 'usd'), (1., 'helstrom')]:",
          "    run(eta, eve)",
          "# none     eta=0.50 arrive= 5066 key=1011 errors=  0 eve_knows=   0",
          "# usd      eta=0.50 arrive= 5087 key=1012 errors=  0 eve_knows= 259",
          "# usd      eta=0.20 arrive= 1972 key= 405 errors=  0 eve_knows= 405",
          "# usd      eta=0.15 arrive= 1565 key= 342 errors=  0 eve_knows= 342",
          "# helstrom eta=1.00 arrive=10000 key=2021 errors=385 eve_knows=1636",
        ],
      },
      after: [
        "Reading the trace: runs 1 and 2 are indistinguishable to Alice and Bob on every statistic they can check, arrival count, conclusive count and error count, yet in run 2 Eve holds about a quarter of the key. Runs 3 and 4 are worse: Bob’s statistics are again exactly what an honest lossy channel gives, and Eve holds all of it. Only the noisy attack in run 5 shows up, with 385 errors in 2,021 bits, 19.0%. A protocol that defends only against errors therefore defends against the wrong attack.",
        "All five runs draw from one seeded generator. The scatter, such as 342 key bits where 300 are expected in run 4, about two standard deviations high, is ordinary sampling noise at this size.",
      ],
    },
    {
      heading: "Eve’s loss budget: how much key leaks before transmittance reaches 1 − s",
      body: [
        "The partial attack in run 2 generalises. Suppose the honest channel has transmittance η and Eve can replace it with a lossless one, which is the standard worst-case assumption in QKD because loss cannot be told apart from interception. If η > 1 − s, attacking a fraction f = (1 − η)/s of pulses keeps Bob’s arrival rate at η, and Eve’s share of the raw key is (1 − η)(1 − s)/(sη), with no errors. At η = 1 − s the share reaches 1. Below that she must discard some of her own conclusive results to avoid giving Bob too many.",
        "This is one simple attack family, not the optimum: it shows what Eve can learn with no errors at all, not the most she could learn while causing a few. It also treats Bob’s own detector as trusted. If the analysis must allow Eve to exploit Bob’s detector inefficiency as well, the relevant η is the total detection probability, which makes the budget larger.",
        "Tamaki and Lütkenhaus reach the same boundary inside their proof. With signals written as |φ_j⟩ = β|0_x⟩ + (−1)^j α|1_x⟩, so that the overlap is β² − α², they state that Eve can induce phase errors without bit errors up to a loss rate of β² − α², the same limit as her optimal unambiguous-discrimination attack. For this page’s s = 0.8 that is α² = 0.1, β² = 0.9 and a loss rate of 0.8, the transmittance of 0.2 found above.",
      ],
      table: {
        caption: "The partial unambiguous-discrimination attack at overlap s = 0.8: fraction of pulses Eve must attack, and her share of the raw key with no errors (computed for this page; fibre lengths at an illustrative 0.2 dB/km).",
        headers: ["Transmittance η", "Loss", "Fibre length", "Fraction attacked f", "Eve’s share of raw key"],
        rows: [
          ["1.0", "0 dB", "0 km", "0", "0%"],
          ["0.8", "0.97 dB", "4.8 km", "0.25", "6.25%"],
          ["0.5", "3.01 dB", "15.1 km", "0.625", "25%"],
          ["0.3", "5.23 dB", "26.1 km", "0.875", "58.3%"],
          ["0.25", "6.02 dB", "30.1 km", "0.9375", "75%"],
          ["0.2", "6.99 dB", "34.9 km", "1", "100%"],
          ["0.1", "10.00 dB", "50.0 km", "1, half her conclusive results discarded", "100%"],
        ],
      },
      after: [
        "The leak starts at any loss, which is why proofs for lossy channels charge it against the key: the privacy amplification step must remove at least Eve’s share, so a 25% share at 3 dB costs at least a quarter of the raw key before noise is even considered. That is the practical meaning of the shrinking thresholds reported in the next section.",
      ],
    },
    {
      heading: "From filtering to key length: the 2003–2004 proofs and what their thresholds mean",
      body: [
        "Kiyoshi Tamaki, Masato Koashi and Nobuyuki Imoto’s 2003 proof in Physical Review Letters treats B92 as an entanglement distillation protocol that starts with a local filtering step: Bob’s inconclusive outcome corresponds to a failed filter, and the conclusive rounds are the filtered pairs. Filtering makes bit errors and phase errors correlated, so the phase errors, which measure Eve’s possible information, can be bounded from the observed bit errors using measurements in non-orthogonal directions; the paper uses a random permutation of check and data pairs and a quantum extension of classical sampling for the statistics. The key length is n_key = n_fil[1 − h(n_bit/n_fil) − h(n̄_ph/n_fil)], valid while the phase-error estimate stays at or below half.",
        "For a depolarising channel they report a positive key rate up to p ≈ 0.034 with the overlap optimised, against p ≈ 0.165 for BB84 with one-way post-processing. They also state the trade-off that makes the overlap a design choice: smaller non-orthogonality worsens the phase-error estimate, larger non-orthogonality makes the signals more vulnerable to noise. The paper notes that modifying BB84 proofs for B92 is not trivial because B92 lacks their symmetries, except at |⟨φ₀|φ₁⟩|² = 1/2, which earlier work had handled.",
        "Tamaki and Norbert Lütkenhaus added loss in 2004 (Physical Review A 69, 032316). Their assumptions are explicit: a perfect single-photon source at Alice, and at Bob a perfect polarisation measurement and a detector that tells a single photon from vacuum and from several photons, modelled as a non-demolition projection onto the one-photon space followed by filtering and a Z-basis measurement. They report secure operation up to p ≈ 0.034 with no loss, about 0.023 at loss rate L = 0.2 and about 0.012 at L = 0.5, and set these against p ≈ 0.165 (11% bit errors) for BB84 and p ≈ 0.1905 (12.7%) for the six-state protocol. The optimal overlap is shown graphically and not given as a number.",
        "Those p values are depolarising parameters, not observed error rates. Reading p the way the BB84 and six-state comparisons do, as a channel ρ → (1 − p)ρ + (p/3)(XρX + YρY + ZρZ), the BB84 bit error rate is 2p/3, which reproduces 11% and 12.7%. For B92 the same channel gives Bob’s conclusive results an error rate that depends on the overlap. The table converts each reported threshold at four overlaps. Because the threshold is reported for the optimal overlap, each entry is an upper limit on the tolerable error rate at that overlap.",
      ],
      table: {
        caption: "Observed bit error rate in B92’s conclusive results that corresponds to each reported depolarising threshold, for four overlaps (thresholds reported by Tamaki, Koashi and Imoto 2003 and Tamaki and Lütkenhaus 2004; conversion computed for this page under the depolarising model in the text).",
        headers: ["Reported condition", "Threshold p", "s = 0.5", "s = 0.707", "s = 0.8", "s = 0.9"],
        rows: [
          ["No loss, optimised overlap", "0.034", "≤ 3.0%", "≤ 4.3%", "≤ 5.8%", "≤ 10.0%"],
          ["Loss rate 0.2", "0.023", "≤ 2.0%", "≤ 3.0%", "≤ 4.0%", "≤ 7.1%"],
          ["Loss rate 0.5", "0.012", "insecure (loss ≥ s)", "≤ 1.6%", "≤ 2.2%", "≤ 3.9%"],
        ],
      },
      after: [
        "The conversion is a reading aid, not a substitute for running the proof at a given overlap: the true threshold at a non-optimal overlap is lower than the entry. What the table does show is the scale. A B92 link with a 4–5% error rate, a common level in early experiments, is at or beyond the edge of what these single-photon proofs allow even with no loss, whereas BB84 at 4.5% still keeps 1 − 2h(0.045) ≈ 47% of its sifted bits (computed for this page).",
      ],
    },
    {
      heading: "Weak pulses, the bright reference and Koashi’s 2004 proof",
      body: [
        "In a phase-encoded version of the kind Bennett described, the dim pulse can be modelled as a coherent state |α⟩ or |−α⟩ with mean photon number μ = |α|², with the bright pulse as the phase reference. A standard coherent-state identity gives the overlap |⟨α|−α⟩| = e^(−2μ), so μ = 0.1116 reproduces this page’s s = 0.8. The table lists the overlap, the unambiguous-discrimination success 1 − e^(−2μ), and the photon-number probabilities for a few values of μ.",
      ],
      table: {
        caption: "Weak coherent pulses |α⟩ and |−α⟩: overlap, unambiguous-discrimination success and photon-number statistics against mean photon number μ (computed for this page).",
        headers: ["μ", "Overlap e^(−2μ)", "USD success 1 − e^(−2μ)", "P(n ≥ 1)", "P(n ≥ 2)"],
        rows: [
          ["0.05", "0.9048", "0.0952", "0.0488", "0.00121"],
          ["0.10", "0.8187", "0.1813", "0.0952", "0.00468"],
          ["0.1116", "0.8000", "0.2000", "0.1056", "0.00578"],
          ["0.20", "0.6703", "0.3297", "0.1813", "0.01752"],
          ["0.50", "0.3679", "0.6321", "0.3935", "0.09020"],
        ],
      },
      after: [
        "The USD success is about twice the probability that the pulse holds any photon at all. That is not a contradiction: the states differ in the sign of their odd photon-number terms, and a measurement that interferes the dim pulse with a phase reference can read that sign. Since Bennett’s reference travels in the same channel, Eve has it too. What she cannot do, if Bob monitors the bright pulse, is suppress her failures: removing the dim pulse leaves vacuum where interference with the reference was expected, which the Gisin review notes would cause errors.",
        "Masato Koashi turned that intuition into a theorem in 2004 (Physical Review Letters, arXiv:quant-ph/0403131). His abstract states unconditional security for a protocol in which the bit is encoded in the phase of a weak coherent pulse relative to a strong reference pulse, and that the achievable key rate falls only linearly with channel transmission, unlike weak-pulse schemes treated as approximate single-photon sources. Linear scaling is the behaviour decoy-state BB84 later achieved by a different route; for single-photon B92 without a reference, the previous section shows there is no positive rate at all below transmittance 1 − s.",
      ],
    },
    {
      heading: "What has been built: Los Alamos free-space links and a heralded-photon test in Bengaluru",
      body: [
        "Three B92 experiments were opened for this page. All reported raw or sifted keys; none reported a privacy-amplified secret key, and each states its own security assumptions. The values below are the authors’ reported figures.",
      ],
      table: {
        caption: "B92 experiments with the authors’ reported values (not reproduced by QuantumAtlas).",
        headers: ["Year", "Group", "Source and wavelength", "Channel", "Reported error rate", "Reported rate", "What the paper says was not done"],
        rows: [
          ["1998", "Buttler, Hughes, Kwiat and colleagues, Los Alamos (Phys. Rev. Lett. 81, 3283)", "Dim pulses at 772 nm, down to about 0.1 photons per pulse, 20 kHz pulse rate", "950 m outdoor free-space path at night (also 240 m and 500 m)", "About 1.5% at 950 m (about 0.7% at 240 m)", "About 50 Hz of detected bits", "Privacy amplification not implemented"],
          ["2000", "Buttler, Hughes, Lamoreaux and colleagues, Los Alamos (arXiv:quant-ph/0001088)", "Dim pulses filtered to 773 ± 0.5 nm, mean photon numbers about 0.2, 0.35 and 0.5", "About 1.6 km point-to-point path in full daylight, 13 August 1999", "5.3% average over all key material", "About 5.4, 12.2 and 17 kHz raw; estimated secret yield about 0.4% of transmitted bits at μ ≈ 0.4", "Privacy amplification not implemented; Eve restricted to intercept-resend and beam-splitting attacks"],
          ["2019", "Chatterjee, Joarder, Chatterjee, Sanders and Sinha, Raman Research Institute, Bengaluru (arXiv:1912.10061)", "Heralded photons at 810 nm from SPDC in ppKTP pumped at 405 nm; V and D states (45° apart)", "2 m free space in the laboratory, day and night", "4.79 ± 0.01%", "51.0 ± 0.5 kbit/s sifted key including error bits; qkdSim simulation 52.83 ± 0.36 kbit/s", "No secret-key rate after error correction and privacy amplification; no eavesdropper in the simulation"],
        ],
      },
      after: [
        "The 1998 paper describes its system as a simple one based on B92 and notes that it could be modified to run BB84. It considers an opaque attack in which Eve measures in Bob’s basis and resends dim pulses, which the authors expect to show up as an increase in dual-fire events in their two-detector receiver, and a beam-splitting attack, from which Eve would learn about 3 bits per 250 key bits at 0.1 photons per pulse in their analysis. The 2000 paper recommends BB84 and single-photon sources against more sophisticated attacks.",
        "The Bengaluru paper compares its 4.79% error rate with a 4.8% threshold taken from one of its references. For the 45° overlap it used, the table in the proofs section gives at most 4.3% for the loss-free Tamaki–Koashi–Imoto cutoff under this page’s depolarising model, so the two thresholds rest on different assumptions; the paper’s figures are best read as performance of the source, receiver and simulator, which is how its authors present them.",
      ],
    },
    {
      heading: "SARG04: the two-state idea moved onto BB84 hardware",
      body: [
        "Valerio Scarani, Antonio Acín, Grégoire Ribordy and Nicolas Gisin proposed in 2004 a protocol that uses BB84’s four states |±x⟩ and |±z⟩ and BB84’s two measurements, but codes the bit in the basis (|±x⟩ for 0, |±z⟩ for 1) and replaces the basis announcement with an announcement of a pair {|ωx⟩, |ω′z⟩} containing the state sent. Within each pair the overlap is 1/√2, and Bob keeps a bit only when his result rules one member out, which happens for a quarter of the raw list, compared with half in BB84. The authors write that the protocol can be seen as a modified B92 in which Alice chooses randomly among four sets of non-orthogonal states, and that in a single-photon implementation it is at least as secure as B92 in the sense of unconditional proofs.",
        "The point of the change is weak laser pulses. In the authors’ model, an eavesdropper needs three-photon pulses to get full information by unambiguous discrimination, rather than the two-photon pulses that suffice against BB84. With their parameters the critical attenuation moves from about 13 dB for BB84 at μ = 0.1 to 25.6 dB at μ = 0.2, which they describe as shifting the limit from about 50 km to about 100 km at 0.25 dB/km.",
        "The connection runs both ways. B92’s weakness is that unambiguous discrimination plus loss beats it; SARG04 turns the same discrimination into Bob’s sifting rule and makes Eve’s version of it costlier by requiring more photons per pulse. Decoy states later became the more common answer to photon-number splitting on BB84 hardware, as the BB84 page describes.",
      ],
    },
    {
      heading: "Open questions, and how to read a B92 claim",
      body: [
        "B92 is a settled protocol in the sense that its ideal behaviour is well understood. The open points are practical, and most of them are about how assumptions in the proofs meet real devices.",
      ],
      bullets: [
        "Which security model? A claim that B92 is secure should say whether it assumes single photons with photon-number-resolving detection (Tamaki–Lütkenhaus), a strong monitored reference (Koashi), or only restricted attacks such as intercept-resend and beam splitting (the Los Alamos analyses).",
        "Overlap and loss together: ask for the overlap s and the total transmittance. If transmittance is at or below 1 − s and there is no reference monitoring, no key is secure, whatever the error rate.",
        "Raw, sifted or secret: a rate quoted before privacy amplification is not a key rate in the security sense. All three experiments in the table above report raw or sifted rates.",
        "Error rate against the right threshold: B92’s tolerable error rate is a few percent and depends on the overlap, not the 11% often quoted for BB84.",
        "Finite-size effects: the 2003–2004 proofs are asymptotic in the number of rounds as used here; the sampling margins that dominate finite BB84 runs (worked on the BB84 page) would cut further into B92’s smaller conclusive fraction.",
        "Device side channels: polarisation-dependent loss, detector efficiency mismatch and detector control attacks apply to B92 receivers as to any prepare-and-measure system; measurement-device-independent designs remove the detector part for other protocols.",
      ],
      after: [
        "A good B92 headline therefore names four things: the states and their overlap, the source (single photon, heralded or weak pulse with reference), the channel loss, and whether the reported number survived privacy amplification under a stated proof.",
      ],
    },
  ],
  refs: [
    { title: "Quantum cryptography using any two nonorthogonal states", url: "https://research.ibm.com/publications/quantum-cryptography-using-any-two-nonorthogonal-states", publisher: "IBM Research publication record; C. H. Bennett, Physical Review Letters (1992)", note: "Opened 27 December 2026. Checked the single author, the journal and publication date 25 May 1992, and the abstract: earlier schemes used four non-orthogonal single-photon or low-intensity states or entangled two-photon states, any two non-orthogonal states suffice in principle, and a practical interferometric realisation with low-intensity coherent light pulses is described." },
    { title: "Quantum Cryptography (review, full text)", url: "https://arxiv.org/pdf/quant-ph/0101098", publisher: "N. Gisin, G. Ribordy, W. Tittel, H. Zbinden, arXiv:quant-ph/0101098 (Reviews of Modern Physics 74, 145, 2002; DOI 10.1103/RevModPhys.74.145)", note: "Opened 27 December 2026. Full PDF and abstract page. Checked section II.D.1 on the two-state protocol: Bennett’s 1992 observation, unambiguous discrimination at the cost of losses (Ivanovic 1987, Peres 1988; experiments by Huttner et al. 1996 and Clarke et al. 2000), the need to monitor attenuation, the bright-plus-dim-pulse implementation with monitored bright pulses, and Huttner et al. 1995 extending it to four states; and section III.B.2 on polarisation-dependent loss making non-orthogonal states orthogonal." },
    { title: "Quantum State Discrimination (review, full text)", url: "https://arxiv.org/pdf/quant-ph/0010114", publisher: "A. Chefles, arXiv:quant-ph/0010114", note: "Opened 27 December 2026. Full PDF. Checked the Helstrom minimum error probability for equal priors, [1 − (1 − |⟨ψ+|ψ−⟩|²)^½]/2 (section II.B), and the Ivanovic–Dieks–Peres result that the minimum inconclusive probability is |⟨ψ+|ψ−⟩|, so the maximum unambiguous success is 1 − |⟨ψ+|ψ−⟩| (section III.A, equation 3.5)." },
    { title: "Unconditionally Secure Key Distribution Based on Two Nonorthogonal States (full text)", url: "https://arxiv.org/pdf/quant-ph/0212162", publisher: "K. Tamaki, M. Koashi, N. Imoto, arXiv:quant-ph/0212162 (Physical Review Letters 90, 167904, 2003; DOI 10.1103/PhysRevLett.90.167904)", note: "Opened 27 December 2026. Full PDF and abstract page. Checked the state parametrisation β|0_x⟩ + (−1)^j α|1_x⟩, the reduction to an entanglement distillation protocol with local filtering, phase errors bounded from bit errors, the key length n_fil[1 − h(n_bit/n_fil) − h(n̄_ph/n_fil)], security up to depolarising p ≈ 0.034 against 0.165 for BB84, the overlap trade-off, and the remark that BB84 proofs need nontrivial changes except at overlap squared 1/2." },
    { title: "Unconditional Security of the Bennett 1992 quantum key-distribution over lossy and noisy channel (full text)", url: "https://arxiv.org/pdf/quant-ph/0308048", publisher: "K. Tamaki, N. Lütkenhaus, arXiv:quant-ph/0308048 (Physical Review A 69, 032316, 2004; DOI 10.1103/PhysRevA.69.032316)", note: "Opened 27 December 2026. Full PDF and abstract page. Checked the assumptions (perfect single-photon source, perfect polarisation measurement, detector distinguishing one photon from vacuum and multi-photon states, QND projection then filtering), thresholds p ≈ 0.034 at no loss, 0.023 at L = 0.2 and 0.012 at L = 0.5, the comparison with BB84 (0.165, 11%) and six-state (0.1905, 12.7%), the loss boundary β² − α² matching the optimal unambiguous-discrimination attack, and that the optimal overlap is given only in a figure." },
    { title: "Unconditional security of coherent-state quantum key distribution with strong phase-reference pulse", url: "https://arxiv.org/abs/quant-ph/0403131", publisher: "M. Koashi, arXiv:quant-ph/0403131 (Physical Review Letters, DOI 10.1103/PhysRevLett.93.120501, 2004)", note: "Opened 27 December 2026. Abstract page. Checked the claims of unconditional security for a protocol encoding the bit in the phase of a weak coherent pulse relative to a strong reference pulse, and of a key rate that falls only linearly with channel transmission, unlike schemes using weak pulses as approximate single-photon sources." },
    { title: "Quantum cryptography protocols robust against photon number splitting attacks for weak laser pulses implementations (full text)", url: "https://arxiv.org/pdf/quant-ph/0211131", publisher: "V. Scarani, A. Acín, G. Ribordy, N. Gisin, arXiv:quant-ph/0211131 (Physical Review Letters 92, 057901, 2004; DOI 10.1103/PhysRevLett.92.057901)", note: "Opened 27 December 2026. Full PDF and abstract page. Checked the four states with bit coded in the basis, the announcement of a pair with overlap 1/√2, 1/4 of the raw list kept against 1/2 for BB84, the description as a modified B92 with four sets of non-orthogonal states, at least as secure as B92 for single photons, Eve needing three-photon pulses, and the critical attenuation 13 dB (μ = 0.1, BB84) against 25.6 dB (μ = 0.2), about 50 km to about 100 km." },
    { title: "Practical free-space quantum key distribution over 1 km (full text)", url: "https://arxiv.org/pdf/quant-ph/9805071", publisher: "W. T. Buttler, R. J. Hughes, P. G. Kwiat, S. K. Lamoreaux, G. G. Luther, G. L. Morgan, J. E. Nordholt, C. G. Peterson, C. M. Simmons, arXiv:quant-ph/9805071 (Physical Review Letters 81, 3283, 1998; DOI 10.1103/PhysRevLett.81.3283)", note: "Opened 27 December 2026. Full PDF and abstract page. Checked the B92 protocol choice, 772 nm, 240 m, 500 m and 950 m night-time paths, bit error rates about 0.7% and 1.5%, about 50 Hz at 20 kHz and about 0.1 photons per pulse, privacy amplification not implemented, the opaque-attack dual-fire argument and the beam-splitting estimate of about 3 bits per 250." },
    { title: "Daylight quantum key distribution over 1.6 km (full text)", url: "https://web3.arxiv.org/pdf/quant-ph/0001088", publisher: "W. T. Buttler, R. J. Hughes, S. K. Lamoreaux, G. L. Morgan, J. E. Nordholt, C. G. Peterson, arXiv:quant-ph/0001088 (2000)", note: "Opened 27 December 2026. Full PDF. Checked the B92 protocol with no active polarisation switching, 773 ± 0.5 nm, about 1.6 km in full daylight on 13 August 1999, average bit error rate 5.3%, raw rates about 5.4, 12.2 and 17 kHz at mean photon numbers 0.2, 0.35 and 0.5, estimated secret yield about 0.4% of transmitted bits at about 0.4, privacy amplification not implemented, and the restriction to intercept-resend and beam-splitting attacks." },
    { title: "qkdSim: an experimenter’s simulation toolkit for QKD with imperfections, and its performance analysis with a demonstration of the B92 protocol using heralded photons (full text)", url: "https://arxiv.org/pdf/1912.10061", publisher: "R. Chatterjee, K. Joarder, S. Chatterjee, B. C. Sanders, U. Sinha, arXiv:1912.10061 (2019)", note: "Opened 27 December 2026. Full PDF. Checked the Raman Research Institute affiliation, the heralded SPDC source (405 nm pump, 810 nm photons, ppKTP), V and D encoding with passive beam-splitter measurement, 2 m free-space path, 51.0 ± 0.5 kbit/s sifted key including error bits, QBER 4.79 ± 0.01%, qkdSim value 52.83 ± 0.36 kbit/s, the cited 4.8% threshold, and that no eavesdropping was simulated." },
  ],
};
