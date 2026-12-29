import type { DeepProfile } from "../deepTypes";

export const quantumObliviousTransfer: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The two guarantees, and the 1991 protocol built for real optics",
      body: [
        "A 1-out-of-2 OT has two security requirements, which the Santos, Mateus and Pinto review names concealing and oblivious. Concealing protects the receiver: the sender ends the protocol with no information about the choice bit c. Oblivious protects the sender: the receiver ends with no information about the message he did not choose, m₁₋c. A protocol that meets one and not the other is useless, and a security proof has to treat each party as the possible cheater in turn.",
        "Bennett, Brassard, Crépeau and Skubiszewska aimed their CRYPTO ’91 protocol at the optics of the time, and the Quantum Protocol Zoo entry for it (University of Edinburgh) sets out the practical details. Before the run, Bob reports his detectors’ efficiency q and dark-count rate d. Alice fixes a pulse intensity μ, an expected detection fraction a, a tolerated error rate ε and a security parameter N, and the two agree on a linear error-correcting code for N-bit words at error rate ε. Alice sends 2N/a attenuated pulses in the four BB84 states; Bob, measuring in random bases, expects about 2N detections and reports only their arrival times.",
        "After Alice reveals her bases, Bob splits his detections into a good set and a bad set and sends Alice the addresses of both without saying which is which. Alice sends the syndromes of both sets under the agreed code, which lets Bob correct his good-set word and tells him nothing useful about the bad one. Alice then reveals random subsets of each set; Bob knows the parity of exactly one of them. A final exchange, in which Bob says whether the set he can read matches his choice, lets Alice send b₀ and b₁ masked by the two parities so that Bob unmasks only b_c.",
      ],
      bullets: [
        "What the Zoo entry lists as needed: state preparation and measurement devices and an error-free classical channel. No quantum memory is required of either party.",
        "What it lists as open for the original protocol: security against coherent measurement attacks is not known. Attacks consistent with quantum physics can be handled computationally, assuming one-way functions exist, and they must be carried out during the run.",
        "What has run since: the Zoo entry points to the loss-tolerant noisy-storage experiments of 2014 and 2018, described below, rather than to a run of the 1991 protocol itself.",
      ],
    },
    {
      heading: "Thirty-two BB84 qubits traced: one transfer and three different Bobs",
      body: [
        "This trace is our own simulation, run in NumPy with seed 2042 on 29 December 2026 and checked by a separate script. It is noiseless, uses 32 qubits so that every position fits in one table, and sends 4-bit messages: m₀ = 1011 and m₁ = 0110. Bob’s choice is c = 1. The numbers are illustrations; a real run needs thousands of positions, as the noisy-storage table further down shows.",
        "Each row lists Alice’s bit and basis, Bob’s basis, the bit Bob recorded, and where the position ends up. Where the bases match, Bob’s bit equals Alice’s. Where they differ, his bit is a fair coin. The bases matched in 15 positions (the good set) and differed in 17 (the bad set). Bob trims the bad set to 15 by dropping its last two positions, 28 and 31, and sends the ordered pair (I₀, I₁) with the good set as I₁.",
      ],
      table: {
        caption: "Every position of the 32-qubit run (our simulation, seed 2042). + is the computational basis, × the Hadamard basis.",
        headers: ["Position", "Alice bit", "Alice basis", "Bob basis", "Bob bit", "Assigned to"],
        rows: [
          ["0", "1", "+", "×", "1", "I₀ (bad)"],
          ["1", "1", "+", "×", "1", "I₀ (bad)"],
          ["2", "1", "×", "×", "1", "I₁ (good)"],
          ["3", "0", "+", "×", "1", "I₀ (bad)"],
          ["4", "1", "+", "×", "1", "I₀ (bad)"],
          ["5", "1", "×", "×", "1", "I₁ (good)"],
          ["6", "0", "×", "×", "0", "I₁ (good)"],
          ["7", "0", "+", "+", "0", "I₁ (good)"],
          ["8", "0", "×", "+", "1", "I₀ (bad)"],
          ["9", "0", "+", "×", "1", "I₀ (bad)"],
          ["10", "0", "×", "+", "1", "I₀ (bad)"],
          ["11", "1", "+", "×", "0", "I₀ (bad)"],
          ["12", "0", "×", "×", "0", "I₁ (good)"],
          ["13", "0", "×", "×", "0", "I₁ (good)"],
          ["14", "1", "+", "×", "1", "I₀ (bad)"],
          ["15", "0", "+", "+", "0", "I₁ (good)"],
          ["16", "1", "+", "×", "1", "I₀ (bad)"],
          ["17", "0", "+", "×", "1", "I₀ (bad)"],
          ["18", "1", "+", "+", "1", "I₁ (good)"],
          ["19", "1", "+", "+", "1", "I₁ (good)"],
          ["20", "1", "×", "+", "1", "I₀ (bad)"],
          ["21", "0", "+", "+", "0", "I₁ (good)"],
          ["22", "1", "×", "+", "1", "I₀ (bad)"],
          ["23", "1", "+", "×", "1", "I₀ (bad)"],
          ["24", "0", "+", "×", "0", "I₀ (bad)"],
          ["25", "1", "×", "×", "1", "I₁ (good)"],
          ["26", "0", "×", "×", "0", "I₁ (good)"],
          ["27", "0", "×", "×", "0", "I₁ (good)"],
          ["28", "1", "+", "×", "1", "dropped"],
          ["29", "0", "×", "×", "0", "I₁ (good)"],
          ["30", "0", "×", "×", "0", "I₁ (good)"],
          ["31", "1", "×", "+", "1", "dropped"],
        ],
      },
      code: {
        caption: "The transfer in 14 lines. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(2042); n, ell, c = 32, 4, 1",
          "xA, tA, tB, coin = (rng.integers(0, 2, n) for _ in range(4))",
          "xB = np.where(tA == tB, xA, coin)          # wrong basis gives a fair coin",
          "good, bad = np.flatnonzero(tA == tB), np.flatnonzero(tA != tB)",
          "k = min(len(good), len(bad))",
          "I = {c: good[:k], 1 - c: bad[:k]}           # Bob sends (I[0], I[1])",
          "F = [rng.integers(0, 2, (ell, k)) for _ in range(2)]",
          "m = [np.array([1, 0, 1, 1]), np.array([0, 1, 1, 0])]",
          "s = [(m[j] + F[j] @ xA[I[j]]) % 2 for j in range(2)]",
          "dec = lambda j, x: (s[j] + F[j] @ x[I[j]]) % 2",
          "print(\"good, bad, k:\", len(good), len(bad), k)",
          "print(\"honest Bob, m1:\", dec(1, xB), \" m0 guess:\", dec(0, xB))",
          "print(\"memory Bob, m0:\", dec(0, xA), \" m1:\", dec(1, xA))",
        ],
      },
      after: [
        "Output: “good, bad, k: 15 17 15”, then “honest Bob, m1: [0 1 1 0]  m0 guess: [0 1 1 1]”, then “memory Bob, m0: [1 0 1 1]  m1: [0 1 1 0]”.",
        "Alice’s hashes are two random 4 × 15 binary matrices. F₀ has rows 111100101110111, 110100111010101, 100110100101001 and 101011011001111; F₁ has rows 110001100010111, 000011000000011, 110101011111101 and 100011100110001. Each pad bit is the parity of Alice’s bits at the positions where a row has a 1. On I₀ Alice’s bits read 110100011101110 and the pad is 1000; on I₁ they read 110000011010000 and the pad is 1010. She sends s₀ = 1011 ⊕ 1000 = 0011 and s₁ = 0110 ⊕ 1010 = 1100.",
        "Honest Bob holds exactly Alice’s string on I₁, computes the same pad 1010, and gets 1100 ⊕ 1010 = 0110. On I₀ his string is 111111101111110, which differs from Alice’s at positions 3, 8, 9, 10, 11 and 17; his pad comes out 0100 and his attempt at m₀ is 0011 ⊕ 0100 = 0111. That he is wrong is not luck. His bits on I₀ are independent of Alice’s, so from his side her 15 bits are uniform, and because F₀ has rank 4 every one of the 16 possible pads has probability exactly 1/16; we checked this by running all 2¹⁵ strings through F₀.",
        "A Bob with perfect memory never measures until Alice announces her bases. He then reads all 32 bits correctly and decodes 1011 and 0110. Nothing in Alice’s view differs from the honest run, which is why the bare protocol is broken. A Bob with no memory at all does best per bit by measuring every qubit in the Breidbart basis, halfway between + and ×, which gives each of Alice’s bits with probability cos²(π/8) ≈ 0.854 in either basis. Pushed through these two hashes, that knowledge yields a whole pad with probability 0.135 for I₀ and 0.155 for I₁, and both pads with probability 0.021. A blind guess gets one 4-bit pad with probability 0.0625 and both with 0.0039. Our check computes these exactly by summing over all error patterns that leave the hash unchanged.",
      ],
    },
    {
      heading: "Why the memory attack cannot be engineered away: Lo’s theorem and the cut-and-choose patch",
      body: [
        "Hoi-Kwong Lo’s 1997 paper (Physical Review A, volume 56, page 1154) states the general result: every one-sided two-party computation, in which only one party learns the output, is insecure against an unbounded quantum cheater, and two corollaries are that one-out-of-two OT and one-way oblivious password identification are impossible. The intuition matches the trace above. If the receiver keeps everything coherent, the honest sender’s view is the same whatever the receiver intends, and at the end the receiver can choose which output to extract; with quantum resources he can arrange to extract more than one. The paper adds that a class of functions cannot be computed securely even when both parties learn the output.",
        "The classic patch makes Bob commit, right after measuring, to every basis and every outcome, then opens a random half of the commitments. The 2021 paper by Grilo, Lin, Song and Vaikuntanathan describes this step precisely: Alice opens about n/2 positions and aborts if any opened position with matching bases shows a mismatched bit. A Bob who stored a qubit instead of measuring had to commit to a guessed basis and bit. On a tested position Alice’s basis matches his guess with probability 1/2, and then his bit is wrong with probability 1/2, so each stored and tested qubit exposes him with probability 1/4.",
        "The table shows what that means at the scale of our example, where 16 of the 32 positions are tested, and at larger test sizes. The catch is the commitment itself. If it is perfectly binding without assumptions, it is exactly what Mayers and Lo–Chau proved impossible, so the patch only moves the assumption into the commitment. Each security model on this page is a different answer to where that assumption should live.",
      ],
      table: {
        caption: "Chance that a storing Bob passes the cut-and-choose test (our computation). Upper rows: n = 32 with 16 positions tested at random. Lower rows: a Bob who stores every qubit, against t tested positions.",
        headers: ["Case", "Qubits stored or tested", "Probability Bob is not caught"],
        rows: [
          ["n = 32, half tested", "1 stored", "0.875"],
          ["n = 32, half tested", "4 stored", "0.584"],
          ["n = 32, half tested", "8 stored", "0.337"],
          ["n = 32, half tested", "16 stored", "0.109"],
          ["n = 32, half tested", "all 32 stored", "0.010"],
          ["Everything stored", "t = 50 tested", "5.7 × 10⁻⁷"],
          ["Everything stored", "t = 100 tested", "3.2 × 10⁻¹³"],
          ["Everything stored", "t = 500 tested", "3.4 × 10⁻⁶³"],
        ],
      },
      after: [
        "Storing a few qubits is cheap for the cheater: one stored qubit escapes 87.5% of the time. That is why the analysis has to bound what a few stored qubits reveal, which the privacy-amplification step does by hashing many positions into a short pad.",
      ],
    },
    {
      heading: "Bounded quantum storage: Rabin OT with one basis for every qubit",
      body: [
        "Damgård, Fehr, Salvail and Schaffner (preliminary version at FOCS 2005; we read the full arXiv text) took the opposite route to commitments: they assume the cheater can keep at most γn qubits when the classical messages start. Their main protocol is Rabin OT, not 1-out-of-2, and it is strikingly simple. Alice picks n random bits x and a single random basis r for all of them, sends |x⟩ in basis r, and Bob measures everything in one random basis r′. Alice then announces r, a hash function f and e = b ⊕ f(x). If r′ = r, which happens half the time, Bob decodes b; otherwise he outputs nothing. Only Alice speaks, so the protocol is non-interactive.",
        "Their Theorem 3.10 states that the protocol is secure against any receiver with memory γn for every γ < 1/2, which is the n/2 in their abstract. A matching commitment scheme is perfectly hiding and statistically binding for the same γ < 1/2. Neither honest party needs any quantum memory, and the paper contrasts this with classical bounded-storage models, which tolerate an adversary whose memory is only about quadratic in the honest players’ memory.",
        "A second construction, which the paper calls BB84-QOT, uses per-qubit random bases and copes with imperfect devices. Its Theorem 3.12 gives security for γ < (1 − η)/4 − h(φ)/2, where η is the erasure rate and φ the bit-error rate. With no loss and no errors that is γ < 0.25. With 1% errors it is γ < 0.210, with 3% errors 0.153, and with 50% erasures and 1% errors 0.085 (our computation from their formula). For the BBCS-style 1-out-of-2 protocol, the Santos review gives the min-entropy bound n/4 − γn − ℓ − 1, which needs γ < 1/4, and reports that König, Wehner and Wullschleger later raised the tolerated storage to γ < 1/2.",
      ],
    },
    {
      heading: "Noisy storage in numbers: the Wehner–Schaffner–Terhal bound",
      body: [
        "Wehner, Schaffner and Terhal (Physical Review Letters 100, 220502, 2008) dropped the size limit and assumed instead that every qubit Bob keeps passes through a noisy memory. Their analysis covers individual-storage attacks, in which each incoming qubit is stored or measured separately. For depolarising noise that keeps a qubit with probability r and replaces it with the maximally mixed state otherwise, they find the best partial strategy for Bob: store the qubit as it is when r ≥ 1/√2 ≈ 0.707, and otherwise measure it in the Breidbart basis, as our no-memory Bob did. The resulting uncertainty factor is Δ = (1 + r)/2 in the first case and 1/2 + 1/(2√2) ≈ 0.854 in the second.",
        "For perfect honest parties their security error is at most 2^(ℓ/2 − 1) · Δ^(c·n), with c = log₂(4/3)/2 ≈ 0.2075. Because Δ < 1 for any r < 1, enough qubits make the protocol secure however good Bob’s memory is, short of perfect. With honest noise they add a syndrome term and require h(p_error)/4 + c·log₂Δ < 0, which for r < 1/√2 allows an error rate up to about 2.9%. The table turns those formulas into qubit counts for a target security error of 10⁻⁹.",
      ],
      table: {
        caption: "Qubits needed under the 2008 bound for security error 10⁻⁹, perfect honest parties, depolarising storage, individual attacks; last column is the largest honest error rate the condition allows. Our computation from the paper’s formulas; illustrations, not a full finite-size analysis.",
        headers: ["Storage retention r", "Uncertainty factor Δ", "n for ℓ = 1 bit", "n for ℓ = 128 bits", "Largest honest error rate"],
        rows: [
          ["≤ 0.707", "0.854", "620", "1,960", "2.9%"],
          ["0.80", "0.900", "932", "2,945", "1.7%"],
          ["0.90", "0.950", "1,914", "6,049", "0.72%"],
          ["0.95", "0.975", "3,878", "12,256", "0.31%"],
          ["0.99", "0.995", "19,589", "61,903", "0.048%"],
          ["0.999", "0.9995", "196,335", "620,430", "0.0037%"],
        ],
      },
      after: [
        "Two things stand out. Every tenfold cut in the memory’s noise costs roughly ten times more qubits, because log₂Δ shrinks in proportion to 1 − r. And the honest error budget collapses at the same time: a cheater with a 99%-faithful memory leaves honest players room for under 0.05% errors, far below what optical systems achieve. The paper states that its waiting time could be stretched to seconds, which helps by lowering r. It also leaves coherent attacks and six-state encodings open; the 2012 paper below closes the first gap.",
      ],
    },
    {
      heading: "General attacks and the capacity condition C_N · ν < 1/2",
      body: [
        "König, Wehner and Wullschleger (IEEE Transactions on Information Theory, 2012) proved security against fully general attacks, with any encoding, unlimited classical memory and arbitrary quantum computation, for storage channels that have the strong-converse property. Their Corollary I.2 says OT and bit commitment can be implemented with polynomial resources and exponentially small error whenever C_N · ν < 1/2, where C_N is the classical capacity of one use of the storage channel and ν is the storage rate, so the cheater can keep νn qubits. The building block is a primitive called weak string erasure, which leaves Bob with a guaranteed fraction of min-entropy about Alice’s string.",
        "For the qubit depolarising channel the paper gives C = 1 + ((1 + r)/2)·log₂((1 + r)/2) + ((1 − r)/2)·log₂((1 − r)/2). With r = 1 (no noise) the condition is the bounded-storage limit ν < 1/2, double the 1/4 of earlier work. With ν = 1, where Bob may store every qubit, the paper reports security for r ≤ 0.77.",
      ],
      table: {
        caption: "Largest storage rate allowed by C_N · ν < 1/2 for a depolarising qubit memory (our computation from the capacity formula in König, Wehner and Wullschleger).",
        headers: ["Retention r", "Capacity C_N (bits per qubit)", "Largest storage rate ν", "Meaning"],
        rows: [
          ["1.00", "1.000", "0.500", "Noiseless memory: under half the qubits"],
          ["0.95", "0.831", "0.601", "About 60% of the qubits"],
          ["0.90", "0.714", "0.701", "About 70%"],
          ["0.85", "0.616", "0.812", "About 81%"],
          ["0.80", "0.531", "0.942", "About 94%"],
          ["0.77", "0.485", "any ν ≤ 1", "Every qubit may be stored"],
          ["0.75", "0.456", "any ν ≤ 1", "Erven et al. assume r = 0.75, ν = 0.002, so C_N · ν ≈ 0.0009"],
        ],
      },
      after: [
        "The asymptotic condition is generous; finite runs are not. Erven and colleagues use a finite-size version that compares C_N · νn with the min-entropy left after subtracting error-correction leakage and security terms, which is why they assumed a storage rate of 0.2% rather than anything near the asymptotic limit.",
      ],
    },
    {
      heading: "The 2014 and 2018 laboratory runs and their reported parameters",
      body: [
        "Both experiments implemented random OT (ROT), in which Alice ends with two random strings S₀ and S₁ and Bob with one of them; Alice then uses the strings as one-time pads on real messages to get ordinary OT. All values below are the authors’ reported figures.",
      ],
      table: {
        caption: "Quantum OT experiments in the noisy-storage model, as reported by their authors.",
        headers: ["Year and team", "Platform", "Reported output", "Adversary assumed", "Other reported values"],
        rows: [
          ["2014, Erven, Ng, Gigov, Laflamme, Wehner, Weihs (Nature Communications 5, 3418)", "Polarisation-entangled photon pairs at 808 nm from a 404 nm pumped Sagnac source; both parties beside the source", "1,366-bit ROT string in about 3 min: about 50 s of measurement, a 1 s wait, 2 min 14 s of error correction", "Depolarising memory with r = 0.75, storage rate ν = 0.002 (at most about 1.6 × 10⁵ of 8.00 × 10⁷ qubits)", "Error rate 0.93% against a limit of 0.954%; transmittance 1.5%; 1,347,412 coincidences; subsets cut to 600,000 bits; security error 7.5 × 10⁻⁷"],
          ["2018, Furrer, Gehring, Schaffner, Pacher, Schnabel, Wehner (Nature Communications 9, 1450)", "Two-mode squeezed light with more than 10 dB entanglement, balanced homodyne detection", "Order of 0.1 OT bit per transmitted state at short distances; 2.03 × 10⁵ signals", "Storage rate ν = 0.01 or 0.001; memory modelled as a lossy bosonic channel of transmittance 0.75", "Simulated channel losses 0–15%; secure below 26% loss (ν = 0.01) and 32% (ν = 0.001); ε_A = 10⁻⁷"],
        ],
      },
      after: [
        "What these runs showed: the full stack, from photons through one-way error correction and hashing, can produce OT strings with a finite-size security proof under a stated storage assumption. The 2014 paper credits a new min-entropy uncertainty relation for bringing block sizes down from the 10⁹ to 10¹⁰ pairs that older analyses needed. The Santos review summarises the 2018 rate as about 1,000 OT bits per second.",
        "What they did not show: a distance. Both teams measured next to the source or simulated the loss. The 2014 team estimated its parameters before the run rather than during it, used a simplified detector model, and notes that known detector attacks from QKD are not covered.",
      ],
    },
    {
      heading: "MiniQCrypt: oblivious transfer from one-way functions",
      body: [
        "Classically, the Santos review states, OT cannot be had with information-theoretic security or even reduced to one-way functions; it needs public-key assumptions, and the review cites Salvail’s observation that classical OT needs trapdoor one-way functions while bit commitment can be built from any one-way function. Quantum communication changes that. Grilo, Lin, Song and Vaikuntanathan called the world with quantum-secure one-way functions and quantum channels MiniQCrypt and proved that OT is in it, with simulation security in the plain model against malicious quantum polynomial-time adversaries, building on BBCS. In the common random string model they also obtain a constant-round universally composable OT.",
        "Their route is the cut-and-choose protocol above with a commitment that is computationally rather than unconditionally binding, which escapes Mayers’s theorem. The commitment must be equivocal, so that a simulator can open it to any value and so handle a cheating Alice without learning c, and extractable, so that a simulator can read a cheating Bob’s committed bases without disturbing his quantum state. They instantiate it with Naor’s commitment, built from one-way functions, together with zero-knowledge proofs. Bartusek, Coladangelo, Khurana and Ma (CRYPTO 2021) reached the same conclusion with a black-box use of the one-way function, building extractable and equivocal quantum commitments and plugging them into the Crépeau–Kilian framework of 1988; they note that such OT suffices for secure computation of arbitrary quantum functionalities.",
        "These are feasibility theorems. They say nothing about rates, and their zero-knowledge and commitment layers make them far heavier than the noisy-storage protocols. Their weight is conceptual: one-way functions are believed to be a weaker assumption than the public-key assumptions classical OT needs.",
      ],
    },
    {
      heading: "Imperfect OT without assumptions, and other escape routes",
      body: [
        "If no assumption is allowed, OT can only be imperfect, and the question becomes how small the cheating probabilities can be made, as for coin flipping. The Santos review tabulates lower bounds on the larger of the two parties’ cheating probabilities for any quantum OT protocol, and lists a protocol by Chailloux, Kerenidis and Sikora with three-dimensional states and two quantum messages in which both cheating probabilities are 0.75. Amiri and coauthors reduced the receiver’s cheating probability to 0.73 using unambiguous state elimination.",
      ],
      table: {
        caption: "Lower bounds on the larger cheating probability of any quantum OT protocol, as tabulated in the Santos review (citation keys as the review gives them). The bounds rest on different technical settings; the review notes that the CGS16 bound covers semi-honest protocols only.",
        headers: ["Citation key in the review", "Lower bound", "Gap to the 0.75 protocol"],
        rows: [
          ["OS22", "0.52", "0.23"],
          ["CKS13", "0.59", "0.16"],
          ["GRS18", "0.61", "0.14"],
          ["CGS16", "0.67", "0.08"],
        ],
      },
      after: [
        "Other models in the review: relativistic protocols, such as Kent’s location-oblivious data transfer (2011) and spacetime-constrained OT (2016), which use the speed of light instead of a storage bound; isolated-qubit one-time memories (Liu, 2014), whose analysis later needed caveats; device-independent OT, first by Kaniewski and Wehner (2016) in the noisy-storage model with a CHSH test, and a measurement-device-independent version by Ribeiro and Wehner. All of these remain theoretical in the review’s account.",
      ],
    },
    {
      heading: "Open questions, and a checklist for quantum OT claims",
      body: [
        "Several questions are still open in the sources above. The tight lower bound for imperfect OT is not settled, since the tabulated bounds of 0.52 to 0.67 sit below the best protocol’s 0.75. Noisy-storage protocols have been run only at zero distance, and none has been tested against a real attack on its storage assumption. The computational protocols have no implementation and no concrete cost estimate. And the storage assumption itself has a shelf life: a bound such as ν = 0.002 at r = 0.75 for one second has to be revisited as quantum memories improve.",
      ],
      bullets: [
        "Which model? “Unconditionally secure OT” with no storage, computational or relativistic assumption contradicts Lo’s 1997 theorem. Ask which assumption the claim uses.",
        "Which adversary? A storage claim should state the retention r (or capacity), the storage rate ν and the waiting time Δt, as Erven and colleagues did.",
        "OT or random OT? A ROT string still has to be used as a pad. 1,366 bits of ROT is one transfer of two 1,366-bit messages, not 1,366 separate transfers.",
        "Which error terms? Look for a security error (7.5 × 10⁻⁷ in 2014) and a correctness error, and whether parameters were estimated during the run.",
        "Distance and devices? Both experiments to date measured beside the source or simulated loss, and detector attacks were outside the 2014 analysis.",
        "Which use? Secure computation needs many OTs. Compare any rate with workloads such as the roughly 12 million OTs the review cites for a genomics example.",
      ],
    },
  ],
  refs: [
    { title: "Quantum oblivious transfer: a short review", url: "https://arxiv.org/pdf/2206.03313", publisher: "M. B. Santos, P. Mateus, A. N. Pinto; arXiv 2206.03313 (2022), DOI 10.3390/e24070945 (Entropy)", note: "Opened 29 December 2026. Read the PDF text up to its last pages (the fetch covered 100,000 of 120,000 characters): definitions of 1-out-of-2 and all-or-nothing OT, the history list (Rabin 1981, Crépeau–Kilian 1988, BBCS, Yao 1995, the 1997 no-go results, Colbeck and D’Ariano et al. 2007), the BBCS figure and memory attack, the bounded- and noisy-storage summaries (n/4 − γn − ℓ − 1, γ < 1/4 then 1/2, C_N · ν < 1/2), the classical public-key requirement, the 12 million and 25 thousand OT figures, the experiments section and Table 1 of cheating-probability lower bounds." },
    { title: "Practical Quantum Oblivious Transfer (Quantum Protocol Zoo entry)", url: "https://qagora.ed.ac.uk/qpz/protocols/practical-quantum-oblivious-transfer/", publisher: "Quantum Protocol Zoo, University of Edinburgh", note: "Opened 29 December 2026. Checked the description of the 1991 BBCS protocol: the preparation phase with q, d, μ, a, ε and N, the 2N/a pulses, syndromes and parities, the statement that security against coherent measurements is not known, that no quantum memory is needed, and the CRYPTO ’91 citation with pages 351–366." },
    { title: "Insecurity of Quantum Secure Computations", url: "https://arxiv.org/abs/quant-ph/9611031", publisher: "H.-K. Lo; arXiv quant-ph/9611031, DOI 10.1103/PhysRevA.56.1154 (Physical Review A 56, 1154, 1997)", note: "Opened 29 December 2026. Abstract page: the proof that all one-sided two-party computations are insecure, the corollaries that 1-out-of-2 OT and one-way oblivious password identification are impossible, the two-sided result, and the submission dates (November 1996, revised April 1997)." },
    { title: "Cryptography in the Bounded Quantum-Storage Model", url: "https://arxiv.org/pdf/quant-ph/0508222", publisher: "I. Damgård, S. Fehr, L. Salvail, C. Schaffner; arXiv quant-ph/0508222 (preliminary version FOCS 2005)", note: "Opened 29 December 2026. Read the full PDF: the Rabin OT protocol with one basis for all qubits, Theorem 3.10 (secure for γ < 1/2), Theorem 3.12 for the BB84 variant (γ < (1 − η)/4 − h(φ)/2), Theorem 4.5 on commitments, no quantum memory for honest parties, and the FOCS 2005 note." },
    { title: "Cryptography from Noisy Storage", url: "https://arxiv.org/pdf/0711.2895", publisher: "S. Wehner, C. Schaffner, B. M. Terhal; arXiv 0711.2895, Physical Review Letters 100, 220502 (2008)", note: "Opened 29 December 2026. Read the full PDF: Protocols 1 and 2, the security bound 2^(ℓ/2 − 1) · Δ^((log(4/3)/2)n), Theorem 2 on depolarising storage (Δ = (1 + r)/2 for r ≥ 1/√2, else 1/2 + 1/(2√2)), the 2.9% honest-error threshold, and the restriction to individual-storage attacks." },
    { title: "Unconditional security from noisy quantum storage", url: "https://arxiv.org/pdf/0906.1030", publisher: "R. König, S. Wehner, J. Wullschleger; arXiv 0906.1030, IEEE Transactions on Information Theory (DOI 10.1109/TIT.2011.2177772)", note: "Opened 29 December 2026. Read the PDF up to its last pages (the fetch covered 100,000 of 120,000 characters): Corollary I.2 (C_N · ν < 1/2 with the strong-converse property), weak string erasure, the depolarising-channel capacity formula, the r ≤ 0.77 threshold at ν = 1, the improvement from ν < 1/4 to ν < 1/2 for noiseless storage, and the claim of security against general attacks." },
    { title: "An experimental implementation of oblivious transfer in the noisy storage model", url: "https://arxiv.org/pdf/1308.5098", publisher: "C. Erven, N. H. Y. Ng, N. Gigov, R. Laflamme, S. Wehner, G. Weihs; arXiv 1308.5098, Nature Communications 5, 3418 (2014), DOI 10.1038/ncomms4418", note: "Opened 29 December 2026. Read the full PDF: 1,366-bit ROT string, timings (about 50 s, 1 s wait, 2 min 14 s), Table I (μ, η = 0.015, e_det = 0.93%, r = 0.75, ν = 0.002, ε = 2.5 × 10⁻⁷), the 0.954% and 2.38% error limits, one-way LDPC error correction, the 30 cm ATM scenario and the stated detector-model limits. Its table gives 8.00 × 10⁷ pairs while the Methods text gives 8.98 × 10⁷; this page uses the table value." },
    { title: "Continuous-variable protocol for oblivious transfer in the noisy-storage model", url: "https://arxiv.org/pdf/1708.00048", publisher: "F. Furrer, T. Gehring, C. Schaffner, C. Pacher, R. Schnabel, S. Wehner; arXiv 1708.00048, Nature Communications 9, 1450 (2018), DOI 10.1038/s41467-018-03729-4", note: "Opened 29 December 2026. Read the full PDF: more than 10 dB entanglement, homodyne detection, about 0.1 bit per transmitted state, 2.03 × 10⁵ signals, Table I losses 0–15%, secure-loss limits of 26% and 32% for ν = 0.01 and 0.001, memory transmittance 0.75 and ε_A = 10⁻⁷." },
    { title: "Oblivious Transfer is in MiniQCrypt", url: "https://iacr.org/archive/eurocrypt2021/126960303/126960303.pdf", publisher: "A. B. Grilo, H. Lin, F. Song, V. Vaikuntanathan; IACR EUROCRYPT 2021 archive copy (full version ePrint 2020/1500, arXiv 2011.14980)", note: "Opened 29 December 2026. Read the PDF: the BBCS-based protocol with commitments and a cut-and-choose check opening about n/2 positions, the abort rule, Naor commitments with zero-knowledge proofs, the roles of equivocality and extractability, simulation security against malicious quantum polynomial-time adversaries and the constant-round UC result in the common random string model." },
    { title: "One-Way Functions Imply Secure Computation in a Quantum World", url: "https://eprint.iacr.org/2020/1487", publisher: "J. Bartusek, A. Coladangelo, D. Khurana, F. Ma; IACR ePrint 2020/1487 (CRYPTO 2021)", note: "Opened 29 December 2026. Abstract page: quantum-hard one-way functions imply simulation-secure quantum OT, black-box use of the one-way function, extractable and equivocal quantum commitments, instantiation of the Crépeau–Kilian framework, and the listing as published at CRYPTO 2021." },
  ],
};
