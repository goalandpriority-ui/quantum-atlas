import type { DeepProfile } from "../deepTypes";

export const laflammePerfectFiveQubitCode1996Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim, stated as the paper states it",
      body: [
        "The paper makes two claims of different strength. The first is constructive and fully checkable: the two five-qubit states in its Eq. (6) form a code that lets one qubit survive any error acting on any single one of the five qubits. The second is a lower bound: no code of the kind the authors consider can do this with fewer than five qubits.",
        "“The kind the authors consider” matters. The paper asks that each possible error send the two codewords into its own two-dimensional subspace, with all these subspaces orthogonal to each other and to the undamaged code. Under that rule each of the 3n + 1 cases (no error, and X, Y or Z on each of n qubits) needs two fresh dimensions, so 2(3n + 1) ≤ 2ⁿ. The left side grows linearly and the right side doubles with every qubit, so the inequality eventually holds; the question is where it starts.",
        "At n = 4 the code would need 26 dimensions out of 16. At n = 5 it needs 32 out of 32. At n = 7, the size of Steane’s code, it needs 44 of 128, and at n = 9, Shor’s code, 56 of 512. The paper uses exactly this comparison to call the seven- and nine-qubit codes imperfect: they correct the same set of errors while leaving most of their space unused.",
        "The word perfect matches its use in classical coding theory, which the paper cites through the MacWilliams and Sloane textbook. A classical perfect code packs the space of words with no gaps, so every received word is within the correcting radius of exactly one codeword. Here the packing is of subspaces: the 16 error subspaces of the five-qubit code, two dimensions each, tile the 32-dimensional space exactly.",
      ],
    },
    {
      heading: "Reading Eq. (6): eight basis states, signs and a hidden set of checks",
      body: [
        "The paper builds its codewords from eight three-qubit pieces, |b₁⟩ to |b₈⟩, each a pair of complementary strings with a plus or minus sign: |000⟩ ± |111⟩, |100⟩ ± |011⟩, |010⟩ ± |101⟩ and |110⟩ ± |001⟩. Logical 0 attaches the plus versions to two-qubit tails: |b₁⟩|00⟩ − |b₃⟩|11⟩ + |b₇⟩|10⟩ + |b₅⟩|01⟩. Logical 1 uses the minus versions with a different pairing of tails and signs: −|b₂⟩|11⟩ − |b₄⟩|00⟩ + |b₈⟩|01⟩ − |b₆⟩|10⟩.",
        "Expanding, each codeword is a sum of 8 of the 32 five-qubit basis states, so after normalisation every amplitude is ±1/√8 = ±1/(2√2), about ±0.354. The two codewords share no basis state at all: logical 0 contains only strings whose first three bits and last two bits combine one way, logical 1 the other. That makes them orthogonal at a glance, but the hard part of the paper is the other 495 pairs among the 32 vectors that the 16 errors make from the two codewords.",
        "The authors report that the set of eight strings fixes everything except the signs, and that the conditions cannot all be met if every amplitude is positive. They write that the code is not a classical linear code and that the mathematical structure behind the sign pattern was beyond their understanding at the time. Within months that structure had a name: the stabilizer formalism.",
        "For this page the stabilizer of Eq. (6) was found by brute force: every one of the 4⁵ = 1,024 Pauli strings, with sign + or −, was tested for leaving both codewords unchanged. Exactly 16 signed strings do. One is the identity and the other 15 all act non-trivially on four of the five qubits. Four independent generators, all with sign +1, are IZZZZ, IXXYY, XXIXZ and ZZXXI. The same search found 48 Pauli strings that map the code to itself without being checks; 30 of them have weight 3 and 18 have weight 5, so the code distance is 3.",
        "These generators look different from the cyclic shifts of XZZXI quoted on the site’s dictionary entry, and the difference is physical. In the paper’s version, qubit 1 is the input qubit of the encoding network, and two of the four generators do not touch it at all. The counts, though, are the same: 15 weight-4 checks and weight-3 logical operators. The listing below rebuilds Eq. (6) directly from the paper’s notation and confirms the central claim, that the 32 vectors E|0_L⟩ and E|1_L⟩ for the 16 errors E are orthonormal.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Builds the codewords of Eq. (6) and checks that the 16 errors send them to 32 orthonormal vectors. Qubit 1 is the leftmost bit.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "P = {'I': np.eye(2), 'X': np.array([[0, 1], [1, 0]]),",
          "     'Y': np.array([[0, -1j], [1j, 0]]), 'Z': np.diag([1, -1])}",
          "op = lambda s: reduce(np.kron, [P[c] for c in s])",
          "def k(bits):",
          "    v = np.zeros(32); v[int(bits, 2)] = 1; return v",
          "def b(a, c, s, tail):  # |a tail> + s|c tail>",
          "    return k(a + tail) + s * k(c + tail)",
          "zero = (b('000','111',1,'00') - b('100','011',1,'11')",
          "        + b('110','001',1,'10') + b('010','101',1,'01')) / np.sqrt(8)",
          "one = (-b('000','111',-1,'11') - b('100','011',-1,'00')",
          "       + b('110','001',-1,'01') - b('010','101',-1,'10')) / np.sqrt(8)",
          "errs = ['IIIII'] + ['I'*q + p + 'I'*(4-q) for q in range(5) for p in 'XYZ']",
          "V = np.array([op(e) @ v for e in errs for v in (zero, one)])",
          "G = V.conj() @ V.T",
          "print('vectors:', len(V), ' orthonormal:', np.allclose(G, np.eye(32)))",
          "print('largest off-diagonal |overlap|:', np.abs(G - np.eye(32)).max())",
          "# Output:",
          "# vectors: 32  orthonormal: True",
          "# largest off-diagonal |overlap|: 1.1102230246251565e-16",
        ],
      },
    },
    {
      heading: "Decoding by running the encoder backwards",
      body: [
        "Today a syndrome is usually measured by coupling extra qubits to the data and reading them while the data stay encoded. The 1996 paper does something simpler to describe. Its Figure 1 shows an encoding network made of controlled-NOT gates, a rotation R that sends |0⟩ to (|0⟩ + |1⟩)/√2 and |1⟩ to (|0⟩ − |1⟩)/√2, and phase-π gates conditioned on other qubits being 0 or 1. The decoder is the identical network with the gates in reverse order.",
        "If no error occurred, reversing the network returns exactly the input: α|0⟩ + β|1⟩ on the first qubit and |0000⟩ on the rest. If one error occurred, the reversed network instead leaves the four extra qubits in one of 15 other basis states, and the first qubit in the input state with at most a bit flip, a sign flip or both. Reading the four qubits identifies which, and a final gate fixes the first qubit. The table copies the rows of the paper’s Table 1 whose resulting state could be read in the arXiv text used for this page; the last column is worked out for this page.",
      ],
      table: {
        caption: "Rows of Table 1 of the paper (arXiv full text, opened 30 December 2026) that give the resulting state. B, S and BS are bit, sign and combined flips; a′b′c′d′ are the measured qubits. The last column was derived for this page and ignores overall signs.",
        headers: ["Error (paper’s label)", "Today’s name", "Syndrome a′b′c′d′", "First qubit after decoding", "Gate that restores the input"],
        rows: [
          ["None", "I", "0000", "α|0⟩ + β|1⟩", "None"],
          ["S1", "Z on qubit 1", "1000", "−α|0⟩ − β|1⟩", "None (overall sign only)"],
          ["S3", "Z on qubit 3", "1010", "α|0⟩ − β|1⟩", "σz"],
          ["B4", "X on qubit 4", "1011", "−α|1⟩ − β|0⟩", "σx"],
          ["BS3", "Y on qubit 3", "1101", "−α|1⟩ + β|0⟩", "σx, then σz"],
          ["BS5", "Y on qubit 5", "1111", "−α|0⟩ + β|1⟩", "σz"],
        ],
      },
      after: [
        "The syndrome patterns in this table belong to the paper’s particular decoding network. They are not the same bit patterns that the generators found above would give, because a different choice of checks or circuit relabels the 16 outcomes; what is fixed is that 16 distinct patterns exist. The caption of the paper’s table says five different flip operations are needed in all, and its footnote 15 adds that the final gate can be dropped altogether if one simply redefines which output states count as logical 0 and 1.",
      ],
    },
    {
      heading: "Worked example: amplitude damping on qubit 4",
      body: [
        "The paper’s abstract promises protection against “general one qubit errors”, not just clean flips. To see what that means in numbers, take an error that is neither a flip nor a rotation: amplitude damping, the loss of energy from |1⟩ to |0⟩, of strength γ = 0.2 on qubit 4. The stored state is chosen for illustration as 0.6|0⟩ + 0.8|1⟩. All figures below were computed for this page in Python and checked in check.py.",
        "Amplitude damping has two Kraus operators, one for “no decay” and one for “decayed”. The point of the example is that each splits into Pauli parts, and the code handles each part separately.",
      ],
      bullets: [
        "Step 1, split the error. The no-decay operator diag(1, √0.8) equals 0.947214·I + 0.052786·Z. The decay operator, which sends |1⟩ to √0.2·|0⟩, equals 0.223607·(X + iY).",
        "Step 2, encode and damage. The encoded state 0.6|0_L⟩ + 0.8|1_L⟩ now carries four branches: undamaged, Z on qubit 4, X on qubit 4 and Y on qubit 4, with amplitudes set by those coefficients.",
        "Step 3, measure the syndrome. With the generators IZZZZ, IXXYY, XXIXZ and ZZXXI, the outcomes are 0000 (no error) with probability 0.947214² = 0.897214, 0111 (Z₄) with 0.052786² = 0.002786, 1100 (X₄) with 0.05 and 1011 (Y₄) with 0.05. The four add to 1.",
        "Step 4, correct. Apply nothing, Z₄, X₄ or Y₄ according to the outcome. In every branch the state returns exactly to 0.6|0_L⟩ + 0.8|1_L⟩; the computed fidelity is 1.0 to 12 decimal places.",
        "Step 5, compare with no code. The same damping on a single bare qubit in 0.6|0⟩ + 0.8|1⟩ leaves a fidelity of 0.9155.",
        "Step 6, check that the code learned nothing. Repeating the calculation for 20 random logical states gives the same four syndrome probabilities every time, so the measurement reveals the error but not α or β.",
      ],
      after: [
        "Two things in this trace are easy to miss. A Z component appears even though damping never flips a phase on purpose: it comes from the no-decay branch shrinking |1⟩ relative to |0⟩. And X and Y are reported with equal probability, 0.05 each, because the decay operator is an equal mixture of the two. The code does not need to know any of this; it only needs every single-qubit Pauli to have its own syndrome, which is exactly what the counting in Eq. (4) buys.",
      ],
    },
    {
      heading: "When damping hits all five qubits: the 1 − cp² estimate in numbers",
      body: [
        "The paper’s only performance statement is that, with errors allowed on more than one qubit, the encoded fidelity is 1 − cp² plus higher terms, against 1 − p for a bare qubit. To make that concrete, this page applied amplitude damping of the same strength γ to all five qubits of the paper’s code, then perfect syndrome measurement and correction, and computed the average fidelity of the recovered logical qubit. The bare-qubit column uses the same damping on one unencoded qubit.",
        "Average fidelity here means fidelity averaged over all input states. It was obtained from the entanglement fidelity F_e of the channel, by encoding one half of a Bell pair, through F_avg = (2F_e + 1)/3.",
      ],
      table: {
        caption: "Computed for this page on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Damping strength γ on every qubit; syndrome measurement and correction assumed perfect.",
        headers: ["γ per qubit", "Bare qubit, 1 − F_avg", "Five-qubit code, 1 − F_avg", "Improvement factor"],
        rows: [
          ["0.01", "3.34 × 10⁻³", "1.65 × 10⁻⁴", "about 20"],
          ["0.02", "6.68 × 10⁻³", "6.55 × 10⁻⁴", "about 10"],
          ["0.05", "1.68 × 10⁻²", "3.99 × 10⁻³", "about 4.2"],
          ["0.10", "3.38 × 10⁻²", "1.53 × 10⁻²", "about 2.2"],
          ["0.20", "6.85 × 10⁻²", "5.57 × 10⁻²", "about 1.2"],
          ["0.30", "1.04 × 10⁻¹", "1.14 × 10⁻¹", "worse than bare"],
        ],
      },
      after: [
        "The encoded error roughly quadruples when γ doubles at small γ (1.65 × 10⁻⁴ to 6.55 × 10⁻⁴), the p² behaviour the paper predicts, while the bare error only doubles. The two curves cross at γ ≈ 0.264, found by root-finding. Above that, two-qubit errors are common enough that the code’s miscorrections outweigh its fixes.",
        "That break-even point is an upper limit, not a forecast for hardware. It assumes the decoder works without error, which the paper also assumes. Once the syndrome circuit itself is noisy the break-even point falls sharply, which is why the fault-tolerance results described below were needed before any of this mattered for a real machine.",
      ],
    },
    {
      heading: "The counting argument for more errors, and Gottesman’s family",
      body: [
        "The paper’s Eq. (4) is the t = 1 case of what Ekert and Macchiavello, posting two days later, called a quantum version of the Hamming bound. For a code storing one qubit and correcting t errors with all error subspaces orthogonal, the count becomes the sum over j from 0 to t of C(n, j)·3ʲ cases, each needing two dimensions. Knill and Laflamme’s April 1996 paper states a different kind of bound, Theorem 5.1, that an e-error-correcting code on r qubits for a k-dimensional space needs r ≥ 4e + ⌈log k⌉, and notes that the proof for general e would appear elsewhere. For one qubit (k = 2) that reads r ≥ 4e + 1.",
      ],
      table: {
        caption: "Smallest n allowed by each count for one logical qubit, computed for this page. The Hamming count applies to codes where every error has its own subspace; the Knill–Laflamme bound is as stated in their Theorem 5.1.",
        headers: ["Errors corrected", "Hamming count, smallest n", "Cases at that n", "Knill–Laflamme bound 4e + 1"],
        rows: [
          ["1", "5", "16 cases in 2⁴ = 16 pairs of dimensions", "5"],
          ["2", "10", "436 cases in 2⁹ = 512", "9"],
          ["3", "15", "13,276 cases in 2¹⁴ = 16,384", "13"],
        ],
      },
      after: [
        "At one error the two bounds agree, and the five-qubit code meets both. At two and three errors they part: the Hamming count asks for more qubits than the Knill–Laflamme bound. This table only shows what the bounds allow; it does not say which sizes are achieved by real codes.",
        "Perfection is rare. For a single-error code on n qubits storing k qubits, the count is perfect only when 2^(n−k) = 1 + 3n exactly, which needs 1 + 3n to be a power of 4. Searching n up to 1,000 for this page gives n = 5, 21, 85 and 341 (plus the trivial n = 1). With one logical qubit, only n = 5 works.",
        "Gottesman’s paper of 29 April 1996 took the counting in a different direction. Its abstract describes an infinite family of single-error codes with n = 2ʲ qubits and k = n − j − 2 encoded qubits that saturate the quantum Hamming bound. Those codes are not perfect in the tiling sense; their counts leave between a fifth and a quarter of the syndromes unused. What they reach is the largest whole-number k that the bound permits for each n, as the next table shows.",
      ],
    },
    {
      heading: "Gottesman’s codes against the bound",
      body: [
        "For each length the table lists the encoded qubits of Gottesman’s family, the syndromes those codes have, the cases a single-error code must distinguish, and the largest k the Hamming count allows, computed as the whole-number part of n − log₂(1 + 3n).",
      ],
      table: {
        caption: "Family parameters from the abstract of Gottesman, quant-ph/9604038 (opened 30 December 2026); counts computed for this page.",
        headers: ["n = 2ʲ", "k = n − j − 2", "Syndromes 2^(n−k)", "Cases 1 + 3n", "Largest k allowed", "Rate k/n"],
        rows: [
          ["8", "3", "32", "25", "3", "0.375"],
          ["16", "10", "64", "49", "10", "0.625"],
          ["32", "25", "128", "97", "25", "0.781"],
          ["64", "56", "256", "193", "56", "0.875"],
          ["128", "119", "512", "385", "119", "0.930"],
        ],
      },
      after: [
        "The comparison shows two ideas of efficiency. The five-qubit code wastes no dimension but stores only one qubit in five, a rate of 0.2. Gottesman’s codes leave syndromes unused but push the rate towards 1 as n grows. Both still correct only one error per block, which is why neither family, on its own, is the route to large machines.",
      ],
    },
    {
      heading: "The spring of 1996: who found what, and when",
      body: [
        "The five-qubit code is often described as found by two groups at once. The arXiv dates show a tight sequence over three months, and each paper did something the others did not. Dates are the first-version submission dates on the arXiv pages opened for this page.",
      ],
      table: {
        caption: "First-version arXiv dates and contents, from the abstract pages opened on 30 December 2026.",
        headers: ["Date (1996)", "Authors", "arXiv", "What it added"],
        rows: [
          ["27 February", "Laflamme, Miquel, Paz, Zurek", "quant-ph/9602019", "Explicit five-qubit code; counting bound 2(3n + 1) ≤ 2ⁿ; decoder as reversed encoder"],
          ["29 February", "Ekert, Macchiavello", "quant-ph/9602022", "Quantum versions of the Hamming and Gilbert–Varshamov bounds"],
          ["23 April", "Bennett, DiVincenzo, Smolin, Wootters", "quant-ph/9604024", "Independent five-qubit code; link between codes and entanglement purification; hashing codes of rate 1 − S"],
          ["26 April", "Knill, Laflamme", "quant-ph/9604034", "Necessary and sufficient conditions for any code; argument that five qubits is the minimum for one error"],
          ["29 April", "Gottesman", "quant-ph/9604038", "Infinite family of single-error codes reaching the Hamming limit on k"],
          ["22 May", "DiVincenzo, Shor", "quant-ph/9605031", "Fault-tolerant error correction, demonstrated on a five-qubit code"],
        ],
      },
      after: [
        "Knill and Laflamme’s paper says plainly where the five-qubit code came from: the basis it writes down is the one used in the Laflamme, Miquel, Paz and Zurek paper to find the code, and its minimality argument assumes a four-qubit code exists and derives a contradiction. That argument does not start from the assumption, used in the 1996 letter, that every error has its own subspace.",
      ],
    },
    {
      heading: "On hardware: nuclear spins, superconducting circuits and diamond",
      body: [
        "The code was a natural first target for small processors because it needs only five data qubits. Three experiments opened for this page show how the goal moved from showing that the networks work, to running them with fault tolerance. All figures are the authors’ reported values.",
      ],
      table: {
        caption: "Reported values from the arXiv full texts or abstracts opened on 30 December 2026. Numbers are snapshots from each paper, not records.",
        headers: ["Posted", "Group", "Platform and qubits", "Reported results"],
        rows: [
          ["2001", "Knill, Laflamme, Martinez, Negrevergne", "NMR, five spins of ¹³C-labelled trans-crotonic acid (methyl group and C1–C4)", "Entanglement fidelity 0.75 (error below 0.02) when a randomly chosen qubit is depolarised; 67% average polarisation preserved"],
          ["2019", "Gong and colleagues", "Superconducting qubits, five for the code", "Encoded states 57.1(3)% fidelity overall and 98.6(1)% within the code space; logical Pauli gates 97.2(2)% in the code space; decoding 74.5(6)% using 92 gates"],
          ["2021", "Abobeih and colleagues", "Diamond: five ¹³C data spins, NV electron ancilla, ¹⁴N flag (seven qubits)", "Fault-tolerant encoding 95(2)% against 81(2)% non-fault-tolerant; transversal X 0.90(2), H 0.83(2), S 0.95(2); flagged check 0.77(4)"],
        ],
      },
      after: [
        "The NMR work set itself benchmark goals and met the one for preserving entanglement, a fidelity above 0.5, with its 0.75. The superconducting work shows how much of the error came from leaving the code space: fidelity inside it was near 99%, but only 57% overall. The diamond work used the flag method of Chao and Reichardt (2018), which the authors cite, so that a single extra qubit warns when an ancilla fault may have spread; its checks are written as cyclic shifts of XXYIY, a third set of generators for a code of the same parameters.",
      ],
    },
    {
      heading: "What the paper is often credited with, and what it did not do",
      body: [
        "Several things commonly attached to “the Laflamme five-qubit code” are not in the 1996 letter. Keeping them apart helps when reading later papers that cite it.",
      ],
      bullets: [
        "The checks XZZXI and their cyclic shifts are not in the paper. It gives codewords and a circuit; the stabilizer description came from later work.",
        "The paper did not prove minimality for all codes. Its counting covers codes with orthogonal error subspaces; the general argument is in Knill and Laflamme’s follow-up.",
        "The paper did not address faulty gates. Fault-tolerant syndrome measurement for the code began with DiVincenzo and Shor in May 1996.",
        "Perfect does not mean best. It describes how the code fills its space, not its gate set, threshold or tolerance to two errors, which is zero.",
        "The paper does not give a number for the improvement. Its 1 − cp² leaves c open; the table above supplies one example for amplitude damping.",
      ],
      after: [
        "One question the authors raised has a clean answer now: the sign pattern they could not explain is the pattern that makes Eq. (6) the joint +1 eigenspace of four commuting Pauli checks, as found above. Questions that stay open are practical ones, such as whether small non-CSS codes like this one are worth their awkward mixed X and Z checks on any hardware, compared with larger codes that are easier to measure.",
      ],
    },
  ],
  refs: [
    {
      title: "Perfect Quantum Error Correction Code (arXiv abstract page, quant-ph/9602019)",
      url: "https://arxiv.org/abs/quant-ph/9602019",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Confirmed the title, the four authors, the submission date of 27 February 1996, the single version, the comment “4 pages” and the abstract: five qubits, decoding by the reversed encoder, 16 outcomes from four measured qubits.",
    },
    {
      title: "Perfect Quantum Error Correction Code (arXiv full text)",
      url: "https://arxiv.org/pdf/quant-ph/9602019",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Read the full text: affiliations, the error model of Eq. (2) and (3), the counting condition Eq. (4), the codewords of Eq. (6), the gates of Figure 1, Table 1 and its caption, footnotes 15 and 16 on dropping the final gate and on degenerate codes, and the 1 − cp² fidelity remark.",
    },
    {
      title: "Perfect quantum error correcting code (record in the Universidad de Buenos Aires digital library)",
      url: "https://bdu.siu.edu.ar/bdu/Record/paper:paper_00319007_v77_n1_p198_Laflamme",
      publisher: "Universidad de Buenos Aires, Biblioteca Digital",
      note: "Opened 30 December 2026. Checked the journal details used in the citation: volume 77, issue 1, starting page 198, 1996, with an American Physical Society copyright line, and the Buenos Aires affiliation of Miquel and Paz.",
    },
    {
      title: "Mixed State Entanglement and Quantum Error Correction",
      url: "https://arxiv.org/abs/quant-ph/9604024",
      publisher: "arXiv (Physical Review A, DOI 10.1103/PhysRevA.54.3824)",
      note: "Opened 30 December 2026. Checked the authors Bennett, DiVincenzo, Smolin and Wootters, the first submission date of 23 April 1996, and that the abstract presents a simple 5-bit single-error-correcting quantum code, the code–purification equivalence and hashing codes of rate 1 − S.",
    },
    {
      title: "Error Correction in Quantum Communication",
      url: "https://arxiv.org/abs/quant-ph/9602022",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Ekert and Macchiavello, the submission date of 29 February 1996, and that the abstract introduces quantum versions of the Hamming and Gilbert–Varshamov bounds.",
    },
    {
      title: "A Theory of Quantum Error-Correcting Codes (full text)",
      url: "https://arxiv.org/pdf/quant-ph/9604034",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Read Section 5 of the full text: Theorem 5.1 (r ≥ 4e + ⌈log k⌉, general proof deferred), the argument that r = 5 is the minimum for one error by contradiction from r = 4, and the remark that its Eq. (31) basis is the one used to find the five-qubit code. The abstract page gave the date 26 April 1996.",
    },
    {
      title: "A Class of Quantum Error-Correcting Codes Saturating the Quantum Hamming Bound",
      url: "https://arxiv.org/abs/quant-ph/9604038",
      publisher: "arXiv (Physical Review A 54, 1862)",
      note: "Opened 30 December 2026. Checked the author Gottesman, the first submission date of 29 April 1996, the journal reference, and the family n = 2ʲ, k = n − j − 2 correcting one error.",
    },
    {
      title: "Fault-Tolerant Error Correction with Efficient Quantum Codes",
      url: "https://arxiv.org/abs/quant-ph/9605031",
      publisher: "arXiv (DOI 10.1103/PhysRevLett.77.3260)",
      note: "Opened 30 December 2026. Checked the authors DiVincenzo and Shor, the submission date of 22 May 1996, and that the abstract demonstrates a fault-tolerant detection and correction procedure on a 5-qubit code.",
    },
    {
      title: "Implementation of the Five Qubit Error Correction Benchmark (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0101034",
      publisher: "arXiv (DOI 10.1103/PhysRevLett.86.5811)",
      note: "Opened 30 December 2026. Read the full text: five spins of ¹³C-labelled trans-crotonic acid, the benchmark goals, entanglement fidelity 0.75 with error below 0.02 for a randomly depolarised qubit, and 67% average polarisation preservation.",
    },
    {
      title: "Experimental exploration of five-qubit quantum error correcting code with superconducting qubits",
      url: "https://arxiv.org/abs/1907.04507",
      publisher: "arXiv (DOI 10.1093/nsr/nwab011)",
      note: "Opened 30 December 2026. Checked the authors (Gong, Yuan, Wang and others), the first submission date of 10 July 2019, and the abstract’s figures: 57.1(3)% and 98.6(1)% for encoded states, 97.2(2)% for logical Pauli operations, 74.5(6)% for decoding with 92 gates.",
    },
    {
      title: "Fault-tolerant operation of a logical qubit in a diamond quantum processor (full text)",
      url: "https://arxiv.org/pdf/2108.01646",
      publisher: "arXiv (DOI 10.1038/s41586-022-04819-6)",
      note: "Opened 30 December 2026. Read the full text: five ¹³C data spins, the NV electron as ancilla and the ¹⁴N spin as flag, stabilizers XXYIY and cyclic shifts, logical fidelities 95(2)% and 81(2)% for the two encodings, transversal gate fidelities and the flagged check at 0.77(4), and the citation of Chao and Reichardt (2018).",
    },
    {
      title: "Quantum Error Correction for Quantum Memories",
      url: "https://arxiv.org/abs/1302.3428",
      publisher: "arXiv (Reviews of Modern Physics, DOI 10.1103/RevModPhys.87.307)",
      note: "Opened 30 December 2026. Checked the author Terhal, the version history (first 2013, version 7 in April 2015) and that the review covers stabilizer codes, error-correction conditions, fault tolerance and the surface code; used as the current review.",
    },
  ],
};
