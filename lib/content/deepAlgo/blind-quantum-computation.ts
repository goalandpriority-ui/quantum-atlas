import type { DeepProfile } from "../deepTypes";

export const blindQuantumComputation: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What Broadbent, Fitzsimons and Kashefi proved: Protocol 1 and Theorems 1 to 3",
      body: [
        "The paper (arXiv 0807.4154, version 3 of December 2009; FOCS 2009, pages 517–526) sets up two parties. Alice has no quantum computer and no quantum memory; she can prepare single qubits chosen at random from a finite set and send them, and she can compute classically. Bob has a universal quantum computer. Protocol 1 runs in three stages: Alice prepares and sends |+_θ⟩ = (|0⟩ + e^(iθ)|1⟩)/√2 for every position of the resource state, with θ uniform on {0, π/4, …, 7π/4}; Bob applies controlled-Z gates to build the brickwork state G_(n×m); then for every qubit Alice sends δ = φ′ + θ + πr, Bob measures in {|+_δ⟩, |−_δ⟩}, returns s, and Alice flips s when r = 1.",
        "Three theorems carry the result. Theorem 1 states that the brickwork state is universal for quantum computation using only measurements at angles in {0, ±π/4, ±π/2}, performed layer by layer; the universality is approximate, which is what keeps the angle set finite. Theorem 2 states that Protocol 1 is correct, because Alice’s hidden rotations commute with Bob’s rotated measurements. Theorem 3 states that Protocol 1 is blind while leaking at most (n, m). Blindness here (Definition 2) means that, given the leaked quantity, the distribution of Bob’s classical information is independent of Alice’s input, and Bob’s quantum state, given that classical information, is fixed and independent of it too.",
        "The brickwork state is defined for m ≡ 5 mod 8. All n × m qubits start in |+⟩; controlled-Z gates join neighbours along every row; then, for columns j ≡ 3 mod 8 and odd rows i, CZ joins (i, j) to (i + 1, j) and (i, j + 2) to (i + 1, j + 2), and for columns j ≡ 7 mod 8 the same is done for even rows. The table counts what this costs. Qubit and gate numbers follow directly from that definition; the bit counts assume 3 bits for each δ (eight values), 1 bit for each reported s, and 3 + 1 secret random bits per qubit for θ and r.",
      ],
      table: {
        caption: "Resources of Protocol 1 for a few brickwork sizes. QuantumAtlas count from Definition 1 of the BFK paper, computed on 27 December 2026; the sizes are illustrations.",
        headers: ["Brickwork n × m", "Qubits sent", "CZ gates applied by server", "Secret random bits (θ, r)", "Classical bits exchanged"],
        rows: [
          ["2 × 5", "10", "10", "40", "40"],
          ["4 × 13", "52", "58", "208", "208"],
          ["10 × 21", "210", "246", "840", "840"],
          ["50 × 101", "5,050", "6,226", "20,200", "20,200"],
          ["100 × 205", "20,500", "25,450", "82,000", "82,000"],
        ],
      },
      after: [
        "The paper also gives Protocol 2 for quantum inputs, where Alice applies a full quantum one-time pad, a phase Z(θ) and a random X, to each input qubit and therefore needs a little quantum memory and single-qubit gates, and Protocol 3 for quantum outputs, where Bob returns the last column and Alice applies the final Pauli corrections. Theorem 4 states that Bob’s quantum state stays one-time padded at every step. The paper notes that the client side needs only arithmetic modulo 8.",
      ],
    },
    {
      heading: "Three qubits, one secret program: the blind run traced step by step",
      body: [
        "The example uses the smallest graph that has both kinds of feed-forward: a line of three qubits joined by CZ(1,2) and CZ(2,3). Measuring a qubit at angle a with outcome s moves the logical state ψ to the next qubit as X^s J(−a)ψ, with J(α) = (1/√2)[[1, e^(iα)], [1, −e^(iα)]]; NumPy confirms this identity on 50 random states and angles. On a line the X dependency of qubit i is the true outcome of qubit i − 1 and the Z dependency is the true outcome of qubit i − 2, so φ′₂ = (−1)^(t₁) φ₂ and φ′₃ = (−1)^(t₂) φ₃ + t₁π.",
        "The secret program is A = (π/4, π/2, 0). Its plain output is the result of measuring J(−π/2)J(−π/4)|+⟩ at angle 0, which is 1 with probability 0.146447 = sin²(π/8). The secrets are θ = (3π/4, 7π/4, π/2) and r = (1, 0, 1). The table shows every number the two parties handle. Angles are given in units of π/4 modulo 8, which is exactly what goes over the wire. The reported outcomes are one possible branch chosen for illustration; the probabilities are exact.",
      ],
      table: {
        caption: "Blind run of program A on a three-qubit line. Exact state-vector calculation, QuantumAtlas, run on 27 December 2026 with Python 3.13 and NumPy 2.5.3.",
        headers: ["Qubit", "θ (×π/4)", "r", "Corrected angle φ′", "δ sent (×π/4)", "P(s = 0), P(s = 1)", "Server reports s", "Client keeps t = s ⊕ r"],
        rows: [
          ["1", "3", "1", "π/4 (no dependency)", "0", "0.5, 0.5", "0", "1"],
          ["2", "7", "0", "−π/2 = 3π/2 (X from t₁ = 1)", "5", "0.5, 0.5", "1", "1"],
          ["3", "2", "1", "π (X from t₂ = 1, Z from t₁ = 1)", "2", "0.146447, 0.853553", "0", "1"],
        ],
      },
      after: [
        "The first two outcomes are fair coins, as every non-final measurement in measurement-based computing is, and the server’s last outcome is biased in this one branch. The client’s final answer t₃ = 1 comes up with probability 0.146447, the same as in the plain circuit, even though the server’s bit was 0.",
        "Averaging over all 512 values of θ and 8 values of r gives the decoded output distribution and the server’s view. For four programs the decoded probability of output 1 matches the plain circuit exactly: 0.146447 for A, 0 for B = (0, 0, 0), 0.25 for C = (3π/4, 5π/4, π/2) and 0.25 for D = (π/2, π/4, 7π/4). For every one of them, each of the 8³ × 2³ = 4,096 possible transcripts (δ₁, s₁, δ₂, s₂, δ₃, s₃) has probability 2.441406 × 10⁻⁴ = 1/4,096, to the last printed digit. So the server cannot tell A from B even though their outputs differ completely. The Measurement-Based Quantum Computing lesson counts the 16 (θ, r) pairs behind one δ; this example checks the joint distribution of all six transcript entries, adaptive angles included.",
      ],
      code: {
        caption: "Full blind run of program A, summed over all secrets; prints the number of distinct server transcripts, the smallest and largest transcript probability, and the client’s probability of output 1. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np, itertools as it",
          "ket = lambda a, s: np.array([1, (-1)**s * np.exp(1j*a)]) / np.sqrt(2)   # |±_a⟩",
          "def cz_line(v):                                   # CZ on (1,2) and (2,3)",
          "    v = v.reshape(2, 2, 2).copy(); v[1, 1, :] *= -1; v[:, 1, 1] *= -1; return v",
          "def project(v, q, b):                             # unnormalised |b⟩⟨b| on qubit q",
          "    return np.moveaxis(np.tensordot(np.outer(b, b.conj()), np.moveaxis(v, q, 0), 1), 0, q)",
          "phi = [np.pi/4, np.pi/2, 0.0]                     # secret program (A)",
          "view, p_out1 = {}, 0.0",
          "for k, r in it.product(it.product(range(8), repeat=3), it.product(range(2), repeat=3)):",
          "    th = [x*np.pi/4 for x in k]",
          "    v0 = np.kron(np.kron(ket(th[0], 0), ket(th[1], 0)), ket(th[2], 0))",
          "    branches = [(cz_line(v0), [], ())]            # (unnormalised state, t, transcript)",
          "    for q in range(3):",
          "        new = []",
          "        for v, t, tr in branches:",
          "            sx, sz = (t[q-1] if q else 0), (t[q-2] if q > 1 else 0)",
          "            d = ((-1)**sx * phi[q] + sz*np.pi + th[q] + r[q]*np.pi) % (2*np.pi)",
          "            for s in (0, 1):",
          "                new.append((project(v, q, ket(d, s)), t + [s ^ r[q]], tr + (round(d/(np.pi/4)) % 8, s)))",
          "        branches = new",
          "    for v, t, tr in branches:",
          "        p = np.vdot(v, v).real / 4096             # Born probability × prior on (θ, r)",
          "        view[tr] = view.get(tr, 0) + p; p_out1 += p * t[2]",
          "print(len(view), '%.6e' % min(view.values()), '%.6e' % max(view.values()), round(p_out1, 6))"

        ],
      },
    },
    {
      heading: "Why both secrets are needed: what the server sees with θ alone or r alone",
      body: [
        "A good way to see what each secret does is to switch them off. The table runs programs A and B with no secrets, with only the random flip r, with only the random rotation θ, and with both, and records two things the server could look at: which values of the first angle δ₁ ever appear, and how often the server itself sees s₃ = 1.",
      ],
      table: {
        caption: "Server’s view of programs A = (π/4, π/2, 0) and B = (0, 0, 0) under partial hiding. Exact enumeration, QuantumAtlas, run on 27 December 2026 with Python 3.13 and NumPy 2.5.3.",
        headers: ["Secrets used", "δ₁ values seen, A (×π/4)", "δ₁ values seen, B (×π/4)", "Server’s P(s₃ = 1), A", "Server’s P(s₃ = 1), B", "What leaks"],
        rows: [
          ["None", "1", "0", "0.1464", "0", "Program and output"],
          ["r only", "1, 5", "0, 4", "0.5", "0.5", "Every angle modulo π"],
          ["θ only", "all 8", "all 8", "0.1464", "0", "The output distribution"],
          ["θ and r", "all 8", "all 8", "0.5", "0.5", "Nothing beyond the size"],
        ],
      },
      after: [
        "With θ alone the angles look random, but the server’s own last outcome equals the client’s answer, so a server running B always sees 0 and learns the result. With r alone the outcomes are fair coins, but each angle is shown up to a shift of π, which tells apart π/4 from 0 at once. Only the pair hides both the program and the answer.",
        "The quantum side checks out the same way. Averaged over the eight values of θ, the density matrix of each qubit Alice sends is exactly I/2, the maximally mixed state, so the qubits themselves carry no information before any angle is sent. This is the same averaging that makes Childs’ one-time pad work, but done with a phase alone, which is why Alice does not need to apply gates.",
      ],
    },
    {
      heading: "Trap qubits: what one hidden qubit can catch",
      body: [
        "Blindness gives verification a foothold: if every qubit looks identical, a server that wants to change the result cannot avoid touching qubits whose correct outcome Alice already knows. In the Fitzsimons–Kashefi construction a trap is an isolated qubit |+_θ⟩ whose neighbours Alice prepares as dummy qubits in |0⟩ or |1⟩, which cuts the CZ links around it. Alice asks for it to be measured at δ = θ + rπ and expects s = r.",
        "How often does a single Pauli error on the trap show up? A Z error turns |+_θ⟩ into |−_θ⟩ and always flips the outcome. An X error turns it into |+_(−θ)⟩, which flips the outcome with probability sin²θ; a Y error flips it with probability cos²θ. The table evaluates these for the eight trap angles.",
      ],
      table: {
        caption: "Probability that a Pauli error on an equatorial trap |+_θ⟩ flips its outcome, for each trap angle. QuantumAtlas calculation, run on 27 December 2026 with Python 3.13 and NumPy 2.5.3.",
        headers: ["Error", "θ = 0", "π/4", "π/2", "3π/4", "π", "5π/4", "3π/2", "7π/4", "Average"],
        rows: [
          ["X", "0", "0.5", "1", "0.5", "0", "0.5", "1", "0.5", "0.5"],
          ["Y", "1", "0.5", "0", "0.5", "1", "0.5", "0", "0.5", "0.5"],
          ["Z", "1", "1", "1", "1", "1", "1", "1", "1", "1"],
        ],
      },
      after: [
        "Because the server does not know θ, it cannot pick an error that is invisible on this particular trap; an X or Y error is caught half the time on average. The BFK paper’s fault-tolerant authentication (Protocol 4) uses traps prepared in eigenstates of X, Y and Z in equal numbers. Each non-identity Pauli commutes with one of the three trap types and flips the other two, so it is missed with probability 1/3, which this page’s calculation reproduces (detection 2/3 for each of X, Y and Z). With n_T trap qubits of each type per n_C code qubits, the paper gives a per-qubit detection probability of 2n_T/(n_C + 3n_T), which is 1/2 when n_T = n_C.",
        "One trap is not much. For a single random trap among m qubits, Theorem 8 of Fitzsimons and Kashefi bounds the probability of accepting a wrong result by 1 − 1/(2m) in general and 1 − 1/m for classical output. For m = 10, 100 and 1,000 that is 0.95, 0.995 and 0.9995: a determined cheat would usually get through. The next section shows how many traps and an error-correcting code fix this.",
      ],
    },
    {
      heading: "From one trap to exponential security: the code-distance bounds",
      body: [
        "Both papers use the same idea. Encode the computation in an error-correcting code of distance d, so that any change to the logical result needs a Pauli error on at least d physical qubits. Each of those qubits independently risks hitting a trap, so the chance that all d escape is a product of d factors.",
        "In the BFK paper (Theorem 7, zero-error case) an M-qubit Pauli goes undetected with probability at most (1 − 2n_T/(n_C + 3n_T))^M; with n_T = n_C and M at least the code distance d_C, this is 2^(−d_C). Fitzsimons and Kashefi’s Theorem 9 states the protocol is (1 − c/2)^d-verifiable for general output and (1 − c)^d-verifiable for purely classical output, where c = N_T/N is the fraction of qubits that are traps. Their resource is a dotted-complete graph state: the complete graph on N vertices with a new vertex inserted on every edge, N(N + 1)/2 vertices in all, which lets any two logical qubits interact at constant overhead. Protocol 8 starts from the dotted-complete graph on 3N base vertices and splits it into three disconnected copies on N, one for the computation and two for traps.",
      ],
      table: {
        caption: "Bounds on the probability that a wrong result is accepted, evaluated by QuantumAtlas on 27 December 2026. The formulas are those of BFK Theorem 7 and Fitzsimons–Kashefi Theorem 9; the trap fractions c and distances d are illustrations, not values from either paper.",
        headers: ["Code distance d", "BFK, n_T = n_C: 2^(−d)", "FK general output, c = 0.25", "FK classical output, c = 0.25", "FK general output, c = 0.5", "FK classical output, c = 0.5"],
        rows: [
          ["5", "3.1 × 10⁻²", "0.513", "0.237", "0.237", "3.1 × 10⁻²"],
          ["11", "4.9 × 10⁻⁴", "0.230", "4.2 × 10⁻²", "4.2 × 10⁻²", "4.9 × 10⁻⁴"],
          ["21", "4.8 × 10⁻⁷", "6.1 × 10⁻²", "2.4 × 10⁻³", "2.4 × 10⁻³", "4.8 × 10⁻⁷"],
          ["41", "4.5 × 10⁻¹³", "4.2 × 10⁻³", "7.5 × 10⁻⁶", "7.5 × 10⁻⁶", "4.5 × 10⁻¹³"],
        ],
      },
      after: [
        "Reading the table backwards gives the distance a client must ask for. To push the general-output bound below 10⁻⁶ takes d ≥ 104 at c = 0.25 and d ≥ 49 at c = 0.5; for classical output, d ≥ 49 and d ≥ 20. These are polynomial costs, as both papers state, but large ones: every logical qubit becomes a code block, and the brickwork or dotted-complete graph grows with it. The bounds also assume noiseless hardware. With real noise the client must accept some trap failures, and the BFK paper accepts if the estimated error rate is below a threshold set under the fault-tolerance threshold.",
      ],
    },
    {
      heading: "Experiments so far, with the numbers their authors report",
      body: [
        "Three experiments define the state of the art. All the figures in the table and below are the authors’ reported values.",
      ],
      table: {
        caption: "Blind and verifiable blind computing experiments whose papers were opened for this page.",
        headers: ["Paper", "Platform", "What was done", "Headline numbers (as reported)"],
        rows: [
          ["Barz et al., Science 335, 303–308 (2012)", "Four photons from down-conversion, polarisation qubits", "Blind single-qubit rotations, two-qubit gates, Deutsch’s and Grover’s algorithms on four-qubit blind cluster states", "1,962 measurement settings, 31,392 outcomes; cluster fidelity up to 67.9 ± 0.4%; Holevo quantity 0.169 ± 0.074 bits out of 3"],
          ["Barz, Fitzsimons, Kashefi, Walther, Nature Physics 9, 727–731 (2013)", "Four photons", "Trap qubits to check measurements; a blind CHSH test to check entanglement", "Traps gave the correct outcome well above 90% of the time; CHSH value S = 2.498 ± 0.158, above the classical limit 2"],
          ["Drmota et al., Physical Review Letters (2024)", "⁸⁸Sr⁺ network ion and ⁴³Ca⁺ memory ion; client measures photons over fibre", "One-step HZ(α₁)|+⟩ and two-step X(α₂)Z(α₁)|+⟩ blind computations with interleaved test rounds", "Ion–photon entanglement fidelity 0.979(1); test-round failure 0.201(3) and 0.095(2) for the two qubits; leakage 0.031(4) bits per step"],
        ],
      },
      after: [
        "In the 2012 experiment only the angles θ₂ and θ₃ were blind; θ₁ and θ₄ were fixed at zero, and the later measurements on qubits 1 and 4 had to use multiples of π/2 to keep blindness. Blindness was checked for a selection of states rather than all 64, the angles were chosen by a person from a prepared list rather than by a fresh random number per shot, and the results relied on post-selection. Deutsch’s algorithm gave the correct answer with probability 0.899 ± 0.006 for the constant oracle and 0.895 ± 0.022 for the balanced one. The authors note that server-side imperfections affect only correctness, while imperfect client preparation could weaken blindness itself.",
        "The 2013 paper bounds the chance of an undetected error by ε ≤ 4⟨t⟩/p, where p is the probability of a trap computation, and reports one error pattern that the traps miss but that does not change the CHSH result. The Measurement-Based Quantum Computing lesson already quotes the 2012 Grover figures, so they are not repeated here.",
        "The Oxford experiment is the first in the opened sources with the server holding a qubit in memory and feeding results forward shot by shot. The client never prepares a qubit: the server’s strontium ion emits a photon entangled with it, the client measures the photon’s polarisation in a secretly chosen basis, and that measurement steers the ion into the state the protocol needs. The authors report remote-state-preparation fidelities of 0.973(7) for superposition states and 0.996(3) for Z-basis states, a memory coherence time of about 10 s, and a mean herald time of about 100 µs. Their three-node cluster could not be verified, mainly because motional heating limited the iSWAP gate fidelity to about 0.91.",
      ],
    },
    {
      heading: "Reading the Oxford thresholds: how much noise a verifier can tolerate",
      body: [
        "With noisy hardware a verifier cannot demand that every trap passes. Drmota and coauthors instead accept if the fraction of failed test rounds is below a threshold, and give the threshold for a q-qubit linear cluster as ω_max ≈ 1 − (3/4)^(2/q). Their measured average failure for the two-node cluster, about 0.18 (about 0.14 if a detector timing mismatch were corrected), sits below the q = 2 value of 0.25. Evaluating the formula for longer clusters shows why scaling is hard: the tolerance shrinks roughly as 1/q.",
      ],
      table: {
        caption: "The test-round failure threshold ω_max ≈ 1 − (3/4)^(2/q) from Drmota et al. (2024), evaluated by QuantumAtlas on 27 December 2026. Only q = 2 was compared with experiment in the paper.",
        headers: ["Cluster qubits q", "ω_max", "Compared with the reported two-node failure rate of about 0.18"],
        rows: [
          ["1", "0.4375", "Not applicable"],
          ["2", "0.2500", "Below the threshold, so verifiable"],
          ["3", "0.1745", "0.18 would already exceed it"],
          ["4", "0.1340", "Needs lower error"],
          ["6", "0.0914", "Needs lower error"],
          ["10", "0.0559", "Needs lower error"],
        ],
      },
      after: [
        "The paper also projects the statistics a real verification would need. For an assumed failure probability p_max = 0.185, it reports that 24,000 repetitions, 14,400 of them test rounds, give a chance of about 10⁻⁵ of wrongly accepting or rejecting, and that every 1,200 extra repetitions halve that chance. By that rule, 10⁻⁶ needs about 4,000 more repetitions, about 28,000 in all, and 10⁻⁹ about 16,000 more, about 40,000 in all (QuantumAtlas arithmetic). At the reported herald time of about 100 µs per photon these are small numbers; the hard part is the per-qubit error, not the repetition count.",
        "On blindness, the leakage of 0.031(4) bits per step compares with 3 bits, the information that would reveal which of the eight angles was used. The authors trace most of it to a mismatch in heralding delays and to the polarisation optics, and estimate that about 0.001 bits per step would remain after optimisation.",
      ],
    },
    {
      heading: "Taking the quantum device away from the client",
      body: [
        "UBQC still asks the client to make good single qubits. Several lines of work trade that away for something else. The review by Fitzsimons (arXiv, 2016) sorts them into prepare-and-send (UBQC), receive-and-measure and multi-server schemes. In the receive-and-measure scheme of Morimae and Fujii the server sends the resource state one qubit at a time and the client measures; nothing flows back to the server, so blindness is automatic, but the client needs efficient detectors and the link must have low loss. Greganti and coauthors demonstrated this variant on a four-qubit cluster state in 2016, according to the review.",
        "For a fully classical client, Broadbent, Fitzsimons and Kashefi already sketched Protocol 5: two servers share Bell pairs Φ⁺, the client tells the first server to measure its halves at angles θ̃, and the outcomes m steer the second server’s halves into |+_θ⟩ with θ = θ̃ + mπ, after which the second server runs the usual protocol. That needs the servers not to communicate. Reichardt, Unger and Vazirani (Nature, 2013) made the two-server idea fully checkable: a strong converse to Tsirelson’s bound for the CHSH game shows that servers who win many games must essentially hold EPR pairs, which lets a classical verifier command them, gives a blind delegation in which each server learns no more than the length of the computation, and shows QMIP = MIP*. The authors call the scheme impractical.",
      ],
      table: {
        caption: "Overheads of classical-client verification schemes as listed in the Fitzsimons review (arXiv 2016), with QuantumAtlas arithmetic for n = 100 to show the scale. Big-O constants are unknown, so the last column only shows orders of magnitude.",
        headers: ["Scheme", "Servers", "Overhead stated in the review", "n = 100, ignoring constants"],
        rows: [
          ["Reichardt, Unger and Vazirani", "2", "O(n^8191)", "10^16382"],
          ["Gheorghiu et al.", "2", "O(n^2048)", "10^4096"],
          ["McKague", "Many", "O(n^22)", "10^44"],
          ["Hajdušek et al.", "Polynomially many", "O(n^4 log n)", "about 6.6 × 10⁸ with log base 2"],
        ],
      },
      after: [
        "Mahadev’s 2018 protocol takes the other route: one quantum server, a classical verifier, and an assumption. The verifier uses trapdoor claw-free functions to make the server commit to a state and then act as a trusted measurement device in the standard or Hadamard basis; soundness holds if learning with errors is hard for quantum computers, and the paper states the result as BQP = QPIP₀. It is a verification protocol, not a blindness protocol, and its security is computational rather than information-theoretic.",
        "Two no-go results bound this landscape. Morimae and Koshiba ruled out a wide class of single-server schemes with a purely classical client and information-theoretic blindness, and Yu, Pérez-Delgado and Fitzsimons ruled out perfectly secure quantum homomorphic encryption of arbitrary circuits, both as described in the review. Computationally secure levelled quantum homomorphic encryption does exist (Dulek, Schaffner and Speelman).",
      ],
    },
    {
      heading: "Open problems and how to read claims about private quantum clouds",
      body: [
        "The theory is mature for ideal devices and still open in the places that matter for practice. The questions below are the ones the opened papers themselves raise or that follow from their numbers.",
      ],
      bullets: [
        "Scale. No experiment has gone past four qubits; Oxford’s three-node cluster missed the verification threshold. A useful private computation would need thousands of blind qubits and an error-correcting code inside the blind pattern.",
        "Leakage budgets. Blindness proofs assume perfect, uniform preparation. A claim of blindness on hardware should come with a measured leakage per qubit, as both the Vienna and Oxford groups gave, and a statement of how leakage adds up over a long computation.",
        "Efficient classical clients. The information-theoretic two-server schemes have enormous polynomial overheads and need servers that provably cannot talk; the single-server alternative depends on a cryptographic assumption. Whether a practical middle ground exists is open.",
        "Fully homomorphic quantum encryption. The review lists it as open: no information-theoretically secure counterpart to the computationally secure levelled schemes is known.",
        "How to read a headline. Ask which property was shown (blind, verifiable or both), how many qubits were blind, whether angles were randomised per shot, whether feed-forward was real-time, what the measured leakage and trap failure rates were, and whether a malicious server was actually simulated. Drmota and coauthors measured honest-server test failures and did not test against an adversarial server.",
        "Size is still visible. Even a perfect protocol leaks the resource-state dimensions, so a claim that a provider learns nothing should be read as nothing beyond an agreed size.",
      ],
    },
  ],
  refs: [
    { title: "Universal blind quantum computation", url: "https://www.arxiv.org/pdf/0807.4154", publisher: "arXiv (A. Broadbent, J. Fitzsimons, E. Kashefi); Proceedings of FOCS 2009, pp. 517–526", note: "Opened 27 December 2026. Read the full PDF and the abstract page: Protocol 1 with θ in multiples of π/4 and δ = φ′ + θ + πr, the angle correction φ′ = (−1)^(sX)φ + sZπ, the brickwork definition with m ≡ 5 mod 8, Theorems 1–4 (universality with {0, ±π/4, ±π/2}, correctness, blindness leaking (n, m), one-time-padded state), the trap authentication with the 1/3 and 2n_T/(n_C + 3n_T) figures and the 2^(−d_C) bound, Protocols 2–5, the toric-code remark and the comparison with Childs, Arrighi–Salvail and Aharonov–Ben-Or–Eban." },
    { title: "Secure assisted quantum computation", url: "https://www.arxiv.org/pdf/quant-ph/0111046", publisher: "arXiv (A. M. Childs), v1 November 2001, v2 July 2005; Quantum Information and Computation 5 (2005)", note: "Opened 27 December 2026. Read the full PDF and the abstract page: Alice’s allowed operations (storage, SWAP, |0⟩ preparation, X and Z), the one-time pad Z^k X^j with two key bits per qubit, one-round Clifford gates and two-round π/8 gates, the fixed gate sequence padded with junk qubits at up to a factor of three in gates, and that detecting a general cheating server is left open." },
    { title: "Experimental Demonstration of Blind Quantum Computing", url: "https://arxiv.org/pdf/1110.1381", publisher: "arXiv (S. Barz, E. Kashefi, A. Broadbent, J. F. Fitzsimons, A. Zeilinger, P. Walther); Science 335, 303–308 (2012), DOI 10.1126/science.1214707", note: "Opened 27 December 2026. Read the full PDF and the University of Vienna record for the Science citation: θ₂ and θ₃ blind, θ₁ and θ₄ fixed; 1,962 settings and 31,392 outcomes; fidelity up to 67.9 ± 0.4%; Deutsch success 0.899 ± 0.006 and 0.895 ± 0.022; Holevo quantity 0.169 ± 0.074 bits; the authors’ remarks on human-chosen angles, post-selection and client imperfections." },
    { title: "Experimental verification of quantum computation", url: "https://www.nature.com/articles/nphys2763", publisher: "Nature Physics 9, 727–731 (2013) (S. Barz, J. F. Fitzsimons, E. Kashefi, P. Walther)", note: "Opened 27 December 2026. Checked the journal page for the citation and abstract, and the arXiv full text (1309.0005) for the trap and blind CHSH method, trap success well above 90%, S = 2.498 ± 0.158, and the bound ε ≤ 4⟨t⟩/p." },
    { title: "Unconditionally verifiable blind computation", url: "https://arxiv.org/pdf/1203.5217", publisher: "arXiv (J. F. Fitzsimons, E. Kashefi), posted March 2012; Physical Review A 96, 012303 (2017)", note: "Opened 27 December 2026. Read the full PDF and the abstract page with its DOI: the dotted-complete graph with N(N + 1)/2 vertices, isolated traps with dummy neighbours in |0⟩ or |1⟩, Theorem 8 (single trap, 1 − 1/(2m) and 1 − 1/m), Theorem 9 ((1 − c/2)^d and (1 − c)^d), and Protocol 8, which splits a dotted-complete graph on 3N base vertices into one computation graph and two trap graphs." },
    { title: "Classical command of quantum systems", url: "https://arxiv.org/pdf/1209.0449", publisher: "arXiv (B. W. Reichardt, F. Unger, U. Vazirani); Nature 496, 456–460 (2013), DOI 10.1038/nature12035", note: "Opened 27 December 2026. Read the full PDF and the RePEc record for the Nature citation: CHSH rigidity, classical command of two untrusted non-communicating provers, QMIP = MIP*, polynomial but unspecified exponents, blindness up to the computation length, and the authors’ statement that the scheme is impractical." },
    { title: "Classical Verification of Quantum Computations", url: "https://arxiv.org/pdf/1804.01082", publisher: "arXiv (U. Mahadev), v1 April 2018", note: "Opened 27 December 2026. Read the first 100,000 characters of the full PDF and the abstract page: classical polynomial-time verifier and one quantum prover, the measurement protocol with trapdoor claw-free functions, soundness from the hardness of learning with errors, and the statement BQP = QPIP₀." },
    { title: "Private quantum computation: An introduction to blind quantum computing and related protocols", url: "https://arxiv.org/pdf/1611.10107", publisher: "arXiv (J. F. Fitzsimons), November 2016", note: "Opened 27 December 2026. Read the full v1 PDF and the abstract page: the blindness definitions, prepare-and-send versus receive-and-measure versus multi-server schemes, the overheads O(n^8191), O(n^2048), O(n^22) and O(n^4 log n), the Morimae–Koshiba and Yu–Pérez-Delgado–Fitzsimons no-go results, composable security by Dunjko et al., and the experiments by Barz et al. and Greganti et al." },
    { title: "Verifiable blind quantum computing with trapped ions and single photons", url: "https://arxiv.org/pdf/2305.02936", publisher: "arXiv (P. Drmota, D. P. Nadlinger, D. Main, B. C. Nichol, E. M. Ainley, D. Leichtle, A. Mantri, E. Kashefi, R. Srinivas, G. Araneda, C. J. Ballance, D. M. Lucas), v3 April 2024; Physical Review Letters (2024)", note: "Opened 27 December 2026. Read the full PDF: the ⁸⁸Sr⁺ and ⁴³Ca⁺ server, remote state preparation by photon measurement, the one- and two-step computations, fidelities 0.979(1), 0.973(7) and 0.996(3), test failures 0.201(3) and 0.095(2), the threshold formula 1 − (3/4)^(2/q), the 24,000-repetition projection, leakage 0.031(4) bits per step, and the unverified three-node run." },
    { title: "Breakthrough promises secure quantum computing at home", url: "https://www.ox.ac.uk/news/2024-04-11-breakthrough-promises-secure-quantum-computing-home-1", publisher: "University of Oxford news, 11 April 2024", note: "Opened 27 December 2026. Checked that the study appeared in Physical Review Letters, the description of the client as a photon-detecting device linked by fibre to the server, and the university’s claim that this is the first scalable, practical demonstration of private and verifiable cloud access." },
  ],
};
