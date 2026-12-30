import type { DeepProfile } from "../deepTypes";

export const bravyiKitaevCodesLatticeWithBoundary1998Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The preprint’s claims, one by one",
      body: [
        "The paper is easy to over-credit because so much later work grew out of it. Read on its own terms, it makes six claims, and each can be checked against the arXiv full text. The list below keeps the paper’s own names: x-boundary and z-boundary, Aₛ for a vertex check, Bₚ for a face check.",
        "Nothing in the list involves probability: the paper is about which operators are logical and how long the shortest one is, not about how often noise produces them.",
      ],
      bullets: [
        "Claim 1, definition: on any lattice with free edge ends, keep one check per vertex (σˣ on the edges that exist) and one per face (σᶻ on the edges that exist); free ends carry no check.",
        "Claim 2, counting: an n × m patch with two x-pieces and two z-pieces has 2nm + n + m + 1 qubits and 2nm + n + m independent checks, so one encoded qubit.",
        "Claim 3, logical operators: logical Z is σᶻ along a path joining the two x-pieces, logical X is σˣ along a dual path joining the two z-pieces; they anticommute.",
        "Claim 4, distance: d is the shortest path between two border pieces of the same type, min{n + 1, m + 1} for the patch, correcting ⌊(d − 1)/2⌋ errors.",
        "Claim 5, generality: on any surface Q split into x-pieces V and z-pieces V*, the number of encoded qubits is dim H₁(Q, V; Z₂); a disk with k pieces of each type encodes k − 1.",
        "Claim 6, physics: an electric charge can disappear into an x-boundary and a magnetic charge into a z-boundary, the fermionic composite into neither; these are said to be the only two rigid boundaries, with the proof deferred.",
      ],
    },
    {
      heading: "Counting qubits and checks on an n × m patch",
      body: [
        "The paper’s formulas are easy to reproduce once the lattice is pinned down. One concrete reading that matches every count in the paper: take n + 1 rows of m vertices. Each row has m − 1 horizontal edges between its vertices plus one free edge sticking out at each end, so m + 1 horizontal edges per row and (n + 1)(m + 1) in all. Each of the m columns has n vertical edges, nm in all. The free ends on the left and right are the two x-pieces; the top and bottom rows, which have no free ends, are the two z-pieces.",
        "Vertex checks sit on all (n + 1)m vertices; those in the top and bottom rows touch three edges, the rest four. Face checks sit between consecutive rows, m + 1 per gap, so n(m + 1) in all; the two end faces in each gap are bounded by three edges because their fourth side is open. QuantumAtlas built this lattice in Python for six sizes, checked that every vertex check commutes with every face check, and computed the rank of each family over the two-element field. In every case all checks are independent and exactly one qubit is left over. A brute-force search for the lightest logical operator then gave the two distances shown.",
      ],
      table: {
        caption: "Bravyi–Kitaev n × m patches. Qubit and check counts follow the paper’s formulas; the encoded-qubit count, both distances and the independence of the checks were computed for this page by building each lattice in Python (30 December 2026).",
        headers: ["Patch n × m", "Qubits", "Face checks", "Vertex checks", "Encoded qubits", "σᶻ distance (m + 1)", "σˣ distance (n + 1)", "Paper’s d"],
        rows: [
          ["2 × 2", "13", "6", "6", "1", "3", "3", "3"],
          ["2 × 3 (paper’s example)", "18", "8", "9", "1", "4", "3", "3"],
          ["2 × 4", "23", "10", "12", "1", "5", "3", "3"],
          ["3 × 3", "25", "12", "12", "1", "4", "4", "4"],
          ["3 × 4", "32", "15", "16", "1", "5", "4", "4"],
          ["4 × 4", "41", "20", "20", "1", "Not searched", "Not searched", "5"],
        ],
      },
      after: [
        "The table makes one thing visible that the paper’s single formula hides. On a rectangle the two error types face different distances: a σᶻ chain has to cross the patch the long way, from x-piece to x-piece, while a σˣ chain crosses the short way. So the 2 × 3 example spends five qubits more than the 2 × 2 square and gains protection against one error type only. Dennis and coauthors later remarked that such asymmetric planar codes can pay off when one kind of error is more common.",
      ],
    },
    {
      heading: "Worked example: the 2 × 3 patch edge by edge",
      body: [
        "This walk-through uses the paper’s own 2 × 3 size, laid out as in the previous section, so that each step can be checked by hand. Label the three vertex rows top, middle and bottom, and the three vertices in each row left, centre and right.",
      ],
      bullets: [
        "Step 1, edges: each row has 2 horizontal edges between its 3 vertices plus a free edge at each end, so 4 per row and 12 in all; each of the 3 columns has 2 vertical edges, so 6. Total 18 qubits, matching 2nm + n + m + 1 = 12 + 2 + 3 + 1.",
        "Step 2, vertex checks: 9 vertices. The 6 in the top and bottom rows touch 3 edges each, the 3 in the middle row touch 4. Each check is σˣ on those edges.",
        "Step 3, face checks: 2 gaps between rows, 4 faces per gap, 8 in all. In each gap the leftmost and rightmost faces are open on the outside and have 3 edges; the 2 inner faces have 4. Each check is σᶻ on those edges.",
        "Step 4, the leftover qubit: rank computations give 9 independent vertex checks and 8 independent face checks. On the torus one vertex check and one face check would be redundant; here none is. 18 − 17 = 1 encoded qubit.",
        "Step 5, a single σᶻ error on an interior horizontal edge anticommutes with the two vertex checks at its ends: two excitations, as on the torus.",
        "Step 6, the same error on the free edge at the left end of the middle row touches only one vertex, because its other end is free. One excitation appears. This is the x-boundary absorbing an electric charge, and it is the reason a decoder for this code may pair an excitation with the border instead of with another excitation.",
        "Step 7, logical Z: σᶻ on all 4 horizontal edges of one row, free end to free end. Each vertex in that row touches 2 of the 4 edges and every other vertex touches none, so it commutes with all vertex checks; it is not a product of face checks, so it acts on the encoded qubit. Weight 4.",
        "Step 8, logical X: σˣ on the 3 horizontal edges that sit in the same column position in the three rows, a dual path from the top z-piece to the bottom one. Each face touches 0 or 2 of these edges, so it commutes with all face checks. Weight 3. It shares exactly 1 edge with logical Z, so the two anticommute.",
        "Step 9, the distances: the lightest σᶻ-type logical has weight 4 and the lightest σˣ-type logical weight 3, both confirmed by exhaustive search. The paper’s d = min{3, 4} = 3.",
      ],
    },
    {
      heading: "What the extra column buys: exact failure counts",
      body: [
        "The distance says which error patterns are guaranteed to be fixed. It does not say how often a real decoder fails. To show what the asymmetry of the paper’s example means in practice, QuantumAtlas enumerated every error pattern on the 2 × 3 patch and on the 13-qubit 2 × 2 square: all 2¹⁸ = 262,144 and 2¹³ = 8,192 patterns, once for σˣ errors and once for σᶻ errors. The noise model is the simplest one, often called code capacity: each qubit independently suffers the error with probability p, checks are measured once and perfectly, and the decoder looks up, for each syndrome, the lightest error that produces it, breaking ties by a fixed ordering of the qubits. A pattern fails when error plus correction equals a logical operator.",
        "These numbers illustrate the code’s structure; they are not hardware predictions, and the break-even points are not thresholds.",
      ],
      table: {
        caption: "Exact code-capacity results for two Bravyi–Kitaev patches with a minimum-weight lookup decoder. Failing patterns are counted by weight; P_L is the logical failure probability. Computed for this page by exhaustive enumeration in Python with NumPy, 30 December 2026.",
        headers: ["Patch and error type", "Failing weight-1", "Failing weight-2", "Failing weight-3", "P_L at p = 1%", "P_L at p = 0.1%", "Break-even p (P_L = p)"],
        rows: [
          ["2 × 2, σˣ or σᶻ errors (d = 3 both)", "0 of 13", "25 of 78", "165 of 286", "2.39 × 10⁻³", "2.49 × 10⁻⁵", "5.06%"],
          ["2 × 3, σˣ errors (distance 3)", "0 of 18", "36 of 153", "411 of 816", "3.43 × 10⁻³", "3.58 × 10⁻⁵", "3.28%"],
          ["2 × 3, σᶻ errors (distance 4)", "0 of 18", "9 of 153", "227 of 816", "9.74 × 10⁻⁴", "9.08 × 10⁻⁶", "8.86%"],
        ],
      },
      after: [
        "Against σᶻ errors the longer patch is about 2.5 times better than the square at p = 1 percent, because the logical Z string is one edge longer. Against σˣ errors it is worse than the square, 3.43 × 10⁻³ against 2.39 × 10⁻³, because it has the same distance 3 but more qubits, so more two-error patterns can fool the decoder: 36 instead of 25. And even the distance-4 direction has 9 failing two-error patterns, which is what an even distance means: some weight-2 errors share a syndrome with a different weight-2 error that completes a logical string, and a tie-break has to guess.",
      ],
      code: {
        caption: "Rebuild the paper’s 2 × 3 lattice, count encoded qubits by rank, and check the single-excitation effect at the x-boundary. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: qubits 18 vertex checks 9 face checks 8 / encoded qubits 1 / checks hit by Z on a dangling edge: 1",
        lines: [
          "import numpy as np",
          "n, m = 2, 3                                  # the paper’s own 2 x 3 example",
          "H = {(r, c): i for i, (r, c) in enumerate((r, c) for r in range(n + 1) for c in range(m + 1))}",
          "V = {(r, c): len(H) + i for i, (r, c) in enumerate((r, c) for r in range(n) for c in range(m))}",
          "N = len(H) + len(V)",
          "vert = [[H[r, c], H[r, c + 1]] + ([V[r - 1, c]] if r else []) + ([V[r, c]] if r < n else [])",
          "        for r in range(n + 1) for c in range(m)]",
          "face = [[H[r, c], H[r + 1, c]] + ([V[r, c - 1]] if c else []) + ([V[r, c]] if c < m else [])",
          "        for r in range(n) for c in range(m + 1)]",
          "def rank(rows):",
          "    M = np.zeros((len(rows), N), dtype=np.uint8)",
          "    for i, s in enumerate(rows): M[i, s] = 1",
          "    r = 0",
          "    for col in range(N):",
          "        p = [i for i in range(r, len(M)) if M[i, col]]",
          "        if not p: continue",
          "        M[[r, p[0]]] = M[[p[0], r]]",
          "        for i in range(len(M)):",
          "            if i != r and M[i, col]: M[i] ^= M[r]",
          "        r += 1",
          "    return r",
          "print(\"qubits\", N, \"vertex checks\", len(vert), \"face checks\", len(face))",
          "print(\"encoded qubits\", N - rank(vert) - rank(face))",
          "print(\"checks hit by Z on a dangling edge:\", sum(H[1, 0] in s for s in vert))",
        ],
      },
    },
    {
      heading: "Relative homology in plain terms",
      body: [
        "The paper’s general result is phrased with the group H₁(Q, V; Z₂), which looks forbidding but encodes a simple procedure. A 1-chain is just a set of edges. On a closed surface, a cycle is a set of edges in which every vertex is touched an even number of times, and two cycles are equivalent when they differ by the boundary of a set of faces. A relative cycle relaxes the first rule: vertices on the x-boundary pieces V are allowed to be touched an odd number of times. The paper gives a neat equivalent: glue all the free ends together into one imaginary point, and a relative cycle becomes an ordinary cycle through that point.",
        "Why this matters for the code: a σᶻ string commutes with a vertex check exactly when it touches that vertex an even number of times. Free ends have no check, so a string may end there at no cost. Strings that are products of face checks change nothing. So the σᶻ-type logical operators, up to checks, are exactly the relative cycles up to boundaries: H₁(Q, V; Z₂). The σˣ side uses the dual lattice and the z-pieces V*, and the paper shows the two groups have the same dimension, so σᶻ and σˣ logicals pair up into qubits.",
        "Counting on a disk shows the k − 1 rule without any algebra. Number the x-pieces V₁ to V_k around the border. A σᶻ string from V₁ to V₂ is nontrivial; so is one from V₂ to V₃; a string from V₁ to V₃ is equivalent to the product of those two, because the pair can be deformed into it across the face checks in between. So the independent strings are V₁–V₂, V₂–V₃, up to V_{k−1}–V_k, which is k − 1 of them. With k = 2, the ordinary four-sided patch, that is 1 qubit. The paper’s Figure 4 draws k = 4, eight border pieces, which stores 3 qubits. Dennis and coauthors later stated the same count as e rough edges separated by e smooth edges encoding e − 1 qubits.",
      ],
    },
    {
      heading: "Boundaries as places where anyons disappear",
      body: [
        "The final section explains why there are exactly two boundary types, using the anyon picture. In the toric code, a σᶻ error creates a pair of vertex excitations, which Kitaev called electric charges, and a σˣ error creates a pair of face excitations, magnetic charges. A charge cannot vanish alone in the bulk: moving a magnetic charge around an electric one gives a phase of −1, and that braiding is a global property no local process can remove. Because charges appear and disappear only in pairs, a single error on a torus always lights an even number of checks.",
        "At a border the rule can change. An x-boundary is a place where electric charges can be absorbed: in the worked example, a σᶻ error on a free edge creates one vertex excitation and nothing else, because the other half of the pair has gone into the border. A z-boundary does the same for magnetic charges. The composite particle, an electric and a magnetic charge together, behaves as a fermion, and the paper notes that it can vanish into neither kind of rigid border. Condensed-matter physicists now describe this as anyon condensation at a gapped boundary.",
        "Logical Z is the process of pulling an electric charge out of one x-piece, dragging it across the patch and pushing it into the other x-piece. Logical X does the same with a magnetic charge between z-pieces.",
        "The claim that no other rigid boundary exists is stated without proof; the paper points to a Kitaev paper on solid-state anyons listed as in preparation. A systematic theory of gapped boundaries for lattice models appeared much later, notably in Kitaev and Kong’s Models for gapped boundaries and domain walls, first posted in 2011, which ties boundary types to module categories over the bulk’s tensor category.",
      ],
    },
    {
      heading: "From the 1998 square patch to rotated patches",
      body: [
        "With n = m = d − 1 the Bravyi–Kitaev patch has distance d and d² + (d − 1)² data qubits, the same count Dennis and coauthors give for a planar code of distance L. Adding one measurement qubit per check gives (2d − 1)². A torus of side d needs 2d² qubits but stores two logical qubits, so d² per logical qubit. Bombin and Martin-Delgado in 2007 measured codes by the ratio n/d² and reported that typical planar surface codes have a ratio near 2 while the best ones reach 1. Tilting the square lattice by 45 degrees gives a rotated patch with d² data qubits and d² − 1 checks, still with two boundary types alternating around four sides.",
      ],
      table: {
        caption: "Qubits per logical qubit by layout. All values computed for this page from the counting formulas; the rotated totals match the 2d² − 1 formula quoted in Google Quantum AI’s 2024 paper.",
        headers: ["Distance d", "Torus (per logical qubit)", "Bravyi–Kitaev square, data", "Bravyi–Kitaev square, with check qubits", "Rotated, data", "Rotated, with check qubits", "Square ÷ rotated, data"],
        rows: [
          ["3", "9", "13", "25", "9", "17", "1.44"],
          ["5", "25", "41", "81", "25", "49", "1.64"],
          ["7", "49", "85", "169", "49", "97", "1.74"],
          ["11", "121", "221", "441", "121", "241", "1.83"],
          ["25", "625", "1,201", "2,401", "625", "1,249", "1.92"],
        ],
      },
      after: [
        "The last column approaches 2 as d grows, matching Bombin and Martin-Delgado’s typical-versus-optimal ratio. So the rotated layout halves the qubit bill without changing the idea the 1998 paper contributed: a flat patch, local checks, and two boundary types that alternate.",
      ],
    },
    {
      heading: "Flat patches on real chips",
      body: [
        "Planar patches moved from paper to hardware in 2021 and 2022, judged by the arXiv posting dates. The table lists the experiments whose papers were opened for this page, with the authors’ reported values. All use the rotated layout, with d² data qubits and d² − 1 measurement qubits, and all decode with variants of minimum-weight matching or neural-network decoders that came long after 1998. The figures are a snapshot of the sources cited here, not a complete list.",
      ],
      table: {
        caption: "Surface-code memory experiments with a flat two-boundary patch. Values as reported by the authors in the arXiv versions opened on 30 December 2026.",
        headers: ["Report", "Distance", "Physical qubits in the patch", "Reported logical error", "Other reported figures"],
        rows: [
          ["Krinner and colleagues, arXiv December 2021", "3", "17", "3% per cycle, runs with detected leakage rejected", "1.1 µs cycle; matching decoder in post-processing"],
          ["Google Quantum AI, arXiv July 2022", "3 and 5", "17 (each of four quadrants) and 49 on a 72-qubit chip", "3.028% ± 0.023% (d = 3) and 2.914% ± 0.016% (d = 5) per cycle", "Comparison over 25 cycles"],
          ["Google Quantum AI, arXiv August 2024", "3, 5 and 7", "101 at d = 7 (49 data, 48 measure, 4 leakage removal) on a 105-qubit chip", "0.143% ± 0.003% per cycle at d = 7", "Λ = 2.14 ± 0.02; 2.4 ± 0.3 times longer life than best physical qubit"],
        ],
      },
      after: [
        "The 2022 Google result is the first in this list where the larger patch beat the smaller one, by (3.028 − 2.914)/3.028 ≈ 3.8 percent. The 2024 values from the same team, about 6.50 × 10⁻³, 3.03 × 10⁻³ and 1.43 × 10⁻³ per cycle at distances 3, 5 and 7, fall by factors of 2.15 and 2.12 per step, consistent with their stated Λ of 2.14. None of this tests a claim of the 1998 paper, which gave no rates; it shows that hardware groups chose its patch geometry.",
      ],
    },
    {
      heading: "Often credited to this paper, but found elsewhere",
      body: [
        "Because the planar surface code is usually traced back to Bravyi and Kitaev, several ideas are attributed to this preprint that it does not contain. The table separates them, using the sources opened for this page.",
      ],
      table: {
        caption: "What the 1998 preprint contains, compared with ideas often attributed to it. Sources as cited on this page.",
        headers: ["Idea", "In the 1998 preprint?", "Where it appears"],
        rows: [
          ["Flat patch with two alternating boundary types, one logical qubit", "Yes", "This paper (also related planar constructions by Freedman and Meyer, posted a month earlier)"],
          ["The words rough and smooth for the boundaries", "No; it says x-boundary and z-boundary", "Dennis, Kitaev, Landahl and Preskill, 2002"],
          ["An error threshold (about 11% for bit flips with perfect checks)", "No", "Dennis and coauthors, 2002, via the random-bond Ising model"],
          ["Minimum-weight matching decoder", "No", "Dennis and coauthors, 2002"],
          ["Holes in the lattice as extra qubits", "No; it treats extra border pieces", "Dennis and coauthors, 2002"],
          ["Rotated layout with d² data qubits", "No", "Optimal ratio n/d² = 1 reported by Bombin and Martin-Delgado, 2007"],
          ["Logical gates by splitting and merging patches", "No", "Horsman, Fowler, Devitt and Van Meter, 2012"],
          ["Proof that only two rigid boundaries exist", "Stated, proof deferred", "General theory of gapped boundaries, e.g. Kitaev and Kong, 2011 to 2012"],
        ],
      },
      after: [
        "One cost the paper accepted is still debated: planar patches need d² or more qubits per logical qubit, and codes with better ratios, such as quantum low-density parity-check codes, give up the strict two-dimensional locality the paper was designed to keep.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum codes on a lattice with boundary (arXiv abstract page, quant-ph/9811052)",
      url: "https://arxiv.org/abs/quant-ph/9811052",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the title, the authors S. B. Bravyi and A. Yu. Kitaev, the submission date of 20 November 1998, that only v1 is listed, that no journal reference is given, and the abstract’s description of edge qubits, face and vertex stabilizers, alternating boundary segments and relative homology.",
    },
    {
      title: "Quantum codes on a lattice with boundary (full text)",
      url: "https://arxiv.org/pdf/quant-ph/9811052",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Read the full text: the x-boundary and z-boundary definitions, the counts nm vertical and (n + 1)(m + 1) horizontal edges, 2nm + n + m + 1 qubits, n(m + 1) face and (n + 1)m vertex checks, the 2 × 3 example, d = min{n + 1, m + 1}, the general formula dim H₁(Q, V; Z₂), the k − 1 rule for a disk, and the anyon interpretation. Also opened the ar5iv rendering for the affiliations, the grant acknowledgement and the seven-item reference list.",
    },
    {
      title: "Projective plane and planar quantum codes",
      url: "https://arxiv.org/abs/quant-ph/9810055",
      publisher: "arXiv (M. H. Freedman and D. A. Meyer)",
      note: "Opened 30 December 2026. Checked the submission date of 18 October 1998, the abstract’s single-qubit codes from cell divisions of the projective plane, the identification of one of them with Shor’s 9-qubit code, and the remark that such codes can be realised in a planar region.",
    },
    {
      title: "Fault-tolerant quantum computation by anyons",
      url: "https://arxiv.org/abs/quant-ph/9707021",
      publisher: "arXiv (A. Yu. Kitaev)",
      note: "Opened 30 December 2026. Checked the submission date of 9 July 1997, the abstract on computing by moving and fusing anyons, and the DOI of the later Annals of Physics version.",
    },
    {
      title: "Topological quantum memory (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0110143",
      publisher: "arXiv (E. Dennis, A. Kitaev, A. Landahl, J. Preskill)",
      note: "Opened 30 December 2026. Read the full text section on planar codes: rough (plaquette) and smooth (site) edges, L² + (L − 1)² qubits at distance L, e rough edges separated by e smooth edges encoding e − 1 qubits, holes encoding extra qubits, asymmetric planar codes, the perfect-measurement threshold p_c = 0.1094 ± 0.0002, and the minimum-weight chain found with Edmonds’ perfect matching algorithm in polynomial time. Also checked the abstract page for the 2001 submission date and DOI.",
    },
    {
      title: "Models for gapped boundaries and domain walls",
      url: "https://arxiv.org/abs/1104.5047",
      publisher: "arXiv (A. Kitaev and L. Kong)",
      note: "Opened 30 December 2026. Checked the first submission date of 26 April 2011, the 2012 DOI, and the abstract linking gapped boundaries of lattice models to module categories over the bulk’s tensor category.",
    },
    {
      title: "Optimal resources for topological 2D stabilizer codes: comparative study",
      url: "https://arxiv.org/abs/quant-ph/0703272",
      publisher: "arXiv (H. Bombin and M. A. Martin-Delgado)",
      note: "Opened 30 December 2026. Checked the 2007 submission date, the Physical Review A DOI, and the abstract’s ratio n/d², with typical planar surface codes at 2 and optimal ones at 1.",
    },
    {
      title: "Surface code quantum computing by lattice surgery",
      url: "https://arxiv.org/abs/1111.4022",
      publisher: "arXiv (D. Horsman, A. G. Fowler, S. Devitt, R. Van Meter)",
      note: "Opened 30 December 2026. Checked the abstract: splitting and merging planar code surfaces, the statement that planar codes need fewer qubits for the same strength of error correction, the further saving from a rotated lattice, 53 physical qubits for a CNOT between two distance-3 logical qubits, and the New Journal of Physics DOI.",
    },
    {
      title: "Realizing repeated quantum error correction in a distance-three surface code",
      url: "https://arxiv.org/abs/2112.03708",
      publisher: "arXiv (S. Krinner and colleagues)",
      note: "Opened 30 December 2026. Checked the abstract: 17 physical qubits, distance 3, 1.1 µs cycle, minimum-weight matching in post-processing, 3% error per cycle with leakage-detected runs rejected, and the Nature DOI.",
    },
    {
      title: "Suppressing quantum errors by scaling a surface code logical qubit (full text)",
      url: "https://arxiv.org/pdf/2207.06431",
      publisher: "arXiv (Google Quantum AI)",
      note: "Opened 30 December 2026. Checked in the full text the 72-qubit Sycamore chip, 49 qubits (25 data, 24 measure) at distance 5, 17 qubits per distance-3 quadrant averaged over four quadrants, and the logical errors of 2.914% ± 0.016% and 3.028% ± 0.023% per cycle.",
    },
    {
      title: "Quantum error correction below the surface code threshold (full text)",
      url: "https://arxiv.org/pdf/2408.13687",
      publisher: "arXiv (Google Quantum AI)",
      note: "Opened 30 December 2026. Checked in the full text the 105-qubit processor, the distance-7 patch of 101 qubits (49 data, 48 measure, 4 leakage removal), 0.143% ± 0.003% per cycle, Λ = 2.14 ± 0.02, 2.4 ± 0.3 times the best physical qubit’s lifetime, logical errors of about 6.50 × 10⁻³ and 3.03 × 10⁻³ at distances 3 and 5, and the 2d² − 1 qubit formula.",
    },
    {
      title: "Quantum error correction for quantum memories",
      url: "https://arxiv.org/abs/1302.3428",
      publisher: "arXiv (B. M. Terhal), Reviews of Modern Physics",
      note: "Opened 30 December 2026. Checked the abstract’s scope, with the second half on two-dimensional topological codes and especially the surface code, and the Reviews of Modern Physics DOI.",
    },
  ],
};
