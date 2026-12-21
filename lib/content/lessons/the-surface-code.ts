import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const theSurfaceCodeLesson: Lesson = {
  slug: "the-surface-code",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "The Surface Code",
  seoTitle: "The Surface Code Explained: Toric Code to Rotated Patch, d = 3 Stabilizers Checked in NumPy, Error Chains, Matching, Threshold Formula, Qubit Overhead, Lattice Surgery and Experiments",
  description:
    "How the surface code works, from Kitaev’s toric code to the 17-qubit rotated patch: the eight stabilizers of distance 3 checked for commutation in NumPy, weight-3 logical strings, syndromes as the ends of error chains, the matching picture, an exact and Monte Carlo study of bit-flip noise at distances 3 and 5, Fowler’s threshold formula with worked numbers, qubits per logical qubit at a 10⁻¹² target, measurement errors and d rounds, lattice surgery, and what experiments have shown.",
  intro: [
    "The surface code is the error-correcting code that most superconducting and many neutral-atom roadmaps are built around. Its appeal is practical rather than elegant: every check it needs touches at most four neighbouring qubits on a flat square grid, every check is the same small circuit repeated everywhere, and it tolerates physical error rates that today’s best devices can reach. Its price is overhead. One logical qubit at a useful distance costs hundreds to thousands of physical qubits.",
    "This lesson takes the code apart piece by piece. It starts from Kitaev’s toric code on a doughnut-shaped lattice, flattens it into a patch with two kinds of boundary, and then rotates the patch to reach the 17-qubit distance-3 layout used in experiments. Every claim about that small patch (which checks commute, how many logical qubits it holds, how short its logical operators are, which errors fool it) is checked here by direct computation in NumPy rather than asserted.",
    "The second half connects the small patch to large machines: error chains and matching, how fast the logical error falls with distance, how many physical qubits a logical qubit needs at a 10⁻¹² target, why measurement errors force d rounds of checks, and how lattice surgery turns a memory into a processor. The stabilizer language itself is in The Stabilizer Formalism, and the repetition and Steane codes have their own lesson.",
  ],
  youWillLearn: [
    "How Kitaev’s toric code becomes the planar and then the rotated surface code with d² data and d² − 1 measure qubits.",
    "The exact layout of the four X checks and four Z checks of the distance-3 patch.",
    "Why all eight checks commute, why they leave exactly one logical qubit, and why the shortest logical operators have weight 3, all verified in NumPy.",
    "How a weight-4 Z check is measured with four CNOTs into an ancilla, shown in a 5-qubit circuit widget.",
    "Why a syndrome lights up only the endpoints of an error chain, and how a matching decoder pairs endpoints with each other or with a boundary.",
    "How the logical error falls with distance in an exact count of bit-flip noise at d = 3 and d = 5, and where the curves cross.",
    "How to use the formula P_L ≈ 0.03 (p/p_th)^((d+1)/2) to estimate distance and qubit count for a target logical error.",
    "Why measurement errors require about d rounds, how lattice surgery works, and what experiments have shown.",
  ],
  prerequisites: [
    { slug: "the-stabilizer-formalism", title: "The Stabilizer Formalism" },
    { slug: "repetition-code-and-steane-code", title: "The Repetition Code and the Steane Code" },
  ],
  next: [
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
    { slug: "path-to-fault-tolerance", title: "The Path to Fault Tolerance" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. The stabilizer layouts, commutation and rank checks, logical-operator searches, the exhaustive count of failing error patterns at distances 3 and 5, the Monte Carlo runs, the threshold-formula tables and the circuit predictions were computed in NumPy 2.5.3 (QuantumAtlas calculation); noise strengths in those calculations are illustrations chosen for this page. Circuit widgets are QuantumAtlas simulations of ideal, noiseless circuits. Each reference below was opened on 21 December 2026, and its note says what was checked there. Hardware figures are the authors’ reported values at the date of the source.",
  sections: [
    {
      id: "from-torus",
      heading: "From Kitaev’s torus to a flat patch",
      blocks: [
        p("In 1997 Alexei Kitaev proposed, in “Fault-tolerant quantum computation by anyons”, a two-dimensional system whose excitations could be moved around each other to compute, and whose stored information would be protected by the shape of the system rather than by active intervention. Inside that paper is a concrete code, now called the toric code, which turned out to be more useful than the physics proposal around it."),
        p("Kitaev’s construction, as given in Section 1 of the paper, takes a k × k square lattice drawn on a torus (the surface of a doughnut) and puts one qubit on every edge. A k × k lattice on a torus has k² vertices, k² faces and 2k² edges, so there are n = 2k² qubits. Two kinds of check operator are defined. For every vertex s, the star operator A_s applies X to the four edges that meet at s. For every face p, the plaquette operator B_p applies Z to the four edges around p. The code space is the set of states left unchanged by all of them."),
        math([
          "A_s = ∏ X_e over the 4 edges e touching vertex s",
          "B_p = ∏ Z_e over the 4 edges e bounding face p",
          "code space: A_s|ψ⟩ = |ψ⟩ and B_p|ψ⟩ = |ψ⟩ for every s and p",
        ], "The toric code checks. Each has weight 4, and each qubit appears in at most four checks."),
        p("A star and a plaquette share either no edge or exactly two, because a face touching a vertex uses two of its four edges. Two sign flips cancel, so every A_s commutes with every B_p, and all checks can be measured together."),
        example(
          "Counting the logical qubits of the toric code",
          "There are k² star operators and k² plaquette operators, 2k² checks in all, on 2k² qubits. If they were all independent, they would fix the state completely and leave no room for information.",
          "They are not independent. Multiplying all the stars together gives the identity, because every edge touches exactly two vertices and X·X = I. The same holds for the product of all plaquettes, since every edge borders two faces. So only 2k² − 2 checks are independent.",
          "The number of logical qubits is n minus the number of independent checks: 2k² − (2k² − 2) = 2. Kitaev states this as a code space of dimension 4, which is two qubits.",
          "In NumPy, the GF(2) rank of the check vectors for k = 3, 4 and 5 (18, 32 and 50 qubits) is 16, 30 and 48: two logical qubits every time.",
          "The distance is k. A logical operator must wrap all the way around the torus, which takes at least k edges, and Kitaev’s paper states that the code detects k − 1 errors. A 3 × 3 torus therefore stores 2 logical qubits in 18 data qubits with distance 3."
        ),
        h3("Cutting the torus open"),
        p("Nobody builds a doughnut of qubits. In 1998 Sergey Bravyi and Kitaev described, in “Quantum codes on a lattice with boundary”, how to keep the same local checks on a flat piece of lattice. The edge of the patch gets two types of boundary, alternating: on one the X checks are cut short, on the other the Z checks. A logical operator is then no longer a loop around a hole but a string that runs from one boundary to the opposite boundary of the same type."),
        p("A flat patch with two pairs of boundaries stores one logical qubit rather than two, but it needs only a planar grid with nearest-neighbour connections, which is exactly what a superconducting chip offers. This planar version, measured by a dedicated ancilla qubit at each check, is the surface code of Fowler, Mariantoni, Martinis and Cleland’s 2012 review. In their layout, a distance-d array has (2d − 1)² qubits in all: for d = 5 they count 41 data qubits and 40 measure qubits, 81 in total."),
        h3("Rotating the patch"),
        p("Turning the lattice by 45 degrees and trimming the corners gives the same distance with fewer qubits. In this rotated surface code the data qubits form a d × d square, and every check sits on a square face of that grid, with weight-2 checks along the border. Tomita and Svore’s 2014 study recommended this 17-qubit distance-3 layout for early experiments because of its low cost and good performance. It is the layout used in the experiments described later, and the one used from here on."),
        table(
          ["Code", "Data qubits", "Checks (measure qubits)", "Logical qubits", "Distance"],
          [
            ["Toric, k × k torus", "2k²", "2k² (2k² − 2 independent)", "2", "k"],
            ["Toric, k = 3", "18", "18", "2", "3"],
            ["Planar (unrotated), distance d", "d² + (d − 1)²", "2d(d − 1)", "1", "d"],
            ["Planar, d = 3", "13", "12", "1", "3"],
            ["Rotated, distance d", "d²", "d² − 1", "1", "d"],
            ["Rotated, d = 3", "9", "8", "1", "3"],
          ],
          "Qubit counts for the three versions. The planar counts sum to (2d − 1)², as in Fowler and colleagues’ layout; the rotated counts sum to 2d² − 1. All entries were checked in NumPy."
        ),
      ],
    },
    {
      id: "layout",
      heading: "The distance-3 patch: data qubits, measure qubits, X and Z checks",
      blocks: [
        p("Number the nine data qubits of the distance-3 rotated patch row by row from the top left, so that the top row is 0, 1, 2, the middle row 3, 4, 5 and the bottom row 6, 7, 8. The four square faces between them carry weight-4 checks, arranged like a chessboard. The two faces on the main diagonal (top left and bottom right) are Z checks; the other two are X checks. Four weight-2 checks sit on the border, two of each type, so that every edge of the patch has a boundary of a single type."),
        diagram("surface-patch", "The distance-3 rotated patch drawn on the site: nine black data qubits, four bulk faces and four half-faces on the border, each holding one measure qubit. Z checks and X checks alternate; 9 + 8 = 17 qubits."),
        table(
          ["Check", "Type", "Data qubits", "Weight", "Where it sits"],
          [
            ["S₁", "Z", "0, 1, 3, 4", "4", "top-left face"],
            ["S₂", "Z", "4, 5, 7, 8", "4", "bottom-right face"],
            ["S₃", "Z", "2, 5", "2", "right border"],
            ["S₄", "Z", "3, 6", "2", "left border"],
            ["S₅", "X", "1, 2, 4, 5", "4", "top-right face"],
            ["S₆", "X", "3, 4, 6, 7", "4", "bottom-left face"],
            ["S₇", "X", "0, 1", "2", "top border"],
            ["S₈", "X", "7, 8", "2", "bottom border"],
          ],
          "The eight stabilizers of the distance-3 rotated surface code in the numbering used on this page. Z checks detect X (bit-flip) errors; X checks detect Z (phase-flip) errors."
        ),
        p("The left and right borders carry Z checks, and the top and bottom borders carry X checks. That choice fixes the direction of the logical operators, as the next section shows. Each measure qubit needs a coupler to every data qubit of its check: four in the bulk, two on the border."),
        h3("How the count grows"),
        p("A distance-d rotated patch has d² data qubits and d² − 1 measure qubits, one for each independent check. The total, 2d² − 1, grows as the square of the distance. The planar layout of Fowler and colleagues needs (2d − 1)², which is close to 4d² for large d, so the rotated layout saves almost half the qubits."),
        table(
          ["Distance d", "Data qubits d²", "Measure qubits d² − 1", "Rotated total 2d² − 1", "Planar total (2d − 1)²", "Planar ÷ rotated"],
          [
            ["3", "9", "8", "17", "25", "1.47"],
            ["5", "25", "24", "49", "81", "1.65"],
            ["7", "49", "48", "97", "169", "1.74"],
            ["9", "81", "80", "161", "289", "1.80"],
            ["11", "121", "120", "241", "441", "1.83"],
          ],
          "Qubits per logical qubit for one patch, computed in NumPy. The ratio approaches 2 as d grows."
        ),
        callout("Distance is not qubit count", "The distance d is a length, the side of the patch, not a qubit count. Doubling it roughly quadruples the qubits, which is the main argument for the other code families discussed in The Path to Fault Tolerance."),
      ],
    },
    {
      id: "stabilizers",
      heading: "Weights, commutation and the one logical qubit",
      blocks: [
        p("Three properties make the eight checks a valid code: they commute, they leave exactly one logical qubit, and the lightest undetectable logical operator has weight 3. All three can be tested by machine."),
        h3("Commutation by counting overlaps"),
        p("Two Pauli operators of the same type (both X or both Z) always commute. An X check and a Z check commute if and only if they overlap on an even number of qubits, because each shared qubit contributes one factor of −1 when the order is swapped. So the test reduces to counting overlaps between each of the four X checks and each of the four Z checks."),
        example(
          "Checking all sixteen X–Z pairs by hand",
          "S₅ = X on {1, 2, 4, 5}. Against S₁ = Z{0, 1, 3, 4}: overlap {1, 4}, 2 qubits. Against S₂ = Z{4, 5, 7, 8}: overlap {4, 5}, 2. Against S₃ = Z{2, 5}: overlap {2, 5}, 2. Against S₄ = Z{3, 6}: no overlap, 0.",
          "S₆ = X on {3, 4, 6, 7}. Against S₁: {3, 4}. Against S₂: {4, 7}. Against S₃: none. Against S₄: {3, 6}. All even.",
          "S₇ = X on {0, 1}. Against S₁: {0, 1}. Against S₂, S₃, S₄: none. S₈ = X on {7, 8}. Against S₂: {7, 8}. Against the others: none.",
          "Every one of the sixteen overlaps is 0 or 2, so all eight checks commute. The weight-2 border checks were placed exactly where a weight-4 check would otherwise overlap a neighbour on only one qubit.",
          "NumPy confirms this two ways: by the symplectic product of the binary vectors (all zero), and by building the eight checks as 512 × 512 matrices and testing AB = BA for every pair."
        ),
        h3("Exactly one logical qubit"),
        p("The eight checks are independent: their binary matrix has rank 8 over GF(2). With n = 9 qubits and 8 independent checks, the code space has dimension 2^(9 − 8) = 2, one logical qubit. A second check of the same fact uses the projector onto the code space, the product of (I + S_i)/2 over all eight checks. Its trace is the dimension of the space it projects onto, and NumPy gives exactly 2.0. The same layout rule at d = 5 and d = 7 gives 24 and 48 checks of rank 24 and 48, again leaving one logical qubit."),
        math([
          "k = n − rank(S) = 9 − 8 = 1",
          "Π = ∏ᵢ (I + Sᵢ)/2,   Tr Π = 2 = 2ᵏ",
        ], "Two independent checks that the d = 3 patch stores one qubit. Both computed in NumPy."),
        h3("Logical operators are strings across the patch"),
        p("A logical X must flip the encoded qubit without being detected, so it must commute with every Z check. Take X on the left column, X₀X₃X₆. It overlaps S₁ on {0, 3} and S₄ on {3, 6}, both even, and misses S₂ and S₃. It commutes with every X check trivially. A logical Z must commute with every X check; take Z on the top row, Z₀Z₁Z₂, which overlaps S₇ on {0, 1} and S₅ on {1, 2}. The two strings cross at qubit 0, a single shared position, so they anticommute, as a logical X and Z must."),
        example(
          "Searching for the shortest logical operators",
          "I enumerated all 2⁹ = 512 X-type operators on the nine data qubits and kept those that commute with all four Z checks and anticommute with Z₀Z₁Z₂. The lightest have weight 3, and there are 8 of them: {0, 3, 6}, {1, 3, 6}, {0, 4, 7}, {1, 4, 7}, {2, 5, 7}, {0, 4, 8}, {1, 4, 8}, {2, 5, 8}.",
          "Every one runs from the top border to the bottom border, the two borders that carry X checks. A Pauli X string can end on an X-type border without being noticed, because no Z check sits there to see its end.",
          "The same search for Z-type operators gives 8 lightest ones, also of weight 3, each running from the left border to the right border: {0, 1, 2}, {2, 3, 4}, {0, 1, 5}, {3, 4, 5}, {2, 4, 6}, {4, 5, 6}, {3, 7, 8}, {6, 7, 8}.",
          "No logical operator of weight 1 or 2 exists, so the distance is 3. The eight different weight-3 strings of each type are all equivalent up to multiplication by checks; for example X₁X₃X₆ = X₀X₃X₆ · S₇, since S₇ = X₀X₁."
        ),
      ],
    },
    {
      id: "measuring",
      heading: "Measuring one plaquette",
      blocks: [
        p("Each check is measured by its own measure qubit (an ancilla), prepared in |0⟩ at the start of every cycle. Fowler and colleagues describe the two circuits in Section IV of their review. For a Z check, four CNOTs run from the four data qubits (controls) into the measure qubit (target), followed by a measurement of the measure qubit. For an X check, the measure qubit is put into |+⟩ with a Hadamard, acts as the control of four CNOTs onto the data qubits, and is rotated back with a second Hadamard before readout."),
        p("Why does the Z-check circuit work? Each CNOT adds its control’s bit value to the ancilla modulo 2. After four of them, the ancilla holds the XOR of the four data bits, which is the eigenvalue of Z₁Z₂Z₃Z₄ written as 0 (for +1) or 1 (for −1). Crucially, every term of a superposition with the same parity sends the ancilla to the same value, so reading the ancilla reveals the parity and nothing else."),
        circuit({
          title: "A weight-4 Z check on an even-parity superposition",
          n: 5,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.CX(0, 4)], [g.CX(1, 4)], [g.CX(2, 4)], [g.CX(3, 4)]],
          shots: 1024,
          predict: "Qubits q0 to q3 are the four data qubits of one Z face and q4 is its measure qubit. H and a CNOT put the data into (|0000⟩ + |0011⟩)/√2, where both terms have even parity. Four CNOTs then copy the parity into q4. What do you expect q4 (the leftmost bit) to read, and does the data superposition survive?",
          explain: "Half the shots read 00000 and half read 00011: q4 is 0 every time, and the data stay in both branches. The check reports even parity without choosing between |0000⟩ and |0011⟩. Results show q0 as the rightmost bit, so the measure qubit q4 is the leftmost digit. Ideal, noiseless simulation; QuantumAtlas simulation.",
        }),
        circuit({
          title: "The same Z check after one X error",
          n: 5,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.X(2)], [g.CX(0, 4)], [g.CX(1, 4)], [g.CX(2, 4)], [g.CX(3, 4)]],
          shots: 1024,
          predict: "Same preparation, but an X gate on data qubit q2 stands in for a bit-flip error before the check. Both branches now have odd parity. What does q4 read now?",
          explain: "Half the shots read 10100 and half 10111. The leftmost bit, q4, is 1 in every shot, flagging the error, while q0 and q1 are still found in both of their branches (00 or 11). In NumPy the probabilities are exactly 0.5 and 0.5. The X gate represents an error; the simulator itself adds no noise. Results show q0 as the rightmost bit. QuantumAtlas simulation.",
        }),
        p("On hardware the order of the four CNOTs matters, because an error on the measure qubit halfway through the sequence spreads to the data qubits that come after it. Fowler and colleagues use a specific zig-zag order, shown in their Figure 1 and constrained by their Appendix B."),
      ],
    },
    {
      id: "chains",
      heading: "Syndromes mark the ends of error chains",
      blocks: [
        p("A single X error on an interior data qubit anticommutes with the Z checks that contain it. In the bulk that is two Z checks, one on each side, so one error lights two checks. Now add an X error on the next qubit along. The Z check between the two errors contains both, sees two flips, and returns to its normal value. Only the checks at the two ends stay lit. However long the chain grows, its interior is invisible: each check along it sees two flips and cancels."),
        example(
          "Growing a chain on the distance-5 patch",
          "Use a d = 5 rotated patch with data qubits at (column, row), row 0 at the top, and the same chessboard rule as the d = 3 patch. I computed which Z checks fire in NumPy.",
          "One X error at (1, 1): two Z checks fire, the face covering columns 0–1, rows 0–1 and the face covering columns 1–2, rows 1–2.",
          "Errors at (1, 1) and (2, 1): two checks fire, the face covering columns 0–1, rows 0–1 and the face covering columns 2–3, rows 0–1. The face between them saw both errors and stayed quiet.",
          "Errors at (1, 1), (2, 1), (3, 1): still two checks fire, now the faces at the far ends of the three-qubit chain. Three errors, two lit checks.",
          "Errors at (0, 2) and (1, 2): one bulk face fires, and so does the weight-2 Z check on the left border. A chain that reaches the left edge ends on a border check."
        ),
        p("A chain can also end on a boundary where no check sees it. An X chain that touches the top or bottom border (the X-type borders) produces no Z-check signal at that end, which is how the logical strings of the previous section escape detection entirely: they end on boundaries at both ends. For the decoder this means that a lit check may be paired either with another lit check or with the nearest boundary of the right type."),
        table(
          ["What happened", "Lit Z checks", "What the decoder sees"],
          [
            ["No error", "none", "nothing"],
            ["One interior X error", "2", "a pair of neighbouring endpoints"],
            ["Chain of m X errors", "2 (the ends)", "a pair m steps apart"],
            ["Chain ending on a Z border", "1 in the bulk, 1 on the border", "a pair, one at the edge"],
            ["Chain ending on an X border", "1", "a single endpoint, to be matched to that border"],
            ["Chain from top border to bottom border", "0", "nothing: a logical X error"],
          ],
          "The endpoint rule for X errors and Z checks. Z errors and X checks behave the same way with the roles of the borders swapped."
        ),
      ],
    },
    {
      id: "matching",
      heading: "Decoding as matching",
      blocks: [
        p("The decoder receives only the lit checks and must guess a correction. The natural guess under independent errors is the shortest set of chains that explains them, because each extra error costs another factor of the small probability p. That becomes a graph problem: put a node at each lit check, and connect every pair of nodes (and every node to its nearest boundary) by an edge whose length is the number of data qubits between them. The best correction is a minimum-weight perfect matching, a pairing of all nodes with the smallest total length. Dennis, Kitaev, Landahl and Preskill’s “Topological quantum memory” formulated recovery protocols for surface codes and showed a nonzero error threshold below which large codes protect information arbitrarily well; Fowler and colleagues decode their simulations with Edmonds’ minimum-weight perfect-matching algorithm."),
        p("Matching fails when the shortest explanation is the wrong one. The correction then combines with the real error into a string that runs from one boundary to the other, which is a logical operator, and the error is silently converted into a logical flip."),
        example(
          "A three-error chain that fools the decoder at distance 5",
          "Put X errors at (1, 0), (1, 1) and (1, 2): a vertical chain of three starting at the top border. Its top end is on an X-type border, so it lights nothing. Its bottom end lights one Z check, the face covering columns 0–1, rows 2–3.",
          "The decoder sees a single lit check and must match it to a boundary. Upward to the top border takes 3 corrections; downward to the bottom border takes 2, through (0, 3) and (0, 4). The minimum-weight choice is downward.",
          "Error plus correction now runs from the top border to the bottom border through five data qubits: a logical X. My NumPy decoder reports a logical failure for this pattern.",
          "Two errors in the same column would have been matched correctly, because the shorter way back is then the true one. That is the meaning of distance 5: up to ⌊(5 − 1)/2⌋ = 2 errors are always corrected, and some patterns of 3 are not."
        ),
        p("Real decoders work on much larger graphs that include time as a third direction (see the section on measurement errors). Speed matters as much as accuracy: Higgott and Gidney’s Sparse Blossom algorithm, released in version 2 of the PyMatching library, is reported in its abstract to decode distance-17 surface code circuits at 0.1% circuit-level noise in less than one microsecond per round on a single core. Other decoders are covered in Magic States and Decoders."),
      ],
    },
    {
      id: "simulation",
      heading: "A small simulation: bit-flip noise at distances 3 and 5",
      blocks: [
        p("The cleanest test of the code is the simplest noise model, called code capacity: each data qubit independently suffers an X error with probability p, checks are measured perfectly, and the decoder is a lookup table that maps each syndrome to the lightest error that produces it. At d = 3 the four Z checks give 16 syndromes; at d = 5 the twelve give 4,096. For both I built the table by brute force and then, instead of sampling, ran every one of the 2⁹ and 2²⁵ (about 33.5 million) error patterns through it, counting how many of each weight end in a logical flip."),
        example(
          "From failure counts to an exact logical error rate",
          "At d = 3, no single error fails, 18 of the 36 two-error patterns fail, and the counts for weights 3 to 9 are 56, 57, 69, 28, 18, 9, 1.",
          "The logical error rate is the sum over weights w of (count at w) × pʷ(1 − p)^(9 − w). For small p the first term dominates: P_L ≈ 18p².",
          "At d = 5, every pattern of weight 1 or 2 is corrected, and 292 patterns of weight 3 fail (out of 2,300), so P_L ≈ 292p³ for small p.",
          "At p = 0.01: d = 3 gives 1.73 × 10⁻³ and d = 5 gives 2.71 × 10⁻⁴, a ratio of 6.4. At p = 0.001 the values are 1.79 × 10⁻⁵ and 2.90 × 10⁻⁷, a ratio of 62.",
          "The exponents 2 and 3 are (d + 1)/2 for d = 3 and 5: the fewest errors that can fool a distance-d code."
        ),
        table(
          ["Physical p", "P_L at d = 3", "P_L at d = 5", "Ratio d=3 ÷ d=5"],
          [
            ["0.001", "1.79 × 10⁻⁵", "2.90 × 10⁻⁷", "61.8"],
            ["0.01", "1.73 × 10⁻³", "2.71 × 10⁻⁴", "6.38"],
            ["0.03", "1.44 × 10⁻²", "6.27 × 10⁻³", "2.30"],
            ["0.05", "3.69 × 10⁻²", "2.45 × 10⁻²", "1.50"],
            ["0.09", "1.01 × 10⁻¹", "9.97 × 10⁻²", "1.01"],
            ["0.12", "1.58 × 10⁻¹", "1.77 × 10⁻¹", "0.89"],
            ["0.20", "3.08 × 10⁻¹", "3.71 × 10⁻¹", "0.83"],
          ],
          "Exact logical error rates for code-capacity bit-flip noise with a minimum-weight lookup decoder, from exhaustive enumeration in NumPy (QuantumAtlas calculation)."
        ),
        p("The ratio in the last column plays the role of the suppression factor Λ: how much one step of 2 in distance helps. It is large when p is small and shrinks towards 1 as p grows. The two curves cross at p ≈ 0.093, and above that the bigger code is worse. That crossing is a small-size estimate of the threshold for this toy model; with perfect measurements it is far above the thresholds that apply when the check circuits themselves are noisy. The d = 3 code also beats an unprotected qubit only while P_L < p, which holds below p ≈ 0.075 (and for d = 5, below p ≈ 0.083)."),
        p("As a check on the enumeration I also sampled 200,000 random error patterns per value of p at d = 3 with a fixed random seed. At p = 0.01 the sampled logical error rate was 0.00172 ± 0.00009 against the exact 0.00173, and at p = 0.10 it was 0.1194 ± 0.0007 against 0.1197. Every sampled point fell within about one standard error of the exact value."),
        diagram("error-threshold", "Schematic curves, not data: below threshold a bigger code gives a lower logical error, above threshold a higher one. The table above is a small exact version of the same picture."),
      ],
    },
    {
      id: "threshold",
      heading: "The threshold formula and qubits per logical qubit",
      blocks: [
        p("For realistic noise every step of the check circuits can fail: gates, idling, measurement, reset. Fowler and colleagues simulated exactly that, with errors on every step of the check circuits and decoding by matching, and found a per-step threshold of p_th = 0.57%, which their Figure 4 caption says corresponds to roughly 4% per full cycle. Below threshold they fit the logical X error per cycle with a simple power law (their Eqs. 10 and 11):"),
        math([
          "P_L ≈ 0.03 (p/p_th)^(d_e),    d_e = (d + 1)/2 for odd d",
          "P_L(d + 2) / P_L(d) = p/p_th,  so  Λ ≈ p_th/p",
        ], "Fowler and colleagues’ scaling law, and the suppression factor it implies."),
        p("The exponent (d + 1)/2 is the same one that appeared in the simulation: it counts the fewest faults that can complete a logical string. Each step of 2 in distance multiplies P_L by p/p_th, so the suppression factor Λ is the ratio p_th/p. Halving the physical error doubles Λ."),
        example(
          "Worked numbers with p = 10⁻³ and p_th = 10⁻²",
          "Take a round illustrative threshold of 1% and a physical error rate of 0.1%, so p/p_th = 0.1 and Λ = 10. Use Fowler and colleagues’ prefactor 0.03.",
          "d = 3: d_e = 2, P_L = 0.03 × 0.1² = 3 × 10⁻⁴. d = 5: 3 × 10⁻⁵. d = 7: 3 × 10⁻⁶. Every step of 2 gains a factor of 10.",
          "For P_L ≤ 10⁻¹² we need 0.1^(d_e) ≤ 10⁻¹²/0.03, so d_e ≥ log₁₀(3 × 10¹⁰) = 10.48, hence d_e = 11 and d = 21, with P_L = 3 × 10⁻¹³.",
          "A rotated d = 21 patch costs 2 × 21² − 1 = 881 physical qubits; Fowler and colleagues’ planar layout would need (2 × 21 − 1)² = 1,681.",
          "With their own threshold of 0.57% instead, p/p_th = 0.175 and Λ = 5.7. Then d_e ≥ 13.86, so d = 27 with P_L = 7.9 × 10⁻¹³, costing 1,457 qubits rotated or 2,809 planar."
        ),
        table(
          ["p", "p_th", "Λ = p_th/p", "Distance for P_L ≤ 10⁻¹²", "Rotated 2d² − 1", "Planar (2d − 1)²"],
          [
            ["10⁻⁴", "1%", "100", "11", "241", "441"],
            ["5 × 10⁻⁴", "1%", "20", "17", "577", "1,089"],
            ["10⁻³", "1%", "10", "21", "881", "1,681"],
            ["10⁻³", "0.57%", "5.7", "27", "1,457", "2,809"],
            ["2 × 10⁻³", "1%", "5", "29", "1,681", "3,249"],
            ["3 × 10⁻³", "1%", "3.3", "41", "3,361", "6,561"],
            ["5 × 10⁻³", "1%", "2", "69", "9,521", "18,769"],
          ],
          "Smallest odd distance meeting P_L ≤ 10⁻¹² per cycle under P_L = 0.03 (p/p_th)^((d+1)/2), and qubits for one patch. My arithmetic in NumPy on an idealised law; 1% is an illustrative threshold, 0.57% is Fowler and colleagues’ simulated value."
        ),
        p("Below threshold, a stricter target costs little, since each extra factor of Λ needs only two more units of distance. Near threshold the cost explodes: at Λ = 2 one patch needs almost 10,000 qubits. Fowler and colleagues’ own introduction, assuming an error rate about one-tenth of threshold for a factoring machine, quotes about 14,500 physical qubits per logical qubit for its computational qubits, with the magic-state factories counted separately. It comes from their whole architecture, not from the one-line formula. Measured values of Λ on real chips, and what they imply, are worked through in Quantum Error Correction and The Path to Fault Tolerance."),
        diagram("lambda-scaling", "The site’s Λ chart: logical error per cycle against distance for Λ = 2.14, 4 and 10, all anchored at Google’s measured distance-7 point (only the Λ = 2.14 line is measured; the others are what-ifs). Each step of 2 in distance divides the error by Λ, as in the formula above."),
      ],
    },
    {
      id: "time",
      heading: "Measurement errors and the space-time picture",
      blocks: [
        p("So far the checks were perfect. In reality the measure qubit can be read wrongly, or be hit during its four CNOTs, so one round of checks cannot be trusted. The fix is to repeat the checks every cycle and look at changes. A detection event is a check whose value differs from the previous round. A data error that occurs between rounds changes the check permanently, giving one detection event at one time. A single wrong readout changes the check for one round only, giving two detection events at the same place in consecutive rounds."),
        example(
          "Telling a data error from a readout error",
          "One Z check is read over six rounds. Case A reads 0, 0, 1, 1, 1, 1. Taking each value XOR the previous one (with 0 before the first round) gives detection events 0, 0, 1, 0, 0, 0: one event, at round 3. Its partner is in space, at a neighbouring check (or a border).",
          "Case B reads 0, 0, 0, 1, 0, 0. The detection events are 0, 0, 0, 1, 1, 0: two events, rounds 4 and 5, at the same check. This pair is matched vertically in time, and no data correction is needed.",
          "If the decoder trusted a single round, case B would look like a data error and the correction itself would introduce one. As a toy comparison, with a 1% readout error, one round is wrong 1% of the time, while a majority of three independent repeats is wrong 3q² − 2q³ = 2.98 × 10⁻⁴ of the time."
        ),
        p("The decoding graph therefore becomes three-dimensional: two directions of space and one of time, with each node a detection event. Measurement errors are chains in the time direction, and a logical failure can be a chain that runs along time for long enough to be mistaken for a data error. Fowler and colleagues state that, when measurement errors are about as likely as gate errors, roughly the same distance d is needed in time (counted in full cycles) as in space. So a logical operation takes about d rounds, and the decoder must process d² − 1 checks every round: 336 outcomes in 7 rounds at d = 7."),
      ],
    },
    {
      id: "lattice-surgery",
      heading: "Lattice surgery: operations between patches",
      blocks: [
        p("A memory is not a computer. Horsman, Fowler, Devitt and Van Meter showed in “Surface code quantum computing by lattice surgery” how to act on planar patches using only the same nearest-neighbour checks. Two operations do the work. A merge joins two patches into one by measuring new checks across the gap between them; a split cuts those joint checks and leaves two patches again."),
        ul(
          "A merge is a measurement, not a unitary. According to Section 3.1 of their paper, joining the smooth boundaries of two patches measures the joint logical operator Z_L Z_L, and joining the rough boundaries measures X_L X_L.",
          "A merge needs d rounds of checks for a distance-d code, for the reason given in the previous section: the new joint checks must be read reliably.",
          "A CNOT is built from a Z_L Z_L merge between the control and an intermediate patch, a split, and an X_L X_L merge with the target. The paper argues that with a suitable layout the whole CNOT needs only d rounds, and that its smallest CNOT between two distance-3 qubits uses 53 physical qubits.",
          "The outcome of each joint measurement is random, so a lattice-surgery gate is followed by Pauli corrections that depend on the outcomes."
        ),
        example(
          "Time per lattice-surgery CNOT",
          "Take the paper’s d rounds per CNOT and Google’s reported cycle time of 1.1 µs from the 2024 experiment as an illustrative clock.",
          "d = 7: 7 × 1.1 = 7.7 µs. d = 15: 16.5 µs. d = 21 (the 10⁻¹² example at Λ = 10): 23.1 µs. d = 27: 29.7 µs.",
          "So each logical CNOT takes microseconds to tens of microseconds, before counting the T gate’s magic-state cost."
        ),
        p("Lattice surgery covers the Clifford gates. The T gate needs a magic state, which Horsman and colleagues inject into a patch; preparing good magic states is the subject of Magic States and Decoders."),
      ],
    },
    {
      id: "experiments",
      heading: "What experiments have shown",
      blocks: [
        p("The central prediction of this lesson is that a bigger patch should give a lower logical error, once the hardware is below threshold. Three experiments mark the progress, each with a different message."),
        table(
          ["Experiment", "What was run", "Headline result as reported", "What it shows"],
          [
            ["Google Quantum AI, arXiv 2207.06431 (2022)", "d = 5 patch (25 data + 24 measure qubits) against four d = 3 patches on a 72-qubit processor, 25 cycles", "2.914% ± 0.016% per cycle at d = 5 against 3.028% ± 0.023% for the d = 3 ensemble", "Distance 5 beat distance 3, but only by about 4%: Λ just above 1"],
            ["Google Quantum AI, arXiv 2408.13687 (2024)", "d = 5 and d = 7 memories; d = 7 uses 101 qubits", "Λ = 2.14 ± 0.02; 0.143% ± 0.003% per cycle at d = 7; 1.1 µs cycle", "Clear suppression with distance; still a memory"],
            ["USTC, arXiv 2607.01473 (2026)", "Lattice surgery with d = 3 rotated patches on the 107-qubit Zuchongzhi 3.2", "Logical CNOT average gate fidelity 0.643(2); Hadamard 0.854(1); S 0.846(1)", "Merge–split logical gates work; suppression with distance for these gates not yet shown"],
          ],
          "Numbers are the authors’ reported values, taken from the pages listed in the references. The 2024 result is discussed at length in Quantum Error Correction."
        ),
        p("The 2022 paper is worth reading closely because of how small its gain was. The authors themselves say the distance-5 code “modestly outperforms” the distance-3 ensemble, and in their data the d = 5 error per cycle was slightly higher than that of two of the individual d = 3 patches. The hardware was just below threshold, so Λ was close to 1. Two years later the same group reported Λ above 2."),
        p("The USTC paper moves from storing a logical qubit to operating on it. According to its abstract and results, the team implemented merge and split, patch expansion and deformation, and combined them into logical routing, a CNOT and single-qubit Hadamard and phase gates, all on distance-3 patches with neural-network decoding and no post-selection. Its reported fidelities include preparation and measurement errors, and the authors state that suppression of the logical error with growing distance for these operations is still to be demonstrated. Large distance, Λ well above 1, fast decoding and lattice surgery have not yet been combined on one machine."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["How many qubits does a 4 × 4 toric code use, and how many logical qubits does it store?", "2k² = 32 qubits. There are 32 checks with 2 dependencies, so 30 independent: 32 − 30 = 2 logical qubits, distance 4."],
          ["How many physical qubits does a rotated distance-13 patch need, and the planar layout?", "Rotated: 2 × 169 − 1 = 337. Planar: (2 × 13 − 1)² = 625."],
          ["Does X on {3, 4, 5} commute with the four Z checks of the d = 3 patch?", "Overlaps: S₁ {3, 4}, S₂ {4, 5}, S₃ {5}, S₄ {3}. S₃ and S₄ overlap once, so X₃X₄X₅ anticommutes with both and lights them. It is not a logical operator."],
          ["An X error hits data qubit 4 of the d = 3 patch. Which checks light, and what does the lookup table correct?", "Qubit 4 is in S₁ and S₂, the two Z faces; the syndrome lights both. The lightest error with that syndrome is X₄, so the correction is exact."],
          ["In the widget, what would q4 read if X errors hit both q2 and q3?", "Two flips leave the parity even, so q4 reads 0: an even number of errors in one check is invisible to that check, which is why chains show only their ends."],
          ["With P_L ≈ 18p² for d = 3, estimate P_L at p = 0.002 and compare with the exact count.", "18 × 4 × 10⁻⁶ = 7.2 × 10⁻⁵. The exact sum is 7.14 × 10⁻⁵: the (1 − p)⁷ factor lowers the leading term slightly more than the higher-weight terms add."],
          ["Using P_L ≈ 0.03 (p/p_th)^((d+1)/2) with p/p_th = 0.2, what distance reaches 10⁻⁹?", "Need 0.2^(d_e) ≤ 3.33 × 10⁻⁸, so d_e ≥ 10.7, giving d_e = 11 and d = 21. Check: 0.03 × 0.2¹¹ = 6.1 × 10⁻¹⁰, while d = 19 gives 3.1 × 10⁻⁹."],
          ["A check reads 1, 1, 0, 1, 1 over five rounds after starting at 0. Where are the detection events?", "Round-to-round changes: 1, 0, 1, 1, 0. Round 1 is a data error (persistent change); rounds 3 and 4 form a time-like pair from one wrong readout."],
          ["Why does a lattice-surgery merge need about d rounds, not one?", "The joint checks are new, so a single readout error could flip the measured Z_L Z_L or X_L X_L. As with memory, about d rounds are needed for time-like errors to be as unlikely as space-like ones."],
          ["The 2022 Google result had 2.914% at d = 5 and 3.028% at d = 3. What Λ does that imply?", "Λ = 3.028/2.914 = 1.04, barely above 1: a bigger code helped, but only by about 4%."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Fault-tolerant quantum computation by anyons", url: "https://arxiv.org/abs/quant-ph/9707021", publisher: "A. Yu. Kitaev, arXiv:quant-ph/9707021 (1997)", note: "Opened 21 December 2026 (abstract page and full text PDF at arxiv.org/pdf/quant-ph/9707021). Checked in Section 1 of the full text: qubits on the edges of a k × k lattice on a torus, star operators A_s of X and plaquette operators B_p of Z, the two product relations leaving 2k² − 2 independent checks, a 4-dimensional (two-qubit) code space, and the statement that the code detects k − 1 errors." },
    { title: "Quantum codes on a lattice with boundary", url: "https://arxiv.org/abs/quant-ph/9811052", publisher: "S. B. Bravyi and A. Yu. Kitaev, arXiv:quant-ph/9811052 (1998)", note: "Opened 21 December 2026 (abstract page). Checked: qubits on the edges of a 2D lattice with checks on faces and vertices, and a boundary that alternates between two types of boundary condition. Qubit counts on this page are my own." },
    { title: "Topological quantum memory", url: "https://arxiv.org/abs/quant-ph/0110143", publisher: "E. Dennis, A. Kitaev, A. Landahl, J. Preskill, arXiv:quant-ph/0110143 (2001)", note: "Opened 21 December 2026 (abstract page). Checked: the paper formulates error-recovery protocols for surface codes and finds an order-disorder transition at a nonzero critical error rate, below which encoded information is protected arbitrarily well for large codes. The abstract gives no numerical threshold, and none is quoted from it here." },
    { title: "Surface codes: Towards practical large-scale quantum computation", url: "https://arxiv.org/pdf/1208.0928", publisher: "A. G. Fowler, M. Mariantoni, J. M. Martinis, A. N. Cleland, arXiv:1208.0928; Phys. Rev. A 86, 032324 (2012)", note: "Opened 21 December 2026 (full text PDF). Checked: the measure-Z and measure-X circuits of Section IV and Figure 1; p_th = 0.57% per step and roughly 4% per cycle (Figure 4 caption), found with minimum-weight perfect matching; Eqs. 10 and 11, d_e = (d + 1)/2 and P_L ≈ 0.03 (p/p_th)^(d_e); (2d − 1)² qubits with 41 data and 40 measure qubits at d = 5; about 14,500 qubits per logical qubit in the introduction’s factoring example; roughly the same distance in time as in space when measurement errors are comparable." },
    { title: "Low-distance surface codes under realistic quantum noise", url: "https://arxiv.org/abs/1404.3747v1", publisher: "Y. Tomita and K. M. Svore, arXiv:1404.3747; Phys. Rev. A 90, 062320 (2014)", note: "Opened 21 December 2026 (abstract page). Checked: the study of distance-three surface code layouts under several noise models, and the recommendation of the 17-qubit layout for early experiments because of its low resource cost and performance." },
    { title: "Surface code quantum computing by lattice surgery", url: "https://arxiv.org/pdf/1111.4022", publisher: "C. Horsman, A. G. Fowler, S. Devitt, R. Van Meter, arXiv:1111.4022; New J. Phys. 14, 123011 (2012)", note: "Opened 21 December 2026 (full text PDF). Checked: merge and split operations (Section 3); a smooth merge measures Z_L Z_L and a rough merge X_L X_L, each needing d rounds for distance d (Section 3.1); the CNOT built from merges and a split, done in d rounds (Section 6); 53 physical qubits for the smallest distance-3 CNOT; magic-state injection in the scheme." },
    { title: "Suppressing quantum errors by scaling a surface code logical qubit", url: "https://arxiv.org/abs/2207.06431", publisher: "Google Quantum AI (R. Acharya et al.), arXiv:2207.06431 (2022)", note: "Opened 21 December 2026 (abstract page and full text PDF of v1). Checked: 2.914% ± 0.016% logical error per cycle at distance 5 against 3.028% ± 0.023% for the distance-3 ensemble; a 72-qubit processor; 49 qubits (25 data, 24 measure) for d = 5 and four 17-qubit d = 3 subgrids; 25 cycles; the authors’ phrase “modestly outperforms”." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI and collaborators, arXiv:2408.13687 (2024)", note: "Opened 21 December 2026 (abstract page). Checked: a 101-qubit distance-7 code, Λ = 2.14 ± 0.02, 0.143% ± 0.003% logical error per cycle at d = 7, and a 1.1 µs cycle time." },
    { title: "Surface code logical operations on a superconducting quantum processor", url: "https://arxiv.org/pdf/2607.01473", publisher: "W. Lin, S. Guo, Y. Ma, Z. Yi et al. (University of Science and Technology of China and collaborators), arXiv:2607.01473 (2026)", note: "Opened 21 December 2026 (full text PDF). Checked: a 107-qubit processor named Zuchongzhi 3.2 in the supplement; merge–split lattice surgery and code deformation with distance-3 rotated patches, neural-network decoding and no post-selection; average logical gate fidelities 0.643(2) for CNOT, 0.854(1) for Hadamard and 0.846(1) for S, not corrected for preparation and measurement errors; the authors’ statement that suppression with increasing distance for these operations is not yet demonstrated." },
    { title: "Sparse Blossom: correcting a million errors per core second with minimum-weight matching", url: "https://arxiv.org/abs/2303.15933", publisher: "O. Higgott and C. Gidney, arXiv:2303.15933 (2023)", note: "Opened 21 December 2026 (abstract page). Checked: under one microsecond per round of syndrome extraction on a single core for distance-17 surface code circuits at 0.1% circuit-level depolarising noise; released in version 2 of PyMatching." },
  ],
};
