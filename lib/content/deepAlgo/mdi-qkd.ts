import type { DeepProfile } from "../deepTypes";

export const mdiQkd: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What Lo, Curty and Qi proved, and the single assumption they kept",
      body: [
        "The 2012 paper by Hoi-Kwong Lo, Marcos Curty and Bing Qi makes a narrow, strong claim. Alice and Bob each send phase-randomised weak coherent pulses, prepared in one of the four BB84 polarisation states and at randomly chosen decoy intensities, to a relay Charlie. Charlie performs a Bell-state measurement with linear optics: a 50:50 beam splitter, a polarising beam splitter on each output and four single-photon detectors. Clicks in one horizontal and one vertical detector on opposite outputs project onto the singlet |ψ⁻⟩; clicks on the same output project onto the triplet |ψ⁺⟩. The authors state that identifying these two of the four Bell states is enough for the security proof.",
        "Security is argued without any model of Charlie’s apparatus. Alice’s and Bob’s laboratories are assumed shielded and trusted; Charlie and everything he owns may belong to the eavesdropper, and the paper states that his detection system can be arbitrarily flawed. A detector that is blinded, gated in an unexpected way or replaced by a classical device can only change what Charlie announces, and the announcement is already treated as adversarial in the proof.",
        "The secret key per pulse in the asymptotic limit, with the rectilinear basis used for key and the diagonal basis only for testing, is given by the authors as",
      ],
      bullets: [
        "R = Q¹¹_rect [1 − H(e¹¹_diag)] − Q_rect f(E_rect) H(E_rect)",
        "Q¹¹_rect: gain of rectilinear rounds in which both Alice and Bob sent exactly one photon, Q¹¹ = μ_A μ_B e^(−μ_A − μ_B) Y¹¹ for signal intensities μ_A and μ_B",
        "e¹¹_diag: error rate of single-photon pairs in the diagonal basis, which bounds the eavesdropper’s information (the phase error) on the rectilinear key bits",
        "Q_rect and E_rect: the observed total gain and error rate in the rectilinear basis, summed over all photon numbers",
        "f(E_rect) > 1: error-correction inefficiency, 1.16 in the paper’s simulations; H: binary entropy",
      ],
      after: [
        "Y¹¹ and e¹¹ are not observed directly. The paper’s appendix shows that the standard decoy-state method, applied to both senders, estimates the yields and error rates for each pair of photon numbers, and that a finite number of decoy intensities suffices in practice. In the ideal case of perfect single photons and no noise the formula reduces to R = Q¹¹_rect.",
        "The assumption that stays is near-perfect state preparation. The authors argue that this is a mild price: the sources are attenuated lasers inside the parties’ own labs, which can be checked by random sampling, and imperfect or basis-dependent preparation can be handled with a quantum-coin argument. It is still an assumption, and it is the one that later attacks and analyses of MDI-QKD focus on.",
        "The paper also places the protocol against full device-independent QKD. DI-QKD, the authors write, needs near-unity detection efficiency together with a qubit amplifier or a quantum non-demolition measurement and even then gives about 10⁻¹⁰ bits per pulse at practical distances, while MDI-QKD works with ordinary lasers and low-efficiency detectors.",
      ],
    },
    {
      heading: "Gains and error rates with weak laser pulses: the Ma–Razavi expressions",
      body: [
        "To compute a key rate, one needs Y¹¹, e¹¹, Q_rect and E_rect as functions of the channel. Xiongfeng Ma and Mohsen Razavi (2012) derived closed forms for the original polarisation scheme, for detector dark-count probability p_d per detector per pulse, arm transmittances η_a and η_b (fibre times detector efficiency) and misalignment error e_d. Their expressions, which this page uses, are:",
      ],
      bullets: [
        "Y¹¹ = (1 − p_d)² [η_a η_b / 2 + (2η_a + 2η_b − 3η_a η_b) p_d + 4(1 − η_a)(1 − η_b) p_d²]",
        "e¹¹ Y¹¹ = e₀ Y¹¹ − (e₀ − e_d)(1 − p_d)² η_a η_b / 2, with e₀ = ½",
        "Q_C = 2(1 − p_d)² e^(−μ′/2) [1 − (1 − p_d) e^(−η_a μ_a / 2)] [1 − (1 − p_d) e^(−η_b μ_b / 2)], with μ′ = η_a μ_a + η_b μ_b",
        "Q_E = 2 p_d (1 − p_d)² e^(−μ′/2) [I₀(2x) − (1 − p_d) e^(−μ′/2)], with x = √(η_a μ_a η_b μ_b) / 2 and I₀ the modified Bessel function",
        "Q_rect = Q_C + Q_E and E_rect Q_rect = e_d Q_C + (1 − e_d) Q_E",
      ],
      after: [
        "Each term has a plain reading. Q_C comes from opposite polarisations, which never interfere: Alice’s light reaches only the two H detectors and Bob’s only the two V detectors, and a success needs exactly one of each to click. Q_E comes from equal polarisations, where both pulses land on the same pair of detectors with a random relative phase φ; one detector of that pair can click, but the other polarisation can only fire through a dark count, which is why Q_E carries a factor p_d. Averaging e^(−a cos φ) over φ is what produces the Bessel function I₀.",
        "Both pieces were checked independently for this page before use. The Y¹¹ formula was compared with a direct enumeration of photon arrivals, Hong–Ou–Mandel bunching and dark counts on the four detectors, for three parameter sets; the two agreed to the last printed digit. The Q_E formula was compared with a numerical average over 200,000 values of φ at η_a = 0.02, η_b = 0.03, μ_a = 0.4, μ_b = 0.3, p_d = 10⁻³; both gave 1.8749 × 10⁻⁵. The single-photon yield has the factor ½ that recurs throughout: half of all rectilinear pairs carry opposite bits, and only those can succeed.",
      ],
    },
    {
      heading: "Worked example: a 150 km link traced term by term",
      body: [
        "The example uses parameters chosen for this page, not a real device: standard fibre at 0.2 dB/km with Charlie exactly in the middle, relay detection efficiency 50%, dark-count probability p_d = 10⁻⁷ per detector per pulse, misalignment error e_d = 1%, and f = 1.16. Alice and Bob use the same signal intensity μ, chosen to maximise the key, and infinitely many decoys, so Y¹¹ and e¹¹ are known exactly. Rates are per pulse pair in the key basis; an efficient, biased basis choice makes the sifting loss negligible in the asymptotic limit, so it is left out. These numbers differ deliberately from the 14.5%-efficiency parameters used in the MDI-QKD dictionary entry and the Lo–Curty–Qi paper.",
      ],
      table: {
        caption: "Trace of the asymptotic MDI-QKD key rate at 150 km (QuantumAtlas calculation in NumPy and SciPy, 27 December 2026; illustrative parameters)",
        headers: ["Step", "Quantity", "Value", "How it arises"],
        rows: [
          ["1", "Loss per arm", "15 dB", "75 km × 0.2 dB/km"],
          ["2", "Arm transmittance η_a = η_b", "0.01581", "10^(−1.5) × 0.50"],
          ["3", "Single-photon pair yield Y¹¹", "1.250 × 10⁻⁴", "≈ η_a η_b / 2; dark-count terms add under 0.01%"],
          ["4", "Single-photon error rate e¹¹", "1.002%", "Misalignment e_d plus a trace of dark counts"],
          ["5", "Optimal signal intensity μ", "0.641", "Numerical maximisation of R"],
          ["6", "P(both pulses hold one photon)", "0.1140", "(μ e^(−μ))²"],
          ["7", "Q¹¹ = P × Y¹¹", "1.424 × 10⁻⁵", "Steps 3 and 6"],
          ["8", "Q_C (opposite polarisations)", "5.052 × 10⁻⁵", "Ma–Razavi Q_C"],
          ["9", "Q_E (equal polarisations, dark-count driven)", "2.0 × 10⁻⁹", "Ma–Razavi Q_E"],
          ["10", "E_rect", "1.004%", "(e_d Q_C + (1 − e_d) Q_E) / Q_rect"],
          ["11", "Privacy term Q¹¹ [1 − h(e¹¹)]", "1.309 × 10⁻⁵", "h(1.002%) = 0.0810"],
          ["12", "Error-correction term Q_rect f h(E_rect)", "4.750 × 10⁻⁶", "1.16 × 5.052 × 10⁻⁵ × 0.0811"],
          ["13", "Key rate R", "8.34 × 10⁻⁶ bits per pulse", "Step 11 minus step 12"],
        ],
      },
      after: [
        "Three features of the trace are worth noticing. First, only 28% of the successful rounds (Q¹¹ / Q_rect = 0.282) come from single-photon pairs; the rest involve a multi-photon pulse on at least one side and contribute nothing to the privacy term, yet they all pay error-correction cost. Second, the optimum μ = 0.641 sits below the value μ = 1 that maximises the single-photon pair probability, because larger μ adds multi-photon rounds faster than single-photon ones. Third, the choice of μ matters but not dramatically near the optimum: R is 7.66 × 10⁻⁶ at μ = 0.5 and falls to 8.21 × 10⁻⁷ at μ = 0.1.",
        "At an illustrative 100 MHz pulse rate, 8.34 × 10⁻⁶ bits per pulse would be 834 secret bits per second before finite-size corrections.",
      ],
    },
    {
      heading: "Key rate against distance: MDI-QKD, decoy BB84 and the repeaterless bound",
      body: [
        "Repeating the calculation at other distances with the same receiver puts the protocol in context. The table compares four quantities: MDI-QKD with ideal single-photon sources at both ends; MDI-QKD with weak coherent pulses and infinitely many decoys; decoy-state BB84 over the whole fibre with the same detector efficiency, dark counts, misalignment and f (standard GLLP-type asymptotic formula, single-photon yield Y₁ = Y₀ + η); and the PLOB bound −log₂(1 − η) for the bare fibre transmittance η, which Pirandola, Laurenza, Ottaviani and Banchi prove is the secret-key capacity of a pure-loss channel without repeaters.",
      ],
      table: {
        caption: "Asymptotic secret bits per pulse against fibre length (QuantumAtlas calculation, 27 December 2026; 0.2 dB/km, 50% detection efficiency, p_d = 10⁻⁷, e_d = 1%, f = 1.16; optimal μ in brackets)",
        headers: ["Fibre", "Loss", "MDI-QKD, single photons", "MDI-QKD, weak pulses + decoys", "Decoy BB84, same detectors", "PLOB bound", "PLOB ÷ MDI weak pulses"],
        rows: [
          ["50 km", "10 dB", "1.03 × 10⁻²", "9.02 × 10⁻⁴ (0.686)", "1.28 × 10⁻² (0.785)", "1.52 × 10⁻¹", "168"],
          ["100 km", "20 dB", "1.03 × 10⁻³", "8.51 × 10⁻⁵ (0.651)", "1.28 × 10⁻³ (0.779)", "1.45 × 10⁻²", "170"],
          ["150 km", "30 dB", "1.03 × 10⁻⁴", "8.34 × 10⁻⁶ (0.641)", "1.27 × 10⁻⁴ (0.778)", "1.44 × 10⁻³", "173"],
          ["200 km", "40 dB", "1.03 × 10⁻⁵", "8.26 × 10⁻⁷ (0.636)", "1.19 × 10⁻⁵ (0.775)", "1.44 × 10⁻⁴", "175"],
          ["250 km", "50 dB", "1.03 × 10⁻⁶", "8.12 × 10⁻⁸ (0.633)", "4.97 × 10⁻⁷ (0.718)", "1.44 × 10⁻⁵", "178"],
          ["300 km", "60 dB", "1.02 × 10⁻⁷", "7.76 × 10⁻⁹ (0.624)", "no key", "1.44 × 10⁻⁶", "186"],
          ["350 km", "70 dB", "9.94 × 10⁻⁹", "6.68 × 10⁻¹⁰ (0.599)", "no key", "1.44 × 10⁻⁷", "216"],
          ["400 km", "80 dB", "9.18 × 10⁻¹⁰", "3.83 × 10⁻¹¹ (0.518)", "no key", "1.44 × 10⁻⁸", "377"],
        ],
      },
      code: {
        caption: "mdi_rate.py: the weak-pulse column of the table. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1; output in the comment lines.",
        lines: [
          "import numpy as np",
          "from scipy.special import i0",
          "from scipy.optimize import minimize_scalar",
          "h = lambda x: -x*np.log2(x) - (1-x)*np.log2(1-x)",
          "def rate(mu, L, etad=0.5, pd=1e-7, ed=0.01, f=1.16):",
          "    a = 10**(-0.2*L/20)*etad                  # one arm, relay in the middle",
          "    c = (1-pd)**2",
          "    Y11 = c*(a*a/2 + (4*a - 3*a*a)*pd + 4*(1-a)**2*pd**2)",
          "    e11 = 0.5 - (0.5-ed)*c*a*a/2/Y11",
          "    Q11 = mu*mu*np.exp(-2*mu)*Y11",
          "    QC = 2*c*np.exp(-a*mu)*(1-(1-pd)*np.exp(-a*mu/2))**2",
          "    QE = 2*pd*c*np.exp(-a*mu)*(i0(a*mu) - (1-pd)*np.exp(-a*mu))",
          "    Q, E = QC + QE, (ed*QC + (1-ed)*QE)/(QC + QE)",
          "    return Q11*(1-h(e11)) - f*Q*h(E)",
          "for L in (100, 200, 300, 400):",
          "    r = minimize_scalar(lambda m: -rate(m, L), bounds=(1e-3, 2), method='bounded')",
          "    print(L, 'km  mu =', round(r.x, 3), ' R =', f'{-r.fun:.3e}')",
          "# 100 km  mu = 0.651  R = 8.511e-05",
          "# 200 km  mu = 0.636  R = 8.256e-07",
          "# 300 km  mu = 0.624  R = 7.757e-09",
          "# 400 km  mu = 0.518  R = 3.830e-11",
        ],
      },
      after: [
        "Read the columns in pairs. From 50 to 200 km, decoy BB84 with the same detectors gives 14 to 15 times the MDI-QKD rate, and still 6 times at 250 km; in this model MDI-QKD only overtakes it at 261 km, where BB84’s key is about to run out at 262.8 km. MDI-QKD with weak pulses keeps going to 438.5 km, and with ideal single photons to 512.5 km. The reason is dark counts: in BB84 a detector at the far end must pick a signal out of noise after the whole fibre, while in MDI-QKD each relay detector sees light from half the fibre and a false success needs a coincidence of two events.",
        "Ideal single photons beat weak pulses by a factor of about 11 to 13 at every distance up to 300 km. That factor is the cost of the multi-photon rounds and of μ = 0.64 rather than 1; the next section shows where it comes from in the ideal limit.",
        "The last column barely moves until the dark counts bite: MDI-QKD stays a factor of roughly 170 below the PLOB bound over most of the range, which is exactly the behaviour of a protocol whose rate falls with the same power of η as the bound. These are asymptotic numbers for an illustrative receiver; the experiments in a later section are several orders of magnitude lower.",
      ],
    },
    {
      heading: "Why MDI-QKD is stuck at η scaling, and what twin-field QKD changes",
      body: [
        "The constant gap in the previous table has a simple origin. With perfect detectors and no noise, a single-photon pair succeeds in the rectilinear basis with probability η_a η_b / 2 = η/2, where η is the end-to-end transmittance, and every success is a key bit. The NumPy check gives exactly 0.5η at η = 10⁻⁴. The PLOB bound behaves as η/ln 2 ≈ 1.443η for small η, so ideal single-photon MDI-QKD sits a factor 2 / ln 2 ≈ 2.89 below the bound.",
        "With weak coherent pulses and perfect decoy estimation, the useful part is μ² e^(−2μ) η/2. This is largest at μ = 1, where it equals η/(2e²) ≈ 0.0677η; the PLOB paper quotes the same η/(2e²) for discrete-variable MDI-QKD in its comparison figure. The gap to the bound becomes 2e² / ln 2 ≈ 21.3, independent of distance. Detector inefficiency and error correction push the real gap further, to about 170 in this page’s model.",
        "No choice of intensity, detector or relay position removes the factor η, because the protocol needs a photon from each side. Lucamarini, Yuan, Dynes and Shields’ twin-field proposal keeps Charlie but replaces the two-photon coincidence with single-photon interference of two phase-coherent optical fields; they show the key rate scaling with √η, the dependence of a quantum repeater, and report simulations in which the ideal version beats the repeaterless bounds beyond 200 km and a realistic version beyond 340 km of standard fibre. The authors also state that an unconditional security proof was left open in that paper. The Twin-Field QKD page covers that protocol in full.",
      ],
      table: {
        caption: "Scaling laws at 0.2 dB/km, ideal devices (QuantumAtlas calculation, 27 December 2026). Ratios compare scaling only; real systems add constant factors and noise.",
        headers: ["Fibre", "η", "MDI-QKD, weak pulses, ideal: η/(2e²)", "PLOB bound −log₂(1 − η)", "√η (twin-field scaling)", "√η ÷ PLOB"],
        rows: [
          ["200 km", "1.0 × 10⁻⁴", "6.77 × 10⁻⁶", "1.44 × 10⁻⁴", "1.0 × 10⁻²", "69"],
          ["300 km", "1.0 × 10⁻⁶", "6.77 × 10⁻⁸", "1.44 × 10⁻⁶", "1.0 × 10⁻³", "693"],
          ["400 km", "1.0 × 10⁻⁸", "6.77 × 10⁻¹⁰", "1.44 × 10⁻⁸", "1.0 × 10⁻⁴", "6,931"],
        ],
      },
    },
    {
      heading: "How dark counts and misalignment set the reach, and a check against the 2012 paper",
      body: [
        "Because the illustrative parameters are a choice, it helps to see how the maximum distance responds to them. The table holds detection efficiency at 50% and f at 1.16 and varies the dark-count probability per pulse and the misalignment error. The same model was first run with the parameter set of Lo, Curty and Qi (14.5% efficiency, background rate 6.02 × 10⁻⁶ shared between two detectors, 1.5% misalignment, f = 1.16) as a consistency check: it gives a cut-off of 231.9 km, a loss of 46.4 dB, against the paper’s statement that the protocol tolerates more than 40 dB, about 200 km. With the footnote values in that paper (12% efficiency, 3.2 × 10⁻⁷ dark counts) the model gives 351.2 km, against the paper’s “over 300 km”. Decoy BB84 with the paper’s main parameter set stops at 159.6 km in this model.",
      ],
      table: {
        caption: "Maximum distance with positive asymptotic key (QuantumAtlas calculation, 27 December 2026; 0.2 dB/km, 50% detection efficiency, f = 1.16)",
        headers: ["Dark counts per detector per pulse", "Misalignment e_d", "MDI-QKD, weak pulses + decoys", "Decoy BB84, same detectors"],
        rows: [
          ["10⁻⁶", "0.5%", "343.3 km", "215.1 km"],
          ["10⁻⁶", "1%", "338.5 km", "212.8 km"],
          ["10⁻⁶", "2%", "328.3 km", "207.8 km"],
          ["10⁻⁷", "0.5%", "443.3 km", "265.1 km"],
          ["10⁻⁷", "1%", "438.5 km", "262.8 km"],
          ["10⁻⁷", "2%", "428.3 km", "257.8 km"],
          ["10⁻⁸", "0.5%", "543.3 km", "315.1 km"],
          ["10⁻⁸", "1%", "538.5 km", "312.8 km"],
          ["10⁻⁸", "2%", "528.3 km", "307.8 km"],
        ],
      },
      after: [
        "Two regularities stand out. Each factor of ten in dark counts moves the MDI-QKD cut-off by almost exactly 100 km (20 dB), twice the 50 km (10 dB) that BB84 gains. In MDI-QKD a true success needs light from both arms, so it scales as a², where a is one arm’s transmittance, while a false success needs light from one arm plus a dark count, so it scales as p_d a; the cut-off sits where a is proportional to p_d, and a decade of a is 10 dB per arm, 20 dB in total. In BB84 the signal scales as the full η and the noise as p_d, so a decade of p_d buys only 10 dB. Misalignment costs less: about 10 km per percentage point for MDI-QKD and 5 km for BB84 between 1% and 2%, because it limits the secret fraction rather than the signal-to-noise ratio.",
        "The ratio of distances, about 1.6 to 1.7 here and 1.45 for the 2012 parameter set, is the concrete content of the claim in the Lo–Curty–Qi abstract that MDI-QKD roughly doubles the secure distance of conventional laser-based systems. Whether it doubles depends on what it is compared with; the paper’s comparison includes a setup with the Bell measurement at Alice’s side.",
      ],
    },
    {
      heading: "Experiments from 2013 to 2016, with the authors’ reported numbers",
      body: [
        "The table lists the experiments named on this page with values as reported in their full texts on arXiv. The last column is computed here: the PLOB bound at the stated total loss, converted to bits per second at the stated clock rate, divided by the reported key rate. It shows distance from the ultimate limit, not a flaw: the experiments also paid for finite statistics and real detectors.",
      ],
      table: {
        caption: "Reported values from MDI-QKD experiments (authors’ figures; QuantumAtlas has not reproduced them). Last column computed on 27 December 2026.",
        headers: ["Experiment", "Link", "Clock and detectors", "Reported key", "Notes from the paper", "PLOB ÷ reported"],
        rows: [
          ["Rubenok et al., Calgary, 2013", "Spools up to 81.57 km (18.2 dB); 18.6 km deployed (9.0 dB)", "2 MHz, time-bin qubits", "1.2 × 10⁻⁷ bits per gate at 18.2 dB; 1.5 × 10⁻⁶ deployed", "Three-intensity decoys measured; no finite-key analysis; error correction and privacy amplification not run", "1.8 × 10⁵ at 18.2 dB (per pulse)"],
          ["Liu et al., Hefei, 2013", "50 km of spooled fibre (25 km per arm)", "1 MHz; up-conversion detectors, 20% efficiency, about 1 kHz dark counts", "More than 25 kbit over 59.5 hours of data", "Time-bin phase encoding; four intensities; 3-standard-deviation fluctuation analysis", "Loss not stated; not computed"],
          ["Tang et al., 2014", "200 km of spooled fibre, 39.6 dB", "75 MHz; SNSPDs, 46% and 40%, 10 Hz dark counts", "0.009 bit/s at 200 km", "Three intensities (0.4, 0.07, 0); Chernoff-bound fluctuation analysis", "1.3 × 10⁶"],
          ["Yin et al., 2016", "311 km standard fibre, 59.05 dB", "75 MHz; SNSPDs, 66% and 64%, 30 counts per second", "3,135 bits in 336.6 hours", "Four-intensity decoys; finite-key, failure probability 10⁻¹⁰", "5.2 × 10⁴"],
          ["Yin et al., 2016", "404 km ultralow-loss fibre, 0.16 dB/km", "Same system", "3.2 × 10⁻⁴ bit/s, 2,584 bits", "About three months of data", "1.2 × 10⁵"],
          ["Tang et al., Hefei network, 2016", "Three users at 17, 25 and 30 km from one relay", "75 MHz; SNSPDs, 64% and 66%, 100 Hz dark counts", "38.8, 29.1 and 16.5 bit/s on accumulated data for the three pairs", "Week-long run; 8-by-4 optical switch at the relay; failure probability 10⁻¹⁰", "1.1 × 10⁵ to 1.8 × 10⁵"],
        ],
      },
      after: [
        "Some arithmetic helps read the rows. The 311 km result works out to 3,135 bits / 336.6 h ≈ 2.6 × 10⁻³ bit/s. At 404 km, 2,584 bits at 3.2 × 10⁻⁴ bit/s take 93 days, matching the authors’ “about three months”. The loss of the 404 km link is about 64.6 dB at the stated 0.16 dB/km, and the network’s pair links add the two user-to-relay losses (5.1 + 9.2 = 14.3 dB for users 1 and 2), which is why the network rates are thousands to hundreds of thousands of times higher than the long-distance ones. Liu et al.’s 25 kbit over 59.5 hours would be about 0.12 bit/s if all the data went into that key; the paper itself does not quote a rate in its text.",
        "What the experiments showed: two independent lasers can be made to interfere well enough through hundreds of kilometres of fibre to give positive key with untrusted detectors, and a relay can serve several users. What they did not show: rates useful for bulk encryption at long distance (Yin et al. needed months for 2,584 bits), immunity to source-side attacks, or rates above the PLOB bound. Rubenok et al. are explicit that their 2013 run was a proof of principle: random state and intensity choice were not implemented, the states deviated from ideal bases and finite-key effects were not analysed.",
      ],
    },
    {
      heading: "Remaining assumptions, open problems and how to read MDI-QKD claims",
      body: [
        "MDI-QKD moves the trust boundary; it does not remove it. Four assumptions remain in every MDI-QKD security claim, and a careful reader should ask which of them a given experiment or product actually covers.",
      ],
      bullets: [
        "Source characterisation: the security analysis assumes the states and intensities leaving Alice and Bob are the intended ones (or are characterised within stated bounds). A source that leaks basis information or whose intensities drift is outside the protocol’s protection.",
        "Phase randomisation and decoy statistics: the decoy method assumes phase-randomised Poissonian pulses; experiments that skip active randomisation, as Rubenok et al. note for theirs, are proofs of principle.",
        "Finite-size analysis: the asymptotic formula used on this page assumes infinitely many rounds. The long-distance records used finite-key analyses with failure probability 10⁻¹⁰, which is why they needed weeks to months of data.",
        "Authentication: like every QKD protocol, MDI-QKD needs an authenticated classical channel, usually from a pre-shared key or classical cryptography.",
      ],
      after: [
        "Open questions follow from the numbers above. Higher clock rates and better detectors raise the constant factor but not the η scaling; twin-field protocols change the scaling but need phase stabilisation of two remote fields. Combining an untrusted relay with quantum memories, so that the two photons need not arrive in the same time slot, is the route towards repeater-like behaviour, and is covered under entanglement swapping and quantum repeaters on this site.",
        "When reading a headline about MDI-QKD, check five things: whether the key rate is reported after finite-size analysis or only asymptotically; the total loss in dB rather than only the distance in km (ultralow-loss fibre at 0.16 dB/km gives 404 km for the loss that standard fibre reaches at about 323 km); the clock rate, which turns bits per pulse into bits per second; whether random choices and phase randomisation were implemented; and whether the result is compared with the PLOB bound or only with earlier experiments. A claim that an MDI-QKD system beats the repeaterless bound should be read as a twin-field result or treated with caution.",
      ],
    },
  ],
  refs: [
    { title: "Measurement-device-independent quantum key distribution", url: "https://arxiv.org/pdf/1109.1473", publisher: "arXiv:1109.1473; Physical Review Letters 108, 130503 (2012) (H.-K. Lo, M. Curty, B. Qi)", note: "Opened 27 December 2026. Read the full PDF: protocol steps, two Bell states identified with linear optics, flip rule, key-rate formula with f = 1.16, Figure 2 parameters (0.2 dB/km, 1.5% misalignment, 14.5% efficiency, background 6.02 × 10⁻⁶), more than 40 dB tolerance and the over-300 km footnote, DI-QKD comparison of about 10⁻¹⁰ bits per pulse, source assumption, HOM dip of 0.534 ± 0.005. Also opened the abstract page for the submission date and DOI." },
    { title: "Hacking commercial quantum cryptography systems by tailored bright illumination", url: "https://arxiv.org/abs/1008.4593", publisher: "arXiv:1008.4593; Nature Photonics (2010), DOI 10.1038/nphoton.2010.214 (L. Lydersen, C. Wiechers, C. Wittmann, D. Elser, J. Skaar, V. Makarov)", note: "Opened 27 December 2026. Abstract page: authors, detectors of two commercial systems remotely controlled with tailored bright illumination, claim that the full key can be acquired without a trace." },
    { title: "Alternative schemes for measurement-device-independent quantum key distribution", url: "https://www.arxiv.org/pdf/1204.4856", publisher: "arXiv:1204.4856 (X. Ma, M. Razavi, 2012)", note: "Opened 27 December 2026. Read the full PDF: closed forms for Y11, e11, Q_rect and E_rect of the original polarisation scheme with weak coherent pulses (Appendices A and B), the Bessel-function error term, and the simulation parameters taken from Lo, Curty and Qi; these formulas are used in this page’s calculation." },
    { title: "Real-world two-photon interference and proof-of-principle quantum key distribution immune to detector attacks", url: "https://arxiv.org/pdf/1304.2463", publisher: "arXiv:1304.2463; Physical Review Letters 111, 130501 (2013) (A. Rubenok, J. A. Slater, P. Chan, I. Lucio-Martinez, W. Tittel)", note: "Opened 27 December 2026. Read the full PDF: spool and deployed-fibre lengths and losses (Table I), 2 MHz time-bin qubits, HOM visibility 47 ± 1% against a 50% maximum, key rates per gate (Table II), three-intensity decoys, no finite-key analysis, and the listed open assumptions." },
    { title: "Experimental measurement-device-independent quantum key distribution", url: "https://arxiv.org/pdf/1209.6178", publisher: "arXiv:1209.6178; Physical Review Letters 111, 130502 (2013) (Y. Liu, T.-Y. Chen et al.)", note: "Opened 27 December 2026. Read the full PDF: 50 km link with 25 km per arm, time-bin phase encoding, more than 25 kbit of key, up-conversion detectors at 20% system efficiency and about 1 kHz dark counts, 59.5 hours of data, 3-standard-deviation fluctuation analysis." },
    { title: "Measurement-device-independent quantum key distribution over 200 km", url: "https://arxiv.org/pdf/1407.8012", publisher: "arXiv:1407.8012; Physical Review Letters 113, 190501 (2014) (Y.-L. Tang et al.)", note: "Opened 27 December 2026. Read the full PDF: 50 to 200 km of spooled fibre, 39.6 dB at 200 km, 75 MHz clock, SNSPDs at 46% and 40% with 10 Hz dark counts, intensities 0.4, 0.07 and 0, 0.009 bit/s at 200 km, Chernoff-bound fluctuation analysis." },
    { title: "Measurement device independent quantum key distribution over 404 km optical fibre", url: "https://arxiv.org/pdf/1606.06821", publisher: "arXiv:1606.06821; Physical Review Letters 117, 190501 (2016) (H.-L. Yin, T.-Y. Chen et al.)", note: "Opened 27 December 2026. Read the full PDF and the abstract page: 404 km of 0.16 dB/km ultralow-loss fibre at 3.2 × 10⁻⁴ bit/s with 2,584 final bits over about three months; 311 km of standard fibre at 59.05 dB with 3,135 bits in 336.6 hours; 75 MHz clock; SNSPDs at 66% and 64%, 30 counts per second; four-intensity decoys; finite-key failure probability 10⁻¹⁰." },
    { title: "Measurement-device-independent quantum key distribution over untrustful metropolitan network", url: "https://arxiv.org/pdf/1509.08389", publisher: "arXiv:1509.08389; Physical Review X 6, 011024 (2016) (Y.-L. Tang et al.)", note: "Opened 27 December 2026. Read the full PDF: star network in Hefei with an untrusted relay and three users at 17, 25 and 30 km (5.1, 9.2 and 8.1 dB), 8-by-4 optical switch, 75 MHz clock, SNSPDs at 64% and 66% with 100 Hz dark counts, per-session and accumulated key rates, week-long operation." },
    { title: "Fundamental limits of repeaterless quantum communications", url: "https://arxiv.org/pdf/1510.08863", publisher: "arXiv:1510.08863; Nature Communications (2017), DOI 10.1038/ncomms15043 (S. Pirandola, R. Laurenza, C. Ottaviani, L. Banchi)", note: "Opened 27 December 2026. Read the full PDF: secret-key capacity −log₂(1 − η) of the pure-loss channel, the high-loss scaling of about 1.44η bits per use, its description as the ultimate rate for repeaterless point-to-point QKD, and the η/(2e²) figure quoted for DV-MDI-QKD in the comparison figure." },
    { title: "Overcoming the rate-distance barrier of quantum key distribution without using quantum repeaters", url: "https://www.arxiv.org/pdf/1811.06826", publisher: "arXiv:1811.06826; Nature 557 (2018) (M. Lucamarini, Z. L. Yuan, J. F. Dynes, A. J. Shields)", note: "Opened 27 December 2026. Read the full PDF: twin-field key rate scaling with the square root of the channel transmittance, security independent of measurement devices as in MDI-QKD, crossover of the repeaterless bounds after 200 km (ideal) and 340 km (realistic), and the statement that unconditional security was left as an open question." },
  ],
};
