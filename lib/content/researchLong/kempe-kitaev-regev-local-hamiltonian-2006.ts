import type { ResearchLong } from "../researchTypes";

export const kempeKitaevRegevLocalHamiltonian2006Long: ResearchLong = {
  background: [
    "Classical complexity theory has a famous anchor: the Cook–Levin theorem, which says that deciding whether a Boolean formula can be satisfied is NP-complete. Every problem whose yes-answers have short, checkable certificates reduces to it. Kitaev found a quantum counterpart. The class is QMA (Quantum Merlin–Arthur): problems for which a yes-answer can be proved by handing an efficient quantum verifier a quantum state of polynomially many qubits, so that the verifier accepts with high probability on yes-instances and rejects every offered state with high probability on no-instances. The complete problem is about energy.",
    "A Hamiltonian is the matrix that gives a quantum system’s energy, and its smallest eigenvalue is the ground-state energy. A k-local Hamiltonian on n qubits is a sum H = H₁ + … + H_r of polynomially many Hermitian terms, each acting on at most k qubits. In the k-local Hamiltonian problem, as Kempe, Kitaev and Regev define it (their Definition 3), one is promised that the smallest eigenvalue is either at most a or greater than b, for constants a < b, with each term’s norm and entries polynomially bounded, and must decide which. A witness for a yes-instance is simply a low-energy state, and a quantum verifier can estimate its energy by measuring random terms.",
    "Kitaev proved that this problem is QMA-complete for 5-local terms; the paper cites the result from Kitaev, Shen and Vyalyi’s 2002 textbook. In February 2003 Kempe and Regev brought the locality down to 3. Two facts boxed in the remaining case. The 1-local problem is in P, because a sum of single-qubit terms is minimised qubit by qubit. And the 2-local problem is at least NP-hard, because MAX-2-SAT, which is NP-complete, can be written as a 2-local diagonal Hamiltonian. Whether 2-local was as hard as all of QMA was open.",
    "The question was not only a matter of tidiness. Physical interactions are mostly between pairs of particles, so a result for k = 2 says something about Hamiltonians physicists actually write down. It also mattered for adiabatic quantum computing, where a computation is encoded in the ground state of a slowly changing Hamiltonian: Aharonov and co-authors had shown in 2004 that adiabatic computation with 3-local Hamiltonians is as powerful as the circuit model, and an analogous 2-local result on qubits was missing.",
  ],
  whatTheyDid: [
    "The arXiv preprint was posted on 24 June 2004, presented at FSTTCS 2004 and published in SIAM Journal on Computing in 2006; the journal received it on 20 July 2004 and accepted it on 23 June 2005. The full text (read from the arXiv PDF for this page) has eight sections: introduction, preliminaries, a projection lemma, a rederivation of Kitaev’s construction, the 2-local construction, the perturbation-theory proof, 2-local adiabatic computation and a conclusion.",
    "Section 3 proves the projection lemma (Lemma 1). Suppose H = H₁ + H₂ where H₂ has a zero-energy subspace S and every state orthogonal to S costs at least J under H₂, with J > 2‖H₁‖. Then the ground energy of H lies between λ(H₁ restricted to S) − ‖H₁‖²/(J − 2‖H₁‖) and λ(H₁ restricted to S). Choosing J ≥ 8‖H₁‖² + 2‖H₁‖ keeps the loss below 1/8. In words: a large enough penalty term can force the low-energy states into a chosen subspace, and the price is a small, controlled energy error.",
    "Section 4 reworks Kitaev’s construction. A verifier circuit with T gates is turned into a Hamiltonian whose terms check the input, the output and each step of the computation, with a clock register recording the step. The low-energy states are history states, superpositions over t of the computation’s state after t gates tensored with the clock state |t⟩. Using the projection lemma, the authors get ground energy below ε for yes-instances and above 3/4 − ε for no-instances.",
    "Section 5 is the first proof for 2-local. It uses a unary clock (time t is written as t ones followed by zeros on T clock qubits), which lets two-qubit terms |01⟩⟨01| detect illegal clock patterns. Once the clock is forced to be legal, flipping the single clock qubit t moves time from t − 1 to t, so a one-qubit gate U_t can be checked by terms U_t ⊗ |1⟩⟨0| that touch one computation qubit and one clock qubit. The hard case is the two-qubit gate. They restrict the circuit to one-qubit gates and the controlled-phase gate, which flips the sign of |11⟩, and surround each controlled-phase gate with Z gates on both qubits. With every gate in this block diagonal in the standard basis, the check for that stretch of the circuit splits into terms pairing one gate qubit with one clock qubit, weighted by single-qubit projectors, and terms acting on clock qubits alone. The projection lemma is applied four times, giving yes-energy below ε and no-energy above 1/2 − ε.",
    "Section 6 is the second proof. Starting from the 3-local construction, it replaces each three-body term with a gadget: three new mediator qubits held in the subspace spanned by |000⟩ and |111⟩ by a strong two-body penalty of size Δ = δ⁻³, plus weaker couplings between each system operator and one mediator. Third-order perturbation theory, phrased through a self-energy operator Σ(z), shows that the low-energy spectrum reproduces the three-body term. Section 7 applies the same gadget along a time-dependent path to get 2-local adiabatic computation on qubits.",
  ],
  results: [
    "The headline statement is Theorem 1: 2-LOCAL HAMILTONIAN is QMA-complete. Membership in QMA follows from Kitaev’s original argument. Hardness means that any QMA verifier circuit can be converted in polynomial time into a 2-local Hamiltonian on qubits whose ground energy is low if some proof is accepted with high probability and high if every proof is rejected with high probability.",
    "The two proofs give different things. The linear algebra proof keeps a constant promise gap after rescaling: with verifier error ε, the ground energy is below ε or above 1/2 − ε, the 1/2 being four losses of 1/8 from four applications of the projection lemma. The perturbative proof gives a general tool: Theorem 3 says that if an unperturbed Hamiltonian has a spectral gap Δ and the perturbation V satisfies ‖V‖ < Δ/2, then the low part of the spectrum of H + V is ε-close to that of an effective Hamiltonian whenever the self-energy is ε-close to it on the relevant energy window.",
    "Applied to the three-qubit gadget, Section 6.2 finds the effective Hamiltonian Y ⊗ I − 6B₁B₂B₃ ⊗ σˣ_eff + O(δ), where Y is the 2-local part of the target, the B_i are positive semidefinite operators on three different system qubits, and σˣ_eff flips the mediators between |000⟩ and |111⟩. The factor 6 counts the 3! orders in which the three mediators can be flipped. Its lowest eigenvalue equals the lowest eigenvalue of the target term Y − 6B₁B₂B₃. To reduce a whole 3-local Hamiltonian, Lemma 8 rewrites it with M = O(n³) three-body pieces, and all of them are replaced at once on n + 3M qubits; the authors note that replacing them one after another would blow up the norms.",
    "Theorem 5 states that any quantum computation can be efficiently simulated by adiabatic evolution with 2-local Hamiltonians on qubits, with norms, derivatives and spectral gap all polynomially bounded. The paper notes that Aharonov and co-authors had already obtained 2-local adiabatic universality with six-state particles on a 2D grid, a different setting from qubits.",
  ],
  limitations: [
    "QMA-completeness is a worst-case statement. It says that some 2-local Hamiltonians encode hard verifier circuits, not that a given molecule or magnet is hard. The Hamiltonians produced by the reduction are highly structured and have terms of very different strengths, which are rarely seen in nature.",
    "The promise gap is small relative to the energy scale. Definition 3 fixes constant thresholds a < b but allows term norms to grow polynomially with n, and the reduction uses penalty weights with J_in ≪ J₂ ≪ J₁ ≪ J_clock ≤ poly(N). After dividing by the total norm, the distinction to be made is inverse polynomial. Nothing in the paper says that estimating ground energies to constant relative accuracy is hard; that harder-to-prove statement is not addressed here.",
    "The gadget is a proof device, not a recipe for hardware. The mediator penalty Δ = δ⁻³ must dwarf every other energy, and the error shrinks only in proportion to δ. In the six-qubit example computed for this page, an accuracy of about 0.0008 needs Δ = 10⁶ while the target term has energy scale near 1. The number of mediator qubits also grows with the number of three-body terms, at three per term.",
    "The paper places no geometric restriction on which pairs interact; any two qubits may be coupled. It also leaves open whether QMA equals QCMA (quantum verification with a classical proof), and whether a 2-local or 3-local construction can keep each individual term close to its own minimum, a property it attributes to Kitaev’s 5-local construction and a 4-local variant.",
  ],
  legacy: [
    "Geometry came first. Oliveira and Terhal posted on 7 April 2005 a proof that the 2-local problem stays QMA-complete when the two-qubit interactions sit on a two-dimensional square lattice, using new perturbation gadgets with mediator qubits; as a side result they showed that 2-local adiabatic computation on a square lattice is equivalent to the circuit model. Aharonov, Gottesman, Irani and Kempe then showed in 2007 that even a one-dimensional chain is QMA-complete if each particle has 12 states, and that 9 states per particle suffice for universal adiabatic computation.",
    "The gadget idea grew into a field of its own. Jordan and Farhi’s 2008 paper, which describes the Kempe–Kitaev–Regev three-body gadget as widely used, builds an arbitrary k-body effective interaction from two-body terms at order k of perturbation theory. Bravyi, DiVincenzo, Loss and Terhal (2008) used the Schrieffer–Wolff transformation to simulate a bounded-strength k-local Hamiltonian with two-body interactions whose strengths do not depend on n, at the price of an energy error growing at most linearly in n. Cao, Babbush, Biamonte and Kais (2015) reduced the resource scaling of the subdivision, 3-to-2-body and k-body gadgets.",
    "The question “which 2-local qubit Hamiltonians are hard?” was answered in detail by Cubitt and Montanaro. Their classification, revised in 2016, says that for any fixed set of 2-local qubit interactions the ground energy problem is in P, NP-complete, equivalent to the transverse-field Ising model (StoqMA-complete, by Bravyi and Hastings), or QMA-complete, and it gave the first QMA-completeness proofs for the Heisenberg and XY interactions without one-qubit terms.",
    "On hardware, the motivation for gadgets, that devices offer only two-body couplings, has met a direct engineering answer. Menke and colleagues reported in 2022 a coupler that gives three flux qubits a tunable three-body interaction of up to −6.5 MHz that can be switched off. Survey articles such as Gharibian, Huang, Landau and Shin’s Quantum Hamiltonian Complexity now present the 2-local result as part of the field’s foundations.",
  ],
  keyNumbers: [
    { label: "Smallest QMA-complete locality before this paper", value: "k = 3 (Kempe and Regev, 2003); Kitaev’s original result was k = 5" },
    { label: "Locality proved QMA-complete here", value: "k = 2 on qubits (Theorem 1); 1-local is in P" },
    { label: "Energy lost per use of the projection lemma", value: "At most 1/8, when J ≥ 8‖H₁‖² + 2‖H₁‖ (Lemma 1)" },
    { label: "Promise gap of the linear algebra proof", value: "Below ε (yes) versus above 1/2 − ε (no), after four uses of the lemma (Lemma 3)" },
    { label: "Gadget penalty strength", value: "Δ = δ⁻³ on three mediator qubits, perturbation norm O(δ⁻²), error O(δ) (Section 6.2)" },
    { label: "Mediator qubits for a full reduction", value: "3M extra qubits for M = O(n³) three-body terms (Section 6.3)" },
    { label: "Six-qubit gadget example", value: "Ground energy −1.24695 against the target −1.24614 at δ = 0.01, Δ = 10⁶ (computed for this page)" },
    { label: "Journal timeline", value: "Received 20 July 2004, accepted 23 June 2005, published March 2006, pages 1070–1097 (Caltech record)" },
  ],
  howToRead: [
    "Read the introduction and Section 3 first. The projection lemma has a one-page proof and is the main tool of the linear algebra route; the numerical example on this page shows how the bound behaves. Then read Section 6.2, the three-qubit gadget, which is short once you accept the self-energy expansion in Section 6.1. Sections 4 and 5 are the most detailed; read Section 4 for the history-state idea before attempting the controlled-phase parity trick in Section 5.",
    "Notation to know: λ(H) is the smallest eigenvalue, H|_S is H restricted to a subspace S, and ‖·‖ is the operator norm. In Section 6, H₋ and H₊ are the blocks of the unperturbed Hamiltonian below and above the gap, G(z) = (z − H)⁻¹ is a resolvent and Σ₋(z) is the self-energy. Familiarity with QMA as a promise class and with Kitaev’s history states helps; the site’s Quantum Complexity Theory lesson and the QMA dictionary entry cover both.",
    "The paper has no experimental figures. The key displays are the two Hamiltonians H and V of the gadget in Section 6.2 and the expansion of Σ₋(z) to third order; working through the six orderings of B₁B₂B₃ by hand is the quickest way to see where the coefficient 6 comes from.",
  ],
  faq: [
    {
      q: "What does it mean that the 2-local Hamiltonian problem is QMA-complete?",
      a: "It is in QMA, since a low-energy state is a proof a quantum verifier can check, and every QMA problem reduces to it in polynomial time. So an efficient algorithm for it, classical or quantum, would give an efficient algorithm for every problem with quantum-checkable proofs, which is not expected.",
    },
    {
      q: "Why was 2-local harder to prove than 3-local?",
      a: "In Kitaev-style constructions, checking that a two-qubit gate was applied between clock times t − 1 and t naturally needs a term touching the two computation qubits and at least one clock qubit, which is three bodies. The paper avoids this either with a parity trick for controlled-phase gates (first proof) or by simulating three-body terms with mediator qubits (second proof).",
    },
    {
      q: "Wasn’t the 2-local problem already known to be hard?",
      a: "It was known to be NP-hard, because MAX-2-SAT, an NP-complete problem, is a special case written with diagonal two-qubit terms. The open question was whether it is as hard as all of QMA, which is believed to be strictly larger than NP.",
    },
    {
      q: "What is a perturbative gadget?",
      a: "A small set of extra qubits with a very strong two-body penalty, plus weaker couplings to the system, chosen so that the low-energy behaviour mimics an interaction the hardware cannot provide directly. Here three mediators in the span of |000⟩ and |111⟩ reproduce a three-body term at third order in perturbation theory.",
    },
    {
      q: "Does this mean quantum computers cannot find ground states of molecules?",
      a: "No. The theorem is about the hardest instances, built from verifier circuits, at inverse-polynomial relative accuracy. Specific molecules may have structure that makes them easier. It does mean that a method claiming efficient ground energies for every two-body qubit Hamiltonian would contradict a widely believed conjecture.",
    },
    {
      q: "Did the paper prove hardness on a 2D lattice?",
      a: "No. Any pair of qubits may interact in its construction. Oliveira and Terhal proved QMA-completeness for nearest-neighbour two-qubit interactions on a 2D square lattice in 2005, and Aharonov, Gottesman, Irani and Kempe treated 1D chains with 12-state particles in 2007.",
    },
    {
      q: "What does the adiabatic part of the paper add?",
      a: "Theorem 5 says that adiabatic evolution with 2-local Hamiltonians on qubits can simulate any quantum circuit efficiently. The authors get it by applying their gadget to the 3-local adiabatic construction of Aharonov and co-authors, keeping norms, derivatives and the spectral gap polynomially bounded.",
    },
  ],
  relatedAlgorithms: ["adiabatic-quantum-computation", "quantum-max-cut", "quantum-annealing", "vqe"],
  relatedHardware: [],
  relatedTerms: ["qma", "hamiltonian", "ground-state", "np-complete", "adiabatic-theorem"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "adiabatic-quantum-computing", title: "Adiabatic Quantum Computing" },
    { slug: "annealing-versus-gate-models", title: "Annealing versus Gate Models" },
  ],
  relatedPapers: [
    "aharonov-adiabatic-equivalent-circuit-2007",
    "bernstein-vazirani-quantum-complexity-theory-1997",
    "farhi-adiabatic-evolution-2000",
    "mahadev-classical-verification-2018",
    "aaronson-postselection-pp-2005",
  ],
};
