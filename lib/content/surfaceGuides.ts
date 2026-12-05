export const SURFACE_REVIEWED = "December 2026";

export type SSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "layout" | "d3" | "leading" | "threshold" | "scaling" | "resource";
};

export type SurfaceGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: SSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "A. Kitaev, “Fault-tolerant quantum computation by anyons” (2003)", note: "Introduced the toric code, the parent of the surface code.", href: "/research/kitaev-fault-tolerant-anyons-2003" },
  { label: "E. Dennis, A. Kitaev, A. Landahl and J. Preskill, “Topological quantum memory” (2002)", note: "Analysed decoding of the toric code and linked its threshold to a statistical-mechanics model.", href: "/research/dennis-topological-quantum-memory-2002" },
  { label: "A. Fowler, M. Mariantoni, J. Martinis and A. Cleland, “Surface codes: Towards practical large-scale quantum computation” (2012)", note: "The standard overview of the surface code with local gates, including resource estimates.", href: "/research/fowler-surface-codes-2012" },
  { label: "Google Quantum AI, “Quantum error correction below the surface code threshold” (2024)", note: "Experiments with distance 3, 5 and 7 surface code memories on a superconducting chip.", href: "/research/google-below-threshold-2024" },
  { label: "C. Horsman, A. Fowler, S. Devitt and R. Van Meter, “Surface code quantum computing by lattice surgery” (2012)", note: "How logical operations are done between surface code patches.", href: "/research/horsman-lattice-surgery-2012" },
  { label: "J. Edmonds, “Paths, trees, and flowers” (1965)", note: "The blossom algorithm for minimum-weight perfect matching, which practical decoders use. Cited from memory." },
  { label: "J. Bausch et al., “Learning high-accuracy error decoding for quantum processors” (2024)", note: "A neural-network decoder compared with matching.", href: "/research/bausch-alphaqubit-decoder-2024" },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 10", note: "Textbook treatment of stabilizer codes and fault tolerance." },
];

const DEMO = `import itertools

d = 3
n = d * d

# faces (i, j) between data qubits; Z check when i + j is even, X check when odd
checks = []
for i in range(d + 1):
    for j in range(d + 1):
        kind = "Z" if (i + j) % 2 == 0 else "X"
        interior = 1 <= i <= d - 1 and 1 <= j <= d - 1
        top_bottom = i in (0, d) and 1 <= j <= d - 1 and kind == "X"
        left_right = j in (0, d) and 1 <= i <= d - 1 and kind == "Z"
        if interior or top_bottom or left_right:
            qs = [r * d + c for r, c in [(i-1, j-1), (i-1, j), (i, j-1), (i, j)] if 0 <= r < d and 0 <= c < d]
            checks.append((kind, qs))
z_checks = [qs for k, qs in checks if k == "Z"]
x_checks = [qs for k, qs in checks if k == "X"]
print("data qubits", n, "X checks", len(x_checks), "Z checks", len(z_checks), "total qubits", n + len(checks))

# every X check and Z check overlap on an even number of qubits
assert all(len(set(a) & set(b)) % 2 == 0 for a in x_checks for b in z_checks)
logical_z = [c for c in range(d)]            # row 0

def syndrome(err):                            # err: tuple of 0/1, X errors seen by Z checks
    return tuple(sum(err[q] for q in qs) % 2 for qs in z_checks)

def weight(err): return sum(err)

# group the 2^9 bit-flip patterns by syndrome and by logical class (does it flip the logical Z?)
table = {}
for bits in itertools.product((0, 1), repeat=n):
    s = syndrome(bits)
    cls = sum(bits[q] for q in logical_z) % 2
    table.setdefault(s, {0: [], 1: []})[cls].append(bits)

def p_pattern(bits, p):
    w = weight(bits)
    return p ** w * (1 - p) ** (n - w)

def failure_ml(p):
    # optimal (maximum-likelihood) decoder: for each syndrome, bet on the more likely logical class
    tot = 0.0
    for s, by in table.items():
        a = sum(p_pattern(b, p) for b in by[0]); b_ = sum(p_pattern(b, p) for b in by[1])
        tot += min(a, b_)
    return tot

def failure_lookup(p):
    # minimum-weight lookup decoder, ties broken by the first pattern in enumeration order
    tot = 0.0
    for s, by in table.items():
        allp = [(weight(b), idx, cls) for cls in (0, 1) for idx, b in enumerate(by[cls])]
        best = min(allp, key=lambda t: (t[0], t[2], t[1]))
        chosen_cls = best[2]
        tot += sum(p_pattern(b, p) for b in by[1 - chosen_cls])
    return tot

# every single-qubit error is corrected by minimum-weight decoding:
# its syndrome has no pattern of weight 1 or less in the other logical class
for q in range(n):
    e = [0] * n; e[q] = 1
    s = syndrome(e)
    cls = sum(e[r] for r in logical_z) % 2
    assert all(weight(b) > 1 for b in table[s][1 - cls])
print("all 9 single-qubit errors corrected")

for p in (0.02, 0.05, 0.10):
    print(f"p = {p:.2f}  maximum-likelihood failure {failure_ml(p):.5f}  lookup decoder failure {failure_lookup(p):.5f}  no coding {p:.5f}")
`;

export const guides: SurfaceGuide[] = [
  {
    slug: "what-is-the-surface-code",
    title: "What is the surface code?",
    summary: "The surface code stores one protected qubit in a grid of physical qubits that only talk to their neighbours. This guide covers the layout, the two kinds of check, and why it is the leading candidate for the first fault-tolerant machines.",
    minutes: 9,
    sections: [
      {
        h: "The problem it solves",
        p: [
          "A physical qubit is fragile. Heat, stray fields and imperfect gates flip its state somewhere between roughly once in a hundred operations and once in a thousand on the best hardware today. A useful algorithm needs trillions of operations, so some form of error correction is not optional. The idea behind every quantum error-correcting code is to spread one logical qubit over many physical qubits and then keep asking questions that reveal errors without revealing the stored state.",
          "The surface code does this on a flat two-dimensional grid. Each physical qubit interacts only with its immediate neighbours, which is the kind of wiring a chip made of superconducting circuits, or an array of atoms, can actually provide. That locality, plus a high tolerance for noise, is why most large-scale roadmaps start from it.",
        ],
      },
      {
        h: "The layout in this lab",
        p: [
          "This lab uses the rotated surface code of distance d. Picture a d by d grid of data qubits. Between each group of four neighbouring data qubits sits a face, and each face is a check: a measurement of whether the four qubits around it have even or odd parity in a particular basis. Faces alternate in a checkerboard between two kinds, X checks and Z checks. Along the edges a few checks touch only two data qubits, and these half-faces appear on the top and bottom for X checks and on the left and right for Z checks.",
          "Counting is exact and the lab’s tests confirm it: d² data qubits, (d² − 1)/2 checks of each kind, and so 2d² − 1 qubits in total once each check has a measurement qubit of its own. For distance 3 that is 9 data qubits and 8 measurement qubits, 17 in all. For distance 5 it is 49, for distance 7 it is 97.",
        ],
        table: "layout",
      },
      {
        h: "What the checks do",
        p: [
          "Every check is a parity measurement, repeated round after round. In a quiet code every check reads even. If a data qubit suffers a bit flip, the Z checks containing it flip from even to odd, and that change is a syndrome. A phase flip does the same to the X checks. The pattern of lit checks tells us where errors might be without ever measuring the data qubits themselves, so the stored quantum information is not disturbed.",
          "The two kinds of check are chosen so that they always overlap on an even number of qubits: zero or two. That is what lets them all be measured together without interfering with each other. The lab’s tests verify this overlap rule for every X and Z pair at distances 3, 5, 7 and 9.",
        ],
      },
      {
        h: "Distance and what it buys",
        p: [
          "The distance d is the number of single-qubit errors needed, in the worst arrangement, to flip the logical qubit without any check noticing. In this layout it is the length of the shortest chain that runs from one edge to the opposite edge. A code of distance d corrects any pattern of up to (d − 1)/2 errors. Distance 3 corrects one error, distance 5 corrects two, distance 7 corrects three.",
          "Growing the grid grows the distance, and the cost is quadratic: about 2d² qubits for a distance of d. We will measure what that quadratic cost buys.",
        ],
        callout: "One logical qubit, many physical qubits, and a set of parity checks that find errors without reading the data. Distance is the number of errors needed to fool the checks.",
      },
      {
        h: "What this lab simulates",
        list: [
          "Errors on the data qubits only, and perfect check measurements. This is code-capacity noise, a clean setting in which the decoder’s behaviour can be studied exactly.",
          "Bit-flip noise, or depolarizing noise, with X and Z errors decoded separately.",
          "Real devices also have noisy measurements, noisy gates and errors that spread. Those are not modelled here, and they lower the threshold. The page says where each number comes from.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Code and decoder tab: switch distance between 3, 5 and 7 and count the circles", href: "/surface-code-lab" },
      { label: "Dictionary: Surface code", href: "/dictionary/surface-code" },
      { label: "Lesson: Quantum error correction", href: "/learn/quantum-error-correction" },
    ],
    faq: [
      { q: "Why is it called the surface code?", a: "The original construction put qubits on the edges of a lattice drawn on a surface. The planar version used here is a patch cut from it, with boundaries." },
      { q: "Why the rotated layout?", a: "It reaches the same distance with about half the qubits of the unrotated planar layout, which is why most recent designs use it." },
      { q: "Does it need long-range connections?", a: "No. Every check involves only qubits that are neighbours on the grid, which suits hardware with fixed local couplings." },
    ],
    related: ["checks-syndromes-and-logical-operators", "decoding-by-matching", "qubit-overhead-and-resources"],
  },
  {
    slug: "checks-syndromes-and-logical-operators",
    title: "Checks, syndromes and logical operators",
    summary: "How an error becomes a pair of lit checks, why chains of errors light only their ends, and why an edge-to-edge chain is invisible and flips the stored qubit.",
    minutes: 9,
    sections: [
      {
        h: "One error, two lit checks",
        p: [
          "Take the distance-5 code and flip the middle data qubit with an X error. In the lab’s layout that qubit sits where two Z checks meet, so exactly two checks change from even to odd: the faces labelled (2,2) and (3,3). The decoder’s job is to look at those two lit faces and decide which data qubit was flipped. Here the shortest explanation is a single qubit shared by the two faces, and the correction is just that one qubit, which the lab confirms.",
          "A data qubit in the interior lies in two Z checks. A data qubit on the top or bottom edge lies in only one Z check, because the half-faces on those two edges are X checks. So an X error on such a qubit lights a single check, and the other end of the chain is the edge itself.",
        ],
      },
      {
        h: "Chains light only their ends",
        p: [
          "Now flip two neighbouring qubits that share a check. The shared check sees two flips and stays even. Only the two checks at the ends of the pair light up. In general, a chain of X errors lights exactly the checks at its two ends, and everything in the middle cancels. That is the geometric picture of the surface code: errors are strings, syndromes are string endpoints.",
          "This is also why decoding is a pairing problem. The decoder sees only the endpoints, so it has to guess how to join them. The cheapest guess is the shortest path, and a lit check with no partner nearby is joined to the closest edge instead.",
        ],
      },
      {
        h: "Logical operators are chains from edge to edge",
        p: [
          "Some chains light nothing at all. A chain of X flips that runs all the way across the grid from one edge to the opposite edge has no endpoints in the interior, because both its ends are on the boundary where there is no check to light. Every Z check sees an even number of flips, so no check changes. But the chain is not nothing: it changes the logical state. In this layout the shortest such X chain is the left column of data qubits, and the shortest Z chain is the top row.",
          "The lab’s tests check this: each of these operators overlaps every check of the other kind on an even number of qubits, so it commutes with all checks and is invisible to them, and the two operators overlap each other on exactly one qubit, the top-left corner, so they anticommute as logical X and logical Z must. Both have weight d. That is where the distance comes from: the shortest invisible chain has d qubits.",
        ],
        formula: ["logical X = X on the d qubits of the left column,    logical Z = Z on the d qubits of the top row", "they overlap on one qubit, so  X̄ Z̄ = − Z̄ X̄"],
      },
      {
        h: "Stabilizers and equivalent chains",
        p: [
          "Flipping all four qubits around a face with the matching Pauli is also invisible, because it is the check itself, a stabilizer. Applying a stabilizer changes nothing about the logical state, so two error chains that differ by a stabilizer do the same thing. That is a useful freedom: the decoder does not have to find the exact set of flipped qubits, only a set that differs from them by stabilizers. If the correction and the true error together form a closed loop, or a loop made of stabilizers, the logical qubit is safe. If together they form an edge-to-edge chain, a logical error happened.",
          "The count of independent checks is also exact: the lab confirms that the (d² − 1)/2 X checks are independent of each other, and likewise the Z checks. The d² data qubits minus the d² − 1 independent checks leave exactly one logical qubit.",
        ],
      },
      {
        h: "Why wrong guesses matter",
        p: [
          "Consider a chain of three X errors along the left column of a distance-5 code. Its two endpoints light two checks. Two explanations are consistent with the lit checks: the three flips that actually happened, or the other two qubits in that column. If the decoder picks the second, the correction plus the error covers all five qubits of the column, and that is a logical X. The decoder picked the shorter explanation and it was wrong. This is the central failure mode of the surface code, and it needs more than half the qubits of a logical chain to go wrong, which is why the distance matters.",
        ],
        callout: "Errors are strings, syndromes are their endpoints, and a string from edge to edge is invisible and flips the qubit. Decoding means pairing endpoints without completing such a string.",
      },
    ],
    tryIt: [
      { label: "Lab, Code and decoder tab: place two neighbouring X errors and see which checks light", href: "/surface-code-lab" },
      { label: "Lab: press Majority of a logical chain and read the verdict", href: "/surface-code-lab" },
      { label: "Dictionary: Stabilizer code", href: "/dictionary/stabilizer-code" },
    ],
    faq: [
      { q: "Why do X errors light Z checks?", a: "A Z check measures parity in the Z basis, and X flips change that parity. A Z error leaves it unchanged, so Z errors are seen by X checks." },
      { q: "Can a Y error be handled?", a: "A Y error is an X and a Z together. It lights both kinds of check, and the lab decodes the two parts separately." },
      { q: "Are logical operators ever measured directly?", a: "In a running code, logical information is read by measuring data qubits along the right chain at the end, or by lattice surgery with neighbouring patches. The checks never reveal it." },
    ],
    related: ["what-is-the-surface-code", "decoding-by-matching", "counting-failures-exactly"],
  },
  {
    slug: "decoding-by-matching",
    title: "Decoding by minimum-weight matching",
    summary: "The decoder sees only lit checks and must guess the errors. Pairing the lit checks along the shortest paths gives the fewest flips. This guide explains the method, how this lab solves it exactly, and how it is verified.",
    minutes: 10,
    sections: [
      {
        h: "The decoding problem",
        p: [
          "The input is a list of lit checks. The output is a set of data qubits to flip back. The set must light exactly the same checks as the real error, so that after applying it every check is quiet again. Many sets do that. They differ from each other by stabilizers, which are harmless, or by logical operators, which are not. A good decoder picks a set that is probably in the same logical class as the real error.",
          "When errors are rare and independent, fewer flips are more probable than more flips. A set with w flips has chance proportional to (p/(1 − p))^w, so the most probable correction is usually the one with the least weight. This is minimum-weight decoding.",
        ],
      },
      {
        h: "Matching",
        p: [
          "Draw a graph. The nodes are the lit checks, plus one extra node standing for the outside edge. The distance between two lit checks is the number of flips along the shortest path between them, and the distance from a lit check to the edge node is the number of flips needed to reach the nearest edge. A lit check must be paired with another lit check or with the edge. The cheapest complete pairing, summed over all pairs, is the minimum-weight perfect matching, and flipping the qubits along each pair’s shortest path gives the correction.",
          "Practical decoders use Edmonds’ blossom algorithm, which solves this in polynomial time. This lab uses something simpler that is exact for the small numbers involved: dynamic programming over subsets of the lit checks. It takes the lowest-numbered unmatched check and tries pairing it with the edge or with each other unmatched check, remembering the best cost of every remaining subset. The cost grows exponentially with the number of lit checks, so the lab caps it at 26. Above that cap a greedy fallback is used and the lab counts every use. In all the runs reported on this page, the fallback was used zero times.",
        ],
      },
      {
        h: "How it is verified",
        list: [
          "For every possible syndrome at distance 3 (16 of them) and distance 5 (4,096 of them), for both X and Z errors, the correction has exactly the minimum possible number of flips. The minimum was found independently by breadth-first search over syndrome space.",
          "After the correction, every check is quiet. Residual syndromes were checked to be empty in all those cases.",
          "Any error of weight up to (d − 1)/2 is corrected, by enumeration: every single error at d = 3, every pair at d = 5, every triple at d = 7.",
        ],
        p: [
          "Ties exist. Two corrections of the same weight can lie in different logical classes. The decoder breaks ties the same way every time, preferring the edge, then the lower-numbered partner. That makes the lab reproducible and the counts exact for this decoder. A different tie-break would change failure counts at weights at or above (d + 1)/2 and nothing below.",
        ],
      },
      {
        h: "Why the first failures are at weight (d + 1)/2",
        p: [
          "A logical operator has d qubits. If the true error covers more than half of one, the complement is shorter, and a minimum-weight decoder will choose the complement. Together the error and the complement make the whole logical operator. So the smallest failing pattern has (d + 1)/2 flips, and patterns that heavy do fail, for some arrangements.",
          "How many of them fail? The table lists it, found by decoding every pattern: out of 36 patterns of two errors at distance 3, 18 fail. Out of 2,300 patterns of three errors at distance 5, 292 fail. Out of 211,876 patterns of four errors at distance 7, 4,606 fail. The share falls from 50 percent to 12.7 percent to 2.2 percent, because there are many more arrangements that do not line up along a logical chain.",
        ],
        table: "leading",
      },
      {
        h: "What matching ignores",
        list: [
          "Correlations between X and Z. A Y error flips both, and decoding the two sides separately throws that link away, which costs some threshold under depolarizing noise.",
          "Degeneracy. Many different error sets lead to the same logical class, and a decoder that added their probabilities might do better than one that picks the lightest. At distance 3 the lab’s decoder happens to match the optimal decoder exactly, as the later guides show.",
          "Real noise. Measurement errors need decoding across rounds of time, and a neural decoder has been reported to beat matching on real hardware data. See the AlphaQubit paper in the reference list.",
        ],
        callout: "Minimum-weight matching pairs the lit checks along shortest paths. It fails only when the shortest explanation is the wrong one, which needs more than half a logical chain of errors.",
      },
    ],
    tryIt: [
      { label: "Lab, Code and decoder tab: Random errors, then read which checks were paired", href: "/surface-code-lab" },
      { label: "Dictionary: Decoder", href: "/dictionary/decoder" },
      { label: "Research: AlphaQubit decoder", href: "/research/bausch-alphaqubit-decoder-2024" },
    ],
    faq: [
      { q: "Is matching the best possible decoder?", a: "No. It is the standard practical choice. At distance 3 it matches the optimal decoder in this lab, and in general optimal decoding is much harder." },
      { q: "Why must decoding be fast?", a: "On real hardware, on superconducting hardware a new round of checks arrives about every microsecond, and the decoder has to keep up or errors pile up while it works." },
      { q: "Does the lab use the blossom algorithm?", a: "No. It uses exact dynamic programming over subsets, which is simple and verifiable at these sizes. Blossom is what scales." },
    ],
    related: ["checks-syndromes-and-logical-operators", "counting-failures-exactly", "the-threshold"],
  },
  {
    slug: "counting-failures-exactly",
    title: "Counting failures exactly at distance 3",
    summary: "At distance 3 there are only 512 bit-flip patterns, so the logical failure chance can be computed exactly, with no sampling. The result shows where a code starts to help and where it does not.",
    minutes: 9,
    sections: [
      {
        h: "All 512 patterns",
        p: [
          "A distance-3 code has 9 data qubits, so a bit-flip error is one of 2⁹ = 512 patterns. The lab decodes every one of them and records, for each number of errors w, how many patterns the decoder corrects and how many it fails on. Then the exact chance of a logical failure for any error rate p follows by adding up, over all weights, the failing patterns times the chance of exactly that pattern: p^w (1 − p)^(9 − w).",
          "The table shows the counts. No pattern of 0 or 1 errors fails, as the distance guarantees. Of the 36 patterns of 2 errors, 18 fail. That is half. At 3 errors, 56 of 84 fail. From 4 errors up the share failing wanders between a third and two thirds, and every pattern of 8 or 9 errors fails. With all 9 qubits flipped, every check stays quiet and the pattern is itself a logical flip.",
        ],
        table: "d3",
      },
      {
        h: "What the exact numbers say",
        p: [
          "At p = 0.02, the exact failure chance is 0.00666, a third of the 0.02 that one bare qubit has. At p = 0.05 it is 0.03686, about three quarters of the bare value 0.05. At p = 0.10 it is 0.11969, which is worse than the bare 0.10. The break-even sits at p = 0.0753 for this decoder: below it the code helps, above it the code hurts.",
          "That break-even is called a pseudo-threshold. It is not the threshold of the code family. It belongs to one size, one decoder and one noise model. A bigger code has a different break-even, and the real threshold is the limit as the code grows.",
        ],
      },
      {
        h: "Small p: a single number sets the rate",
        p: [
          "For small p the sum is dominated by its lowest failing weight. Here that is w = 2 with 18 failing patterns, so the failure chance is about 18 p² (1 − p)⁷. At p = 0.02 this gives 0.00625, close to the exact 0.00666, and the difference comes from the heavier failing patterns. Note what a quadratic law means: halve the physical error rate and the logical error rate falls by four. That is the benefit of distance 3. At distance 5 the lowest failing weight is 3, and a halved p would cut the logical rate by eight.",
          "The leading counts at larger sizes were found the same way, by decoding all patterns of the smallest failing weight: 292 failing of 2,300 at distance 5, and 4,606 of 211,876 at distance 7. These are the coefficients that multiply p³ and p⁴ for those codes.",
        ],
      },
      {
        h: "Checked three ways",
        list: [
          "The exact formula agrees with Monte Carlo sampling of 40,000 shots at p = 0.02, 0.10 and 0.20, within the sampling error.",
          "A separate Python program, written independently of the lab’s decoder, computes the optimal maximum-likelihood failure chance for distance 3: 0.00666, 0.03686 and 0.11969 at p = 0.02, 0.05 and 0.10. These equal the lab’s exact values to five digits. For this small code, then, the matching decoder reaches the best possible performance.",
          "At p = 0.5 the formula returns exactly one half, as it must, since every pattern is then equally likely and exactly half of all patterns fall in the wrong logical class.",
        ],
        callout: "At distance 3, with bit flips, the exact logical failure chance is 18p² to leading order. It beats a bare qubit below p = 0.0753 and loses above it.",
      },
    ],
    tryIt: [
      { label: "Lab, Below threshold tab: set p = 0.03 and compare the leading-order column with the simulation", href: "/surface-code-lab" },
      { label: "Guide: Run a surface code in code", href: "/surface-code-lab/run-a-surface-code-in-code" },
    ],
    faq: [
      { q: "Why do half of the two-error patterns fail?", a: "A typical failing pair is two of the three qubits of a shortest logical chain. The decoder sees that finishing the chain with the third qubit takes one flip, fewer than two, and does so, which completes a logical flip." },
      { q: "Is 18 decoder-independent?", a: "No. The count of failing weight-2 patterns depends on tie-breaking. The optimal decoder’s failure chance does not, and it agrees with this decoder at the tested values." },
      { q: "Can distance 5 be done exactly?", a: "Not by full enumeration here: 2^25 patterns is about 33 million decodes. The lab enumerates up to the smallest failing weight and uses sampling beyond that." },
    ],
    related: ["decoding-by-matching", "the-threshold", "below-threshold-scaling"],
  },
  {
    slug: "the-threshold",
    title: "The threshold: where bigger stops being better",
    summary: "Below a critical physical error rate, adding qubits makes the logical qubit better. Above it, worse. This guide measures where that crossing falls in the lab, and why the number differs from the headline values.",
    minutes: 10,
    sections: [
      {
        h: "The threshold theorem in one line",
        p: [
          "If physical errors are below a certain rate, arbitrarily long computations can be made reliable by using enough qubits, with the cost growing only slowly. That statement, with the threshold-theorem name, is the reason anyone believes large quantum computers are possible at all. For the surface code, the threshold depends on the noise model and on the decoder, and it can be measured by simulation.",
        ],
      },
      {
        h: "Measuring it",
        p: [
          "Simulate many random errors at a physical rate p, decode each, and count how often the logical qubit fails. Do it for several code sizes. Plot logical failure against p. Below the threshold, larger codes lie lower. Above it, larger codes lie higher. At the threshold the curves cross.",
          "The table is this lab’s simulation of bit-flip noise with 4,000 shots per cell, so each entry carries a statistical error of up to half a percentage point. At p = 0.04, the failure rates fall from 1.8 percent at distance 3 to 0.5 percent at distance 9. At p = 0.08, from 8.2 percent to 6.2 percent. At p = 0.09 the four values are within noise of one another, 10.4, 10.1, 10.5 and 9.2 percent. At p = 0.12, the order reverses: 15.8 percent at distance 3 and 20.3 percent at distance 9.",
        ],
        table: "threshold",
      },
      {
        h: "A sharper estimate",
        p: [
          "A finer scan with 20,000 shots per point puts the crossing of distance 3 and distance 9 between p = 0.09 and p = 0.095. At 0.09 the rates are 10.18 percent for distance 3 and 9.77 percent for distance 9. At 0.095 they are 11.03 and 11.32 percent. Interpolating gives about 0.093. For depolarizing noise, where X, Y and Z are equally likely, the same scan puts the crossing near 0.14: at 0.13, distance 9 is better, 15.5 against 17.2 percent, and at 0.15 it is worse, 23.6 against 21.6 percent.",
          "These crossings come from codes of distance up to 9 and are a little low. The curves of small codes cross below the true threshold, and the literature’s figure for this kind of matching decoder under bit-flip noise is about 10 percent, as I recall it, and a little above 15 percent under independent decoding of depolarizing noise. I have not simulated large enough codes here to reproduce those, so the page states what it measured and not what it remembers.",
        ],
      },
      {
        h: "Code capacity versus the real thing",
        p: [
          "All these numbers assume that checks are measured perfectly and only the data qubits err. That is the most forgiving setting and gives the highest threshold. Real hardware has noisy measurements, noisy two-qubit gates and extra errors from the check circuits themselves. Studies that include those report thresholds of order 1 percent, as I recall. The exact value depends on the noise model and the decoder, so I quote only the order of magnitude, and I did not simulate it here.",
          "That one-percent figure is the one that matters for hardware. A device with two-qubit gate errors of 0.1 percent sits a factor of ten below it. A device with 1 percent sits on it and gains nothing from the surface code, however many qubits it uses.",
        ],
        callout: "Under bit-flip noise with perfect measurement, the lab’s distance 3 and 9 curves cross near 9 percent. With realistic circuit noise the threshold is about 1 percent. Hardware has to be well below that to profit.",
      },
    ],
    tryIt: [
      { label: "Lab, Threshold tab: run again with a new seed and watch the crossing move a little", href: "/surface-code-lab" },
      { label: "Lab: switch to depolarizing noise", href: "/surface-code-lab" },
      { label: "Dictionary: Threshold theorem", href: "/dictionary/threshold-theorem" },
    ],
    faq: [
      { q: "Why do small codes cross below the true threshold?", a: "A code of finite size has an edge effect that the infinite limit does not. The crossing of two small sizes shifts as the sizes grow and approaches the threshold." },
      { q: "Is 1% a fixed number?", a: "No. It is an order of magnitude. Different noise models, check circuits and decoders give different values." },
      { q: "Has hardware gone below threshold?", a: "A 2024 experiment on a superconducting chip reported logical error falling as the distance grew from 3 to 5 to 7. See the guide on scaling and the research page." },
    ],
    related: ["counting-failures-exactly", "below-threshold-scaling", "qubit-overhead-and-resources"],
  },
  {
    slug: "below-threshold-scaling",
    title: "Below threshold: how fast errors fall with distance",
    summary: "Far below the threshold each step up in distance divides the logical error by a roughly constant factor, Λ. This guide measures Λ in the lab and compares it with the exact counts and with experiment.",
    minutes: 9,
    sections: [
      {
        h: "The suppression factor",
        p: [
          "Increase the distance by two, and the logical error rate is divided by a factor Λ. Deep below threshold Λ is large. Near threshold it approaches 1, so more qubits give almost nothing. The quantity is the practical report card of an error-correcting code, and it is what experiments quote.",
          "Theory says that the logical rate behaves like A × (p/p_threshold)^((d + 1)/2), so the factor between distances d and d + 2 is about p_threshold/p. At half the threshold, Λ is about 2. At a tenth of the threshold, about 10. With the lab’s crossing near 0.093, that law would predict about 3.1 at p = 0.03 and 1.9 at p = 0.05, a little above the measured 2.5 and 1.5, so it is a guide to the trend and not an exact value.",
        ],
      },
      {
        h: "Measured in this lab",
        p: [
          "At p = 0.03 with bit-flip noise, 20,000 shots each, the logical rates are 1.38 percent at distance 3, 0.59 percent at distance 5, 0.23 percent at distance 7 and 0.085 percent at distance 9. That is Λ of 2.34, 2.57 and 2.71 between successive sizes. The distance-9 cell rests on only 17 failures, so its number is rough. At p = 0.05, closer to the lab’s own crossing near 0.09, the factors are 1.62, 1.45 and 1.48, and the failures counted are in the hundreds.",
          "The pattern is as theory says: Λ is larger further below the crossing, and it creeps up slightly with distance at p = 0.03. Going from p = 0.05 to 0.03 raises Λ from about 1.5 to about 2.5.",
        ],
        table: "scaling",
      },
      {
        h: "Checking against the exact counts",
        p: [
          "The leading-order estimate uses the enumerated count of failing patterns of the smallest failing weight. At p = 0.03 it gives 1.31 percent for distance 3, 0.40 percent for distance 5 and 0.095 percent for distance 7. A longer run of 200,000 shots gives 1.45, 0.64 and 0.29 percent. The estimate falls short, and by more at larger distance. The likely reason is that heavier failing patterns contribute too, and at distance 7 there are very many of them. The leading-order formula is right only when p is small enough, and the lab labels it as an underestimate at this p.",
          "Why not just trust the formula? Because the failure of that approximation is itself the lesson: scaling laws such as Λ are statements about the limit of small p, and measured values at a fixed p drift from them.",
        ],
      },
      {
        h: "Rare events need many shots",
        p: [
          "To see a failure rate of one in a million you would need on the order of ten million shots. That is why the table shows the number of failures with every rate, and flags cells with fewer than ten. A rate computed from three failures could be off by a factor of two in either direction. For very low rates the standard remedies are importance sampling or exact enumeration of low-weight patterns, as the lab does for the leading term.",
        ],
      },
      {
        h: "What experiments have shown",
        p: [
          "A 2024 experiment on a superconducting chip ran surface-code memories of distance 3, 5 and 7 and reported that the logical error per cycle fell by a factor of about 2 with each step up in distance, as I recall, with a distance-7 error per cycle of roughly 0.1 percent. See the research page for the exact figures and for the conditions. Two things differ from this lab: the experiment had noisy gates and measurements, and its factor is in logical error per round of repeated checks. The comparison to take away is the shape: a roughly constant factor per step, which is the signature of being below threshold.",
        ],
        callout: "Each step of two in distance divides the error by about Λ. In the lab, Λ is about 2.5 at p = 0.03 and 1.5 at p = 0.05 for bit flips, shrinking toward 1 at the crossing.",
      },
    ],
    tryIt: [
      { label: "Lab, Below threshold tab: slide p from 0.02 to 0.06 and watch Λ change", href: "/surface-code-lab" },
      { label: "Research: Google below-threshold result (2024)", href: "/research/google-below-threshold-2024" },
      { label: "Hardware: Google Willow", href: "/hardware/google-willow" },
    ],
    faq: [
      { q: "Why does Λ matter more than one logical error rate?", a: "A single rate depends on the hardware. Λ says whether making the code bigger helps and by how much, which decides if the approach scales." },
      { q: "Does Λ stay constant forever?", a: "In theory it tends to a constant for large distances far below threshold. In practice, rare correlated errors can set a floor." },
      { q: "Why is the leading-order estimate low?", a: "It counts only the smallest failing weight. At p = 0.03 heavier failing patterns add noticeably, and more so at larger distance." },
    ],
    related: ["the-threshold", "qubit-overhead-and-resources", "run-a-surface-code-in-code"],
  },
  {
    slug: "qubit-overhead-and-resources",
    title: "Qubit overhead: what a logical qubit costs",
    summary: "A rule of thumb turns a physical error rate and a target into a code distance and a qubit count. See the numbers, what they leave out, and why improving the hardware beats adding qubits.",
    minutes: 9,
    sections: [
      {
        h: "From error rate to distance",
        p: [
          "Take the scaling law of the previous guide as a design formula: the logical error per round is about 0.1 × (p/0.01)^((d + 1)/2), with a circuit-level threshold of about 1 percent. The numbers 0.1 and 1 percent are round figures from the literature as I recall them, and they are not computed by this lab. To reach a target logical error, solve for the smallest odd d that meets it.",
          "The table gives the answers for two hardware qualities and three targets. At a physical error of 0.1 percent, a logical error of 10⁻⁶ needs distance 11, which is 241 physical qubits for one logical qubit. For 10⁻⁹ it needs distance 17, which is 577 qubits. For 10⁻¹² it needs distance 23, 1,057 qubits. At 0.3 percent physical error the same targets need distances 19, 31 and 43, with 721, 1,921 and 3,697 qubits.",
        ],
        table: "resource",
      },
      {
        h: "Hardware quality beats quantity",
        p: [
          "Compare the two rows for 10⁻⁹. Tripling the physical error from 0.1 to 0.3 percent more than triples the qubits per logical qubit, 577 against 1,921, a factor of 3.3. In other words, a threefold improvement in gate quality saves about two thirds of the qubits. The relation is steep because the exponent (d + 1)/2 depends on how far p is below threshold: a smaller ratio p/p_threshold needs a smaller exponent, hence a smaller distance.",
          "As the physical error approaches the threshold the numbers explode. At 0.8 percent physical error the rule of thumb needs a distance of 165 for a 10⁻⁹ target, which is 54,449 qubits for one logical qubit (this page’s arithmetic from the formula), and at 1 percent it has no answer at all. This is why the leading hardware programmes concentrate on pushing gate errors down before scaling up.",
        ],
      },
      {
        h: "What the formula leaves out",
        list: [
          "Routing and space. Logical qubits need room to move and to interact. Operations between logical qubits are done by lattice surgery, which merges and splits patches, and designs usually reserve a good deal of extra area. The overhead from this alone can be a multiple of the qubit count shown.",
          "Non-Clifford gates. The surface code handles some gates cheaply but not the T gate, which needs distilled magic states made in dedicated factories. For many algorithms the factories take more area than the data patches.",
          "Decoding hardware. The decoder has to keep pace with measurements arriving about every microsecond, which is an engineering cost not counted in qubits.",
          "Correlated errors. Cosmic rays and leakage can hit many qubits together, which breaks the independent-error assumption that the scaling law rests on.",
          "Time. A logical operation takes d rounds of checks, so a larger distance is also slower.",
        ],
        p: ["So the table’s qubit counts are a floor for one idle logical qubit, not a prediction for a machine. Published resource estimates for useful algorithms land in the range of millions of physical qubits, as I recall; the calculator page on this site lets you try the assumptions yourself."],
      },
      {
        h: "Other codes",
        p: [
          "The surface code is attractive for locality, not for efficiency. Newer families, quantum low-density parity-check codes, promise to store many logical qubits in fewer physical qubits, at the price of longer-range connections that some hardware cannot supply. Which approach wins will depend on the hardware, and this lab does not model them.",
        ],
        callout: "A rule of thumb gives about 577 qubits per logical qubit at 0.1% physical error and a 10⁻⁹ target, and 1,921 at 0.3%. Routing, magic states and decoding are on top.",
      },
    ],
    tryIt: [
      { label: "Lab, Resources tab: change the physical error and read off the distance", href: "/surface-code-lab" },
      { label: "Calculator: Surface code overhead", href: "/calculators/surface-code-overhead-calculator" },
      { label: "Dictionary: Lattice surgery", href: "/dictionary/lattice-surgery" },
    ],
    faq: [
      { q: "Is 1,057 qubits per logical qubit realistic?", a: "It is the idle patch size at that distance. A working machine needs more for routing and magic-state factories." },
      { q: "Why odd distances?", a: "With an even distance, a pattern of d/2 errors can be exactly tied between two explanations, which wastes qubits. Odd distances avoid that." },
      { q: "Do these numbers come from the lab’s simulation?", a: "No. The resource table uses a rule of thumb, labelled as such. The simulated parts are the threshold and scaling tables." },
    ],
    related: ["below-threshold-scaling", "the-threshold", "what-is-the-surface-code"],
  },
  {
    slug: "run-a-surface-code-in-code",
    title: "Run a surface code in code",
    summary: "A short Python program builds the distance-3 surface code, checks it, and computes the exact optimal logical failure chance with no quantum library. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds the faces of the distance-3 code, checks that X and Z checks overlap evenly, groups all 512 bit-flip patterns by syndrome and by logical class, and then computes two failure chances exactly. One is for the optimal decoder, which for each syndrome bets on the more likely logical class. The other is for a minimum-weight lookup decoder. It needs only the standard library.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: 9 data qubits, 4 X checks, 4 Z checks, 17 qubits in total; all 9 single-qubit errors corrected; at p = 0.02, 0.05 and 0.10 the maximum-likelihood failure chance is 0.00666, 0.03686 and 0.11969, the lookup decoder gives the same three values, and a bare qubit gives 0.02, 0.05 and 0.10.",
      },
      {
        h: "Reading the output",
        list: [
          "The counts, 9 + 4 + 4 = 17, agree with the lab’s layout table for distance 3.",
          "The failure chances equal the lab’s exact values to five digits: 0.00666 at p = 0.02, 0.03686 at 0.05 and 0.11969 at 0.10. The lab’s matching decoder was computed from decoding all 512 patterns with its own code, and the Python was written separately, so the agreement is a real cross-check of the layout and of the failure counting.",
          "At p = 0.10 the failure chance, 0.11969, exceeds the bare 0.10, so the code hurts there. That is the pseudo-threshold effect of the earlier guide, with its break-even near 0.075.",
          "The lookup decoder and the optimal decoder agree at all three values. At distance 3 there is no room for a smarter decoder to gain on these.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Change d to 5 to see the cost: there are 2²⁵ patterns, about 33 million, and the dictionary of all patterns will not fit comfortably in memory in pure Python. Sample patterns instead, or decode with a matching library.",
          "Add a measurement-error model and a time dimension to move from code-capacity noise toward circuit-level noise. This is a real step up in difficulty, and the lab does not do it.",
          "For production-scale decoding, use an existing matching decoder package instead of writing your own. I have not run any here, so I do not name specific versions.",
        ],
        p: [
          "A common mistake when building the layout by hand is to put the half-faces on the wrong edges. If the X half-faces are put on the left and right instead of the top and bottom, the result is a different code, with different logical operators. The overlap test in the program, even overlap of every X and Z check, catches some wrong layouts but not all, so also count the checks and confirm that single errors are corrected.",
        ],
        callout: "Distance 3 is small enough to compute exactly with the standard library. The same program reproduces the lab’s exact failure chances.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the distance-3 table on the main page", href: "/surface-code-lab" },
      { label: "Guide: Counting failures exactly at distance 3", href: "/surface-code-lab/counting-failures-exactly" },
    ],
    faq: [
      { q: "Why is the optimal decoder easy here?", a: "There are only 16 syndromes and 512 patterns, so we can sum the probability of every pattern in each logical class. That is hopeless at larger sizes." },
      { q: "Can I use this for distance 5?", a: "Not by brute force in plain Python. Sample patterns, or use a matching decoder package." },
      { q: "Is this a quantum program?", a: "No. It is an exact classical calculation of what the code would do under bit-flip noise, which is what a simulator does." },
    ],
    related: ["counting-failures-exactly", "decoding-by-matching", "the-threshold"],
  },
];
