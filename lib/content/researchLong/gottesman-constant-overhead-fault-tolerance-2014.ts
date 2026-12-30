import type { ResearchLong } from "../researchTypes";

export const gottesmanConstantOverheadFaultTolerance2014Long: ResearchLong = {
  background: [
    "The threshold theorem of the late 1990s says that a quantum computer whose parts fail with probability below some constant can run arbitrarily long computations reliably. It does not say the protection is cheap. In the version Gottesman restates in his introduction, a logical circuit with m qubits and T gates needs O(m polylog(mT)) physical qubits: the number of physical qubits per logical qubit grows, slowly but without bound, as the computation gets longer. He also notes that the hidden constants are large, “hundreds or thousands” of physical qubits per logical qubit for the most efficient protocols then known, and far more for protocols tuned for a high threshold.",
    "The growth comes from how the standard schemes are built. In a concatenated code each logical qubit lives in its own block, and longer computations need more levels of encoding, so the block grows. Surface-code layouts can place several logical qubits in one patch, but they keep them far apart, so each logical qubit still has its own large region of physical qubits. In both cases almost all of the machine is busy correcting errors rather than holding data.",
    "Coding theory suggested this was not forced. For storage alone, with no gate errors, there are code families whose rate k/n (logical qubits k per physical qubits n) stays at a constant R while still correcting a constant fraction of random errors. Kovalev and Pryadko had shown in 2012 that quantum low-density parity-check (LDPC) codes, whose checks each touch only a bounded number of qubits, still correct random errors reliably below some nonzero error rate when their distance grows only as a power of n. The hypergraph product codes of Tillich and Zémor were such a family, with constant rate and distance proportional to √n.",
    "What was missing was a full fault-tolerant protocol: one that also handles faulty syndrome measurement, logical gates, state preparation and measurement without paying back the savings. Earlier work had shown fault-tolerant gates on blocks that encode several qubits, and Steane had estimated real savings for modest computations, but no one had proved that the overhead could stay bounded as the computation grows. Gottesman, then at the Perimeter Institute, posted his answer on 10 October 2013.",
  ],
  whatTheyDid: [
    "Gottesman first fixes a model, listed in Section 2 of the paper. Faults are stochastic and locally decaying: the chance that a given set of a locations all fail is at most p to the power a, which allows correlations but not large coordinated bursts. There is no leakage out of the qubit space. Gates can act on many qubits in parallel, fresh ancilla qubits are available at any time, any two qubits can interact, and classical computation is error-free and takes zero time. The last two assumptions are the ones that matter most for the result.",
    "The data sits in large blocks of a quantum LDPC code family. Theorem 1 asks four things of the family: checks of weight at most r with each qubit in at most c checks, with r and c fixed; block sizes growing without bound with rate tending to R; block sizes that do not jump too fast from one member to the next; and a decoder that, under noisy syndrome measurement, leaves a logical failure probability that falls as some function g(n) of the block size and leaves the remaining physical errors locally stochastic.",
    "Error correction uses Shor-style syndrome extraction: each check is measured with a small cat state that is verified before use, so a full syndrome round on a block costs (n − k)r′ ancilla qubits, where r′ counts the cat-state and test qubits per check. To keep this from doubling the machine, only one block in every s is corrected at any moment, cycling through all blocks. The syndrome is measured repeatedly, d times for a code of distance d, so that measurement errors can be told apart from data errors.",
    "Logical gates are done by teleportation in the style of Knill. For a gate U, the protocol prepares an encoded ancilla holding (I ⊗ U) applied to a Bell pair, performs a transversal Bell measurement between the data and half of the ancilla, and fixes the outcome with Pauli or Clifford corrections that are easy on the code. The ancilla blocks are made with a concatenated code and are much smaller than the data blocks, so their polylogarithmic cost is a vanishing fraction of the total. Gates are applied to only a few logical qubits at a time, which is what keeps the ancilla factory small.",
    "Section 7 combines the pieces and chooses parameters: blocks of size slightly larger than k^α for some α below 1, but smaller than k divided by a power of log k, and s of order 1/(η − 1). Equation 37 then adds up the data qubits, the error-correction ancillas and the gate machinery, and shows the total is below ηk/R.",
  ],
  results: [
    "The main result, Theorem 1, says: fix any η > 1 and any target failure probability ε > 0. If the physical error rate is below a threshold that depends on η and the circuit has enough logical qubits, then a circuit with k logical qubits and polynomially many locations can be simulated using at most ηk/R physical qubits, with an output distribution within ε of the ideal one. Since R can be chosen close to 1 by picking high-rate codes, the overhead can in principle approach 1.",
    "Supporting results in Section 4 give decoders for LDPC codes. Theorem 3 shows that, with perfect syndromes and error rate p below p₀ = (2ze)⁻², where z = (r − 1)c, decoding to the lowest-weight error leaves a logical failure probability proportional to n(p/p₀)^(d/2). Theorem 4 extends this to noisy syndrome measurement repeated d times. Neither decoder is claimed to be efficient; it may take exponential classical time, which the model allows.",
    "Gottesman is direct about the thresholds that fall out of the proof. Equations 16 and 17 give p₀ = (2z′e)⁻⁴ and p₁ = p₂ = (192z′⁵e⁶)⁻², with z′ = (r + 1)c; for checks of weight 6 with each qubit in 3 checks, a choice made for this page, these come to about 5.9 × 10⁻⁹ and 1.0 × 10⁻²³. He calls the thresholds implied by the proof “extremely bad”, blames much of that on approximations made to keep the proof simple, and says there is no reason to believe the real threshold is much worse than for other protocols.",
    "Section 8 treats time. Because gates are mostly applied one at a time and syndrome rounds are repeated d times, the protocol is slow. If at most k^γ gates run at once, the time overhead is about k^(1 − γ). Gottesman also shows that, in the same model, time overhead can be made a small constant, a factor of about 4, by using concatenated 7-qubit codes, but then the space overhead goes back to polylog(k/ε). Whether both can be constant at once is left open.",
  ],
  limitations: [
    "The result is asymptotic. Gottesman writes that it is “primarily an asymptotic result” and that lower-order terms may matter a great deal for small computations. The theorem gives no number of physical qubits for any particular algorithm or device.",
    "The classical-computation assumption is strong. The decoder is allowed to take exponential time, and classical processing is assumed instant and error-free. When the paper appeared, no known code family had all three properties that the theorem needs in practice: bounded check weight, exponential error suppression and an efficient decoder. The paper lists hypergraph product codes (good distance, no efficient decoder known then) and hyperbolic surface codes (efficient decoders, only polynomial suppression) as partial candidates.",
    "Long-range gates are essential. LDPC codes with constant rate and growing distance cannot be laid out with only nearest-neighbour checks on a flat chip, so the scheme assumes any pair of qubits can interact. In his conclusion Gottesman raises geometric locality as an open issue, suggesting that other routes to efficient fault tolerance might work under geometric constraints.",
    "The time cost is high. Sequential gates and repeated syndrome rounds give a time overhead that grows polynomially with the size of the computation, a point later papers made central. The thresholds from the proof are far below any physical error rate. Finally, Tamiya, Koashi and Yamasaki argued in 2024 that existing analyses of the qLDPC constant-space protocol had left a gap in how per-block error suppression combines with the rest of the circuit, which they closed; the overall conclusion stands, but the original proof was not the last word.",
  ],
  legacy: [
    "The first job after the paper was to find codes that meet its conditions with an efficient decoder. Fawzi, Grospellier and Leverrier did this in 2018 with quantum expander codes, hypergraph products of classical expander codes, decoded by a small-set-flip algorithm that tolerates noisy syndromes from a single measurement round and can run in logarithmic depth. Their paper (FOCS 2018) states that the overhead can be made arbitrarily close to 1 as the error rate falls. Its threshold from the proof, estimated at around 10⁻⁵⁸ in the authors’ 2021 Communications of the ACM version, is again far from practical.",
    "The second job was time. Yamasaki and Koashi (preprint 2022) reached constant space with quasi-polylogarithmic time overhead using concatenated quantum Hamming codes instead of one large LDPC code. In November 2024 two groups went further: Tamiya, Koashi and Yamasaki combined qLDPC codes with concatenated Steane codes for polylogarithmic time overhead, and Nguyen and Pattison used quantum locally testable codes to reach constant space with roughly logarithmic time overhead.",
    "On the hardware side, the paper is a standard citation for the shift towards high-rate codes. Xu and coauthors proposed in 2023 a scheme for reconfigurable atom arrays, in which atoms are rearranged to carry out the nonlocal syndrome circuits,, and reported in simulation that it beats the surface code with a few hundred physical qubits at a 10⁻³ error rate. Small experiments followed: a 2026 preprint by Tham, Delfosse and coauthors reports a code storing 4 logical qubits in 18 physical qubits on a trapped-ion machine at about breakeven. These are memories, not constant-overhead computers.",
  ],
  keyNumbers: [
    { label: "Main bound (Theorem 1)", value: "At most ηk/R physical qubits for k logical qubits, any η > 1 (Gottesman 2014)" },
    { label: "Standard schemes, as restated in the paper", value: "O(m polylog(mT)) physical qubits for m logical qubits and T gates" },
    { label: "Constants quoted for earlier protocols", value: "“Hundreds or thousands” of physical per logical qubit for the most efficient (Gottesman 2014, introduction)" },
    { label: "Decoder bound (Theorem 3)", value: "Logical failure ∝ n(p/p₀)^(d/2), with p₀ = (2ze)⁻² and z = (r − 1)c" },
    { label: "Proof thresholds for r = 6, c = 3", value: "p₀ ≈ 5.9 × 10⁻⁹, p₁ = p₂ ≈ 1.0 × 10⁻²³ (from Eqs. 16–17, computed for this page)" },
    { label: "Hypergraph product rate", value: "R = R_c²/[1 + (1 − R_c)²]; R_c = 0.9 gives R ≈ 0.80, overhead ≈ 1.25 (formula from the paper, numbers computed for this page)" },
    { label: "Time overhead regimes (Section 8)", value: "Constant space with time ≈ k^(1 − γ), or constant time (factor ≈ 4) with space polylog(k/ε)" },
    { label: "Fawzi–Grospellier–Leverrier proven threshold", value: "About 10⁻⁵⁸ (authors’ CACM version, 2021)" },
    { label: "Journal", value: "Quantum Inf. Comput. 14(15–16), 1338–1371, November 2014" },
  ],
  howToRead: [
    "Read Sections 1 and 3 first. The introduction sets out the overhead question and the comparison with classical fault tolerance, and Section 3 states Theorem 1 with its four conditions on the code family. Then read Section 9, the conclusion, which lists the assumptions the result depends on and the open problems. Section 2 is short and worth reading closely, because every later claim depends on its list of seven assumptions.",
    "Sections 4 to 7 are the proof. Section 4 (decoding LDPC codes under local stochastic noise) uses percolation-style counting of connected error clusters on the code’s adjacency graph; Section 5 covers cat-state syndrome measurement and the one-in-s scheduling; Section 6 covers teleported gates and ancilla preparation (Figure 3 shows the concatenated ancilla circuit); Section 7 adds everything up in Equation 37. You need stabilizer codes, the CSS construction, the idea of a code family [[nᵢ, kᵢ, dᵢ]] and the local stochastic noise model.",
    "Section 8 on circuit depth is where the time cost is discussed and is the best bridge to the later papers by Yamasaki, Koashi, Tamiya, Nguyen and Pattison. Skip the explicit threshold constants on a first reading; the author himself calls them “extremely bad” and attributes much of that to simplifying approximations.",
  ],
  faq: [
    {
      q: "What does “constant overhead” mean in this paper?",
      a: "Overhead is the number of physical qubits in use at once divided by the number of logical qubits in the ideal circuit. Constant means this ratio stays below a fixed number, ηk/R divided by k, as the circuit gets larger, instead of growing like a power of log of the circuit size.",
    },
    {
      q: "Does the paper mean a quantum computer needs only a few physical qubits per logical qubit?",
      a: "Only in the limit of very large computations, in a model with long-range gates and free classical computing, and at error rates below a threshold the proof puts far below today’s hardware. The paper gives no qubit count for any real algorithm.",
    },
    {
      q: "What is the catch?",
      a: "Time and assumptions. Gates run largely one after another, so the time overhead grows polynomially; the decoder may take exponential classical time; and every qubit must be able to interact with any other.",
    },
    {
      q: "Which codes satisfy the conditions?",
      a: "When the paper appeared, no family satisfied all of them with an efficient decoder. Fawzi, Grospellier and Leverrier showed in 2018 that quantum expander codes with their small-set-flip decoder do.",
    },
    {
      q: "Why can’t the surface code give constant overhead?",
      a: "A surface-code patch encodes a fixed number of logical qubits, and its distance must grow with the computation, so each logical qubit needs more and more physical qubits. Constant overhead needs codes whose rate stays fixed as the distance grows.",
    },
    {
      q: "Has constant-overhead fault tolerance been demonstrated?",
      a: "No. Experiments have stored a few logical qubits in high-rate codes, for example 4 logical qubits in 18 physical qubits on trapped ions in a 2026 preprint, but a constant-overhead computer is a statement about very large machines.",
    },
    {
      q: "How did later work improve on it?",
      a: "Later protocols kept constant space while cutting time overhead: quasi-polylogarithmic (Yamasaki and Koashi, preprint 2022), polylogarithmic (Tamiya, Koashi and Yamasaki, 2024) and roughly logarithmic (Nguyen and Pattison, 2024).",
    },
  ],
  relatedAlgorithms: ["quantum-error-correction-codes", "quantum-belief-propagation", "quantum-teleportation-protocol"],
  relatedHardware: [],
  relatedTerms: ["qldpc-code", "threshold-theorem", "fault-tolerance", "concatenated-code", "gate-teleportation"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "qldpc-codes", title: "qLDPC Codes" },
    { slug: "path-to-fault-tolerance", title: "The Path to Fault Tolerance" },
    { slug: "fault-tolerant-resource-estimate-worked", title: "A Fault-Tolerant Resource Estimate, Worked" },
  ],
  relatedPapers: [
    "aharonov-ben-or-fault-tolerant-constant-error-1997",
    "tillich-zemor-hypergraph-product-codes-2014",
    "panteleev-kalachev-good-qldpc-codes-2022",
    "bravyi-high-threshold-low-overhead-memory-2024",
    "breuckmann-eberhardt-qldpc-review-2021",
  ],
};
