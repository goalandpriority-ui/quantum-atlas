import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const hiddenSubgroupProblem: DictionaryTerm = {
  slug: "hidden-subgroup-problem",
  term: "Hidden Subgroup Problem",
  shortDefinition: "Given a function on a group that is constant on the cosets of some unknown subgroup H and different on different cosets, find H. Simon's problem, period finding, factoring and discrete logarithms are all cases of this problem for abelian groups, which quantum computers solve efficiently; the non-abelian cases behind graph isomorphism and some lattice problems remain open.",
  category: "Complexity & Theory",
  definition: "Several of the best-known exponential quantum speedups turn out to be the same problem in different clothes. Take a finite group G and a function f on it that 'hides' a subgroup H: f(x) = f(y) exactly when x and y lie in the same coset of H. The task is to find H, for example a set of generators, using f as a black box. For Simon's problem the group is bit strings under XOR and H = {0, s}. For period finding the group is the integers mod N and H is the multiples of the period. For discrete logarithms the group is a product of two cyclic groups and H encodes the logarithm. Jozsa and others pointed out this common structure. When G is abelian, a quantum computer solves the problem in time polynomial in log |G| by 'Fourier sampling': prepare a superposition over a random coset, apply the quantum Fourier transform and measure. For non-abelian groups the picture is very different. Ettinger, Høyer and Knill showed that only polynomially many queries are ever needed, but no efficient algorithm is known for the cases of greatest interest: the symmetric group, which would give graph isomorphism, and the dihedral group, which Regev linked to lattice problems used in post-quantum cryptography.",
  technicalDefinition: "Following Childs and van Dam (arXiv:0812.0380), for finite G and f: G → S, f hides H ≤ G if f(x) = f(y) ⇔ x⁻¹y ∈ H (x − y ∈ H in additive notation). For abelian G, the standard method prepares Σ_x |x, f(x)⟩/√|G|, discards the second register to obtain a coset state |s + H⟩, applies the QFT over G and measures, yielding a uniformly random character ψ with ψ(h) = 1 for all h ∈ H; O(log |G|) repetitions give generators of H with high probability. Ettinger, Høyer and Knill (arXiv:quant-ph/0401083) show that for any finite G, H can be identified with poly(log |G|) queries (though exponential time). Kuperberg's sieve solves the dihedral HSP in time 2^{O(√log |G|)}.",
  analogy: "A wallpaper with a repeating pattern whose repeat size you do not know. Looking at one tile at a time, it could take many looks to notice where the pattern repeats. A Fourier transform looks at the whole wallpaper's frequency content at once, and the repeat size shows up as sharp peaks. For some exotic wallpapers (non-abelian groups) the patterns twist in ways that the standard Fourier method blurs.",
  useCases: [
    "Unifying Simon's algorithm, period finding, Shor's factoring and discrete-logarithm algorithms",
    "Explaining which cryptosystems quantum computers break: those whose security reduces to an abelian HSP",
    "Studying candidate quantum algorithms for graph isomorphism (symmetric group HSP)",
    "Studying the quantum security of lattice cryptography via the dihedral HSP",
  ],
  relatedTerms: [
    { slug: "period-finding", term: "Period Finding" },
    { slug: "quantum-fourier-transform", term: "Quantum Fourier Transform" },
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "discrete-logarithm-problem", term: "Discrete Logarithm Problem" },
    { slug: "query-complexity", term: "Query Complexity" },
    { slug: "lattice-based-cryptography", term: "Lattice-Based Cryptography" },
    { slug: "integer-factorization", term: "Integer Factorization" },
  ],
  misconceptions: [
    "Solving the HSP with few queries does not mean solving it fast. Ettinger, Høyer and Knill's general algorithm uses polynomially many queries but exponential time.",
    "Not every group's HSP is easy for quantum computers. The abelian case is efficient; for the symmetric and dihedral groups no polynomial-time algorithm is known.",
    "Lattice-based cryptography is not broken by Shor-style algorithms. Regev showed an efficient dihedral HSP algorithm of a particular kind would solve a unique shortest vector problem, but no such algorithm is known, and Kuperberg's sieve is subexponential, not polynomial.",
    "Graph isomorphism is not known to be hard classically. Childs and van Dam note that many special cases have polynomial-time classical algorithms.",
  ],
  comparison: [
    "Abelian vs non-abelian HSP: abelian groups have one-dimensional irreducible representations and the standard Fourier sampling works; non-abelian groups need higher-dimensional representations, and Childs and van Dam note that for some groups entangled measurements on Ω(log |G|) coset states at a time are required.",
    "HSP vs period finding: period finding is the HSP over the integers mod N with H the multiples of the period.",
    "HSP vs hidden shift problems: a related family where f(x) = g(x + s) and s must be found; Childs and van Dam discuss both.",
    "Quantum vs classical: Childs and van Dam note that even Simon's case (G = (Z/2Z)ⁿ) needs Ω(√2ⁿ) classical queries by a birthday argument.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Hiding condition", value: "f(x) = f(y) exactly when x and y lie in the same coset of H" },
    { label: "Abelian case", value: "Solved in time poly(log |G|) by Fourier sampling" },
    { label: "Any finite group", value: "poly(log |G|) queries suffice (Ettinger, Høyer, Knill, 2004), but exponential time" },
    { label: "Dihedral group", value: "Kuperberg sieve, time 2^{O(√log |G|)}" },
    { label: "Applications", value: "Symmetric group → graph isomorphism; dihedral group → unique shortest vector (Regev)" },
  ],
  article: [
    {
      h: "One problem, several algorithms",
      p: [
        "Childs and van Dam's review lists the main abelian instances. Simon's problem is G = (Z/2Z)ⁿ with H = {0, s}; Simon's efficient algorithm led the way to Shor's. Period finding is G = Z/NZ with H = {0, r, 2r, …}; a function hides this H exactly when it has period r. Shor's discrete-logarithm algorithm solves an HSP in Z/NZ × Z/NZ, where the hidden subgroup is {(α, α log_g x)} for a suitable function. Jozsa's article draws out the same unifying generalisation and connects it to the theory of group representations and Fourier transforms on finite groups.",
      ],
    },
    {
      h: "Fourier sampling for abelian groups",
      p: [
        "The algorithm is short. Make a uniform superposition over G and compute f into an ancilla. Discarding the ancilla leaves a coset state |s + H⟩ for a random, unknown s. Apply the QFT over G and measure: the outcome is a character ψ of G that is trivial on H, each such character with probability |H|/|G|, and the unknown shift s only affects phases, which the measurement ignores. Each result tells us H lies in the kernel of ψ. Childs and van Dam show that while the intersection of kernels is still larger than H, each new sample halves it with probability at least 1/2, so O(log |G|) samples suffice.",
        "Classically the problem is typically hard. For Simon's problem a birthday-type argument gives a lower bound of order √(2ⁿ) queries, and Childs and van Dam note that the classical query complexity of the abelian HSP is usually exponential.",
      ],
      formula: ["|s + H⟩ = |H|^{-1/2} Σ_{h∈H} |s + h⟩", "QFT_G |s + H⟩ → outcome ψ with ψ(h) = 1 ∀h ∈ H, Pr = |H|/|G|"],
    },
    {
      h: "Non-abelian groups",
      p: [
        "Two non-abelian cases have natural applications, according to Childs and van Dam. Graph automorphism is an HSP over the symmetric group Sₙ, with f(π) = π(Γ) hiding the automorphism group, and graph isomorphism can be cast as an HSP in the wreath product Sₙ ≀ S₂. Regev showed that an efficient algorithm for the dihedral HSP using the standard method would solve the poly(n)-unique shortest vector problem, which would break lattice cryptosystems that are among the few not compromised by Shor's algorithm.",
        "Ettinger, Høyer and Knill proved that for any finite group the hidden subgroup can be identified with certainty using a number of oracle calls polynomial in log |G|, exponentially better than classical, but their algorithm takes exponential time. For the dihedral group, Childs and van Dam describe Kuperberg's sieve, which runs in subexponential time 2^{O(√log |G|)}, not polynomial.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Period 4 in Z/12Z",
      setup: "f(x) = x mod 4 on G = Z/12Z hides H = {0, 4, 8}. Compute the Fourier-sampling distribution exactly.",
      steps: [
        "|G| = 12, |H| = 3, so there are |G|/|H| = 4 characters trivial on H: outcomes y with 4y ≡ 0 mod 12, namely y = 0, 3, 6, 9.",
        "Exact simulation (QFT of the coset state, summed over cosets) gives probability 0.25 for each of 0, 3, 6, 9 and 0 for all other y.",
        "Outcome y = 3 or 9 has gcd(y, 12) = 3, so H ⊆ ker ψ_y = {x: 3x ≡ 0 mod 12} = {0, 4, 8}: H is found from one sample.",
        "y = 6 gives ker = {0, 2, 4, …, 10}, too big; y = 0 gives nothing.",
      ],
      result: "One sample identifies H with probability 1/2, and at least one of two samples does so with probability 3/4. QuantumAtlas simulation.",
    },
    {
      title: "Simon's problem with n = 3",
      setup: "Hidden string s = 101 in G = (Z/2Z)³. How many samples are needed to pin down s?",
      steps: [
        "Each measurement returns a uniformly random y with y·s = 0 mod 2: one of 000, 010, 101, 111.",
        "s is determined (up to the trivial 000) once the samples span this 2-dimensional subspace.",
        "Exact probabilities that k samples span it: k = 2: 0.375; k = 3: 0.656; k = 4: 0.820; k = 5: 0.908.",
        "Classically a birthday-type search needs on the order of √(2ⁿ) queries; at n = 40 that is about 10⁶ versus a few tens of quantum samples.",
      ],
      result: "Quantum cost grows linearly in n; classical grows as 2^{n/2}. QuantumAtlas enumeration over GF(2).",
    },
    {
      title: "How subexponential is Kuperberg?",
      setup: "For a dihedral group with |G| = 2²⁵⁶, compare 2^{√log₂|G|} with 2^{log₂|G|/2} (constants in the exponent ignored; illustrative).",
      steps: [
        "log₂|G| = 256, √256 = 16, so 2¹⁶ = 65,536.",
        "Square-root brute force: 2¹²⁸ = 3.4 × 10³⁸.",
        "The O(·) in Kuperberg's exponent hides a constant, so real costs can be much larger than 2¹⁶.",
      ],
      result: "Subexponential is far better than exponential but still not polynomial; with unknown constants this toy comparison only shows the shape of the scaling. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "What does it mean for f to hide H?", a: "f is constant on each coset of H and takes different values on different cosets." },
    { q: "Which group and subgroup correspond to Simon's problem?", a: "G = (Z/2Z)ⁿ under XOR, H = {0, s}." },
    { q: "In Z/20Z with period 5, which Fourier outcomes are possible?", a: "Multiples of 20/5 = 4: 0, 4, 8, 12, 16, each with probability 1/5." },
    { q: "Which non-abelian HSP would give graph isomorphism?", a: "The HSP in the symmetric group (via the wreath product Sₙ ≀ S₂)." },
    { q: "What did Ettinger, Høyer and Knill prove?", a: "Any hidden subgroup of a finite group can be found with poly(log |G|) queries, though their algorithm needs exponential time." },
  ],
  tryIt: [
    { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    { label: "Shor's Algorithm Lab", href: "/shors-algorithm-lab" },
  ],
  sources: [
    { label: "A. M. Childs, W. van Dam, “Quantum algorithms for algebraic problems”, arXiv:0812.0380", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the definition, the abelian instances, the Fourier sampling algorithm and its O(log |G|) analysis, the classical birthday bound, graph isomorphism and lattice applications, Regev's reduction and the Kuperberg sieve.", href: "https://arxiv.org/abs/0812.0380" },
    { label: "R. Jozsa, “Quantum factoring, discrete logarithms and the hidden subgroup problem”, arXiv:quant-ph/0012084", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the unifying abelian HSP view and its link to group representations.", href: "https://arxiv.org/abs/quant-ph/0012084" },
    { label: "M. Ettinger, P. Høyer, E. Knill, “The quantum query complexity of the hidden subgroup problem is polynomial”, arXiv:quant-ph/0401083", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the polynomial-query, exponential-time result.", href: "https://arxiv.org/abs/quant-ph/0401083" },
    { label: "QuantumAtlas calculation", note: "Fourier-sampling distribution on Z/12Z, GF(2) spanning probabilities for Simon's problem and the Kuperberg comparison computed with NumPy on 9 December 2026." },
  ],
};
