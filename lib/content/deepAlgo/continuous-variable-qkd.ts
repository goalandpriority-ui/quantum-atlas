import type { DeepProfile } from "../deepTypes";

export const continuousVariableQkd: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What GG02 specified in 2001 and what its first analysis covered",
      body: [
        "Grosshans and Grangier’s preprint, posted on 18 September 2001 and published as Physical Review Letters 88, 057902, gives the protocol in a few lines. Alice draws two numbers, x_A and p_A, from a Gaussian of variance V_A·N₀, where N₀ is the vacuum noise, and sends the coherent state |x_A + i·p_A⟩. Bob measures one quadrature, X or P, chosen at random, and says publicly which one. Alice keeps the matching number and discards the other. Reconciliation and privacy amplification follow, and the paper proposes a sliced reconciliation that reaches more than 90% of the Shannon limit in one example.",
        "The analysis covers individual attacks, in which Eve measures each pulse separately, with the information flowing from Alice to Bob (direct reconciliation). With total variance V = V_A + 1 and line transmission η, the channel adds noise χ = (1 − η)/η relative to the vacuum. The paper’s secret rate is ΔI = ½ log₂[(V + χ)/(1 + Vχ)]. For large modulation this tends to ½ log₂[η/(1 − η)], which is positive only for η > 1/2. The abstract says the security comes from the no-cloning theorem rather than from non-classical effects such as squeezing, and that the scheme needs more than 50% transmission.",
        "The table evaluates the paper’s formula at the three modulation values V_A = 1, 5 and 50 that its figure 1 uses. These numbers were computed for this page; they are not read off the paper’s figure.",
      ],
      table: {
        caption: "Secret bits per pulse from the 2001 GG02 individual-attack formula, direct reconciliation, perfect reconciliation. Computed in NumPy on 27 December 2026. Negative means no key.",
        headers: ["Transmission η", "Loss (dB)", "V_A = 1", "V_A = 5", "V_A = 50", "Large-V_A limit"],
        rows: [
          ["0.9", "0.46", "0.3942", "0.9372", "1.4693", "1.5850"],
          ["0.7", "1.55", "0.1935", "0.4240", "0.5850", "0.6112"],
          ["0.6", "2.22", "0.0963", "0.2075", "0.2809", "0.2925"],
          ["0.5", "3.01", "0", "0", "0", "0"],
          ["0.4", "3.98", "−0.0963", "−0.2075", "−0.2809", "−0.2925"],
        ],
      },
      after: [
        "Two features stand out. At η = 0.5 the rate is exactly zero for every modulation, because V + χ = 1 + Vχ when χ = 1. Below that it is negative and changes sign symmetrically, so modulating harder cannot rescue a lossier line. With 0.2 dB/km fibre, 3.01 dB is about 15 km, which is why the paper’s own range estimate was about 10 km.",
      ],
    },
    {
      heading: "The 3 dB wall and the reverse-reconciliation escape under collective attacks",
      body: [
        "The 2003 Nature paper of Grosshans, Van Assche, Wenger, Brouri, Cerf and Grangier turned the direction of reconciliation around. Instead of Bob guessing what Alice sent, Alice guesses what Bob received, and Bob sends correction information so that Alice can fold the transmission errors into her own data. The authors write that this is in principle secure for any line transmission, against Gaussian individual attacks.",
        "The same contrast holds against the stronger collective attacks, in which Eve stores her probes in a quantum memory and measures them together at the end. For a pure-loss channel the optimal Gaussian attack is a beam splitter: Eve keeps the fraction 1 − T of the light. The table below computes, for V_A = 10 and an ideal detector, the mutual information I_AB, the Holevo bound χ_BE on Eve’s knowledge of Bob’s data (used by reverse reconciliation, RR), the Holevo bound χ_AE on Alice’s data (direct reconciliation, DR), and both key rates with β = 1. The last column is the repeaterless bound −log₂(1 − T), which the lesson Quantum Cryptography covers with its source.",
      ],
      table: {
        caption: "Pure-loss channel, V_A = 10 SNU, ideal homodyne detection, perfect reconciliation, collective attacks. Bits per pulse, computed for this page in NumPy on 27 December 2026 from covariance matrices.",
        headers: ["T", "Loss (dB)", "I_AB", "χ_BE", "χ_AE", "Key, RR", "Key, DR", "Bound −log₂(1 − T)"],
        rows: [
          ["0.9", "0.46", "1.6610", "0.4947", "0.5792", "1.1663", "1.0818", "3.3219"],
          ["0.7", "1.55", "1.5000", "0.8013", "1.0499", "0.6987", "0.4501", "1.7370"],
          ["0.55", "2.60", "1.3502", "0.8689", "1.2680", "0.4813", "0.0822", "1.1520"],
          ["0.5", "3.01", "1.2925", "0.8710", "1.3280", "0.4215", "−0.0355", "1.0000"],
          ["0.3", "5.23", "1.0000", "0.7776", "1.5275", "0.2224", "−0.5275", "0.5146"],
          ["0.1", "10.0", "0.5000", "0.4332", "1.6834", "0.0668", "−1.1834", "0.1520"],
          ["0.01", "20.0", "0.0688", "0.0623", "1.7438", "0.0064", "−1.6750", "0.0145"],
        ],
      },
      after: [
        "The DR key reaches zero slightly before 3 dB at finite modulation. Solving for the crossing gives 2.55 dB at V_A = 2, 2.88 dB at V_A = 10, 2.996 dB at V_A = 100 and 3.009 dB at V_A = 1,000, approaching 10·log₁₀ 2 = 3.0103 dB. χ_AE grows with loss because Eve’s share of the light grows; χ_BE first rises and then falls, because Bob’s outcome contains vacuum noise from his own loss that Eve never sees.",
        "The RR rate falls linearly with T at high loss, like the bound. At 40 dB (T = 10⁻⁴) the RR key with V_A = 10 is 6.38 × 10⁻⁵ bits per pulse against a bound of 1.443 × 10⁻⁴, a ratio of 0.44. So reverse reconciliation removes the 3 dB wall but leaves the protocol a little under half of the best point-to-point rate in this ideal case.",
      ],
    },
    {
      heading: "Tracing one key rate at 50 km through the covariance matrix",
      body: [
        "This is the page’s main worked example. The parameters are illustrative choices, not taken from any experiment: V_A = 4 SNU, 50 km of fibre at 0.2 dB/km so T = 0.1, excess noise ε = 0.02 SNU referred to the channel input, a homodyne receiver with efficiency η = 0.6 and electronic noise v_el = 0.05 SNU that Alice and Bob trust (Eve cannot touch it), and reverse reconciliation.",
        "The model is the standard entanglement-based picture. Alice’s modulated coherent states are equivalent to half of a two-mode squeezed vacuum of variance V = V_A + 1 = 5, with Alice heterodyning her half. Eve replaces the fibre with a beam splitter of transmittance T fed by half of her own entangled pair, whose variance W = 1 + Tε/(1 − T) produces exactly the measured excess noise; this entangling cloner is the optimal Gaussian attack for these moments. Bob’s inefficiency is a second beam splitter of transmittance η fed by a thermal mode inside his laboratory, chosen so that the output carries v_el. The whole six-mode state is pure, so Eve’s entropy and the conditional entropy follow from symplectic eigenvalues.",
        "Laudenbach and colleagues give this covariance-matrix method with a = V_mod + 1, b = T·V_mod + 1 + ξ and c = √(T(V_mod² + 2V_mod)), and the homodyne conditional eigenvalue ν₃ = √(a(a − c²/b)), for a receiver whose noise is all given to Eve. The trusted-receiver version used here was computed numerically by conditioning the six-mode covariance matrix on Bob’s x outcome, and checked against a closed-form expression; the two agree to 12 significant digits.",
      ],
      table: {
        caption: "Step-by-step trace of the 50 km example. Computed in NumPy on 27 December 2026. Entropies use g(ν) = ((ν + 1)/2)·log₂((ν + 1)/2) − ((ν − 1)/2)·log₂((ν − 1)/2).",
        headers: ["Step", "Quantity", "Value"],
        rows: [
          ["1", "Transmittance T = 10^(−0.2·50/10)", "0.1000"],
          ["2", "Line noise χ_line = 1/T − 1 + ε", "9.0200 SNU"],
          ["3", "Receiver noise χ_hom = (1 − η + v_el)/η", "0.7500 SNU"],
          ["4", "Signal at Bob, ηT·V_A", "0.2400 SNU"],
          ["5", "Noise at Bob, 1 + ηTε + v_el", "1.0512 SNU"],
          ["6", "SNR and I_AB = ½ log₂(1 + SNR)", "0.2283 and 0.1483 bits"],
          ["7", "Eve’s symplectic eigenvalues and entropy S(E)", "1.0021, 4.6001; 2.6450 bits"],
          ["8", "Eve’s eigenvalues and entropy given Bob’s x", "1.0009, 4.2527; 2.5231 bits"],
          ["9", "χ_BE = S(E) − S(E | x_B)", "0.1219 bits"],
          ["10", "K = 0.95·I_AB − χ_BE", "0.1409 − 0.1219 = 0.0191 bits"],
          ["11", "K = 0.98·I_AB − χ_BE", "0.1454 − 0.1219 = 0.0235 bits"],
          ["12", "Break-even β_min = χ_BE/I_AB", "0.821"],
          ["13", "Direct reconciliation: χ_AE versus I_AB", "1.146 > 0.148, no key"],
        ],
      },
      after: [
        "Step 5 shows why trusting the receiver matters: the noise Bob sees is dominated by vacuum noise (1) and his own electronics (0.05), while the channel’s excess noise contributes only ηTε = 0.0012. Step 9 shows the narrow margin: Eve’s bound is 82% of what Alice and Bob share. A perfect code would give 0.0265 bits per pulse, so moving from β = 0.95 to 0.98 recovers 0.0044 of the 0.0074 bits lost to imperfect coding.",
      ],
    },
    {
      heading: "Key rate against distance for β = 0.95 and β = 0.98",
      body: [
        "Keeping the same receiver, modulation and input-referred excess noise, the table steps the fibre length from 5 km to 250 km. The β_min column is the reconciliation efficiency below which the key vanishes at that distance; the last column compares the β = 0.98 key with the repeaterless bound. All rates are asymptotic: they ignore finite block size, parameter-estimation uncertainty and frame errors, which reduce real rates further.",
      ],
      table: {
        caption: "Asymptotic key rate in bits per pulse with V_A = 4, ε = 0.02 SNU (input), η = 0.6, v_el = 0.05, homodyne, reverse reconciliation, 0.2 dB/km. Computed in NumPy on 27 December 2026; illustrative parameters.",
        headers: ["Distance", "T", "I_AB", "χ_BE", "β_min", "K, β = 0.95", "K, β = 0.98", "Bound", "K(0.98)/bound"],
        rows: [
          ["5 km", "0.7943", "0.7425", "0.3585", "0.483", "0.3469", "0.3692", "2.282", "0.162"],
          ["10 km", "0.6310", "0.6410", "0.3853", "0.601", "0.2237", "0.2429", "1.438", "0.169"],
          ["25 km", "0.3162", "0.3913", "0.2925", "0.748", "0.0792", "0.0909", "0.548", "0.166"],
          ["50 km", "0.1000", "0.1483", "0.1219", "0.821", "0.0191", "0.0235", "0.152", "0.155"],
          ["75 km", "0.0316", "0.0503", "0.0425", "0.845", "5.26 × 10⁻³", "6.77 × 10⁻³", "0.0464", "0.146"],
          ["100 km", "0.0100", "0.0163", "0.0140", "0.857", "1.52 × 10⁻³", "2.01 × 10⁻³", "0.0145", "0.139"],
          ["150 km", "0.0010", "1.647 × 10⁻³", "1.433 × 10⁻³", "0.870", "1.32 × 10⁻⁴", "1.81 × 10⁻⁴", "1.44 × 10⁻³", "0.125"],
          ["200 km", "10⁻⁴", "1.649 × 10⁻⁴", "1.454 × 10⁻⁴", "0.882", "1.12 × 10⁻⁵", "1.62 × 10⁻⁵", "1.44 × 10⁻⁴", "0.112"],
          ["250 km", "10⁻⁵", "1.649 × 10⁻⁵", "1.473 × 10⁻⁵", "0.893", "9.34 × 10⁻⁷", "1.43 × 10⁻⁶", "1.44 × 10⁻⁵", "0.099"],
        ],
      },
      after: [
        "β_min keeps creeping up with distance, by roughly 0.023 per 100 km beyond 150 km, because Eve’s bound and the shared information both shrink in proportion to T but at slightly different rates. Solving β = β_min for the cut-off gives 83.6 km for a code with β = 0.85, 192.2 km for β = 0.88, 278.9 km for β = 0.90 and 365.8 km for β = 0.92. With β = 0.95 or 0.98 the asymptotic key is still positive at 400 km, where β_min is 0.928; beyond that the numbers are dominated by finite-size effects and by the difficulty of decoding at a signal-to-noise ratio below 10⁻³, so this page does not quote a cut-off for them.",
        "The ratio to the bound falls from about 0.17 to 0.10 over the table. In this receiver model the trusted inefficiency η = 0.6 already costs a factor of about 0.6 in signal, and the code and Eve’s information take the rest.",
      ],
    },
    {
      heading: "Excess noise, where it is referred, and how hard to modulate",
      body: [
        "Excess noise is the quantity a CV-QKD system fights hardest, and it comes with a bookkeeping trap. Laudenbach and colleagues define ξ where it is observed, at Bob’s side, and relate it to the input-referred value by ξ = T·ξ_A. Many experiments quote the input-referred value. The same number read the two ways describes very different channels at long distance, because noise fixed at the output does not shrink with loss.",
      ],
      table: {
        caption: "Break-even reconciliation efficiency β_min = χ_BE/I_AB for input-referred excess noise ε and distance, same receiver and V_A = 4. Computed in NumPy on 27 December 2026. Values above 1 mean no code can give key.",
        headers: ["ε (SNU, input)", "10 km", "25 km", "50 km", "100 km", "150 km", "200 km"],
        rows: [
          ["0", "0.524", "0.695", "0.778", "0.808", "0.811", "0.811"],
          ["0.01", "0.568", "0.725", "0.802", "0.834", "0.842", "0.848"],
          ["0.02", "0.601", "0.748", "0.821", "0.857", "0.870", "0.882"],
          ["0.05", "0.680", "0.806", "0.873", "0.918", "0.948", "0.977"],
          ["0.10", "0.784", "0.886", "0.948", "1.011", "1.068", "1.125"],
        ],
      },
      after: [
        "With no excess noise at all, β_min levels off near 0.81, a floor set by loss and the trusted receiver. At ε = 0.05 the key ends at 153.6 km with β = 0.95 and at 205.7 km with β = 0.98; at ε = 0.10 it ends at 51.6 km and 73.7 km. Each step in code quality buys tens of kilometres only while the noise is low.",
        "If ξ = 0.02 SNU is instead held fixed at the channel output, the key ends at 38.5 km with β = 0.95 and 41.6 km with β = 0.98, against more than 400 km for the input-referred reading. A distance claim is meaningless without knowing which convention, and which reference point, the excess noise uses.",
        "Modulation variance has an optimum that depends on β. At 100 km with ε = 0.02, the β = 0.95 key is 8.66 × 10⁻⁴ bits per pulse at V_A = 1, 1.52 × 10⁻³ at V_A = 4 and negative at V_A = 20; the β = 0.98 key is 9.89 × 10⁻⁴ at V_A = 1, 2.12 × 10⁻³ at V_A = 6 and 1.53 × 10⁻³ at V_A = 20. Stronger modulation raises I_AB, but the unrecovered fraction (1 − β)·I_AB grows with it, so a worse code needs gentler modulation. Jouguet and colleagues report adjusting V_A in real time, roughly between 1 and 10 SNU.",
      ],
    },
    {
      heading: "What trusting the receiver is worth",
      body: [
        "The example so far assumes that Eve cannot touch Bob’s detector inefficiency and electronic noise, the usual trusted-receiver or realistic model. A stricter model gives every bit of noise to Eve: the receiver is folded into the channel, with total transmittance ηT and output excess noise ηTε + v_el. The listing below implements the formulas of Laudenbach and colleagues for that untrusted case.",
      ],
      code: {
        caption: "Untrusted-receiver key rate with the covariance-matrix formulas (homodyne, reverse reconciliation). Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. Output: 2 km K(0.95) = +0.0872, K(0.98) = +0.1114; 5 km +0.0420, +0.0643; 8 km +0.0062, +0.0266; 10 km −0.0137, +0.0055; 12 km −0.0311, −0.0130 bits per pulse.",
        lines: [
          "import numpy as np",
          "def g(n):",
          "    n = np.asarray(n, float); a, b = (n + 1) / 2, np.maximum((n - 1) / 2, 1e-300)",
          "    return np.where(n > 1 + 1e-12, a * np.log2(a) - b * np.log2(b), 0.0)",
          "def key_rate(Vmod, T, xi, beta):",
          "    a, b = Vmod + 1, T * Vmod + 1 + xi",
          "    c = np.sqrt(T * (Vmod**2 + 2 * Vmod))",
          "    z = np.sqrt((a + b)**2 - 4 * c**2)",
          "    n1, n2 = (z + (b - a)) / 2, (z - (b - a)) / 2",
          "    n3 = np.sqrt(a * (a - c**2 / b))",
          "    I_AB = 0.5 * np.log2(1 + T * Vmod / (1 + xi))",
          "    chi = g(n1) + g(n2) - g(n3)",
          "    return beta * I_AB - chi",
          "eta, vel, eps = 0.6, 0.05, 0.02",
          "for L in [2, 5, 8, 10, 12]:",
          "    T = 10 ** (-0.02 * L)",
          "    Ttot, xi = eta * T, eta * T * eps + vel",
          "    print(L, key_rate(4, Ttot, xi, 0.95), key_rate(4, Ttot, xi, 0.98))",
        ],
      },
      after: [
        "The difference is drastic. With β = 0.98 the trusted model gives 0.369 bits per pulse at 5 km and 0.243 at 10 km; the untrusted model gives 0.064 and 0.0055, and its key ends at 10.6 km (8.6 km with β = 0.95). The reason is that 40% inefficiency and 0.05 SNU of electronic noise, handed to Eve, look like a 2.2 dB lossy and noisy channel before the fibre even starts. Long-distance CV-QKD results therefore depend on calibrating η and v_el precisely and on the assumption that Eve cannot alter them; this is the gap that measurement-device-independent CV schemes try to close.",
      ],
    },
    {
      heading: "From individual attacks to finite-size security against general attacks",
      body: [
        "The security analysis grew in four stages. GG02 and the 2003 experiment covered individual Gaussian attacks. In 2006 Garcia-Patron and Cerf (Physical Review Letters 97, 190503) showed, in the words of their abstract, that if the channel is estimated from the quadrature covariance matrix, Gaussian attacks are optimal against all eavesdropping strategies; their proof combines an entanglement-based description with the extremality of Gaussian states. In the same volume (97, 190502) Navascués, Grosshans and Acín proved that a Gaussian unitary attack is optimal for all the key-rate bounds they consider, provided the honest parties know the first and second moments of their data. Together these justify computing χ_BE from a covariance matrix, as the sections above do.",
        "Asymptotic rates assume infinitely many pulses. Laudenbach and colleagues write the practical rate as K = f_sym·(1 − FER)·(1 − ν)·(β·I_AB − χ_EB), where f_sym is the symbol rate, FER the frame error rate of the code and ν the fraction of symbols spent on parameter estimation. Finite-size proofs subtract a further term that shrinks with block length and widen the confidence intervals on T and ξ, which is why experiments use blocks of 10⁸ points or more.",
        "Leverrier’s 2017 paper gives the step from collective to general attacks for protocols that exchange coherent states and measure all modes by heterodyne detection, such as the no-switching protocol, once the classical data are symmetrised. Security against Gaussian collective attacks then implies security against general attacks with the security parameter worsened polynomially, ε′ = (K⁴/50)·ε, where K depends on the block length and the energy-test parameters, an O(n⁴) loss. The paper says it targets block lengths of roughly 10⁶ to 10⁹, cites earlier work for composable security against collective attacks, and leaves the removal of the active symmetrisation step open.",
        "Discrete modulation is the other frontier. A real modulator produces a finite constellation, not a continuous Gaussian. Lin, Upadhyaya and Lütkenhaus (Physical Review X 9, 041064, 2019) analysed quaternary modulation with four coherent states against collective attacks in the asymptotic limit, using a numerical method. They report key rates comparable to Gaussian modulation with experimentally feasible parameters, and higher rates with postselection combined with reverse reconciliation. General-attack, finite-size proofs for such constellations are harder than for Gaussian modulation.",
      ],
      bullets: [
        "Individual attacks, direct reconciliation: GG02, 2001; 3 dB limit.",
        "Individual attacks, reverse reconciliation: Grosshans and colleagues, Nature 2003.",
        "Collective attacks, Gaussian optimality: Garcia-Patron and Cerf; Navascués, Grosshans and Acín, both 2006.",
        "General attacks via a Gaussian de Finetti reduction, heterodyne and symmetrised: Leverrier, 2017.",
        "Discrete four-state modulation, collective attacks, asymptotic: Lin, Upadhyaya and Lütkenhaus, 2019.",
      ],
      after: [
        "Heterodyne detection changes the information balance as well as the proofs. Its mutual information is log₂(1 + ½·T·V_mod/(1 + ½·ξ)), with μ = 2 in Laudenbach’s notation, against ½ log₂(1 + T·V_mod/(1 + ξ)) for homodyne. For an ideal channel with V_A = 4 and T = 0.5 that is 1.00 bit per pulse against 0.79, in line with Weedbrook and colleagues’ statement that the no-switching rate is always higher and approaches double at large modulation. Eve’s bound changes too, so the key-rate gain is smaller than the gain in I_AB.",
      ],
    },
    {
      heading: "What the 2003, 2013 and 2020 experiments reported",
      body: [
        "The three experiments below show how the field moved from a lossless bench test to links of hundreds of kilometres. All values are the authors’ reported values, read from the arXiv full texts on 27 December 2026.",
      ],
      table: {
        caption: "Selected CV-QKD experiments as reported by their authors. Rates are net secret-key rates under each paper’s own security model.",
        headers: ["Year and paper", "Link", "Repetition rate", "Receiver", "β", "Reported key rate", "Security model and caveats"],
        rows: [
          ["2003, Grosshans et al., Nature 421, 238", "0 to 3.1 dB line loss, 780 nm", "800 kHz, 120 ns pulses", "Homodyne, efficiency 0.81 (0.84 for the 3 dB data)", "88% at 0 dB; 78% at 3.1 dB", "1,690 kbit/s at 0 dB; 75 kbit/s at 3.1 dB", "Gaussian individual attacks; phase scanned deterministically, so no genuine secret key strictly distributed"],
          ["2013, Jouguet et al., Nature Photonics", "80.5 km standard fibre, 16.1 dB", "1 MHz, 100 ns pulses", "Pulsed balanced homodyne, η = 0.552, v_el = 0.015", "About 0.95 (multi-edge LDPC)", "More than 10 kbit/s at 25 km; a few hundred bit/s at 80.5 km", "Collective attacks, finite size, ε = 10⁻¹⁰, blocks of 10⁸ to 10⁹"],
          ["2020, Zhang et al., PRL 125, 010502", "202.81 km ultralow-loss fibre, 32.45 dB", "5 MHz", "η = 0.6134, v_el = 0.1523; local oscillator sent with the signal", "98% (Raptor codes, multidimensional)", "6.214 bit/s", "Finite-size formula with worst-case parameter estimates; authors note transmitted-LO side channels"],
        ],
      },
      after: [
        "Zhang and colleagues also report rates at shorter lengths of the same fibre: 2.78 × 10⁵ bit/s at 27.27 km (4.36 dB, β = 95%), 1.18 × 10⁴ bit/s at 99.31 km (15.89 dB, β = 96%) and 318.85 bit/s at 140.52 km (23.46 dB, β = 96%). At 202.81 km they report V_A = 7.65 SNU, an SNR of 0.0023, excess noise ξ = 0.0081 SNU with a worst-case estimate of 0.0383, a system overhead of 10% and a frame error rate of 90%.",
        "As a cross-check, this page’s asymptotic model with those parameters gives an SNR of 0.00232, matching the reported 0.0023. Reading ξ as input-referred, it gives K = 1.30 × 10⁻⁴ bits per pulse with β = 0.98, or about 58 bit/s after the paper’s overheads (5 MHz × 0.9 × 0.1); with the worst-case 0.0383 it gives about 25 bit/s. The reported finite-size 6.214 bit/s is below both, as it should be once the finite-size term is subtracted. Read as output-referred, the same ξ gives Eve more information than Bob, so the reported key only makes sense with input-referred noise; that is this page’s inference, not a statement in the paper.",
      ],
    },
    {
      heading: "Reading a CV-QKD distance or key-rate claim",
      body: [
        "CV-QKD results are easy to misread because several numbers that sound alike are not. The checklist below follows from the computations and papers above.",
      ],
      bullets: [
        "Convert distance to loss. 202.81 km at 0.16 dB/km is 32.45 dB, the same as about 162 km of 0.2 dB/km fibre; loss, not kilometres, sets the rate.",
        "Ask for the reconciliation efficiency and frame error rate. A 90% frame error rate, as in the 2020 record, discards nine blocks in ten.",
        "Ask where excess noise is referred. The same 0.02 SNU gives a 41.6 km reach read at the output and more than 400 km read at the input in this page’s model.",
        "Check whether the receiver is trusted. In this page’s example an untrusted receiver cuts the reach from hundreds of kilometres to about 10 km.",
        "Check the security model: individual, collective or general attacks; asymptotic or finite-size; Gaussian or discrete modulation; transmitted or locally generated local oscillator.",
        "Compare with the repeaterless bound −log₂(1 − T). No point-to-point CV-QKD rate can exceed it; this page’s illustrative system reaches 10% to 17% of it.",
        "Treat bits per second as tied to the repetition rate and overheads. Bits per pulse is the comparable figure across systems.",
      ],
      after: [
        "Open questions include finite-size general-attack proofs for discrete constellations, removing the active symmetrisation in Leverrier’s reduction, decoding efficiently at signal-to-noise ratios near 10⁻³ with β close to 1, and receivers whose noise does not have to be trusted at all.",
      ],
    },
  ],
  refs: [
    { title: "Continuous variable quantum cryptography using coherent states", url: "https://arxiv.org/abs/quant-ph/0109084", publisher: "F. Grosshans, P. Grangier, arXiv:quant-ph/0109084 (Physical Review Letters 88, 057902, 2002)", note: "Opened 27 December 2026. Read: abstract page and the full PDF of the same arXiv entry. Checked the submission date of 18 September 2001, the DOI, the Gaussian modulation of variance V_A·N₀, the random X or P measurement with public announcement, the formulas χ = (1 − η)/η and ΔI = ½ log₂[(V + χ)/(1 + Vχ)], the 50% transmission (3 dB) requirement against individual attacks, the no-cloning basis of security, the figure values V_A = 1, 5, 50 and the 10 km range estimate." },
    { title: "Quantum key distribution using gaussian-modulated coherent states (full text)", url: "https://arxiv.org/pdf/quant-ph/0312016", publisher: "F. Grosshans, G. Van Assche, J. Wenger, R. Brouri, N. J. Cerf, P. Grangier, arXiv:quant-ph/0312016 (Nature 421, 238–241, 2003)", note: "Opened 27 December 2026. Read: full PDF. Checked the reverse reconciliation idea, 780 nm 120 ns pulses at 800 kHz, homodyne efficiency 0.81 (0.84 for 3 dB data), net rates 1,690, 470, 185 and 75 kbit/s at 0, 1.0, 1.7 and 3.1 dB, V = 27 at 3.1 dB, reconciliation efficiencies 88% and 78%, and the authors’ caveats on deterministic phase scanning and Gaussian individual attacks." },
    { title: "Quantum Cryptography without Switching (full text)", url: "https://arxiv.org/pdf/quant-ph/0405105", publisher: "C. Weedbrook, A. M. Lance, W. P. Bowen, T. Symul, T. C. Ralph, P. K. Lam, arXiv:quant-ph/0405105 (Physical Review Letters 93, 170504, 2004)", note: "Opened 27 December 2026. Read: abstract page and full PDF. Checked the simultaneous measurement of amplitude and phase with a 50/50 beam splitter, the removal of basis switching, the key-rate expressions in equations 7 and 8, and the statement that the rate is always higher than the single-quadrature rate and approaches double for large variance and high efficiency." },
    { title: "Unconditional optimality of Gaussian attacks against continuous-variable QKD", url: "https://arxiv.org/abs/quant-ph/0608032", publisher: "R. Garcia-Patron, N. J. Cerf, arXiv:quant-ph/0608032 (Physical Review Letters 97, 190503, 2006)", note: "Opened 27 December 2026. Read: abstract page. Checked the submission date of 4 August 2006, the DOI, and the abstract’s claim that Gaussian attacks are optimal against all eavesdropping strategies when the channel is estimated from the quadrature covariance matrix, proved via an entanglement-based description and Gaussian extremality." },
    { title: "Optimality of Gaussian Attacks in Continuous Variable Quantum Cryptography", url: "https://arxiv.org/abs/quant-ph/0608034", publisher: "M. Navascués, F. Grosshans, A. Acín, arXiv:quant-ph/0608034 (Physical Review Letters 97, 190502, 2006)", note: "Opened 27 December 2026. Read: abstract page. Checked the submission date of 3 August 2006, the DOI, and the claim that a Gaussian unitary attack is optimal for all key-rate bounds considered when the first and second moments of the canonical variables are known." },
    { title: "Security of continuous-variable quantum key distribution via a Gaussian de Finetti reduction (full text)", url: "https://arxiv.org/pdf/1701.03393", publisher: "A. Leverrier, arXiv:1701.03393 (Physical Review Letters 118, 200501, 2017)", note: "Opened 27 December 2026. Read: abstract page and full PDF. Checked the restriction to coherent-state protocols with heterodyne detection (no-switching and an MDI protocol), the need for symmetrisation, the reduction from general attacks to Gaussian collective attacks, ε′ = (K⁴/50)·ε and the O(n⁴) loss, the target block lengths of about 10⁶ to 10⁹, and the open question of removing active symmetrisation." },
    { title: "Experimental demonstration of long-distance continuous-variable quantum key distribution (full text)", url: "https://arxiv.org/pdf/1210.6216", publisher: "P. Jouguet, S. Kunz-Jacques, A. Leverrier, P. Grangier, E. Diamanti, arXiv:1210.6216 (Nature Photonics, DOI 10.1038/NPHOTON.2013.63, 2013)", note: "Opened 27 December 2026. Read: abstract page and full PDF. Checked 80.5 km and 16.1 dB, 1 MHz with 100 ns pulses, η = 0.552 and v_el = 0.015, β about 0.95 with multi-edge LDPC codes, SNR values 1.1, 0.17 and 0.08, rates above 10 kbit/s at 25 km and a few hundred bit/s at 80.5 km, blocks of 10⁸ to 10⁹, ε = 10⁻¹⁰, and V_A adjusted between roughly 1 and 10 SNU." },
    { title: "Long-Distance Continuous-Variable Quantum Key Distribution over 202.81 km of Fiber (full text)", url: "https://arxiv.org/pdf/2001.02555", publisher: "Y.-C. Zhang, Z. Chen, S. Pirandola, X. Wang, C. Zhou, B. Chu, Y. Zhao, B. Xu, S. Yu, H. Guo, arXiv:2001.02555 (Physical Review Letters 125, 010502, 2020)", note: "Opened 27 December 2026. Read: abstract page and full PDF. Checked 0.16 dB/km ultralow-loss fibre, 32.45 dB at 202.81 km, the rate table from 27.27 km to 202.81 km (6.214 bit/s at the longest), β from 95% to 98%, 5 MHz, V_A = 7.65, SNR 0.0023, ξ = 0.0081 with worst case 0.0383, η = 0.6134, v_el = 0.1523, overhead 10%, FER 90%, the finite-size rate formula and the note on transmitted local oscillator side channels." },
    { title: "Continuous-Variable Quantum Key Distribution with Gaussian Modulation – The Theory of Practical Implementations (full text)", url: "https://arxiv.org/pdf/1703.09278", publisher: "F. Laudenbach, C. Pacher, C.-H. F. Fung, A. Poppe, M. Peev, B. Schrenk, M. Hentschel, P. Walther, H. Hübel, arXiv:1703.09278", note: "Opened 27 December 2026. Read: full PDF, first 100,000 characters. Checked the covariance matrix entries a, b, c, the symplectic eigenvalue formulas, the homodyne and heterodyne conditional eigenvalues, the mutual information with μ = 1 or 2, the output-referred definition of excess noise with ξ = T·ξ_A, the detector noise expression and the practical key-rate formula with f_sym, FER and ν." },
    { title: "Asymptotic security analysis of discrete-modulated continuous-variable quantum key distribution", url: "https://arxiv.org/abs/1905.10896v1", publisher: "J. Lin, T. Upadhyaya, N. Lütkenhaus, arXiv:1905.10896 (Physical Review X 9, 041064, 2019)", note: "Opened 27 December 2026. Read: abstract page. Checked the quaternary (four-state) modulation, the collective-attack asymptotic setting, the numerical method, the claim of key rates comparable to Gaussian modulation with feasible parameters, and the improvement from postselection with reverse reconciliation." },
  ],
};
