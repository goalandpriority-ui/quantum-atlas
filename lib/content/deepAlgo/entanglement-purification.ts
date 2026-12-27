import type { DeepProfile } from "../deepTypes";

export const entanglementPurification: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What BBPSSW, DEJMPS and BDSW each proved",
      body: [
        "The three founding papers answer different questions, and later writing often blurs them. Reading the full texts side by side gives the following split.",
        "BBPSSW (arXiv:quant-ph/9511027, Physical Review Letters 76, 722) prove existence. Their recurrence step takes two Werner pairs, applies a unilateral σ_y rotation that turns each singlet-based Werner state into a Φ⁺-based one, a bilateral XOR (their name for the pair of CNOTs), and a Z measurement on the target pair; the source is kept when the target spins come out parallel and is then rotated back and twirled. The printed map is F′ = [F² + (1 − F)²/9] / [F² + 2F(1 − F)/3 + 5(1 − F)²/9], which exceeds F for every 1/2 < F < 1. Their abstract states the result as a positive yield D(M) > 0 whenever the singlet fidelity exceeds 1/2. They also describe a breeding method that uses parity tests like classical error-correcting codes, with asymptotic yield 1 − S(W), positive for Werner fidelity above 0.8107 (their Eq. 8), and a non-breeding variant with the same yield that needs only one-way classical communication.",
        "DEJMPS (arXiv:quant-ph/9604039, Physical Review Letters 77, 2818) prove convergence for a broader class and speed. They work with the four Bell-basis weights {A, B, C, D} and drop the twirl. Alice applies a π/2 rotation about x to each of her qubits and Bob the inverse; the bilateral CNOT and Z measurements follow, and the control pair is kept when outcomes coincide. Their map is A′ = (A² + B²)/N, B′ = 2CD/N, C′ = (C² + D²)/N, D′ = 2AB/N with N = (A + B)² + (C + D)². They show that A > 1/2 stays above 1/2, that A = 1 is the only fixed point with A > 1/2 and is locally attracting, and that A need not increase every round; global convergence in that region is supported by computer simulation rather than proof. They describe the scheme as about 1000 times more efficient than BBPSSW for A near 0.5, while still discarding at least half the pairs each round.",
        "BDSW (arXiv:quant-ph/9604024, Physical Review A 54, 3824) set the theory. They define the entanglement of formation E as the least average entanglement of any pure-state ensemble realising a state, and the one-way and two-way distillable entanglements D₁ and D₂, with D₁ ≤ D₂ ≤ E. They prove that a one-way purification protocol applied to halves of EPR pairs sent through a channel is equivalent to a quantum error-correcting code with the same rate, so D₁ equals the channel’s quantum capacity for Bell-diagonal states. They name the hashing protocol, give an exact formula for E of Bell-diagonal states, and give a five-qubit single-error-correcting code.",
      ],
      bullets: [
        "Existence and threshold for Werner states: BBPSSW, 1995.",
        "Faster recurrence for all Bell-diagonal states with a weight above 1/2, motivated by key distribution: DEJMPS, 1996.",
        "Definitions of distillable entanglement, the one-way equivalence with codes, and the hashing protocol by name: BDSW, 1996.",
      ],
    },
    {
      heading: "Worked example: from F = 0.75 to F ≥ 0.99, round by round",
      body: [
        "The starting point is a Werner state with F = 0.75: weight 0.75 on |Φ⁺⟩ and 0.0833 on each of |Ψ⁻⟩, |Ψ⁺⟩ and |Φ⁻⟩. This value was chosen because it is the input fidelity Pan and colleagues quote in their 2003 photon experiment, and because the site’s lesson and dictionary entry already work through F = 0.7, 0.8 and 0.85. Local gates are assumed perfect; every number below comes from iterating the two published maps in NumPy, and round one was confirmed by a full density-matrix simulation in the next section.",
        "The yield column multiplies P/2 over the rounds: P is the probability the parity check passes, and the 1/2 accounts for the target pair that is always consumed. Its inverse is the expected number of raw pairs per output pair, assuming an unlimited supply that can always be paired up.",
      ],
      table: {
        caption: "BBPSSW and DEJMPS iterated from Werner F = 0.75 with ideal gates. P = success probability of that round; pairs = expected raw pairs per surviving pair. QuantumAtlas calculation, 27 December 2026.",
        headers: ["Round", "BBPSSW F", "BBPSSW P", "BBPSSW pairs", "DEJMPS F", "DEJMPS P", "DEJMPS pairs"],
        rows: [
          ["1", "0.7885", "0.7222", "2.8", "0.7885", "0.7222", "2.8"],
          ["2", "0.8270", "0.7577", "7.3", "0.9024", "0.6893", "8.0"],
          ["3", "0.8635", "0.7959", "18.4", "0.9700", "0.8395", "19.1"],
          ["4", "0.8959", "0.8345", "44.0", "0.9899", "0.9505", "40.3"],
          ["5", "0.9231", "0.8708", "101", "0.9995", "0.9804", "82.2"],
          ["6", "0.9446", "0.9027", "224", "0.99998", "0.9990", "164"],
          ["7", "0.9610", "0.9289", "482", "above 0.99999", "1.0000", "329"],
          ["8", "0.9730", "0.9493", "1,016", "above 0.99999", "1.0000", "658"],
        ],
      },
      after: [
        "Three things stand out. First, round one is identical for both protocols, because a Werner input is already symmetric. Second, DEJMPS gain most in round two (0.789 to 0.902) even though their success probability dips from 0.722 to 0.689: the round is spent catching the phase error that the first round left behind. Third, once DEJMPS pass about 0.999, each further round still halves the pairs while adding almost nothing, so stopping at the target matters.",
        "Reaching the targets: F ≥ 0.9 takes 2 DEJMPS rounds (8.0 pairs) against 5 BBPSSW rounds (101 pairs); F ≥ 0.95 takes 3 rounds (19.1 pairs) against 7 (482); F ≥ 0.99 takes 5 rounds (82.2 pairs, landing at 0.9995) against 11 (about 8,780 pairs, landing at 0.9915). DEJMPS round four stops at 0.98991, just short of 0.99, which is why a fifth round is needed. If every round succeeded, r rounds would cost exactly 2^r pairs; the gap between 2⁵ = 32 and 82 is the price of failed checks.",
        "For teleportation through the purified pair, a NumPy average over random input states reproduces the average teleportation fidelity (2F + 1)/3 for a Werner channel: 0.8333 at F = 0.75, 0.9333 at F = 0.9 and 0.9933 at F = 0.99. At F = 1/2 the same expression gives 2/3, the classical limit that the teleportation page derives; the teleportation page uses the same formula for its own examples.",
      ],
    },
    {
      heading: "Checking one round with a 16 × 16 density matrix",
      body: [
        "Closed-form maps are easy to mistype, so round one was rebuilt from scratch. The two pairs were placed in the qubit order A₁ B₁ A₂ B₂ as ρ ⊗ ρ, a 16 × 16 matrix. CNOT(A₁ → A₂) and CNOT(B₁ → B₂) were applied as permutation matrices, the state was projected onto the four basis states in which A₂ and B₂ agree, and the trace of the projected matrix gave the success probability. Tracing out A₂ B₂ and normalising gave the kept pair.",
        "For the Werner input at F = 0.75 the simulation returned P = 0.722222 and ⟨Φ⁺|ρ′|Φ⁺⟩ = 0.788462, equal to the BBPSSW formula to six digits. The kept pair, before any re-twirl, has Bell weights (Φ⁺, Ψ⁻, Ψ⁺, Φ⁻) = (0.788462, 0.019231, 0.019231, 0.173077). The bit-flip weights fell from 0.0833 to 0.0192, while the phase-flip weight on |Φ⁻⟩ doubled. That is the parity check at work: it removes bit-flip errors and leaves phase errors untouched, plus some phase noise copied back from the target.",
        "The DEJMPS map was checked the same way on that round-one output, with Rx(π/2) on both of Alice’s qubits and Rx(−π/2) on both of Bob’s before the CNOTs. The simulation gave N = 0.689349 and kept weights (0.902361, 0.009657, 0.043991, 0.043991), identical to the map, with all off-diagonal Bell-basis elements below 10⁻¹⁶. The rotation swapped the large |Φ⁻⟩ weight into a position the next parity check sees.",
        "A third check added the depolarizing noise model of the noisy-gates section below, at p = 0.99, to the same circuit: the simulated N = 0.681885 and kept weights (0.887912, 0.012200, 0.045545, 0.054343) matched the noisy map exactly, which confirms that depolarizing each qubit of a Bell-diagonal pair simply mixes in p² of the state and 1 − p² of white noise.",
      ],
    },
    {
      heading: "Hashing, breeding and the ceiling on yield",
      body: [
        "Recurrence protocols are wasteful by design. BBPSSW call their yield rather poor and note that it tends to zero as the output fidelity approaches 1. The fix in all three papers is to finish with an asymptotic protocol. BDSW’s hashing protocol and BBPSSW’s breeding protocol both reach 1 − S(ρ) perfect pairs per input pair in the limit of large blocks, where for a Bell-diagonal state S(ρ) is the Shannon entropy of the four Bell weights. For a Werner state that is 1 − H(F, (1 − F)/3, (1 − F)/3, (1 − F)/3).",
        "The upper bound comes from BDSW: no protocol can distil more than the entanglement of formation E. For Bell-diagonal states they give E = h(1/2 + √(f(1 − f))) when the largest weight f exceeds 1/2, with h the binary entropy. As a check of our code, this formula gives E(W₅/₈) = 0.1176, matching the 0.117 ebits BDSW quote for the Werner state with F = 5/8.",
      ],
      table: {
        caption: "Hashing yield 1 − S against the entanglement-of-formation upper bound for Werner pairs, and the average teleportation fidelity (2F + 1)/3. A negative 1 − S means hashing alone yields nothing. QuantumAtlas calculation.",
        headers: ["F", "Hashing yield 1 − S", "Upper bound E (ebits)", "Teleportation fidelity"],
        rows: [
          ["0.75", "−0.2075 (none)", "0.3546", "0.8333"],
          ["0.80", "−0.0389 (none)", "0.4690", "0.8667"],
          ["0.8107", "0.0000", "0.4946", "0.8738"],
          ["0.82", "0.0346", "0.5172", "0.8800"],
          ["0.85", "0.1524", "0.5919", "0.9000"],
          ["0.88", "0.2804", "0.6691", "0.9200"],
          ["0.92", "0.4710", "0.7758", "0.9467"],
          ["0.96", "0.6943", "0.8862", "0.9733"],
          ["0.98", "0.8269", "0.9427", "0.9867"],
        ],
      },
      after: [
        "The root of 1 − S = 0 for Werner states, found numerically, is F = 0.81071, matching the 0.8107 printed by BBPSSW and BDSW. The gap between the second and third columns is the part of the entanglement that hashing cannot reach; BDSW report a one-way protocol that works slightly lower, near F ≈ 0.8096.",
        "Our pairs start at 0.75, below the hashing threshold, so the natural plan is a few recurrence rounds and then hashing on what remains. The total asymptotic yield is then (fraction of pairs kept after k rounds) × (1 − S after k rounds). With DEJMPS: k = 1 gives 0.361 × 0.0724 = 0.0262; k = 2 gives 0.1245 × 0.4051 = 0.0504; k = 3 gives 0.0522 × 0.7698 = 0.0402; k = 4 gives 0.0248 × 0.9145 = 0.0227. The best is two rounds, about 0.050 perfect pairs per raw pair, or 19.8 raw pairs per output, and the output is perfect in the large-block limit rather than merely above 0.99.",
        "With BBPSSW in place of DEJMPS, hashing becomes possible only after two rounds (F = 0.827), and the best total is 0.0114 after three rounds, about 88 raw pairs per perfect pair. Both are well under the bound E(W₀.₇₅) = 0.3546. These hybrid figures assume perfect gates and blocks large enough for the asymptotic formula; finite blocks do worse.",
      ],
    },
    {
      heading: "Noisy local gates: fixed points and the four per cent figure",
      body: [
        "The ideal maps say purification can reach any fidelity. Real CNOTs are noisy, and the noise lands on the very pair being cleaned. Dür and Briegel’s 2007 review models this by passing every qubit through a depolarizing map before each two-qubit gate, M ρ = pρ + (1 − p)/4 Σⱼ σⱼ ρ σⱼ, where the sum runs over the identity and the three Pauli matrices. For a Werner pair written with parameter x (F = (3x + 1)/4), this multiplies x by p², and the BBPSSW recursion becomes x′ = (4x²p⁴ + 2xp²)/(3x²p⁴ + 3).",
        "Setting x′ = x gives two fixed points, x± = 2/3 ± (1/3)√(4 + 6/p² − 9/p⁴). The upper one is the maximum reachable fidelity F_max = (3x₊ + 1)/4; the lower one is the minimum fidelity that still improves. The two merge when the square root vanishes, at p_min = 0.9628 by the review’s figure and 0.96283 by our root-finder; the review summarises this as errors of the order of four per cent being tolerable. Our simulation of one noisy round from F = 0.75 matched the recursion at p = 1, 0.99 and 0.98 (F′ = 0.788462, 0.778148 and 0.767805).",
        "The review states, from numerical work, that DEJMPS has a higher F_max, a lower F_min and a smaller p_min than BBPSSW under the same noise. We iterated the DEJMPS map with the same depolarizing step, starting from F = 0.75, to see what that means for this page’s example.",
      ],
      table: {
        caption: "Effect of per-qubit depolarizing parameter p on purification from Werner F = 0.75. BBPSSW columns from the Dür–Briegel fixed-point formula; DEJMPS columns by iterating the noisy map (limit after many rounds; rounds and expected raw pairs to reach F ≥ 0.95). QuantumAtlas calculation.",
        headers: ["p (error 1 − p)", "BBPSSW F_max", "BBPSSW F_min", "DEJMPS limit", "DEJMPS to F ≥ 0.95"],
        rows: [
          ["1 (0%)", "1", "0.5", "1", "3 rounds, 19.1 pairs"],
          ["0.995 (0.5%)", "0.9843", "0.5157", "0.9948", "3 rounds, 20.1 pairs"],
          ["0.99 (1%)", "0.9669", "0.5331", "0.9891", "4 rounds, 47.1 pairs"],
          ["0.98 (2%)", "0.9250", "0.5750", "0.9762", "5 rounds, 127 pairs"],
          ["0.97 (3%)", "0.8648", "0.6352", "0.9606", "7 rounds, 866 pairs"],
          ["0.965 (3.5%)", "0.8136", "0.6864", "0.9515", "10 rounds, about 13,400 pairs"],
          ["0.96 (4%)", "none (below p_min)", "none", "0.9412", "never"],
        ],
      },
      code: {
        caption: "DEJMPS iteration with optional depolarizing noise, from Werner F = 0.75. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. Output below.",
        lines: [
          "import numpy as np",
          "def dejmps(w, p=1.0):",
          "    A, B, C, D = p * p * np.asarray(w) + (1 - p * p) / 4",
          "    N = (A + B) ** 2 + (C + D) ** 2",
          "    return np.array([A*A + B*B, 2*C*D, C*C + D*D, 2*A*B]) / N, N",
          "for p in (1.0, 0.99):",
          "    w, kept = np.array([0.75, 0.25/3, 0.25/3, 0.25/3]), 1.0",
          "    for r in range(1, 6):",
          "        w, N = dejmps(w, p); kept *= N / 2",
          "        print(p, r, round(w[0], 4), round(N, 4), round(1/kept, 1))",
          "# p = 1.0:  F = 0.7885, 0.9024, 0.9700, 0.9899, 0.9995  pairs 2.8, 8.0, 19.1, 40.3, 82.2",
          "# p = 0.99: F = 0.7781, 0.8779, 0.9427, 0.9686, 0.9854  pairs 2.8, 8.3, 21.0, 47.1, 102.0",
        ],
      },
      after: [
        "The listing above is a condensed form of the saved script; the two comment lines give the printed fidelities and pair counts. Two lessons follow. A 1% gate error costs little at moderate targets (47 instead of 19 pairs for F ≥ 0.95) but makes F = 0.99 unreachable from this start, because the DEJMPS limit is 0.9891. And between about 3% and 4% error the cost explodes: at p = 0.965 DEJMPS still crawls to 0.95 but needs about 13,400 raw pairs, while BBPSSW cannot exceed 0.81. From F = 0.75 our DEJMPS iteration still climbs at p = 0.932 and collapses to 0.25 at p = 0.9315, so with this start and this noise model DEJMPS tolerates roughly 7% error per qubit, against BBPSSW’s 3.7%.",
        "For comparison with the ideal table: noisy BBPSSW at p = 0.995 needs 8 rounds and about 1,250 raw pairs to pass 0.95, against 7 rounds and 482 pairs with perfect gates. These are model numbers under one specific noise channel; measurement errors, memory decay and correlated noise move them, and Dür and Briegel report tolerable errors of about three per cent for BBPSSW and five per cent for DEJMPS when measurement errors of similar size are included.",
      ],
    },
    {
      heading: "Laboratory demonstrations from 2003 to 2025",
      body: [
        "The experiments below are laboratory demonstrations over metres or within one setup; none distilled pairs across a deployed long-distance link. The Vienna, NIST and Delft experiments each turned two pairs into one; the 2025 experiment is a pumping variant. The table lists what each group reports, with numbers taken from the abstract or full text named in the last column.",
      ],
      table: {
        caption: "Purification and distillation experiments, as reported by the authors. Values are the authors’ figures, not QuantumAtlas measurements.",
        headers: ["Year", "Platform and group", "What was done", "Reported result", "Source"],
        rows: [
          ["2003", "Polarisation-entangled photons, linear optics; Pan, Gasparoni, Ursin, Weihs, Zeilinger (Vienna)", "Purification of general mixed states using linear optics", "Typically one pair of fidelity 92% from two pairs of 75%", "Nature 423, 417–422 (abstract)"],
          ["2006", "Trapped beryllium ions; Reichle and colleagues (NIST)", "Two noisy pairs distilled into one higher-fidelity pair, non-destructively", "Success probabilities above 35%", "Nature 443, 838–841 (abstract)"],
          ["2017", "NV-centre nodes 2 m apart, electron plus ¹³C memory; Kalb and colleagues (Delft)", "Two remote raw states, one stored in nuclear spins, then local gates and heralding", "Distilled fidelity 0.65(3) at θ = π/6 with at most 50 second-round attempts", "arXiv:1703.03244 (full text)"],
          ["2022", "Superconducting nodes linked by a 1 m cable; Yan and colleagues", "Purification correcting mainly amplitude-damping errors from the cable", "Fractional fidelity gains up to 25%; best final fidelity 94.09 ± 0.98%", "arXiv:2201.10679 (abstract)"],
          ["2025", "Bosonic error-detectable logical qubits; Zhou and colleagues", "Entanglement pumping: repeated injection of fresh pairs into a stored logical pair", "Entanglement existence time extended by nearly 50% versus no pumping", "arXiv:2501.04460 (abstract)"],
        ],
      },
      after: [
        "Reading the rows carefully: the Pan figures fit neither ideal model on this page exactly. One BBPSSW round on Werner pairs at 0.75 would give 0.7885, and an ideal parity check on pairs with only bit-flip errors would give 0.75²/(0.75² + 0.25²) = 0.90; the abstract does not state the noise model, so the comparison is illustration only.",
        "The Delft paper is the most detailed. Its raw state mixes a Bell state with weight 1 − sin²θ and the separable state |0,0⟩ with weight sin²θ, so θ = π/6 gives a 25% separable admixture; success is heralded when both electron spins read 0, an outcome of weight ½cos⁴θ, which our arithmetic puts at 0.281 for θ = π/6. Direct tomography of a single raw state cannot exceed 0.5 because its phase is not stabilised, so the authors compare against modelled raw fidelities. They report that for small θ the extra gate errors cancel the gain, that for larger θ the distilled state beats the modelled raw states, and that their scheme’s success probability scales linearly with the detection probability p_det ≈ 10⁻³ rather than quadratically, an advantage they establish by modelling. They name memory dephasing, control errors and a two-photon visibility of 0.73(3) as the main limits.",
        "The superconducting result targets a different error type: amplitude damping in a lossy cable, which is not a Werner-type noise. The 2025 bosonic experiment is a pumping scheme, where one stored pair is repeatedly improved by fresh short-lived pairs, the low-memory approach Dür and Briegel describe as entanglement pumping.",
      ],
    },
    {
      heading: "Inside a repeater: why purification is nested",
      body: [
        "Dür, Briegel, Cirac and Zoller’s 1998 paper (Physical Review A 59, 169) starts from the observation that, over distances much longer than a channel’s coherence length, the transmitted fidelity is too low for purification to work at all. Its abstract sets out the plan: split the channel into segments short enough for purification to work, purify each segment, join neighbours by entanglement swapping, purify again at the next level, and so on. Their abstract reports polynomial time overhead and local resources growing only logarithmically with length, and argues that two-way classical communication makes this much more efficient than quantum error correction.",
        "The nesting is forced by the numbers in the earlier sections. Swapping two Werner pairs multiplies their x parameters, as the networking lesson computes, so fidelity falls with every join. Purification restores it, but only up to the gate-limited F_max and only if the input is above F_min. A repeater level is therefore a loop: swap, check that F is still above F_min, purify back toward F_max, swap again. With p = 0.99 the BBPSSW window is 0.533 to 0.967; a swap that takes two pairs at 0.95 to 0.903 (our calculation) can be purified back, while a chain allowed to fall below 0.533 cannot be rescued by purification at all.",
        "The cost is pairs and time. Each recurrence round needs a classical message to travel between the nodes before the next round can start, and every stored pair decays while it waits. That is why Dür and Briegel stress pumping schemes, which need only a few memory qubits per node and trade storage for time, and why the 2017 Delft and 2025 bosonic experiments put so much effort into memory lifetime.",
      ],
    },
    {
      heading: "One-way, two-way, and the bridge to error correction",
      body: [
        "BDSW sort protocols by the classical messages they need. A one-way protocol (1-EPP) lets only Alice talk to Bob; a two-way protocol (2-EPP) lets both talk, as the recurrence methods do. A 1-EPP can be turned into a quantum error-correcting code: Alice prepares EPR pairs, sends halves through the channel, runs the protocol’s measurements and corrections in advance, and the result is an encoding with the same rate. This is the sense in which purification and error correction are the same subject.",
        "Two-way messages strictly help. BDSW show that D₁ of the Werner state with F = 5/8 is zero, so a 50% depolarizing channel cannot carry quantum information with one-way processing, yet they bound its two-way distillable entanglement between 0.00457 and 0.117. They also cite Knill and Laflamme for D₁ = 0 for all Werner states below F = 3/4. Our F = 0.75 example sits exactly at that edge, which is one reason the recurrence (two-way) steps come first and hashing (one-way) only afterwards.",
        "The same reduction powers key-distribution proofs. The BB84 page describes how Shor and Preskill’s 2000 proof treats BB84 as a purification protocol built from CSS codes. DEJMPS had already argued in 1996 that purifying pairs toward a pure Bell state leaves an eavesdropper with arbitrarily little entanglement under ideal operations, and that imperfect gates and detectors limit but do not remove this.",
      ],
    },
    {
      heading: "Open questions and how to read a purification claim",
      body: [
        "The protocol layer is mature; the open questions are about doing it fast and cheaply on real hardware. How many rounds can a node run before its memory decays? Can purification and error correction be mixed so that classical round trips are needed less often? How should protocols be tuned to the actual noise, such as amplitude damping in cables rather than symmetric depolarizing noise? Which yield is achievable with blocks of tens of pairs rather than the infinite blocks in the hashing formula? None of these has a settled experimental answer at network scale as of this page’s check date.",
        "When a news story reports entanglement purification or distillation, the following questions separate the result from the headline.",
      ],
      bullets: [
        "What were the input and output fidelities, and were the input fidelities measured or modelled? Kalb and colleagues, for example, compare against modelled raw states because the raw phase was not stabilised.",
        "How many pairs went in per pair out, and what was the success probability? A fidelity gain at 1% success is a different result from one at 35%.",
        "Is the output pair still available afterwards, or was it consumed by the measurement that verified it?",
        "Over what distance, and with what memory time? A two-metre lab link and a metropolitan fibre link face very different waiting times.",
        "Was it one round on two pairs, or several rounds? The Vienna, NIST and Delft experiments each distilled one pair from two.",
        "Which noise was corrected? A protocol tuned for amplitude damping or bit-flips may not help against the noise of another link.",
        "Is the fidelity above 0.5, the level that certifies two-qubit entanglement for a Bell-state fidelity witness, and by how many standard errors?",
      ],
    },
  ],
  refs: [
    { title: "Purification of Noisy Entanglement and Faithful Teleportation via Noisy Channels", url: "https://www.arxiv.org/pdf/quant-ph/9511027", publisher: "arXiv:quant-ph/9511027 (C. H. Bennett, G. Brassard, S. Popescu, B. Schumacher, J. A. Smolin, W. K. Wootters); Physical Review Letters 76, 722", note: "Opened 27 December 2026. Full text and the abstract page: submission 22 November 1995 and DOI 10.1103/PhysRevLett.76.722; recurrence steps (unilateral σ_y rotation, bilateral XOR, Z measurement of the target, keep on parallel spins, twirl); the F′ formula and validity for F > 1/2; yield called rather poor and tending to zero as F → 1; breeding with yield 1 − S(W), positive for F > 0.8107 (Eq. 8); one-way non-breeding variant; F ≤ 1/2 states preparable from unentangled states; Fig. 1 comparison of yields." },
    { title: "Quantum privacy amplification and the security of quantum cryptography over noisy channels", url: "https://arxiv.org/pdf/quant-ph/9604039", publisher: "arXiv:quant-ph/9604039 (D. Deutsch, A. Ekert, R. Jozsa, C. Macchiavello, S. Popescu, A. Sanpera); Physical Review Letters 77, 2818", note: "Opened 27 December 2026. Full text and the abstract page (submitted 30 April 1996, DOI 10.1103/PhysRevLett.77.2818): π/2 rotations about x with opposite signs, bilateral CNOTs, Z measurement, keep on coincidence; the A, B, C, D map with N = (A + B)² + (C + D)²; A > 1/2 preserved, non-monotonic A, unique attracting fixed point, convergence supported by simulation; about 1000 times more efficient than BBPSSW near A = 0.5; at least half the pairs discarded per round." },
    { title: "Mixed State Entanglement and Quantum Error Correction", url: "https://arxiv.org/pdf/quant-ph/9604024", publisher: "arXiv:quant-ph/9604024 (C. H. Bennett, D. P. DiVincenzo, J. A. Smolin, W. K. Wootters); Physical Review A 54, 3824", note: "Opened 27 December 2026. Full text (first 100,000 characters) and the abstract page (submitted 23 April 1996, DOI 10.1103/PhysRevA.54.3824): definitions of E, D₁, D₂ and D₁ ≤ D₂ ≤ E; equivalence of one-way purification and codes; E = h(1/2 + √(f(1 − f))) for Bell-diagonal states; E(W₅/₈) ≈ 0.117 and 0.00457 ≤ D₂ ≤ 0.117; D₁(W₅/₈) = 0 and the 50% depolarizing channel; Knill–Laflamme D₁ = 0 below F = 3/4; hashing yield positive above 0.8107; one-way protocol near 0.8096; five-qubit code." },
    { title: "Quantum repeaters based on entanglement purification", url: "https://arxiv.org/abs/quant-ph/9808065", publisher: "arXiv:quant-ph/9808065 (W. Dür, H.-J. Briegel, J. I. Cirac, P. Zoller); Physical Review A 59, 169", note: "Opened 27 December 2026. Abstract page: submitted 31 August 1998, DOI 10.1103/PhysRevA.59.169; segments purified and joined by swapping; two-way communication argued much more efficient than error correction; analysis of imperfect local operations; per-cent-level error tolerance; polynomial time overhead and logarithmic local resources in channel length." },
    { title: "Entanglement purification and quantum error correction", url: "https://arxiv.org/pdf/0705.4165", publisher: "arXiv:0705.4165 (W. Dür, H. J. Briegel), topical review", note: "Opened 27 December 2026. Full text (first 100,000 characters): BBPSSW and DEJMPS maps; depolarizing noise model M ρ = pρ + (1 − p)/4 Σ σⱼ ρ σⱼ (Eqs. 26–27); noisy BBPSSW recursion x′ = (4x²p⁴ + 2xp²)/(3x²p⁴ + 3) (Eq. 30); fixed points x± and F_max; p_min = 0.9628 and errors of about four per cent tolerable; about three and five per cent for BBPSSW and DEJMPS with measurement errors; hashing failing under noisy CNOTs; breeding yield 1 − S for F ≳ 0.81; entanglement pumping; polynomial scaling of repeaters." },
    { title: "Experimental entanglement purification of arbitrary unknown states", url: "https://ideas.repec.org/a/nat/nature/v423y2003i6938d10.1038_nature01623.html", publisher: "Nature 423, 417–422 (2003), J.-W. Pan, S. Gasparoni, R. Ursin, G. Weihs, A. Zeilinger; record on IDEAS/RePEc", note: "Opened 27 December 2026. Bibliographic record with abstract: authors at Universität Wien, May 2003 issue, DOI 10.1038/nature01623; purification of general mixed states of polarization-entangled photons with linear optics; typically one pair of fidelity 92% from two pairs of 75%; relevance to quantum repeaters." },
    { title: "Experimental purification of two-atom entanglement", url: "https://link.springer.com/article/10.1038/nature05146", publisher: "Nature 443, 838–841 (2006), R. Reichle, D. Leibfried, E. Knill and colleagues (NIST)", note: "Opened 27 December 2026. Article page and abstract: efficient and non-destructive purification with atomic qubits; two noisy pairs distilled into one higher-fidelity pair available for further use; success probabilities above 35 per cent. Beryllium ions and the full author list were checked on the IDEAS/RePEc record of the same article." },
    { title: "Entanglement Distillation between Solid-State Quantum Network Nodes", url: "https://arxiv.org/pdf/1703.03244", publisher: "arXiv:1703.03244 (N. Kalb, A. A. Reiserer, P. C. Humphreys and colleagues, R. Hanson), 2017", note: "Opened 27 December 2026. Full text, also read on the ar5iv rendering: NV electron and ¹³C memory per node, 2 m apart; raw state with sin²θ separable admixture; heralding on (0, 0) with weight ½cos⁴θ; distilled fidelity 0.65(3) at θ = π/6 with at most 50 second-round attempts; memory decay about 272–273 attempts; p_det ≈ 10⁻³; visibility 0.73(3); no gain for small θ; linear rather than quadratic scaling with p_det, from modelling." },
    { title: "Entanglement purification and protection in a superconducting quantum network", url: "https://arxiv.org/abs/2201.10679", publisher: "arXiv:2201.10679 (H. Yan, Y. Zhong and colleagues, A. N. Cleland); Physical Review Letters 128, 080504", note: "Opened 27 December 2026. Abstract page: submitted 25 January 2022, DOI 10.1103/PhysRevLett.128.080504; Bell pairs between two superconducting nodes joined by a 1 m cable; purification correcting mainly amplitude-damping errors; fractional fidelity gains up to 25%; best final fidelity 94.09 ± 0.98%; dephasing time raised from 3 µs to 12 µs by dynamical decoupling and Rabi driving." },
    { title: "Experimental demonstration of entanglement pumping with bosonic logical qubits", url: "https://arxiv.org/abs/2501.04460", publisher: "arXiv:2501.04460 (J. Zhou, C. Ma, Y. Xu and colleagues, L. Sun)", note: "Opened 27 December 2026. Abstract page: submitted 8 January 2025, version 2 dated 17 March 2026, DOI 10.1103/l43p-py55; entanglement repeatedly generated with short-lived qubits and injected into error-detectable bosonic logical qubits; error detection plus pumping extends the entanglement existence time by nearly 50% compared with no pumping; use as erasure detection for the dual-rail code." },
  ],
};
