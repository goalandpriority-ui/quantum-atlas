import type { DeepProfile } from "../deepTypes";

export const quantumErrorCorrectionCodes: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What an [[n,k,d]] label promises, and the counting rule that limits it",
      body: [
        "A stabilizer code on n qubits is fixed by r independent, commuting Pauli operators called generators. The states left unchanged by all of them form a space of dimension 2^(n−r), so the code holds k = n − r logical qubits. An error E is detected when it anticommutes with at least one generator; the list of which generators it anticommutes with is its syndrome, r bits long. An error that commutes with every generator but is not itself a product of generators changes the logical state without leaving a trace. The smallest number of qubits such an undetectable error touches is the distance d.",
        "Two consequences matter for any code table. First, the code corrects every error on up to t = ⌊(d − 1)/2⌋ qubits and detects every error on up to d − 1 qubits, so a distance-2 code such as [[4,2,2]] detects but cannot correct. Second, there are only 2^r = 2^(n−k) syndromes, so a code whose syndromes distinguish all the errors it corrects (a non-degenerate code) needs 2^(n−k) ≥ Σ_{j=0}^{t} 3^j C(n, j). Gottesman’s 1996 paper writes this quantum Hamming bound in the equivalent form 2^k Σ 3^j C(n, j) ≤ 2^n. Degenerate codes, in which different errors act the same way on the code space, can reuse syndromes; Gottesman’s appendix argues that the bound still holds for a restricted class of them.",
        "For t = 1 the bound reads 2^(n−k) ≥ 1 + 3n. The table applies it to every length from 5 to 16 and marks the codes that reach the largest allowed k. The bound says only what is impossible; whether a code reaching it exists is a separate question, answered yes for n = 5, 8 and 16 by the codes named.",
      ],
      table: {
        caption: "Largest k allowed by the single-error quantum Hamming bound, 2^(n−k) ≥ 1 + 3n, and codes that reach it. QuantumAtlas calculation in NumPy, 23 December 2026; code parameters from the papers by Laflamme and colleagues (1996), Steane (1996) and Gottesman (1996).",
        headers: ["n", "1 + 3n errors to label", "Largest k allowed", "Syndromes 2^(n−k) at that k", "A known code at this length"],
        rows: [
          ["5", "16", "1", "16 (no spare)", "[[5,1,3]], Laflamme and colleagues: reaches the bound"],
          ["7", "22", "2", "32", "[[7,1,3]], Steane: k = 1, below the bound"],
          ["8", "25", "3", "32", "[[8,3,3]], Gottesman: reaches the largest k"],
          ["9", "28", "4", "32", "[[9,1,3]], Shor’s code: k = 1, far below"],
          ["10", "31", "5", "32", "—"],
          ["12", "37", "6", "64", "—"],
          ["16", "49", "10", "64", "[[16,10,3]], Gottesman’s next member: reaches the largest k"],
        ],
      },
      after: [
        "Two remarks follow from the arithmetic. The five-qubit code is called perfect because it fills its syndrome space exactly: 16 syndromes for 16 situations. The [[8,3,3]] code leaves 32 − 25 = 7 syndromes unused, yet a fourth logical qubit would halve the syndromes to 16, fewer than 25, so k = 3 is the best any non-degenerate eight-qubit code can do. Gottesman’s family [[2^j, 2^j − j − 2, 3]] continues as [[32,25,3]] and [[64,56,3]], whose rates 25/32 = 0.78 and 56/64 = 0.875 climb towards 1. High rate at distance 3 is cheap; high rate with growing distance is the hard part.",
      ],
    },
    {
      heading: "Ten codes side by side: parameters, checks, wiring and gates",
      body: [
        "The table lines up the codes a reader meets most often. Rate is k/n with data qubits only; a family that grows is shown at one member, with its general form in the first column. Check weight is the number of qubits in each generator. Threshold is given only where a source opened for this page reports one, with that source; a blank means only that no figure is quoted here, not that the code has none.",
      ],
      table: {
        caption: "Code families compared. Parameters checked by QuantumAtlas in NumPy where marked by a computation elsewhere on this page; thresholds and bivariate bicycle details are the cited authors’ reported values; transversal-gate entries describe gates applied qubit by qubit between or within blocks.",
        headers: ["Code (family form)", "[[n,k,d]] shown", "Rate k/n", "Check weights", "Connectivity needed", "Threshold reported", "Transversal gates", "Usual decoder"],
        rows: [
          ["[[4,2,2]] detection code", "[[4,2,2]]", "0.500", "4 (XXXX, ZZZZ)", "all four qubits", "—", "detection only; logical Paulis", "parity check, discard"],
          ["Five-qubit code (Laflamme and colleagues, 1996)", "[[5,1,3]]", "0.200", "4 (cyclic XZZXI)", "any-to-any in a block of 5", "—", "not CSS, so no transversal CNOT", "16-entry lookup"],
          ["Steane code (Steane, 1996), CSS from Hamming", "[[7,1,3]]", "0.143", "4 (six checks)", "any-to-any in a block of 7", "—", "CNOT, H, S (Clifford group)", "two Hamming syndromes"],
          ["Gottesman Hamming-type [[2^j, 2^j − j − 2, 3]]", "[[8,3,3]]", "0.375", "8, 8, 6, 6, 6", "any-to-any in a block of 8", "—", "not examined here", "32-entry lookup"],
          ["Shor code (1995), nested repetition", "[[9,1,3]]", "0.111", "2 (Z type), 6 (X type)", "small blocks", "—", "CNOT (CSS)", "majority votes"],
          ["[[8,3,2]] cube code", "[[8,3,2]]", "0.375", "8 (X), 4 (Z faces)", "within a block of 8", "—", "CCZ and CNOT (Bluvstein and colleagues)", "detection, discard"],
          ["Toric code (Kitaev, 1997) [[2k², 2, k]]", "[[98,2,7]]", "0.020", "4", "square lattice on a torus", "—", "CNOT between blocks", "matching"],
          ["Rotated surface code [[d², 1, d]]", "[[49,1,7]]", "0.020", "4 bulk, 2 edge", "nearest neighbours, square grid", "0.57% per step (Fowler and colleagues, 2012, their model)", "CNOT between patches (demonstrated on atoms)", "matching, union-find, neural network"],
          ["Triangular colour code (Bombin and Martin-Delgado, 2006), 6.6.6", "[[37,1,7]]", "0.027", "6 bulk, 4 edge", "three-colourable lattice", "—", "whole Clifford group", "colour-code variants of matching and others"],
          ["Bivariate bicycle (Bravyi and colleagues, 2023)", "[[144,12,12]]", "0.083", "6", "degree 6, two planar layers, some long links", "0.8% (their circuit noise model)", "none in general; ancilla systems", "BP-OSD"],
        ],
      },
      after: [
        "The [[8,3,3]] and [[8,3,2]] codes both have rate 0.375, but the first corrects one error while the second only detects one; what [[8,3,2]] buys with its lower distance is a transversal CCZ, the non-Clifford gate that the codes with larger distance lack. The colour code at distance 7 uses 37 data qubits against the surface code’s 49 and has all Clifford gates transversal, paid for with weight-6 checks. The bivariate bicycle code has the highest rate among codes whose distance can grow, paid for with wiring.",
        "One number condenses the rate–distance trade: k d²/n. It is 1.00 for every surface and toric patch, 1.32 for the distance-7 colour code, and 12.0 for [[144,12,12]] (QuantumAtlas arithmetic). The qLDPC Codes lesson explains why flat, local codes cannot push it up without limit.",
      ],
    },
    {
      heading: "The [[8,3,3]] syndrome table, every single-qubit error",
      body: [
        "The lessons trace the syndrome tables of the bit-flip, Shor, Steane, five-qubit and surface codes. Gottesman’s [[8,3,3]] code is the smallest of his Hamming-type family and stores three qubits, so its table shows something the one-qubit codes cannot: a code that spends almost all of its syndrome space on single errors while protecting several logical qubits at once.",
        "The generators, in Gottesman’s order, are M1 = XXXXXXXX, M2 = ZZZZZZZZ, M3 = XIXIZYZY, M4 = XIYZXIYZ and M5 = XZIYIYXZ. Each syndrome below is written as five bits, bit i being 1 when the error anticommutes with Mi. On one qubit, two different non-identity Paulis always anticommute.",
        "Trace one entry by hand: Z on qubit 6. M1 has X there, which anticommutes with Z, giving 1. M2 has Z, which commutes, giving 0. M3 has Y, giving 1. M4 has I, giving 0. M5 has Y, giving 1. The syndrome is 10101, as the table shows.",
      ],
      table: {
        caption: "Syndromes (M1 M2 M3 M4 M5) of all 24 single-qubit errors in the [[8,3,3]] code, computed by QuantumAtlas in NumPy on 23 December 2026 from the generators in Gottesman’s Table II.",
        headers: ["Qubit", "X error", "Y error", "Z error"],
        rows: [
          ["1", "01000", "11111", "10111"],
          ["2", "01001", "11001", "10000"],
          ["3", "01010", "11100", "10110"],
          ["4", "01011", "11010", "10001"],
          ["5", "01100", "11110", "10010"],
          ["6", "01101", "11000", "10101"],
          ["7", "01110", "11101", "10011"],
          ["8", "01111", "11011", "10100"],
        ],
      },
      code: {
        caption: "Building the table and checking the bound. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3. Output, line by line: 24 24 / 11100 ['IIYIIIII'] / 5 1 32 32 / 7 1 44 128 / 8 3 200 256 / 8 4 400 256. The first line says 24 errors give 24 distinct syndromes; the second that X₁Z₈ shares its syndrome with Y₃; the rest compare 2^k(1 + 3n) with 2^n.",
        lines: [
          "import numpy as np",
          "G = [\"XXXXXXXX\", \"ZZZZZZZZ\", \"XIXIZYZY\", \"XIYZXIYZ\", \"XZIYIYXZ\"]",
          "def vec(p):  # Pauli string to (x|z) bits",
          "    return np.array([c in \"XY\" for c in p] + [c in \"ZY\" for c in p], int)",
          "def anti(a, b):  # 1 if the Paulis anticommute",
          "    return int((a[:8] @ b[8:] + a[8:] @ b[:8]) % 2)",
          "S = [vec(g) for g in G]",
          "assert all(anti(a, b) == 0 for a in S for b in S)",
          "table = {}",
          "for q in range(8):",
          "    for P in \"XYZ\":",
          "        e = \"I\" * q + P + \"I\" * (7 - q)",
          "        table[e] = \"\".join(str(anti(s, vec(e))) for s in S)",
          "print(len(table), len(set(table.values())))",
          "two = vec(\"XIIIIIIZ\")",
          "s2 = \"\".join(str(anti(s, two)) for s in S)",
          "print(s2, [e for e, s in table.items() if s == s2])",
          "for n, k in [(5, 1), (7, 1), (8, 3), (8, 4)]:",
          "    print(n, k, 2 ** k * (1 + 3 * n), 2 ** n)",
        ],
      },
      after: [
        "The pattern is visible without the code. Every X error starts 01, every Z error 10 and every Y error 11, because M1 = all X and M2 = all Z act as a two-bit tag for the error type. For X errors the last three bits count up in binary from 000 on qubit 1 to 111 on qubit 8, exactly like the column labels of a classical Hamming code; Z and Y errors use the same eight three-bit labels in a shuffled order. Each Y syndrome is the bit-wise sum of the X and Z syndromes of the same qubit, since Y equals X times Z up to a phase.",
      ],
    },
    {
      heading: "Where the eight-qubit code fails, and what three five-qubit blocks would do instead",
      body: [
        "Any distance-3 code fails on some two-qubit errors; the question is how. QuantumAtlas enumerated all 252 two-qubit Pauli errors (28 pairs of positions times 9 Pauli pairs). Every one has a nonzero syndrome, as distance 3 requires. 84 of them land on one of the 7 syndromes that no single error uses, so a decoder sees that something went wrong but has no single-qubit fix to apply. The other 168 share a syndrome with some single-qubit error, and the lookup decoder applies that fix and makes things worse.",
        "The example in the core section is X₁Z₈. Its syndrome 11100 belongs to Y₃. After the decoder applies Y₃, the total change is X₁Y₃Z₈, a weight-3 operator that commutes with all five generators. The stabilizer group has 32 elements, with weights 0 (once), 6 (28 times) and 8 (3 times), so no weight-3 operator is in it, and X₁Y₃Z₈ must act as a nontrivial logical operation. A brute-force count found no logical operator of weight 1 or 2 and exactly 56 of weight 3, which confirms d = 3.",
        "To compare with spending the same job on one-qubit codes, take a simple illustrative noise model: each physical qubit independently suffers some Pauli error with probability p per round, syndrome measurement is perfect, and any two or more errors in a block count as failure (for this code every two-qubit error does fail or get flagged, so that is exact at second order). The table shows the arithmetic at two values of p.",
      ],
      table: {
        caption: "Storing three logical qubits: one [[8,3,3]] block against three [[5,1,3]] blocks and three bare qubits. Illustrative independent-error model with perfect syndrome extraction, not a hardware prediction. QuantumAtlas calculation, 23 December 2026.",
        headers: ["Scheme", "Physical qubits", "Failure per round at p = 10⁻³", "Failure per round at p = 10⁻²"],
        rows: [
          ["Three bare qubits, no code", "3", "3.0 × 10⁻³", "3.0 × 10⁻²"],
          ["One [[8,3,3]] block: P(two or more of 8 err)", "8", "2.8 × 10⁻⁵", "2.7 × 10⁻³"],
          ["Three [[5,1,3]] blocks: 3 × P(two or more of 5 err)", "15", "3.0 × 10⁻⁵", "about 2.9 × 10⁻³"],
          ["One [[7,1,3]] Steane block, for scale (one logical qubit)", "7", "2.1 × 10⁻⁵", "2.0 × 10⁻³"],
        ],
      },
      after: [
        "In this model the eight-qubit block matches three five-qubit blocks while using 8 qubits instead of 15, a saving of 47%, because the chance of two faults among 8 qubits (about 28p²) is close to that of two faults in any of three blocks of 5 (about 3 × 10p² = 30p²). The catch is that the bigger block fails as a unit: one double fault can corrupt all three logical qubits together, while separate blocks keep failures independent. Real syndrome circuits also add faults, and the [[8,3,3]] code’s weight-6 and weight-8 checks need deeper circuits than the five-qubit code’s weight-4 checks, so the saving shrinks under circuit-level noise.",
      ],
    },
    {
      heading: "Qubit bills for one logical error target: twelve surface patches against bivariate bicycle blocks",
      body: [
        "The lessons scale the surface code from Google’s measured Λ and compare codes at equal distance. Here the question is different: if twelve logical qubits must reach the same error per round that Bravyi and colleagues report for a bivariate bicycle block, how many qubits does each approach need, under a stated surface-code model?",
        "Inputs. For the bivariate bicycle side, the logical error rates per syndrome cycle in Table 1 of Bravyi and colleagues (arXiv 2308.07915, full text opened): 2 × 10⁻⁷ at p = 10⁻³ and 8 × 10⁻¹³ at p = 10⁻⁴ for [[144,12,12]], and 2 × 10⁻¹² and 1 × 10⁻²² for [[288,12,18]]. Each block uses 2n physical qubits including checks: 288 and 576. These are the authors’ numerically computed and extrapolated values under their circuit noise model, and this page treats each as the chance per cycle that the block of 12 fails. For the surface side, Fowler and colleagues’ 2012 formula P_L ≈ 0.03 (p/p_th)^((d+1)/2) with p_th = 0.57%, the target split evenly over 12 patches, and 2d² − 1 qubits per rotated patch. Logical gates, magic states and routing are left out.",
      ],
      table: {
        caption: "Physical qubits for 12 logical qubits at a bivariate bicycle block’s reported error rate. Surface code under Fowler and colleagues’ scaling formula; ratios are QuantumAtlas arithmetic, 23 December 2026, and change with the surface-code model chosen.",
        headers: ["Physical error p", "Target per cycle (whole block)", "Bivariate bicycle block", "Surface distance needed", "12 rotated patches", "Ratio"],
        rows: [
          ["10⁻³", "2 × 10⁻⁷", "[[144,12,12]]: 288", "17 (P_L ≈ 4.7 × 10⁻⁹ each)", "12 × 577 = 6,924", "24"],
          ["10⁻³", "2 × 10⁻¹²", "[[288,12,18]]: 576", "29 (1.4 × 10⁻¹³ each)", "12 × 1,681 = 20,172", "35"],
          ["10⁻⁴", "8 × 10⁻¹³", "[[144,12,12]]: 288", "13 (1.5 × 10⁻¹⁴ each)", "12 × 337 = 4,044", "14"],
          ["10⁻⁴", "1 × 10⁻²²", "[[288,12,18]]: 576", "25 (4.5 × 10⁻²⁵ each)", "12 × 1,249 = 14,988", "26"],
        ],
      },
      after: [
        "Bravyi and colleagues give a smaller gap for the first row: the surface code would need nearly 3,000 physical qubits, from their own simulation of surface-code patches with 12 logical qubits at distances 9 to 15. The difference from 6,924 is the model, not the arithmetic. Fowler and colleagues’ 2012 formula has a threshold of 0.57% and a prefactor of 0.03 from an older noise model and decoder; a surface code simulated with a modern circuit model and decoder needs a smaller distance for the same target. Both numbers say the same thing in different strengths: at p = 10⁻³ a high-rate code stores 12 logical qubits with one to two orders of magnitude fewer qubits than separate patches, if its long-range links work as well as the model assumes.",
        "A better physical error rate narrows the gap. Going from p = 10⁻³ to 10⁻⁴ lowers the surface distance for the gross-code target from 17 to 13 and the ratio from 24 to 14, because the surface code gains more from each step of distance when p/p_th is smaller (p/p_th = 0.175 at p = 10⁻³ and 0.0175 at 10⁻⁴). Fowler and colleagues state the same scale in their own words: for p ≲ 10⁻³, a logical qubit needs 10³ to 10⁴ physical qubits to reach logical errors of 10⁻¹⁴ to 10⁻¹⁵; their formula reaches 10⁻¹⁴ at d = 33, or (2d − 1)² = 4,225 qubits in the patch layout they count.",
      ],
    },
    {
      heading: "The bivariate bicycle family in Bravyi and colleagues’ own table",
      body: [
        "The gross code anchors most comparisons, so here is its family. Net encoding rate counts check qubits too, k/(2n). The circuit-level distance d_circ is the smallest number of faults in the syndrome circuits that cause an undetected logical error; for every member it is at most the code distance and sometimes below it. The pseudo-threshold p₀ is the paper’s break-even point, the solution of p_L(p) = kp, where kp estimates the chance that at least one of k unencoded qubits fails.",
      ],
      table: {
        caption: "Values as reported in Table 1 of Bravyi, Cross, Gambetta, Maslov, Rall and Yoder (arXiv 2308.07915 v-dated 22 February 2024, full text opened 23 December 2026): circuit noise model, BP-OSD decoder; logical error rates at p = 10⁻⁴ extrapolated by the authors. Net rate reduced to a fraction by QuantumAtlas.",
        headers: ["Code", "Net rate k/(2n)", "Circuit distance d_circ", "Pseudo-threshold p₀", "p_L per cycle at p = 10⁻³", "p_L per cycle at p = 10⁻⁴"],
        rows: [
          ["[[72,12,6]]", "1/12", "≤ 6", "0.0048", "7 × 10⁻⁵", "7 × 10⁻⁸"],
          ["[[90,8,10]]", "1/22.5 (paper: 1/23)", "≤ 8", "0.0053", "5 × 10⁻⁶", "4 × 10⁻¹⁰"],
          ["[[108,8,10]]", "1/27", "≤ 8", "0.0058", "3 × 10⁻⁶", "1 × 10⁻¹⁰"],
          ["[[144,12,12]]", "1/24", "≤ 10", "0.0065", "2 × 10⁻⁷", "8 × 10⁻¹³"],
          ["[[288,12,18]]", "1/48", "≤ 18", "0.0069", "2 × 10⁻¹²", "1 × 10⁻²²"],
        ],
      },
      after: [
        "Three details matter when quoting these. All five codes have weight-6 checks and a depth-7 syndrome circuit regardless of length, which is what makes the family attractive for hardware. The paper states that a distance-13 surface code has a net rate of 1/338 against 1/24 for the gross code; 338 = 2 × 13², counting data and check qubits. And the paper’s own sentence about the gross code is that 2 × 10⁻⁷ per cycle is enough to preserve 12 logical qubits for nearly one million syndrome cycles; the reciprocal, 5 × 10⁶ cycles, is the mean time to failure under that rate, so the authors’ phrasing is the cautious one.",
      ],
    },
    {
      heading: "Experiments that tested code families, 2023 to 2024",
      body: [
        "Hardware has run members of most families in the table, at small sizes and mostly as memories or single gates. The lessons on the surface code, the Steane code and the path to fault tolerance add trapped-ion results and later work.",
      ],
      table: {
        caption: "Reported values from the cited papers (authors’ numbers). Bluvstein and colleagues: arXiv 2312.03982, full text opened. Google Quantum AI (Acharya and colleagues): arXiv 2408.13687, full text opened. Simulation results are marked as such.",
        headers: ["Year", "Team and platform", "Code family", "What was run", "Reported values", "What it did not show"],
        rows: [
          ["2023", "Bluvstein and colleagues (Harvard, QuEra, MIT, NIST/UMD); up to 280 rubidium atoms", "Rotated surface codes d = 3, 5, 7", "Transversal CNOT between two logical qubits", "Bell-pair error fell with distance when decoded with correlated decoding, not with conventional decoding; physical two-qubit gate fidelity 99.5%", "Repeated rounds of correction during an algorithm, which the authors name as the next milestone"],
          ["2023", "Same", "Colour codes, d = 3", "40 codes on 280 atoms; 4-qubit logical GHZ state; teleportation", "GHZ fidelity 72(2)%, 99.85% with error detection; |0⟩ preparation 99.91%", "Correction at larger distance"],
          ["2023", "Same", "[[8,3,2]] cube codes", "Circuits on up to 48 logical qubits (16 blocks, 128 atoms) with 228 logical two-qubit gates and 48 CCZ gates", "Benchmark score about 0.1 at 48 logical qubits; 0.156 to 0.616 at 12 with error detection", "Error correction: distance 2 detects only"],
          ["2023", "Bravyi and colleagues (IBM), simulation", "Bivariate bicycle codes", "Circuit-level simulation, not hardware", "Threshold 0.8%; 288 qubits for 12 logical qubits at 2 × 10⁻⁷ per cycle at p = 10⁻³", "Any hardware run; long-range couplers had to be built"],
          ["2024", "Google Quantum AI (Acharya and colleagues); superconducting transmons", "Rotated surface code d = 3, 5, 7", "Logical memory; real-time decoding at d = 5", "d = 7 on 101 qubits; Λ = 2.14 ± 0.02; 0.143% ± 0.003% per cycle; 2.4 ± 0.3 times the best physical qubit’s lifetime; 63 µs decoder latency, 1.1 µs cycle", "Logical gates; errors near the 10⁻⁶ and lower levels algorithms need"],
          ["2024", "Same", "Repetition codes up to d = 29", "Bit-flip memory", "Performance limited by rare correlated events about once an hour, about 3 × 10⁹ cycles", "Protection against both error types"],
        ],
      },
      after: [
        "Two cross-checks on the reported numbers. A distance-7 rotated patch has 49 data and 48 measure qubits, 97 in all; the 101 that Google reports matches that plus four extra qubits, which the paper describes as 4 additional leakage-removal qubits. And 48 logical qubits in [[8,3,2]] blocks need 48/3 = 16 blocks of 8 atoms, 128 in all, the number Bluvstein and colleagues report; 40 distance-3 colour codes of 7 atoms account for all 280.",
        "In short: the surface code has run below threshold as a memory; transversal gates have run on atoms in small codes; the bivariate bicycle numbers here are simulated. Google’s 63 µs decoder latency is about 57 cycles at 1.1 µs (QuantumAtlas arithmetic), tolerable for a memory but a waiting cost once gates need the decoder’s answer.",
      ],
    },
    {
      heading: "Decoders differ by family, and so does what “fast enough” means",
      body: [
        "A small code is decoded by lookup: 32 rows for [[8,3,3]], 16 for the five-qubit code. That fails for growing families, since the table has 2^(n−k) rows: 2¹³² for the gross code’s 132 independent checks.",
        "Surface and toric codes have a structure that decoders exploit: each single error flips at most two checks of each type, so syndromes form the end points of error chains, and pairing them up (minimum-weight perfect matching, or the faster union-find method) gives a good correction. The Magic States and Decoders lesson works matching by hand. Google’s 2024 paper reports its best distance-7 numbers with a neural-network decoder (Λ = 2.14, 1.43 × 10⁻³ per cycle) and slightly worse ones with ensembled matching (Λ = 2.04, 1.71 × 10⁻³), plus a separate real-time decoder for the distance-5 run.",
        "qLDPC codes break that structure, because a weight-6 check with qubits in several checks lets one error flip up to six of them. Bravyi and colleagues decode with belief propagation, a message-passing method from classical LDPC codes, followed by ordered-statistics decoding when belief propagation does not settle; their simulations ran min-sum belief propagation with up to 10,000 iterations. Doing this in real time is an open engineering problem.",
      ],
    },
    {
      heading: "How to read a claim about a new code",
      body: [
        "A short checklist, built from the gaps between numbers on this page, separates what was shown from what was modelled.",
      ],
      bullets: [
        "Which [[n,k,d]], and does n include the check qubits? The gross code is 144 data qubits but 288 in hardware; Bravyi and colleagues’ net rate 1/24 counts both.",
        "Code distance or circuit distance? [[144,12,12]] has a reported circuit distance of at most 10.",
        "Which noise model and decoder produced the threshold or logical error rate? 0.57% (Fowler and colleagues, 2012) and 0.8% (Bravyi and colleagues, 2023) are not measured on the same scale.",
        "Simulation or hardware? The bivariate bicycle numbers above are simulated; the surface-code and atom-array numbers are measured.",
        "Memory or computation? A below-threshold memory, such as Google’s, is not yet a below-threshold logical gate.",
        "Correction or detection? Results that discard flagged runs, as with the [[8,3,2]] circuits, trade repetitions for accuracy and do not scale the same way.",
        "What is compared with what? A ratio of qubits depends on the baseline’s model, as the 6,924 against nearly 3,000 surface-code estimates in this entry show.",
      ],
      after: [
        "Open questions remain at every level: whether long-range couplers for qLDPC codes reach the error rates the simulations assume; whether colour or other codes with transversal Clifford gates can match the surface code’s tolerance to noise in hardware; how to run non-Clifford gates cheaply inside high-rate codes; and how to decode large codes fast enough. None of these has a settled answer as of this entry’s date.",
      ],
    },
  ],
  refs: [
    { title: "Scheme for reducing decoherence in quantum computer memory", url: "https://link.aps.org/abstract/PRA/v52/pR2493", publisher: "Physical Review A 52, R2493 (Peter W. Shor)", note: "Opened 23 December 2026. Abstract page: a quantum analogue of error-correcting codes for memory where decoherence acts independently on each qubit; received 17 May 1995. The page does not state the qubit count, so the [[9,1,3]] parameters on this entry come from the code’s structure, checked against the lessons." },
    { title: "Multiple particle interference and quantum error correction", url: "https://arxiv.org/pdf/quant-ph/9601029", publisher: "arXiv (Andrew Steane), submitted 30 January 1996", note: "Opened 23 December 2026. Full text: section 3.3 builds a seven-qubit single-error code from the [7,3,4] simplex code and its dual, the [7,4,3] Hamming code, and states that n = 7 is the smallest length with the required properties for that construction." },
    { title: "Perfect quantum error correcting code", url: "https://arxiv.org/abs/quant-ph/9602019", publisher: "arXiv (Laflamme, Miquel, Paz, Zurek), submitted 27 February 1996", note: "Opened 23 December 2026. Abstract page: one qubit encoded in five, described as the minimal number; readout distinguishes 16 cases, no error plus the 15 single-qubit errors." },
    { title: "A class of quantum error-correcting codes saturating the quantum Hamming bound", url: "https://arxiv.org/pdf/quant-ph/9604038", publisher: "arXiv (Daniel Gottesman, Caltech)", note: "Opened 23 December 2026. Full text: the family k = n − j − 2, n = 2^j, t = 1; the five generators of the eight-qubit code in Table II, used for this entry’s syndrome table; the bound written as 2^k Σ 3^l C(n, l) ≤ 2^n, and the appendix on degenerate codes." },
    { title: "Fault-tolerant quantum computation by anyons", url: "https://arxiv.org/pdf/quant-ph/9707021", publisher: "arXiv (A. Yu. Kitaev), submitted 9 July 1997", note: "Opened 23 December 2026. Full text, section 1: the toric code on a k × k lattice on a torus, a qubit on each edge (n = 2k²), vertex and face operators, a four-dimensional protected space (two qubits), and undetectable errors needing support of at least k." },
    { title: "Topological quantum distillation", url: "https://arxiv.org/pdf/quant-ph/0605138", publisher: "arXiv (H. Bombin, M. A. Martin-Delgado); Physical Review Letters 97, 180501", note: "Opened 23 December 2026. Full text: codes on three-colourable lattices where three links meet at each site; bit-wise Hadamard and CNOT, the phase gate on suitable lattices, and the conclusion that any Clifford operation can be done fault-tolerantly on certain triangular codes without selective addressing." },
    { title: "Surface codes: Towards practical large-scale quantum computation", url: "https://arxiv.org/pdf/1208.0928", publisher: "arXiv (Fowler, Mariantoni, Martinis, Cleland)", note: "Opened 23 December 2026. Full text: P_L ≅ 0.03 (p/p_th)^(d_e) with d_e = (d + 1)/2 and p_th = 0.57% (section VII); 10³ to 10⁴ physical qubits per logical qubit for p ≲ 10⁻³; about a billion physical qubits for factoring a 2,000-bit number (section I)." },
    { title: "High-threshold and low-overhead fault-tolerant quantum memory", url: "https://arxiv.org/pdf/2308.07915", publisher: "arXiv (Bravyi, Cross, Gambetta, Maslov, Rall, Yoder; IBM)", note: "Opened 23 December 2026. Full text: abstract figures (0.8% threshold, 288 qubits for 12 logical qubits, nearly 3,000 for the surface code), Table 1 rows for all five bivariate bicycle codes, weight-6 checks, degree-6 two-layer connectivity, depth-7 circuit, BP-OSD with up to 10,000 iterations, net rate 1/338 for the distance-13 surface code." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/pdf/2408.13687", publisher: "arXiv (Google Quantum AI and collaborators; first author Rajeev Acharya), submitted 24 August 2024", note: "Opened 23 December 2026. Abstract page and full text: the 101 qubits split as 49 data, 48 measure and 4 leakage-removal; neural-network decoder Λ = 2.14 ± 0.02 and 1.43 × 10⁻³ per cycle against ensembled matching Λ = 2.04 ± 0.02 and 1.71 × 10⁻³; distance-7 code on 101 qubits, Λ = 2.14 ± 0.02, 0.143% ± 0.003% per cycle, 2.4 ± 0.3 times the best physical qubit, 63 µs real-time decoder latency at distance 5 with a 1.1 µs cycle, repetition codes to distance 29 limited by events about once an hour." },
    { title: "Logical quantum processor based on reconfigurable atom arrays", url: "https://arxiv.org/pdf/2312.03982", publisher: "arXiv (Bluvstein and colleagues; Harvard, QuEra, MIT, NIST/UMD)", note: "Opened 23 December 2026. Full text: up to 280 atoms, 99.5% two-qubit gates; transversal CNOT between surface codes of distance 3 to 7; 40 colour codes; GHZ fidelity 72(2)% and 99.85% with detection; 48 logical qubits in [[8,3,2]] codes with 228 two-qubit and 48 CCZ logical gates; benchmark 0.156 to 0.616 at 12 logical qubits." },
  ],
};
