import type { DeepProfile } from "../deepTypes";

export const twinFieldQkd: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What the 2018 Nature paper proposed, and what it left open",
      body: [
        "Lucamarini, Yuan, Dynes and Shields describe the protocol in four moves. Alice and Bob each choose a random phase between 0 and 2π and add to it a phase that encodes a secret bit; they send dim pulses, with intensities switched among decoy values, to Charlie; Charlie interferes the pulses on a beam splitter and announces which detector clicked; and afterwards the users reveal which of M slices of the phase circle their random phase fell in, keeping only rounds where the slices match. The click tells them whether their bits were equal (00 or 11) or different (01 or 10). Charlie, who may be malicious, does not learn the values.",
        "Matching slices still leaves a residual phase difference of up to 2π/M between the twin pulses, and that difference produces errors even with perfect equipment. The paper gives this intrinsic error as E_M = 1/2 − sin(2π/M)/(4π/M). This page recomputes it as 1.2752% for M = 16, the value the authors call optimal (they print 1.275%). More slices lower E_M but keep a smaller fraction of rounds, which falls as 1/M.",
        "The key-rate expression maps the problem onto ordinary decoy-state QKD. The authors write the conventional rate as R = Q₁[1 − h(e₁)] − f Q h(E), where Q₁ is the single-photon gain, e₁ the single-photon phase-error rate, Q and E the measured gain and error rate, f the error-correction inefficiency and h the binary entropy. They then write the TF-QKD rate as the conventional rate evaluated at half the distance, multiplied by a duty cycle d and by 1/M, with E_M added to the error. A TF-QKD link of length L thus behaves like a conventional link of length L/2, minus the sifting and slicing penalties.",
        "The paper is explicit about its limits. It states that its key-rate formula does not cover the most general attack, analyses one specific attack that uses the publicly revealed phase, reports that the rate still beats the secret-key capacity at long distance under that attack, and lists unconditional security as open. The variants in a later section exist largely to close that gap.",
      ],
      bullets: [
        "Simulated crossover of the repeaterless bounds: after 200 km of standard fibre for ideal TF-QKD, and after 340 km for a realistic system against the ideal bound (authors’ figures, 0.2 dB/km).",
        "Measured fibre phase drift: standard deviation 2.4 rad/ms at 100 km and 6.0 rad/ms at 550 km, with interference visibility above 99.65% at all distances tested, a 0.175% error penalty by the authors’ account.",
        "Laser requirement: a frequency difference below 1 Hz, which the authors estimate gives about 0.01 rad of phase uncertainty over 300 km.",
      ],
    },
    {
      heading: "Counting photons at the relay: where √η comes from and which bound it beats",
      body: [
        "Let each half of the link, including Charlie’s detector, transmit η_arm. A weak coherent pulse of mean photon number μ/2 from each side reaches Charlie with mean μη_arm/2 from each, and the probability of at least one click is 1 − e^(−μη_arm), about μη_arm when that is small. A key event needs nothing more. In MDI-QKD the useful events need one photon from each side, which costs η_arm² and is why that protocol’s rate falls as the whole-link transmittance.",
        "The Pirandola–Laurenza–Ottaviani–Banchi bound is −log₂(1 − η) secret bits per use of a pure-loss channel of transmittance η, about 1.44η at high loss, and it allows any local operations and unlimited two-way classical communication. It applies to a direct link. With a station in the middle each half has its own bound of about 1.44√η, so a rate proportional to √η is not limited by the end-to-end figure. Comparisons here and in the papers use the end-to-end bound, the number a direct link could never beat.",
        "One accounting choice matters more than it looks. The bound can be computed from the fibre alone or from the fibre times the detector efficiency. Minder and colleagues’ figures fit the first convention: their stated SKC0 of 112.0 bit/s at 71.1 dB and 1 GHz is exactly what −log₂(1 − 10^(−7.11)) × 10⁹ gives, 111.99 bit/s in this page’s check. Including a 60% detector inside the bound lowers it and moves the crossover in this page’s model from 312 km to 285 km; with Ma, Zeng and Zhou’s 14.5% detector the shift is from 318 km to 229 km. A paper that reports crossing the bound at a given distance should say which convention it uses.",
      ],
    },
    {
      heading: "The phase-matching rate model used for this page’s calculation",
      body: [
        "Ma, Zeng and Zhou give explicit simulation formulas for phase-matching QKD in their Appendix B, which makes their variant the cleanest to reproduce. The model assumes a symmetric pure-loss channel, total intensity μ split equally between Alice and Bob, η per arm with detector efficiency included, and an infinite number of decoy settings so that the yield of each photon number is known. The formulas below are their equations B13 to B27, coded without change in this page’s check script.",
      ],
      bullets: [
        "Yield of a k-photon component: Y_k ≈ 1 − (1 − 2p_d)(1 − η)^k, with p_d the dark-count probability per detector.",
        "Gain: Q_μ ≈ 1 − e^(−ημ) + 2p_d e^(−ημ).",
        "Misalignment from phase slicing: e_δ = π/M − (M²/π²) sin³(π/M), which gives 0.375% for M = 16, 2.93% for M = 8 and 0.047% for M = 32.",
        "Bit-error rate: E_Z ≈ (p_d + ημe_δ) e^(−ημ) / Q_μ, and k-photon error e_k ≈ [p_d(1 − η)^k + e_δ(1 − (1 − η)^k)] / Y_k.",
        "Phase-error bound: E_X ≤ q₀/2 + (q₁e₁ + q₃e₃ + q₅e₅) + (1 − q₀ − q₁ − q₃ − q₅), with q_k = e^(−μ) μ^k/k! × Y_k/Q_μ.",
        "Key rate: R ≥ (2/M) Q_μ [1 − f h(E_Z) − h(E_X)].",
      ],
      after: [
        "The last bullet says that every even-photon component other than vacuum is charged as fully insecure. At small η and no dark counts the bound reduces to E_X ≈ e^(−μ) sinh μ, which is 0.1648 at μ = 0.2; this page’s model gives 0.1674 at 500 km once dark counts and slicing are included. The phase error is set by the source, not by the channel, which is why the best intensity stays near μ = 0.2 from 200 km to 900 km and why the rate is a near-constant multiple of η_arm.",
        "Before using the model, this page checked it against the paper. With the paper’s Fig. 3(b) detector values (14.5% efficiency, p_d = 8 × 10⁻⁸, f = 1.15, M = 16) and 0.2 dB/km fibre, an assumption since the parts of the paper read here do not state the attenuation used in that figure, the code gives a maximum distance of 418.3 km. The paper’s Fig. 3(a) caption gives 418 km. The same run crosses the bare-fibre bound at 318 km and the detector-inclusive bound at 229 km, either side of the roughly 250 km the authors state, which suggests a convention between the two or a slightly different intensity choice.",
      ],
    },
    {
      heading: "Worked example: one 500 km link through the formulas",
      body: [
        "The illustrative link uses 0.16 dB/km ultra-low-loss fibre, a 60% detector efficiency, p_d = 10⁻¹⁰ per detector per pulse, f = 1.1 and M = 16. These are this page’s choices, picked to sit in the range of current superconducting detectors; they do not describe any one experiment. The intensity μ was optimised over 1,500 log-spaced values between 3 × 10⁻⁴ and 3.",
      ],
      table: {
        caption: "Term-by-term trace at 500 km (QuantumAtlas calculation, 27 December 2026, Ma–Zeng–Zhou asymptotic formulas, illustrative parameters above)",
        headers: ["Step", "Quantity", "Value", "How it arises"],
        rows: [
          ["1", "Loss per arm", "40 dB of fibre, then 60% detection", "250 km × 0.16 dB/km"],
          ["2", "η per arm", "6.00 × 10⁻⁵", "0.6 × 10^(−4)"],
          ["3", "Optimal total intensity μ", "0.199", "maximises the bracket times Q"],
          ["4", "Gain Q_μ", "1.195 × 10⁻⁵", "≈ ημ plus 2p_d"],
          ["5", "Bit-error rate E_Z", "0.376%", "slicing error e_δ = 0.375% plus dark counts"],
          ["6", "Photon-number weights q₀, q₁, q₃", "1.37 × 10⁻⁵, 0.819, 0.0163", "share of clicks from 0, 1 and 3 photons"],
          ["7", "Phase-error bound E_X", "16.7%", "dominated by the even-photon share, 1 − q₀ − q_odd"],
          ["8", "Error-correction cost f h(E_Z)", "0.039", "1.1 × h(0.00376)"],
          ["9", "Privacy-amplification cost h(E_X)", "0.652", "h(0.167)"],
          ["10", "Sifting factor 2/M", "0.125", "two of sixteen slice pairs kept"],
          ["11", "Key per round", "4.61 × 10⁻⁷", "0.125 × 1.195 × 10⁻⁵ × 0.309"],
          ["12", "PLOB bound, bare 80 dB", "1.44 × 10⁻⁸", "−log₂(1 − 10⁻⁸)"],
          ["13", "Ratio to bound", "32", "4.61 × 10⁻⁷ ÷ 1.44 × 10⁻⁸"],
        ],
      },
      after: [
        "Two features stand out. Privacy amplification, not error correction, is the dominant cost: two thirds of each detected bit is spent on the phase-error bound that comes from multi-photon pulses, while bit errors cost under 4%. And the result is far below the per-half bound of 1.44 × 10⁻⁴ for a 40 dB arm, which is the sense in which the protocol is repeater-like without breaking any limit.",
        "At an illustrative 1 GHz clock the model gives 461 bit/s at 500 km; Liu and colleagues, at a 351 MHz effective signal rate, report 47.9 bit/s at 499 km.",
      ],
    },
    {
      heading: "Key rate from 200 to 1,000 km beside the 1,002 km experiment",
      body: [
        "Repeating the calculation along the fibre shows the √η law directly: the model’s rate per one-arm transmittance is 0.00770 at 300 km and 0.00761 at 700 km. The last two columns set the model beside Liu and colleagues’ reported asymptotic per-pulse rates at the nearest distance they tested. Their fibre averaged below 0.157 dB/km and they used sending-or-not-sending with actively odd-parity pairing, so the comparison is of orders of magnitude, not a fit.",
      ],
      table: {
        caption: "Asymptotic key per round against distance (QuantumAtlas phase-matching model, 0.16 dB/km, 60% detection, p_d = 10⁻¹⁰, f = 1.1, M = 16; reported values from Liu et al. 2023, authors’ figures)",
        headers: ["Fibre", "Loss", "Model key per round", "PLOB, bare fibre", "Model ÷ PLOB", "Liu et al., reported per pulse", "Model at that distance ÷ reported"],
        rows: [
          ["200 km", "32 dB", "1.17 × 10⁻⁴", "9.11 × 10⁻⁴", "0.13", "3.01 × 10⁻⁵ (202 km)", "3.7"],
          ["300 km", "48 dB", "1.84 × 10⁻⁵", "2.29 × 10⁻⁵", "0.80", "5.60 × 10⁻⁶ (297 km)", "3.5"],
          ["400 km", "64 dB", "2.91 × 10⁻⁶", "5.74 × 10⁻⁷", "5.1", "9.77 × 10⁻⁷ (398 km)", "3.1"],
          ["500 km", "80 dB", "4.61 × 10⁻⁷", "1.44 × 10⁻⁸", "32", "1.37 × 10⁻⁷ (499 km)", "3.4"],
          ["600 km", "96 dB", "7.30 × 10⁻⁸", "3.62 × 10⁻¹⁰", "202", "2.28 × 10⁻⁸ (600 km)", "3.2"],
          ["700 km", "112 dB", "1.15 × 10⁻⁸", "9.10 × 10⁻¹²", "1,260", "2.79 × 10⁻⁹ (701 km)", "4.0"],
          ["800 km", "128 dB", "1.72 × 10⁻⁹", "2.29 × 10⁻¹³", "7,520", "1.46 × 10⁻¹⁰ (800 km)", "11.8"],
          ["900 km", "144 dB", "1.88 × 10⁻¹⁰", "5.77 × 10⁻¹⁵", "32,600", "2.23 × 10⁻¹¹ (901 km)", "8.2"],
          ["1,000 km", "160 dB", "0 (model reach 966 km)", "1.60 × 10⁻¹⁶", "–", "9.53 × 10⁻¹² (1,002 km, 156.5 dB)", "–"],
        ],
      },
      code: {
        caption: "The rate model in 19 lines. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3 (saved as listing.py in this page’s work folder).",
        lines: [
          "import numpy as np",
          "from math import factorial",
          "def H(x): return -x*np.log2(x) - (1 - x)*np.log2(1 - x)",
          "def pm_rate(mu, eta, pd=1e-10, f=1.1, M=16):",
          "    ed = np.pi/M - (M/np.pi)**2*np.sin(np.pi/M)**3   # slice misalignment",
          "    Y = lambda k: 1 - (1 - 2*pd)*(1 - eta)**k",
          "    Q = 1 - np.exp(-eta*mu) + 2*pd*np.exp(-eta*mu)",
          "    EZ = (pd + eta*mu*ed)*np.exp(-eta*mu)/Q",
          "    q = lambda k: np.exp(-mu)*mu**k/factorial(k)*Y(k)/Q",
          "    e = lambda k: (pd*(1 - eta)**k + ed*(1 - (1 - eta)**k))/Y(k)",
          "    odd = sum(q(k)*e(k) for k in (1, 3, 5))",
          "    EX = q(0)/2 + odd + (1 - q(0) - q(1) - q(3) - q(5))",
          "    return 2/M*Q*(1 - f*H(EZ) - H(min(EX, 0.5)))",
          "mus = np.logspace(-3, 0, 1201)",
          "for L in (300, 500, 700, 900):",
          "    eta = 0.6*10**(-0.16*L/20)                 # one arm, detector included",
          "    r = [pm_rate(m, eta) for m in mus]; i = int(np.argmax(r))",
          "    plob = -np.log2(1 - 10**(-0.16*L/10))       # bare fibre, whole link",
          "    print(f\"{L} km  R={r[i]:.3e}  mu={mus[i]:.3f}  R/PLOB={r[i]/plob:.3g}\")",
        ],
      },
      after: [
        "Output of that run: 300 km R = 1.839 × 10⁻⁵, μ = 0.200, R/PLOB = 0.804; 500 km R = 4.615 × 10⁻⁷, μ = 0.200, R/PLOB = 32; 700 km R = 1.147 × 10⁻⁸, μ = 0.200, R/PLOB = 1.26 × 10³; 900 km R = 1.880 × 10⁻¹⁰, μ = 0.200, R/PLOB = 3.26 × 10⁴.",
        "Up to 700 km the model sits a steady factor of 3 to 4 above the experiment, a gap of the size expected from reference-light noise and protocol differences. Beyond 800 km the experiment falls further behind, then reaches 1,002 km where the model has stopped: it had 3.8 dB less loss there than this page’s 0.16 dB/km assumption, its pairing step is designed to cut errors, and its dark counts per detection window could not be taken from the paper. The next section shows how strongly reach depends on that number.",
      ],
    },
    {
      heading: "Sensitivity: residual phase error, number of slices and dark counts",
      body: [
        "Three inputs decide most of the outcome. An extra misalignment error was added to e_δ to stand for imperfect phase tracking; for Gaussian phase noise of standard deviation σ the error is (1 − e^(−σ²/2))/2, so 1%, 2% and 5% correspond to σ ≈ 0.20, 0.29 and 0.46 rad. The slice count M was varied at 500 km. And the dark-count probability was varied to find the reach.",
      ],
      table: {
        caption: "Sensitivity of the illustrative 0.16 dB/km link (QuantumAtlas calculation, 27 December 2026; other parameters as in the worked example)",
        headers: ["Change", "Key at 500 km", "Ratio to PLOB at 500 km", "Crossover with bare-fibre PLOB", "Reach"],
        rows: [
          ["None (e_δ = 0.375%, p_d = 10⁻¹⁰)", "4.61 × 10⁻⁷", "32", "312 km", "966 km"],
          ["+1% misalignment", "3.34 × 10⁻⁷", "23", "330 km", "953 km"],
          ["+2% misalignment", "2.43 × 10⁻⁷", "17", "347 km", "938 km"],
          ["+3% misalignment", "1.75 × 10⁻⁷", "12", "365 km", "922 km"],
          ["+5% misalignment", "7.96 × 10⁻⁸", "5.5", "408 km", "882 km"],
          ["+8% misalignment", "1.04 × 10⁻⁸", "0.72", "519 km", "775 km"],
          ["M = 8 (e_δ = 2.93%)", "4.06 × 10⁻⁷ (μ = 0.112)", "28", "–", "–"],
          ["M = 32 (e_δ = 0.047%)", "2.62 × 10⁻⁷ (μ = 0.224)", "18", "–", "–"],
          ["M = 64 (e_δ = 0.0059%)", "1.33 × 10⁻⁷ (μ = 0.228)", "9.2", "–", "–"],
          ["M = 4 (e_δ = 21.2%)", "0", "0", "–", "–"],
          ["p_d = 10⁻⁸ / 10⁻⁹ / 10⁻¹¹ / 10⁻¹²", "–", "–", "–", "716 / 841 / 1,091 / 1,216 km"],
        ],
      },
      after: [
        "Phase error hurts this protocol twice: it raises the bit-error rate and, through e_k, the phase-error bound. At +8% the model falls below the bound at 500 km. This is the weakness the sending-or-not-sending and Curty–Azuma–Lo designs target, by keeping the key bits out of the interference measurement. Wang, Yu and Hu report positive key beyond 700 km with 15% misalignment and nearly 300 km at 45%; Curty, Azuma and Lo report their rate almost unchanged at a 5% phase offset and still above the bound at 15%. Those are the authors’ simulations under their own parameters.",
        "Sixteen slices is the best of the five values tried, as Lucamarini and colleagues also found for their definition. Fewer slices lose to misalignment; more slices lose to the 2/M sifting factor faster than they gain in error.",
        "Reach moves by exactly 125.0 km per factor of 10 in dark counts. The key stops when dark clicks, at about 2p_d per round, become comparable to signal clicks at about μη_arm, so ten times fewer dark counts allow ten times less η_arm: 10 dB more per arm, 20 dB more in total, 125 km of 0.16 dB/km fibre. Detector noise, not the protocol, sets where a TF-QKD system ends.",
      ],
    },
    {
      heading: "Variants that replaced phase post-selection",
      body: [
        "The table summarises what each of the four protocols named on this page changes and what its authors report. It compares claims from different papers with different parameters, so the rows are not a ranking.",
      ],
      table: {
        caption: "Twin-field variants, as described in the papers opened on 27 December 2026 (authors’ statements)",
        headers: ["Protocol", "Key encoded in", "Phase post-selection", "Security analysis stated", "Reported behaviour"],
        rows: [
          ["Original TF-QKD (Lucamarini et al., 2018)", "Phase 0 or π on phase-randomised pulses", "Yes, M slices, 1/M sifting", "Explicit assumption; one specific attack analysed; general attacks open", "Ideal crossover 200 km, realistic 340 km"],
          ["Phase-matching QKD (Ma, Zeng, Zhou, 2018)", "Phase 0 or π", "Yes, with 2/M sifting and phase post-compensation", "Phase error bounded from odd photon numbers", "R = O(√η); above the linear bound beyond about 250 km; reach 418 km with 14.5% detectors"],
          ["Sending-or-not-sending (Wang, Yu, Hu, 2018)", "Whether each party sends a pulse", "Not for key bits; phase windows only in test rounds", "Decoy-state estimate of single-photon yield and phase error", "Over 800 km without misalignment; over 700 km at 15%; nearly 300 km at 45%"],
          ["No phase post-selection (Curty, Azuma, Lo, 2019)", "Coherent states |α⟩ or |−α⟩", "None; needs synchronised phase references", "Claims coherent attacks, asymptotic; finite key left for later", "√η scaling; robust to 5% phase offset, above bound at 15%"],
        ],
      },
      after: [
        "The experimental groups mixed these designs. Minder and colleagues analysed their 2019 data under the original scheme, sending-or-not-sending and Curty and colleagues’ protocol. Pittaluga and colleagues’ main protocol was sending-or-not-sending with two-way classical communication, with CAL and plain SNS also evaluated. Liu and colleagues used three-intensity sending-or-not-sending with actively odd-parity pairing. Wang and colleagues describe theirs as an optimised four-phase twin-field protocol.",
        "A 2025 preprint review by Arslan and colleagues adds further families, such as reference-frame-independent and local-frequency-reference designs; this page uses it only for that classification.",
      ],
    },
    {
      heading: "Experiments from 2019 to 2023, with the authors’ reported numbers",
      body: [
        "The table lists the experiments this page opened, with values as the authors report them. The last column is computed here only where the paper states both the total loss and the clock needed to do it.",
      ],
      table: {
        caption: "Reported twin-field QKD results (authors’ values; QuantumAtlas has not reproduced them). Bound comparisons from the papers unless marked.",
        headers: ["Experiment", "Channel", "System", "Reported key", "Against the repeaterless bound"],
        rows: [
          ["Minder et al., Toshiba, 2019 (Nature Photonics)", "Variable attenuators, up to 90.8 dB; authors equate this to 454 km standard or 567 km ultra-low-loss fibre", "1 GHz effective clock; SNSPDs at 44% and 22 Hz; asymptotic", "213.0 bit/s (SNS) and 270.7 bit/s (CAL) at 71.1 dB", "1.90 and 2.42 times SKC0 = 112.0 bit/s at 71.1 dB; above the realistic bound from about 50 to 83 dB"],
          ["Pittaluga et al., Toshiba, 2021", "605.2 km ultra-low-loss fibre, 0.171 dB/km, 104.8 dB", "500 MHz protocol clock; SNSPDs at 73% and 77%, 14 Hz dark counts", "0.778 bit/s asymptotic at 605.2 km; 1.777 bit/s finite-size at 555.2 km", "24 times SKC0 at 605.2 km and 7.68 times finite-size at 555.2 km (authors); bare −log₂(1 − η) from 104.8 dB gives 32.6 times (this page)"],
          ["Wang et al., 2022 (Nature Photonics)", "833.8 km of fibre; tolerated loss beyond 140 dB", "Optimised four-phase protocol", "Abstract states more than two orders of magnitude above previous records at similar distances", "Not in the abstract page opened"],
          ["Liu et al., Hefei, 2023 (Physical Review Letters)", "202 to 1,002 km of ultra-low-loss fibre below 0.157 dB/km; 156.5 dB at 1,002 km", "1 GHz pulses, 351 MHz effective signal rate; SNSPDs at about 60% and 55%, 0.014 and 0.026 Hz dark counts", "9.53 × 10⁻¹² per pulse, 0.0034 bit/s at 1,002 km (asymptotic); 8.75 × 10⁻¹² per pulse at 952 km (finite-size)", "Above PLOB from 398 km onward (authors)"],
        ],
      },
      after: [
        "The Pittaluga row shows why bound comparisons need care. From the stated 104.8 dB and 500 MHz, −log₂(1 − 10^(−10.48)) × 5 × 10⁸ = 0.0239 bit/s, and 0.778 / 0.0239 = 32.6, whereas the authors report 24 times. Their accounting of the bound evidently differs slightly from a bare-fibre calculation; this page reports their figure and flags the difference rather than choosing one.",
        "What the experiments showed: two independent stations can keep pulses phase-coherent through more than 100 dB of loss, the measured key rates sit above the end-to-end repeaterless bound by factors from about 2 (Minder) to tens (Pittaluga) and beyond, and finite-size keys reach 952 km. They did not show key over installed intercity cable at these distances, useful bulk rates beyond a few hundred kilometres, or freedom from trust in the sources.",
      ],
    },
    {
      heading: "Phase stabilisation: the engineering cost of single-photon interference",
      body: [
        "Each experiment had to deliver two pulses from distant labs to Charlie with a known relative phase. Three answers appear in the papers opened here.",
        "Minder and colleagues locked Bob’s laser to Alice’s with a heterodyne optical phase-locked loop over a separate service fibre, with phase error below 5°, then interleaved unmodulated reference pulses with the signal at Charlie. The channel drift they had to follow was about 0.7 rad/s, corrected every 10 to 100 ms by adjusting a phase modulator. Their interference visibility was 96.4%, or 97.5% with a continuous-randomisation variant.",
        "Pittaluga and colleagues separated the job into two wavelengths. A bright reference at 1548.51 nm drove a 200 kHz feedback loop that, by their account, cut the drift from 11,890 rad/s to 1.74 rad/s, about 6,800 times; a dim reference at 1550.12 nm, the signal wavelength, drove a slower fibre-stretcher loop with a residual error of 0.10 rad, which they say contributed about 2% to the error rate. They identify double Rayleigh backscatter of the bright reference and channel cross-talk as the main noise sources.",
        "Liu and colleagues also used two bands, time-multiplexed: a strong 1548.51 nm reference in 400 ns of each 1 µs period, a dim 1550.12 nm reference in the first 40 ms of each 100 ms cycle, and phase offsets refreshed every 500 ms by least-squares fitting in post-processing. From their 1.024 × 10¹⁴ pulses at 351 MHz, this page computes a signal-collection time of about 81 hours at 1,002 km, which shows how long the phase tracking has to hold.",
      ],
    },
    {
      heading: "Open questions and how to read a twin-field headline",
      body: [
        "Three problems remain open in the sources read for this page. First, field deployment: the record distances are laboratory set-ups, and buried or aerial cable adds vibration that the phase loops must follow. Second, rate: decoy-state BB84 needs no phase locking between distant lasers, and Ma, Zeng and Zhou’s own simulation has phase-matching QKD overtaking BB84 only beyond about 120 km, so TF-QKD earns its complexity at long distance, where its absolute rate is low. Third, source security: all the protocols here trust the senders’ intensities, phases and random choices, and the preprint review by Arslan and colleagues lists imperfect vacuum, discrete phase randomisation and weak randomness among the source flaws still being analysed.",
        "A reader can check a twin-field claim with five questions.",
      ],
      bullets: [
        "Is the rate asymptotic or finite-size? Liu and colleagues’ 1,002 km is asymptotic; their finite-size key ends at 952 km.",
        "What is the total loss in dB, not only the length? Liu and colleagues’ 156.5 dB at 1,002 km equals the loss of about 783 km of 0.2 dB/km fibre.",
        "What is the clock and effective signal rate? Per-pulse numbers turn into bits per second only through it.",
        "Which bound, and does it include detector efficiency? The crossover distance can move by tens of kilometres with that choice.",
      ],
    },
  ],
  refs: [
    { title: "Overcoming the rate-distance barrier of quantum key distribution without using quantum repeaters", url: "https://www.arxiv.org/pdf/1811.06826", publisher: "arXiv:1811.06826; Nature 557, 400–403 (May 2018) (M. Lucamarini, Z. L. Yuan, J. F. Dynes, A. J. Shields, Toshiba Research Europe)", note: "Opened 27 December 2026. Read the full PDF: protocol with M phase slices, E_M formula and 1.275% at M = 16, conventional and TF key-rate expressions, 200 km and 340 km crossovers, drift of 2.4 and 6.0 rad/ms, visibility above 99.65%, below-1 Hz laser requirement, security assumption and open general-attack proof. Journal volume and pages checked on the RePEc IDEAS record the same day." },
    { title: "Fundamental limits of repeaterless quantum communications", url: "https://arxiv.org/pdf/1510.08863", publisher: "arXiv:1510.08863; Nature Communications (2017) (S. Pirandola, R. Laurenza, C. Ottaviani, L. Banchi)", note: "Opened 27 December 2026. Read the full PDF: secret-key capacity −log₂(1 − η) of the pure-loss channel, the 1.44η high-loss form in bits per channel use, and that the bound allows adaptive local operations with unlimited two-way classical communication." },
    { title: "Phase-Matching Quantum Key Distribution", url: "https://arxiv.org/pdf/1805.05538", publisher: "arXiv:1805.05538; Physical Review X 8, 031043 (2018) (X. Ma, P. Zeng, H. Zhou)", note: "Opened 27 December 2026. Read the full PDF: key rate with 2/M sifting, Appendix B simulation formulas B13–B27 used in this page’s model, Fig. 3(b) parameters (8 × 10⁻⁸, 14.5%, f = 1.15, M = 16, 1.5%), the 418 km reach, the 250 km crossover and the O(√η) statement. Journal details checked on the DOAJ record." },
    { title: "Sending or not sending: Twin-field quantum key distribution with large misalignment", url: "https://arxiv.org/pdf/1805.09222v4", publisher: "arXiv:1805.09222 (X.-B. Wang, Z.-W. Yu, X.-L. Hu, 2018)", note: "Opened 27 December 2026. Read the full PDF: sending probability and Z/X window definitions, key-rate equation (3), phase-error estimate from X windows, simulation values (10⁻¹¹ dark counts, 80% efficiency, f = 1.1) and distances at 0%, 15%, 25%, 35% and 45% misalignment." },
    { title: "Simple security proof of twin-field type quantum key distribution protocol", url: "https://arxiv.org/pdf/1807.07667", publisher: "arXiv:1807.07667; npj Quantum Information 5, 64 (2019) (M. Curty, K. Azuma, H.-K. Lo)", note: "Opened 27 December 2026. Read the full PDF: Protocol 3 with |α⟩ and |−α⟩ key states and phase-randomised test states, no phase post-selection, asymptotic proof claimed against coherent attacks, √η scaling and behaviour at 5% and 15% phase offset. Journal details checked via the DOI page." },
    { title: "Experimental quantum key distribution beyond the repeaterless secret key capacity", url: "https://ar5iv.labs.arxiv.org/html/1910.01951", publisher: "arXiv:1910.01951; Nature Photonics, DOI 10.1038/s41566-019-0377-7 (2019) (M. Minder, M. Pittaluga et al.)", note: "Opened 27 December 2026. Read the full text in the ar5iv rendering and the abstract page: attenuator-based loss up to 90.8 dB, 1 GHz effective clock, 44% and 22 Hz SNSPDs, OPLL below 5°, 0.7 rad/s drift, 96.4% visibility, 213.0 and 270.7 bit/s against 112.0 bit/s SKC0 at 71.1 dB." },
    { title: "600 km repeater-like quantum communications with dual-band stabilisation", url: "https://arxiv.org/pdf/2012.15099", publisher: "arXiv:2012.15099 (M. Pittaluga, M. Minder, M. Lucamarini et al., 2021)", note: "Opened 27 December 2026. Read the full PDF: 605.2 km at 104.8 dB, 0.171 dB/km fibre, 500 MHz clock, TWCC-SNS, 0.778 bit/s and 24 times SKC0, finite-size 1.777 bit/s at 555.2 km, dual-band loops (11,890 to 1.74 rad/s, 0.10 rad residual), noise sources." },
    { title: "Twin-field quantum key distribution over 830-km fibre", url: "https://www.nature.com/articles/s41566-021-00928-2", publisher: "Nature Photonics 16, 154–161 (2022) (S. Wang, Z.-Q. Yin, D.-Y. He et al.)", note: "Opened 27 December 2026. Abstract page only: 833.8 km, an optimised four-phase twin-field protocol, tolerated loss beyond 140 dB and the claim of more than two orders of magnitude over previous rates at similar distances. Full text is subscription-only and was not used." },
    { title: "Experimental Twin-Field Quantum Key Distribution Over 1000 km Fiber Distance", url: "https://arxiv.org/pdf/2303.15795", publisher: "arXiv:2303.15795; Physical Review Letters (2023) (Y. Liu, W.-J. Zhang, C. Jiang, J.-P. Chen et al., J.-W. Pan)", note: "Opened 27 December 2026. Read the full PDF: three-intensity SNS with AOPP, fibre below 0.157 dB/km, 156.5 dB at 1,002 km, per-pulse and bit/s rates at all ten distances, 1 GHz and 351 MHz rates, detector efficiency and dark counts, dual-band references, finite-size result at 952 km, PLOB crossing from 398 km. Journal checked on the Chinese Academy of Sciences news page of 31 May 2023." },
    { title: "Twin-Field Quantum Key Distribution: Protocols, Security, and Open Problems", url: "https://arxiv.org/pdf/2510.26320", publisher: "arXiv:2510.26320 preprint (S. M. Arslan, S. Shahmir, N. Mohammad, S. Al-Kuwari, M. Alhussein, October 2025)", note: "Opened 27 December 2026. Read the PDF: protocol families, phase-slicing error expression, remark on 16 or more discrete phases, listed source flaws and stabilisation approaches. Its experiment table dates some results differently from the original papers, so it is used here only for classification." },
  ],
};
