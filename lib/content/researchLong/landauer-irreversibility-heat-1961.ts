import type { ResearchLong } from "../researchTypes";

export const landauerIrreversibilityHeat1961Long: ResearchLong = {
  background: [
    "By 1961 computers were built from transistors, magnetic cores and vacuum tubes, and every one of them got warm. An obvious question followed: is some of that heat unavoidable, fixed by physics rather than by how good the engineers are? Charles Bennett, looking back in his 2003 notes on Landauer’s principle, describes the informal belief of the time as an intrinsic cost of order kT per elementary act of information processing, where k is Boltzmann’s constant and T the absolute temperature. Nobody had shown where such a cost would come from, or which steps of a computation would have to pay it.",
    "The question had an older relative. Maxwell’s demon, the imagined being that sorts fast and slow gas molecules without doing work, seemed to break the second law of thermodynamics. Leo Szilard reduced it in 1929 to a single molecule in a box, and the popular answer that grew up afterwards, which Bennett credits to Dennis Gabor and Léon Brillouin, was that the demon pays when it measures: acquiring each bit of information was supposed to cost at least as much entropy as the demon could exploit. It was a claim about measurement, not about the logic of computing.",
    "Some numbers help. Boltzmann’s constant is fixed in the SI at exactly 1.380649 × 10⁻²³ J/K, so at room temperature, 300 K, kT is 4.14 × 10⁻²¹ J (computed for this page). Entropy in statistical physics counts the number W of microscopic arrangements compatible with what is known, through S = k ln W. A bit that is equally likely to be 0 or 1 has twice as many possibilities as a bit known to be 0, so the entropy difference is k ln 2, and the matching heat at temperature T is kT ln 2, about 2.87 × 10⁻²¹ J at 300 K (computed for this page). That is the scale Landauer was working at, far below anything a 1961 circuit dissipated.",
    "Landauer was a physicist at IBM, and he published in IBM’s own research journal. Bennett describes his aim in a phrase: he attempted to apply thermodynamic reasoning to digital computers. The open problem was to say which feature of a computation, if any, is tied to the second law, separate from costs that better hardware could remove.",
  ],
  whatTheyDid: [
    "Landauer treated a computer’s logical operations as maps between discrete sets of logical states. Owen Maroney’s Stanford Encyclopedia of Philosophy entry summarises the key definition: an operation is logically reversible if the input state can be uniquely identified from the output state. NOT passes this test, since each output has exactly one input. AND fails it: an output of 0 could have come from 00, 01 or 10. Resetting a bit to 0 whatever it held, which Maroney describes as the most basic irreversible operation in Landauer’s account, maps two states onto one.",
    "He then connected logic to physics. Bennett’s notes describe the move: some of a computer’s degrees of freedom carry the logical state, the information-bearing degrees of freedom, and they are robust enough that the logical state evolves deterministically despite thermal jiggling in everything else. The full system obeys reversible microscopic laws, which conserve fine-grained entropy. So when two or more logical states have a single logical successor, the entropy lost from the information-bearing part must reappear in the other degrees of freedom and the environment. Bennett adds that Landauer saw this entropy usually arriving as energy converted to heat, but noted it could also be exported in other ways, for example by randomising configurational degrees of freedom in the surroundings.",
    "From this came the quantitative claim, stated in the abstract as a minimum heat generation per machine cycle, typically of the order of kT for each irreversible function. The modern form for one erased random bit is kT ln 2, the heat that matches an entropy change of k ln 2. The abstract also gives the heat a purpose. Dissipation standardizes signals: after a reset, the device sits in a standard state that carries no trace of how it got there, and that independence from logical history is exactly what costs entropy.",
    "The second part of the paper, according to its abstract, examines two simple but representative models of bistable devices in more detail. Their switching kinetics are used to relate the speed of switching to the energy dissipated, and to estimate the errors that thermal fluctuations induce. Landauer also considered the obvious escape route of making irreversible functions reversible by keeping extra outputs. Michael Frank’s 2018 survey says Landauer saw that irreversible operations can be embedded in reversible ones, but believed that setting the extra information aside only postponed the eventual erasure.",
  ],
  results: [
    "The central result is a location rather than a number: the unavoidable heat of computing sits in the logically irreversible steps and nowhere else. John Norton’s 2019 essay, a critical one, summarises the claim as a minimum heat fixed by the logic of the computation, the same regardless of hardware or implementation.",
    "The order of magnitude follows from counting. For a single random bit reset to 0, the information-bearing entropy falls by k ln 2 and the minimum heat is kT ln 2, 2.87 × 10⁻²¹ J or 0.0179 eV at 300 K (computed for this page). For an AND gate fed uniformly random inputs, the output distribution has entropy 0.811 bits, so 1.19 bits are lost and the floor is 1.19 × kT ln 2 = 0.82 kT (computed for this page). Both fit the abstract’s phrase “of the order of kT”.",
    "Operations that are one-to-one, such as NOT, or copying a bit onto a register known to be blank, merge no states. They carry no minimum from this argument; their cost depends on how fast and how reliably they are run, which is what the bistable-device models address. Bennett’s notes state the converse that later became part of the principle: any logically reversible transformation can, in principle, be carried out in a thermodynamically reversible way.",
    "Two conclusions of the paper did not survive. Maroney’s entry reports that Landauer regarded logical irreversibility as essential to useful computation, and that he did not settle whether measurement itself must be irreversible, questioning instead whether earlier authors had defined measurement well enough. Bennett showed in 1973 that irreversibility can be avoided in general computation, and argued in 1982 that measurement can be reversible, moving the demon’s cost to erasure.",
  ],
  limitations: [
    "The argument is not a proof from first principles independent of thermodynamics. Maroney’s entry records John Earman and John Norton’s dilemma of 1998 and 1999: either the principle is derived from the second law, in which case it adds nothing to exorcising Maxwell’s demon, or it is an independent axiom, in which case it needs its own justification. Bennett’s notes concede that in one sense the principle is a “trivial and obvious restatement of the Second Law”, while arguing that it still says where the second law bites in a computer.",
    "Maroney also notes that Landauer’s early reasoning identified Shannon information with thermodynamic entropy and took the Gibbsian framework of statistical mechanics for granted. Norton argued in 2005 that Gibbs entropy computed over regions the system cannot move between has nothing to do with thermodynamic entropy, and Shenker, and later Hemmo and Shenker, argued that the model of the environment leaves out degrees of freedom that could absorb the change.",
    "The paper was wrong about necessity. Its view that logically irreversible steps are essential, and Frank’s account of Landauer’s belief that saving extra information only postpones erasure, were overturned by Bennett’s 1973 construction, which computes, copies the answer and then runs backwards to remove the stored history. The bound applies to what is finally discarded, not to every gate that looks irreversible on paper.",
    "Finally, kT ln 2 is a quasi-static limit for random data. Bennett points out that erasing data whose value is already known is a different process, thermodynamically irreversible in another way, and the 2025 review by Chattopadhyay, Misra, Pandit and Paul tabulates that erasure at finite speed always costs more than the bound. The paper itself contains no measurement; the first direct test came 51 years later.",
  ],
  legacy: [
    "Landauer’s IBM colleague Charles Bennett built the next two steps on this paper: logically reversible computation in 1973, and in 1982 the argument that a demon can measure reversibly but must pay when it resets its memory. Bennett’s 2003 notes state the combined result as Landauer’s principle: any logically irreversible manipulation of information, such as erasing a bit or merging two computation paths, must be accompanied by a corresponding entropy increase.",
    "Testing it took half a century because the energies are tiny. Bérut and colleagues reported in Nature in 2012 (volume 483, pages 187–189) a one-bit memory made from a colloidal bead in a double-well optical trap; their fuller 2015 paper reports a fitted long-cycle heat of 0.72 kT against ln 2 ≈ 0.693. Jun, Gavrilov and Bechhoefer at Simon Fraser University reported 0.71 ± 0.03 kT in a feedback trap in 2014, and Hong, Lambson, Dhuey and Bokor reported (1.0 ± 0.22) kT for nanomagnet bits at 300 K in 2016. The 2025 review lists further tests with a trapped calcium ion, nuclear spins, superconducting flux logic and an Fe₈ molecular magnet.",
    "Theory moved on as well. Maroney’s 2009 generalisation bounds heat by the change in entropy of the logical states, ⟨ΔQ⟩ ≥ −TΔS, which covers biased bits and indeterministic operations, and he argues that every logical operation can in principle be done thermodynamically reversibly. The 2025 review covers a quantum version associated with Reeb and Wolf and finite-time corrections.",
    "For quantum computing the paper matters twice. Quantum gates are unitary and reversible by construction, which is why the Reversible Computation lesson and the Quantum Arithmetic Adders page spend so much effort on compute, copy and uncompute. And quantum processors still erase: resetting ancilla qubits is an erasure, and the 2025 review states that perfect cooling and perfect erasure are fundamentally equivalent.",
  ],
  keyNumbers: [
    { label: "Publication", value: "IBM Journal of Research and Development 5(3), 183–191, dated 1 July 1961 (Scilit record)" },
    { label: "Minimum heat per irreversible function (abstract)", value: "Of the order of kT per machine cycle" },
    { label: "kT ln 2 at 300 K", value: "2.87 × 10⁻²¹ J = 0.0179 eV (computed for this page from the exact SI value of k)" },
    { label: "Information lost by AND on random inputs", value: "1.19 bits, so a floor of 0.82 kT (computed for this page)" },
    { label: "Adding two random 32-bit numbers, keeping only the sum", value: "31.28 bits lost, at least 9.0 × 10⁻²⁰ J at 300 K (computed for this page)" },
    { label: "Bérut, Petrosyan, Ciliberto (2015), free fit of long-cycle heat", value: "0.72 kT, against ln 2 ≈ 0.693 kT; finite-time constant B = 8.15 kT·s" },
    { label: "Jun, Gavrilov, Bechhoefer (2014), asymptotic erasure work", value: "0.71 ± 0.03 kT; no-erasure control 0.05 ± 0.03 kT" },
    { label: "Hong, Lambson, Dhuey, Bokor (2016), nanomagnet erasure at 300 K", value: "(4.2 ± 0.9) zJ = (1.0 ± 0.22) kT, against a quoted limit of about 2.8 zJ" },
  ],
  howToRead: [
    "The paper has two layers, and the abstract says so. The first is a general argument that links logical irreversibility to heat; the second is a more detailed study of two bistable device models, their switching speed and their thermal error rates. Read the general argument first, with one question in mind: which steps merge states? The device models then show why the cost of one-to-one operations depends on speed and reliability.",
    "Little notation is needed: Boltzmann’s constant k, absolute temperature T, entropy as k times the logarithm of a number of states, and the idea of a truth table. Keep apart the two meanings of irreversible. Logical irreversibility is a property of a function, many inputs to one output. Thermodynamic irreversibility is a property of a physical process, total entropy rising. The whole paper is the claim that the first forces the second, and most later disputes are about exactly that link.",
    "Bennett’s notes say the paper is reprinted in Leff and Rex’s collection Maxwell’s Demon (pages 188–196 in the first edition and 148–156 in the second), which is an easier place to find it than the 1961 journal. Read Bennett’s notes alongside it for the modern statement and the replies to critics. This page’s description of the paper’s inner sections relies on the abstract and on the accounts by Bennett, Maroney and Frank, each named where it is used.",
  ],
  faq: [
    {
      q: "What is Landauer’s principle in one sentence?",
      a: "Any step that merges distinct logical states, such as erasing a random bit, must raise the entropy of the surroundings by at least k ln 2 per bit lost, which at temperature T means at least kT ln 2 of heat; steps that can be undone have no such floor.",
    },
    {
      q: "Does every computer operation have to cost kT ln 2?",
      a: "No. Only logically irreversible steps carry the floor, and Bennett showed in 1973 that a computation can be arranged so that it never erases until the end. Landauer’s 1961 abstract spoke of order kT per irreversible function; it did not say every operation must pay.",
    },
    {
      q: "How much energy is kT ln 2?",
      a: "At 300 K it is 2.87 × 10⁻²¹ J, or 0.0179 eV (computed for this page). Erasing a bit that is 90% likely to be 0 needs only 0.469 times that, because the bit holds less than one bit of uncertainty (computed for this page from the entropy of the bit).",
    },
    {
      q: "Has Landauer’s principle been confirmed experimentally?",
      a: "Yes, for slow erasure. Bérut and colleagues reported the first direct test in Nature in 2012; Jun, Gavrilov and Bechhoefer measured 0.71 ± 0.03 kT in 2014 against ln 2 ≈ 0.693; Hong and colleagues measured (1.0 ± 0.22) kT in nanomagnets in 2016. Faster cycles cost more in every case.",
    },
    {
      q: "Did Landauer invent reversible computing?",
      a: "He raised the possibility but did not believe in it. Frank’s 2018 survey says Landauer saw that irreversible operations can be embedded in reversible ones, but thought the saved information would eventually have to be erased anyway. Bennett’s 1973 paper showed how to uncompute it instead.",
    },
    {
      q: "Why does a 1961 paper about classical computers matter for quantum computing?",
      a: "Quantum gates are unitary, so a quantum circuit is reversible by construction and must uncompute its scratch work. Quantum processors still reset qubits between rounds of error correction, and each reset of an uncertain qubit is an erasure with a Landauer cost paid to whatever bath absorbs it.",
    },
    {
      q: "Is the principle still disputed?",
      a: "Its status is. Earman and Norton argued that it is either a consequence of the second law or an unproven axiom, and Norton has argued that the usual entropy counting is misapplied. Bennett and Maroney defend it and the experiments agree with it, but what it adds to the second law is still debated.",
    },
  ],
  relatedAlgorithms: ["quantum-arithmetic-adders"],
  relatedHardware: [],
  relatedTerms: ["reversible-computing", "toffoli-gate", "uncomputation", "qubit-reset", "fredkin-gate"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "reversible-computation", title: "Reversible Computation" },
    { slug: "toffoli-and-fredkin-gates", title: "Toffoli and Fredkin Gates" },
    { slug: "classical-gates-and-circuits-recap", title: "Classical Gates and Circuits, a Recap" },
  ],
  relatedPapers: ["bennett-logical-reversibility-1973", "benioff-quantum-turing-machine-1980", "feynman-simulating-physics-1982"],
};
