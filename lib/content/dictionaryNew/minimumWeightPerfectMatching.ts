import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const minimumWeightPerfectMatching: DictionaryTerm = {
  slug: "minimum-weight-perfect-matching",
  term: "Minimum-Weight Perfect Matching (MWPM)",
  shortDefinition: "A decoding method for surface and repetition codes that pairs up the flagged syndrome defects (or pairs them with a boundary) so that the total weight, a stand-in for how unlikely the implied errors are, is as small as possible.",
  category: "Error Correction",
  definition: "In a surface code, a chain of errors only shows up at its two ends: the checks in the middle of the chain see two errors each and stay quiet. The decoder therefore sees a scattering of flagged checks, called defects, and must guess which chains joined them. If errors are rare, short chains are far more likely than long ones, so the sensible guess is the pairing of defects that uses the least total chain length. Finding that pairing is a classic problem in graph theory, minimum-weight perfect matching, and it can be solved exactly in polynomial time by the blossom algorithm. With faulty measurements, the same idea works in space-time: defects are compared between rounds, and a defect that appears and disappears at the same place points to a measurement error rather than a data error. Matching has been the default surface-code decoder for two decades, and fast implementations can keep up with hardware cycle times.",
  technicalDefinition: "Build a graph whose vertices are defects (syndrome changes between consecutive rounds) plus virtual boundary vertices, and whose edge weights are w = Σ ln((1 − p_e)/p_e) along the most likely path of elementary faults between two vertices, with p_e the probability of each fault. A perfect matching pairs every defect with exactly one partner (another defect or a boundary). MWPM chooses the matching of least total weight, which corresponds to the most likely error configuration when faults are independent and each fault creates at most two defects (a graph-like error model). Correlated faults such as Y errors, which flip both X and Z checks, make the model a hypergraph and are approximated. The resulting correction is a chain for each matched pair; the decoder succeeds when the error plus correction is a stabilizer, not a logical operator.",
  analogy: "A detective finds footprints that begin and end at various doors around a building, but not the paths in between. Assuming people take short walks, the most plausible story pairs nearby doors, and sends a lone footprint near the outside wall out through that wall.",
  useCases: [
    "Real-time decoding of surface-code experiments",
    "Decoding repetition codes with faulty measurements",
    "Benchmarking new decoders (as a baseline)",
    "Estimating thresholds and logical error rates in simulation",
  ],
  relatedTerms: [
    { slug: "decoder", term: "Decoder" },
    { slug: "union-find-decoder", term: "Union-Find Decoder" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "toric-code", term: "Toric Code" },
    { slug: "repetition-code", term: "Repetition Code" },
    { slug: "syndrome-measurement", term: "Syndrome Measurement" },
  ],
  misconceptions: [
    "MWPM is not maximum-likelihood decoding. It finds the most likely single error, not the most likely logical class, and ignores degeneracy (the many error chains that lead to the same outcome).",
    "Matching does not need brute force. The number of possible pairings grows super-exponentially, but the blossom algorithm finds the best in polynomial time.",
    "MWPM is not limited to perfect measurements. Adding a time dimension handles measurement errors in the same framework.",
    "MWPM does not handle every code. It needs each error to flip at most two checks of a given type, which holds for surface and repetition codes but not for colour codes or most qLDPC codes without extra tricks.",
  ],
  comparison: [
    "MWPM versus union-find: union-find is faster (almost linear time) but slightly less accurate.",
    "MWPM versus maximum-likelihood decoding: maximum likelihood sums over all equivalent errors and is optimal, but is far too slow for large codes in general.",
    "MWPM versus lookup tables: tables are instant for small codes but grow exponentially with the number of checks.",
    "MWPM versus neural decoders: neural decoders can learn correlated noise, but need training data and careful latency engineering.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Edge weight", value: "ln((1 − p)/p) per elementary fault" },
    { label: "Reported toric-code thresholds", value: "15.5% ideal, 0.78% with faulty syndromes (Wang et al., their noise model)" },
    { label: "Algorithm", value: "Blossom algorithm, polynomial time" },
    { label: "Works on", value: "Graph-like error models (each fault flips ≤ 2 checks)" },
  ],
  article: [
    {
      h: "From probabilities to weights",
      p: [
        "If an error chain consists of independent faults with probabilities p₁, p₂, …, the chance of that chain relative to no fault at all is the product of p_i/(1 − p_i). Taking minus the logarithm turns the product into a sum, so the most probable set of chains is the one with the smallest total weight Σ ln((1 − p_i)/p_i). With all faults equally likely, this is just the total length of the chains, which is why textbook pictures count edges.",
        "Measurement errors fit into the same picture. Stack the syndrome rounds in time and mark a defect wherever a check's outcome changes from one round to the next. A data error at one moment creates two defects side by side in the same round; a single measurement error creates two defects at the same check in consecutive rounds. Space-like and time-like edges get different weights when data and measurement error rates differ.",
        "Wang, Fowler, Stephens and Hollenberg described a matching-based procedure for the toric and surface codes and reported thresholds of 15.5% with ideal syndrome extraction and 7.8 × 10⁻³ with faulty syndromes, in the noise model of their paper. Thresholds under circuit-level noise are lower and depend on the details of the circuit.",
      ],
      formula: [
        "w(path) = Σ_e ln((1 − p_e)/p_e)",
        "Matching M* = argmin_M Σ_{(u,v)∈M} w(u, v)",
        "Number of pairings of 2m defects: (2m − 1)!! = 1 · 3 · 5 ⋯ (2m − 1)",
      ],
    },
    {
      h: "Edge weights for typical error rates",
      table: {
        head: ["Fault probability p", "Weight ln((1 − p)/p)", "Relative likelihood per fault"],
        rows: [
          ["0.1%", "6.91", "1 in 999"],
          ["1%", "4.60", "1 in 99"],
          ["10%", "2.20", "1 in 9"],
        ],
        caption: "A path through two 1% faults (9.19) is still lighter than one through a single 0.1% fault plus a 1% fault (11.50).",
      },
    },
  ],
  workedExamples: [
    {
      title: "Matching in space-time",
      setup: "A repetition code with 10 data qubits and 9 checks (positions 0–8) has data error rate 0.1% (weight 6.91) and measurement error rate 1% (weight 4.60). Defects appear at (position, round) = (1, 2), (4, 2), (4, 4) and (7, 5). Find the best matching.",
      steps: [
        "Option A: (1, 2) to the left boundary, 2 space steps: 13.81. (4, 2)–(4, 4), 2 time steps: 9.19. (7, 5) to the right boundary, 2 space steps: 13.81. Total 36.82",
        "Option B: (1, 2)–(4, 2), 3 space steps: 20.72. (4, 4)–(7, 5), 3 space + 1 time: 25.32. Total 46.04",
        "Brute force over all 10 ways of pairing or sending to a boundary confirms option A is the minimum",
        "Weight difference 9.22, so option A's error pattern is about e^{9.22} ≈ 10,000 times more likely",
      ],
      result: "The decoder blames two measurement errors at check 4 and two data errors near each end. It never applies a correction for the measurement errors: it simply ignores those flips, which is the right outcome.",
    },
    {
      title: "Why brute force is hopeless",
      setup: "Count the ways to pair 2m defects (ignoring boundaries) for 10, 20 and 40 defects.",
      steps: [
        "10 defects: 9!! = 945",
        "20 defects: 19!! = 654,729,075",
        "40 defects: 39!! ≈ 3.2 × 10²³",
        "A distance-25 surface code over 25 rounds can easily show dozens of defects in a single decoding window",
      ],
      result: "Enumerating pairings stops being possible almost immediately. The blossom algorithm finds the optimum in polynomial time without listing them, which is what makes matching practical.",
    },
    {
      title: "Ties in even-distance codes",
      setup: "A repetition code with 8 data qubits (checks 0–6) shows defects at checks 1 and 5 in a single, perfect round. Compare the two possible corrections.",
      steps: [
        "Pair the defects: flip data qubits 2, 3, 4, 5 (4 flips)",
        "Send each to its boundary: flip qubits 0, 1 (left) and 6, 7 (right) (4 flips)",
        "Both have weight 4: a tie, and the two corrections differ by X on all 8 qubits, the logical operator",
        "With 9 data qubits, the two options have 4 and 5 flips, and no tie can occur",
      ],
      result: "An even-distance code can detect d/2 errors but must guess between equally likely logical classes, failing half the time on such patterns. This is one reason experiments prefer odd distances.",
    },
    {
      title: "What matching ignores: degeneracy",
      setup: "Two defects sit at opposite corners of a 2 × 2 square on a surface-code lattice with equal edge weights. Count the shortest chains joining them.",
      steps: [
        "Each shortest chain uses 2 steps right and 2 steps up: C(4, 2) = 6 chains of weight 4",
        "All 6 are equivalent: they differ by stabilizers and lead to the same logical outcome",
        "MWPM picks one; a maximum-likelihood decoder would credit the class with all 6 at once",
        "When a competing class has a single slightly shorter chain, the many-chain class can still be more likely in total",
      ],
      result: "Matching chooses the most likely error, not the most likely class. The difference is small at low error rates but explains part of the gap between matching thresholds and the optimal ones.",
    },
  ],
  practice: [
    { q: "Edge weight for a fault with p = 0.5%?", a: "ln(0.995/0.005) ≈ 5.29." },
    { q: "What creates two defects at the same check in consecutive rounds?", a: "A single measurement error." },
    { q: "How many pairings of 6 defects are there?", a: "5!! = 15." },
    { q: "What do boundary vertices allow?", a: "A defect to be explained by a chain ending at the code's edge." },
    { q: "Does MWPM account for degeneracy?", a: "No. It picks one most likely error, not the most likely class." },
    { q: "Why can a Y error be hard for plain MWPM?", a: "It flips both X-type and Z-type checks, making the errors correlated across two matching graphs." },
  ],
  tryIt: [
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: decoder", href: "/dictionary/decoder" },
    { label: "Dictionary: toric code", href: "/dictionary/toric-code" },
  ],
  sources: [
    { label: "D. S. Wang, A. G. Fowler, A. M. Stephens and L. C. L. Hollenberg, “Threshold error rates for the toric and surface codes”, Quant. Inf. Comput. 10, 456 (2010)", note: "arXiv abstract page opened 9 December 2026. Source of the 15.5% and 7.8 × 10⁻³ thresholds quoted above.", href: "https://arxiv.org/abs/0905.0531" },
    { label: "E. Dennis, A. Kitaev, A. Landahl and J. Preskill, “Topological quantum memory”, J. Math. Phys. 43, 4452 (2002)", note: "arXiv abstract page opened 9 December 2026. Error recovery for surface codes and the accuracy threshold.", href: "https://arxiv.org/abs/quant-ph/0110143" },
    { label: "N. Delfosse and N. H. Nickerson, “Almost-linear time decoding algorithm for topological codes”, Quantum 5, 595 (2021)", note: "arXiv abstract page opened 9 December 2026. Faster alternative to matching.", href: "https://arxiv.org/abs/1709.06218" },
    { label: "QuantumAtlas worked-example check", note: "Weights, brute-force matching and pairing counts computed in NumPy on 9 December 2026." },
  ],
};
