import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const decoyState: DictionaryTerm = {
  slug: "decoy-state",
  term: "Decoy State",
  shortDefinition: "A technique for quantum key distribution with weak laser pulses: the sender randomly varies the pulse intensity, so an eavesdropper cannot tell test pulses from key pulses. Comparing detection rates across intensities reveals how the single-photon pulses behaved, which closes the photon-number-splitting attack and lets practical QKD run to well over 100 km.",
  category: "Cryptography & Communication",
  definition: "BB84 was designed for single photons, but practical systems use a heavily dimmed laser. The number of photons in each pulse then follows a Poisson distribution: with a mean of 0.5 photons, about 61% of pulses are empty, 30% hold one photon and 9% hold two or more. A pulse with two photons is a gift to an eavesdropper. In the photon-number-splitting attack, Eve counts the photons without disturbing their polarisation, blocks many single-photon pulses, splits off one photon from each multi-photon pulse and keeps it until the bases are announced. She then knows those bits perfectly and causes no errors. Over a lossy line she can hide her blocking inside the expected loss. The decoy-state idea, proposed by Won-Young Hwang in 2003 and turned into a practical method by Hoi-Kwong Lo, Xiongfeng Ma and Kai Chen in 2005, defeats this. Alice sends pulses with a few different mean photon numbers, chosen at random. Eve's attack can depend only on how many photons a pulse contains, not on which intensity setting produced it. So the yield of n-photon pulses must be the same for signal and decoy pulses, and by measuring how the detection rate changes with intensity, Alice and Bob can estimate the yield and error rate of the single-photon pulses alone. The key is then extracted only from the single-photon contribution.",
  technicalDefinition: "Alice emits phase-randomised coherent states of intensity μ, which are mixtures of Fock states with Poisson weights e^{−μ}μⁿ/n!. Let Y_n be the yield (detection probability given n photons sent) and e_n the error rate of n-photon states; neither depends on μ. The observed gain and error are Q_μ = Σ_n Y_n e^{−μ}μⁿ/n! and Q_μE_μ = Σ_n e_nY_n e^{−μ}μⁿ/n!. Using several values of μ (in the practical two-decoy method, a vacuum decoy and one weak decoy), Alice and Bob bound Y₁ from below and e₁ from above. Lo, Ma and Chen (arXiv:quant-ph/0411004, Eq. 11) give the key rate S ≥ q{−Q_μ f(E_μ) H₂(E_μ) + Q₁[1 − H₂(e₁)]}, where Q₁ = Y₁ μ e^{−μ} is the single-photon gain, H₂ is the binary entropy, f(e) ≥ 1 is the error-correction inefficiency and q is the sifting factor (1/2 for standard BB84). In the earlier GLLP analysis without decoys, all multi-photon pulses had to be assumed insecure, which limits μ to roughly the channel transmittance and gives much shorter distances.",
  analogy: "A shop suspects a cashier of skimming large notes. The manager slips marked test notes of every size into the till at random. The cashier cannot tell test notes from real ones, so whatever he does to the real ones shows up on the test ones, and the manager learns exactly how each denomination is treated.",
  useCases: [
    "Making BB84 with attenuated lasers secure against photon-number-splitting attacks",
    "Long-distance fibre QKD over 100 km and beyond",
    "Satellite-to-ground QKD, such as the Micius experiment, which used decoy-state BB84",
    "A building block in measurement-device-independent and twin-field QKD protocols",
  ],
  relatedTerms: [
    { slug: "bb84-protocol", term: "BB84 Protocol" },
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "single-photon-source", term: "Single-Photon Source" },
    { slug: "single-photon-detector", term: "Single-Photon Detector" },
    { slug: "mdi-qkd", term: "MDI-QKD" },
    { slug: "satellite-qkd", term: "Satellite QKD" },
  ],
  misconceptions: [
    "Decoy pulses are not discarded noise. They are ordinary pulses at a different brightness, and their detection statistics are used to estimate parameters; in some protocols they also contribute key.",
    "Decoy states do not need a single-photon source. Their whole point is to make a weak laser almost as good as an ideal single-photon source.",
    "Decoy states do not fix detector attacks. They address the source side; detector side channels are addressed by measurement-device-independent QKD.",
    "More intensity is not always better. Lo, Ma and Chen found the optimal mean photon number for the GYS experiment to be of order 1, roughly 0.5, far higher than the 0.1 commonly used before, but still below 1.",
  ],
  comparison: [
    "Decoy-state BB84 vs GLLP without decoys: GLLP assumes all multi-photon detections are insecure, so μ must be kept tiny; decoys measure the single-photon contribution directly.",
    "Decoy states vs a true single-photon source: an ideal single-photon source has no multi-photon pulses; decoy states reach similar security with cheap lasers by estimation instead.",
    "Decoy-state BB84 vs MDI-QKD: decoys protect against source imperfections; MDI-QKD also removes all detector side channels, and it uses decoy states itself.",
    "Infinite decoys vs two decoys: the asymptotic analysis assumes Y₁ and e₁ are known exactly; the practical vacuum plus weak decoy method of Ma, Qi, Zhao and Lo (arXiv:quant-ph/0503005) gets close to that bound.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Idea proposed", value: "Hwang, arXiv:quant-ph/0211153 (2003)" },
    { label: "Practical security analysis", value: "Lo, Ma and Chen, arXiv:quant-ph/0411004 (2005)" },
    { label: "Optimal mean photon number (GYS parameters)", value: "About 0.5 (0.48 with f = 1.22, per Ma et al.)" },
    { label: "Reach with GYS parameters", value: "Over 140 km with decoys vs about 30 km without, per Lo–Ma–Chen" },
    { label: "Practical method", value: "Two decoys: vacuum plus one weak decoy (Ma, Qi, Zhao, Lo, arXiv:quant-ph/0503005)" },
  ],
  article: [
    {
      h: "The problem: multi-photon pulses",
      p: [
        "A phase-randomised laser pulse with mean photon number μ contains n photons with probability e^{−μ}μⁿ/n!. Hwang's 2003 paper (arXiv:quant-ph/0211153) describes the photon-number-splitting attack in plain terms: Eve measures the number of photons in each pulse; when it is one, she blocks it; when it is more than one, she splits the photons, keeps one and sends the rest to Bob over a lossless line. Bob sees a detection rate that looks like ordinary channel loss, and the polarisation of what he receives is untouched, so the error rate does not rise.",
        "Before decoy states, the safe response was to assume every multi-photon detection was compromised. This is the GLLP analysis. If the line transmits a fraction η of photons, Eve could in principle make all of Bob's detections come from multi-photon pulses once the multi-photon probability exceeds Bob's detection rate. QuantumAtlas reading of the GLLP formula: this forces μ down roughly in proportion to η, so the key rate falls roughly as η² rather than η, and the distance is short. Lo, Ma and Chen found that with the parameters of the GYS experiment the prior method was secure only to about 30 km.",
        "Hwang's insight was to add decoy pulses with a different mean photon number. Since Eve sees only photon numbers, she must treat a two-photon pulse from the decoy setting exactly as she treats a two-photon pulse from the signal setting. Any extra transmission she grants multi-photon pulses therefore shows up as a mismatch between the gains Alice and Bob measure at different intensities.",
      ],
      table: {
        head: ["Photon number n", "Probability at μ = 0.1", "Probability at μ = 0.5"],
        rows: [
          ["0", "0.905", "0.607"],
          ["1", "0.0905", "0.303"],
          ["2", "0.0045", "0.0758"],
          ["≥ 3", "0.00015", "0.0144"],
          ["Multi-photon share of non-empty pulses", "4.9%", "23%"],
        ],
        caption: "QuantumAtlas calculation from the Poisson distribution.",
      },
    },
    {
      h: "The key rate formula",
      p: [
        "Lo, Ma and Chen write the secure key rate per pulse as S ≥ q{−Q_μ f(E_μ) H₂(E_μ) + Q₁[1 − H₂(e₁)]}. The first term is the cost of error correction on all detected pulses: Q_μ is the overall gain, E_μ the overall error rate and f(E_μ) the inefficiency of the error-correcting code. The second term is the secret information carried by single-photon pulses: Q₁ is the gain from single-photon pulses and 1 − H₂(e₁) the privacy-amplified fraction.",
        "Without decoys, Q₁ and e₁ are not measured; they must be bounded pessimistically. With decoys, they are estimated. The paper's Figure 1, computed with GYS parameters, shows decoy-state BB84 secure to over 140 km, against about 30 km with the prior method, and an upper limit of 208 km where e₁ reaches 1/4 and an intercept-resend attack breaks the protocol.",
        "Ma, Qi, Zhao and Lo (arXiv:quant-ph/0503005) list the GYS parameters: wavelength 1,550 nm, fibre loss 0.21 dB/km, detector error 3.3%, background yield Y₀ = 1.7 × 10⁻⁶, Bob's transmittance and detector efficiency η_Bob = 0.045 and a 2 MHz pulse rate. They model the channel as η = 10^{−αl/10} η_Bob, the n-photon yield as Y_n ≈ Y₀ + 1 − (1 − η)ⁿ, and report an optimal μ of 0.48 when f = 1.22. These are the inputs used in the worked examples below.",
      ],
      formula: [
        "Q_μ = Y₀ + 1 − e^{−ημ},   Q₁ = (Y₀ + η) μ e^{−μ}",
        "E_μ Q_μ = ½Y₀ + e_det(1 − e^{−ημ}),   e₁ = (½Y₀ + e_det η)/(Y₀ + η)",
        "S ≥ q{−Q_μ f(E_μ) H₂(E_μ) + Q₁[1 − H₂(e₁)]}",
      ],
    },
    {
      h: "From theory to deployment",
      p: [
        "The method needs nothing more than an intensity modulator that sets each pulse to one of a few values at random. That is why it spread quickly: Lo, Ma and Chen describe it as a way to make most existing experiments secure using essentially the same hardware.",
        "The practical version uses two decoys: a vacuum pulse, which measures the background Y₀ directly, and a weak decoy with mean photon number well below μ. Ma et al. show this gets close to the infinite-decoy bound. Finite-size effects, from estimating Y₁ and e₁ with a finite number of pulses, reduce the rate further and are part of every modern security proof.",
        "Decoy states are now standard in long-distance QKD. The Micius satellite experiment (Liao et al., arXiv:1707.00542) states that it implemented decoy-state QKD from orbit, and measurement-device-independent QKD (Lo, Curty and Qi, arXiv:1109.1473) assumes decoy-state sources at both ends.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Key rate with GYS parameters",
      setup: "QuantumAtlas simulation of Lo–Ma–Chen Eq. 11 with the GYS parameters from Ma et al. (α = 0.21 dB/km, e_det = 3.3%, Y₀ = 1.7 × 10⁻⁶, η_Bob = 0.045), μ = 0.48, f = 1.22, q = 1/2, and Y₁, e₁ assumed known exactly (infinite decoys).",
      steps: [
        "At 0 km: η = 0.045, Q_μ = 0.0214, Q₁ = 0.0134, e₁ = 3.3%, S = 2.6 × 10⁻³ bits per pulse, about 5,100 bit/s at 2 MHz.",
        "At 50 km: η = 4.0 × 10⁻³, S = 2.2 × 10⁻⁴, about 445 bit/s.",
        "At 100 km: η = 3.6 × 10⁻⁴, E_μ = 3.8%, S = 1.7 × 10⁻⁵, about 34 bit/s.",
        "At 140 km: E_μ has risen to 6.3% as background counts take over; S = 2.5 × 10⁻⁷, about 0.5 bit/s.",
        "The rate turns negative at about 142 km in this model.",
      ],
      result: "The simulated cut-off of 142 km agrees with the paper's 'over 140 km'. Between 0 and 100 km the rate falls by a factor of about 150, close to the 21 dB fibre loss (a factor of 126). QuantumAtlas simulation.",
    },
    {
      title: "The same link without decoys",
      setup: "QuantumAtlas simulation of the GLLP formula (Lo–Ma–Chen Eq. 12): S ≥ q Q_μ{−f H₂(E_μ) + Ω[1 − H₂(E_μ/Ω)]} with 1 − Ω = p_multi/Q_μ and p_multi = 1 − (1 + μ)e^{−μ}. Same GYS parameters; μ is re-optimised at each distance.",
      steps: [
        "At 0 km the best rate is 1.5 × 10⁻⁴ bits per pulse, already 17 times below the decoy-state rate.",
        "At 20 km: 1.9 × 10⁻⁵. At 30 km: 5.1 × 10⁻⁶.",
        "At 40 km: 5.7 × 10⁻⁸, and beyond about 40 km no μ gives a positive rate.",
        "The optimal μ shrinks with distance because the multi-photon probability, about μ²/2, must stay below the gain Q_μ ≈ ημ.",
      ],
      result: "Without decoys the simulated reach is about 40 km; the paper reports about 30 km for its version of the calculation. Either way, decoys more than triple the distance. QuantumAtlas simulation.",
    },
    {
      title: "Why μ = 0.5 and not 0.1",
      setup: "Compare the single-photon gain Q₁ = Y₁ μ e^{−μ} at two intensities. For small η, Y₁ ≈ η, so Q₁ ∝ μ e^{−μ}.",
      steps: [
        "μ = 0.1: μe^{−μ} = 0.0905.",
        "μ = 0.5: μe^{−μ} = 0.303.",
        "μ = 1.0: μe^{−μ} = 0.368, the maximum of the function.",
        "So moving from 0.1 to 0.5 gives 3.3 times more single-photon detections.",
        "Going all the way to μ = 1 adds only 21% more single-photon gain but raises the multi-photon share and the error-correction cost, which is why the optimum lands near 0.5.",
      ],
      result: "Decoys let Alice use pulses about five times brighter than the old recommendation, and almost all the benefit shows up as key. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "At μ = 0.5, what fraction of pulses contain two or more photons?",
      a: "1 − e^{−0.5}(1 + 0.5) = 1 − 0.6065 × 1.5 = 0.090, about 9%.",
    },
    {
      q: "Why can't Eve treat decoy pulses differently from signal pulses?",
      a: "A phase-randomised pulse is a mixture of photon-number states; given that a pulse has n photons, nothing about it reveals which intensity setting produced it. Eve's actions can depend only on n.",
    },
    {
      q: "What does a vacuum decoy measure?",
      a: "The background yield Y₀: detections that occur when Alice sends nothing, from dark counts and stray light.",
    },
    {
      q: "In the GYS simulation, why does E_μ rise from 3.3% to over 6% near 140 km?",
      a: "Signal detections fall with distance while background counts, which are wrong half the time, stay constant. Their share of all detections grows.",
    },
    {
      q: "What is the sifting factor q for standard BB84, and why?",
      a: "1/2, because Alice and Bob pick matching bases only half the time.",
    },
  ],
  tryIt: [
    { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" },
    { label: "Guide: BB84 in real systems", href: "/bb84-quantum-key-lab/bb84-in-real-systems" },
    { label: "Dictionary: coherent state", href: "/dictionary/coherent-state" },
  ],
  sources: [
    {
      label: "Hwang, Quantum key distribution with high loss: toward global secure communication, arXiv:quant-ph/0211153",
      note: "arXiv abstract page and PDF opened 9 December 2026. Original decoy-state proposal and description of the photon-number-splitting attack.",
      href: "https://arxiv.org/abs/quant-ph/0211153",
    },
    {
      label: "Lo, Ma and Chen, Decoy state quantum key distribution, arXiv:quant-ph/0411004",
      note: "arXiv abstract page and PDF opened 9 December 2026. Key rate formulas (Eqs. 11 and 12), 140 km vs 30 km, 208 km limit, optimal μ of about 0.5.",
      href: "https://arxiv.org/abs/quant-ph/0411004",
    },
    {
      label: "Ma, Qi, Zhao and Lo, Practical decoy state for quantum key distribution, arXiv:quant-ph/0503005",
      note: "arXiv abstract page and PDF opened 9 December 2026. Channel and yield model, GYS parameters (Table 1), optimal μ = 0.48 for f = 1.22, two-decoy method.",
      href: "https://arxiv.org/abs/quant-ph/0503005",
    },
    {
      label: "Liao et al., Satellite-to-ground quantum key distribution, arXiv:1707.00542",
      note: "arXiv abstract page and PDF opened 9 December 2026. Decoy-state QKD from the Micius satellite.",
      href: "https://arxiv.org/abs/1707.00542",
    },
    {
      label: "Lo, Curty and Qi, Measurement-device-independent quantum key distribution, arXiv:1109.1473",
      note: "arXiv abstract page and PDF opened 9 December 2026. Use of decoy-state sources in MDI-QKD.",
      href: "https://arxiv.org/abs/1109.1473",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Poisson table, decoy-state and GLLP key-rate simulations with GYS parameters, and the μe^{−μ} comparison, computed with NumPy on 9 December 2026.",
    },
  ],
};
