import type { DeepProfile } from "../deepTypes";

export const bennettDivincenzoSmolinWoottersMixedStateEntanglement1996Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Six quantities and the chain of inequalities that links them",
      body: [
        "The paper has no numbered theorems, so its claims are easiest to check as relations among six quantities: three for a shared two-qubit state M and three for a noisy channel χ from Alice to Bob.",
      ],
      bullets: [
        "E(M), the entanglement of formation: the least average entanglement, in ebits, of any ensemble of pure states that mixes to M. It counts what it costs to make M.",
        "D₁(M): perfect pairs per copy of M that can be extracted when Alice may send classical messages to Bob but Bob may not reply.",
        "D₂(M): the same yield when messages may go both ways, over as many rounds as needed.",
        "Q(χ): qubits per channel use that a quantum error-correcting code can send through χ with vanishing error.",
        "Q₁(χ) and Q₂(χ): the same capacity when a free classical channel runs forward only, or both ways.",
        "M̂(χ): the state made by sending half of each Bell pair through χ, the bridge between the two lists.",
      ],
      after: [
        "Distillation cannot increase entanglement on average, so D₁ ≤ D₂ ≤ E for every state. Section 5.1 proves Q₁ = Q, their Eq. 50: a forward classical side channel adds nothing to quantum capacity. Section 5 shows D₁(M̂(χ)) ≤ Q(χ) (Eq. 53) and, when the map from channel to state can be inverted, D₁ = Q; the two-way versions give D₂ = Q₂ in the same setting. The map inverts for every Bell-diagonal state, the partner of a generalized depolarizing channel.",
        "The separation result then reads D₁(W₅/₈) = 0 < 0.00457 ≤ D₂(W₅/₈), so the matching channel has Q = Q₁ = 0 but Q₂ > 0.",
      ],
    },
    {
      heading: "h(f) for Bell mixtures, and a state where it says zero but E is not",
      body: [
        "For a pure state, the paper writes the entanglement through a quantity C = |Σ α_j²|, using coefficients α_j in a basis of four maximally entangled states with real coefficients (Φ⁺, iΦ⁻, iΨ⁺, Ψ⁻). The entanglement is then H[(1 + √(1 − C²))/2], their Eq. 23, with H the binary entropy. From this they derive E(M) ≥ h(f(M)), their Eq. 28, where f is the fully entangled fraction, the largest overlap of M with any maximally entangled state, and h(f) = H(1/2 + √(f(1 − f))) for f ≥ 1/2, zero below.",
        "For a Bell-diagonal state with weights p₁ ≥ 1/2 ≥ p₂, p₃, p₄, the eight pure states √p₁|e₁⟩ + i(±√p₂|e₂⟩ ± √p₃|e₃⟩ ± √p₄|e₄⟩), mixed equally, reproduce the state, and each has entanglement exactly h(p₁). The average meets the lower bound, so E = h(p₁). When no weight exceeds 1/2, the authors find phases that make every member of a similar eight-state ensemble unentangled, so E = 0.",
        "The bound is not tight outside that class. The paper’s Eq. 33 is the state ½|↑↑⟩⟨↑↑| + ½|Ψ⁺⟩⟨Ψ⁺|, with f = 1/2 and so h(f) = 0, which the authors nonetheless show to be entangled. The table below follows the paper’s own family M(p) = (1 − p)|00⟩⟨00| + p|Ψ⁺⟩⟨Ψ⁺| (its Eq. 45), which contains it at p = 1/2, using the general two-qubit recipe Wootters published in 1998: compute the spin-flipped state ρ̃ = (σ_y ⊗ σ_y) ρ* (σ_y ⊗ σ_y), take the square roots λ₁ ≥ … ≥ λ₄ of the eigenvalues of ρρ̃, set C = max(0, λ₁ − λ₂ − λ₃ − λ₄), and E = H[(1 + √(1 − C²))/2]. The fully entangled fraction was found by numerically maximising the overlap with (I ⊗ U)|Φ⁺⟩ over single-qubit unitaries U, from 40 random starts.",
      ],
      table: {
        caption: "The family M(p) = (1 − p)|00⟩⟨00| + p|Ψ⁺⟩⟨Ψ⁺|. C and E from Wootters’s 1998 formula; f by numerical maximisation; the last column is the yield of the paper’s direct two-way protocol (Section 3.2.2), a lower bound on D₂. QuantumAtlas calculation, 30 December 2026.",
        headers: ["p", "Concurrence C", "E (ebits)", "Fully entangled fraction f", "BDSW bound h(f)", "Paper’s two-way yield p²/4"],
        rows: [
          ["0.25", "0.250", "0.1176", "0.375", "0", "0.0156"],
          ["0.50", "0.500", "0.3546", "0.500", "0", "0.0625"],
          ["0.75", "0.750", "0.6561", "0.750", "0.3546", "0.1406"],
          ["1.00", "1.000", "1.0000", "1.000", "1.0000", "0.2500"],
        ],
      },
      after: [
        "The concurrence equals p exactly, so every member with p > 0 is entangled even where the BDSW bound reads zero. At p = 1/2 the paper reports that its direct protocol succeeds with probability 1/8 and yields 1/16 of a pair per copy, which is p²/4 = 0.0625 in the last column. And at p = 0.25 the entanglement of formation is 0.1176, the same as for W₅/₈. That is no accident: a Werner state of fidelity F has concurrence 2F − 1, which is 0.25 at F = 5/8, and h(f) is the same function as H[(1 + √(1 − C²))/2] with C = 2f − 1.",
      ],
    },
    {
      heading: "The recurrence step in the paper’s two-bit bookkeeping",
      body: [
        "The paper labels the Bell states with two bits: Φ⁺ = 00, Ψ⁺ = 01, Φ⁻ = 10, Ψ⁻ = 11. The right bit records a bit-flip, which they call an amplitude error, and the left bit a phase error. A bilateral CNOT, their BXOR, from a source pair to a target pair copies the source’s amplitude bit onto the target and the target’s phase bit back onto the source. Measuring the target pair in the Z basis reveals whether the two amplitude bits agree. If they agree the source is kept.",
        "Their Eqs. 42 and 43 follow directly: p′₀₀ = (p₀₀² + p₁₀²)/P, p′₀₁ = (p₀₁² + p₁₁²)/P, p′₁₀ = 2p₀₀p₁₀/P, p′₁₁ = 2p₀₁p₁₁/P, with P = p₀₀² + p₀₁² + p₁₀² + p₁₁² + 2p₀₀p₁₀ + 2p₀₁p₁₁ the chance of passing. The site’s algorithm page works this map on Werner pairs. Here it is applied to a case the Werner form hides: pairs that suffer only phase errors, with weights 0.9 on Φ⁺ and 0.1 on Φ⁻. That is what a dephasing memory does to a stored pair.",
        "Without rotation the test is blind: both pairs always pass and the phase errors add: p′₁₀ = 2 × 0.9 × 0.1 = 0.18, so the fidelity falls from 0.90 to 0.82. A bilateral Hadamard (Alice and Bob each apply H), or the paper’s bilateral π/2 rotation about y, swaps the labels Φ⁻ and Ψ⁺ while leaving Φ⁺ and Ψ⁻ alone; both were checked on the four Bell states. After the swap the noise is a pure amplitude error, which the test catches: p′₀₀ = 0.81/0.82 = 0.987805 with P = 0.82. A full 16 × 16 density-matrix simulation of the bilateral CNOT and target measurement gave the same weights to six digits for both the unrotated and rotated inputs.",
      ],
      table: {
        caption: "Recurrence on dephased pairs (0.9 Φ⁺, 0.1 Φ⁻) under three rotation policies, from the paper’s Eqs. 42–43 with ideal gates. Raw pairs per survivor is the inverse of the product of P/2 over rounds. QuantumAtlas calculation, 30 December 2026.",
        headers: ["Policy", "Round", "Φ⁺ weight after", "Remaining error", "Pass probability P", "Raw pairs per survivor"],
        rows: [
          ["No rotation", "1", "0.820000", "Φ⁻ 0.180000", "1.000", "2.00"],
          ["No rotation", "2", "0.704800", "Φ⁻ 0.295200", "1.000", "4.00"],
          ["No rotation", "3", "0.583886", "Φ⁻ 0.416114", "1.000", "8.00"],
          ["Rotate every round", "1", "0.987805", "Ψ⁺ 0.012195", "0.820", "2.44"],
          ["Rotate every round", "2", "0.975907", "Φ⁻ 0.024093", "1.000", "4.88"],
          ["Rotate every round", "3", "0.999391", "Ψ⁺ 0.000609", "0.953", "10.24"],
          ["Rotate once, then not", "1", "0.987805", "Ψ⁺ 0.012195", "0.820", "2.44"],
          ["Rotate once, then not", "2", "0.999848", "Ψ⁺ 0.000152", "0.976", "5.00"],
          ["Rotate once, then not", "3", "0.99999998", "Ψ⁺ 2.3 × 10⁻⁸", "1.000", "10.00"],
        ],
      },
      after: [
        "The middle policy shows why rotating blindly is wrong: round two swaps the small leftover amplitude error back into a phase error the test cannot see, and the fidelity drops. The rule that works is to rotate whenever the phase-error weight exceeds the amplitude-error weight. With one kind of error only, recurrence is a classical repetition check and the error squares each round: 0.012195² / 0.975907 ≈ 1.52 × 10⁻⁴.",
        "For comparison, this state’s hashing yield is 1 − H(0.1) = 0.531 perfect pairs per input pair, about 1.9 raw pairs per perfect pair in the large-block limit, and its entanglement of formation is h(0.9) = H(0.8) = 0.7219 ebits, while three recurrence rounds spend 10 raw pairs per survivor.",
      ],
    },
    {
      heading: "How hashing locates errors with random parity questions",
      body: [
        "Hashing treats the list of Bell-state labels of n pairs as an unknown string x of 2n bits. Each round, Alice and Bob agree on a random subset s of those bits. Using bilateral gates they collect the parity s·x onto one pair, measure that pair, and compare results; the pair is used up and one bit about x is learned. Two different strings give the same parity with probability 1/2, so each question halves the list of strings still consistent with the answers.",
        "Only about 2^(nS) strings are likely, where S is the entropy of one pair’s Bell weights. For Werner pairs at F = 0.9, S = 0.6275, so for 100 pairs the likely set holds about 2^62.7 strings and roughly 63 questions single out the true one, leaving about 37 pairs whose errors are then known and can be undone. That is the source of the yield 1 − S, which is 0.3725 at this fidelity. These counts are heuristic; the paper turns them into a bound.",
        "The paper’s failure probability is at most 2^(n(S + δ) − (n − m)) + O(exp(−δ²n)), where m is the number of pairs kept. Spending n − m = n(S + 2δ) pairs makes the first term 2^(−nδ), and choosing δ ≈ n^(−1/4) sends both terms to zero while the yield tends to 1 − S. The table makes that slack concrete for Werner pairs at F = 0.9.",
      ],
      table: {
        caption: "Guaranteed hashing yield 1 − S − 2δ with the paper’s choice δ = n^(−1/4), Werner pairs at F = 0.9 (S = 0.6275, limit 0.3725). The second term of the failure bound decays like exp(−δ²n) with an unstated constant, so only δ²n is shown. QuantumAtlas calculation, 30 December 2026.",
        headers: ["Block size n", "δ", "Guaranteed yield", "First failure term", "δ²n"],
        rows: [
          ["1,000", "0.178", "0.017", "2^−178", "31.6"],
          ["10,000", "0.100", "0.173", "2^−1000", "100"],
          ["1,000,000", "0.032", "0.309", "2^−31,623", "1,000"],
          ["100,000,000", "0.010", "0.353", "2^−1,000,000", "10,000"],
        ],
      },
      after: [
        "The first failure term is tiny at every size, so δ = n^(−1/4) is a proof convenience, not an engineering choice. Even so, the bound needs about a million pairs to come within 0.06 of the limit, which is why later work, such as the 2024 small-block protocol of Roque and colleagues in the table further down, treats hashing as a target rather than a recipe.",
      ],
    },
    {
      heading: "Turning a one-way protocol into a code, step by step",
      body: [
        "The equivalence in Section 5.4 is short once teleportation is in view. The paper’s own phrase is that the link between one-way purification and codes is provided by teleportation: a good pair, kept until later, lets a state be teleported forward in time past whatever noise came in between.",
      ],
      bullets: [
        "Alice prepares n Bell pairs and sends one half of each through the channel χ. Bob now shares n copies of M̂(χ) with her.",
        "They run a one-way protocol. Alice does unitaries and measurements on her halves and sends the results to Bob; Bob applies corrections that depend on her message and his own measurements. They are left with m good pairs.",
        "Alice teleports m unknown qubits through those pairs. Her teleportation bits travel forward, as the protocol’s messages did.",
        "Because nothing flows from Bob to Alice, Alice’s side can be done before any qubit is sent. For one-sided noise, Section 6.1 removes the messages entirely: measurements become preparations and teleportation outcomes are fixed in advance by agreement.",
        "What remains is a unitary encoder that takes m unknown qubits and n − m blank ones into n qubits sent through χ, and a decoder at Bob’s end. The rate is m/n, the yield of the protocol.",
      ],
      after: [
        "The converse in Section 5.3 runs the other way: given a code, Alice encodes halves of m Bell pairs into n qubits, sends them, and Bob decodes, which is a one-way protocol with yield m/n. The argument breaks for two-way protocols because Bob’s replies cannot be known before the qubits are sent. That is exactly the room in which D₂ can exceed D₁.",
        "The paper adds one structural fact here: any code that recovers the no-error case with high fidelity can be rewritten so that its encoder is the matrix inverse of its decoder. That justifies the common habit of drawing an encoding circuit and running it backwards to decode.",
      ],
    },
    {
      heading: "Why the 50% depolarizing channel needs a return line",
      body: [
        "Section 4 proves D₁(W₅/₈) = 0 with a three-party picture. Give Alice n halves of singlets: half of the partners go to Bob and half to Charlie, and she is not told which. A depolarizing channel at p = 1/2 produces Werner fidelity F = 1 − 3p/4 = 5/8, and from Alice’s side each of her particles looks like one half of W₅/₈ shared with Bob, and equally like one half shared with Charlie. Any one-way procedure Alice runs to certify good pairs with Bob would, by symmetry, certify the same pairs with Charlie. She could then teleport one unknown state to both, which the no-cloning theorem forbids. So no one-way protocol extracts anything from W₅/₈.",
        "Bob’s replies break the symmetry. The paper’s Figure 9 curve for Macchiavello’s modified recurrence followed by hashing gives the lower bound D₂(W₅/₈) ≥ 0.00457; the authors note that the number of recurrence steps varies along the curve, with the switch to hashing made once another recurrence round would no longer increase the final yield. The upper bound 0.117 is E itself.",
        "The paper also quotes a stronger one-way cutoff from Knill and Laflamme, D₁(W_F) = 0 for every F < 3/4, and combines it with its Section 5.2 argument to get D₁ < 4f − 3 (Eq. 49), plotted as B_KL.",
      ],
    },
    {
      heading: "The five-pair code used as a purifier: an exact calculation",
      body: [
        "Section 6.2 sets up finite-block purification: n pairs, m kept, and up to t pairs allowed to carry an error. Each erroneous pair can have one of three errors, so the protocol must handle S = Σ 3^k C(n, k) error patterns for k from 0 to t (Eq. 67), and a counting bound gives S ≤ 2^(n − m) (Eq. 76). For n = 5, m = 1, t = 1 that is 1 + 15 = 16 = 2⁴: the bound is met exactly. The authors built protocols from four operations (BXOR, a bilateral π/2 rotation, a unilateral σ_z and a composite σ_x B_x) and ran a Monte Carlo search that picked operations at random until the success condition held.",
        "The paper does not report how the code performs on a realistic supply of pairs, so we computed it. The code used is the cyclic five-qubit stabilizer code with generators XZZXI and its cyclic shifts, the form used on the site’s five-qubit code entry; it does the same job as the paper’s searched circuit. Each Werner pair is modelled as a perfect pair followed by a Pauli error on Bob’s qubit: none with probability F, and X, Y or Z each with probability (1 − F)/3. Alice and Bob measure the four generators, Alice sends her four bits, the difference is the syndrome, and Bob applies the matching weight-zero or weight-one correction. All 4⁵ = 1,024 error patterns were enumerated.",
        "Every weight-0 and weight-1 pattern is corrected, as designed. No weight-2 pattern is: the leftover after correction has weight at most three, and the code has no harmless (stabilizer) operator below weight four. Some heavier patterns are corrected by luck: 60 of the 270 weight-3 patterns, 135 of the 405 weight-4 patterns and 45 of the 243 weight-5 patterns leave a stabilizer behind. The output pair turns out to be a Werner pair again, with equal weight on the three wrong Bell states, so the code can be applied to its own outputs.",
      ],
      table: {
        caption: "Five Werner pairs in, one pair out, one-way messages only. Output Φ⁺ weight from exact enumeration; the simple estimate counts only patterns with at most one error. The hashing yield and the paper’s bound 4F − 3 on D₁ are shown for comparison. QuantumAtlas calculation, 30 December 2026.",
        headers: ["Input F", "Output F (exact)", "Estimate F⁵ + 5F⁴(1 − F)", "Each wrong Bell state", "Hashing yield 1 − S", "Bound 4F − 3 on D₁"],
        rows: [
          ["0.75", "0.657407", "0.632812", "0.114198", "none (negative)", "0.00"],
          ["0.80", "0.750850", "0.737280", "0.083050", "none (negative)", "0.20"],
          ["0.85", "0.841360", "0.835210", "0.052880", "0.1524", "0.40"],
          ["0.90", "0.920492", "0.918540", "0.026503", "0.3725", "0.60"],
          ["0.95", "0.977668", "0.977407", "0.007444", "0.6344", "0.80"],
          ["0.99", "0.999022", "0.999020", "0.000326", "0.9034", "0.96"],
        ],
      },
      code: {
        caption: "Exact output fidelity of the five-qubit code used as a one-way purifier on Werner pairs. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for the root). Output: syndromes: 16; 0.8 0.75085; 0.9 0.920492; 0.95 0.977668; break-even F: 0.86237.",
        lines: [
          "import itertools, numpy as np",
          "from scipy.optimize import brentq",
          "def vec(s): return (np.array([c in 'XY' for c in s], int), np.array([c in 'ZY' for c in s], int))",
          "def anti(a, b): return int((a[0] @ b[1] + a[1] @ b[0]) % 2)",
          "G = [vec(g) for g in ['XZZXI', 'IXZZX', 'XIXZZ', 'ZXIXZ']]",
          "LX, LZ = vec('XXXXX'), vec('ZZZZZ')",
          "syn = lambda e: tuple(anti(e, g) for g in G)",
          "fix = {syn(vec(s)): vec(s) for s in ['IIIII'] +",
          "       ['I' * i + c + 'I' * (4 - i) for i in range(5) for c in 'XYZ']}",
          "def out_fidelity(F):",
          "    good = 0.0",
          "    for e in itertools.product('IXYZ', repeat=5):",
          "        w = sum(c != 'I' for c in e)",
          "        ev = vec(''.join(e)); c = fix[syn(ev)]",
          "        r = (ev[0] ^ c[0], ev[1] ^ c[1])",
          "        if anti(r, LX) == 0 and anti(r, LZ) == 0:",
          "            good += F ** (5 - w) * ((1 - F) / 3) ** w",
          "    return good",
          "print('syndromes:', len(fix))",
          "for F in (0.80, 0.90, 0.95):",
          "    print(F, round(out_fidelity(F), 6))",
          "print('break-even F:', round(brentq(lambda F: out_fidelity(F) - F, 0.6, 0.99), 5))",
        ],
      },
      after: [
        "The code improves pairs only above F ≈ 0.86237; below that, five mediocre pairs make one worse pair. Applying it again to its outputs is the same as using a 25-pair concatenated code. Starting from F = 0.90 the fidelity goes 0.920492 after one level (5 pairs), 0.947258 after two (25 pairs) and 0.975308 after three (125 pairs). Starting from F = 0.85, just under break-even, it falls: 0.841360, 0.826271, 0.799259.",
        "So the code is a fixed-size, one-way device with yield exactly 0.2 that needs no large block, but it only lowers the error, and only for good inputs. The bound 4F − 3 caps the yield of perfect pairs, so it does not apply to this imperfect output.",
      ],
    },
    {
      heading: "What came after: confirmations, improvements and experiments",
      body: [
        "Most of the paper’s open threads were picked up within a few years.",
      ],
      table: {
        caption: "Selected follow-up work. Figures are the authors’ reported values from the pages listed in the references.",
        headers: ["Year", "Authors", "Result", "Relation to this paper"],
        rows: [
          ["1996", "Laflamme, Miquel, Paz, Zurek", "Five-qubit code; five is the minimum; 16 cases told apart by four ancillas", "Independent discovery of a code with the same parameters, posted two months earlier"],
          ["1996", "Deutsch, Ekert, Jozsa, Macchiavello, Popescu, Sanpera", "Purification with a few CNOTs used for key distribution, claimed provably secure over noisy channels", "Applies two-way recurrence to cryptography"],
          ["1998", "Wootters", "Entanglement of formation for every two-qubit state", "Extends E = h(f) beyond Bell mixtures"],
          ["1998", "M., P. and R. Horodecki", "Distillable states must fail the partial-transpose test; bound entanglement", "Shows D₂ can be zero while E is positive"],
          ["1998", "DiVincenzo, Shor, Smolin", "Positive capacity above f = 0.80944, against 0.81071 for hashing; cat codes of size 5 and 25", "Beats the hashing threshold, which had been conjectured to be a limit"],
          ["2003", "Pan, Gasparoni, Ursin, Weihs, Zeilinger", "One photon pair of fidelity 92% from two pairs of 75%", "First optical purification of unknown states"],
          ["2005", "Devetak, Winter", "Hashing inequality: coherent information is an achievable one-way rate", "Turns the 1 − S rate into a general theorem"],
          ["2017", "Kalb and colleagues (Delft)", "Distilled state of fidelity 0.65(3) between diamond nodes 2 m apart", "Two-pair distillation on network nodes with memories"],
          ["2024", "Roque, Cruz, Monteiro, Coutinho", "Hashing with GRAND decoding from 16 pairs at about 10% noise", "Makes hashing work for small blocks"],
        ],
      },
      after: [
        "Both experiments are one round on two pairs, far from the paper’s large-block regime. Kalb and colleagues held one state in a carbon-13 nuclear spin, with dephasing times of 3.4(1) ms and 16.2(3) ms, while making the second, at event rates around 10 Hz.",
      ],
    },
    {
      heading: "What the paper is credited with, and what it actually says",
      body: [
        "Several shorthand descriptions of this paper are slightly wrong when checked against the text.",
      ],
      bullets: [
        "It did not invent entanglement purification: recurrence and the F > 1/2 result are from BBPSSW, November 1995.",
        "It does not say purification and error correction are the same in general: only one-way protocols are equivalent to codes.",
        "It does not claim hashing is optimal. The paper itself cites the Shor–Smolin protocol that works slightly below hashing’s 0.8107 threshold.",
        "It does not equate entanglement of formation with distillable entanglement. E is an upper bound on D₂, and for W₅/₈ the known values differ by a factor of about 25.",
        "It was not the first five-qubit code: it was found independently by computer search, after Laflamme and co-workers posted theirs.",
        "Its formula E = h(f) is not general for two qubits; the paper itself gives a counterexample.",
      ],
      after: [
        "The gaps visible in Sections 1 to 6 are the exact D₂ of states such as W₅/₈, the exact one-way yield for Werner states between F = 3/4 and the hashing threshold, the effect of noisy purifying gates, and how much yield survives in small blocks. The text read for this page stops early in Section 6.3, so Section 7, where the authors list their own open questions, is not summarised here.",
      ],
    },
  ],
  refs: [
    {
      title: "Mixed State Entanglement and Quantum Error Correction (Bennett, DiVincenzo, Smolin, Wootters)",
      url: "https://arxiv.org/abs/quant-ph/9604024",
      publisher: "arXiv (Physical Review A 54, 3824, 1996)",
      note: "Opened 30 December 2026. Checked the four authors, the submission date of 23 April 1996, the revision of 8 August 1996, the DOI 10.1103/PhysRevA.54.3824 and the abstract. The full text at arxiv.org/pdf/quant-ph/9604024v2 was also opened and read from the start through the opening of Section 6.3: checked the affiliations, the section list, the definitions of E, D₁ and D₂, Eqs. 20, 23, 28, 30, 33, 40 to 43, 47, 49, 50 and 52 to 57, the W₅/₈ figures (0.117 ebits, D₁ = 0, D₂ ≥ 0.00457), the 0.8107 and 0.8096 thresholds, the three-party argument of Section 4, the hashing failure bound, Section 6.1 to 6.3 on the five-pair search (Eqs. 67 and 76) and the curve definitions of Figures 8 and 9.",
    },
    {
      title: "Purification of Noisy Entanglement and Faithful Teleportation via Noisy Channels (Bennett, Brassard, Popescu, Schumacher, Smolin, Wootters)",
      url: "https://arxiv.org/abs/quant-ph/9511027",
      publisher: "arXiv (Physical Review Letters 76, 722, 1996)",
      note: "Opened 30 December 2026. Checked the six authors, the submission date of 22 November 1995, the DOI 10.1103/PhysRevLett.76.722 and the abstract’s claim that the yield D(M) is positive whenever the singlet fidelity exceeds one half.",
    },
    {
      title: "Quantum privacy amplification and the security of quantum cryptography over noisy channels (Deutsch, Ekert, Jozsa, Macchiavello, Popescu, Sanpera)",
      url: "https://arxiv.org/abs/quant-ph/9604039",
      publisher: "arXiv (Physical Review Letters 77, 2818, 1996)",
      note: "Opened 30 December 2026. Checked the six authors, the submission date of 30 April 1996, the DOI 10.1103/PhysRevLett.77.2818 and the abstract: a purification procedure using a few CNOT and single-qubit operations, presented as a provably secure key distribution scheme over noisy channels.",
    },
    {
      title: "Perfect Quantum Error Correction Code (Laflamme, Miquel, Paz, Zurek)",
      url: "https://www.arxiv.org/abs/quant-ph/9602019",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the four authors, the submission date of 27 February 1996 and the abstract: one qubit encoded in five, described as the minimum, with four ancilla measurements telling apart sixteen cases (no error or one of fifteen single-qubit errors).",
    },
    {
      title: "Entanglement of Formation of an Arbitrary State of Two Qubits (Wootters)",
      url: "https://arxiv.org/abs/quant-ph/9709029",
      publisher: "arXiv (Physical Review Letters 80, 2245, 1998)",
      note: "Opened 30 December 2026. Checked the author, the submission date of 12 September 1997, the DOI 10.1103/PhysRevLett.80.2245 and the abstract. The full text at arxiv.org/pdf/quant-ph/9709029 was also opened: checked the spin-flipped state, the concurrence C = max(0, λ₁ − λ₂ − λ₃ − λ₄) with λ the square roots of the eigenvalues of ρρ̃, the function H[(1 + √(1 − C²))/2], and the citation of Hill and Wootters (1997) as the source of the conjecture.",
    },
    {
      title: "Mixed-state entanglement and distillation: is there a “bound” entanglement in nature? (M. Horodecki, P. Horodecki, R. Horodecki)",
      url: "https://arxiv.org/abs/quant-ph/9801069",
      publisher: "arXiv (Physical Review Letters 80, 5239, 1998)",
      note: "Opened 30 December 2026. Checked the three authors, the submission date of 29 January 1998, the DOI 10.1103/PhysRevLett.80.5239 and the abstract: a distillable state must violate the partial-transpose criterion, which implies a bound form of entanglement that cannot be brought to singlet form.",
    },
    {
      title: "Quantum Channel Capacity of Very Noisy Channels (DiVincenzo, Shor, Smolin)",
      url: "https://arxiv.org/abs/quant-ph/9706061",
      publisher: "arXiv (Physical Review A 57, 830, 1998)",
      note: "Opened 30 December 2026. Checked the three authors, the submission date of 1 July 1997, the DOI 10.1103/PhysRevA.57.830 and the abstract: positive capacity for the depolarizing channel above f = 0.80944 against 0.81071 for random coding (hashing), cat codes of block size 5 (optimal for single concatenation) and 25.",
    },
    {
      title: "Distillation of secret key and entanglement from quantum states (Devetak, Winter)",
      url: "https://arxiv.org/abs/quant-ph/0306078",
      publisher: "arXiv (Proceedings of the Royal Society A 461, 207–235, 2005)",
      note: "Opened 30 December 2026. Checked the authors, the submission date of 11 June 2003, the journal reference and the abstract’s statement that the hashing inequality is proved: coherent information is an achievable rate of EPR pairs under one-way LOCC.",
    },
    {
      title: "Experimental entanglement purification of arbitrary unknown states (Pan, Gasparoni, Ursin, Weihs, Zeilinger)",
      url: "https://ideas.repec.org/a/nat/nature/v423y2003i6938d10.1038_nature01623.html",
      publisher: "IDEAS/RePEc record of Nature 423, 417–422 (2003)",
      note: "Opened 30 December 2026. Checked the five authors (Universität Wien), the volume, issue, pages, the DOI 10.1038/nature01623 and the abstract’s result that one photon pair of fidelity 92% was obtained from two pairs each of fidelity 75%, using linear optics.",
    },
    {
      title: "Entanglement Distillation between Solid-State Quantum Network Nodes (Kalb and colleagues)",
      url: "https://arxiv.org/pdf/1703.03244",
      publisher: "arXiv full text (Science 356, 928–932, 2017)",
      note: "Opened 30 December 2026. Opened the full text: checked the ten authors and institutions, the two-metre node separation, the carbon-13 memories with dephasing times 3.4(1) ms and 16.2(3) ms, the event rate around 10 Hz, the detection probability near 10⁻³ and the distilled fidelity 0.65(3) for θ = π/6. The journal reference was checked on the TU Delft repository record for the paper (DOI 10.1126/science.aan0070).",
    },
    {
      title: "Entanglement purification and quantum error correction (Dür, Briegel)",
      url: "https://www.arxiv.org/abs/0705.4165",
      publisher: "arXiv (Reports on Progress in Physics 70, 1381, 2007)",
      note: "Opened 30 December 2026. Checked the authors, the submission date of 29 May 2007, the journal reference and the abstract: a review of bipartite and multipartite purification that relates it to quantum error correction in the context of quantum communication, with protocols under ideal and realistic conditions.",
    },
    {
      title: "Efficient entanglement purification based on noise guessing decoding (Roque, Cruz, Monteiro, Coutinho)",
      url: "https://quantum-journal.org/papers/q-2024-09-19-1476/",
      publisher: "Quantum 8, 1476 (2024)",
      note: "Opened 30 December 2026. Checked the authors, the publication date of 19 September 2024, the DOI 10.22331/q-2024-09-19-1476 and the abstract: a hashing-based protocol with GRAND decoding that purifies states with noise of order 10% per pair from 16 pairs and reaches a target fidelity with up to 100 times fewer initial resources than the original hashing protocol.",
    },
  ],
};
