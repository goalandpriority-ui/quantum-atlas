import type { DeepProfile } from "../deepTypes";

export const aaronsonPostselectionPp2005Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What the eight pages claim, statement by statement",
      body: [
        "The paper is usually quoted as one equation, PostBQP = PP, but the arXiv full text (8 pages, 34 references) contains seven formal statements, each with conditions that matter when you cite it.",
        "Two definitions do the work. PostBQP (Definition 1) uses a flag qubit that must read 1 with nonzero probability and an answer qubit that, conditioned on the flag, is right with probability at least 2/3. PP is the classical class of languages decided by a randomized polynomial-time machine that is right with probability strictly above 1/2. Nothing in either definition bounds how small the flag probability or the PP margin can be, and that is why the two classes can coincide.",
      ],
      table: {
        caption: "The paper’s formal results as stated in arXiv:quant-ph/0412187 (full text opened 30 December 2026)",
        headers: ["Result", "Statement", "Main ingredient", "What it does not say"],
        rows: [
          ["Proposition 2", "PostBQP ⊆ PP", "Shi’s Hadamard–Toffoli universality; amplitudes as signed sums", "Anything about circuits without postselection"],
          ["Robustness remarks", "Postselecting mid-circuit adds nothing; error 1/3 can be made exponentially small", "Copy flags to ancillas; run many copies and postselect on all flags", "That the flag probability can be made large"],
          ["Proposition 3", "PostBQP is closed under union, intersection, complement and nonadaptive truth-table reductions", "Amplify, run all queries, postselect on every flag, union bound", "Closure under adaptive queries, which the paper says the method cannot give"],
          ["Theorem 4", "PostBQP = PP", "Abrams–Lloyd step, then α|0⟩|ψ⟩ + β|1⟩H|ψ⟩ with β/α = 2^i", "That quantum computers can solve PP problems"],
          ["Corollary", "PP is closed under intersection and BQP truth-table reductions", "Theorem 4 with Proposition 3", "The threshold-circuit results of the original proof"],
          ["Proposition 5", "BQP_nu = PP (invertible non-unitary gates, then renormalize)", "The gate diag(2^(−q(n)), 1) acts as postselection", "That nature allows such gates"],
          ["Theorem 6", "PP ⊆ BQP_p ⊆ PSPACE for constant p ≠ 2; BQP_p = PP for even p ≥ 4", "Hadamards on K fresh qubits on one branch", "What BQP_p equals for odd or non-integer p"],
        ],
      },
    },
    {
      heading: "Proposition 2 by hand: amplitudes as signed path counts",
      body: [
        "The upper bound, PostBQP ⊆ PP, rests on one observation. If a circuit uses only Hadamard and Toffoli gates, which Shi showed is enough for universality, then every final amplitude is a sum over computational paths. Each path picks an output bit at every Hadamard; the Toffolis act as permutations and add nothing. Each path contributes (1/√2)^h with a sign, where h is the number of Hadamards. So an amplitude is (P − N)/2^(h/2), with P and N the numbers of positive and negative paths, and both counts are the kind of quantity a counting machine handles.",
        "Here is a small circuit worked out for this page. Three qubits a, b, c start in |000⟩. Apply H to a and to b, then a Toffoli with controls a and b and target c, then H to a and to b again. There are h = 4 Hadamards, so 2⁴ = 16 paths, each of weight ±1/4. A path is labelled by the values of a and b after the first pair of Hadamards (a₁, b₁) and after the second (a₂, b₂); its sign is (−1)^(a₁a₂ + b₁b₂), and it ends at (a₂, b₂, a₁b₁). Counting paths per output gives the table, which matches a direct matrix calculation.",
      ],
      table: {
        caption: "Path counts for the three-qubit H/Toffoli circuit (computed for this page with exact fractions and checked against the 8 × 8 unitary)",
        headers: ["Output a b c", "Positive paths", "Negative paths", "Amplitude (P − N)/4", "Probability"],
        rows: [
          ["0 0 0", "3", "0", "3/4", "9/16"],
          ["0 0 1", "1", "0", "1/4", "1/16"],
          ["0 1 0", "2", "1", "1/4", "1/16"],
          ["0 1 1", "0", "1", "−1/4", "1/16"],
          ["1 0 0", "2", "1", "1/4", "1/16"],
          ["1 0 1", "0", "1", "−1/4", "1/16"],
          ["1 1 0", "1", "2", "−1/4", "1/16"],
          ["1 1 1", "1", "0", "1/4", "1/16"],
        ],
      },
      after: [
        "Now treat c as the postselection flag, keeping runs where c reads 0, and a as the answer. The flag succeeds with probability 9/16 + 1/16 + 1/16 + 1/16 = 3/4. Among kept runs, a = 1 has total weight S₁ = 1/16 + 1/16 = 2/16 and a = 0 has S₀ = 9/16 + 1/16 = 10/16, so the conditional probability of a = 1 is 2/12 = 1/6. Interference is visible: output 000 gets three paths that agree, while 110 gets three paths of which two cancel one.",
        "A PostBQP machine accepts or rejects according to which of S₁ and S₀ is larger, after amplification. Each S expands into a sum over pairs of paths of products of signs, exponentially many terms, each computable in polynomial time, and Aaronson’s ledger trick, positive terms on one side and negative on the other, puts the sign of S₁ − S₀ in PP. The conditional probability itself never needs to be computed, which is why the flag’s probability can be as small as it likes.",
      ],
    },
    {
      heading: "Worked example: three variables, two answers, seven ratios",
      body: [
        "The lower bound is easiest to follow on a case small enough to compute completely. Take n = 3 Boolean variables, so 2³ = 8 assignments, and two functions: one with s = 3 satisfying assignments and one with s = 5. The PP question is whether s ≥ 4, a majority. These numbers are illustrations chosen for this page; the paper gives only the general argument.",
        "Step 1, the Abrams–Lloyd step. Prepare the uniform superposition over the 8 assignments with f(x) written into an extra qubit, apply Hadamards to the 3 input qubits and keep runs where they all read 0. The extra qubit is then proportional to (2ⁿ − s)|0⟩ + s|1⟩: for s = 3 that is (5, 3)/√34 ≈ (0.857, 0.514), and for s = 5 it is (3, 5)/√34. The kept outcome has probability ((2ⁿ − s)² + s²)/4ⁿ = 34/64 ≈ 0.531 in both cases. Over all s this probability never falls below 1/2 (computed for this page), consistent with the paper’s footnote that this postselection is not really needed.",
        "Step 2, the comparison state. Apply H to |ψ⟩: for s = 3 the result is proportional to 8|0⟩ + 2|1⟩, and for s = 5 to 8|0⟩ − 2|1⟩. The sign of the |1⟩ coefficient, 2ⁿ − 2s, carries the answer, but it is buried in a vector whose other entry is four times larger. Prepare α|0⟩|ψ⟩ + β|1⟩H|ψ⟩ and keep runs where the second qubit reads 1. The first qubit is left proportional to αs|0⟩ + β(2ⁿ − 2s)/√2 |1⟩, that is 3α|0⟩ + √2β|1⟩ for s = 3 and 5α|0⟩ − √2β|1⟩ for s = 5.",
        "Step 3, scan the ratios and measure in the |±⟩ basis. For s = 3 the two coefficients are equal when β/α = 3/√2 ≈ 2.12, so i = 1 (β/α = 2) lands almost on |+⟩: the probability of reading + is 0.9991. For s = 5 the second coefficient is negative for every i, the state lives in the quadrant opposite |+⟩, and the probability of + never reaches 1/2; its largest value, at i = −3, is 0.4647. The table gives every case.",
      ],
      table: {
        caption: "Probability of postselection and of reading + for each ratio β/α = 2^i, n = 3 (computed for this page)",
        headers: ["i", "β/α", "s = 3: P(post)", "s = 3: P(+)", "s = 5: P(post)", "s = 5: P(+)"],
        rows: [
          ["−3", "1/8", "0.2615", "0.5587", "0.7249", "0.4647"],
          ["−2", "1/4", "0.2526", "0.6162", "0.6955", "0.4296"],
          ["−1", "1/2", "0.2235", "0.7233", "0.6000", "0.3614"],
          ["0", "1", "0.1618", "0.8857", "0.3971", "0.2381"],
          ["+1", "2", "0.1000", "0.9991", "0.1941", "0.0715"],
          ["+2", "4", "0.0709", "0.9139", "0.0986", "0.0038"],
          ["+3", "8", "0.0620", "0.7477", "0.0692", "0.1303"],
        ],
      },
      code: {
        caption: "The n = 3 example, reproducing the table. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)",
          "plus = np.array([1, 1]) / np.sqrt(2)",
          "n = 3",
          "for s in (3, 5):                      # satisfying assignments out of 2^n = 8",
          "    psi = np.array([2**n - s, s], float)",
          "    psi /= np.linalg.norm(psi)        # after the Abrams-Lloyd step",
          "    Hpsi = H @ psi",
          "    best = 0.0",
          "    for i in range(-n, n + 1):",
          "        a = 1 / np.sqrt(1 + 4.0**i)   # alpha, with beta/alpha = 2^i",
          "        b = 2.0**i * a",
          "        kept = np.array([a * psi[1], b * Hpsi[1]])  # second qubit reads 1",
          "        p_post = kept @ kept",
          "        phi = kept / np.sqrt(p_post)",
          "        p_plus = (plus @ phi) ** 2",
          "        best = max(best, p_plus)",
          "        print(f\"s={s} i={i:+d} P(post)={p_post:.4f} P(+)={p_plus:.4f}\")",
          "    print(f\"s={s}: largest P(+) = {best:.4f}\")",
        ],
      },
      after: [
        "Output: the 14 rows of the table above, then “s=3: largest P(+) = 0.9991” and “s=5: largest P(+) = 0.4647”. A full simulation of the four-qubit Abrams–Lloyd step gives the same state (0.857, 0.514) for s = 3.",
        "The paper’s general bound explains the numbers. In the minority case the ratio (2ⁿ − 2s)/(√2 s) lies between 2^(−n) and 2ⁿ, so one power of two puts the qubit’s angle within a factor √2 of the diagonal, and the worst such angle still has overlap (1 + √2)/√6 ≈ 0.9856 with |+⟩, a probability of 0.9714. In the majority case the overlap is at most 1/√2, a probability of 1/2. The gap between 0.9714 and 0.5 is constant, which is what makes repetition work.",
      ],
    },
    {
      heading: "Where the exponential cost hides",
      body: [
        "The n = 3 example makes postselection look cheap, with probability 0.1 at the useful ratio, but that is an artefact of small n. The hard instances are those with s just below 2^(n−1), where 2ⁿ − 2s is a tiny number next to s. To balance the two coefficients, β must be roughly 2ⁿ times α, and then almost all of the state’s weight sits on a branch the second postselection throws away.",
        "The table follows the borderline case s = 2^(n−1) − 1, where the answer is “minority” by a single assignment, at the best ratio for each n. The probability of reading + settles at the paper’s guaranteed 0.9714, while the postselection probability falls by a factor of about 4 with every extra variable, approaching 3 × 4^(−(n−1)) as n grows (1.1 × 10⁻¹¹ at n = 20 either way).",
      ],
      table: {
        caption: "Borderline instances s = 2^(n−1) − 1 at the best ratio β/α = 2^i (computed for this page; repetition count n(2n + 1) from the paper)",
        headers: ["n", "Best i", "P(+)", "P(second postselection)", "Average runs per kept run", "Runs n(2n + 1) in the protocol"],
        rows: [
          ["3", "1", "0.9991", "1.0 × 10⁻¹", "10", "21"],
          ["10", "8", "0.9717", "1.1 × 10⁻⁵", "8.8 × 10⁴", "210"],
          ["20", "18", "0.9714", "1.1 × 10⁻¹¹", "9.2 × 10¹⁰", "820"],
          ["30", "29", "0.9714", "5.2 × 10⁻¹⁸", "1.9 × 10¹⁷", "1,830"],
          ["40", "39", "0.9714", "5.0 × 10⁻²⁴", "2.0 × 10²³", "3,240"],
        ],
      },
      after: [
        "The last two columns show the trick of the definition. The protocol needs only a few thousand postselected runs, a polynomial number, but each of them would cost on the order of 4ⁿ physical runs if postselection had to be done by repetition. At n = 40 a single kept run would need about 2 × 10²³ attempts. PostBQP counts the 3,240; summing 40/P(post) over all 81 ratios, physics would count about 2.5 × 10²⁵ attempts (computed for this page).",
        "The paper says only that the repetitions distinguish the cases with exponentially small error. For a concrete picture, take n = 10 and a rule chosen for this page: run m times for each of the 21 ratios and answer “minority” if some ratio gives + in at least 3/4 of its runs. With m = 40 (840 runs), a minority instance is missed with probability about 1.1 × 10⁻⁸ and a majority instance passes by mistake with probability at most about 0.023; with m = 80 these fall to about 7.6 × 10⁻¹⁵ and 9.0 × 10⁻⁵. The false-pass figure uses the worst case P(+) = 1/2 for all 21 ratios, so it is a bound, not an estimate.",
      ],
    },
    {
      heading: "Amplification and closure: the short route to Beigel–Reingold–Spielman",
      body: [
        "Proposition 3’s proof needs one property that postselected classes have and PP does not obviously have: error can be pushed down by repetition without disturbing the postselection. Run k independent copies of a PostBQP circuit, postselect on all k flags at once (an AND of the flags is itself one flag), and take the majority answer. Conditioned on the joint flag, the copies are independent, so the error falls like a binomial tail. The table gives exact values for an error of 1/3 per copy, computed for this page.",
      ],
      table: {
        caption: "Error of the majority vote over k postselected copies, each wrong with probability 1/3 (computed for this page)",
        headers: ["Copies k", "Error of majority", "Comment"],
        rows: [
          ["1", "0.333", "Definition 1’s bound"],
          ["5", "0.210", "Small odd k helps slowly"],
          ["11", "0.122", ""],
          ["21", "0.0557", ""],
          ["41", "0.0135", ""],
          ["101", "2.7 × 10⁻⁴", "Error falls exponentially in k"],
        ],
      },
      after: [
        "Intersection is then immediate. For two languages, amplify each computation to error 1/20, run both, postselect on both flags and accept if both accept: the union bound gives total error at most 1/10. For p(n) nonadaptive queries, amplify each to 1/(10p(n)), and the union bound again gives 1/10 whatever p(n) is: 10 queries at error 0.01 each, or 100 at 0.001. Complement is free because PostBQP’s definition is symmetric. Since PostBQP = PP, all of this transfers to PP.",
        "The original proofs took a different road: Beigel, Reingold and Spielman’s techniques also yield results on threshold circuits, and Fortnow and Reingold replace the sign function with rational approximations. The quantum proof reaches the same complexity statements without rational functions, but it does not touch the circuit results.",
        "The paper is explicit about where the method stops. If the queries are adaptive, the second question depends on the first answer; even after amplification the first computation has a small nonzero error, and a later postselection, which may condition on an event of tiny probability, can magnify that error until it dominates. Whether one quantum query asking many PostBQP questions stays in PostBQP is the paper’s first open problem.",
      ],
    },
    {
      heading: "Fantasy physics: non-unitary gates and a |ψ|^p measurement rule",
      body: [
        "Section 4 asks whether theories near quantum mechanics would be absurdly powerful. Abrams and Lloyd had argued in 1998 that nonlinear evolution would solve NP-complete and #P problems in polynomial time. Aaronson’s two variants are milder: keep linearity but drop unitarity, or keep unitarity but change the measurement rule.",
        "For linear non-unitary gates with renormalization before measurement (BQP_nu), postselection becomes a gate. Suppose the flag reads 1 with probability 10⁻⁶. Apply diag(2^(−q), 1) to the flag qubit and renormalize: with q = 10 the flag now reads 1 with probability about 0.51, and with q = 20 about 0.999999 (computed for this page). A polynomial q is enough to boost any flag whose probability is at least 2^(−poly(n)), which is all that PostBQP needs, so BQP_nu contains PP, and Proposition 5 shows equality.",
        "For the |ψ|^p rule, the effect comes from Hadamards that would be harmless in ordinary quantum mechanics. Apply H to K fresh qubits, controlled on one branch. That branch’s amplitude splits into 2^K pieces, each smaller by 2^(−K/2). Under the |ψ|² rule its total weight is unchanged. Under the |ψ|^p rule its weight is multiplied by 2^K × 2^(−Kp/2) = 2^(K(1 − p/2)). The paper chooses K = 2q/(2 − p) on accepting branches when p < 2, or K = 2q/(p − 2) on rejecting branches when p > 2, to gain or lose a factor 2^q.",
      ],
      table: {
        caption: "Fresh qubits needed to change a branch’s weight by a factor 2¹⁰ under the |ψ|^p rule (q = 10; formulas from Theorem 6, values computed for this page)",
        headers: ["p", "Which branch gets the Hadamards", "K", "Weight factor 2^(K(1 − p/2))"],
        rows: [
          ["1", "Accepting (p < 2)", "20", "2¹⁰ = 1,024"],
          ["1.5", "Accepting (p < 2)", "40", "2¹⁰ = 1,024"],
          ["2", "Any", "No finite K works", "1 for every K"],
          ["3", "Rejecting (p > 2)", "20", "2⁻¹⁰ ≈ 9.8 × 10⁻⁴"],
          ["4", "Rejecting (p > 2)", "10", "2⁻¹⁰ ≈ 9.8 × 10⁻⁴"],
        ],
      },
      after: [
        "A two-line check for p = 4: start from 0.6|accept⟩ + 0.8|reject⟩. Under the |ψ|⁴ rule the accept probability is 0.6⁴/(0.6⁴ + 0.8⁴) ≈ 0.240. Apply H to K = 2 fresh qubits on the reject branch only: that branch becomes four pieces of amplitude 0.4 each, total weight 4 × 0.4⁴ = 0.1024 instead of 0.4096, and the accept probability rises to about 0.559. Nothing in the state was measured or discarded; the change of measurement rule did the postselecting.",
        "Aaronson notes that Theorem 4’s comparison step survives the new rule because |αβ|^p = |α|^p|β|^p. Equality with PP is proved only for even p, where (Σ amplitudes)^p expands into a sum of products that a PP machine can compare; for other p the paper reports that a Taylor-series approach converged too slowly.",
      ],
    },
    {
      heading: "How a theorem about fantasy computers became a tool for real experiments",
      body: [
        "The step from PostBQP = PP to evidence about real devices is a contrapositive. If a classical algorithm could sample exactly from a quantum circuit’s output, a classical machine with postselection could run the same postselection argument, so BPP_path would contain everything the postselected quantum circuits decide. If those circuits reach PostBQP, that would give BPP_path = PP. Morimae, Fujii and Fitzsimons spell out the last step: with postselected classical computation equal to PP, the chain Δ₃ ⊇ P^PP ⊇ PH (the second inclusion is Toda’s theorem) would put the whole polynomial hierarchy inside its third level Δ₃, a collapse that complexity theorists regard as very unlikely.",
        "Each follow-up in the table had to show that its restricted model still reaches PostBQP when postselection is allowed. That is the hard part of each paper; the use of Aaronson’s theorem is then one line.",
      ],
      table: {
        caption: "Follow-ups that use PostBQP = PP, from the pages opened for this summary (each paper’s own statements)",
        headers: ["Year", "Authors", "Model", "Postselection result", "Conclusion"],
        rows: [
          ["2010 preprint (2011 journal)", "Bremner, Jozsa, Shepherd", "IQP: commuting gates only", "post-IQP = PP", "Classical sampling within 41% multiplicative error would collapse PH to its third level"],
          ["2010 preprint", "Aaronson, Arkhipov", "Linear optics (boson sampling)", "Postselected linear optics is universal for PostBQP, via Knill–Laflamme–Milburn", "Exact classical sampling would give P^#P = BPP^NP and collapse PH"],
          ["2009 preprint (2015 journal)", "Kuperberg", "Jones polynomial of links", "Universality plus PostBQP = PP", "Value-dependent approximation at non-lattice roots of unity is #P-hard"],
          ["2013 preprint (2014 journal)", "Morimae, Fujii, Fitzsimons", "One clean qubit, k measured outputs", "post-DQC1 with n + 1 outputs = PostBQP", "k ≥ 3 not classically simulable within multiplicative error below √2 unless PH collapses"],
          ["2016 preprint", "L. Chen", "Query algorithms with postselection", "Postselected algorithms cannot answer adaptive queries to hard functions", "New proof that P^NP ⊄ PP relative to an oracle; new P^SZK ⊄ PP oracle separation"],
        ],
      },
      after: [
        "The experimental line runs through random circuit sampling. Arute and coauthors reported in Nature in 2019 that their 53-qubit processor sampled one circuit instance a million times in about 200 seconds, and estimated that a state-of-the-art supercomputer would need about 10,000 years for the equivalent task. Both figures are the authors’ reported values; the classical time is their benchmark estimate, not a proven lower bound, and the hardness of random circuit sampling under realistic noise is not settled by any postselection argument.",
        "Hangleiter and Eisert’s review in Reviews of Modern Physics (2023) is the place to see how far the programme has gone: it covers complexity foundations, verification, experiments on superconducting and photonic hardware, and classical simulation methods, and calls quantum random sampling the leading proposal for showing a computational advantage. QuantumAtlas’s summaries of the Bremner–Jozsa–Shepherd, Aaronson–Arkhipov and Google papers work through their own examples.",
      ],
    },
    {
      heading: "Misreadings, open problems and what has not been shown",
      body: [
        "The equality is easy to state and easy to over-read. These are the readings the paper does not support, with the reason in each case, followed by what it leaves open.",
      ],
      bullets: [
        "“Quantum computers can solve PP-complete problems.” The theorem is about postselected machines. For ordinary quantum computers only BQP ⊆ PP is known.",
        "“Postselection is a cheap lab trick, so PostBQP is practical.” Discarding failed runs is fine when they are a constant fraction; the proof needs events whose probability falls like 4^(−n), as the borderline table on this page shows.",
        "“The quantum proof makes the classical proof obsolete.” It recovers the closure statements, but not the threshold-circuit consequences of the Beigel–Reingold–Spielman techniques, and its PostBQP ⊆ PP half is itself a classical counting argument.",
        "“PostBQP = PP shows quantum supremacy.” It shows nothing about devices. Sampling arguments built on it are conditional on the polynomial hierarchy not collapsing, and cover exact or multiplicative-error sampling, not the total-variation error that real experiments have.",
        "“The paper proves nature is unitary.” Section 4 shows that some modified theories would be computationally extravagant, which Aaronson offers as an argument, not a proof, about why quantum mechanics has its form.",
        "Assumed, not shown: that BPP_path differs from PP. Every sampling-hardness argument in the follow-up table depends on it, through the non-collapse of the polynomial hierarchy.",
        "Open: does one quantum query to many PostBQP questions stay in PostBQP (the paper’s first open problem, blocked by uncomputing garbage)?",
        "Open: what does BQP_p equal for odd or non-integer p ≠ 2, beyond PP ⊆ BQP_p ⊆ PSPACE?",
        "Partly answered: Aaronson asked whether his method could give a simple quantum proof of Beigel’s oracle separation of P^NP from PP. Chen’s 2016 paper gives a new proof of that separation by bounding what postselected algorithms can do with adaptive queries.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Computing, Postselection, and Probabilistic Polynomial-Time (abstract page)",
      url: "https://arxiv.org/abs/quant-ph/0412187",
      publisher: "arXiv:quant-ph/0412187",
      note: "Opened 30 December 2026. Checked the title, the single author Scott Aaronson, the subjects quant-ph and cs.CC, the single version submitted 23 December 2004, and the abstract’s claims: postselected quantum computation equals PP, simple changes to the axioms of quantum mechanics would allow PP-complete problems to be solved efficiently, and a simpler proof of the Beigel–Reingold–Spielman and Fortnow–Reingold closure results.",
    },
    {
      title: "Quantum Computing, Postselection, and Probabilistic Polynomial-Time (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0412187",
      publisher: "arXiv:quant-ph/0412187",
      note: "Opened 30 December 2026. Full text: checked the Institute for Advanced Study affiliation, 8 pages and 34 references, Definition 1, Propositions 2, 3 and 5, Theorem 4 with the state (2ⁿ − s)|0⟩ + s|1⟩, the ratios β/α = 2^i for i from −n to n, the bounds (1 + √2)/√6 and 1/√2, the n(2n + 1) repetitions and the footnote on the first postselection, Theorem 6 with K = 2q/(2 − p) and 2q/(p − 2), the related-work classes, and the three open problems.",
    },
    {
      title: "Adaptivity vs Postselection (L. Chen), including the bibliography entry for Aaronson’s paper",
      url: "https://arxiv.org/pdf/1606.04016",
      publisher: "arXiv:1606.04016",
      note: "Opened 30 December 2026. Full text and abstract page: checked submission on 13 June 2016 and version 2 of 14 October 2016, Theorems 1.4 and 1.5 on postselected algorithms and adaptive queries, the new proof that P^NP ⊄ PP relative to an oracle and the new P^SZK ⊄ PP separation, the use of PostBQP = PP as Theorem 2.4, and the bibliography entry giving Proceedings of the Royal Society A, volume 461, pages 3473–3482, 2005.",
    },
    {
      title: "PP is closed under intersection (R. Beigel, N. Reingold, D. Spielman)",
      url: "https://cis.temple.edu/~beigel/papers/brs-pp-jcss.html",
      publisher: "Richard Beigel, Temple University",
      note: "Opened 30 December 2026. Checked the authors and title and the abstract: it answers Gill’s question on closure under intersection, gives closure under a range of polynomial-time truth-table reductions and collapses of query hierarchies over PP, and applies the techniques to threshold circuits, including lower bounds on threshold gates for parity.",
    },
    {
      title: "PP is Closed Under Truth-Table Reductions (L. Fortnow, N. Reingold)",
      url: "https://lance.fortnow.com/papers/files/pptt.pdf",
      publisher: "Lance Fortnow",
      note: "Opened 30 December 2026. Full text: checked the University of Chicago and Yale affiliations, the main theorem that PP is closed under polynomial-time truth-table reductions, extending Beigel, Reingold and Spielman, and the method of replacing the sign function with rational approximations so that the reduction becomes a gap-style function.",
    },
    {
      title: "Nonlinear quantum mechanics implies polynomial-time solution for NP-complete and #P problems (D. S. Abrams, S. Lloyd)",
      url: "https://arxiv.org/abs/quant-ph/9801041",
      publisher: "arXiv:quant-ph/9801041; DOI 10.1103/PhysRevLett.81.3992",
      note: "Opened 30 December 2026. Abstract page: checked the authors, submission on 21 January 1998, the DOI pointing to Physical Review Letters, and the claims that small nonlinearities would allow polynomial-time solution of NP-complete and #P oracle problems, illustrated with the Weinberg model.",
    },
    {
      title: "Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy (M. J. Bremner, R. Jozsa, D. J. Shepherd)",
      url: "https://arxiv.org/abs/1005.1407",
      publisher: "arXiv:1005.1407; DOI 10.1098/rspa.2010.0301",
      note: "Opened 30 December 2026. Abstract page: checked the authors, submission on 9 May 2010, the DOI, and the claims that post-IQP equals PP, that classical sampling of IQP outputs with up to 41% multiplicative error would collapse the polynomial hierarchy to its third level, and that O(log n) measured lines allow efficient classical sampling.",
    },
    {
      title: "The Computational Complexity of Linear Optics (S. Aaronson, A. Arkhipov)",
      url: "https://arxiv.org/pdf/1011.3245",
      publisher: "arXiv:1011.3245",
      note: "Opened 30 December 2026. Full text (first 100,000 characters): checked submission on 14 November 2010, the statement that exact boson sampling is classically hard unless P^#P = BPP^NP, the extension of Knill–Laflamme–Milburn to show postselected linear optics is universal for PostBQP, the chain BPP_path = PostBPP = PostBQP = PP, and the sentence that the second proof was inspired by Bremner, Jozsa and Shepherd.",
    },
    {
      title: "How hard is it to approximate the Jones polynomial? (G. Kuperberg)",
      url: "https://arxiv.org/abs/0908.0512",
      publisher: "arXiv:0908.0512; Theory of Computing 11 (2015) 183–219",
      note: "Opened 30 December 2026. Abstract page: checked the UC Davis author, submission on 4 August 2009 and revision of 27 October 2014, the journal reference, the claim that value-dependent approximation at non-lattice roots of unity is #P-hard, and that the result follows from universality together with PostBQP = PP.",
    },
    {
      title: "On the hardness of classically simulating the one clean qubit model (T. Morimae, K. Fujii, J. F. Fitzsimons)",
      url: "https://arxiv.org/pdf/1312.2496",
      publisher: "arXiv:1312.2496; DOI 10.1103/PhysRevLett.112.130502",
      note: "Opened 30 December 2026. Full text and abstract page: checked submission on 9 December 2013 and version of 2 April 2014, the definition of DQC1_k, the result for k ≥ 3, the use of post-BQP = PP, the multiplicative-error condition 1 ≤ c < √2, post-DQC1 with n + 1 outputs equal to post-BQP, and the collapse argument via Δ₃ ⊇ P^PP ⊇ PH.",
    },
    {
      title: "Quantum supremacy using a programmable superconducting processor (F. Arute et al.)",
      url: "https://authors.library.caltech.edu/99516",
      publisher: "CaltechAUTHORS; Nature 574, 505–510 (2019)",
      note: "Opened 30 December 2026. Repository record: checked the journal citation Nature 574, issue 7779, pages 505–510, publication on 23 October 2019, DOI 10.1038/s41586-019-1666-5, and the abstract’s reported values: 53 qubits, a 2⁵³-dimensional state space, about 200 seconds to sample one circuit instance a million times, and the authors’ estimate of about 10,000 years on a state-of-the-art supercomputer.",
    },
    {
      title: "Computational advantage of quantum random sampling (D. Hangleiter, J. Eisert)",
      url: "https://arxiv.org/abs/2206.04079",
      publisher: "arXiv:2206.04079; Reviews of Modern Physics 95, 035001 (2023)",
      note: "Opened 30 December 2026. Abstract page: checked the authors, submission on 8 June 2022 and version 4 of 10 March 2023, the journal reference and DOI 10.1103/RevModPhys.95.035001, and the scope: complexity theory and verification of quantum random sampling, superconducting and photonic experiments, classical simulation, open questions, and its description as the leading proposal for a quantum computational advantage.",
    },
  ],
};
