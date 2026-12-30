import type { DeepProfile } from "../deepTypes";

export const watrousZeroKnowledgeQuantumAttacks2009Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What the paper proves, stated precisely",
      body: [
        "The paper’s claims are about three kinds of object: a proof system (prover and verifier strategies), a cheating verifier V′ that may deviate from the protocol in any polynomial-time quantum way, and a simulator S that must reproduce V′’s output without the prover. V′ receives an auxiliary quantum state of some polynomial number of qubits, which may be entangled with qubits that neither V′ nor S can touch. This is the detail that makes the quantum definition hard to meet: a simulator that disturbs V′’s state is caught by a test that looks at V′’s output together with the untouched qubits.",
        "Formally, the real interaction induces a quantum channel Φ from V′’s auxiliary input to its output, and the simulator induces a channel Ψ. Statistical zero-knowledge asks that the diamond-norm distance between Φ and Ψ be negligible; computational zero-knowledge asks that no polynomial-size quantum circuit with auxiliary quantum advice can tell them apart with non-negligible advantage; perfect zero-knowledge allows the simulator to report failure with small probability but requires its output, when it does not fail, to equal Φ exactly. The quantifier order is “for every V′ there is an S”, although Watrous notes that his simulators are uniform: one procedure works for all verifiers, given the verifier’s circuit as a black box.",
        "The table lists the main statements in the journal version, with the conditions each needs.",
      ],
      table: {
        caption: "Main results of the journal version (SIAM J. Comput. 2009), as stated in the paper",
        headers: ["Result", "What it says", "Condition"],
        rows: [
          ["Lemma 8 (exact rewinding)", "Success amplified to fidelity ≥ 1 − ε with a circuit of size O(log(1/ε) size(Q)/(p(1 − p)))", "p(ψ) equals one constant p ∈ (0, 1) for every input ψ"],
          ["Lemma 9 (perturbed rewinding)", "Fidelity ≥ 1 − 16ε log²(1/ε)/(p₀²(1 − p₀)²), same size bound with p₀", "|p(ψ) − q| < ε, p₀ ≤ p(ψ), p₀(1 − p₀) ≤ q(1 − q)"],
          ["Graph isomorphism (Section 5.1)", "GMW protocol is perfect zero-knowledge against quantum verifiers", "None beyond the protocol itself"],
          ["Theorem 13", "QSZK = QSZK_HV", "None; uses a protocol for ε-Close Quantum States"],
          ["Graph 3-colouring (Section 6.2)", "GMW protocol is quantum computational zero-knowledge, hence all of NP", "Unconditionally binding, quantum computationally concealing commitments"],
        ],
      },
    },
    {
      heading: "Classical rewinding on a four-vertex example",
      body: [
        "To see what has to be replaced, run the classical simulator on a small instance chosen for this page. Let G₀ be the path on vertices 0, 1, 2, 3 with edges {0,1}, {1,2}, {2,3}. Rename vertex 0 → 2, 1 → 0, 2 → 3, 3 → 1; the path becomes G₁ with edges {0,2}, {0,3}, {1,3}. Both are four-vertex paths, so they are isomorphic, and the renaming is the prover’s secret.",
        "In one round the honest prover picks one of the 4! = 24 permutations π at random and sends H = π(G₀). A path on four vertices has exactly 2 automorphisms (the identity and the end-to-end flip), so the 24 permutations produce 24 / 2 = 12 distinct labelled paths, each hit by exactly 2 permutations. The check script for this page enumerates all 24 permutations applied to G₀ and to G₁ and confirms that both give the same 12 graphs, each twice. That is the whole reason the protocol is zero-knowledge: H has the same distribution whichever graph it came from, so H says nothing about which graph the simulator used.",
        "The simulator, holding no isomorphism, picks a bit b and a permutation π, sends H = π(G_b) to the verifier and reads the challenge a. If a = b it answers with π, a perfectly valid reply. If a ≠ b it cannot answer, so it restores the verifier’s memory from a saved copy and tries again with fresh b and π. Because H is independent of b, no verifier, however devious, can make a ≠ b more likely than 1/2. Each attempt therefore succeeds with probability exactly 1/2, the expected number of attempts per round is 2, and the chance a round needs more than 10 attempts is 2⁻¹⁰ ≈ 0.001.",
        "Sequential rounds can be simulated one at a time, which keeps the cost linear. Guessing all k challenge bits at once, as a simulator for the parallel version would have to, costs 2ᵏ attempts on average. The numbers below, computed for this page, show why the paper insists on sequential repetition.",
      ],
      table: {
        caption: "Classical simulation cost for k rounds of the GMW graph isomorphism protocol (computed for this page)",
        headers: ["Rounds k", "Soundness error 2⁻ᵏ", "Expected attempts, rounds simulated one by one", "Expected attempts, all k bits guessed at once"],
        rows: [
          ["10", "9.8 × 10⁻⁴", "20", "1,024"],
          ["20", "9.5 × 10⁻⁷", "40", "1,048,576"],
          ["40", "9.1 × 10⁻¹³", "80", "≈ 1.1 × 10¹²"],
        ],
      },
      after: [
        "Every step here leans on the saved copy of the verifier’s memory. The rest of the paper is about doing the same job without that copy.",
      ],
    },
    {
      heading: "Four ways the classical argument fails for a quantum verifier",
      body: [
        "Watrous’s introduction gives the obstacles in compact form. Spelled out, there are four, and each blocks a different step of the simulation above.",
      ],
      bullets: [
        "No copy to restore. The saved copy is the core of classical rewinding. A quantum verifier’s state is unknown to the simulator, and the no-cloning theorem forbids copying an unknown state.",
        "The verifier may measure. A cheating verifier can include measurements in its computation, and their effect cannot in general be undone, so even running the verifier changes things irreversibly.",
        "Checking is measuring. To know whether a = b the simulator must look at the challenge register. That look is a measurement that collapses the verifier’s state onto one branch.",
        "Entangled auxiliary input. The verifier’s auxiliary qubits may be entangled with a reference system outside everyone’s reach. A simulator that ends with the right local state but wrong correlations with that reference fails the diamond-norm test.",
      ],
      after: [
        "The last point is easy to underestimate, so the page’s check script measures it on a toy model (described in the worked example below). A simulator that measures the success bit and, on failure, simply starts again with whatever verifier state is left over, the obvious quantum imitation of classical rewinding, produces an output at trace distance 0.2491 from the real interaction when the verifier’s auxiliary qubit is half of a Bell pair with the reference. For three random auxiliary states the distance was 0.1347, 0.0608 and 0.1821. A distance of 0.25 means some test tells the two apart with probability 1/2 + 0.25/2 ≈ 0.62, far from negligible.",
      ],
    },
    {
      heading: "The repair step as a rotation in a plane",
      body: [
        "Write Q for the circuit that takes the verifier’s input |ψ⟩ together with fresh qubits in |0…0⟩ and produces a state in which qubit B reads 0 on success. Let Δ project onto “fresh qubits all zero” and Π₀, Π₁ project onto B = 0 and B = 1. The assumption of Lemma 8 is that the success probability p(ψ) = ‖Π₀Q(|ψ⟩|0…0⟩)‖² equals the same p for every ψ. Watrous turns this into an operator identity: ΔQ†Π₁QΔ = (1 − p)Δ. In words, every input state is an eigenvector of the “fail” operator with the same eigenvalue.",
        "That identity gives a two-dimensional picture for each input. Q|ψ⟩|0…0⟩ = √p |0⟩|φ₀(ψ)⟩ + √(1 − p) |1⟩|φ₁(ψ)⟩, where |0⟩|φ₀(ψ)⟩ is the success state the simulator wants. After a failure the state is |1⟩|φ₁(ψ)⟩. The repair applies Q(2Δ − 1)Q†, which is a reflection about the line through the starting vector. The paper computes the result as 2√(p(1 − p)) |0⟩|φ₀(ψ)⟩ + (1 − 2p) |1⟩|φ₁(ψ)⟩. So the next measurement succeeds with probability 4p(1 − p) and yields the same |φ₀(ψ)⟩ as before, and a failure leaves the same |1⟩|φ₁(ψ)⟩ again, ready for another repair. Figure 4 of the paper draws this as a rotation by twice the angle θ = sin⁻¹(√p).",
        "Chaining the steps: the first measurement fails with probability 1 − p, and each repair fails with probability (1 − 2p)². The paper states the overall failure probability after t repairs as (1 − p)(1 − 2p)²ᵗ, and caps t at ⌈log(1/ε)/(4p(1 − p))⌉. The cap works because (1 − 2p)² = 1 − 4p(1 − p) ≤ e⁻⁴ᵖ⁽¹⁻ᵖ⁾, so the bound holds with the natural logarithm and therefore with any larger logarithm too. The listing below reproduces the formula by tracking the two amplitudes directly.",
      ],
      code: {
        caption: "Two-dimensional check of the failure formula. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3; output: p=0.25 gives 0.187500, 0.046875, 0.000732 for t = 1, 2, 5 (formula identical), p=0.1 gives 0.576000, 0.368640, 0.096637, p=0.5 gives 0 for every t.",
        lines: [
          "import numpy as np",
          "",
          "def rewind(p, t):",
          "    # (good, bad) amplitudes of Q|psi>|0...0> inside one 2D block",
          "    v = np.array([np.sqrt(p), np.sqrt(1 - p)])",
          "    fail = 1 - p                       # first measurement fails",
          "    for _ in range(t):",
          "        bad = np.array([0.0, 1.0])     # state left after a failure",
          "        new = 2 * v * (v @ bad) - bad  # Q (2Δ − 1) Q† on that block",
          "        fail *= new[1] ** 2            # measure again",
          "    return fail",
          "",
          "for p in (0.5, 0.25, 0.1):",
          "    for t in (1, 2, 5):",
          "        sim = rewind(p, t)",
          "        formula = (1 - p) * (1 - 2 * p) ** (2 * t)",
          "        print(f\"p={p:<4} t={t}  fail={sim:.6f}  formula={formula:.6f}\")",
        ],
      },
      table: {
        caption: "Repair steps and verifier-circuit uses for a target failure ε, using the paper’s cap with natural logarithms (computed for this page)",
        headers: ["Success per attempt p", "One-repair success 4p(1 − p)", "Target ε", "Cap t", "Actual failure (1 − p)(1 − 2p)²ᵗ", "Uses of Q, at most 1 + 2t"],
        rows: [
          ["1/2", "1", "10⁻⁶", "14 (1 suffices)", "0", "3 in practice"],
          ["1/4", "0.75", "10⁻⁶", "19", "2.7 × 10⁻¹²", "39"],
          ["1/10", "0.36", "10⁻⁶", "39", "2.5 × 10⁻⁸", "79"],
          ["1/30", "0.129", "2⁻⁴⁰ ≈ 9.1 × 10⁻¹³", "216", "1.1 × 10⁻¹³", "433"],
        ],
      },
      after: [
        "The cap is generous: the actual failure is far below ε in every row. The cost grows like 1/(p(1 − p)), so it is worst for p near 0 or near 1. A success probability near 1 is also a problem because then a failure is rare but the repair rotation is tiny; Lemma 9’s condition p₀(1 − p₀) ≤ q(1 − q) is how the paper handles both ends.",
      ],
    },
    {
      heading: "Worked example: an eight-qubit simulator, traced step by step",
      body: [
        "To check that the repair really reproduces the real interaction, including correlations with an outside system, this page simulates a toy version of the graph isomorphism simulator with NumPy (full script in the page’s check file). Graphs are replaced by single bits so the state fits in 2⁸ = 256 amplitudes, but the structure follows the paper’s Section 5.1.",
      ],
      bullets: [
        "Registers. R is a reference qubit the simulator never touches; W is the verifier’s auxiliary qubit, entangled with R; A is the verifier’s challenge qubit; Y stands for the graph H (one bit h); B is the simulator’s guess b; Z stands for the permutation; two garbage qubits keep copies of the permutation and the guess, as the paper’s simulator does.",
        "Step 1, T. Put Y and B into uniform superpositions and set Z = Y ⊕ B, the toy version of “the permutation that maps G_b to H”. Copy Z and B into the garbage qubits. H is independent of b by construction.",
        "Step 2, the cheating verifier V. Controlled on h, apply a fixed but arbitrary single-qubit unitary U_h to W (two different rotations were used), then copy W’s computational-basis value into A. The verifier’s challenge thus depends on its auxiliary input and on H in a way the simulator does not know.",
        "Step 3, measure A ⊕ B. For three random entangled states of R and W and for a Bell pair, the success probability came out as 0.500000000000 every time, matching the paper’s claim that p is exactly 1/2 for any auxiliary input.",
        "Step 4, repair on failure. Apply V†T†, flip the sign of every basis state in which any of A, Y, B, Z or the garbage qubits is 1, then apply T and V again. The next measurement succeeded with probability 1.000000000000 in every trial, as 4 × 0.5 × 0.5 = 1 predicts.",
        "Step 5, compare. The real interaction was simulated separately: the prover picks h, keeps a copy, the verifier acts, the prover copies the challenge and answers z = h ⊕ a. The reduced state of R, W, A, Y and Z from Watrous’s procedure (weight 1/2 from first-try success, 1/2 from success after repair) differed from the real one by trace distance between 1.7 × 10⁻¹⁶ and 3.8 × 10⁻¹⁶, which is floating-point rounding. The naive restart from the previous section, run on the same inputs, was off by 0.06 to 0.25.",
      ],
      after: [
        "The example shows the two ingredients separately. Independence of H from b is what makes p constant; the reflection about the fresh-ancilla subspace is what lets the simulator undo a failed attempt without ever knowing the verifier’s state. Remove either one and the output drifts away from the real interaction.",
      ],
    },
    {
      heading: "Why the success probability must not depend on the verifier’s state",
      body: [
        "The rotation picture explains the main hypothesis. Each input state lives in its own two-dimensional plane, and the repair rotates by an angle fixed by that plane’s success probability. If every plane has the same p, a superposition of inputs is rotated uniformly and its relative amplitudes survive. If two components had different probabilities, say 0.5 and 0.3, then one repair would restore the first with probability 1 and the second with probability 4 × 0.3 × 0.7 = 0.84, so the output would weight the components differently from the real interaction. That is the distortion Lemma 8 rules out by assumption.",
        "In the 3-colouring and QSZK protocols the probability is not exactly constant, only close to a constant, which is why Lemma 9 exists. It assumes |p(ψ) − q| < ε for some fixed q and lower bound p₀, and pays an error of 16ε log²(1/ε)/(p₀²(1 − p₀)²). For the ε-Close Quantum States protocol the paper uses p₀ = 1/4 and q = 1/2. For 3-colouring, with commitments that are only computationally concealing, a verifier could in principle bias its edge choice using what it learns from the commitments; the paper argues that any such bias would break the commitment scheme, so p(ψ) stays within a negligible amount of 1/m.",
        "The 3-colouring protocol pays for its weak simulator in rounds. Each round has soundness error roughly 1 − 1/m, and the protocol runs m² rounds in sequence. The table compares the resulting soundness error with e⁻ᵐ, which it approaches because (1 − 1/m)ᵐ is close to 1/e.",
      ],
      table: {
        caption: "Soundness of the m²-round 3-colouring protocol (formula from the paper’s Figure 7, values computed for this page)",
        headers: ["Edges m", "Rounds m²", "Soundness error (1 − 1/m)^(m²)", "e⁻ᵐ for comparison", "Simulator success per round p ≈ 1/m"],
        rows: [
          ["10", "100", "2.7 × 10⁻⁵", "4.5 × 10⁻⁵", "0.1"],
          ["30", "900", "5.6 × 10⁻¹⁴", "9.4 × 10⁻¹⁴", "0.033"],
        ],
      },
    },
    {
      heading: "From one protocol to QSZK and all of NP",
      body: [
        "The QSZK result is a reduction plus one protocol. Theorem 12 shows that a problem the paper calls ε-Close Quantum States is complete for honest-verifier quantum statistical zero-knowledge: given two quantum circuits that prepare mixed states, decide whether the states are close or far. Watrous then gives a three-message protocol for it (Figure 6) whose simulator satisfies the conditions of Lemma 9. Since the problem is complete for the honest-verifier class and has a protocol secure against every verifier, Theorem 13 follows: QSZK = QSZK_HV.",
        "Watrous stresses that this proof does not resemble the classical proof of SZK = SZK_HV by Goldreich, Sahai and Vadhan; it uses the quantum structure of the complete problem directly. It also leaves a gap the paper names: SZK ⊆ QSZK_HV is known, but whether every SZK problem has a classical protocol that stays zero-knowledge against quantum verifiers is not answered.",
        "The NP result follows the classical route through graph 3-colouring. The prover commits to a randomly recoloured 3-colouring, the verifier picks an edge and the prover opens the two endpoint colours. The commitments must hide colours from a quantum verifier (quantum computationally concealing) and must bind a cheating prover absolutely (unconditionally binding). Watrous cites Adcock and Cleve for the fact that quantum one-way permutations give such schemes, and his conclusion asks for good candidate permutations that classical computers can evaluate forward, mentioning a proposal by Moore, Russell and Vazirani based on the hidden subgroup problem.",
        "The 2005 preprint and the journal version differ here. The preprint, at 21 pages, treated graph isomorphism with a lemma borrowed from Marriott and Watrous’s 2005 QMA error-reduction paper, gave the 3-colouring analysis in sketched form, and said a formal quadratic residuosity proof would appear in the final version. The journal version replaces the borrowed lemma with the general Lemmas 8 and 9 and builds every result on them; quadratic residuosity appears there only as a classical example in the introduction.",
      ],
    },
    {
      heading: "Follow-up work that reused or went beyond the lemma",
      body: [
        "The table collects later results whose pages were opened for this summary. They fall into three groups: papers that use the lemma as a component, papers that show its limits, and papers that build different rewinding techniques.",
      ],
      table: {
        caption: "Selected work before and after the paper, as described on the pages opened for this summary",
        headers: ["Year", "Authors", "Result", "Relation to Watrous’s rewinding"],
        rows: [
          ["2004", "Damgård, Fehr, Salvail", "Quantum zero-knowledge proofs and arguments for NP in the common reference string model", "Earlier route that avoids rewinding by assuming a trusted string"],
          ["2005", "Marriott, Watrous", "QMA error reduction without enlarging the witness", "Source of the in-place amplification idea used in the preprint"],
          ["2012", "Unruh", "Quantum proofs of knowledge for NP, given strict soundness and suitable commitments", "Uses Watrous for zero-knowledge; needed new rewinding for extraction"],
          ["2014", "Ambainis, Rosmanis, Unruh", "Relative to an oracle, some classically secure sigma-protocols and Fiat–Shamir proofs are quantum-insecure", "Shows quantum rewinding is not just a missing proof technique"],
          ["2016", "Broadbent, Ji, Song, Watrous", "Zero-knowledge proof systems for every QMA problem", "Uses the quantum-secure 3-colouring proof as a sub-protocol"],
          ["2019", "Bitansky, Shmueli", "Constant-round zero-knowledge arguments for NP secure against quantum attacks", "Non-black-box simulation, avoiding many sequential rounds"],
          ["2021", "Chiesa, Ma, Spooner, Zhandry", "Kilian’s succinct argument is secure against quantum provers", "Rewinding that obtains many accepting transcripts, not a constant number"],
        ],
      },
      after: [
        "Two of these are worth reading alongside the paper. Unruh’s 2012 paper explains clearly why Watrous’s technique is oblivious, meaning it forgets the failed branch, and why extraction cannot be oblivious. Ambainis, Rosmanis and Unruh’s “pick-one trick” shows how a quantum prover can produce one valid answer to any challenge while being unable to produce two, which is exactly what a classical extractor would need. Together they mark the boundary of what the 2009 lemma can do.",
      ],
    },
    {
      heading: "Common misreadings and the questions left open",
      body: [
        "The paper is often cited in a sentence, and a few readings of it go further than it does.",
      ],
      bullets: [
        "“Classical zero-knowledge is automatically post-quantum.” No. The paper proves specific protocols secure and gives a technique that works when the simulator’s success probability is independent of the verifier’s state. The 2014 oracle results show some classically secure proofs fail.",
        "“Watrous showed rewinding works for quantum adversaries.” One kind of rewinding works: oblivious rewinding for simulation. Rewinding that keeps information from two branches, as extraction does, needed later work.",
        "“The parallel GMW protocol is quantum zero-knowledge.” The paper covers sequential repetition and notes that parallel repetition generally loses zero-knowledge.",
        "“All of NP is unconditionally quantum zero-knowledge.” The NP result assumes quantum computationally concealing, unconditionally binding commitments. Graph isomorphism and the QSZK result need no such assumption.",
        "“The procedure is Grover’s algorithm.” It resembles amplitude amplification, as Section 4.1.1 says, but it acts on an unknown input state, keeps its measurements and gives up the quadratic speed-up.",
      ],
      after: [
        "The open questions the paper names are still useful reading. It asks how far the technique reaches among classical zero-knowledge protocols, whether every SZK problem has a classical proof system that is zero-knowledge against quantum verifiers, which concrete functions might serve as quantum one-way permutations, and whether amplitude amplification with a quantum input state is worth studying on its own. Constant-round post-quantum zero-knowledge for NP was later obtained by Bitansky and Shmueli with a different technique; the other questions are not settled by any of the pages opened for this summary.",
      ],
    },
  ],
  refs: [
    {
      title: "Zero-knowledge against quantum attacks (arXiv:quant-ph/0511020)",
      url: "https://arxiv.org/abs/quant-ph/0511020",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: single author John Watrous, one version submitted 3 November 2005, 21 pages, the abstract’s claims about HVQSZK, NP under commitments and earlier restricted models. The full text of this version (arxiv.org/pdf/quant-ph/0511020) was also opened: section list, the four reasons rewinding fails, Lemma 2 credited to Marriott and Watrous, the graph isomorphism simulator with p = 1/2, the announced quadratic residuosity result, the citations of van de Graaf, Damgård–Fehr–Salvail and Kobayashi, and the open problems.",
    },
    {
      title: "Zero-Knowledge Against Quantum Attacks (author’s copy of the journal version)",
      url: "https://cs.uwaterloo.ca/%7ewatrous/Papers/ZeroKnowledgeAgainstQuantum.pdf",
      publisher: "John Watrous, University of Waterloo",
      note: "Opened 30 December 2026. Full text dated 24 April 2008 with corrections 14 April 2009: Lemmas 8 and 9 with their bounds, Figure 3 iteration cap, the 4p(1 − p) and (1 − p)(1 − 2p)²ᵗ formulas, Section 4.1.1 on Grover, Sections 5.1, 5.2 (p₀ = 1/4, q = 1/2), Theorem 13, Section 6.2 with m² rounds, remarks on parallel repetition and the conclusion.",
    },
    {
      title: "Zero-Knowledge against Quantum Attacks, SIAM Journal on Computing",
      url: "https://epubs.siam.org/doi/10.1137/060670997",
      publisher: "Society for Industrial and Applied Mathematics",
      note: "Opened 30 December 2026. Journal page: pages 25–58, received 28 September 2006, accepted 18 June 2007, published online 28 May 2009, keywords and the paraphrased abstract naming graph isomorphism, 3-colouring and QSZK = QSZK_HV.",
    },
    {
      title: "BibTeX record: Watrous, Zero-knowledge against quantum attacks, STOC 2006",
      url: "https://bibtex.github.io/STOC-2006-Watrous.html",
      publisher: "bibtex.github.io (bibliographic record)",
      note: "Opened 30 December 2026. Checked the conference version: Proceedings of the 38th Annual ACM Symposium on Theory of Computing, 2006, pages 296–305, DOI 10.1145/1132516.1132560.",
    },
    {
      title: "Zero-Knowledge Proofs and String Commitments Withstanding Quantum Attacks",
      url: "https://tidsskrift.dk/brics/en/article/view/21834",
      publisher: "BRICS Report Series RS-04-9 (Damgård, Fehr, Salvail)",
      note: "Opened 30 December 2026. Abstract page: 2004 report; rewinding fails against quantum adversaries; computational QZK proofs and perfect QZK arguments for NP in the common reference string model; unconditionally hiding string commitments; non-oblivious verifier QZK in the plain model.",
    },
    {
      title: "Quantum Arthur-Merlin Games (arXiv:cs/0506068)",
      url: "https://arxiv.org/abs/cs/0506068",
      publisher: "arXiv (Marriott, Watrous)",
      note: "Opened 30 December 2026. Abstract page: submitted 15 June 2005; QMA completeness and soundness errors reduced exponentially without increasing Merlin’s message length, the work the preprint’s Lemma 2 comes from.",
    },
    {
      title: "Quantum Proofs of Knowledge (Eurocrypt 2012)",
      url: "https://www.iacr.org/archive/eurocrypt2012/72370136/72370136.pdf",
      publisher: "IACR archive (Dominique Unruh)",
      note: "Opened 30 December 2026. Full text: definition of quantum proofs of knowledge, strict soundness, the canonical extractor that rewinds once, the explanation that Watrous’s rewinding is oblivious and cannot be used for extraction, and the use of Watrous’s results for the zero-knowledge property.",
    },
    {
      title: "Quantum Attacks on Classical Proof Systems (The Hardness of Quantum Rewinding)",
      url: "https://kodu.ut.ee/~unruh/publications/qpok-imposs.html",
      publisher: "Dominique Unruh, University of Tartu (publication page)",
      note: "Opened 30 December 2026. Checked authors Ambainis, Rosmanis and Unruh, venue FOCS 2014, and the summary: oracle-relative quantum attacks on sigma-protocols, Fiat–Shamir and Fischlin’s system, weak computationally binding commitments, the pick-one trick. The arXiv record 1404.6898 (submitted 28 April 2014) was also opened.",
    },
    {
      title: "Zero-knowledge proof systems for QMA (arXiv:1604.02804)",
      url: "https://arxiv.org/pdf/1604.02804",
      publisher: "arXiv (Broadbent, Ji, Song, Watrous)",
      note: "Opened 30 December 2026. Full text of version 1 (April 2016): zero-knowledge proofs for all QMA problems assuming unconditionally binding, quantum computationally concealing commitments; the GMW 3-colouring protocol made quantum-secure by Watrous’s rewinding is used as a sub-protocol.",
    },
    {
      title: "Post-quantum Zero Knowledge in Constant Rounds (arXiv:1912.04769)",
      url: "https://arxiv.org/abs/1912.04769v1",
      publisher: "arXiv (Bitansky, Shmueli)",
      note: "Opened 30 December 2026. Abstract page: submitted 10 December 2019; constant-round zero-knowledge classical argument for NP secure against quantum attacks, assuming quantum fully homomorphic encryption (from LWE); no-cloning non-black-box simulation; corollary for QMA.",
    },
    {
      title: "Post-Quantum Succinct Arguments: Breaking the Quantum Rewinding Barrier (arXiv:2103.08140)",
      url: "https://arxiv.org/abs/2103.08140v1",
      publisher: "arXiv (Chiesa, Ma, Spooner, Zhandry)",
      note: "Opened 30 December 2026. Abstract page: submitted 15 March 2021; Kilian’s four-message succinct argument secure against quantum adversaries with collapsing hash functions; prior techniques limited to a constant number of accepting transcripts.",
    },
    {
      title: "Quantum Proofs (arXiv:1610.01664)",
      url: "https://arxiv.org/pdf/1610.01664",
      publisher: "arXiv; Foundations and Trends in Theoretical Computer Science 11(1–2), 1–215 (Vidick, Watrous)",
      note: "Opened 30 December 2026. Full text of the survey (version submitted 5 October 2016); checked the publication line and the table of contents: Chapter 5 Quantum Zero-Knowledge from page 110, with Section 5.2 Quantum rewinding (page 122) and Section 5.3 Quantum statistical zero knowledge, and the introduction’s remark that no-cloning hinders simulators.",
    },
  ],
};
