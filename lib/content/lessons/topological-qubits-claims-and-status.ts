import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const topologicalQubitsClaimsAndStatusLesson: Lesson = {
  slug: "topological-qubits-claims-and-status",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Topological Qubits: Claims and Status",
  seoTitle: "Topological Qubits: Claims and Status — Anyons, the Kitaev Chain in NumPy, Majorana Nanowires, Why Braiding Gives Only Clifford Gates, the 2018 Retraction, Microsoft’s Majorana 1 Claim, the 2026 InAs–Pb Preprint, and a Checklist for New Announcements (dated December 2026)",
  description:
    "A dated, attributed account of topological qubits: what anyons and non-Abelian exchange mean, the Kitaev chain solved in NumPy for 6 to 10 sites (two near-zero modes when |μ| < 2t, a full gap otherwise), the Lutchyn–Sau–Das Sarma and Oreg–Refael–von Oppen nanowire recipe, a calculation showing that Majorana braids generate exactly the 24 single-qubit and 11,520 two-qubit Clifford operations and never a T gate, the 2012 zero-bias peaks, the 2018 quantized-conductance paper and its 2021 retraction, Microsoft’s topological gap protocol, the 2025 Nature parity-measurement paper with its editorial caveat, the Majorana 1 announcement, the 2026 InAs–Pb tetron preprint with a 20-second parity lifetime, and the published criticism, and a checklist for reading future claims.",
  intro: [
    "Every qubit platform in this level fights the same enemy: the environment learns something about the qubit, and the stored information leaks out. Superconducting circuits, ions and atoms answer with better isolation and with error correction layered on top. Topological qubits propose a different answer. Store the information in a property that no single local disturbance can read or change, such as whether a pair of widely separated objects together holds an even or odd number of electrons, and the hardware itself does part of the error correction’s job.",
    "Kitaev wrote down a one-dimensional model in 2000 whose two ends each carry ‘half’ of one electron, and in 2010 two groups showed how to build it from a semiconductor wire, a superconductor and a magnetic field. The hard part, for more than a decade, has been showing that a real device is in that phase and not in an ordinary state that mimics its signatures. The record includes a high-profile retraction, a contested 2025 announcement, a 2026 follow-up, and an active published debate.",
    "This lesson does two jobs. First it builds the physics with numbers you can check: the Kitaev chain diagonalised in NumPy, the condition for the nanowire phase, and a direct calculation of which gates braiding can make. Then it lays out the experimental record as it stood on 21 December 2026, attributing each claim to the people who made it and each criticism to its author, without a verdict. It ends with a checklist for the next announcement; Quantum Hardware gives the short version.",
  ],
  youWillLearn: [
    "What anyons are, and why exchanging non-Abelian anyons can act as a quantum gate rather than just a phase.",
    "How the Kitaev chain produces two zero-energy Majorana modes at its ends when |μ| < 2t, shown by diagonalising 6-, 8- and 10-site chains in NumPy.",
    "Why the splitting between the two ground states shrinks exponentially with chain length, and what that has to do with protection.",
    "How a spin-orbit nanowire, a superconductor and a Zeeman field are combined to imitate the Kitaev chain, and the condition V_Z > √(Δ² + μ²) checked numerically.",
    "Why braiding Majorana modes produces only Clifford gates (exactly 24 single-qubit operations up to phase), so a magic-state supply is still needed.",
    "The experimental record from the 2012 zero-bias peaks through the 2021 retraction, the 2023 topological gap protocol, the 2025 Nature paper and Majorana 1, and the 2026 InAs–Pb tetron preprint, with each claim attributed.",
    "How ‘topological protection’ in a material differs from the topological protection that the surface code builds in software.",
    "A checklist for judging future topological-qubit claims.",
  ],
  prerequisites: [
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
  ],
  next: [
    { slug: "the-surface-code", title: "The Surface Code" },
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. The Kitaev-chain spectra, the many-body check, the nanowire criterion, the braid-group counts and all unit conversions were computed in NumPy 2.5.3 (QuantumAtlas calculation); the model parameters are our illustrative choices, not device values. Circuit widgets are QuantumAtlas simulations of ideal gates. Each reference below was opened on 21 December 2026, and its note says what was checked there. Device figures (gaps, lifetimes, error probabilities, fields) are the authors’ or Microsoft’s reported values as of the date of each source, and Microsoft’s statements are labelled as the company’s claims.",
  sections: [
    {
      id: "idea",
      heading: "The idea: hide the qubit where local noise cannot reach it",
      blocks: [
        p("Start with what goes wrong in an ordinary qubit. A transmon stores |0⟩ and |1⟩ as two energy levels of one small circuit. A stray field shifts the energy difference and scrambles the phase; a stray photon flips the state. Both errors are local: one disturbance acting on the one object that holds the information. Error correction answers by spreading one logical qubit over many physical ones, so that no single local error can change the logical value. The Quantum Error Correction lesson shows the price: many physical qubits, plus fast classical decoding, for every protected logical qubit."),
        p("A topological qubit tries to get the spreading for free, from the physics of a material. The proposal uses a quantity that is defined only by two objects far apart. The standard example is the fermion parity of a pair of Majorana zero modes: whether the pair, taken together, holds an even or odd number of electrons. Each mode on its own carries no information about that parity. A disturbance that touches only one end of the wire cannot read the parity and cannot change it without supplying or removing a whole electron. In this sense the logical information is nonlocal."),
        p("Nonlocal storage is not the same as zero error. Two mechanisms still threaten such a qubit, and both appear repeatedly in the experimental record below. First, the two ends of a finite wire still interact a little, through a tail of the wavefunction, and that splits the two parity states by an energy that shrinks exponentially with the wire length. Second, a stray unpaired electron (a ‘quasiparticle’) can hop onto the wire and flip the parity outright; this is called quasiparticle poisoning. So protection is quantitative: errors are suppressed by factors like exp(−L/ξ) and exp(−Δ/k_BT), with L the length, ξ a coherence length, Δ the energy gap and T the temperature."),
        table(
          ["Error source", "Ordinary qubit", "Ideal topological qubit", "What still gets through"],
          [
            ["Local field shifts the energy", "Dephasing at a rate set by the noise", "Shift suppressed by about exp(−L/ξ)", "Finite length L, short ξ, disorder"],
            ["Local kick flips the state", "Bit flip if the kick has the right energy", "A single local operator cannot change total parity", "An electron arriving from outside (poisoning)"],
            ["Thermal excitation", "Excitation across the qubit gap", "Excitation across the topological gap Δ", "Suppressed only by exp(−Δ/k_BT)"],
            ["Imperfect control pulses", "Gate error", "Exchange (braid) gates fixed by topology", "Non-braiding gates such as T are not protected"],
          ],
          "What topology is meant to protect against and what it does not. The last column is the reason claims must be checked with numbers, not adjectives."
        ),
      ],
    },
    {
      id: "anyons",
      heading: "Anyons and non-Abelian exchange in plain terms",
      blocks: [
        p("In three dimensions, swapping two identical particles twice brings everything back to where it started, and the wavefunction can only pick up a sign under one swap: +1 for bosons, −1 for fermions. In two dimensions the paths matter. Taking particle A once around particle B cannot be shrunk to ‘doing nothing’ without passing through B, so the swap is not forced to square to the identity. Quasiparticles that exploit this freedom are called anyons. For Abelian anyons a swap multiplies the state by a phase e^(iθ) that can be any angle. A phase on the one available state carries no information, so Abelian anyons alone cannot store a qubit."),
        p("Non-Abelian anyons are the case that matters for computing. When several of them are present, there is more than one state with the same particle positions: a degenerate space. Swapping two of them acts on that space with a matrix, not a number, and the matrices for different swaps do not commute. A sequence of swaps, drawn as the worldlines of the particles braiding around each other in space-time, therefore applies a unitary gate. The gate depends only on the braid’s topology, not on the exact route: the source of the hoped-for robustness."),
        p("Majorana zero modes behave as the simplest non-Abelian case, often called Ising-type anyons. Each zero mode is described by an operator γ that equals its own adjoint (γ† = γ) and squares to one (γ² = 1). Two of them, γ₁ and γ₂, combine into one ordinary fermion mode c = (γ₁ + iγ₂)/2, which can be empty or filled. So 2n Majorana modes give n fermion modes and 2ⁿ states. Because nothing local can change total parity, a computer would work inside one parity sector, which holds 2ⁿ⁻¹ states."),
        math([
          "γ_j† = γ_j,   γ_j² = 1,   γ_jγ_k = −γ_kγ_j  (j ≠ k)",
          "c = (γ₁ + iγ₂)/2,   c†c = (1 + iγ₁γ₂)/2,   parity P₁₂ = −iγ₁γ₂ = ±1",
          "2n Majorana modes → 2ⁿ states → 2ⁿ⁻¹ states in each parity sector",
        ], "The algebra of Majorana operators. With 4 modes the sector size is 2: one qubit."),
        table(
          ["Majorana modes (2n)", "Fermion modes (n)", "All states (2ⁿ)", "States per parity sector", "Qubits per sector"],
          [
            ["2", "1", "2", "1", "0"],
            ["4", "2", "4", "2", "1"],
            ["6", "3", "8", "4", "2"],
            ["8", "4", "16", "8", "3"],
            ["32", "16", "65,536", "32,768", "15 if all modes were one register"],
          ],
          "Counting states. A single pair stores nothing usable, because its two states have different parity. Microsoft’s designs use four modes per qubit (a ‘tetron’) and fix the parity of each, so 32 modes in eight tetrons give eight qubits, not fifteen."
        ),
        example(
          "Why one pair is not a qubit",
          "Two modes γ₁, γ₂ give one fermion mode with states |empty⟩ (parity +1) and |filled⟩ (parity −1).",
          "A superposition a|empty⟩ + b|filled⟩ would mix even and odd electron numbers. Superconductors conserve parity, and no physical process creates such a superposition, so it is not a usable state.",
          "With four modes there are two states of even total parity: both pairs empty, or both pairs filled. Call them |0⟩ and |1⟩. These two can be superposed, and the logical value is the parity of the pair (γ₁, γ₂), which is stored jointly by two modes that can sit micrometres apart.",
          "This is the arithmetic behind the tetron: 4 modes, 1 qubit, with the total parity of the four held fixed.",
        ),
      ],
    },
    {
      id: "kitaev-chain",
      heading: "The Kitaev chain: two zero modes from a line of sites",
      blocks: [
        p("Kitaev’s 2000 paper, ‘Unpaired Majorana fermions in quantum wires’, is the cleanest place to see where Majorana zero modes come from. Its abstract describes one-dimensional systems with a bulk energy gap whose ends each host one Majorana operator, and states that a wire of length L has two ground states of opposite fermion parity split by an energy that falls off as exp(−L/l₀). It also proposes using them as qubits. The toy model below is the one usually attached to that paper: spinless fermions on N sites with three parameters."),
        math([
          "H = Σ_j [ −μ (c_j†c_j − ½) − t (c_j†c_(j+1) + c_(j+1)†c_j) + Δ (c_j c_(j+1) + c_(j+1)†c_j†) ]",
          "μ: chemical potential (on-site energy),  t: hopping,  Δ: p-wave pairing",
          "bulk energies:  E(k) = √[(2t·cos k + μ)² + 4Δ²·sin² k]",
          "topological phase:  |μ| < 2t (with Δ ≠ 0);  trivial phase:  |μ| > 2t",
        ], "The Kitaev chain. The bulk gap closes only at |μ| = 2t; for Δ = t a scan of E(k) in NumPy gives a minimum of exactly |2t − |μ||."),
        h3("The special point that makes it obvious"),
        p("Split every site’s fermion into two Majorana operators, c_j = (a_j + i·b_j)/2. At μ = 0 and Δ = t the Hamiltonian couples b_j only to a_(j+1), the operator on the neighbouring site. Each such pair forms an ordinary fermion with energy 2t. Count the operators: N sites give 2N Majoranas, the bonds use up 2(N − 1) of them, and two are left over, a₁ on the first site and b_N on the last. They appear nowhere in H, so occupying or emptying the fermion they form costs exactly zero energy. That fermion is spread across the whole chain, half at each end. Away from this special point the end modes leak into the bulk and the two ends overlap slightly, so the zero energy becomes a small splitting."),
        h3("Solving it in NumPy"),
        p("I built the 2N × 2N Bogoliubov–de Gennes (BdG) matrix for chains of 6, 8 and 10 sites with Δ = t and diagonalised it. The BdG eigenvalues come in ± pairs, and the positive ones are the energies of independent fermion excitations. The table lists the smallest one, which is the splitting between the two lowest many-body states, and the next one, which is the gap to everything else. Energies are in units of t. QuantumAtlas calculation."),
        table(
          ["μ / t", "Phase", "N = 6: lowest | next", "N = 8: lowest | next", "N = 10: lowest | next"],
          [
            ["0", "Topological", "≈ 10⁻¹⁶ | 2.000", "≈ 10⁻¹⁶ | 2.000", "≈ 10⁻¹⁶ | 2.000"],
            ["0.5", "Topological", "4.58 × 10⁻⁴ | 1.596", "2.86 × 10⁻⁵ | 1.554", "1.79 × 10⁻⁶ | 1.534"],
            ["1.0", "Topological", "2.35 × 10⁻² | 1.302", "5.86 × 10⁻³ | 1.174", "1.47 × 10⁻³ | 1.112"],
            ["1.5", "Topological", "0.168 | 1.236", "0.0904 | 0.983", "0.0499 | 0.836"],
            ["2.5", "Trivial", "0.892 | 1.745", "0.776 | 1.404", "0.707 | 1.192"],
            ["3.0", "Trivial", "1.343 | 2.141", "1.232 | 1.798", "1.167 | 1.592"],
          ],
          "Two lowest positive BdG energies of the Kitaev chain with Δ = t (units of t). In the topological rows the lowest energy is tiny and shrinks fast with N; in the trivial rows it stays near the bulk gap |2t − |μ|| = 0.5 or 1.0. QuantumAtlas calculation."
        ),
        p("The pattern is the whole story in miniature. For |μ| < 2t there is one excitation whose energy is far below all others and falls by a fixed factor each time the chain grows; that is the pair of end modes. For |μ| > 2t the lowest excitation is an ordinary bulk state near the gap edge, and adding sites does not push it towards zero. As a check that the BdG picture is right, I also built the full 2⁶ = 64-dimensional many-body Hamiltonian for N = 6 using the Jordan–Wigner mapping. At μ = 0.5t its two lowest states differ by 4.58 × 10⁻⁴ t, exactly the BdG value, and have opposite fermion parity (+1 and −1), as Kitaev’s abstract describes. At μ = 3t the first excited state sits 1.343t above the ground state, again matching."),
        example(
          "How fast does the splitting fall?",
          "For Δ = t the decay factor per added site approaches |μ|/(2t). At μ = 1.5t that is 0.75, so adding two sites should multiply the splitting by 0.75² = 0.5625.",
          "NumPy gives 9.041 × 10⁻² at N = 8, 4.989 × 10⁻² at N = 10, and so on; the ratio for two sites climbs from 0.502 (N = 4 → 6) to 0.5624 (N = 18 → 20), converging to 0.5625.",
          "Writing the splitting as e^(−N/ξ) gives ξ = 1/ln(2t/|μ|): 3.48 sites at μ = 1.5t, 1.44 sites at μ = t and 0.72 sites at μ = 0.5t. Closer to the transition the end modes spread out and protection weakens.",
          "To push the splitting below 10⁻⁶ t at μ = 1.5t takes N = 48 sites (8.8 × 10⁻⁷ t); at N = 20 it is still 2.8 × 10⁻³ t. QuantumAtlas calculation.",
          "This is the exp(−L/l₀) of Kitaev’s abstract made concrete: a wire must be many coherence lengths long.",
        ),
        callout("What the toy model leaves out", "Real wires have disorder, several subbands and electron spin. Disorder can create near-zero states in the trivial phase. That gap between clean model and messy device is where most later controversy lives."),
      ],
    },
    {
      id: "nanowires",
      heading: "From model to material: the semiconductor–superconductor recipe",
      blocks: [
        p("The Kitaev chain needs spinless electrons with p-wave pairing, which nature does not supply off the shelf. In 2010 two groups independently showed how to assemble it. Lutchyn, Sau and Das Sarma proposed a one-dimensional semiconductor wire with strong Rashba spin-orbit coupling next to a superconductor, and showed in their abstract that trivial and topological phases differ by an even versus odd number of zero-energy crossings, with the transition tuned by an in-plane magnetic field or a gate voltage. Oreg, Refael and von Oppen showed that spin-orbit coupling plus a Zeeman field turns a single-channel wire into a ‘helical liquid’, and that next to an ordinary s-wave superconductor zero-energy Majorana bound states form where the field, gap or chemical potential changes along the wire."),
        table(
          ["Ingredient", "Role in the recipe", "Typical choice in experiments discussed below"],
          [
            ["Semiconductor wire", "Carries the electrons; one transverse channel ideally", "InSb nanowire (2012); InAs gate-defined wire (2023 onward)"],
            ["Strong spin-orbit coupling", "Ties spin direction to momentum so pairing can survive the field", "Property of InSb and InAs"],
            ["Magnetic field along the wire", "Zeeman energy V_Z removes one spin species near k = 0", "About 2 T in Microsoft’s 2025 paper; 3.8 T in the 2026 spectroscopy"],
            ["Superconductor in contact", "Induces a pairing gap Δ in the wire (proximity effect)", "NbTiN (2012); Al (2023, 2025); Pb (2026)"],
            ["Gate voltage", "Sets the chemical potential μ", "Electrostatic gates under or beside the wire"],
          ],
          "The ingredients of the Lutchyn–Oreg recipe. The materials column lists only what the sources opened for this page report."
        ),
        p("The condition for the topological phase in this model follows from the k = 0 point of the BdG spectrum, where the four energies are ±V_Z ± √(Δ² + μ²). The inner pair touches zero when V_Z = √(Δ² + μ²), which is where the gap closes and reopens with a different topology."),
        math([
          "H(k) = (ħ²k²/2m − μ)·τ_z + α·k·σ_y·τ_z + V_Z·σ_x + Δ·τ_x",
          "at k = 0:  E = ±V_Z ± √(Δ² + μ²)",
          "topological when  V_Z > √(Δ² + μ²)",
        ], "σ acts on spin, τ on the particle–hole (Nambu) index, α is the spin-orbit strength. The k = 0 eigenvalues were checked in NumPy for three field values."),
        example(
          "Checking the criterion on a 200-site wire",
          "Illustrative parameters in lattice units: hopping t = 1, spin-orbit α = 0.5, Δ = 0.2, μ = 0.1 (measured from the band bottom). The predicted critical field is √(0.2² + 0.1²) = 0.2236.",
          "I built the 800 × 800 BdG matrix for a 200-site wire and found the lowest energy at several fields: V_Z = 0 → 0.200; 0.1 → 0.124; 0.2 → 0.024; 0.22 → 0.0060 (the gap is closing).",
          "Above the critical field: V_Z = 0.25 → 5.5 × 10⁻⁷; 0.3 → 3 × 10⁻¹⁴; 0.4 → 5 × 10⁻¹². A zero mode appears while the next state sits at 0.028, 0.077 and 0.135: the gap has reopened around a protected pair.",
          "Note how small the reopened gap is just past the transition (0.028 at V_Z = 0.25, against Δ = 0.2). In a real device that small gap, and the disorder that competes with it, is the quantity everyone argues about. QuantumAtlas calculation with illustrative parameters.",
        ),
        callout("Why a zero-bias peak is suggestive but not decisive", "Tunnelling into a wire end that hosts a Majorana mode should give a conductance peak at zero voltage. But Andreev bound states, disorder and the Kondo effect can also produce such peaks. A peak shows a low-energy state at that end, not a partner at the far end or a bulk gap that closed and reopened."),
      ],
    },
    {
      id: "braiding",
      heading: "What braiding can and cannot do: only Clifford gates",
      blocks: [
        p("Suppose the zero modes could be moved and exchanged at will. What gates would that buy? For Majorana modes the answer can be computed exactly, because the exchange of modes j and k is the operator B_jk = exp(π/4 · γ_kγ_j) = (1 + γ_kγ_j)/√2. Represent four Majoranas as 4 × 4 matrices (by the Jordan–Wigner mapping onto two qubits), keep the two states of even total parity, and read off what each exchange does to the encoded qubit."),
        math([
          "B_12 restricted to the qubit = diag(1, i) = S  (up to a global phase)",
          "B_23 restricted to the qubit = (1/√2)·[[1, −i], [−i, 1]] = H·S·H  (up to a global phase)",
          "B_12² = Z,   B_23² = X   (up to global phases)",
        ], "Exchanges of four Majorana modes acting on the encoded qubit, computed in NumPy. Exchanging the two modes of one pair gives a phase gate; exchanging modes from different pairs gives a √X-type gate."),
        p("Both generators are Clifford gates: they map Pauli operators to Pauli operators. To see how far braiding reaches, I let NumPy generate every product of B_12 and B_23 and counted distinct results up to a global phase. The search closed at exactly 24 elements, the size of the single-qubit Clifford group, and every one of them maps X, Y and Z to ± a Pauli. Repeating the search with six Majoranas (two encoded qubits, five neighbouring exchanges) closed at 11,520 elements, which is the size of the two-qubit Clifford group up to phase. The T gate, diag(1, e^(iπ/4)), is not in the single-qubit set. QuantumAtlas calculation."),
        table(
          ["Setting", "Exchanges used", "Distinct gates up to phase", "Includes T?"],
          [
            ["4 Majoranas, 1 qubit", "B_12, B_23", "24 (the single-qubit Clifford group)", "No"],
            ["6 Majoranas, 2 qubits", "B_12, B_23, B_34, B_45, B_56", "11,520 (the two-qubit Clifford group)", "No"],
          ],
          "Closure of Majorana braids computed by breadth-first search in NumPy. QuantumAtlas calculation."
        ),
        p("This has a sharp consequence. Clifford gates alone are not universal, and circuits built only from them can be simulated efficiently on a classical computer (see The Clifford Group). A Majorana-based machine would therefore still need at least one non-Clifford resource, typically a supply of magic states that are prepared noisily and then purified by distillation, exactly as in a surface-code machine. The topological part would protect memory and Clifford operations; the T gates would be bought another way. The lesson Magic States and Decoders covers that cost. Note also that the experiments below do not move any modes. Microsoft’s 2025 Nature paper and the X measurements described in the APS Physics report are parity measurements on fixed wires; in measurement-based schemes, sequences of such parity measurements stand in for exchanges and reach the same Clifford operations, so the Clifford-only limit applies to them as well."),
        circuit({
          title: "Taking one Majorana mode around another, written as gates",
          n: 1,
          cols: [[g.H(0)], [g.S(0)], [g.S(0)], [g.H(0)]],
          shots: 1024,
          predict: "One exchange of γ₂ and γ₃ acts on the encoded qubit as H·S·H. Doing it twice moves γ₂ all the way round γ₃. Starting from |0⟩ (both pairs even), what fraction of shots should read 1?",
          explain: "All 1,024 shots read 1. H·S·S·H = H·Z·H = X, so a full loop flips the parity of both pairs: |0⟩ becomes |1⟩ with probability exactly 1 (checked in NumPy). Here ideal S gates stand in for the exchange; the simulator applies gates, not physical braids. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The gate braiding cannot make: T",
          n: 1,
          cols: [[g.H(0)], [g.T(0)], [g.H(0)]],
          shots: 1024,
          predict: "Replace the two S gates by a single T. No sequence of Majorana exchanges produces this gate. What fraction of shots read 1 now?",
          explain: "About 14.6% read 1, since sin²(π/8) = 0.1464 (checked in NumPy). Clifford gates acting on |0⟩ only ever give outcome probabilities 0, ½ or 1, so no braid sequence reproduces 14.6%; a Majorana machine would need magic states or a non-topological operation to supply it. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "history-2012-2021",
      heading: "2012 to 2021: zero-bias peaks, a quantized plateau, a retraction",
      blocks: [
        p("In April 2012 Mourik, Zuo, Frolov, Plissard, Bakkers and Kouwenhoven at Delft and Eindhoven posted ‘Signatures of Majorana fermions in hybrid superconductor-semiconductor nanowire devices’. In the full text they describe InSb nanowires contacted by gold on one side and the superconductor NbTiN on the other, measured at roughly 60–70 mK. A conductance peak appeared at zero bias once a magnetic field was applied along the wire, stayed pinned at zero while the field and gate voltages changed over wide ranges, and vanished at zero field and when the field pointed along the spin-orbit direction. The authors said this provided evidence for Majorana fermions, weighed alternatives such as the Kondo effect and Andreev bound states, and stated that the topological properties were not yet established. They listed the next tests: a conductance plateau at 2e²/h, Josephson signatures, and eventually braiding."),
        example(
          "Putting the 2012 numbers in units",
          "The conductance quantum for this measurement is 2e²/h = 2 × (1.602176634 × 10⁻¹⁹)² / 6.62607015 × 10⁻³⁴ = 77.48 µS, a resistance of 12.91 kΩ.",
          "The paper reports a peak height of about 0.05 × 2e²/h, which is 3.87 µS: about 5% of the ideal zero-temperature value, as the authors note.",
          "The peak disappeared near 300 mK. The thermal energy there is k_B × 0.3 K = 25.9 µeV, close to the roughly 30 µeV scale the authors quote. At 65 mK it is 5.6 µeV.",
          "So the 2012 signal was real but small, and a full-height 2e²/h plateau became the obvious next target. QuantumAtlas calculation from the paper’s stated values.",
        ),
        p("That target appeared to be met in a Nature paper titled ‘Quantized Majorana conductance’, published online on 28 March 2018. In 2021 it was retracted. The retraction note, published in Nature volume 591, explains that Sergey Frolov and Vincent Mourik pointed out inconsistencies between the raw data and the figures. On re-analysis the authors found that two figures had been corrected for charge jumps without saying so, that one axis was mislabelled, and that a re-calibration shifted the plateau values by 8 per cent, to above 2e²/h. When the data were shown over the full parameter range, some points fell outside the stated error bars. The authors wrote that they can no longer claim a quantized Majorana conductance and apologised for insufficient scientific rigour."),
        example(
          "What an 8% shift does to a plateau",
          "A plateau at exactly 2e²/h sits at 77.48 µS. Shifted up by 8%, it sits at 1.08 × 77.48 = 83.68 µS.",
          "A Majorana zero mode predicts the value 2e²/h, not ‘roughly’ 2e²/h; a plateau at the wrong height, or one that appears only in a selected window of parameters, loses most of its value as evidence.",
          "Lesson: a quantised value is persuasive only if its calibration is stated and the data around the selected window are shown too.",
        ),
        callout("Why this episode matters", "The retraction concerned data handling and selection, not whether Majoranas exist. Its lasting effect was on standards of evidence: raw data, full parameter ranges, and tests fixed in advance."),
      ],
    },
    {
      id: "gap-protocol",
      heading: "2022–2023: the topological gap protocol",
      blocks: [
        p("A zero-bias peak at one end is not enough, so Microsoft Quantum designed a stricter test. Their paper ‘InAs-Al Hybrid Devices Passing the Topological Gap Protocol’ (Aghaee and colleagues, posted July 2022, published in Physical Review B in 2023) describes gate-defined wires in an InAs two-dimensional electron gas covered by aluminium, designed with extensive disorder simulations. The protocol, introduced earlier by Pikulin and colleagues, uses three-terminal measurements: local conductance at each end and non-local conductance between them, scanned over magnetic field, electron density and junction transparency. A region ‘passes’ if zero-bias peaks appear at both ends and the non-local signal indicates that the bulk gap closes and reopens around them."),
        p("According to the abstract, several devices passed, with a phase region spanning several hundred millitesla and several millivolts of gate voltage and maximum topological gaps of 20–60 µeV. The authors call this a prerequisite for fusion and braiding experiments, not a qubit."),
        table(
          ["Reported gap", "Equivalent temperature Δ/k_B", "Boltzmann factor exp(−Δ/k_BT) at 50 mK"],
          [
            ["20 µeV", "0.23 K", "9.6 × 10⁻³"],
            ["30 µeV", "0.35 K", "9.5 × 10⁻⁴"],
            ["60 µeV", "0.70 K", "9.0 × 10⁻⁷"],
            ["70 µeV", "0.81 K", "8.8 × 10⁻⁸"],
          ],
          "Converting reported topological gaps into temperatures. 20–60 µeV is the 2023 paper’s range; 30 and 70 µeV are the Al and Pb values quoted in the 2026 preprint below. 50 mK is an illustrative fridge temperature, k_B·(50 mK) = 4.31 µeV. QuantumAtlas calculation."
        ),
        p("The table shows why the size of the gap matters so much. A gap of 20 µeV is only about five times the thermal energy at 50 mK, so thermally excited quasiparticles are not strongly suppressed; at 60 µeV the Boltzmann factor is about 10,800 times smaller than at 20 µeV (9.6 × 10⁻³ against 9.0 × 10⁻⁷). Real devices are also affected by quasiparticles that are not thermal, arriving from radiation or elsewhere in the circuit, so the Boltzmann factor is a best case. Critics have also questioned the protocol itself, as the next section reports."),
      ],
    },
    {
      id: "majorana-1",
      heading: "February–March 2025: the Nature paper, Majorana 1, and the response",
      blocks: [
        p("On 19 February 2025 two things appeared on the same day. One was a Nature paper by the Microsoft Azure Quantum team, ‘Interferometric single-shot parity measurement in InAs–Al hybrid devices’ (Nature 638, 651; first posted to arXiv in January 2024). The other was a company blog post by Chetan Nayak announcing Majorana 1. They make claims of different strength, and keeping them apart is the main skill this section teaches."),
        h3("What the paper reports"),
        p("The arXiv version’s abstract describes a nanowire coupled to quantum dots whose quantum capacitance changes by up to 1 fF depending on the wire’s parity state. At optimal flux the readout reaches a signal-to-noise ratio of 1 in 3.7 µs, the parity measurement error probability is 1%, and the two states have dwell times longer than 1 ms at in-plane fields of about 2 T. The signal is bimodal with an h/2e flux period. The authors describe the results as consistent with a measurement of the fermion parity of a pair of Majorana zero modes. According to the APS Physics news report of 21 March 2025, Nature’s editorial team added that the results do not represent evidence for topological modes, while noting that the work offers a platform for manipulating such modes in future."),
        example(
          "Reading the readout numbers",
          "If noise is white, signal-to-noise grows as √t. From SNR = 1 at 3.7 µs, SNR = 3 needs 9 × 3.7 = 33 µs and SNR = 5 needs 25 × 3.7 = 93 µs. (Illustrative scaling, not a figure from the paper.)",
          "A dwell time τ of 1 ms means a parity flip in time t has probability about 1 − e^(−t/τ). For t = 1 µs that is 1.0 × 10⁻³; for t = 10 µs it is 1.0 × 10⁻².",
          "So the 2025 readout is fast compared with the dwell time, but a measurement of tens of microseconds already eats a percent-level slice of a 1 ms parity lifetime. QuantumAtlas calculation.",
        ),
        h3("What Microsoft’s announcement claims"),
        p("Microsoft’s blog post of 19 February 2025 is a company statement and is reported here as such. It calls Majorana 1 the first QPU powered by a ‘Topological Core’, designed to scale to a million qubits on one chip; says eight topological qubits have been placed on a chip designed to hold a million; introduces the term ‘topoconductor’ for its InAs–Al material; describes the tetron as the single-qubit device, followed by a 4×2 tetron array and later a 27×13 array for error correction; gives an initial single-shot readout error probability of 1% and parity flips from external radiation about once per millisecond; says its error-correction codes cut overhead roughly tenfold; and notes that DARPA selected Microsoft for the final phase of its US2QC programme. It frames the result as the world’s first topological qubit."),
        table(
          ["Statement", "Who says it", "Status in the sources opened"],
          [
            ["A parity measurement with 1% error and >1 ms dwell times was made", "Nature paper (Microsoft authors)", "Peer reviewed; numbers as reported"],
            ["The measured parity belongs to Majorana zero modes", "Paper: ‘consistent with’", "Nature editors: not evidence for topological modes"],
            ["Majorana 1 contains eight topological qubits", "Microsoft blog", "Company claim; no qubit operations reported on the blog"],
            ["Path to a million qubits on one chip", "Microsoft blog", "Company roadmap"],
            ["Devices passed the topological gap protocol", "Microsoft (2023 paper; 2025 talk)", "Protocol itself disputed by H. Legg and others"],
          ],
          "Sorting the February 2025 statements by who made them and what backs them. Sources: arXiv:2401.09549, Microsoft’s blog, APS Physics 18, 68."
        ),
        h3("The March 2025 talk and the published criticism"),
        p("APS Physics editor Matteo Rini reported on 21 March 2025 from the APS Global Physics Summit in Anaheim, where Nayak presented data on the tetron, an H-shaped device of two nanowires joined by a superconducting bridge with Majorana modes expected at its four ends. Using the gap protocol the team found conditions where both wires passed, and Nayak showed an X measurement in which, after processing, a signal switched between two values; he acknowledged that the bimodal signal cannot be seen by eye in the raw trace. The same report gives the reactions of several physicists: Eun-Ah Kim (Cornell) wanted a clearer signal; Javad Shabani (NYU) said the device might be some sort of qubit but saw no evidence it is topological and suggested fusion experiments; Jason Alicea (Caltech) valued the measurements but said the bar for claiming a topological qubit should be much higher, while calling the approach still the best near-term path; Henry Legg (St Andrews) argued that the protocol is flawed and can give false positives. Microsoft’s Roman Lutchyn replied that false positives are possible but, in the team’s view, negligibly likely."),
        callout("How to report this fairly", "Three things are true at once in the sources: a peer-reviewed parity measurement was published; the journal’s editors said it is not evidence for topological modes; and the company announced topological qubits. None of those sources settles the physics question, and this page does not either."),
      ],
    },
    {
      id: "majorana-2",
      heading: "June 2026: an InAs–Pb tetron with a 20-second parity lifetime",
      blocks: [
        p("On 2 June 2026 Microsoft Quantum posted the preprint ‘20 Second Parity Lifetime in an InAs–Pb Tetron Device’ (arXiv:2606.03884). The arXiv page listed no journal reference when opened for this lesson, so these are preprint results. The full text describes a tetron as two proximitized nanowires joined by a superconducting backbone, with four Majorana zero modes per tetron, and a device with four tetrons. The main change from 2025 is the superconductor: lead in place of aluminium."),
        ul(
          "Z-parity lifetime: τZ = 22 ± 1 s from 324 dwell intervals, summarised in the abstract as about 20 s with some instances reaching minutes.",
          "Topological gap: about 70 µeV in the top quintile of the InAs–Pb devices, against about 30 µeV in earlier Al-based devices, by the authors’ account.",
          "Interpretation: the authors attribute the longer lifetime mainly to reduced quasiparticle poisoning thanks to the larger gap of lead, and describe the zero-bias features as consistent with their simulations.",
          "Not reported: X-parity lifetimes or X measurements. The preprint is about Z-parity readout.",
        ),
        example(
          "How much did the poisoning numbers change?",
          "Microsoft’s 2025 blog put radiation-induced parity flips at about once per millisecond. The 2026 preprint reports τZ = 22 s, about 22,000 times longer than 1 ms.",
          "Flip probability during a 1 µs operation: 1 − e^(−10⁻⁶/10⁻³) = 1.0 × 10⁻³ with τ = 1 ms; 1 − e^(−10⁻⁶/22) = 4.5 × 10⁻⁸ with τ = 22 s. QuantumAtlas calculation.",
          "What this does not measure: a Z lifetime tells you how long the stored parity survives poisoning. It does not test superpositions of the encoded qubit, which need X (or Y) measurements and their coherence times, and it does not by itself show that the modes are topological.",
        ),
        callout("Status as of 21 December 2026", "In the sources opened for this lesson: one peer-reviewed parity-measurement paper (2025) with an editorial caveat; a 2023 peer-reviewed gap-protocol paper whose protocol is disputed; a company announcement of Majorana 1 (2025); and a June 2026 preprint on InAs–Pb tetrons. No source opened here reports a demonstrated two-qubit gate, a braiding operation, or logical-qubit error rates on these devices. That may change; check the date on any summary, including this one."),
      ],
    },
    {
      id: "other-topology",
      heading: "Topological protection without exotic materials",
      blocks: [
        p("‘Topological’ also describes something that already runs on existing hardware. The surface code stores a logical qubit in a grid of ordinary qubits, and its logical operators are Pauli strings stretching from one edge of the patch to the opposite edge. A short chain of local errors cannot complete such a string unnoticed: the same nonlocality idea as a Majorana pair. The difference is where the protection lives: in repeated stabilizer measurements and a classical decoder, rather than in the energy gap of a material."),
        diagram("surface-patch", "A distance-3 rotated surface code: nine data qubits and eight stabilizer checks of two types, 17 qubits in total. Its logical operators run edge to edge, which is the software version of nonlocal storage."),
        table(
          ["", "Majorana (hardware) protection", "Surface-code (software) protection"],
          [
            ["Where information sits", "Parity shared by separated zero modes", "Edge-to-edge Pauli strings on a grid"],
            ["What suppresses errors", "Gap Δ and wire length L: exp(−L/ξ), exp(−Δ/k_BT)", "Code distance d and repeated syndrome measurement"],
            ["Needs active correction?", "Ideally less; still needs it at scale", "Yes, every cycle, with a classical decoder"],
            ["Non-Clifford gates", "Not from braiding; need magic states", "Not transversal; need magic states"],
            ["Status (sources here)", "Disputed device-level evidence", "Covered in The Surface Code lesson"],
          ],
          "Two meanings of topological protection. Proposals for Majorana machines also run a surface-type or similar code on top, because hardware protection alone is not expected to reach the error rates of large algorithms."
        ),
      ],
    },
    {
      id: "checklist",
      heading: "A checklist for the next announcement",
      blocks: [
        p("Topological-qubit news will keep arriving. These questions separate what a source shows from what it claims, and none of them requires taking a side."),
        ol(
          "Which document is it? A peer-reviewed paper, a preprint, a conference talk and a company blog carry different weight. Note the date and version.",
          "Is there an editorial note, comment or reply attached to the paper? Read it next to the abstract.",
          "Does the evidence show both ends? A zero-bias peak at one end is not a pair of Majorana modes; look for correlated end signals and a bulk gap that closes and reopens.",
          "What is the gap, in µeV, and the temperature? Convert with k_B = 86.17 µeV/K and compute exp(−Δ/k_BT).",
          "Which parity lifetimes are reported: Z only, or X as well? A qubit needs both bases.",
          "Are raw data and analysis code public, and do the conclusions survive changes of parameter window, as the 2021 retraction showed they must?",
          "Has an independent group reproduced the key measurement on its own devices?",
          "Is a gate demonstrated, with a measured error rate, or only readout? Braiding or measurement-based Clifford gates come before any logical-qubit claim.",
          "Is the word ‘topological’ backed by a test that a trivial explanation would fail, or only by consistency with a topological model? Authors themselves often state which.",
          "Are non-Clifford gates addressed? Braiding alone cannot supply T.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        check(
          ["How many usable qubits do 12 Majorana zero modes give if they form three tetrons, each with fixed total parity?", "Each tetron has four modes and, with its parity fixed, two states: one qubit. Three tetrons give three qubits. (One register of 12 modes with a single fixed parity would hold 32 states, five qubits.)"],
          ["In the Kitaev chain with Δ = t, is μ = 1.8t topological? What is the bulk gap?", "Yes, since |μ| < 2t. The bulk gap is |2t − |μ|| = 0.2t, so the end modes spread over ξ = 1/ln(2/1.8) = 9.5 sites and a long chain is needed."],
          ["At μ = t and Δ = t the splitting is 1.47 × 10⁻³ t for N = 10. Estimate it for N = 14.", "The factor per site is |μ|/(2t) = 0.5, so four more sites multiply by 0.5⁴ = 0.0625: about 9.2 × 10⁻⁵ t."],
          ["For a wire with Δ = 0.25 meV and μ = 0, what Zeeman energy is needed for the topological phase in the Lutchyn–Oreg model? And with μ = 0.25 meV?", "V_Z > √(Δ² + μ²): 0.25 meV for μ = 0, and √(0.0625 + 0.0625) = 0.354 meV for μ = 0.25 meV."],
          ["Show that two exchanges of the same Majorana pair equal a Z gate up to phase.", "B_12 = (1 + γ₂γ₁)/√2. Since (γ₂γ₁)² = −1, B_12² = (1 + 2γ₂γ₁ − 1)/2 = γ₂γ₁, which equals the pair’s parity operator up to a factor ±i. On the encoded qubit that is Z up to phase, matching S·S = Z."],
          ["Why does the 24-element result mean a Majorana machine needs magic states?", "The braids generate only the Clifford group, which is not universal and is classically simulable. A non-Clifford gate such as T must come from elsewhere, usually by distilling magic states."],
          ["The 2012 peak was about 0.05 × 2e²/h. Express it in microsiemens and as a resistance.", "0.05 × 77.48 µS = 3.87 µS, a resistance of 1/(3.87 × 10⁻⁶ S) ≈ 258 kΩ."],
          ["A gap of 30 µeV at 20 mK: what is exp(−Δ/k_BT)?", "k_B × 20 mK = 1.72 µeV, so Δ/k_BT = 17.4 and exp(−17.4) ≈ 2.8 × 10⁻⁸. Thermal quasiparticles would be rare; poisoning from non-thermal sources would then dominate."],
          ["With a parity lifetime of 22 s, what is the chance of a flip during a 100 µs operation sequence?", "1 − e^(−10⁻⁴/22) ≈ 4.5 × 10⁻⁶."],
          ["A press release says ‘topological qubit achieved’ and links a paper whose abstract says ‘consistent with Majorana zero modes’. Using the checklist, what do you write?", "Attribute each statement: the company claims a topological qubit; the paper reports measurements its authors call consistent with Majorana modes. Then report the gap, X and Z lifetimes, any gates shown, editorial notes and replication, with dates."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Unpaired Majorana fermions in quantum wires", url: "https://arxiv.org/abs/cond-mat/0010440", publisher: "A. Yu. Kitaev, arXiv:cond-mat/0010440 (2000), DOI 10.1070/1063-7869/44/10S/S29", note: "Opened 21 December 2026 (abstract page). Checked: one-dimensional Fermi systems with a bulk gap and one Majorana operator per boundary point; a wire of length L has two ground states of different fermion parity whose splitting falls as exp(−L/l₀); the suggestion that such systems could serve as qubits; the condition on the bulk spectrum (odd number of Fermi points per half Brillouin zone, counting spins separately); submission dated 27 October 2000." },
    { title: "Majorana Fermions and a Topological Phase Transition in Semiconductor-Superconductor Heterostructures", url: "https://arxiv.org/abs/1002.4033", publisher: "R. M. Lutchyn, J. D. Sau, S. Das Sarma, Phys. Rev. Lett. 105, 077001 (2010), arXiv:1002.4033", note: "Opened 21 December 2026 (abstract page). Checked: proposal using a one-dimensional semiconductor wire with strong Rashba spin-orbit coupling and a superconductor; trivial and topological phases distinguished by even or odd numbers of zero-energy Andreev crossings; the transition tuned by in-plane magnetic field or gate voltage; submitted 22 February 2010." },
    { title: "Helical liquids and Majorana bound states in quantum wires", url: "https://arxiv.org/abs/1003.1145", publisher: "Y. Oreg, G. Refael, F. von Oppen, Phys. Rev. Lett. 105, 177002 (2010), arXiv:1003.1145", note: "Opened 21 December 2026 (abstract page). Checked: spin-orbit coupling plus a Zeeman field gives a helical liquid in a single-channel wire; next to an ordinary s-wave superconductor, zero-energy Majorana bound states form where the field, gap or chemical potential varies along the wire." },
    { title: "Signatures of Majorana fermions in hybrid superconductor-semiconductor nanowire devices", url: "https://arxiv.org/pdf/1204.2792", publisher: "V. Mourik, K. Zuo, S. M. Frolov, S. R. Plissard, E. P. A. M. Bakkers, L. P. Kouwenhoven, arXiv:1204.2792 (2012), full text", note: "Opened 21 December 2026 (full text PDF). Checked: InSb nanowires contacted by gold and NbTiN; a zero-bias peak appearing at finite field and staying at zero bias over wide field and gate ranges; peak height about 0.05 × 2e²/h; data at roughly 60–70 mK with the peak gone near 300 mK; the authors’ list of next tests (quantized conductance, Josephson signatures, braiding) and their statement that topological properties were not yet established." },
    { title: "Retraction Note: Quantized Majorana conductance", url: "https://www.nature.com/articles/s41586-021-03373-x", publisher: "H. Zhang et al., Nature 591, E30 (2021)", note: "Opened 21 December 2026. Checked: the retracted paper was published online 28 March 2018; inconsistencies raised by S. Frolov and V. Mourik; undisclosed charge-jump corrections in two figures and a mislabelled axis; a re-calibration that shifted plateau values by 8 per cent above 2e²/h; the authors’ statement that they can no longer claim a quantized Majorana conductance and their apology for insufficient scientific rigour." },
    { title: "InAs-Al Hybrid Devices Passing the Topological Gap Protocol", url: "https://arxiv.org/abs/2207.02472", publisher: "M. Aghaee et al. (Microsoft Quantum), Phys. Rev. B 107, 245423 (2023), arXiv:2207.02472", note: "Opened 21 December 2026 (abstract page). Checked: gate-defined wires in InAs two-dimensional electron gases with Al; several devices passing the topological gap protocol of Pikulin et al., a three-terminal local and non-local transport test; a phase region spanning several hundred millitesla and several millivolts; maximum topological gaps of 20–60 µeV; the authors’ description of this as a prerequisite for fusion and braiding experiments; version history from July 2022 to March 2024." },
    { title: "Interferometric Single-Shot Parity Measurement in an InAs-Al Hybrid Device", url: "https://arxiv.org/abs/2401.09549v4", publisher: "M. Aghaee et al. (Microsoft Azure Quantum), arXiv:2401.09549, journal reference Nature 638, 651 (2025)", note: "Opened 21 December 2026 (abstract page, version 4 of 2 April 2024). Checked: quantum-capacitance shift up to 1 fF; signal-to-noise ratio 1 in 3.7 µs; parity measurement error probability 1%; dwell times longer than 1 ms at in-plane fields of about 2 T; h/2e-periodic bimodality; the wording ‘consistent with’ a parity measurement of a pair of Majorana zero modes; the journal reference to Nature 638, 651." },
    { title: "Microsoft unveils Majorana 1, the world’s first quantum processor powered by topological qubits", url: "https://azure.microsoft.com/en-us/blog/quantum/2025/02/19/microsoft-unveils-majorana-1-the-worlds-first-quantum-processor-powered-by-topological-qubits/", publisher: "C. Nayak, Microsoft Azure Quantum Blog, 19 February 2025", note: "Opened 21 December 2026. Checked Microsoft’s claims: a QPU with a ‘Topological Core’ designed to scale to a million qubits on one chip; eight topological qubits placed on the chip; the ‘topoconductor’ of InAs and Al; the tetron as single-qubit device with planned 4×2 and 27×13 tetron arrays; 1% initial readout error; parity flips from radiation about once per millisecond; roughly tenfold lower error-correction overhead; selection for the final phase of DARPA’s US2QC programme." },
    { title: "Microsoft’s Claim of a Topological Qubit Faces Tough Questions", url: "https://physics.aps.org/articles/pdf/10.1103/Physics.18.68", publisher: "M. Rini, Physics 18, 68, American Physical Society (21 March 2025)", note: "Opened 21 December 2026. Checked: Nature’s editorial team said the results ‘do not represent evidence for topological modes’ while offering a platform for manipulating such modes; Nayak’s talk at the APS Global Physics Summit in Anaheim on the H-shaped tetron and a processed X-measurement signal; comments by E.-A. Kim, J. Shabani, J. Alicea and H. Legg; R. Lutchyn’s reply that false positives of the protocol are possible but, in Microsoft’s view, negligibly likely." },
    { title: "20 Second Parity Lifetime in an InAs–Pb Tetron Device", url: "https://arxiv.org/abs/2606.03884", publisher: "M. Aghaee et al. (Microsoft Quantum), arXiv:2606.03884 (June 2026); full text opened at arxiv.org/pdf/2606.03884", note: "Opened 21 December 2026 (abstract page and full text PDF). Checked: submitted 2 June 2026, no journal reference listed; tetron described as two proximitized nanowires with four Majorana zero modes; Z-parity lifetime τZ = 22 ± 1 s from 324 dwell intervals, about 20 s in the abstract with some minute-scale instances; top-quintile topological gap about 70 µeV versus about 30 µeV in earlier Al devices; measurements at 3.8 T for the RF spectroscopy; the authors attribute the longer lifetime mainly to reduced quasiparticle poisoning from the larger Pb gap and describe the zero-bias features as consistent with simulations. X-parity lifetimes were not reported in this preprint." },
  ],
};
