import type { DeepProfile } from "../deepTypes";

export const quantumArithmeticAdders: DeepProfile = {
  checkedOn: "December 28, 2026",
  sections: [
    {
      heading: "The 1995 networks: carry and sum blocks, and 7n + 1 qubits for exponentiation",
      body: [
        "Vedral, Barenco and Ekert posted “Quantum Networks for Elementary Arithmetic Operations” in November 1995 (arXiv quant-ph/9511018, submitted to Physical Review A). Their aim was to write down, gate by gate, the reversible circuit that computes aˣ mod N on a superposition of exponents x, the step that dominates the gate count of Shor’s algorithm. The paper builds it in layers, each made from the one below.",
        "The bottom layer is a plain adder built from two blocks. A carry block computes the carry into the next position from aᵢ, bᵢ and the previous carry; a sum block writes aᵢ ⊕ bᵢ ⊕ cᵢ into the b register. Run left to right, the carry blocks fill a temporary register of n − 1 qubits and the top carry goes into an extra qubit of b; then the carry blocks run in reverse to erase the temporary register while the sum blocks write the answer. With a, that is about 3n qubits, a total that follows from the register sizes the paper gives.",
        "Above the adder sit three layers: an adder modulo N (plain adders and subtracters, one overflow qubit and a second n-qubit temporary register), a controlled multiplier modulo N (controlled modular additions of 2ⁱa mod N, with three temporary n-qubit registers), and modular exponentiation (controlled multipliers by the constants a^(2ⁱ) mod N). The authors count 7n + 1 qubits for the whole first part of the factoring algorithm, which they break into 2n for the exponent x, n for the result and 4n + 1 temporary qubits, and then show how to reuse registers to bring the total down to 4n + 3. At n = 2048 those are 14,337 and 8,195 qubits.",
        "On gates the paper is qualitative: the adders scale linearly in n, a controlled modular multiplication needs of order n² elementary operations and the exponentiation of order n³, with the constant depending on what counts as elementary (the authors note that a Toffoli can be simulated with six CNOTs). Later papers tabulate the plain adder at 4n − 2 Toffolis, 4n − 2 CNOTs, depth 6n − 2 and n ancillas, the figures Cuccaro and co-authors use for comparison in 2004.",
      ],
    },
    {
      heading: "MAJ and UMA: the one-ancilla ripple-carry adder traced for 5 + 11",
      body: [
        "Cuccaro, Draper, Kutin and Moulton (arXiv quant-ph/0410184, October 2004) start from the fact that the carry out of position i is the majority of aᵢ, bᵢ and cᵢ. Their MAJ gate acts on three wires holding cᵢ, bᵢ and aᵢ: two CNOTs from the aᵢ wire turn the other two into bᵢ ⊕ aᵢ and cᵢ ⊕ aᵢ, then a Toffoli controlled by those two flips the aᵢ wire, which ends up holding MAJ(aᵢ, bᵢ, cᵢ) = cᵢ₊₁. That wire becomes the carry wire of the next MAJ, so the carries ripple upward through the a register and no carry register is needed. The single ancilla holds c₀ = 0.",
        "The UMA (unmajority and add) gate runs on the same three wires on the way down. In its two-CNOT form, used in the trace below, it is the Toffoli again followed by two CNOTs; the paper also gives a three-CNOT form with more parallelism, which its depth-optimised circuit uses. Either way UMA restores aᵢ, restores the carry wire below, and writes the sum bit sᵢ into the b wire. Before the downward sweep, one CNOT copies the top carry cₙ into an output qubit z.",
        "The table follows every wire for a = 5 (a₀a₁a₂a₃ = 1010, lowest bit first) and b = 11 (b₀b₁b₂b₃ = 1101). The trace applies the gate rules bit by bit; the same routine matched ordinary addition on all 256 pairs of 4-bit and all 65,536 pairs of 8-bit numbers.",
      ],
      table: {
        caption: "Wire values in the Cuccaro-type adder for 5 + 11 on four bits, lowest bit first. Bit-level simulation for this page, 28 December 2026; the Qiskit CDKMRippleCarryAdder gave the same final state.",
        headers: ["After", "Ancilla (c₀ wire)", "a wires a₀ a₁ a₂ a₃", "b wires b₀ b₁ b₂ b₃", "z", "What is now stored"],
        rows: [
          ["Start", "0", "1 0 1 0", "1 1 0 1", "0", "Inputs a = 5, b = 11"],
          ["MAJ₀", "1", "1 0 1 0", "0 1 0 1", "0", "a₀ wire holds c₁ = 1; ancilla holds a₀ ⊕ c₀"],
          ["MAJ₁", "1", "1 1 1 0", "0 1 0 1", "0", "a₁ wire holds c₂ = 1; a₀ wire holds a₁ ⊕ c₁ = 1"],
          ["MAJ₂", "1", "1 0 1 0", "0 1 1 1", "0", "a₂ wire holds c₃ = 1; a₁ wire holds a₂ ⊕ c₂ = 0"],
          ["MAJ₃", "1", "1 0 1 1", "0 1 1 1", "0", "a₃ wire holds c₄ = 1"],
          ["CNOT to z", "1", "1 0 1 1", "0 1 1 1", "1", "Carry-out copied: z = 1"],
          ["UMA₃", "1", "1 0 1 0", "0 1 1 0", "1", "a₃ restored to 0; s₃ = 0 written"],
          ["UMA₂", "1", "1 1 1 0", "0 1 0 0", "1", "a₂ restored; s₂ = 0"],
          ["UMA₁", "1", "1 0 1 0", "0 0 0 0", "1", "a₁ restored; s₁ = 0"],
          ["UMA₀", "0", "1 0 1 0", "0 0 0 0", "1", "a₀ and ancilla restored; s₀ = 0; result 10000 = 16"],
        ],
      },
      after: [
        "Each MAJ and each UMA contains one Toffoli, so this straightforward form uses 2n = 8 Toffolis, which is also what Qiskit’s CDKMRippleCarryAdder produces in its half form. The paper’s optimised adder saves one: it replaces the central MAJ–UMA pair by one Toffoli and two CNOTs and reaches 2n − 1 Toffolis, 5n − 3 CNOTs, 2n − 4 NOTs and depth 2n + 4 for n ≥ 2, of which 2n − 1 time slices are Toffolis and 5 are CNOT layers. Dropping the carry-out (addition mod 2ⁿ) gives 2n − 3 Toffolis, 5n − 7 CNOTs and depth 2n + 2; computing only the high bit, which turns the circuit into a comparator, gives 2n − 1 Toffolis, 4n − 3 CNOTs and depth 2n + 3. All are the authors’ counts.",
        "The circuit is the same for every input, which is what lets it act on a superposition. With a = (|4⟩ + |5⟩)/√2, the Qiskit simulation for this page returned |4⟩|15⟩ with carry 0 and |5⟩|0⟩ with carry 1, each with probability exactly 0.5.",
      ],
    },
    {
      heading: "The same sum in the Fourier basis, and what the rotations cost",
      body: [
        "Draper’s “Addition on a Quantum Computer” (arXiv quant-ph/0008033, written September 1998, revised June 2000) avoids carries by working in the Fourier basis. The QFT page traces his method for 13 + 22 mod 32; here the point is the cost on 5 + 11.",
        "After a QFT on the 4-qubit b register holding 11, the qubit of weight 2ʲ carries 11·2ʲ/16 turns: 11/16, 3/8, 3/4 and 1/2 for j = 0 to 3. Adding 5 rotates those qubits by a further 5/16, 5/8, 1/4 and 1/2 turns. Every sum is a whole number of turns, so all four phases return to 0, the state is the Fourier transform of |0⟩, and the inverse QFT returns 0000: the sum 16 modulo 16. Computed exactly for this page with rational arithmetic, and confirmed by the Qiskit DraperQFTAdder in its fixed form.",
        "With a also held in qubits, each rotation is controlled by one bit of a. In Qiskit’s fixed (mod 16) form the circuit used 22 controlled-phase gates: 6 in the QFT, 10 for the addition and 6 in the inverse QFT, plus 8 Hadamards. The half form, which keeps the carry-out, works on a 5-qubit target and used 34. The addition step needs n(n + 1)/2 controlled rotations, and Draper estimates that with n/2 two-qubit gates in parallel it takes about n + 1 time slices, or about log₂ n with the approximate QFT, which drops rotations below a cutoff near log₂ n. With a classical a, the rotations are fixed single-qubit angles and need no second register.",
        "Cuccaro and co-authors compare the approaches directly: both have linear depth, the better one depends on the relative cost of Toffolis and controlled rotations, and for adding a classical constant they judge the Fourier adder superior. Beauregard’s 2002 circuit is built that way.",
      ],
    },
    {
      heading: "Gidney’s temporary logical-AND, built and run for this page",
      body: [
        "Gidney’s “Halving the cost of quantum addition” (arXiv 1709.06648, version 3 of June 2018; Quantum, 2018) targets the T gate, the gate that error-corrected machines must make from distilled magic states. The paper’s observation is that in a ripple-carry adder every Toffoli writes an AND into a qubit that starts at 0 and is later returned to 0. For that pattern, computing the AND costs 4 T gates, and uncomputing it costs none: measure the AND qubit in the X basis, and if the outcome is 1, apply a CZ between the two inputs to remove the sign that the measurement leaves. Gidney reports that this brings an n-bit adder from 8n + O(1) to 4n + O(1) T gates (4n − 4 in his Figure 1, whose 5-bit example has T-count 16) and a controlled adder to 8n + O(1), with measurement depth 2n − 2 and about n ancillas.",
        "To check this, the listing below builds a 4-bit adder mod 16 of that kind. Each carry is computed by the identity cᵢ₊₁ = cᵢ ⊕ AND(aᵢ ⊕ cᵢ, bᵢ ⊕ cᵢ), which equals the majority of aᵢ, bᵢ and cᵢ. The AND subcircuit, written for this page, was first checked on its own: for all four inputs it maps |a, b, 0⟩ to |a, b, ab⟩ with no leftover phase. The adder uses three ANDs, so 12 T gates, which is 4n − 4.",
      ],
      code: {
        caption: "Temporary-AND ripple-carry adder for 5 + 11 mod 16 in Qiskit. Run on 28 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4. The two import lines and the two print lines (T count; 1,000 shots on AerSimulator, seed 7) are omitted here. It printed: qubits 11 T gates 12, then counts {'0000 001': 108, '0000 100': 130, '0000 000': 119, '0000 010': 141, '0000 101': 123, '0000 111': 136, '0000 011': 131, '0000 110': 112} (sum register first, then the three measurement bits).",
        lines: [
          "def AND(qc, a, b, t):  # |a,b,0> -> |a,b,ab> with 4 T gates",
          "    qc.h(t); qc.t(t); qc.cx(a, t); qc.cx(b, t); qc.cx(t, a); qc.cx(t, b)",
          "    qc.tdg(a); qc.tdg(b); qc.t(t); qc.cx(t, a); qc.cx(t, b); qc.h(t); qc.s(t)",
          "def UNAND(qc, a, b, t, m):  # erase ab by X-basis measurement, no T gates",
          "    qc.h(t); qc.measure(t, m)",
          "    with qc.if_test((m, 1)): qc.cz(a, b); qc.x(t)",
          "n, x, y = 4, 5, 11",
          "A, B, C = QuantumRegister(n, \"a\"), QuantumRegister(n, \"b\"), QuantumRegister(n - 1, \"c\")",
          "M, S = ClassicalRegister(n - 1, \"m\"), ClassicalRegister(n, \"s\")",
          "qc = QuantumCircuit(A, B, C, M, S); c = [None] + list(C)",
          "for k in range(n):  # load x into A and y into B",
          "    if x >> k & 1: qc.x(A[k])",
          "    if y >> k & 1: qc.x(B[k])",
          "for i in range(n - 1):  # c[i+1] = MAJ(a_i, b_i, c_i)",
          "    if i: qc.cx(c[i], A[i]); qc.cx(c[i], B[i])",
          "    AND(qc, A[i], B[i], c[i + 1]); qc.cx(c[i], c[i + 1]) if i else None",
          "qc.cx(c[n - 1], B[n - 1]); qc.cx(A[n - 1], B[n - 1])",
          "for i in reversed(range(n - 1)):  # erase carries, write sum bits into b",
          "    if i: qc.cx(c[i], c[i + 1])",
          "    UNAND(qc, A[i], B[i], c[i + 1], M[i]); qc.cx(c[i], A[i]) if i else None; qc.cx(A[i], B[i])",
          "qc.measure(B, S); o = qc.count_ops(); sim = AerSimulator()",
        ],
      },
      after: [
        "Every one of the 1,000 shots gave the sum 0000, which is 16 mod 16. The three measurement bits used to erase the carries came out in all eight patterns with roughly equal frequency (108 to 141 shots each), as expected: each X-basis measurement is a fair coin, and the CZ fix-up makes it harmless. The price of the saving is fast classical feedback in place of T gates.",
        "Wider checks with the same construction, run for this page on Qiskit Aer: all 256 pairs of 4-bit inputs (16 shots each) and 12 random pairs of 8-bit inputs (4 shots each) gave the correct sum, restored a and left every ancilla at 0, with no failures. With a = (|4⟩ + |5⟩)/√2 and b = 11 it returned 15 or 0 in 2,034 and 1,966 of 4,000 shots. The T count was 4n − 4 (12, 28, 60, 124 at n = 4, 8, 16, 32) on 3n − 1 qubits. This is a reimplementation of the idea, not Gidney’s published circuit gate for gate.",
      ],
    },
    {
      heading: "Paper formulas side by side at 8, 32 and 2,048 bits",
      body: [
        "The table evaluates each paper’s own formula. The Vedral–Barenco–Ekert row uses the counts Cuccaro and co-authors tabulate for it. The carry-lookahead row is the out-of-place adder of Draper, Kutin, Rains and Svore (arXiv quant-ph/0406142, June 2004), where w(n) is the number of 1 bits in the binary form of n and log means log₂; that paper also gives an in-place version with 10n − 3w(n) − 3w(n − 1) − 3⌊log n⌋ − 3⌊log(n − 1)⌋ − 7 Toffolis and 2n − w(n) − ⌊log n⌋ − 1 ancillas. Its authors’ text and tables differ by a few units in some depth formulas for the modular variants, so treat the constants with care.",
      ],
      table: {
        caption: "Leading cost figures from each paper’s formulas, evaluated for this page with Python 3.13 on 28 December 2026. Counts are in each paper’s own gate model and are not directly comparable across rows: Toffolis are not T gates, and Draper’s rotations are not Toffolis.",
        headers: ["Adder and quantity", "n = 8", "n = 32", "n = 2,048"],
        rows: [
          ["Vedral–Barenco–Ekert: Toffolis / depth / ancillas", "30 / 46 / 8", "126 / 190 / 32", "8,190 / 12,286 / 2,048"],
          ["Cuccaro et al.: Toffolis / CNOTs / depth / ancillas", "15 / 37 / 20 / 1", "63 / 157 / 68 / 1", "4,095 / 10,237 / 4,100 / 1"],
          ["Carry-lookahead, out of place: Toffolis / depth / ancillas", "27 / 11 / 4", "141 / 15 / 26", "10,203 / 27 / 2,036"],
          ["Gidney (mod 2ⁿ): T gates, 4n − 4", "28", "124", "8,188"],
          ["Draper: controlled rotations in the addition, n(n + 1)/2", "36", "528", "2,098,176"],
        ],
      },
      after: [
        "The carry-lookahead adder is 27 layers deep at 2,048 bits against 4,100 for Cuccaro’s, about 150 times shallower, but uses 2.5 times the Toffolis and 2,036 ancillas instead of one. Draper’s quadratic count is already 528 at 32 bits. Gidney’s paper also sketches a Brent–Kung style logarithmic-depth adder from temporary ANDs at about 12n T gates, so shallow addition exists in the T-gate model too, at a price in gates and ancillas.",
      ],
    },
    {
      heading: "What Qiskit’s three adder classes cost after transpiling",
      body: [
        "Qiskit’s circuit library has CDKMRippleCarryAdder (citing Cuccaro and co-authors and Vedral and co-authors), VBERippleCarryAdder and DraperQFTAdder, each with kind “full” (carry in and out), “half” (carry-out only) or “fixed” (mod 2ⁿ); its documentation also lists generic AdderGate, ModularAdderGate and FullAdderGate objects that let the compiler choose an implementation. For this page each half adder was compiled three ways: to Toffoli-level gates without optimisation, to Clifford + T (H, S, S†, T, T†, X, Z, CNOT) at optimisation level 1 to count T gates, and to a hardware-style basis of CNOT, Rz, √X and X at level 1 with all-to-all connectivity to count CNOTs and depth.",
      ],
      table: {
        caption: "Qiskit 2.6.3 adder classes, kind “half”, transpiled on 28 December 2026 (seed 1). T counts are not given for the Draper adder, whose arbitrary-angle rotations are not Clifford + T gates.",
        headers: ["n", "Adder", "Qubits", "Toffolis", "T gates (Clifford + T)", "CNOTs (hardware basis)", "Depth (hardware basis)"],
        rows: [
          ["4", "CDKM ripple-carry", "10", "8", "56", "65", "118"],
          ["4", "VBE ripple-carry", "12", "12", "84", "69", "97"],
          ["4", "Draper QFT", "9", "0 (34 controlled phases)", "–", "68", "94"],
          ["8", "CDKM ripple-carry", "18", "16", "112", "129", "234"],
          ["8", "VBE ripple-carry", "24", "28", "196", "165", "225"],
          ["8", "Draper QFT", "17", "0 (116 controlled phases)", "–", "232", "190"],
          ["16", "CDKM ripple-carry", "34", "32", "224", "257", "466"],
          ["16", "VBE ripple-carry", "48", "60", "420", "357", "481"],
          ["16", "Draper QFT", "33", "0 (424 controlled phases)", "–", "848", "382"],
          ["32", "CDKM ripple-carry", "66", "64", "448", "513", "930"],
          ["32", "VBE ripple-carry", "96", "124", "868", "741", "993"],
          ["32", "Draper QFT", "65", "0 (1,616 controlled phases)", "–", "3,232", "766"],
        ],
      },
      after: [
        "The library classes follow simple formulas: CDKM uses 2n + 2 qubits and 2n Toffolis, VBE 3n qubits and 4n − 4 Toffolis, and the Draper half adder 2n + 1 qubits. The T column is exactly 7 per Toffoli, so these T counts are about 3.5 times Gidney’s 4n + O(1). At n = 4 the three adders are within a few CNOTs of each other; by n = 32 the Draper adder needs 6.3 times the CNOTs of the CDKM adder, yet has the lowest depth because its commuting rotations pack into parallel layers.",
        "On a line of qubits at n = 8 the CDKM adder needed 222 CNOTs (depth 351) and the Draper adder 715 (depth 462), because in the Fourier adder every qubit of a interacts with every qubit of b. These are compiler outputs for one seed and layout, a snapshot rather than a benchmark.",
      ],
    },
    {
      heading: "From one addition to modular exponentiation: counting adder calls",
      body: [
        "Modular exponentiation is where adder costs are multiplied. Beauregard’s circuit (arXiv quant-ph/0205095, May 2002, revised February 2003) shows the structure clearly. His modular adder adds a classical a modulo N with five Fourier additions (add a, subtract N, conditionally add N back, subtract a to test, add a again) and four QFTs or inverse QFTs, using one ancilla that the comparison step returns to 0. A controlled multiplier is n doubly controlled modular adders, one for each shifted constant 2ⁱa mod N. A controlled multiplication by a is two such multipliers, the second by a⁻¹ mod N to clean up, with a controlled swap between them. Phase estimation needs 2n of those, and because they commute, one recycled control qubit with a semiclassical QFT serves all of them, giving his 2n + 3 qubits, O(n³ lg n) gates and depth O(n³) with an approximate QFT.",
        "Multiplying out his structure gives 2n × 2 × n = 4n² modular additions, 20n² Fourier additions and 16n² transforms. Gidney and Ekerå’s 2019 estimate takes the other route: Toffoli-based Cuccaro adders, counted at 2n Toffolis per n-bit addition, combined with windowing. Gidney’s “Windowed quantum arithmetic” (arXiv 1905.07682, May 2019) replaces controlled additions by table lookups: a window of w control qubits addresses a classically precomputed table of 2ʷ entries, the lookup costs about 2ʷ − 1 Toffolis whatever the width of each entry, and the looked-up value is then added unconditionally. With windows of about lg n the paper reports a logarithmic-factor saving for multiplication, and two such factors for exponentiation.",
      ],
      table: {
        caption: "Additions inside one modular exponentiation at n = 2,048. Beauregard rows multiply out the structure of his circuit (2n exponent bits); Gidney–Ekerå rows use their exponent length nₑ = 1.5n = 3,072, windows c_exp = c_mul = 5 and 2n Toffolis per addition. Computed for this page; illustrations of the published structures, not the authors’ totals except where stated.",
        headers: ["Quantity", "Formula", "n = 2,048"],
        rows: [
          ["Beauregard: modular additions", "4n²", "16,777,216"],
          ["Beauregard: Fourier additions (5 per modular addition)", "20n²", "83,886,080"],
          ["Gidney–Ekerå without windowing: controlled additions", "nₑ × 2n", "12,582,912"],
          ["Gidney–Ekerå with windowing: lookup additions", "(nₑ / c_exp) × (2n / c_mul)", "about 503,000"],
          ["Toffolis per lookup addition (runway term dropped)", "2n + 2^(c_exp + c_mul)", "5,120"],
          ["Toffolis in total, this page’s product", "lookup additions × 5,120", "2.58 × 10⁹"],
          ["Authors’ abstract formula", "0.3n³ + 0.0005n³ lg n", "2.62 × 10⁹"],
        ],
      },
      after: [
        "The windowing cuts the number of additions by c_exp × c_mul = 25, and the product of the remaining additions with their cost reproduces the leading 0.3n³ term of the authors’ abstract (2.58 × 10⁹) to three figures. Within each lookup addition, 4,096 of the 5,120 Toffolis, or 80%, are the adder itself; the rest are the table lookup. The paper’s own approximation, about 0.2nₑn² + 0.0003nₑn² lg n Toffolis, also counts the padding and carry-runway qubits of its coset representation; the runways cut the register into pieces of 1,024 bits, so the measurement depth of an addition is set by about 2 × 1,024 rather than 2 × 2,048. This is why the adder remains the largest line in factoring cost estimates, and why constant-factor gains in the adder feed straight into them.",
      ],
    },
    {
      heading: "On hardware: the 2026 error-detected adder on Helios-1",
      body: [
        "The most direct hardware test of an adder found for this page is by Jacob Nelson, Andrew Landahl and Andrew Baczewski (University of New Mexico and Sandia National Laboratories), posted on arXiv in October 2026. They ran Cuccaro ripple-carry adders for m = 1 to 5 bits, built from MAJ and UMA blocks of one Toffoli and two CNOTs each, on Quantinuum’s Helios-1, which they describe as a 98-qubit trapped-ion machine.",
        "The logical qubits were encoded in small error-detecting codes, the [[8,3,2]] and [[4,2,2]] codes, and the authors add an “algorithmic check”: a correct Cuccaro adder must return its initial carry qubit to |0⟩, so a 1 there flags an error. Their circuits use 2m + 2 logical qubits and, they report, at least 8m + 10 physical qubits, from 18 for one bit to 50 for five. Only classical inputs were tested.",
      ],
      bullets: [
        "One-bit addition after filtering burst errors: logical failure rate (6.0 ± 5.9) × 10⁻⁵ against (3.5 ± 1.3) × 10⁻³ for the unencoded circuit, which the authors describe as more than 50 times lower. Only one logical failure remained after filtering, so the error bar is almost as large as the value.",
        "With the algorithmic check, encoded circuits failed less often than unencoded ones for m = 1 to 3; without it, only for m = 1. At m = 4 the encoded circuit did slightly worse, and the authors could not fully explain the m = 5 result.",
        "Post-selection yield, the fraction of runs kept, fell from slightly above 60% at m = 1 to roughly 1% at m = 5, while unencoded circuits with the check kept above 95%.",
        "In the paper, “below threshold” means the encoded adder beat the same circuit run without encoding; it is not a fault-tolerance threshold for a scalable code.",
      ],
      after: [
        "What this shows: an error-detected adder can beat its unencoded version on a real device at one to three bits. What it does not show: error correction (distance-2 codes only detect errors), addition on superposed inputs, or anything near the 2,048-bit adders of factoring estimates. The yield falling exponentially with size shows how far there is to go.",
      ],
    },
    {
      heading: "Open questions and how to read adder claims",
      body: [
        "Adder research now moves in constant factors and trades between resources, so claims mean little without their cost model. Active questions in the papers above include how cheaply logarithmic-depth addition can be made in the T-gate model when ancilla space is also charged, how adders should be laid out on two-dimensional fault-tolerant hardware where routing costs time, and how far approximate arithmetic, such as Gidney and Ekerå’s coset representation with carry runways, can shorten additions without spoiling the final answer.",
      ],
      bullets: [
        "Ask which gate is counted. Toffolis, T gates, CNOTs and controlled rotations measure different costs; 2n − 1 Toffolis, 4n − 4 T gates and n(n + 1)/2 rotations can all describe sensible adders.",
        "Ask what is added: two quantum registers, a classical constant, with or without carry-out, modulo 2ⁿ or modulo N, controlled or not. A controlled adder costs about twice as many T gates in Gidney’s accounting.",
        "Ask about ancillas and measurement: a low T count that relies on n extra qubits and mid-circuit feedback helps on error-corrected machines, less so without fast feedback.",
        "Ask whether depth or gate count is quoted. Logarithmic-depth adders cut time, not total work.",
        "For hardware headlines, ask for the bit width, whether inputs were in superposition, whether results were post-selected and what fraction of runs survived.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Networks for Elementary Arithmetic Operations", url: "https://arxiv.org/pdf/quant-ph/9511018", publisher: "arXiv (V. Vedral, A. Barenco, A. Ekert), quant-ph/9511018, November 1995", note: "Opened 28 December 2026. Read the full PDF: submission on 16 November 1995 to Physical Review A, the carry and sum operations of the plain adder, register sizes (n + 1 for the second register, n − 1 carry qubits), the modular adder’s overflow qubit and temporary register, 7n + 1 qubits reduced to 4n + 3, linear gate counts for the adders, order n³ for exponentiation, and the Toffoli-from-six-CNOTs remark." },
    { title: "Addition on a Quantum Computer", url: "https://arxiv.org/pdf/quant-ph/0008033", publisher: "arXiv (T. G. Draper), quant-ph/0008033, written 1998, revised 2000", note: "Opened 28 December 2026. Read the full PDF: dates (1 September 1998, revised 15 June 2000), earlier adders needing at least 3n qubits against 2n here, ½n(n + 1) operations for the QFT and about n log₂ n approximated, about n + 1 time slices in parallel, classical b allowed, and the 3n to 2n qubit reduction for Zalka’s version of Shor’s algorithm." },
    { title: "A new quantum ripple-carry addition circuit", url: "https://arxiv.org/pdf/quant-ph/0410184", publisher: "arXiv (S. A. Cuccaro, T. G. Draper, S. A. Kutin, D. P. Moulton), quant-ph/0410184, October 2004", note: "Opened 28 December 2026. Read the full PDF and the abstract page (submitted 22 October 2004): MAJ and UMA gates, one ancilla, 2n − 1 Toffolis, 5n − 3 CNOTs, 2n − 4 NOTs and depth 2n + 4; the mod 2ⁿ, high-bit and carry-in variants; the VBE comparison (4n − 2 Toffolis, depth 6n − 2, n ancillas); and the comparison with the transform adder." },
    { title: "A Logarithmic-Depth Quantum Carry-Lookahead Adder", url: "https://arxiv.org/pdf/quant-ph/0406142", publisher: "arXiv (T. G. Draper, S. A. Kutin, E. M. Rains, K. M. Svore), quant-ph/0406142, June 2004", note: "Opened 28 December 2026. Read the full PDF and the abstract page (submitted 20 June 2004): out-of-place Toffoli count 5n − 3w(n) − 3⌊log n⌋ − 1, 3n − 1 CNOTs, depth ⌊log n⌋ + ⌊log(n/3)⌋ + 7 and n − w(n) − ⌊log n⌋ ancillas; the in-place counts; mod 2ⁿ, mod 2ⁿ − 1 and comparator variants; and small differences between text and tables in some depth formulas." },
    { title: "Halving the cost of quantum addition", url: "https://arxiv.org/pdf/1709.06648", publisher: "arXiv (C. Gidney), 1709.06648 v3, June 2018; Quantum 2, 74 (2018)", note: "Opened 28 December 2026. Read the full PDF: 8n + O(1) to 4n + O(1) T gates, controlled adder 8n + O(1), the temporary logical-AND at 4 T to compute and 0 T to uncompute by measurement, Figure 1’s 4n − 4 T count and measurement depth 2n − 2 with the 5-bit example at 16, n ancillas, the 12n T Brent–Kung remark and the Cuccaro comparison." },
    { title: "Circuit for Shor’s algorithm using 2n+3 qubits", url: "https://arxiv.org/pdf/quant-ph/0205095", publisher: "arXiv (S. Beauregard), quant-ph/0205095, May 2002, revised February 2003", note: "Opened 28 December 2026. Read the full PDF and the abstract page: the modular adder with five Fourier additions and four transforms, one ancilla restored by comparison, the multiplier of n modular adders, controlled multiplication from two multipliers and a controlled swap, 2n such blocks, one recycled control qubit, 2n + 3 qubits and O(n³ lg n) gates with the approximate QFT." },
    { title: "Windowed quantum arithmetic", url: "https://www.arxiv.org/pdf/1905.07682", publisher: "arXiv (C. Gidney), 1905.07682, May 2019", note: "Opened 28 December 2026. Read the full PDF: table lookups over windows of control qubits replacing controlled additions, a lookup cost of L − 1 Toffolis for L entries independent of entry width, the stated logarithmic-factor saving for multiplication and two factors for exponentiation." },
    { title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", url: "https://arxiv.org/pdf/1905.09749v2.pdf", publisher: "arXiv (C. Gidney, M. Ekerå), 1905.09749 v2; Quantum 5, 433 (2021)", note: "Opened 28 December 2026. Read the full PDF: the abstract counts 3n + 0.002n lg n qubits and 0.3n³ + 0.0005n³ lg n Toffolis, use of the Cuccaro adder at 2n Toffolis per addition, window sizes c_exp = c_mul = 5 and runway separation 1,024 for n = 2048, exponent length 1.5n, and the approximation 0.2nₑn² + 0.0003nₑn² lg n." },
    { title: "Below-threshold execution of fault-tolerant ripple-carry addition on a trapped-ion quantum computer", url: "https://arxiv.org/pdf/2610.14202", publisher: "arXiv (J. S. Nelson, A. J. Landahl, A. D. Baczewski), 2610.14202, October 2026", note: "Opened 28 December 2026. Read the full PDF: Cuccaro adders for 1 to 5 bits on Quantinuum Helios-1, [[8,3,2]] and [[4,2,2]] codes with an algorithmic check, 2m + 2 logical and at least 8m + 10 physical qubits, one-bit failure rates (6.0 ± 5.9) × 10⁻⁵ and (3.5 ± 1.3) × 10⁻³, yields from about 60% to about 1%, and the stated limitations." },
    { title: "CDKMRippleCarryAdder (Qiskit API documentation)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.CDKMRippleCarryAdder", publisher: "IBM Quantum documentation, Qiskit 2.6", note: "Opened 28 December 2026. Checked the MAJ/UMA description, the kinds full, half and fixed with their carry and helper qubits, the references to Cuccaro et al. and Vedral et al., and the generic AdderGate, ModularAdderGate and FullAdderGate alternatives." },
  ],
};
