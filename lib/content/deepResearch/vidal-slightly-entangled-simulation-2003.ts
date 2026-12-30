import type { DeepProfile } from "../deepTypes";

export const vidalSlightlyEntangledSimulation2003Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What the Letter defines, claims and charges for each step",
      body: [
        "The paper is often reduced to a slogan, “low entanglement means easy simulation”. The text is more specific than that. It fixes one entanglement measure, one data structure and a price list for each operation, and only then states two theorems. The table collects these pieces as they appear in the arXiv version (arXiv:quant-ph/0301063 v2, full text read on 30 December 2026), so that each later claim on this page can be traced to the line it rests on.",
        "Note that χ is a maximum over every bipartition, not only the n − 1 cuts of a line, so the bonds of the Γλ chain are bounded by χ but can be smaller. The theorems concern the exact representation; truncation appears only as an option in footnote 11.",
      ],
      table: {
        caption: "The paper’s definitions and results, from the full text of arXiv:quant-ph/0301063 v2",
        headers: ["Item", "What the paper says", "Size or cost"],
        rows: [
          ["Eq. 3, χ", "Largest Schmidt rank χ_A over all bipartitions A:B of the n qubits", "At most 2^(n/2) (footnote 8)"],
          ["E_χ", "log₂ χ; zero only for product states, additive, non-increasing under LOCC, not continuous", "About log₂ χ EPR pairs needed to prepare the state by LOCC (footnote 3)"],
          ["Eqs. 4–5, Γλ form", "n tensors Γ^[l] and n − 1 vectors λ^[l] of Schmidt coefficients along a chosen ordering", "About (2χ² + χ)n parameters"],
          ["Lemma 1", "Unitary on qubit l changes only Γ^[l]", "O(χ²) operations"],
          ["Lemma 2", "Unitary on neighbours l, l + 1 changes only Γ^[l], λ^[l], Γ^[l+1]", "O(χ³) operations, O(χ²) stored numbers"],
          ["Distant gates", "Bring qubits together with swaps of neighbours", "O(n) swaps per gate"],
          ["Local measurement", "Expectation values of product operators", "n · poly(χ) operations"],
          ["Theorem 1", "χ = poly(n) throughout a poly(n)-gate circuit", "poly(n) time and memory"],
          ["Theorem 2", "χ subexponential in n", "subexp(n) time and memory"],
          ["Mixed states", "Same construction in operator space", "Total correlations replace entanglement"],
        ],
      },
    },
    {
      heading: "Building Γ and λ by hand for (2|000⟩ + |011⟩ + |101⟩)/√6",
      body: [
        "The Tensor Networks lesson on this site builds matrix product states for GHZ, W and random states. Here we use a three-qubit state whose cuts have unequal Schmidt coefficients and whose canonical form has exact square roots. All numbers below were checked in NumPy 2.5.3 on 30 December 2026 (computed for this page).",
        "Step 1, the cut after qubit 1. Group the amplitudes by the first bit. The q₁ = 0 part is (2|00⟩ + |11⟩)/√6, with squared norm 5/6; the q₁ = 1 part is |01⟩/√6, with squared norm 1/6. The two parts of qubits 2 and 3 are orthogonal, so this is already a Schmidt decomposition: λ^[1] = (√(5/6), √(1/6)) ≈ (0.9129, 0.4082). The left Schmidt vectors are |0⟩ and |1⟩, so Γ^[1] has Γ^[1]0 = (1, 0) and Γ^[1]1 = (0, 1). The entanglement entropy of this cut is H(5/6) ≈ 0.6500 bits.",
        "Step 2, the cut after qubit 2. Arrange the amplitudes as a 4 × 2 matrix with rows q₁q₂ and columns q₃: row 00 is (2, 0), rows 01 and 10 are (0, 1), row 11 is (0, 0), all divided by √6. Its columns are orthogonal with squared norms 4/6 and 2/6, so λ^[2] = (√(2/3), √(1/3)) ≈ (0.8165, 0.5774) and the entropy is H(2/3) ≈ 0.9183 bits. The right Schmidt vectors are |0⟩ and |1⟩ of qubit 3, so Γ^[3]0 = (1, 0)ᵀ and Γ^[3]1 = (0, 1)ᵀ.",
        "Step 3, the middle tensor. Γ^[2] is whatever makes every amplitude equal Σ Γ^[1] λ^[1] Γ^[2] λ^[2] Γ^[3]. Solving the three nonzero amplitudes gives three nonzero entries: Γ^[2]0 at bonds (1, 1) equal to √(6/5) ≈ 1.0954, Γ^[2]1 at (1, 2) equal to √(3/5) ≈ 0.7746, and Γ^[2]0 at (2, 2) equal to √3 ≈ 1.7321. NumPy confirms that the contraction returns all eight amplitudes and that the left vectors across cut 2 are orthonormal, the canonical condition.",
      ],
      table: {
        caption: "Every nonzero amplitude as a product along the chain (computed for this page)",
        headers: ["Amplitude", "Bond values α₁, α₂", "Product Γ^[1] λ^[1] Γ^[2] λ^[2] Γ^[3]", "Value"],
        rows: [
          ["c₀₀₀", "1, 1", "1 · √(5/6) · √(6/5) · √(2/3) · 1", "√(2/3) = 2/√6 ≈ 0.8165"],
          ["c₀₁₁", "1, 2", "1 · √(5/6) · √(3/5) · √(1/3) · 1", "1/√6 ≈ 0.4082"],
          ["c₁₀₁", "2, 2", "1 · √(1/6) · √3 · √(1/3) · 1", "1/√6 ≈ 0.4082"],
          ["c₁₁₁", "2, any", "Γ^[2]1 has no entry in row 2", "0"],
        ],
      },
      after: [
        "Local probabilities come straight from the stored numbers. In canonical form, the probability that qubit 2 reads i is Σ over α, β of (λ^[1]_α)² · |Γ^[2]i_αβ|² · (λ^[2]_β)². For i = 1 only one term survives: (5/6) · (3/5) · (1/3) = 1/6, which matches the single amplitude c₀₁₁ with weight 1/6. For i = 0 the two terms give (5/6)(6/5)(2/3) + (1/6)(3)(1/3) = 2/3 + 1/6 = 5/6. The sum runs over χ² terms and never touches the other qubits’ tensors, which is the paper’s n · poly(χ) claim in miniature.",
        "One honest caveat: Vidal’s count (2χ² + χ)n gives (8 + 2) × 3 = 30 numbers for this state, more than its 8 amplitudes. The count is an upper estimate whose advantage appears only for larger n; it is linear where the amplitude list is exponential.",
      ],
    },
    {
      heading: "One gate, one λ vector: tracing Lemma 2 on the example",
      body: [
        "Lemma 2 rests on a fact that the example makes concrete. A unitary that acts entirely on one side of a cut cannot change that cut’s Schmidt coefficients, because it only rotates the Schmidt vectors on its own side. A gate on qubits l and l + 1 lies on one side of every cut except the cut between them, so only λ^[l] can change, and only the tensors on those two qubits need rewriting.",
        "Apply a CNOT with qubit 2 as control and qubit 3 as target. The state becomes (2|000⟩ + |010⟩ + |101⟩)/√6. Across the cut after qubit 1 nothing has changed: the weights are still 5/6 and 1/6, because the gate sits entirely to the right of that cut, and Γ^[1] is untouched. Across the cut after qubit 2, the 4 × 2 matrix now has rows 00 = (2, 0), 01 = (1, 0), 10 = (0, 1) and 11 = (0, 0), over √6, so the squared Schmidt coefficients move from (2/3, 1/3) to (5/6, 1/6). The entropy of that cut falls from 0.9183 to 0.6500 bits. A gate can lower entanglement as easily as raise it.",
        "Now apply a Hadamard to qubit 1. Lemma 1 says only Γ^[1] changes, and indeed both λ vectors keep their values (5/6, 1/6) to machine precision, while the probability of reading 0 on qubit 1 moves from 5/6 to 1/2. The Schmidt coefficients record entanglement, which no single-qubit gate can alter; the Γ tensors record everything else.",
        "This is why the update cost does not depend on n: a gate on qubits 500 and 501 of a 1,000-qubit chain needs the same arithmetic as this example, one block of size set by χ, re-split by a singular value decomposition or, as in Vidal’s proof, by diagonalising a reduced density matrix.",
      ],
    },
    {
      heading: "How far one gate can raise the Schmidt rank",
      body: [
        "Lemma 2 says what a gate costs; it does not say how much it can increase χ. That limit comes from writing the gate itself as a sum of products, U = Σ_k A_k ⊗ B_k, with the fewest possible terms. The number of terms is the gate’s operator Schmidt rank. If a state has Schmidt rank χ_l across a cut and a gate straddles that cut, the new rank is at most χ_l times the gate’s operator Schmidt rank, because each term of the gate maps each Schmidt term of the state to one product term.",
        "For two qubits, the operator Schmidt rank is found by regrouping the 4 × 4 matrix into a matrix indexed by (input, output) of qubit 1 against (input, output) of qubit 2 and counting its nonzero singular values. It can be 1, 2 or 4, never 3. We computed it for common gates.",
      ],
      table: {
        caption: "Operator Schmidt rank of two-qubit gates, computed for this page with NumPy 2.5.3 (Haar-random gate drawn with seed 7)",
        headers: ["Gate", "Operator Schmidt rank", "Singular values", "Largest factor on χ"],
        rows: [
          ["CNOT", "2", "1.4142, 1.4142", "×2"],
          ["CZ", "2", "1.4142, 1.4142", "×2"],
          ["Controlled-RZ(0.6)", "2", "1.9775, 0.2989", "×2, second term small"],
          ["SWAP", "4", "1, 1, 1, 1", "×4"],
          ["iSWAP", "4", "1, 1, 1, 1", "×4"],
          ["√SWAP", "4", "1.5811, 0.7071, 0.7071, 0.7071", "×4"],
          ["Haar-random", "4", "1.4955, 0.9720, 0.6910, 0.5844", "×4"],
        ],
      },
      after: [
        "Two consequences follow. A CNOT or CZ can at most double the rank at the cut it crosses, so it adds at most one bit of E_χ; a generic gate can add up to two bits. And the singular values carry information that the rank hides: the controlled-RZ(0.6) gate has rank 2, but its second singular value is about 15% of the first, so it creates only a little entanglement and the resulting Schmidt spectrum is easy to truncate.",
      ],
    },
    {
      heading: "A Schmidt-rank ledger for brickwork circuits",
      body: [
        "The growth rule becomes visible when every cut is tracked layer by layer. The listing below applies a brickwork of Haar-random two-qubit gates to 8 qubits starting from |00000000⟩, odd layers on pairs (1, 2), (3, 4), … and even layers on pairs (2, 3), (4, 5), …, and prints the exact Schmidt rank across all seven cuts after each layer.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: layer 1 [2, 1, 2, 1, 2, 1, 2]; layer 2 [2, 4, 2, 4, 2, 4, 2]; layer 3 [2, 4, 8, 4, 8, 4, 2]; layer 4 [2, 4, 8, 16, 8, 4, 2]; layer 5 [2, 4, 8, 16, 8, 4, 2]",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(7)",
          "def haar4():",
          "    A = rng.normal(size=(4, 4)) + 1j * rng.normal(size=(4, 4))",
          "    Q, R = np.linalg.qr(A)",
          "    return Q * (np.diag(R) / abs(np.diag(R)))",
          "def apply2(psi, n, U, q):                     # gate on qubits q, q+1",
          "    t = np.moveaxis(psi.reshape([2] * n), [q, q + 1], [0, 1])",
          "    sh = t.shape",
          "    t = (U @ t.reshape(4, -1)).reshape(sh)",
          "    return np.moveaxis(t, [0, 1], [q, q + 1]).reshape(-1)",
          "def schmidt_ranks(psi, n):                    # rank across every cut",
          "    return [int((np.linalg.svd(psi.reshape(2**l, -1),",
          "             compute_uv=False) > 1e-10).sum()) for l in range(1, n)]",
          "n = 8",
          "psi = np.zeros(2**n, complex); psi[0] = 1",
          "for layer in range(1, 6):",
          "    for q in range((layer + 1) % 2, n - 1, 2):",
          "        psi = apply2(psi, n, haar4(), q)",
          "    print(\"layer\", layer, schmidt_ranks(psi, n))",
        ],
      },
      after: [
        "Read the middle cut, between qubits 4 and 5. It is crossed only by even layers. After layer 2 its rank is 4: the first crossing gate acts on two qubits that each saw one earlier gate. After layer 4 it is 16, the most that 4 qubits on each side allow. In general, for Haar-random gates the rank at an interior cut after D layers is 2^m, where m is the last layer up to D that crossed it, capped at 2^min(l, n − l). We checked this rule against the exact ranks of a 12-qubit run for all 11 cuts and all 8 layers, and it matched every entry: the middle cut went 1, 4, 4, 16, 16, 64 and stayed at 64, the ceiling for 12 qubits.",
        "Replacing the random gates by CZ gates with random single-qubit gates between layers halves the growth, as the operator Schmidt rank predicts: on 8 qubits the middle cut went 1, 2, 2, 4, 4, 8, 8, 16 over eight layers, one bit per crossing instead of two. The 1D cluster state, made by CZ gates on every neighbouring pair of |+⟩ states, has rank 2 at every cut however long the chain. Single-qubit measurements cannot raise that rank, so by Vidal’s theorem measurement-based computation on a one-dimensional cluster can be simulated efficiently.",
      ],
    },
    {
      heading: "What the growth rule costs at 50 qubits",
      body: [
        "The table assumes 50 qubits in a line, the brickwork of generic gates above, and an exact Γλ form whose bond at each cut equals the worst-case rank. The parameter count is the exact sum over sites of 2 · χ_(l−1) · χ_l plus the λ entries, at 16 bytes per complex number. These are bounds for generic gates, reached by random gates in our 12-qubit check, not measurements of any device.",
      ],
      table: {
        caption: "Worst-case exact storage of a 50-qubit brickwork state of generic two-qubit gates (computed for this page)",
        headers: ["Layers D", "Largest bond χ", "Stored numbers", "Memory at 16 bytes", "χ³ per gate"],
        rows: [
          ["1", "2", "274", "4.4 kB", "8"],
          ["2", "4", "922", "14.8 kB", "64"],
          ["4", "16", "11,980", "192 kB", "4,096"],
          ["8", "256", "2,410,276", "38.6 MB", "1.7 × 10⁷"],
          ["10", "1,024", "34,279,588", "548 MB", "1.1 × 10⁹"],
          ["12", "4,096", "4.81 × 10⁸", "7.7 GB", "6.9 × 10¹⁰"],
          ["16", "65,536", "8.88 × 10¹⁰", "1.4 TB", "2.8 × 10¹⁴"],
          ["20", "1,048,576", "1.39 × 10¹³", "223 TB", "1.2 × 10¹⁸"],
          ["25 or more", "33,554,432 = 2²⁵", "3.00 × 10¹⁵", "48 PB", "3.8 × 10²²"],
        ],
      },
      after: [
        "The last row is the point Vidal’s footnote 8 makes in one line. Once the middle bond reaches 2^(n/2) = 2²⁵, the exact chain stores about 3.0 × 10¹⁵ numbers, more than the 2⁵⁰ ≈ 1.1 × 10¹⁵ amplitudes of the state vector, which take 18 PB. A matrix product state is a compression scheme for low-entanglement states and a liability for generic ones.",
        "Exact simulation of such a circuit becomes impractical between 10 and 16 layers; approximate methods survive only where the Schmidt spectrum decays fast enough to truncate.",
      ],
    },
    {
      heading: "Orderings, all bipartitions and a rainbow of Bell pairs",
      body: [
        "Vidal notes that the Γλ decomposition depends on how the qubits are numbered while χ does not, because χ is a maximum over every bipartition. A six-qubit example shows how far apart the two can be. Prepare three Bell pairs nested like a rainbow: qubits 1 and 6, 2 and 5, 3 and 4.",
        "In the natural order 1, 2, 3, 4, 5, 6, each line cut is crossed by as many pairs as are nested over it, so the Schmidt ranks are 2, 4, 8, 4, 2. The middle bond needs 8. Reorder the chain as 1, 6, 2, 5, 3, 4, so that partners sit next to each other, and the ranks become 2, 1, 2, 1, 2: the state is a product of three neighbouring pairs, and no bond exceeds 2. A search over all 31 bipartitions of six qubits confirms that χ = 8, reached by splitting {1, 2, 3} from {4, 5, 6}.",
        "So Vidal’s χ is ordering-independent but conservative. Theorem 1 holds with χ = 8 here, while a simulator that chose the second ordering would pay for χ = 2. For circuits, a reordering that helps one layer may force swaps in the next. The related problem of choosing a good contraction order is covered in the site’s Tensor Networks lesson and Tensor-Network Simulator entry; the 2003 Letter sets the question aside by working with the worst case over all splits.",
      ],
    },
    {
      heading: "Why E_χ suits exact proofs but not approximate claims",
      body: [
        "Vidal lists discontinuity among the properties of E_χ, and the consequence is worth seeing with numbers. Take two registers of four qubits each and a state whose Schmidt weights across the split are 1 − ε once and ε/15 fifteen times, with ε = 10⁻⁶. Its Schmidt rank is 16, so E_χ = 4 bits, the maximum for this split. Yet its overlap with the product state |0000⟩|0000⟩ is 0.999999 in squared magnitude, and its entanglement entropy is only 2.5 × 10⁻⁵ bits (computed for this page).",
        "The truncated rank χ_δ from footnote 11 repairs this for practical purposes. Keeping enough Schmidt terms to retain weight 1 − δ needs a single term when δ = 10⁻⁵, so χ_δ = 1; demanding δ = 10⁻⁷ needs 15 terms. The cost of simulation therefore depends on the accuracy asked for. Vidal’s 2004 paper measures truncation error as the discarded weight, the sum of squared Schmidt coefficients thrown away, and Zhou, Stoudenmire and Waintal’s per-gate fidelity reduces in canonical form to the weight that is kept, so both bookkeeping schemes rest on the λ vectors of the 2003 Letter.",
        "Van den Nest pushed the discontinuity to its limit. His paper, arXiv:1204.3107, shows that universal quantum computation in the standard pure-state circuit model can be done while the entanglement entropy across every bipartition stays below a bound that can shrink like 1/poly(n). His paper does not dispute Vidal’s theorem; it points out that the theorem rests on Schmidt rank, a discrete measure, and that the continuity argument covers neither Schmidt rank nor Rényi entropies with α < 1. Jozsa and Linden had already called it misleading to view entanglement as the key resource.",
      ],
      bullets: [
        "Exact statement that holds: bounded Schmidt rank along every step implies efficient classical simulation (Vidal 2003, Theorem 1).",
        "Approximate statement that holds in practice: a fast-decaying Schmidt spectrum allows truncation with small discarded weight (Vidal 2004).",
        "Statement that fails: small entanglement entropy at every step implies efficient classical simulation (contradicted by Van den Nest’s construction, unless quantum and classical computation are equally powerful).",
      ],
    },
    {
      heading: "From the 2003 theorem to working simulators",
      body: [
        "The Letter contains no numerical test; later papers turned the Γλ update into code and pointed it at quantum hardware. All figures below are the authors’ reported values.",
      ],
      table: {
        caption: "Selected follow-ups, with numbers as reported by their authors (pages opened 30 December 2026)",
        headers: ["Year", "Work", "What it added", "Reported numbers"],
        rows: [
          ["2003", "Vidal, Latorre, Rico, Kitaev, PRL 90, 227902", "Entanglement of a block of L spins in critical and non-critical chains", "Entropy grows like log L at criticality, coefficient set by the central charge"],
          ["2004", "Vidal, PRL 93, 040502", "Truncated Γλ updates for Trotterised time evolution (now called TEBD)", "O(d³χ³) per gate; 80 spins at χ = 20 in about half an hour; 30-spin dynamics with χ = 12 and 8 compared with exact"],
          ["2007", "Hastings, J. Stat. Mech. P08024", "Area law for gapped 1D chains", "Bounded entropy; ground state approximable by a matrix product state"],
          ["2011", "Schollwöck, arXiv:1008.3477", "DMRG rewritten entirely in matrix product state language", "Review; no single headline number"],
          ["2020", "Zhou, Stoudenmire, Waintal, PRX 10, 041038", "Truncated MPS emulation of noisy random circuits", "χ = 64 for 1D chains of 40 and 60 qubits; 54 qubits, depth 20, CZ: fidelity per gate at least 98.6% at χ = 320, 4.5 GB, under 48 hours on one core"],
          ["2023", "Ayral et al., PRX Quantum 4, 020304", "DMRG-style circuit algorithm with finite fidelity", "Google benchmark bitstrings of comparable quality on one core; QAOA error rates 100 times lower than random circuits"],
          ["2024", "Tindall et al., PRX Quantum 5, 010308", "Lattice-shaped tensor network with belief propagation", "127-qubit IBM kicked Ising experiment reproduced, reported as more accurate than the processor’s mitigated results"],
        ],
      },
      after: [
        "One number in the Zhou row can be checked by hand. The authors derive their reference error rate of 1.4% per gate from Google’s reported cross-entropy benchmark value of 0.002 at depth 20, which involved 430 two-qubit gates, ignoring the difference between that benchmark and fidelity. Indeed 0.986⁴³⁰ ≈ 0.0023, and the per-gate error that gives exactly 0.002 is about 1.43% (computed for this page). Their 98.6% simulated fidelity per gate is therefore on a par with the hardware by this crude measure, which is the sense in which they say real quantum computers can be emulated at a small fraction of the cost of perfect ones.",
        "The kicked Ising case shows the limits of a one-dimensional chain: Tindall and colleagues used a network shaped like IBM’s heavy-hexagon lattice, and explain its success by tree-like correlations. Vidal’s principle, that cost follows entanglement structure, carries over; the Γλ chain itself does not.",
      ],
    },
    {
      heading: "Statements the paper does not make",
      body: [
        "Common misreadings, with the line of the paper that settles each.",
      ],
      bullets: [
        "It does not say that entanglement is sufficient for speed-up. Theorem 1 is a sufficient condition for easy simulation; stabilizer and free-fermion circuits, both cited in the paper’s introduction, are entangled and still easy.",
        "It does not say that any circuit with small entanglement entropy is easy. The measure is the Schmidt rank, a count; footnote 3 notes only that entropy is at most log₂ χ.",
        "It does not cover noisy mixed-state computation with the same force. The mixed-state section uses total correlations and says explicitly that speed-ups from very noisy mixed states are not ruled out.",
        "It does not give a numerical method with truncation. Truncation appears in footnote 11 as a refinement; the method with truncation and benchmarks is the 2004 paper.",
        "It does not depend on one-dimensional geometry. χ is defined over all bipartitions, so the theorem applies to any circuit; one-dimensional structure matters only for whether χ along a chain actually stays small.",
        "It does not state a closed-form lower bound on entanglement growth. The abstract’s lower bound is the contrapositive of Theorems 1 and 2: χ must grow faster than any polynomial, and in fact faster than subexponentially, for exponential speed-up.",
      ],
      after: [
        "Some questions remain open. Which entanglement measure, if any, exactly characterises classical simulability remains open; Van den Nest’s construction rules out continuous measures, and stabilizer circuits rule out Schmidt rank alone. For noisy hardware, the question is now whether noise limits entanglement enough for a truncated representation to keep pace, the comparison the 2020 to 2024 simulations above make.",
      ],
    },
  ],
  refs: [
    { title: "Efficient classical simulation of slightly entangled quantum computations (abstract page)", url: "https://arxiv.org/abs/quant-ph/0301063", publisher: "G. Vidal, arXiv:quant-ph/0301063 (Phys. Rev. Lett. 91, 147902, 2003)", note: "Opened 30 December 2026. Abstract page. Checked the title, the single author, submission on 15 January 2003 and v2 on 26 February 2003, the DOI 10.1103/PhysRevLett.91.147902, and the abstract’s claims: resources linear in n and exponential in the entanglement, correlations in place of entanglement for mixed states, speed-up only if entanglement grows with n." },
    { title: "Efficient classical simulation of slightly entangled quantum computations (full text)", url: "https://arxiv.org/pdf/quant-ph/0301063", publisher: "G. Vidal, Institute for Quantum Information, Caltech", note: "Opened 30 December 2026. Full text. Checked the Caltech affiliation, Eq. 3 defining χ over all bipartitions, the properties of E_χ = log₂ χ, footnotes 3, 8, 10 and 11, the Γλ form in Eqs. 4–5 with about (2χ² + χ)n parameters, Lemma 1 at O(χ²) and Lemma 2 at O(χ³), O(n) swaps for distant gates, n · poly(χ) for local measurements, Theorems 1 and 2, the mixed-state section, Eq. 29, the absence of figures and the NSF grant EIA-0086038." },
    { title: "Efficient simulation of one-dimensional quantum many-body systems", url: "https://arxiv.org/pdf/quant-ph/0310089", publisher: "G. Vidal, arXiv:quant-ph/0310089 (Phys. Rev. Lett. 93, 040502, 2004)", note: "Opened 30 December 2026. Abstract page and full text. Checked submission on 14 October 2003, the DOI, the O(d³χ³) cost per two-body gate, the truncation error as the sum of discarded squared Schmidt coefficients, the 80-spin ground state at χ = 20 in about half an hour converged to 10⁻¹⁰, the 30-spin comparison with χ = 12 and 8, and that the paper calls the method “the present scheme”." },
    { title: "On the role of entanglement in quantum computational speed-up", url: "https://arxiv.org/abs/quant-ph/0201143", publisher: "R. Jozsa and N. Linden, arXiv:quant-ph/0201143 (DOI 10.1098/rspa.2002.1097)", note: "Opened 30 December 2026. Abstract page. Checked the claim that exponential pure-state speed-up needs multi-partite entanglement with an unbounded number of parties, simulation to tolerance η with small global entanglement, the remark on Shor’s algorithm, and the statement that viewing entanglement as a key resource is misleading." },
    { title: "Entanglement in quantum critical phenomena", url: "https://arxiv.org/abs/quant-ph/0211074", publisher: "G. Vidal, J. I. Latorre, E. Rico, A. Kitaev, arXiv:quant-ph/0211074 (Phys. Rev. Lett. 90, 227902, 2003)", note: "Opened 30 December 2026. Abstract page. Checked submission on 13 November 2002, the block entropy of L spins growing logarithmically at criticality with a coefficient set by the central charge, and the use of this to explain DMRG’s difficulty near critical points." },
    { title: "An Area Law for One Dimensional Quantum Systems", url: "https://www.arxiv.org/abs/0705.2024", publisher: "M. B. Hastings, arXiv:0705.2024 (J. Stat. Mech. P08024, 2007)", note: "Opened 30 December 2026. Abstract page. Checked the bounded entanglement entropy for gapped one-dimensional systems, that the bound grows rapidly with correlation length, and the consequence that the ground state can be approximated by a matrix product state." },
    { title: "Universal quantum computation with little entanglement", url: "https://arxiv.org/pdf/1204.3107", publisher: "M. Van den Nest, arXiv:1204.3107", note: "Opened 30 December 2026. Full text. Checked the main claim that universal computation is possible with entanglement entropy per bipartition bounded by δ scaling as 1/poly(n), the trace-distance construction with poly(1/ε) repetitions, the statement that Schmidt rank and Rényi entropies with α < 1 are not covered, and its discussion of Vidal’s theorem." },
    { title: "The density-matrix renormalization group in the age of matrix product states", url: "https://arxiv.org/abs/1008.3477", publisher: "U. Schollwöck, arXiv:1008.3477 (DOI 10.1016/j.aop.2010.09.012)", note: "Opened 30 December 2026. Abstract page. Checked that the review presents DMRG as operating on matrix product states and shows how to implement the DMRG family entirely in that language; submitted August 2010, v2 January 2011." },
    { title: "Tensor networks for complex quantum systems", url: "https://arxiv.org/abs/1812.04011v2", publisher: "R. Orús, arXiv:1812.04011 (DOI 10.1038/s42254-019-0086-7)", note: "Opened 30 December 2026. Abstract page. Checked that the review attributes the resurgence of tensor network methods largely to quantum information and the understanding of many-body entanglement, and its list of covered structures and applications." },
    { title: "What limits the simulation of quantum computers?", url: "https://arxiv.org/pdf/2002.07730v2", publisher: "Y. Zhou, E. M. Stoudenmire, X. Waintal, arXiv:2002.07730 (Phys. Rev. X 10, 041038, 2020)", note: "Opened 30 December 2026. Abstract page and full text. Checked χ = 64 for 1D runs of 40 and 60 qubits, the 54-qubit depth-20 CZ result of fidelity per gate at least 98.6% at χ = 320 with 4.5 GB and under 48 hours on one core, the 1.4% reference derived from an XEB value of 0.002 with 430 two-qubit gates, the error floor near 10⁻² in 1D, and the per-gate fidelity definition." },
    { title: "A density-matrix renormalization group algorithm for simulating quantum circuits with a finite fidelity", url: "https://arxiv.org/abs/2207.05612v2", publisher: "T. Ayral, T. Louvet, Y. Zhou, C. Lambert, E. M. Stoudenmire, X. Waintal, arXiv:2207.05612 (PRX Quantum 4, 020304, 2023)", note: "Opened 30 December 2026. Abstract page. Checked the extension of time-dependent DMRG to unitary circuits, exactness for shallow circuits, bitstrings of quality comparable to Google’s experiment on one core, and QAOA error rates reduced by a factor of 100 relative to random circuits." },
    { title: "Efficient tensor network simulation of IBM’s Eagle kicked Ising experiment", url: "https://arxiv.org/abs/2306.14887v1", publisher: "J. Tindall, M. Fishman, M. Stoudenmire, D. Sels, arXiv:2306.14887 (PRX Quantum 5, 010308, 2024)", note: "Opened 30 December 2026. Abstract page. Checked the heavy-hexagon tensor network contracted with belief propagation, the 127-qubit experiment it reproduces (Nature 618, 500–505, 2023), the authors’ claim of higher accuracy than the quantum processor results, and the tree-like correlation explanation." },
  ],
};
