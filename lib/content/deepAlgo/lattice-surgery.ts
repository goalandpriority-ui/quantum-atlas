import type { DeepProfile } from "../deepTypes";

export const latticeSurgery: DeepProfile = {
  "checkedOn": "December 28, 2026",
  "sections": [
    {
      "heading": "What the 2012 paper defined: merges, splits and a 53-qubit CNOT",
      "body": [
        "Horsman, Fowler, Devitt and Van Meter start from the planar surface code, a patch with two kinds of edge. In their language a patch has rough and smooth boundaries, and each logical operator is a string running between opposite edges. Their Section 3.1 defines two merges. In a smooth merge the qubits between two patches are initialised in |+⟩ and the joint checks are switched on; by their symmetry argument this measures Z_L Z_L. In a rough merge the intermediate qubits start in |0⟩ and the operation measures X_L X_L. In both cases the outcome is read from the product of the new checks spanning the old boundary, and d rounds of error correction are needed for a distance-d code before that product is trusted.",
        "Section 3.2 defines the inverse. A smooth split measures out a middle row of qubits in the X basis. Logical Z is preserved and logical X is copied onto both halves, so the paper writes the map as α|0⟩ + β|1⟩ → α|00⟩ + β|11⟩: one logical qubit becomes a two-qubit entangled state. A rough split exchanges the roles of X and Z. Starting from a d × 2d patch, a split gives two distance-d patches, again followed by d rounds of correction. Neither a merge nor a split is unitary on its own, which is why the paper is careful to say that logical information can be recovered by the reverse operation.",
        "Section 4.1 builds a CNOT from these pieces: a smooth merge of the control with an intermediate patch prepared in |+⟩, a smooth split, then a rough merge of the intermediate patch with the target. Done naively this is three operations of d rounds each. Section 6 notes that if the control is held as a d × 2d patch the first merge is not needed, and that the remaining split and merge commute and can be done together, so the CNOT takes d rounds, the same as the defect-based CNOT. Section 4.2 describes injecting an arbitrary state into a small distance-3 patch and growing it by further merges, which is how magic states enter the scheme.",
        "The paper’s headline comparison is about qubit counts, summarised below. These are the authors’ values; the ratios in the last column were computed for this page."
      ],
      "table": {
        "caption": "Qubit counts reported by Horsman et al. (arXiv 1111.4022, Sections 6 and 7). Ratios computed for this page.",
        "headers": [
          "Quantity",
          "Lattice surgery (planar)",
          "Defect-based",
          "Ratio defect / planar"
        ],
        "rows": [
          [
            "Physical qubits per logical qubit, leading order",
            "about 2d²",
            "about 6d² (double defect); about 10d² (single defect)",
            "3 to 5"
          ],
          [
            "Cross-section of a CNOT",
            "2d(3d + 2)",
            "about 37d² (double defect)",
            "5.05 at d = 3, 5.90 at d = 15, tends to 6.17"
          ],
          [
            "Smallest distance-3 CNOT",
            "53 (33 data + 20 syndrome)",
            "143 (double or single defect); 104 (rotated single defect)",
            "2.70 and 1.96"
          ],
          [
            "Rotated distance-3 logical qubit",
            "13 physical qubits (down from 25)",
            "not applicable",
            "not applicable"
          ]
        ]
      },
      "after": [
        "The paper also cautions that once whole layouts with routing are counted, there is very little difference between planar and defect implementations at large scale; the full-algorithm comparison came later from Fowler and Gidney, below."
      ]
    },
    {
      "heading": "Worked example: the four seam checks of a distance-3 Z⊗Z merge",
      "body": [
        "The lessons on this site describe a merge at the logical level, as an abstract Z_L⊗Z_L measurement on |+⟩|+⟩. This example goes one level down and lists the actual physical checks, using the 7 × 3 grid that also appears in the Zhejiang experiment’s merged code. Patch A is rows 0–2, the seam is row 3 and patch B is rows 4–6; qubit (row, column) has number 3 × row + column, so A holds 0–8, the seam 9–11 and B 12–20.",
        "Checks are placed on the faces of the grid in a checkerboard of X and Z types, with weight-2 X checks on the top and bottom edges and weight-2 Z checks on the left and right edges. With that rule each patch has 4 weight-4 and 4 weight-2 checks, logical Z is any full row and logical X is any full column. The merged rectangle has 20 checks (8 X, 12 Z) on 21 qubits, one logical qubit. Comparing the three check lists gives exactly six changes."
      ],
      "bullets": [
        "New Z checks: {6, 9} (left edge), {7, 8, 10, 11}, {9, 10, 12, 13} and {11, 14} (right edge). There are d + 1 = 4 of them; for general d the count is (2d² + d − 1) − 2(d² − 1) = d + 1.",
        "Changed X checks: A’s bottom check {6, 7} becomes {6, 7, 9, 10}, and B’s top check {13, 14} becomes {10, 11, 13, 14}. Because the seam starts in |+⟩, the extended checks start with the same values the old ones had, so nothing about A or B is learned from them.",
        "Product of the new Z checks: qubits 9, 10 and 11 each appear in exactly two of the four checks and cancel, leaving Z on 6, 7, 8 and 12, 13, 14. That is row 2 of A times row 4 of B, a representative of Z_L(A)⊗Z_L(B)."
      ],
      "code": {
        "caption": "Run on 28 December 2026 with Python 3.13, NumPy 2.5.3. Output: 8 8 20 checks; new ones: [('X', (6, 7, 9, 10)), ('X', (10, 11, 13, 14)), ('Z', (6, 9)), ('Z', (7, 8, 10, 11)), ('Z', (9, 10, 12, 13)), ('Z', (11, 14))], then qubits in product of new Z checks: [6, 7, 8, 12, 13, 14].",
        "lines": [
          "# Which checks does a Z_L Z_L merge of two d = 3 patches add? (data qubit q = 3*row + col)",
          "import numpy as np",
          "def checks(r0, r1, C=3):",
          "    out = set()",
          "    for i in range(r0 - 1, r1 + 1):",
          "        for j in range(-1, C):",
          "            cells = [(r, c) for r, c in [(i, j), (i, j+1), (i+1, j), (i+1, j+1)] if r0 <= r <= r1 and 0 <= c < C]",
          "            t = \"X\" if (i + j) % 2 == 0 else \"Z\"",
          "            edge_tb = i in (r0 - 1, r1)",
          "            if len(cells) == 4 or (len(cells) == 2 and (t == \"X\") == edge_tb):",
          "                out.add((t, tuple(sorted(3 * r + c for r, c in cells))))",
          "    return out",
          "A, B, M = checks(0, 2), checks(4, 6), checks(0, 6)",
          "new = sorted(M - A - B)",
          "print(len(A), len(B), len(M), \"checks; new ones:\", new)",
          "zprod = np.zeros(21, int)",
          "for t, qs in new:",
          "    if t == \"Z\": zprod[list(qs)] ^= 1",
          "print(\"qubits in product of new Z checks:\", np.flatnonzero(zprod).tolist())"
        ]
      },
      "after": [
        "The check lists alone do not show what happens to a state. For that, the same layout was simulated as a 21-qubit state vector (2²¹ = 2,097,152 amplitudes) with ideal measurements. Each logical input was prepared by projecting a product state onto the patch checks, the seam was set to |+⟩|+⟩|+⟩, and the probabilities of all 16 outcome patterns of the four new Z checks were computed exactly. The table traces the four inputs."
      ],
      "table": {
        "caption": "State-vector trace of the merge, computed for this page (21 qubits, ideal measurements). ⟨·⟩ are expectation values; m is the product of the four new Z checks.",
        "headers": [
          "Input on A, B",
          "⟨Z_A Z_B⟩ before",
          "Probability of each 4-check pattern",
          "P(m = +1)",
          "After merge (sampled run)"
        ],
        "rows": [
          [
            "|0_L⟩, |0_L⟩",
            "+1",
            "0.125 for the 8 patterns with product +1, 0 otherwise",
            "1",
            "m = +1 from outcomes (−1, −1, +1, +1); ⟨Z_A⟩ = 1 unchanged"
          ],
          [
            "|0_L⟩, |1_L⟩",
            "−1",
            "0.125 for the 8 patterns with product −1",
            "0",
            "m = −1 from (−1, −1, −1, +1); ⟨Z_A⟩ = 1 unchanged"
          ],
          [
            "|+_L⟩, |+_L⟩",
            "0",
            "0.0625 for all 16 patterns",
            "0.5",
            "m = −1 from (+1, +1, +1, −1); ⟨Z_A Z_B⟩ = −1, ⟨Z_A⟩ = 0"
          ],
          [
            "√0.8|0_L⟩ + √0.2|1_L⟩, √0.7|0_L⟩ + √0.3|1_L⟩",
            "0.24",
            "0.0775 (product +1) or 0.0475 (product −1)",
            "0.62",
            "m = +1 from (−1, +1, −1, +1); ⟨Z_A⟩ 0.6 → 0.8065; ⟨X_A X_seam X_B⟩ = 0.5913"
          ]
        ]
      }
    },
    {
      "heading": "Reading the trace: probabilities, back-action and the split",
      "body": [
        "Three things in the trace can be checked by hand. First, the 4-check patterns are uniform within each product value: 0.62/8 = 0.0775 and 0.38/8 = 0.0475. Individual seam checks carry no information; only their product does.",
        "Second, the back-action is exactly that of an ideal joint measurement. Before the merge the fourth input is (√0.56|00⟩ + √0.14|01⟩ + √0.24|10⟩ + √0.06|11⟩) in logical labels. Outcome +1 keeps the |00⟩ and |11⟩ terms, renormalised by 0.62, so ⟨Z_A⟩ = (0.56 − 0.06)/0.62 = 0.8065 and ⟨X_A X_B⟩ across the merged code = 2√(0.56 × 0.06)/0.62 = 0.5913, both matching the simulation. Had the outcome been −1, ⟨Z_A⟩ would have become (0.24 − 0.14)/0.38 = 0.2632. Before the merge ⟨X_A X_B⟩ was 0.7332 = (2√0.16)(2√0.21); the measurement lowered it because Z_L⊗Z_L does not commute with X_A alone, only with the product.",
        "Third, the split leaves a sign to track. In the merged code the logical X runs down a whole column, including the seam qubit in that column. After the three seam qubits are measured in the X basis, X_A⊗X_B equals the merged logical X times the seam outcome in that column. In the sampled run the column-0 outcome was −1 and ⟨X_A X_B⟩ read −0.5913. Each seam outcome pattern had probability 0.125. The restored weight-2 boundary checks also came back with signs set by the seam outcomes: A’s bottom check equals the product of the outcomes on seam qubits 9 and 10, B’s top check the product on 10 and 11. In the |+_L +_L⟩ run the outcomes were (−1, +1, +1), so A’s bottom check read −1 and B’s top check +1, exactly as that rule says.",
        "None of these signs is an error; they are known from recorded outcomes and go into the Pauli frame. The simulation assumed perfect measurements; on hardware any outcome can be wrong, which is why the decoder processes the whole merge as one space-time problem."
      ]
    },
    {
      "heading": "From joint measurements to a CNOT and a T gate",
      "body": [
        "The standard measurement-based CNOT uses an ancilla patch A between control C and target T. The recipe below was checked for this page at the logical level with NumPy over 20 random two-qubit inputs and all 8 outcome patterns: worst-case infidelity 4 × 10⁻¹⁶, rounding error."
      ],
      "bullets": [
        "Prepare A in |+⟩ (cost zero in Litinski’s accounting, since it is a single-patch preparation).",
        "Measure Z_C⊗Z_A by a merge and split; record m₁.",
        "Measure X_A⊗X_T by a merge and split in the other orientation; record m₂.",
        "Measure A in the Z basis; record m₃.",
        "Apply Z to C if m₂ = −1, and X to T if m₁ and m₃ disagree. Both are Pauli corrections and in practice stay in the frame."
      ],
      "after": [
        "With each merge taking d rounds and the ancilla steps being single-patch operations, the gate takes about 2d code cycles; Fowler and Gidney give the total as 2d for exactly this reason. Horsman and colleagues reach d by using a d × 2d control patch and combining the commuting split and merge. Litinski goes further and argues that Clifford gates need not be executed at all: they can be commuted to the end of the circuit and absorbed into the final measurements, leaving only Pauli product measurements that implement π/8 rotations.",
        "The T gate is where lattice surgery meets magic states. Litinski’s Section 1.1 states that a P_π/8 rotation corresponds to a P⊗Z measurement involving the magic state, followed by an X measurement of the magic-state patch; a −1 outcome requires a P_π/4 correction, which is a Clifford and is again commuted forward. So every T gate costs one Pauli product measurement, one time step of about d cycles, plus whatever the factory spends making the magic state. The companion page on magic state distillation covers that factory cost."
      ]
    },
    {
      "heading": "Litinski’s tile board: data blocks and what they cost",
      "body": [
        "Litinski’s 2019 paper turns the surface-code computer into a board game. A tile holds d² physical data qubits, and with measurement qubits the physical count is twice that, about 2d² per tile. A one-qubit patch fills one tile. A Pauli product measurement between patches costs one time step, about d code cycles, while single-patch preparations and measurements cost zero steps. Data qubits are stored in blocks with free tiles that give every patch an edge that the ancilla region can reach.",
        "The table gives his three data blocks evaluated for n = 100 logical qubits, the size of the paper’s main example. Tile formulas and steps per T gate are the author’s; the physical-qubit columns multiply by 2d² and are this page’s arithmetic, at the paper’s two example distances d = 13 (for p = 10⁻⁴) and d = 27 (for p = 10⁻³)."
      ],
      "table": {
        "caption": "Litinski (arXiv 1808.02892, Section 2) data blocks for n = 100; tile formulas and steps from the paper, physical counts computed here as tiles × 2d² and excluding factories.",
        "headers": [
          "Block",
          "Tiles for n qubits",
          "Tiles at n = 100",
          "Time steps per T gate",
          "Data-block qubits at d = 13",
          "Data-block qubits at d = 27"
        ],
        "rows": [
          [
            "Compact",
            "1.5n + 3",
            "153",
            "up to 9",
            "51,714",
            "223,074"
          ],
          [
            "Intermediate",
            "2n + 4",
            "204",
            "up to 5",
            "68,952",
            "297,432"
          ],
          [
            "Fast",
            "2n + √(8n) + 1",
            "229.3 (230 whole tiles)",
            "1",
            "about 77,500",
            "about 334,300"
          ]
        ]
      },
      "after": [
        "Two of the paper’s headline numbers can be reproduced from these pieces. A compact block (153 tiles) plus one 15-to-1 distillation block (11 tiles), all at d = 13, is 164 × 338 = 55,432 qubits, matching the 55,400 the paper gives for its minimal setup. That setup makes one magic state per 11 time steps, so 10⁸ T gates take 10⁸ × 11 × 13 µs = 14,300 s, about 3.97 hours, matching the paper’s “about 4 hours”. With enough factories to supply one magic state per step, the run time becomes 10⁸ × 13 µs = 1,300 s, which is the paper’s 21 minutes 40 seconds; the paper puts that fast setup at 123,000 qubits. At p = 10⁻³ and d = 27 the paper reports about 306,000 qubits for 7 hours, or about 1,020,000 qubits for 45 minutes."
      ]
    },
    {
      "heading": "Cost of one logical CNOT from d = 7 to d = 25",
      "body": [
        "To see how the cost of a single lattice-surgery gate scales, take the ancilla CNOT above in a simple L-shaped layout chosen for this illustration: control C above ancilla A with a seam row between them, and target T to the right of A with a seam column between them. The footprint then holds 3d² + 2d data qubits. During either merge, the merged rectangle plus the idle third patch use 3d² + d data qubits and 3d² + d − 2 measurement qubits, so 6d² + 2d − 2 physical qubits are active. The time is 2d cycles, shown at the 1 µs cycle Litinski and Gidney assume.",
        "The error column uses Fowler and Gidney’s fitted formula p_L = 0.1(100p)^((d+1)/2) per patch per round at p = 10⁻³, multiplied by a rough 6d patch-rounds (about three patches for 2d rounds). It is an order-of-magnitude illustration, not a simulation of this layout."
      ],
      "table": {
        "caption": "Illustrative cost of one ancilla-based lattice-surgery CNOT, computed for this page. Layout, cycle time and error model are assumptions stated in the text.",
        "headers": [
          "d",
          "Qubits per patch (2d² − 1)",
          "Footprint data qubits",
          "Active qubits at peak",
          "Code cycles (2d)",
          "Time at 1 µs",
          "p_L per patch-round",
          "Rough failure per CNOT"
        ],
        "rows": [
          [
            "7",
            "97",
            "161",
            "306",
            "14",
            "14 µs",
            "1.0 × 10⁻⁵",
            "4.2 × 10⁻⁴"
          ],
          [
            "9",
            "161",
            "261",
            "502",
            "18",
            "18 µs",
            "1.0 × 10⁻⁶",
            "5.4 × 10⁻⁵"
          ],
          [
            "11",
            "241",
            "385",
            "746",
            "22",
            "22 µs",
            "1.0 × 10⁻⁷",
            "6.6 × 10⁻⁶"
          ],
          [
            "13",
            "337",
            "533",
            "1,038",
            "26",
            "26 µs",
            "1.0 × 10⁻⁸",
            "7.8 × 10⁻⁷"
          ],
          [
            "15",
            "449",
            "705",
            "1,378",
            "30",
            "30 µs",
            "1.0 × 10⁻⁹",
            "9.0 × 10⁻⁸"
          ],
          [
            "17",
            "577",
            "901",
            "1,766",
            "34",
            "34 µs",
            "1.0 × 10⁻¹⁰",
            "1.0 × 10⁻⁸"
          ],
          [
            "19",
            "721",
            "1,121",
            "2,202",
            "38",
            "38 µs",
            "1.0 × 10⁻¹¹",
            "1.1 × 10⁻⁹"
          ],
          [
            "21",
            "881",
            "1,365",
            "2,686",
            "42",
            "42 µs",
            "1.0 × 10⁻¹²",
            "1.3 × 10⁻¹⁰"
          ],
          [
            "23",
            "1,057",
            "1,633",
            "3,218",
            "46",
            "46 µs",
            "1.0 × 10⁻¹³",
            "1.4 × 10⁻¹¹"
          ],
          [
            "25",
            "1,249",
            "1,925",
            "3,798",
            "50",
            "50 µs",
            "1.0 × 10⁻¹⁴",
            "1.5 × 10⁻¹²"
          ]
        ]
      },
      "after": [
        "Each step of 2 in distance costs 4 more code cycles and roughly 25 percent more qubits at this size, and buys a factor of 10 in reliability at p = 10⁻³. At d = 3 the layout has 58 active qubits, close to the 53 of Horsman and colleagues’ optimised CNOT. For 10⁹ logical operations the failure per operation must be well below 10⁻⁹, which in this rough model means d of about 19 or more."
      ]
    },
    {
      "heading": "Twists, Y operators and shorter merges",
      "body": [
        "A Pauli product containing Y on some patch is awkward, because Y = iXZ needs both boundaries of that patch at once. The usual approach uses twist defects, points where the two boundary types meet inside the merged region. Chamberland and Campbell (arXiv 2109.02746, PRX Quantum 2022) point out the practical cost: each twist needs a weight-five stabilizer measurement, which is hard to schedule with nearest-neighbour hardware, can introduce correlated errors and can reduce the effective distance under matching decoders.",
        "Their twist-free method writes the operator as a phase times X[u]Z[v], measures X[u]⊗X_A and Z[v]⊗X_A with an ancilla A prepared in |0⟩, combines the two outcomes with a constant set by the count of Y terms, and measures A in Z, applying a Z[v] frame correction if needed. Odd numbers of Y terms are handled with a reusable |Y⟩ ancilla. The price, in their words, is roughly double the run time and two extra logical qubits, one of which can be borrowed from routing space.",
        "The same paper introduces temporally encoded lattice surgery (TELS): commuting Pauli measurements are each run with fewer than d rounds, and extra product measurements chosen by a classical code reveal any faulty result, which is then repeated. Using extended Hamming codes, the authors report that 11 parallelisable measurements finish in 46 percent of the standard sequential time, a speed-up of about 2.2 times, without the qubit overhead of other time-optimal schemes. For a Hubbard-model simulation with lattice size L = 8 they report 63,992 physical qubits excluding factories, with routing overhead about 1.5 times the data area against about 2 times for Litinski’s fast blocks.",
        "Gidney’s 2025 factoring estimate uses these ideas: temporally encoded layers of 2/3 d rounds (about 16.7 rounds at d = 25) and a lattice-surgery period of 25 µs matched to the output of six CCZ factories."
      ]
    },
    {
      "heading": "Lattice surgery against defect braiding, in numbers",
      "body": [
        "Fowler and Gidney’s 2018 paper is the most direct comparison for a whole algorithm. It costs storage, distillation and the logical gates for both approaches under the same assumptions, using the fitted per-round logical error p_L = 0.1(100p)^((d+1)/2), and reports the totals below. The values are the authors’; the ratios were computed for this page."
      ],
      "table": {
        "caption": "Fowler and Gidney (arXiv 1808.06709, Sections II, XII and XVI): defects and braiding against lattice surgery for an algorithm with 10⁸ T gates at physical error about 10⁻³.",
        "headers": [
          "Quantity",
          "Defects and braiding",
          "Lattice surgery",
          "Ratio"
        ],
        "rows": [
          [
            "Physical qubits per stored logical qubit",
            "12.5d²",
            "3d² (leading order)",
            "4.17 in favour of surgery"
          ],
          [
            "Total physical qubits",
            "1.8 × 10⁶",
            "3.7 × 10⁵",
            "4.86 in favour of surgery"
          ],
          [
            "Run time",
            "4.5 hours",
            "5.4 hours",
            "1.2 in favour of braiding"
          ],
          [
            "Logical CNOT time",
            "not compared directly",
            "2d code cycles",
            "not applicable"
          ],
          [
            "Distillation overhead",
            "baseline",
            "nearly 5 times smaller (abstract)",
            "about 5"
          ]
        ]
      },
      "after": [
        "The conclusion the authors draw is that defects and braiding should be deprecated in favour of lattice surgery. Note what the comparison does and does not say: the saving is in qubits, and the run time is slightly longer. A newer generation of estimates, such as Gidney’s 2025 RSA estimate, builds on lattice surgery throughout, so there is no recent full-algorithm comparison with braiding to cite."
      ]
    },
    {
      "heading": "Hardware record, 2020–2026: what was run and what it showed",
      "body": [
        "The table lists the lattice-surgery demonstrations found for this page, with the authors’ reported numbers. A search on 28 December 2026 found no Google Quantum AI paper reporting surface-code lattice surgery; Google’s distance-7 memory result is covered in The Surface Code lesson."
      ],
      "table": {
        "caption": "Lattice-surgery experiments, authors’ reported values from the papers listed in the references. Raw means without post-selection; post-selected values discard runs with detected errors.",
        "headers": [
          "Group, paper, date",
          "Platform and code",
          "What was done",
          "Key reported numbers",
          "What it did not show"
        ],
        "rows": [
          [
            "University of Innsbruck and collaborators (Erhard et al.), arXiv 2006.03071, June 2020; Nature 589, 220–224 (2021)",
            "10 trapped ⁴⁰Ca⁺ ions; two four-qubit surface codes of distance 2 (error detecting)",
            "Rough and smooth lattice surgery; logical Bell state; logical state teleportation",
            "Bell fidelity 58.0(1.6)% raw, 75.3(1.6)% post-selected (rough); teleportation of |0_L⟩ 87(2)% raw, 97(1)% post-selected",
            "No error correction, only detection; heavy post-selection (about 64% survival for error detection, 25% theoretical for rough-merge ancilla outcomes)"
          ],
          [
            "ETH Zurich with Jülich and RWTH Aachen (Besedin et al.), arXiv 2501.04612, January 2025",
            "17-qubit superconducting device; distance-3 surface code split into two distance-3 repetition codes",
            "Lattice split producing a logical Bell state; logical process tomography",
            "Bell fidelity 0.382 raw, 0.546 decoded, 0.780 post-selected; ⟨Z_L Z_L⟩ 0.730 decoded",
            "Only bit flips protected after the split; no merge, so no joint-parity measurement"
          ],
          [
            "Zhejiang University (Wang et al.), arXiv 2606.06598, June 2026",
            "125-qubit superconducting processor; two distance-3 surface codes of 17 qubits each; merged 7 × 3 code",
            "Bell state by joint preparation and split; two-qubit Deutsch–Jozsa; magic-state injection and teleported R_X rotations",
            "Per-cycle logical errors 0.0365(2) and 0.0282(1) after leakage rejection; Bell fidelity 0.372 raw, at least 0.532 decoded, at least 0.925 post-selected; R_X(π/4) fidelity 0.943 with no detected errors",
            "Results depend on leakage rejection keeping 17.6% of runs; no improvement with distance shown"
          ],
          [
            "University of Science and Technology of China (Lin et al.), arXiv 2607.01473, July 2026",
            "Zuchongzhi 3.2, 107 superconducting qubits; distance-3 rotated patches (XZZX variant)",
            "Merge, split, expansion, routing, logical CNOT, H and S",
            "Average gate fidelity CNOT 0.643(2), H 0.854(1), S 0.846(1); no post-selection; neural-network decoder",
            "Fidelities include preparation and measurement errors; suppression with distance not yet shown"
          ]
        ]
      },
      "after": [
        "Together the four experiments go from error-detecting codes with post-selection to complete merge-and-split gates on distance-3 surface codes decoded without post-selection. The USTC CNOT, at 0.643, is far from useful as a gate; the authors note that post-selecting on zero detection events would raise it to about 0.979 but keep only about 0.02 percent of shots. Both 2026 papers state that they cannot yet show lattice-surgery operations improving with code distance, and the USTC authors estimate that physical error rates need to fall by roughly a factor of two before that becomes possible."
      ]
    },
    {
      "heading": "Open questions and how to read lattice-surgery claims",
      "body": [
        "What operations exist and their leading-order cost are settled; the open questions are about engineering and decoding at scale."
      ],
      "bullets": [
        "Distance scaling of operations. Memories have shown logical errors falling with distance; merged operations have not. The first experiment to show a distance-5 merge beating a distance-3 merge would be the real milestone.",
        "Real-time decoding of merged regions. A merge changes the decoding graph mid-run. Decoders must handle that within the reaction time that resource estimates assume (10 µs in Gidney 2025), or the logical clock slows down.",
        "Leakage and correlated errors at seams. The 2026 experiments rejected leaked runs; a scalable machine must remove leakage instead.",
        "Shorter merges. Temporally encoded lattice surgery shortens measurements when many commute; how much of a real algorithm can use it is still being worked out in compilers.",
        "Competition from other codes. Codes with more transversal gates or higher rates may replace planar patches for storage or some gates, with lattice surgery used only where needed."
      ],
      "after": [
        "When reading a news item about lattice surgery, check the code distance; whether numbers are raw, decoded or post-selected, and how many runs survived; whether the fidelity includes preparation and measurement errors; whether a full merge-and-split between two surface codes was done; and whether improvement with distance is shown. As of December 2026, logical gates between surface codes have been reported, but not gates that improve as the code grows."
      ]
    }
  ],
  "refs": [
    {
      "title": "Surface code quantum computing by lattice surgery",
      "url": "https://arxiv.org/pdf/1111.4022",
      "publisher": "D. Horsman, A. G. Fowler, S. Devitt, R. Van Meter; arXiv:1111.4022 (submitted 17 November 2011), New Journal of Physics 14, 123011 (2012)",
      "note": "Opened 28 December 2026. Full text PDF and the arXiv abstract page (authors as listed, v1 date 17 November 2011, DOI 10.1088/1367-2630/14/12/123011). Checked: smooth merge with |+⟩ intermediate qubits measures Z_L Z_L and rough merge with |0⟩ measures X_L X_L, with d rounds (Section 3.1); split rule α|0⟩ + β|1⟩ → α|00⟩ + β|11⟩ (Section 3.2); CNOT from merge, split, merge and its reduction to d rounds (Sections 4.1, 6); about 2d², 6d² and 10d² qubits per logical qubit; CNOT cross-section 37d² against 2d(3d + 2); 53 against 104 and 143 qubits for the smallest CNOT (Section 7.3); state injection (Section 4.2)."
    },
    {
      "title": "A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery",
      "url": "https://arxiv.org/pdf/1808.02892",
      "publisher": "D. Litinski; arXiv:1808.02892 (August 2018), Quantum 3, 128 (2019)",
      "note": "Opened 28 December 2026. Full text PDF and the arXiv abstract page (DOI 10.22331/q-2019-03-05-128). Checked: tiles of d² data qubits, about 2d² with measurement qubits; one time step of about d code cycles per Pauli product measurement; P_π/8 as a P⊗Z measurement with a magic state (Section 1.1); compact, intermediate and fast blocks at 1.5n + 3, 2n + 4 and 2n + √(8n) + 1 tiles with up to 9, 5 and 1 steps per T gate; 15-to-1 distillation in 11 tiles and 11 steps with output 35p³; 55,400 qubits and about 4 hours, 123,000 qubits and 21 min 40 s at p = 10⁻⁴; 306,000 and 1,020,000 qubits at p = 10⁻³."
    },
    {
      "title": "Low overhead quantum computation using lattice surgery",
      "url": "https://arxiv.org/pdf/1808.06709",
      "publisher": "A. G. Fowler and C. Gidney; arXiv:1808.06709 (August 2018, v4 August 2019)",
      "note": "Opened 28 December 2026. Full text PDF and the arXiv abstract page. Checked: 12.5d² qubits per defect-based logical qubit against 3d² for lattice surgery (Section II); CNOT total time 2d (Section XII); p_L = 0.1(100p)^((d+1)/2) (Section XV); 4.5 hours with 1.8 × 10⁶ qubits for defects against 5.4 hours with 3.7 × 10⁵ qubits for lattice surgery, and the recommendation to deprecate defects and braiding (Section XVI)."
    },
    {
      "title": "Universal quantum computing with twist-free and temporally encoded lattice surgery",
      "url": "https://arxiv.org/pdf/2109.02746",
      "publisher": "C. Chamberland and E. T. Campbell; arXiv:2109.02746 (September 2021), PRX Quantum 3, 010331 (2022)",
      "note": "Opened 28 December 2026. Full text PDF and the arXiv abstract page (DOI 10.1103/PRXQuantum.3.010331). Checked: twists need weight-five checks and complicate scheduling (Section IV); the twist-free protocol with an ancilla in |0⟩, roughly double run time and two extra logical qubits; temporally encoded lattice surgery with 11 measurements in 46 percent of sequential time and about 2.2 times speed-up (Section V); routing overhead about 1.5 against 2; 63,992 physical qubits for the L = 8 Hubbard example (Appendix C)."
    },
    {
      "title": "Entangling logical qubits with lattice surgery",
      "url": "https://arxiv.org/pdf/2006.03071",
      "publisher": "A. Erhard, H. Poulsen Nautrup, M. Meth, L. Postler et al. (University of Innsbruck and collaborators); arXiv:2006.03071 (June 2020), Nature 589, 220–224 (2021)",
      "note": "Opened 28 December 2026. Full text PDF, the arXiv abstract page (DOI 10.1038/s41586-020-03079-6) and the RePEc record giving Nature volume 589, issue 7841, pages 220–224, January 2021. Checked: 10 trapped ⁴⁰Ca⁺ ions; two four-qubit surface codes with distance 2; Bell fidelities 58.0(1.6)% raw and 75.3(1.6)% post-selected (rough), 63.9(2.8)% and 78.0(2.7)% (smooth); teleportation fidelities 87(2)%, 81(2)% and 71(1)% raw for |0_L⟩, |1_L⟩ and |+_L⟩; post-selection survival rates."
    },
    {
      "title": "Realizing Lattice Surgery on Two Distance-Three Repetition Codes with Superconducting Qubits",
      "url": "https://arxiv.org/pdf/2501.04612",
      "publisher": "I. Besedin, M. Kerschbaum, J. Knoll, I. Hesner et al. (ETH Zurich, Forschungszentrum Jülich, RWTH Aachen); arXiv:2501.04612 (January 2025)",
      "note": "Opened 28 December 2026. Full text PDF. Checked: 17-qubit device; split of a distance-3 surface code into two distance-3 repetition codes; ⟨Z_L Z_L⟩ 0.189 raw, 0.730 decoded, 0.998 post-selected; Bell fidelity 0.382, 0.546 and 0.780; protection against bit flips only; no merge demonstrated. No journal version is cited here."
    },
    {
      "title": "A superconducting surface-code processor with lattice-surgery logical operations",
      "url": "https://arxiv.org/html/2606.06598",
      "publisher": "Y. Wang, F. Shen, H. Xie et al. (Zhejiang University and collaborators); arXiv:2606.06598 (4 June 2026)",
      "note": "Opened 28 December 2026. Abstract page and HTML full text. Checked: 125-qubit processor; distance-3 patches of 9 data and 8 syndrome qubits; per-cycle logical errors 0.0365(2) and 0.0282(1) after leakage rejection; merged 7 × 3 code with three cycles; Bell fidelity 0.372 raw, at least 0.532 decoded, at least 0.925 post-selected; 17.6 percent of runs kept after leakage rejection; R_X(π/4) fidelity 0.943 conditioned on no detected errors; the authors’ list of limitations."
    },
    {
      "title": "Surface code logical operations on a superconducting quantum processor",
      "url": "https://arxiv.org/pdf/2607.01473v1",
      "publisher": "W. Lin, S. Guo, Y. Ma, Z. Yi et al. (University of Science and Technology of China and collaborators); arXiv:2607.01473 (July 2026)",
      "note": "Opened 28 December 2026. Full text PDF of v1. Checked: Zuchongzhi 3.2 with 107 qubits; distance-3 rotated patches (XZZX variant in the supplement); merge, split, routing, CNOT, H and S; average gate fidelities 0.643(2), 0.854(1) and 0.846(1); Bell fidelities 0.550 to 0.624; no post-selection, neural-network decoder; about 0.979 CNOT fidelity at about 0.02 percent of shots with zero-detection post-selection; distance scaling not yet shown and physical errors needing to be roughly halved."
    },
    {
      "title": "How to factor 2048 bit RSA integers with less than a million noisy qubits",
      "url": "https://arxiv.org/pdf/2505.15917",
      "publisher": "C. Gidney (Google Quantum AI); arXiv:2505.15917 (May 2025)",
      "note": "Opened 28 December 2026. Full text PDF. Checked: fewer than a million qubits and under a week, assuming 0.1 percent gate error, 1 µs cycle and 10 µs reaction time (abstract); d = 25 and 2(d + 1)² = 1,352 qubits per hot-storage logical qubit (Section 3.2); lattice-surgery period 25 µs; temporally encoded lattice surgery at 2/3 d rounds per layer; about 1,400 active logical qubits; 897,864 physical qubits before rounding."
    }
  ]
};
