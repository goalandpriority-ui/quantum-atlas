import type { DeepProfile } from "../deepTypes";

export const yamakawaZhandryVerifiableAdvantage2022Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The four headline statements, and the oracle model each one lives in",
      body: [
        "The paper states its results informally in Section 1.1 and formally later, and each one is relative to a random oracle. Corollary 1.3 is the complexity statement: there is an NP search problem that a quantum polynomial-time machine solves and a classical probabilistic polynomial-time machine does not. Theorem 1.2 is the same fact written as a protocol: a non-interactive proof of quantumness whose soundness holds against classical adversaries with unlimited computing power that make polynomially many queries. Theorem 6.1 is the formal version, a keyless proof of quantumness that is sound in the classical random oracle model.",
        "Two models recur. In the classical random oracle model (CROM) an attacker asks for O(x) one input at a time. In the quantum random oracle model (QROM) the attacker may query a superposition of inputs, which is what a quantum computer running a hash function in its own circuit can do. A separation between the two is the cryptographic face of the complexity result: anything secure in the CROM but broken in the QROM shows that classical-query security proofs do not carry over to quantum attackers.",
        "Theorem 1.4 and Section 7 give three such separations, and Section 7.4 explains a fourth that the method does not reach. Theorem 1.5 adds certified randomness, but only under the Aaronson–Ambainis conjecture, called Conjecture 1.1 in the paper. The table lists them in the paper’s own numbering.",
      ],
      table: {
        caption: "Results of Yamakawa and Zhandry by theorem number, from the arXiv full text, version 3. Every row is relative to a random oracle.",
        headers: ["Statement", "Secure against classical-query attackers", "Against quantum attackers", "Extra assumption"],
        rows: [
          ["Corollary 1.3, Theorem 6.1: search problem and proof of quantumness", "No classical solver with polynomially many queries", "Solved in quantum polynomial time", "None"],
          ["Theorem 7.6: compressing hash family", "Collision-resistant in the CROM", "Not even one-way in the QROM", "None"],
          ["Theorem 7.7: public-key encryption", "IND-CCA secure in the CROM", "Not IND-CPA secure in the QROM", "None"],
          ["Theorem 7.8: digital signatures", "EUF-CMA secure in the CROM", "Not EUF-NMA secure in the QROM", "None"],
          ["Section 7.4: pseudorandom generators", "No separation obtained", "Authors conjecture CROM and QROM security are equivalent", "Later proved by Katz and Sela, per a v3 footnote"],
          ["Theorem 1.5, Section 8: certified randomness", "One or two messages", "Honest quantum prover succeeds", "Aaronson–Ambainis conjecture"],
        ],
      },
      after: [
        "The word unconditional in the paper therefore has a narrow meaning. It says no complexity assumption such as the hardness of learning with errors is used. It does not say the result holds without the random oracle.",
      ],
    },
    {
      heading: "A codeword whose every symbol hashes to zero: sizing the haystack",
      body: [
        "Lemma 4.2 asks for a code with at least 2^(n+λ) codewords of length n. Each codeword is a solution only if all n of its symbols hash to 0. For a random oracle with one output bit per symbol that happens with probability 2^(−n), so the expected number of solutions is at least 2^(n+λ) × 2^(−n) = 2^λ. At the illustrative choice n = λ = 128, computed for this page, that is at least 3.4 × 10^38 solutions. Solutions are plentiful; the difficulty is purely in finding one.",
        "The obvious classical strategy picks a random codeword and checks it with n queries. It needs about 2^n tries, so at n = 128 roughly 3.4 × 10^38 tries and 4.4 × 10^40 queries, again computed for this page. A cleverer solver queries many symbols first and then looks for a codeword that uses only symbols already known to hash to 0. List recoverability is what defeats it. If the solver has a list of at most ℓ = 2λ^c known-good symbols at each position, at most L = 2^(Õ(λ^c′)) codewords agree with those lists on a (1 − ζ) fraction of positions, with ζ a positive constant. Every such codeword still has at least ⌊ζn⌋ positions whose symbols were never checked, and each of those hashes to 0 with probability 1/2.",
        "The union bound then reads L × 2^(−Ω(λ)). Because c′ < 1, the list size L grows more slowly than 2^λ, and the product stays exponentially small. Section 1.3 sketches this argument and states that it extends to adaptive queries; the formal version is Claim 6.4 and Lemma 6.9. The paper fixes c and c′ only as constants between 0 and 1, so no concrete query budget for a real security level can be read off.",
      ],
    },
    {
      heading: "Worked example: a parity code over 8-symbol positions, traced step by step",
      body: [
        "The real construction uses folded Reed–Solomon codes over enormous alphabets, so this page traces a toy that keeps the shape of the algorithm and nothing else. Each position holds one of 8 symbols, written as 3-bit strings 0 to 7, and addition is bitwise XOR, so the Fourier transform is the Walsh–Hadamard transform. The code C is the parity code: n symbols whose XOR is 0. Its dual code under the bitwise dot product is the repetition code, the 8 words (u, u, …, u). The oracle is four 8-entry bit tables taken from the first byte of SHA-256 of a fixed label, one per position. All numbers here are illustrations computed for this page, and a classical computer finds solutions to this toy instantly.",
        "Step 1, the oracle. With n = 4 the 0-sets are {2, 3, 4} at position 1, {0, 1, 2, 3, 4, 6} at position 2, {0, 4, 5, 7} at position 3 and {1, 3, 4, 5, 6, 7} at position 4. Of the 512 codewords, 54 have every symbol in its 0-set, so a random codeword is a solution with probability 54/512 = 0.1055.",
        "Step 2, the position states. The algorithm prepares an equal superposition over each 0-set by querying the oracle on all 8 symbols at once, measuring the answer bit and restarting on a 1. Position 1 succeeds with probability 3/8, so it needs 8/3 tries on average; over the four positions the expected total is 8/3 + 8/6 + 8/4 + 8/6 = 7.33 oracle queries.",
        "Step 3, the Fourier side of position 1. The amplitude at frequency u is (1/√24) times the sum of (−1)^(u·x) over x in {2, 3, 4}. At u = 0 every sign is +1, so the sum is 3 and the weight is 9/24 = 0.375, the share of the alphabet in the 0-set. At u = 6, binary 110, each of 010, 011 and 100 has odd overlap with 110, so the sum is −3 and the weight is again 0.375. Every other u gives a sum of ±1 and a weight of 1/24 = 0.0417. This is the error distribution at position 1: the error is 0 with probability 0.375, and the junk is not spread evenly.",
        "Step 4, the other positions. The error is 0 with probability 0.75, 0.5 and 0.75 at positions 2, 3 and 4, so on average 2.375 of the four copies of the dual symbol arrive clean, and the chance that none does is 0.625 × 0.25 × 0.5 × 0.25 = 0.0195.",
        "Step 5, decoding. The register holds d + e = (u ⊕ e₁, u ⊕ e₂, u ⊕ e₃, u ⊕ e₄). A dual codeword repeats one symbol, so the decoder takes a plurality vote, breaking ties towards the smaller symbol. The vote is right whenever the clean copies outnumber every coincidence among the corrupted ones, which the exact simulation finds happens with probability 0.8406.",
        "Step 6, the output. Subtracting the decoded word, applying the inverse transform and measuring gives a solution with probability 0.7396, about 7 times the random-codeword rate. The table repeats the simulation for 5 and 6 positions with the same kind of oracle.",
      ],
      table: {
        caption: "Exact state-vector simulation of the parity-code toy, computed for this page and run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        headers: ["Positions n", "Codewords", "Solutions", "Random codeword is a solution", "Plurality vote correct", "Output is a solution", "Ratio"],
        rows: [
          ["4", "512", "54", "0.1055", "0.8406", "0.7396", "7.0"],
          ["5", "4,096", "164", "0.0400", "0.8295", "0.7169", "17.9"],
          ["6", "32,768", "488", "0.0149", "0.8431", "0.7324", "49.2"],
        ],
      },
      after: [
        "The pattern is the paper’s idea in miniature. Adding a position halves, roughly, the chance that a random codeword works, while the quantum output stays near 0.73 because the dual decoder sees one more copy of the same symbol. The output falls short of 1 for two reasons the paper must deal with: the decoder fails on about 16 per cent of the weight, and, as Lemma 5.1 warns, a small decoding failure is magnified when the state is transformed back. In the real construction both effects are pushed down to 2^(−Ω(λ)) by the choice of code and alphabet.",
      ],
    },
    {
      heading: "Why the alphabet is exponentially large and the rate above 5/6",
      body: [
        "Step 3 of the toy showed position 1’s junk sitting on a single wrong value with weight 0.375. A decoder can be fooled by junk that piles up like that. Lemma 4.2 asks for noise that is 0 with probability 1/2 and otherwise uniform over the nonzero symbols, and a random 0-set gets close to that only when the alphabet is large. The listing below measures this for one random 0-set at four alphabet sizes. The weight at frequency 0 stays near one half, while the largest other weight falls from 0.225 at 8 symbols to 0.00014 at 65,536. The paper’s alphabet has 2^(λ^Θ(1)) symbols, far beyond anything a listing can enumerate.",
        "The rate condition comes from the decoder. Section 4.3.2 uses a list decoder for the dual code in the style of Guruswami and Sudan and accepts the unique candidate within Hamming distance (1/2 + ε)N of the received word. The paper’s example choice is ε = −1/4 + 3α/10. That expression is positive exactly when α > 5/6, which is one way to see where the bound comes from: at α = 5/6 it is 0, at α = 0.9 it is 0.02 and at α = 1 it would be 0.05, all below the paper’s condition ε < 0.09. These values are computed for this page from the paper’s formula. The algorithm page on this site tabulates the list decoder’s radius at several rates, so it is not repeated here.",
      ],
      code: {
        caption: "Spread of the Fourier junk for random 0-sets. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: weights: [0.375 0.0417 0.0417 0.0417 0.0417 0.0417 0.375 0.0417], then for 8, 64, 1,024 and 65,536 symbols weight at 0 = 0.6250, 0.4219, 0.4648, 0.5007 and largest other = 0.22500, 0.09780, 0.00473, 0.00014.",
        lines: [
          "import numpy as np",
          "def wht(v):                       # unitary Walsh-Hadamard transform, len(v) = 2^t",
          "    v, h = v.astype(float).copy(), 1",
          "    while h < len(v):",
          "        for i in range(0, len(v), 2 * h):",
          "            a, b = v[i:i + h].copy(), v[i + h:i + 2 * h].copy()",
          "            v[i:i + h], v[i + h:i + 2 * h] = a + b, a - b",
          "        h *= 2",
          "    return v / np.sqrt(len(v))",
          "O1 = np.array([1, 1, 0, 0, 0, 1, 1, 1])        # toy oracle at position 1: 0-set {2, 3, 4}",
          "tau = (O1 == 0) / np.sqrt(np.sum(O1 == 0))",
          "print(\"weights:\", np.round(wht(tau) ** 2, 4))",
          "for t in (3, 6, 10, 16):",
          "    b = np.random.default_rng(0).integers(0, 2, 2 ** t)",
          "    w = wht((b == 0) / np.sqrt(np.sum(b == 0))) ** 2",
          "    print(f\"|Sigma| = {2**t:6d}: weight at 0 = {w[0]:.4f}, largest other = {w[1:].max():.5f}\")",
        ],
      },
      after: [
        "The check script for this page also verifies the identity behind the whole method on a 64-entry example: the Walsh–Hadamard transform of a point-by-point product equals the convolution of the two transforms divided by 8, to within 1.3 × 10^(−15).",
      ],
    },
    {
      heading: "One message for uniform provers, a salt for non-uniform ones",
      body: [
        "A uniform prover is one fixed algorithm that must work for every security level. A non-uniform prover may carry advice, a string prepared in advance for each input size, which models an attacker who did a large precomputation. Section 1.1 points out that no single fixed instance can resist such an attacker, because the advice could just be a solution. A non-interactive proof is therefore impossible against non-uniform provers, and the best possible is two messages: the verifier sends fresh random coins, and the prover answers.",
        "The authors use salting, a technique from earlier random-oracle work they cite as CDGS18 and CGLQ20: the verifier’s random salt changes which oracle the instance uses, so precomputed answers for one salt do not help with another. An illustration computed for this page shows the scale. Suppose a solution takes 200,000 bits to write down and the attacker stores a full terabyte, 8 × 10^12 bits, of solutions. That is 4 × 10^7 solutions. Against 2^128 possible salts the attacker covers a fraction of about 1.2 × 10^(−31). Storing solutions is only the simplest strategy; the paper’s proof covers any advice of bounded size, and these numbers are chosen for illustration.",
        "The verifier’s message is public coins, so anyone who sees the transcript can check it later. This is the feature the earlier lattice-based tests lacked. The table compares the paper with the interactive test it is usually set against.",
      ],
      table: {
        caption: "Proofs of quantumness compared, from the abstract and full-text pages opened for this page.",
        headers: ["Protocol", "Hardness basis", "Messages", "Who can verify", "Main caveat"],
        rows: [
          ["Brakerski, Christiano, Mahadev, Vazirani, Vidick (2018)", "Learning with errors, trapdoor claw-free functions", "Interactive", "Only the verifier, who uses private coins", "Private coin, so not publicly checkable afterwards"],
          ["Yamakawa–Zhandry, uniform provers (2022)", "Random oracle only", "1", "Anyone with the oracle", "Random oracle model; heavy quantum algorithm"],
          ["Yamakawa–Zhandry, non-uniform provers (2022)", "Random oracle only, with salting", "2, public coin", "Anyone who sees the transcript", "Same as above"],
          ["Zhu and co-authors, trapped ions (2022)", "LWE and Rabin’s x² mod N, at toy sizes", "2 to 3 rounds", "The verifier", "Instances far too small to be hard"],
        ],
      },
    },
    {
      heading: "What has actually run on hardware: interactive tests at toy sizes",
      body: [
        "No source opened for this page reports a run of the Yamakawa–Zhandry algorithm, and the paper gives no resource estimate. The closest experiments run the interactive, trapdoor-based tests. Zhu, Kahanamoku-Meyer, Lewis and 15 co-authors (arXiv 2112.05156, version 2 of June 2022) used a trapped-ion computer with a chain of 171Yb+ ions, running circuits of up to 11 qubits and 145 gates. Their LWE instances used m = 4, n = 2 and q = 4; their factoring-based instances used Rabin’s function x² mod N for N = 8, 15, 16 and 21.",
        "They scored each run by a quantumness value: pA + 2pB − 2 for LWE and pA + 4pB − 4 for factoring, where pA and pB are success rates on two kinds of challenge. Any classical device scores at most a negligible amount, so a clearly positive value is evidence of quantum behaviour. The table gives a selection of the authors’ reported values; recomputing the formula from the rounded rates reproduces each reported value to within 0.002.",
      ],
      table: {
        caption: "Selected results reported by Zhu and co-authors (arXiv 2112.05156v2, Tables I and II). Delayed mode postpones the measurement; interactive mode uses mid-circuit measurement.",
        headers: ["Instance", "Mode", "pA", "pB", "Quantumness value", "Significance"],
        rows: [
          ["LWE instance 0", "Interactive", "0.757", "0.710", "0.178", "18.6σ"],
          ["LWE instance 0", "Delayed", "0.793", "0.880", "0.553", "60.3σ"],
          ["LWE instance 1", "Interactive", "0.601", "0.737", "0.075", "6.2σ"],
          ["Factoring, N = 8", "Interactive", "0.952", "0.777", "0.061", "4.3σ"],
          ["Factoring, N = 15", "Delayed", "0.934", "0.798", "0.127", "10.0σ"],
          ["Factoring, N = 21", "Delayed", "0.864", "0.700", "−0.338", "Not significant"],
        ],
      },
      after: [
        "These instances are tiny, so a classical computer could cheat by solving them; the experiment tests the protocol mechanics, not hardness. That gap is larger still for Yamakawa and Zhandry, whose quantum algorithm needs a reversible decoder over an alphabet of 2^(λ^Θ(1)) symbols. Aaronson’s 2022 Solvay talk compared its complexity to Shor’s algorithm.",
      ],
    },
    {
      heading: "Follow-up work, 2022 to 2026",
      body: [
        "The table lists the follow-ups this page could check, with each paper’s own description of its relation to Yamakawa and Zhandry. Preprints are labelled as such; their claims have not all been through peer review.",
      ],
      table: {
        caption: "Selected follow-up work, as described on the pages opened for this page.",
        headers: ["Work", "Date", "What it does with the Yamakawa–Zhandry result", "Status"],
        rows: [
          ["Aaronson, How Much Structure Is Needed for Huge Quantum Speedups?", "Talk 21 May 2022, transcript September 2022", "Calls it the first exponential speedup for an NP search problem with an unstructured black box; says it evades the Aaronson–Ambainis conjecture", "Talk transcript"],
          ["Jordan and 8 co-authors, decoded quantum interferometry", "August 2024 (v5 October 2025)", "Recasts the problem as max-LINSAT over F_(2^t) with a folded Reed–Solomon matrix; explains why its decoder does not apply to their rate-9/10 example", "Journal DOI listed on arXiv"],
          ["Briaud, Dinur, Ghosal, Jain, Lou, Sahai", "September 2025", "Replaces the oracle with random cubic equations over F₂, keeping dual Reed–Solomon decoding; classical hardness conjectured", "Preprint"],
          ["Khurana, Roberts, Tal", "August 2026", "Proves certified min-entropy without the Aaronson–Ambainis conjecture against adversaries with o(log λ) query rounds", "Preprint"],
          ["Katz and Sela, per the paper’s v3 footnote", "By November 2024", "Prove the paper’s conjecture that CROM and QROM security of pseudorandom generators coincide", "Reported in the paper’s footnote"],
        ],
      },
      after: [
        "The decoded quantum interferometry paper makes a useful contrast. Yamakawa and Zhandry’s exponentially large field gives an information-theoretic separation in query count; the optimisation problems in that paper have polynomial-size fields, so classical query complexity is polynomial and any speedup is argued from the best known classical algorithms. In its balanced main example, its authors report DQI with Berlekamp–Massey decoding satisfying a fraction 1/2 + √19/20 ≈ 0.7179 of constraints against 0.55 for Prange’s algorithm, a different kind of claim from the oracle separation discussed here.",
      ],
    },
    {
      heading: "Five things the paper is often taken to say, and what it says",
      body: [
        "Short summaries of the paper tend to drop the qualifiers that make it true. The list below sets each common reading against the text.",
      ],
      bullets: [
        "Quantum computers solve unstructured NP problems exponentially faster. The paper gives one search problem, built for the purpose, relative to a random oracle; it says nothing about natural NP problems such as satisfiability.",
        "There is no structure at all. The oracle is unstructured, but the folded Reed–Solomon code is highly algebraic, and the algorithm depends on decoding it.",
        "It refutes Aaronson and Ambainis. It does not; their conjecture concerns decision problems, and both the authors and Aaronson describe the result as consistent with it.",
        "Its proof of quantumness is ready for experiments. The authors give no resource estimate, and the experiments that exist run interactive trapdoor tests on 11 qubits or fewer.",
        "SHA-2 versions are proven hard. The authors call them plausible; the proof covers the random oracle only.",
      ],
    },
    {
      heading: "Open questions left by the paper",
      body: [
        "Three questions follow directly from the text. First, whether certified randomness needs the Aaronson–Ambainis conjecture: the authors list this as open, and the 2026 result of Khurana, Roberts and Tal settles it only for adversaries with o(log λ) adaptive rounds, stating that polynomial depth remains open. Second, whether other code families work: Remark 4 says folded Reed–Solomon codes are the only instantiation the authors know. Third, extending the randomness results to non-uniform adversaries with quantum advice, which the overview explicitly leaves open.",
        "A broader question is whether the oracle can be removed with a proof rather than a heuristic. Briaud and co-authors’ cubic-equation version and the SHA-2 instantiation both rest on conjectured classical hardness. Aaronson’s talk frames the general issue as his Law of Conservation of Weirdness, a conjecture that every exponential speedup needs some unusual property; Yamakawa and Zhandry show that the property can sit in a public code rather than in the oracle. Whether a smaller or noise-tolerant version can be run before full fault tolerance is not addressed by any source opened for this page.",
      ],
    },
  ],
  refs: [
    {
      title: "Verifiable Quantum Advantage without Structure (arXiv abstract page, version 3)",
      url: "https://arxiv.org/abs/2204.02063v3",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the title, the two authors, first submission on 5 April 2022, version 3 of 11 November 2024, the subject classes quant-ph, cs.CC and cs.CR, the journal DOI 10.1145/3658665, and the abstract’s list of separations, the SHA-2 remark and the comparison with earlier structured results.",
    },
    {
      title: "Verifiable Quantum Advantage without Structure (arXiv full text, version 3)",
      url: "https://arxiv.org/pdf/2204.02063v3",
      publisher: "arXiv",
      note: "Opened 29 December 2026. The full text was read: NTT affiliations, Theorems 1.2, 1.4, 1.5, 6.1 and 7.6–7.8, Corollary 1.3, Conjecture 1.1, the overview in Section 1.3, Lemma 4.2 and the parameter setting in Section 4.3.2 (5/6 < α < 1, ε = −1/4 + 3α/10, ε < 0.09), Lemma 5.1, Remark 4, Section 7.4 with the Katz–Sela footnote, Section 8 and the acknowledgments.",
    },
    {
      title: "Verifiable Quantum Advantage without Structure (Princeton University research listing)",
      url: "https://collaborate.princeton.edu/en/publications/verifiable-quantum-advantage-without-structure/",
      publisher: "Princeton University",
      note: "Opened 29 December 2026. Checked the conference version: FOCS 2022 proceedings, pages 69–74, DOI 10.1109/FOCS54457.2022.00014, IEEE Computer Society, held in Denver from 31 October to 3 November 2022.",
    },
    {
      title: "Crossref metadata record for DOI 10.1145/3658665",
      url: "https://api.crossref.org/works/10.1145/3658665",
      publisher: "Crossref",
      note: "Opened 29 December 2026. Checked the journal version: Journal of the ACM, volume 71, issue 3, pages 1–50, published online 11 June 2024, authors Yamakawa and Zhandry.",
    },
    {
      title: "Quantum Algorithms Conquer a New Kind of Problem",
      url: "https://www.quantamagazine.org/quantum-algorithms-conquer-a-new-kind-of-problem-20220711/",
      publisher: "Quanta Magazine",
      note: "Opened 29 December 2026. Checked the date of 11 July 2022, the author Mordechai Rorvig, the description of the work as a modification of Regev’s learning-with-errors setup, quotes from Ryan O’Donnell and Scott Aaronson, and the remark that the problem appeared too advanced for existing quantum computers.",
    },
    {
      title: "How Much Structure Is Needed for Huge Quantum Speedups?",
      url: "https://arxiv.org/pdf/2209.06930",
      publisher: "arXiv (Scott Aaronson)",
      note: "Opened 29 December 2026. Checked that it is a transcript of a talk at the 28th Solvay Physics Conference on 21 May 2022, its description of the Yamakawa–Zhandry problem as the first exponential speedup for an NP search problem with an unstructured black box, its view that the algorithm is about as complex as Shor’s and evades rather than refutes the Aaronson–Ambainis conjecture, and the Law of Conservation of Weirdness.",
    },
    {
      title: "The Need for Structure in Quantum Speedups",
      url: "https://arxiv.org/abs/0911.0996",
      publisher: "arXiv (Aaronson and Ambainis)",
      note: "Opened 29 December 2026. Checked the submission on 5 November 2009, version 3 of 6 February 2014, the conjecture that bounded low-degree polynomials have a highly influential variable, and the consequence that T-query quantum algorithms could then be simulated on most inputs with poly(T) classical queries.",
    },
    {
      title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device",
      url: "https://arxiv.org/abs/1804.00640v4",
      publisher: "arXiv (Brakerski, Christiano, Mahadev, Vazirani, Vidick)",
      note: "Opened 29 December 2026. Checked the five authors, submission on 2 April 2018 and version 4 of 4 May 2021, the setting of one quantum device interacting with a classical verifier, and the trapdoor claw-free functions with an adaptive hardcore bit built from learning with errors.",
    },
    {
      title: "Interactive Protocols for Classically-Verifiable Quantum Advantage (arXiv 2112.05156, version 2)",
      url: "https://arxiv.org/pdf/2112.05156",
      publisher: "arXiv (Zhu, Kahanamoku-Meyer, Lewis and co-authors)",
      note: "Opened 29 December 2026. The full text was read: 18 authors, version dated 23 June 2022, trapped 171Yb+ ions, circuits of up to 11 qubits and 145 gates, LWE parameters m = 4, n = 2, q = 4, Rabin instances N = 8, 15, 16, 21, the quantumness formulas and Tables I and II. It does not mention Yamakawa and Zhandry.",
    },
    {
      title: "Optimization by Decoded Quantum Interferometry",
      url: "https://www.arxiv.org/pdf/2408.08292",
      publisher: "arXiv (Jordan and co-authors)",
      note: "Opened 29 December 2026. The abstract page was opened too. Checked the nine authors, submission on 15 August 2024 and version 5 of 22 October 2025, the DOI 10.1038/s41586-025-09527-5, and in the full text the four passages on Yamakawa and Zhandry, including Remark 5.1 and Section 7, plus the 0.7179 against 0.55 comparison.",
    },
    {
      title: "Quantum Advantage via Solving Multivariate Polynomials",
      url: "https://arxiv.org/pdf/2509.07276",
      publisher: "arXiv (Briaud, Dinur, Ghosal, Jain, Lou, Sahai)",
      note: "Opened 29 December 2026. The abstract page was opened too. Checked the six authors, submission on 8 September 2025, that it builds on the Yamakawa–Zhandry framework with random F₂ polynomials in place of the oracle and a dual Reed–Solomon code, the conjectured classical hardness for degree above 2, and the example parameters n = λ, m = n², ε = 1/12, α = 31/32.",
    },
    {
      title: "Certified Randomness without Structure: Against Shallow-Query Adversaries",
      url: "https://arxiv.org/pdf/2608.24832",
      publisher: "arXiv (Khurana, Roberts, Tal)",
      note: "Opened 29 December 2026. Checked the three authors, the date of 25 August 2026, the unconditional min-entropy guarantee of Ω(λ^(c/2)) bits against adversaries with o(log λ) adaptive query rounds, the use of list recoverability, and the statement that polynomial depth remains open.",
    },
  ],
};
