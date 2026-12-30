import type { DeepProfile } from "../deepTypes";

export const brakerskiCryptographicTestOfQuantumness2018Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Two claims in one paper, and the single assumption under both",
      body: [
        "The title packs two separate results together, and it helps to keep them apart. The first is a test of quantumness: an interaction between a classical verifier and one device, after which the verifier accepts an honest quantum device with probability negligibly close to 1 (the paper’s Lemma 5.1), while every efficient classical device is rejected noticeably often. The second is certified randomness: a longer interaction whose accepted transcripts contain bits that nobody, including whoever built the device and any party entangled with it, could have predicted.",
        "Both results rest on one assumption: that the learning with errors problem in dimension λ cannot be solved by a quantum computer in time polynomial in the protocol’s length. The security parameter λ plays the role that key length plays in encryption. Making λ larger makes the assumed attack harder and makes the honest device’s circuit bigger.",
        "The randomness statement, Theorem 1.1 in the arXiv full text, bounds the smooth min-entropy of an accepted run’s output by (ξ − o(1))N for N = Ω(λ²) rounds, given the challenges and any quantum side information. Smooth min-entropy is the right measure because it bounds an adversary’s best single guess of the whole string, and it tells an extractor how many nearly uniform bits it may produce.",
      ],
      bullets: [
        "What the verifier needs: a classical computer, poly(log N, λ) bits of its own randomness and at most poly log N more for the extractor seed.",
        "What the device needs: to evaluate an LWE-based function on a superposition, measure part of the result, and then measure the rest in a basis chosen after hearing the challenge.",
      ],
    },
    {
      heading: "The LWE function pair and why its collisions give away the secret",
      body: [
        "The key the verifier sends is k = (A, As + e). A is an m × n matrix with entries modulo a prime q, s is a random vector of n bits, and e is a short error vector drawn from a discrete Gaussian of width B_V. The function f₀ sends x to a blurred copy of Ax, and f₁ sends x to a blurred copy of Ax + As, the blur being a discrete Gaussian of the much larger width B_P. In the paper’s Eq. 14, fₖ,b(x) is therefore a probability density over y, not a single value.",
        "Because B_P is super-polynomially larger than B_V, adding the small e makes almost no difference to the blurred distributions: the paper bounds the squared Hellinger distance between the two versions by 1 − exp(−2π m B_V / B_P). That is why f₀ and f₁ cover essentially the same range, and why a y drawn from one is almost always explained by exactly one input under each. The two inputs satisfy x₁ = x₀ − s modulo q, and because s is binary the inputs pair up perfectly. Anyone who found such a pair would learn s, and with it the LWE secret.",
        "The trapdoor is a secret produced together with A by the paper’s GenTrap procedure, in such a way that A is still negligibly far from uniformly random. With it the verifier can strip the noise from y = As₀ + e₀ whenever the error is below about q / (C_T √(n log q)), where C_T is a universal constant, and so recover x₀ and x₁ = x₀ − s.",
        "The noise is what makes this cryptography rather than algebra. A toy key built for this page shows the difference. Take q = 5, the 3 × 2 matrix A with rows (1, 2), (3, 1), (4, 4), and s = (1, 1). Then As = (3, 4, 3). Without noise, the first and third rows give a 2 × 2 system with determinant 4 − 8 = −4, which is 1 modulo 5, and solving it returns s = (1, 1) at once. Add the error e = (1, 0, −1) and the published vector becomes (4, 4, 2). The same two rows now solve to (2, 1), which is not even a bit vector. Linear algebra has stopped working.",
      ],
      table: {
        caption: "Brute-force check of the toy key (A, As + e) = rows (1,2), (3,1), (4,4) with (4, 4, 2), modulo 5. Residual = (As + e) − A·candidate, written with entries between −2 and 2. Computed for this page on 29 December 2026.",
        headers: ["Candidate s", "Residual vector", "Largest |entry|", "Consistent with errors in {−1, 0, 1}?"],
        rows: [
          ["(0, 0)", "(−1, −1, 2)", "2", "No"],
          ["(0, 1)", "(2, −2, −2)", "2", "No"],
          ["(1, 0)", "(−2, 1, −2)", "2", "No"],
          ["(1, 1)", "(1, 0, −1)", "1", "Yes: the true secret"],
        ],
      },
      after: [
        "With two secret bits the toy falls to brute force in four steps; in the real construction the list has 2ⁿ entries. The next section drops the noise entirely so that every step can be listed exactly, which shows the quantum mechanics of a round, not its security.",
      ],
    },
    {
      heading: "Worked example: one test round on a 25-input toy, traced step by step",
      body: [
        "Use the same A and s, with no noise: f_b(x) = A(x + b·s) modulo 5, where x is a pair of numbers from 0 to 4. Each entry of x is written with three bits, so J(x) has six bits and the device’s input register holds seven qubits: one for b and six for x. The toy, the matrix and the measured value are this page’s own choices.",
        "Step 1. The matrix A sends the 25 vectors x to 25 different images modulo 5, which the check script confirms. So f₀ and f₁ are each one-to-one, they share the same 25 outputs, and every output has exactly one preimage with b = 0 and one with b = 1. Over all 50 inputs (b, x), the function is exactly two-to-one.",
        "Step 2. The device prepares an equal superposition of all 50 inputs, computes f into a third register and measures it. Each of the 25 outputs appears with probability 2/50 = 0.04. Suppose it reads y = (3, 4, 2).",
        "Step 3. The two inputs consistent with y are (0, x₀) with x₀ = (3, 0), and (1, x₁) with x₁ = x₀ − s = (2, −1) = (2, 4) modulo 5. Check: A·(3, 0) = (3, 9, 12) = (3, 4, 2), and f₁(2, 4) = A·(3, 5) = A·(3, 0) modulo 5, the same y. The input register is left in (|0⟩|J(x₀)⟩ + |1⟩|J(x₁)⟩)/√2 with J(x₀) = 011 000 and J(x₁) = 010 100.",
        "Step 4, preimage challenge. The device measures in the standard basis and returns (0, (3, 0)) or (1, (2, 4)), each with probability 1/2. The verifier checks that the returned input maps to y. In a generation round of the randomness protocol this is all that happens, and the bit b becomes one raw output bit.",
        "Step 5, equation challenge. The device applies a Hadamard gate to all seven qubits and measures, getting a bit u from the b qubit and six bits d from the x register. The amplitude of (u, d) is (1/√2)(1/√128)[(−1)^(d·J(x₀)) + (−1)^(u + d·J(x₁))]. The two terms cancel unless u = d·(J(x₀) ⊕ J(x₁)) modulo 2, and when they add the probability is (2/16)² = 1/64. So exactly 64 of the 128 possible outcomes occur, each with probability 0.015625, and every one of them satisfies the equation. Here J(x₀) ⊕ J(x₁) = 001 100, so the check reduces to u = d₃ ⊕ d₄. For d = 101 101, d₃ ⊕ d₄ = 1 ⊕ 1 = 0, so u must be 0.",
        "Step 6. The verifier, who knows s, computes x₁ itself and runs the same check. The paper also requires d to lie in an allowed set that excludes a negligible fraction of strings; the toy treats every d as allowed.",
      ],
      code: {
        caption: "The toy round in 19 lines. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. The output is quoted below the listing.",
        lines: [
          "import numpy as np, itertools",
          "q, A, s = 5, np.array([[1, 2], [3, 1], [4, 4]]), np.array([1, 1])",
          "f = lambda b, x: tuple(int(v) for v in A @ ((np.array(x) + b * s) % q) % q)   # noiseless toy",
          "J = lambda x: [int(c) for v in x for c in format(int(v), '03b')]",
          "pre = {}",
          "for b, x in itertools.product((0, 1), itertools.product(range(q), repeat=2)):",
          "    pre.setdefault(f(b, x), []).append((b, x))",
          "print('images:', len(pre), '| sizes of preimage sets:', {len(v) for v in pre.values()})",
          "y = f(0, (3, 0)); (b0, x0), (b1, x1) = sorted(pre[y])",
          "print('measured y =', y, '| preimages:', (b0, x0), (b1, x1))",
          "psi = np.zeros(2 ** 7)",
          "for b, x in ((b0, x0), (b1, x1)): psi[int(''.join(map(str, [b] + J(x))), 2)] = 2 ** -0.5",
          "H = np.array([[1, 1], [1, -1]]) / 2 ** 0.5; Hn = H",
          "for _ in range(6): Hn = np.kron(Hn, H)",
          "p = (Hn @ psi) ** 2; xor = np.bitwise_xor(J(x0), J(x1))",
          "hits = [k for k in range(2 ** 7) if p[k] > 1e-12]",
          "good = [k for k in hits if (k >> 6) == np.dot([(k >> (5 - i)) & 1 for i in range(6)], xor) % 2]",
          "print('J(x0) xor J(x1) =', ''.join(map(str, xor)), '| outcomes seen:', len(hits),",
          "      '| each with probability', round(p[hits[0]], 6), '| passing the equation:', len(good))",
        ],
      },
      after: [
        "Output: images: 25 | sizes of preimage sets: {2}; measured y = (3, 4, 2) | preimages: (0, (3, 0)) (1, (2, 4)); J(x0) xor J(x1) = 001100 | outcomes seen: 64 | each with probability 0.015625 | passing the equation: 64.",
        "The point of the trace is Step 5. The device never learns x₀ ⊕ x₁; it only learns one random string d on the right side of a hidden hyperplane. Yet the verifier sees an answer that depends on both preimages at once, which is the fingerprint of having held them in superposition.",
      ],
    },
    {
      heading: "What a device that already knows its preimage scores",
      body: [
        "A classical device can answer the preimage challenge perfectly: it picks b and x first, computes y and reports it, and later returns (b, x). What it cannot do is hold both preimages. In the toy this corresponds to a quantum device whose input register has been measured, or dephased, before the challenge arrives. After the Hadamard layer its 128 outcomes are equally likely, so the equation holds only half the time.",
        "The table interpolates between the two extremes in the same 7-qubit toy, with the preimage and equation challenges equally likely. A dephasing fraction p mixes the coherent state with the fully measured one; a depolarising fraction r replaces the state with the maximally mixed state on all seven qubits, which also spoils the preimage answers. Each row was computed from density matrices in NumPy.",
      ],
      table: {
        caption: "Pass rates of model devices on the toy round of the previous section (every d treated as allowed). Computed for this page on 29 December 2026; these are illustrations, not measurements.",
        headers: ["Device model", "Preimage test passed", "Equation test passed", "Overall, challenges 1/2 each"],
        rows: [
          ["Coherent, noiseless", "1.0000", "1.0000", "1.0000"],
          ["Dephased, p = 0.2", "1.0000", "0.9000", "0.9500"],
          ["Dephased, p = 0.5", "1.0000", "0.7500", "0.8750"],
          ["Fully dephased (knows b and x)", "1.0000", "0.5000", "0.7500"],
          ["Depolarised, r = 0.1", "0.9016", "0.9500", "0.9258"],
          ["Depolarised, r = 0.3", "0.7047", "0.8500", "0.7773"],
          ["Maximally mixed", "0.0156", "0.5000", "0.2578"],
        ],
      },
      after: [
        "For dephasing the overall rate is exactly 1 − p/4, so the fully dephased device lands on 3/4, the same as the simple classical strategy of answering preimages honestly and guessing the equation bit. Hirahara and Le Gall, building on this test in 2021, state that no polynomial-time classical prover passes with probability above 3/4 plus a negligible term under LWE. A device that loses coherence half the time still scores 0.875 here.",
        "Why can a classical device not do better? Its whole state can be copied. Run it to produce y, save its memory, ask the preimage question, then restore the saved memory and ask the equation question. If it passes each with high probability, it hands over a preimage and a correct equation bit for the same y, together. The adaptive hardcore bit says no efficient algorithm can produce that combination noticeably better than chance, and Lemma 4.7 of the paper reduces that property to LWE. A quantum device escapes the argument because measuring for one answer destroys the state needed for the other, and it cannot be copied first.",
      ],
    },
    {
      heading: "Protocol 1 round by round, and what its abort rule asks of real hardware",
      body: [
        "The randomness protocol in Figure 1 of the arXiv full text runs as follows. The verifier generates a key and keeps the trapdoor. In each of N rounds it draws a round type: a test round with probability q, a generation round otherwise. In a test round it picks the preimage or equation challenge uniformly at random and records whether the answer is valid; if the returned d falls outside the allowed set, the round’s score is set by a coin flip. In a generation round it always asks for a preimage and records the returned bit. The key is refreshed after every test round. At the end, the verifier aborts unless the number of valid test answers is at least (1 − γ)qN, and otherwise outputs the generation-round bits, to be passed through an extractor.",
        "The test probability is meant to be small. In the paper’s sketch q scales like poly(λ)/N, which keeps the seed short, and the analysis needs equation answers to be right with probability close to 1. The paper gives no value for γ, so the following illustration picks one: N = 10⁶ rounds, q = 10⁻³, so about 1,000 test rounds and about 999,000 generation rounds, and γ = 0.05, so at least 950 test rounds must pass. For simplicity the illustration holds the number of test rounds at exactly 1,000.",
      ],
      table: {
        caption: "Probability that a device with a given per-test pass rate clears an illustrative threshold of 950 passes in 1,000 test rounds (binomial tail). Parameters chosen for this page, not taken from the paper; computed on 29 December 2026 with SciPy 1.18.1.",
        headers: ["Per-test pass rate", "Expected passes", "Probability of at least 950 passes"],
        rows: [
          ["0.99", "990", "1.0000 to four places"],
          ["0.97", "970", "0.9998"],
          ["0.96", "960", "0.9509"],
          ["0.95", "950", "0.5375"],
          ["0.93", "930", "0.0059"],
          ["0.80", "800", "below 0.0001"],
        ],
      },
      after: [
        "The cliff between 0.96 and 0.93 is the practical message. The threshold has to sit below the device’s true pass rate by a few standard deviations, and the theory needs that rate close to 1. The trapped-ion runs in the next section report per-check success rates between about 0.6 and 0.99, so even before key size is considered, current hardware is far from the regime the randomness theorem addresses.",
      ],
    },
    {
      heading: "Trapped-ion runs of LWE-based tests, in the authors’ numbers",
      body: [
        "No experiment has run Protocol 1 itself, but two trapped-ion groups have run close relatives on chains of ytterbium-171 ions. Zhu, Kahanamoku-Meyer, Lewis and 14 co-authors (Nature Physics, 2023; arXiv 2112.05156) implemented interactive tests of quantumness, which need a measurement in the middle of the circuit. They split a 15-ion chain into sub-chains of 7 and 8 ions and measured one while the other was shuttled 0.55 mm away. Their circuits used up to 11 qubits and 145 gates. For the LWE function they report two success rates, pA and pB, for each of four small instances, in an interactive mode and a delayed mode, and compare pA + 2pB − 2 with a classical bound of zero up to a negligible term.",
      ],
      table: {
        caption: "LWE-based test on trapped ions: success rates reported by Zhu et al. (2023), with pA + 2pB − 2 recomputed for this page on 29 December 2026. The classical bound is 0 plus a negligible term.",
        headers: ["Instance", "Mode", "pA", "pB", "Reported score", "Recomputed pA + 2pB − 2", "Reported significance"],
        rows: [
          ["0", "Interactive", "0.757", "0.710", "0.178", "0.177", "18.6σ"],
          ["0", "Delayed", "0.793", "0.880", "0.553", "0.553", "60.3σ"],
          ["1", "Interactive", "0.601", "0.737", "0.075", "0.075", "6.2σ"],
          ["1", "Delayed", "0.608", "0.803", "0.215", "0.214", "18.0σ"],
          ["2", "Interactive", "0.720", "0.704", "0.129", "0.128", "15.0σ"],
          ["2", "Delayed", "0.730", "0.839", "0.409", "0.408", "24.6σ"],
          ["3", "Interactive", "0.740", "0.704", "0.148", "0.148", "16.2σ"],
          ["3", "Delayed", "0.730", "0.772", "0.274", "0.274", "23.1σ"],
        ],
      },
      after: [
        "The recomputed scores match the reported ones to within 0.001, the size of the rounding in the published rates. Every LWE row clears the classical bound by more than 6 standard deviations, as the authors state. The same paper also ran the x² mod N function for N = 8, 15, 16 and 21; the N = 21 instance, which needed the deepest circuit, did not clear its bound (reported score −0.338).",
        "Lewis, Zhu, Gheorghiu and 11 co-authors (arXiv 2209.14316, 2022) ran the non-interactive version of Brakerski, Koppula, Vazirani and Vidick, which uses the same LWE function and a hash function in place of the second round, on 11 of the 13 qubits available in a 15-ion chain. Over 18,000 trials per instance they report success probabilities of 0.783, 0.699, 0.768 and 0.692 against a classical maximum of 0.5, at 76.0, 53.3, 71.8 and 51.6 standard deviations. Taking the standard deviation of a fair coin over 18,000 trials, √(0.25/18,000) ≈ 0.0037, this page gets 75.9, 53.4, 71.9 and 51.5, the same to within rounding.",
        "Both groups are explicit about what this shows. Lewis and colleagues write that their run “does not constitute a certification of quantum advantage”, and estimate that a classically hard instance would need roughly 10³ qubits and about 10⁵ layers of depth.",
      ],
    },
    {
      heading: "After 2018: cheaper tests, shallower circuits and finite-size proofs",
      body: [
        "Most later work keeps the paper’s idea, a trapdoor the verifier holds and a superposition the device holds, and changes the expensive parts: the adaptive hardcore bit, the circuit depth, or the proof technique. The table lists the follow-ups this page opened.",
      ],
      table: {
        caption: "Selected follow-ups to Brakerski et al., as described on the pages opened for this summary on 29 December 2026.",
        headers: ["Year", "Authors", "What changed", "Stated cost or requirement"],
        rows: [
          ["2020", "Brakerski, Koppula, Vazirani, Vidick", "Adaptive hardcore bit removed using the random oracle heuristic; two-message protocol", "Any trapdoor claw-free function, including from ring-LWE; smaller parameters"],
          ["2021–22", "Kahanamoku-Meyer, Choi, Vazirani, Yao", "Computational Bell test in place of the adaptive hardcore bit", "New functions from Diffie–Hellman and x² mod N; post-selection lowers the fidelity needed"],
          ["2021", "Hirahara, Le Gall", "Same LWE test passed with constant-depth quantum circuits plus log-depth classical computation", "Truncated uniform amplitudes instead of Gaussian ones; state must stay coherent during classical steps"],
          ["2022", "Liu, Gheorghiu", "Compiler to constant quantum depth; learning-with-rounding variant", "LWE-based test at quantum depth 14 with 3 quantum–classical interleavings (their Table 1)"],
          ["2025", "Merkulov, Arnon-Friedman", "Randomness proof rebuilt on the entropy accumulation theorem", "Explicit finite bounds; positive rate needs very many rounds and a very high winning probability"],
        ],
      },
      after: [
        "Two threads stand out. The first trades assumptions for efficiency: dropping the adaptive hardcore bit opens the door to factoring- and discrete-log-based functions and to smaller lattice parameters, at the price of a random oracle or an extra round. The second trades depth for interaction, cutting the coherent quantum work into constant-depth pieces separated by classical processing, which helps devices with short coherence times but needs fast mid-circuit measurement and feed-forward.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what is still open",
      body: [
        "Because the paper sits between cryptography, complexity and experiment, short descriptions of it tend to blur its claims. These are the corrections a careful reader should keep in mind.",
      ],
      bullets: [
        "It is not an experiment. The paper contains no hardware run; the 2,000-qubit figure is the authors’ estimate from standard LWE parameter bounds.",
        "It does not certify randomness against unlimited adversaries. Soundness requires that the device, while the protocol runs, cannot solve LWE; Bell-based protocols avoid that assumption but need two separated devices.",
        "It does not say how many bits a run produces. The theorem gives (ξ − o(1))N for an unspecified positive constant ξ; finite-size numbers came only with later analyses.",
      ],
      after: [
        "Open questions follow from the same list. Can a test of quantumness be run at a size where the best classical attack on the underlying problem is out of reach, and how many qubits and how much depth would that take with optimised circuits? Can the randomness protocol tolerate the noise levels of real devices, with constants good enough to produce more certified bits than it consumes in seed? Can the trapdoor be removed without random oracles, a question Yamakawa and Zhandry address only in that model? And can tests be found whose honest circuits are much shallower than a lattice function evaluation, so that the first classically convincing run comes before full fault tolerance rather than after it?",
        "Of any experiment citing this paper, ask which function and key size it used, how far above the classical bound it scored, and whether its authors call the instance classically hard. Every run reported so far answers the last with no.",
      ],
    },
  ],
  refs: [
    {
      title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device",
      url: "https://arxiv.org/abs/1804.00640",
      publisher: "Z. Brakerski, P. Christiano, U. Mahadev, U. Vazirani and T. Vidick, arXiv:1804.00640 (v1 2 April 2018; v4 4 May 2021)",
      note: "Opened 29 December 2026. Abstract page: title, the five authors, first submission 2 April 2018 and version 4 of 4 May 2021, and the abstract’s two protocols and LWE-based primitive. Also opened the full text at arxiv.org/pdf/1804.00640 and read Sections 1 to 7: printed affiliations, Theorem 1.1 (N = Ω(λ²), entropy (ξ − o(1))N, δ negligible), the poly(log N, λ) seed, the 2,000-qubit and 200–500 qubit statements, Definition 3.1, the key (A, As + e) with binary s, Eq. 14, the parameter relations and Hellinger bound, the allowed set G and its negligible complement, Protocols 1 and 2 with their thresholds, Lemma 5.1 and Lemmas 7.1 and 7.2.",
    },
    {
      title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device (FOCS 2018 record)",
      url: "https://authors.library.caltech.edu/records/54rbf-hkb86",
      publisher: "CaltechAUTHORS repository",
      note: "Opened 29 December 2026. Checked the conference: 2018 IEEE 59th Annual Symposium on Foundations of Computer Science, 7–9 October 2018, Paris, pages 320–331, DOI 10.1109/focs.2018.00038, and that the record points to arXiv:1804.00640 as the full version.",
    },
    {
      title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device (Journal of the ACM record)",
      url: "https://infoscience.epfl.ch/handle/20.500.14299/256158",
      publisher: "EPFL Infoscience repository",
      note: "Opened 29 December 2026. Checked the journal version: Journal of the ACM, volume 68, issue 5, 2021, published 12 August 2021, DOI 10.1145/3441309. The article number 31 was checked on the IUCC research-portal record of the same paper, opened the same day.",
    },
    {
      title: "Classical Verification of Quantum Computations",
      url: "https://doi.org/10.48550/arXiv.1804.01082",
      publisher: "U. Mahadev, arXiv:1804.01082",
      note: "Opened 29 December 2026. Checked the title, the v1 date of 3 April 2018, and the abstract: a classical verifier uses a quantum prover as a trusted measurement device measuring in standard or Hadamard bases, with soundness from the quantum hardness of LWE.",
    },
    {
      title: "Simpler Proofs of Quantumness",
      url: "https://arxiv.org/abs/2005.04826?context=cs",
      publisher: "Z. Brakerski, V. Koppula, U. Vazirani and T. Vidick, arXiv:2005.04826 (2020)",
      note: "Opened 29 December 2026. Checked the authors, the 11 May 2020 submission and the abstract: random oracle heuristic, two-message protocol, any trapdoor claw-free function, no adaptive hardcore bit, smaller parameters and ring-LWE as an option.",
    },
    {
      title: "Classically-Verifiable Quantum Advantage from a Computational Bell Test",
      url: "https://arxiv.org/abs/2104.00687",
      publisher: "G. D. Kahanamoku-Meyer, S. Choi, U. V. Vazirani and N. Y. Yao, arXiv:2104.00687",
      note: "Opened 29 December 2026. Checked the authors, the 1 April 2021 submission and 16 August 2022 version, the DOI 10.1038/s41567-022-01643-7 (a Nature Physics article), and the abstract: a Bell-inequality link removes the adaptive hardcore bit, new functions from Diffie–Hellman and x² mod N, discarding garbage bits and post-selection.",
    },
    {
      title: "Interactive Proofs of Quantumness via Mid-Circuit Measurements",
      url: "https://arxiv.org/pdf/2112.05156",
      publisher: "D. Zhu, G. D. Kahanamoku-Meyer, L. Lewis et al., arXiv:2112.05156; published as Interactive cryptographic proofs of quantumness using mid-circuit measurements, Nature Physics 19, 1725–1731 (2023)",
      note: "Opened 29 December 2026. Full text read. Checked the 15-ion ytterbium-171 chain, up to 11 qubits and 145 gates, the 7- and 8-ion split and 0.55 mm shuttle, the LWE bound pA + 2pB − 2 and factoring bound pA + 4pB − 4, Table II (LWE) and Table I (x² mod N, including the N = 21 row). The journal title, volume, pages and DOI 10.1038/s41567-023-02162-9 were checked on the University of Maryland RQS publication page, opened the same day.",
    },
    {
      title: "Experimental Implementation of an Efficient Test of Quantumness",
      url: "https://arxiv.org/pdf/2209.14316",
      publisher: "L. Lewis, D. Zhu, A. Gheorghiu et al., arXiv:2209.14316 (2022)",
      note: "Opened 29 December 2026. Full text read. Checked the 14 authors and affiliations, the 30 September 2022 date, 11 of 13 qubits in a 15-ion chain, the non-interactive protocol of Brakerski, Koppula, Vazirani and Vidick with an LWE function, the classical maximum of 0.5, the four success rates over 18,000 trials with their significances, the statement that the run is not a certification of advantage, and the estimate of about 10³ qubits and 10⁵ layers.",
    },
    {
      title: "Test of Quantumness with Small-Depth Quantum Circuits",
      url: "https://arxiv.org/pdf/2105.05500",
      publisher: "S. Hirahara and F. Le Gall, arXiv:2105.05500 (2021)",
      note: "Opened 29 December 2026. Full text read. Checked the affiliations (National Institute of Informatics; Nagoya University), the constant-depth quantum plus log-depth classical model, the use of the Brakerski et al. LWE test and parameters, the classical bound of 3/4 plus a negligible term, and the replacement of Gaussian amplitudes by truncated uniform ones.",
    },
    {
      title: "Depth-efficient proofs of quantumness",
      url: "https://www.arxiv.org/pdf/2107.02163",
      publisher: "Z. Liu and A. Gheorghiu, Quantum (2022); arXiv:2107.02163",
      note: "Opened 29 December 2026. Full text opened. Checked acceptance in Quantum on 24 August 2022, the generic constant-quantum-depth compiler and the learning-with-rounding construction, Table 1’s quantum depth 14 and 3 interleavings for the LWE-based test, and the mention of the independent Hirahara–Le Gall result.",
    },
    {
      title: "Entropy Accumulation Under Post-Quantum Cryptographic Assumptions",
      url: "https://mdpi.com/1099-4300/27/8/772",
      publisher: "I. Merkulov and R. Arnon-Friedman, Entropy 27(8), 772 (2025)",
      note: "Opened 29 December 2026. Checked the journal, volume, issue, article number, the 22 July 2025 date and DOI 10.3390/e27080772, and the statements that the earlier analysis was asymptotic and protocol-specific and that the new one gives finite bounds. Also opened the arXiv version 2307.00559 the same day for the reuse of the single-round lemmas, the everlasting-security remark, the 10⁻⁵ and 0.045 plot parameters and the authors’ remarks on rounds and winning probability.",
    },
    {
      title: "Verifying quantum computations at scale: A cryptographic leash on quantum devices",
      url: "https://www.ams.org/bull/2020-57-01/S0273-0979-2019-01678-4/",
      publisher: "T. Vidick, Bulletin of the American Mathematical Society 57, 39–76 (2020)",
      note: "Opened 29 December 2026. Checked the volume, pages 39–76, electronic publication on 9 October 2019, DOI 10.1090/bull/1678, and the abstract’s description as a self-contained introduction to Mahadev’s verification protocol and the cryptographic leash idea.",
    },
  ],
};
