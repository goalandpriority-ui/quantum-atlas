import type { ResearchLong } from "../researchTypes";

export const bravyiHaahLowOverheadDistillation2012Long: ResearchLong = {
  background: [
    "Error-correcting codes such as the surface code make Clifford gates (Hadamard, S, CNOT) cheap and reliable, but Clifford gates alone can be simulated on a classical computer. A fault-tolerant machine therefore needs one more ingredient, usually the T gate, a rotation by π/4 about the Z axis. The standard way to supply it is to prepare the magic state |A⟩ = T|+⟩ and consume it with a short Clifford circuit. Raw magic states are noisy, so they are first cleaned by magic state distillation: many noisy copies go in, fewer better copies come out, and only Clifford operations and Pauli measurements are used.",
    "Bravyi and Kitaev’s 2005 paper (covered in its own summary on this site) gave the protocol everyone used: encode 15 noisy states in the 15-qubit Reed–Muller code, check for errors, and keep one output whose error is third order in the input error. Its weakness is the ratio of inputs to outputs. Each round costs 15 raw states per output and cubes the error, so the number of raw states per output grows like log^γ(1/ε) with γ = log 15/log 3 ≈ 2.46, where ε is the target error. For the very small error rates that long algorithms need, this exponent decides much of the size of a factory.",
    "By 2012 there were a few alternatives. Meier, Eastin and Knill had posted a 10-to-2 protocol based on a four-qubit error-detecting code in April 2012, which Bravyi and Haah describe as the best previously known and assign γ = log₂5 ≈ 2.32. Codes for qudits reached γ = 2. What was missing was a general recipe for codes that output many magic states per round, which is the only way to push the input-to-output ratio down towards a small constant.",
    "Bravyi was then at IBM’s Watson Research Center and Haah at Caltech’s Institute for Quantum Information and Matter. Their preprint was posted on 11 September 2012 and published in Physical Review A later that year. One month later, Cody Jones posted a multilevel distillation scheme, which built directly on their codes.",
  ],
  whatTheyDid: [
    "The paper’s central object is a triorthogonal matrix: a binary matrix G in which every pair of rows and every triple of rows share an even number of 1s. The rows split into k odd-weight rows, which become the logical operators, and the remaining even-weight rows, which become the code’s X-type checks. The authors prove (their Lemma 2) that for such a matrix, applying T to every physical qubit of the encoded state equals preparing k logical magic states followed by a Clifford correction made of controlled-Z and S gates. In words: triorthogonality is exactly the condition that makes a transversal T gate work on all k logical qubits at once.",
    "They then turn each such code into a distillation subroutine. Raw states are first twirled, which turns any noise into a Z error with probability p on each input. The n noisy inputs are used to apply noisy T gates to the code; the checks are measured; any nonzero syndrome causes the whole batch to be discarded; and the k outputs are decoded. The paper writes the acceptance probability and the output error in terms of weight enumerators, the lists of how many check combinations have each Hamming weight, so the whole performance of a code can be read from a few polynomials. Two versions of the circuit are given: one with n extra qubits and n + m − k Pauli measurements, and one in Appendix A with no extra qubits and n − k measurements.",
    "Next comes an explicit family. For every even k, the authors write down a (k + 3) × (3k + 8) triorthogonal matrix G(k) with three check rows. The resulting codes have parameters [[3k + 8, k, 2]]: they detect any single error, accept a batch with probability 1 − (8 + 3k)p + …, and leave each output with error (1 + 3k)p² + …. Their encoding rate k/(3k + 8) tends to 1/3. They also prove a limit on how small such codes can be: a triorthogonal matrix with fewer than three even-weight rows gives distance 1, which is useless.",
    "Finally they consider whole protocols that chain several rounds. A round of a code with distance d (against Z errors) maps error p to about p^d at a cost of n/k inputs per output, so after enough rounds the cost behaves like log^γ(1/ε) with γ = log(n/k)/log d. For G(k) this is log₂((3k + 8)/k), which tends to log₂3 ≈ 1.585. They optimise mixed chains of up to five rounds numerically, starting from raw error 1%, and compare against chains built only from the 15-to-1 and 10-to-2 routines. Section IX adds a method that recasts the search for new triorthogonal matrices as a system of linear equations, which produced a [[49, 1, 5]] code.",
  ],
  results: [
    "The headline comparison is Table I. With raw error p = 0.01 and perfect Clifford operations, the cheapest chain found for a target of 10⁻¹² is 15-24-36 (one 15-to-1 round, then the 80-to-24 and 116-to-36 members of the family) at 187.9 raw states per output; the best chain using only the older routines costs 418.0. That is the two-fold saving claimed in the abstract. At 10⁻³⁰ the numbers are 1301 against 3483, a factor of 2.68. At the loosest targets, 10⁻³ to 10⁻⁵, the new codes do not help at all: the best chains there use only the older routines.",
    "The asymptotic result is the exponent. For the [[3k + 8, k, 2]] family the cost exponent is log₂((3k + 8)/k), and the authors state the large-k limit log₂3 ≈ 1.6 as the paper’s main scaling claim. For the largest member they actually use, k = 40, the exponent is log₂3.2 ≈ 1.68, already well below 2.46 for 15-to-1 and 2.32 for 10-to-2.",
    "Appendix B gives the [[49, 1, 5]] code found by the numerical search. Its check matrix has 13 rows, its output error is 1411p⁵ to leading order, and its threshold is 0.1366, meaning it improves any input with error below about 13.7%. Its check space is triply even, so no Clifford correction is needed. The authors argue from an existing classification that no triply even code of odd length up to 47 reaches distance above 3. Yet the 49-to-1 routine did not appear in any optimal chain of Table I.",
    "The paper also states a conjecture: no distillation protocol can have γ below 1. For protocols built by concatenating triorthogonal codes they give an argument that the cost is at least d^m after m rounds, which is of order log(1/ε). Jones’s multilevel scheme of late 2012 approached this bound, and later work showed that the general conjecture is false.",
  ],
  limitations: [
    "Every number in the paper counts raw magic states under the assumption that Clifford gates and Pauli measurements are perfect. In a real machine these operations run on error-corrected qubits and have their own cost in qubits and time, which can dominate. The authors discuss this briefly: perfect Cliffords are a fair approximation when the cost exponent β of making Clifford operations reliable is below γ, and they note that for the 3D cluster-state scheme of Raussendorf and co-authors β = 3, larger than any γ in the paper, so in that setting the cost of the Clifford operations sets the overall scaling.",
    "The large codes only work on clean inputs. The family’s threshold is about 1/(3k + 1), so the 128-to-40 code with k = 40 needs inputs below roughly 0.8% error before it helps, and in Table I it always follows a 15-to-1 or 10-to-2 first round. The advertised exponent is therefore a statement about deep chains at very small targets, not about a single round on raw states.",
    "The noise model is simple: twirled, independent Z errors of probability p on each input. Correlated errors between outputs are not a problem for the cost counting, but they matter downstream. The k outputs of one batch often fail together, because most undetected error patterns flip several outputs at once, so feeding outputs of one batch into the same next-round batch needs care.",
    "Distance-2 codes detect a single error and miss every pair that cancels in the checks. That is why the family squares the error rather than cubing it, and why many rounds are needed for small targets. The paper does not provide circuit layouts, qubit counts or timing; those came later, in Litinski’s 2019 work and others.",
  ],
  legacy: [
    "Triorthogonal codes became the standard language for distillation codes. Jones (2012) used them inside multilevel distillation, reporting an input count that approaches 2^r + 1 for output error of order ε^(2^r), close to the paper’s conjectured bound. Haah, Hastings, Poulin and Wecker (2017) built protocols whose input count per output tends to the order of error suppression, with constant space overhead.",
    "The γ ≥ 1 conjecture fell in 2017, when Hastings and Haah gave codes with γ < 0.678, though the smallest such code needs about 2^58 qubits. Krishna and Tillich (2018) showed γ can be pushed arbitrarily close to 0 for qudits, and Wills, Hsieh and Yamasaki (2024) reached γ = 0 for qubits by working with 2^10-dimensional qudits made of 10 qubits each.",
    "In practical factory designs the 20-to-4 code (the k = 4 member) is the one that survived. Litinski’s 2019 paper attributes it to Bravyi and Haah and uses it as the second level of factories reaching output errors of 10⁻¹⁰ to 10⁻¹⁵. Since 2024 the competition has shifted: Gidney, Shutty and Jones propose magic state cultivation inside a single surface-code patch and write that further distillation “may never be needed in practice”, a claim based on their simulations that hardware has yet to test.",
  ],
  keyNumbers: [
    { label: "Code family", value: "[[3k + 8, k, 2]] for even k; rate tends to 1/3 (paper)" },
    { label: "Output error per state", value: "(1 + 3k)p² to leading order; 121p² for k = 40 (paper’s formula)" },
    { label: "Acceptance probability", value: "1 − (8 + 3k)p to first order (paper)" },
    { label: "Cost exponent γ", value: "log₂((3k + 8)/k) → log₂3 ≈ 1.585; 15-to-1 has log₃15 ≈ 2.46 (paper)" },
    { label: "Raw states per output at 10⁻¹²", value: "187.9 versus 418.0 for older routines, from 1% raw error (paper, Table I)" },
    { label: "Raw states per output at 10⁻³⁰", value: "1301 versus 3483, a ratio of 2.68 (paper, Table I; ratio computed for this page)" },
    { label: "[[49, 1, 5]] code", value: "Output error 1411p⁵, threshold 0.1366 (paper, Appendix B; both reproduced for this page)" },
    { label: "Undetected two-error patterns in 20-to-4", value: "22, matching Litinski’s 22p² (computed for this page)" },
    { label: "Later best exponent", value: "γ < 0.678 (Hastings and Haah, 2017); γ = 0 (Wills, Hsieh and Yamasaki, 2024)" },
  ],
  howToRead: [
    "Read Section II first: it summarises every result in two pages, defines the cost exponent and states the conjecture. Then read Section III for the definition of a triorthogonal matrix and Lemma 2, which is the reason the whole construction works, and Section VII for the explicit family. Section VIII and Table I hold the numbers most often quoted.",
    "The notation to know is small. G₀ is the set of even-weight check rows, G₁ the odd-weight logical rows, and a code is written CSS(X, G₀; Z, G^⊥). A weight enumerator W(x) lists how many vectors of a space have each Hamming weight; the acceptance and error formulas in Section V are short sums over these. In Table I, a label such as 15-24-36 lists rounds, where 15 means the 15-to-1 routine, 5 means the 10-to-2 routine of Meier, Eastin and Knill, and an even number k means one round of the G(k) code.",
    "Section IX and the appendices can wait until later. The 49-qubit matrix of Appendix B is printed in full and is a good test case for anyone writing their own code. Reading the Magic State Distillation algorithm page on this site first will help: it rebuilds the 14-to-2 code and the main table, which this page does not repeat.",
  ],
  faq: [
    {
      q: "What is a triorthogonal matrix?",
      a: "A binary matrix in which any two rows, and any three rows, have an even number of positions where all of them are 1. Bravyi and Haah show that such a matrix defines a code on which applying T to every qubit performs T on every logical qubit, up to a Clifford correction.",
    },
    {
      q: "How is this different from the 15-to-1 protocol?",
      a: "15-to-1 makes one output per batch and cubes the error. The Bravyi–Haah codes make k outputs from 3k + 8 inputs and square the error. Squaring is weaker per round, but the input-to-output ratio near 3 instead of 15 makes deep chains cheaper.",
    },
    {
      q: "What does γ ≈ 1.6 actually mean?",
      a: "The number of raw states per output grows as (log(1/ε))^γ for target error ε. A smaller γ means the cost grows more slowly as targets get stricter. The value log₂3 ≈ 1.585 is a limit for very large codes; the largest code used in the paper’s table has γ ≈ 1.68.",
    },
    {
      q: "Is the 20-to-4 protocol from this paper?",
      a: "Yes. It is the k = 4 member of the [[3k + 8, k, 2]] family, with 13p² error per output. Litinski’s 2019 factory designs attribute it to Bravyi and Haah and give its total output error as 22p².",
    },
    {
      q: "Was the conjecture that γ ≥ 1 correct?",
      a: "No. Hastings and Haah gave codes with γ below 0.678 in 2017, Krishna and Tillich reached γ near 0 for qudits, and Wills, Hsieh and Yamasaki reported γ = 0 for qubits in 2024. These codes are very large and are not used in practical designs.",
    },
    {
      q: "Has a triorthogonal distillation code been run on hardware?",
      a: "Not in the sources opened for this page. The 2024 neutral-atom experiment by Sales Rodriguez and co-authors distilled logical magic states with the 5-to-1 protocol on color codes, not with a Bravyi–Haah code.",
    },
    {
      q: "Does the two-fold saving apply to real machines?",
      a: "It applies to raw-state counts with perfect Clifford operations and 1% input error. Real factories also pay for the error-corrected qubits and time used by those Clifford operations, which later studies such as Litinski’s include.",
    },
  ],
  relatedAlgorithms: ["magic-state-distillation", "quantum-error-correction-codes", "lattice-surgery"],
  relatedHardware: [],
  relatedTerms: ["magic-state-distillation", "magic-state", "transversal-gate", "t-gate", "css-code"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
    { slug: "the-clifford-group", title: "The Clifford Group" },
    { slug: "resource-estimation", title: "Resource Estimation" },
    { slug: "fault-tolerant-resource-estimate-worked", title: "A Fault-Tolerant Resource Estimate, Worked" },
  ],
  relatedPapers: [
    "bravyi-kitaev-magic-states-2005",
    "litinski-magic-state-distillation-cost-2019",
    "gidney-fowler-catalyzed-ccz-factories-2019",
    "campbell-terhal-vuillot-roads-to-fault-tolerance-2017",
    "gidney-magic-state-cultivation-2024",
  ],
};
