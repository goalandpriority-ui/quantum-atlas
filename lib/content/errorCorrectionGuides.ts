import type { Reference } from "@/lib/content/gatesGuide";

export const EC_REVIEWED = "14 December 2026";

export type ESection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "rep3" | "reprates" | "codes" | "weights" | "compare" | "steane" | "stabilizers";
  code?: { title: string; code: string; note?: string }[];
};

export type ECGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ESection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "A. M. Steane, “Multiple particle interference and quantum error correction” (arXiv quant-ph/9601029)", url: "https://ar5iv.arxiv.org/html/quant-ph/9601029", note: "Steane’s paper on the seven-qubit scheme. Used for its summary of Shor’s nine-qubit result and its claim that realistic decoherence can be corrected." },
  { label: "R. Laflamme, C. Miquel, J. P. Paz and W. H. Zurek, “Perfect quantum error correcting code” (arXiv quant-ph/9602019)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9602019", note: "The five-qubit code and the counting bound 2(3n+1) ≤ 2ⁿ that makes five the smallest size." },
  { label: "A. R. Calderbank and P. W. Shor, “Good quantum error-correcting codes exist” (arXiv quant-ph/9512032)", url: "https://arxiv.org/pdf/quant-ph/9512032", note: "Codes built from pairs of classical codes, with asymptotic rate 1 − 2H₂(2t/n)." },
  { label: "D. Gottesman, “Stabilizer codes and quantum error correction”, PhD thesis, Caltech (arXiv quant-ph/9705052)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9705052", note: "The stabilizer formalism used by this lab: definitions of the code space, distance, degeneracy, and the stabilizers of the Shor, Steane and five-qubit codes." },
  { label: "A. Ekert and C. Macchiavello, “Against quantum noise” (arXiv quant-ph/9904070)", url: "https://arxiv.org/pdf/quant-ph/9904070", note: "A short introduction. Used for the reduction of general noise to bit and phase flips and the 0.18929 limit for nondegenerate codes." },
  { label: "D. Aharonov and M. Ben-Or, “Fault-tolerant quantum computation with constant error” (arXiv quant-ph/9611025)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9611025", note: "An early threshold theorem, with a threshold estimate near 10⁻⁶." },
  { label: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, “Surface codes: Towards practical large-scale quantum computation” (arXiv 1208.0928)", url: "https://arxiv.org/pdf/1208.0928", note: "Surface-code thresholds, physical qubits per logical qubit, and a resource estimate for factoring." },
  { label: "Google Quantum AI and collaborators, “Quantum error correction below the surface code threshold” (arXiv 2408.13687)", url: "https://arxiv.org/html/2408.13687v1", note: "The surface-code memory experiment summarised in the last guides." },
];

export const guides: ECGuide[] = [
  {
    slug: "why-quantum-error-correction-is-hard",
    title: "Why quantum error correction looks impossible, and why it is not",
    summary: "Three obstacles stood in the way of copying classical error correction. Each has a way round.",
    minutes: 8,
    sections: [
      {
        h: "How classical computers do it",
        p: ["A classical bit is protected by repetition. Store 0 as 000, and if one copy flips, a majority vote restores it. It is simple, and it fixes errors without needing to know anything else about the data."],
      },
      {
        h: "Three obstacles for qubits",
        list: [
          "No cloning. An unknown quantum state cannot be copied, so you cannot just write the qubit three times.",
          "Measurement destroys. Reading a qubit to see whether it has flipped collapses the superposition you wanted to keep.",
          "Errors are continuous. A qubit can drift by any small angle, not only flip, so there seem to be infinitely many errors to check for.",
        ],
      },
      {
        h: "The way round",
        p: [
          "The first obstacle is avoided by spreading one qubit’s information over several entangled qubits instead of copying it. The second is avoided by measuring only parities between qubits, never the qubits themselves. Those parities, called the syndrome, say where an error happened without saying anything about the stored value.",
          "The third is avoided because measuring the syndrome collapses any small drift into either no error or a full flip. The check then fixes that flip. A continuum of errors reduces to a few discrete ones: bit flip (X), phase flip (Z), or both (Y).",
        ],
        callout: "The next guides build this up one code at a time. The lab’s Repetition code tab shows the idea on one error type. The Quantum codes tab handles all three.",
      },
      {
        h: "How the early papers put it",
        p: [
          "Ekert and Macchiavello, in a short introduction called “Against quantum noise”, explain the third point in terms of operators. A general interaction between a qubit and its environment can be written as a superposition of the identity and the three Pauli operators. So any error is a combination of an amplitude error, written σx, a phase error, σz, or both, σy. In their words, “the action of the environment on qubits can be viewed in terms of bit and phase flips.”",
          "Andrew Steane’s 1996 paper drew the practical conclusion in its abstract: “quantum computation can be made free of errors in the presence of physically realistic levels of decoherence.” That sentence is a claim about what is possible in principle. The guides on thresholds and hardware show how far experiments have come towards it.",
        ],
      },
    ],
    tryIt: [{ label: "Repetition code tab", href: "/quantum-error-correction-lab" }, { label: "Myth: error correction is impossible", href: "/myths/no-cloning-makes-error-correction-impossible" }, { label: "Lesson: quantum error correction", href: "/learn/quantum-error-correction" }],
    faq: [
      { q: "Does error correction copy the qubit?", a: "No. It entangles the qubit with helpers so the information is shared, which no-cloning allows." },
      { q: "Why are the syndrome measurements safe?", a: "They measure only whether neighbouring qubits agree, which reveals nothing about the encoded value." },
      { q: "Can any error be fixed?", a: "Any error on one qubit, up to the limit the code is built for. Several simultaneous errors can overwhelm it." },
    ],
    related: ["three-qubit-bit-flip-code", "stabilizer-codes-and-syndromes"],
  },
  {
    slug: "three-qubit-bit-flip-code",
    title: "The 3-qubit bit-flip code, step by step",
    summary: "The simplest quantum code: three qubits, two parity checks, and one error fixed. With every case written out.",
    minutes: 8,
    sections: [
      {
        h: "Encoding",
        p: ["The qubit a|0⟩ + b|1⟩ becomes a|000⟩ + b|111⟩. This is not three copies of the qubit. It is one entangled state in which the pair of values |000⟩ and |111⟩ carries the original amplitudes."],
      },
      {
        h: "Checking for flips",
        p: ["Two parity checks compare qubits 1 and 2, and qubits 2 and 3. Both give 0 for |000⟩ and for |111⟩, so they do not disturb the superposition. If one qubit has flipped, one or both checks give 1, and the pattern points to the culprit."],
        table: "rep3",
      },
      {
        h: "What it cannot do",
        p: ["Two flips look like one flip on the third qubit, so the decoder makes things worse and produces a logical error. The table shows it. Also, the code cannot see a phase flip: Z on any qubit changes the sign of the |111⟩ part and every check still reads 0."],
      },
      {
        h: "Does it help?",
        p: ["Only if flips are rare. The chance of two or more flips out of three is 3p² − 2p³, which is smaller than p when p is below one half. The table gives exact values for larger repetition codes too."],
        table: "reprates",
        formula: ["P(logical error) = 3p² − 2p³"],
      },
      {
        h: "Checking the formula and the circuit",
        p: [
          "The first Python check further down this page simulates 500,000 runs of the 3-qubit code with p = 0.1 and gets a logical error of 0.02812, against 0.028 from the formula. It also lists the exact values for 5, 7 and 9 qubits, which fall by a factor of about three with each step.",
          "The fourth check builds the code as a Qiskit circuit, with two extra qubits that collect the two parities. With no error, the syndrome is 00. An X on qubit 1 gives 01, on qubit 2 gives 11, and on qubit 3 gives 10. Each pattern points to one qubit, which is the table above in circuit form. Qiskit prints the second parity first, so 01 means only the first check fired.",
        ],
      },
    ],
    tryIt: [{ label: "Repetition code tab: set 3 qubits and flip one", href: "/quantum-error-correction-lab" }],
    faq: [
      { q: "Why is the syndrome table not the same as reading the qubits?", a: "The syndrome compares neighbours. 000 and 111 give the same syndrome, so it never reveals which logical value is stored." },
      { q: "Is the 3-qubit code used in practice?", a: "Not alone. It shows the principle. Real codes protect against both bit and phase errors." },
      { q: "What if the checks themselves fail?", a: "Then the syndrome lies. Fault-tolerant design handles that. This lab assumes perfect checks." },
    ],
    related: ["why-quantum-error-correction-is-hard", "phase-flips-and-the-shor-code"],
  },
  {
    slug: "phase-flips-and-the-shor-code",
    title: "Phase flips and the Shor code",
    summary: "How to protect against Z errors by switching bases, and how nesting two repetition codes gives the first full quantum code.",
    minutes: 9,
    sections: [
      {
        h: "A phase flip is a bit flip in another basis",
        p: ["Apply Hadamard gates to all three qubits of the bit-flip code. Now the roles of X and Z swap: a phase flip in the original basis acts like a bit flip, and the same two parity checks, rewritten in the new basis, catch it. This gives a 3-qubit code that corrects one phase flip and no bit flips."],
      },
      {
        h: "Nesting the two",
        p: ["Peter Shor’s 1995 code does both at once. It uses nine qubits in three blocks of three. Inside each block, a bit-flip repetition code repairs X errors. Across the three blocks, a phase-flip repetition code repairs Z errors. A Y error is both, and both layers handle their half."],
        table: "stabilizers",
      },
      {
        h: "How well does it work?",
        p: ["Under independent X, Y and Z errors the lab finds that every single-qubit error is fixed. Of the 324 possible two-qubit errors, 117 still cause a logical error. The other two-qubit errors are harmless, for a reason the decoding guide explains."],
        table: "codes",
      },
      {
        h: "The Shor code as a list of checks",
        p: [
          "Gottesman’s thesis writes the nine-qubit code with eight checks. Six are ZZ pairs inside each block of three: Z₁Z₂ and Z₁Z₃ in the first block, and the same pattern in the second and third. The other two are X on all six qubits of the first two blocks, and X on the first and third blocks. The thesis states that the two codewords are eigenvectors of all eight with eigenvalue +1.",
          "The lab uses Z₁Z₂ and Z₂Z₃ inside each block. That describes the same code, because multiplying Z₁Z₂ by Z₂Z₃ gives Z₁Z₃. A set of checks can be swapped for products of the checks without changing the code, so two correct lists can look different.",
          "Ekert and Macchiavello describe the construction as “double encoding”: first in the basis |0⟩, |1⟩ and then in the rotated basis. Steane’s 1996 paper credits the result this way: “Shor 1995 proved that 9 qubits can be used to protect a single bit of quantum information against single errors.”",
        ],
      },
    ],
    tryIt: [{ label: "Quantum codes tab: choose the Shor code", href: "/quantum-error-correction-lab" }, { label: "Research: Shor 1995", href: "/research/shor-error-correcting-code-1995" }],
    faq: [
      { q: "Why nine qubits?", a: "Three for the bit-flip layer times three for the phase-flip layer. Smaller codes with the same distance exist, such as the 5-qubit code." },
      { q: "Does the Shor code correct every error?", a: "Every single-qubit error. Two simultaneous errors can defeat it." },
      { q: "Why was Shor’s code a big deal?", a: "It was the first code shown to protect a qubit against any single-qubit error, which is how Steane’s 1996 paper credits it. The seven- and five-qubit codes in the next guides followed soon after." },
    ],
    related: ["three-qubit-bit-flip-code", "stabilizer-codes-and-syndromes"],
  },
  {
    slug: "stabilizer-codes-and-syndromes",
    title: "Stabilizer codes: a compact way to describe a code",
    summary: "How a short list of Pauli checks defines a code, and how an error’s syndrome is computed.",
    minutes: 9,
    sections: [
      {
        h: "Checks as Pauli strings",
        p: ["A stabilizer code is defined by a list of checks, each a string of I, X, Y and Z, one letter per qubit. The code space is the set of states that every check leaves unchanged. The 3-qubit bit-flip code has the checks ZZI and IZZ. The table lists the checks of each code in the lab."],
        table: "stabilizers",
      },
      {
        h: "How an error trips an alarm",
        p: ["Two Pauli operators either commute or anticommute. If an error anticommutes with a check, that check’s measurement flips from 0 to 1. The list of 0s and 1s over all checks is the syndrome. It depends only on the error, not on the encoded state, which is why measuring it is safe."],
        formula: ["syndrome bit i = 1 if the error anticommutes with check i"],
      },
      {
        h: "Counting",
        p: ["A code on n qubits with n − k checks has 2^(n−k) syndromes. The Steane code has 6 checks and so 64 syndromes. A single-qubit error can be X, Y or Z on one of seven qubits, which is 21 errors, and with the identity that is 22 situations that need their own syndrome. The code has room to spare. The 5-qubit code has exactly 16 syndromes for 1 + 15 cases: it is a perfect code, with no spare syndromes."],
      },
      {
        h: "What the lab does",
        p: ["For every code, the lab computes the syndrome of every one of the 4^n Pauli errors, builds a table that maps each syndrome to the lowest-weight error having it, and then checks whether applying that correction restores the state. This gives exact failure counts, not estimates."],
      },
      {
        h: "The definitions from Gottesman’s thesis",
        p: [
          "The stabilizer formalism comes from Daniel Gottesman’s 1997 Caltech thesis. In its words, “the stabilizer S is some Abelian subgroup of 𝒢 and the coding space T is the space of vectors fixed by S.” Here 𝒢 is the Pauli group: tensor products of I, X, Y and Z, each with a possible factor of −1 or ±i. Abelian means every pair of elements commutes, which is why all the checks can be measured together.",
          "For a code that stores k qubits in n, the code space has 2ᵏ dimensions and the stabilizer has 2ⁿ⁻ᵏ elements. Those elements are all the products of the n − k checks, which is why a short list of checks is enough to describe the code. The thesis notes that a quantum code is often written [[n,k,d]] to tell it apart from a classical [n,k,d] code.",
          "The thesis gives the rule the lab uses for detection: a code “will detect all errors E that are either in S or anticommute with some element of S.” An error in S does nothing to the encoded state. An error that anticommutes with a check flips that check’s result. Only an error that commutes with every check without being in S slips through, and such an error changes the stored qubit.",
        ],
      },
      {
        h: "Weight and distance",
        p: ["The weight of a Pauli string is the number of qubits it acts on, the letters that are not I. The thesis defines the distance of a stabilizer code as the smallest weight of an operator that commutes with every check but is not itself in the stabilizer. A code of distance d can correct any error of weight up to (d − 1)/2, rounded down. The three larger codes in the lab have distance 3, so they correct one error. The 3-qubit repetition code has distance 1 against general errors, because a single Z commutes with both of its checks."],
      },
    ],
    tryIt: [{ label: "Quantum codes tab: click errors and read the syndrome", href: "/quantum-error-correction-lab" }, { label: "Dictionary: stabilizer code", href: "/dictionary/stabilizer-code" }, { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" }],
    faq: [
      { q: "Why do checks have to commute with each other?", a: "So that all of them can be measured at once without disturbing each other." },
      { q: "What is the [[n,k,d]] notation?", a: "n physical qubits encode k logical qubits with distance d. The double brackets mark a quantum code, as Gottesman’s thesis explains. All codes in the lab have k = 1." },
      { q: "Do errors outside the Pauli set matter?", a: "Any small error can be written as a mix of Paulis, and measuring the syndrome collapses it to one of them. That is why Pauli errors suffice." },
    ],
    related: ["phase-flips-and-the-shor-code", "steane-code-and-the-five-qubit-code"],
  },
  {
    slug: "steane-code-and-the-five-qubit-code",
    title: "The Steane code and the 5-qubit code",
    summary: "Two more distance-3 codes: one built from a classical code, one the smallest possible.",
    minutes: 8,
    sections: [
      {
        h: "The Steane code",
        p: ["Andrew Steane’s 1996 code uses seven qubits and six checks. Three checks detect bit flips and three detect phase flips, and in both cases the checks are those of the classical Hamming code. The Hamming code has a lovely property: the syndrome, read as a binary number, is the position of the faulty bit."],
        table: "steane",
      },
      {
        h: "The 5-qubit code",
        p: ["Five qubits is the smallest size that can correct an arbitrary error on one qubit. Its four checks are cyclic shifts of XZZXI. The lab confirms the counting argument: sixteen syndromes, one for no error and fifteen for the fifteen single-qubit errors, so none are left over. The second Python check further down repeats the count independently."],
      },
      {
        h: "Why five is the smallest",
        p: [
          "Laflamme, Miquel, Paz and Zurek found the five-qubit code in 1996. Their argument for its size is a count. A code that corrects one error on n qubits must keep apart the error-free state and the three possible errors on each qubit, which is 3n + 1 cases. Each case needs its own two-dimensional space, one dimension for each logical value. All of these must fit in the 2ⁿ dimensions of n qubits.",
          "The paper finds that n = 5 is “the smallest number which saturates” this inequality, and calls the result perfect: a code “capable of correcting all 1-bit errors with the minimum number of extra qubits.” It notes that the earlier nine- and seven-qubit codes satisfy the bound but “are not perfect as they use more bits than is absolutely necessary.” The second Python check finds the smallest n with 2(3n + 1) ≤ 2ⁿ and gets 5.",
        ],
        formula: ["2 · (3n + 1) ≤ 2ⁿ, and for n = 5: 2 × 16 = 32 = 2⁵"],
      },
      {
        h: "The Steane code and the Hamming code",
        p: ["Gottesman’s thesis states that the seven-qubit code “is based on the classical [7,4,3] Hamming code, which is self-dual.” The encoded |0⟩ is an equal superposition of the even-weight codewords of that Hamming code, and the encoded |1⟩ of the odd-weight ones. The thesis also confirms the five-qubit code is perfect, because “every possible error syndrome is used by the single-qubit errors,” and notes that the code is cyclic: shifting all qubits by one place leaves the stabilizer unchanged."],
      },
      {
        h: "Side by side",
        table: "compare",
      },
      {
        h: "Reading the table",
        p: ["All three distance-3 codes fix every single-qubit error, so their logical error starts at order p². The factor in front differs: in this noise model the 5-qubit code has the smallest leading term (10p², against 13p² for the Shor code and about 16p² for the Steane code), so it wins at small p. The factors are the number of weight-2 errors each code fails on, divided by nine, since each such error has probability (p/3)². The third Python check gives 90, 117 and 147 failures, and 90/9 = 10, 117/9 = 13 and 147/9 ≈ 16.3."],
      },
    ],
    tryIt: [{ label: "Compare codes tab", href: "/quantum-error-correction-lab" }, { label: "Research: Steane 1996", href: "/research/steane-error-correcting-codes-1996" }],
    faq: [
      { q: "Why is the 5-qubit code called perfect?", a: "Its syndromes are exactly used up by the no-error case and the single-qubit errors, with none left." },
      { q: "Which code is best?", a: "It depends on the noise, the gates available and the overhead. No code wins on every count." },
      { q: "Are these used in current machines?", a: "Mostly not. Experiments focus on surface codes, the subject of a later guide." },
    ],
    related: ["stabilizer-codes-and-syndromes", "decoding-and-degeneracy"],
  },
  {
    slug: "decoding-and-degeneracy",
    title: "Decoding and degeneracy: why some two-qubit errors do no harm",
    summary: "The decoder chooses a correction for each syndrome. In some codes, different errors are secretly the same.",
    minutes: 8,
    sections: [
      {
        h: "The decoder’s job",
        p: ["The syndrome says which checks fired. Many errors share the same syndrome, and the decoder must pick one to undo. The lab picks the lowest-weight error, meaning the one touching the fewest qubits. When two candidates tie, it takes the first found. This is the simplest sensible decoder, and real ones are more elaborate."],
      },
      {
        h: "When it is wrong",
        p: ["If the real error differs from the chosen correction, the leftover is the product of the two. If that leftover is a product of checks, the state is untouched and nothing was lost. Otherwise it is a logical operator, and the encoded qubit has changed. The lab’s Quantum codes tab prints both outcomes."],
      },
      {
        h: "Degeneracy",
        p: ["A code is degenerate when different errors differ only by a product of checks. Such errors are really the same error, so confusing them is harmless. The Shor code is strongly degenerate: its checks ZZ inside a block mean that Z on one qubit of a block is equivalent to Z on another. The 5-qubit code’s smallest checks have weight 4, so it has no such shortcut at weight 2, and degeneracy first shows at weight 3."],
        table: "weights",
      },
      {
        h: "Reading the table",
        p: ["Every code fixes all weight-1 errors. At weight 2 the Shor code fails on 117 of 324, the Steane code on 147 of 189, and the 5-qubit code on all 90. The 5-qubit code fails on a larger share of its weight-2 errors, but it has only 90 of them, and in this model it still gives the lowest logical error at small p. At weight 3, 210 of its 270 errors fail, because products with weight-4 checks turn some of them into harmless equivalents."],
      },
      {
        h: "An independent recount",
        p: [
          "The third Python check further down rebuilds the decoder from scratch: it lists every Pauli error, keeps the lowest-weight error for each syndrome, and tests whether the leftover after correction lies in the stabilizer. It reproduces all of the counts above. It adds the weight-3 counts for the other two codes: 693 of 945 for the Steane code and 1,437 of 2,268 for the Shor code.",
          "The second check shows degeneracy directly. The Shor code has 28 errors of weight 0 or 1 but only 22 distinct syndromes among them, because Z on any qubit of a block gives the same syndrome as Z on the other two. The Steane and five-qubit codes give every one of those errors its own syndrome.",
        ],
      },
      {
        h: "Degeneracy in Gottesman’s words",
        p: ["The thesis puts the definition this way: “If S has elements of weight less than d (except the identity), it is a degenerate code; otherwise it is a nondegenerate code.” The Shor code has distance 3 and a weight-2 check, Z₁Z₂, so it is degenerate. Every element of the five-qubit code’s stabilizer other than the identity has weight 4, above its distance of 3, so it is nondegenerate, which matches its weight-2 failures being total."],
      },
    ],
    tryIt: [{ label: "Quantum codes tab: try two-qubit errors on the Shor code", href: "/quantum-error-correction-lab" }],
    faq: [
      { q: "Is lowest-weight decoding optimal?", a: "Not always. The best decoder weighs the likelihood of whole classes of equivalent errors, which is harder to compute. Real surface-code decoders are a research topic in their own right." },
      { q: "Does the tie-break matter?", a: "It can change which weight-2 errors count as failures in some codes. The lab’s choice is fixed and documented, so the numbers are reproducible." },
      { q: "Why does degeneracy help?", a: "It reduces the number of distinct errors the decoder has to tell apart." },
    ],
    related: ["steane-code-and-the-five-qubit-code", "thresholds-and-the-price-of-protection"],
  },
  {
    slug: "thresholds-and-the-price-of-protection",
    title: "Thresholds and the price of protection",
    summary: "A code helps only if the hardware is good enough. Where the break-even lies in the lab, and what the threshold theorem adds.",
    minutes: 9,
    sections: [
      {
        h: "Break-even in the lab",
        p: ["A code’s logical error rate is a polynomial in the physical error rate p. At small p the higher-order polynomial wins and the code helps. At large p it loses to the unencoded qubit. The crossing point is the break-even, which the table reports for each code."],
        table: "compare",
      },
      {
        h: "What these numbers are not",
        callout: "They assume perfect gates and perfect syndrome measurement. In a real machine the checks are circuits that can themselves fail, so the true break-even is much lower. These are not the thresholds quoted in the literature.",
      },
      {
        h: "The threshold theorem",
        p: ["The threshold theorem says that if the physical error rate is below a certain value, a quantum computer can be made to run arbitrarily long computations by nesting or scaling up codes, at a cost that grows only slowly. Below the threshold, bigger codes get better. Above it, they get worse. The value depends on the code, the noise model and the decoder, and so there is no single number."],
      },
      {
        h: "An early threshold theorem",
        p: ["Aharonov and Ben-Or proved one of the first versions. Their abstract notes that an earlier scheme by Shor needed the fault rate per qubit or gate to shrink as the computation grew, and states that their paper “improves this bound”: computation works when the error probability is below a constant threshold η₀. The cost is “polylogarithmic in time and space”, and the result holds also for circuits that act on nearest neighbours only. They estimate the threshold at about 10⁻⁶, under a model where each qubit or gate fails independently with probability η per step."],
      },
      {
        h: "Surface-code thresholds",
        p: [
          "Later codes raised that number a long way. The review of surface codes by Fowler, Mariantoni, Martinis and Cleland says the surface code tolerates an error rate “as high as about 1%” per operation, and gives a threshold of 0.75 percent per operation for a fully planar layout with nearest-neighbour gates. In their own simulations they find a threshold of 0.57 percent per step, which they describe as roughly a 4 percent error rate for the whole measurement cycle.",
          "In their layout, each data qubit is coupled to two measure-Z and two measure-X qubits, which enforce four-qubit Z-type and X-type checks. These are the same kind of Pauli checks as in the lab’s codes, repeated across a grid.",
        ],
      },
      {
        h: "How good can a code be?",
        p: [
          "Calderbank and Shor showed in 1996 that “good” quantum codes exist: families whose rate k/n stays positive as n grows while the code still corrects a fixed fraction t/n of errors. Their abstract gives the rate 1 − 2H₂(2t/n), where H₂ is the binary entropy. The sixth Python check finds that this rate reaches zero at t/n = 0.055.",
          "In the other direction, the counting argument of the five-qubit paper extends to t errors and limits nondegenerate codes. Ekert and Macchiavello state that “in the quantum world the ratio t/n cannot be larger than 0.18929 for nondegenerate codes.” The sixth check solves the counting bound and finds 0.18929. The limit is stated for nondegenerate codes only.",
        ],
      },
      {
        h: "Bigger is better only below threshold",
        p: ["The Bigger is better? tab shows the effect in its simplest form, with independent bit flips: a larger repetition code wins whenever p is below one half. Real codes face more kinds of error and unreliable checks, so their thresholds sit far below that."],
        table: "reprates",
      },
      {
        h: "The cost",
        p: [
          "The price is overhead. A logical qubit needs many physical ones, and the number grows as the target error rate falls. Fowler and colleagues write that it takes “a minimum of thirteen physical qubits to implement a single logical qubit”, and that a reasonably fault-tolerant one takes of order 10³ to 10⁴ physical qubits.",
          "Their worked example is factoring a 2,000-bit number. It uses about 4,000 logical qubits for the computation, which “require a total of about 4000 × 14,500 = 58 million physical qubits.” Adding the qubits that prepare special states needed for some gates, they conclude the machine “needs about a billion physical qubits, operating for about one day.” The site’s surface-code overhead calculator lets you set your own assumptions and see the physical qubits that result.",
        ],
      },
    ],
    tryIt: [{ label: "Bigger is better? tab", href: "/quantum-error-correction-lab" }, { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" }, { label: "Dictionary: threshold theorem", href: "/dictionary/threshold-theorem" }],
    faq: [
      { q: "What is the surface-code threshold?", a: "The review by Fowler and colleagues quotes about 1 percent per operation, 0.75 percent for a planar nearest-neighbour layout, and 0.57 percent per step in its own simulations. The value depends on the noise model and the decoder." },
      { q: "Why is break-even in the lab higher than real thresholds?", a: "Because the lab assumes the checks never fail. Real checks fail too." },
      { q: "Is the threshold the same as hardware quality needed for useful algorithms?", a: "No. Being below threshold means improvement is possible. Useful algorithms need far lower logical error rates, which requires large codes." },
    ],
    related: ["decoding-and-degeneracy", "logical-qubits-in-real-hardware"],
  },
  {
    slug: "logical-qubits-in-real-hardware",
    title: "Logical qubits in real hardware: what has been shown",
    summary: "The experiments that moved error correction from theory to hardware, and what below-threshold means for the lab’s curves.",
    minutes: 8,
    sections: [
      {
        h: "From paper to chip",
        p: ["For years error correction was a theory. More recently, groups have run codes on real devices and measured their logical error rates. This guide uses one experiment, read in full for this page: the surface-code memory reported by Google Quantum AI and collaborators in arXiv 2408.13687."],
      },
      {
        h: "What below threshold looks like",
        p: ["The lab’s “Bigger is better?” chart shows the shape: bigger code, lower error. On hardware this means a logical qubit that gets more reliable as the code distance grows. The paper reports “two surface code memories operating below this threshold”. The logical error per cycle “is suppressed by a factor of Λ = 2.14 ± 0.02 when increasing the code distance by two”, for distances 3, 5 and 7."],
      },
      {
        h: "The numbers in the paper",
        list: [
          "Processor: 105 qubits. The distance-7 code uses 101 of them: 49 data qubits, 48 measure qubits and 4 qubits that remove leakage out of the qubit states.",
          "Distance-7 logical error: 0.143 percent per cycle, with an uncertainty of 0.003 percent.",
          "Lifetime: the logical qubit lasted 291 ± 6 microseconds, against 119 ± 13 for the best physical qubit, a factor of 2.4 ± 0.3.",
          "Cycle time: 1.1 microseconds.",
          "Real-time decoding: an average latency of 63 microseconds at distance 5, held for up to a million cycles.",
          "Repetition codes up to distance 29 show a floor near 10⁻¹⁰ per cycle, set by rare correlated error bursts about once an hour, whose cause the authors do not yet understand.",
        ],
      },
      {
        h: "Reading the numbers with the lab’s arithmetic",
        p: [
          "The fifth Python check works backwards from the paper’s two headline numbers. Dividing by Λ once and twice gives implied errors of about 0.306 percent per cycle at distance 5 and 0.655 percent at distance 3. A distance-d surface code of this layout has d² data qubits and d² − 1 measure qubits, so 2d² − 1 in total. For d = 7 that is 97, and with the 4 leakage-removal qubits it matches the paper’s 101.",
          "The same check asks how far the trend would have to run. If Λ stayed at 2.14, reaching 10⁻⁶ per cycle would need ten more steps, to distance 27 and about 1,457 qubits per logical qubit, and 10⁻⁹ would need distance 45. This is my extrapolation, not a claim in the paper, which reports only distances up to 7 for the surface code and notes the correlated-error floor seen in repetition codes.",
        ],
      },
      {
        h: "What is still missing",
        list: [
          "A full set of logic gates on error-corrected qubits, not just memory.",
          "Logical error rates low enough for useful algorithms. A memory with 0.143 percent error per cycle is far from enough for a long computation.",
          "Qubit counts: the factoring estimate by Fowler and colleagues uses about 4,000 logical qubits and about a billion physical ones.",
        ],
      },
      {
        h: "How the lab relates",
        p: ["The lab’s codes are small and its noise model is idealised. It shows why error correction works and what the trade-offs are. It is not a model of any particular chip."],
      },
    ],
    tryIt: [{ label: "Research: Google below threshold", href: "/research/google-below-threshold-2024" }, { label: "Research: Google 2023 surface code", href: "/research/google-suppressing-errors-surface-code-2023" }, { label: "Learn: the path to fault tolerance", href: "/learn/path-to-fault-tolerance" }],
    faq: [
      { q: "What does logical qubit mean?", a: "A qubit encoded across many physical qubits so that it survives errors that would destroy a single one." },
      { q: "Has a useful error-corrected computer been built?", a: "Not in the sources this page uses. The Google paper reports a memory that stores one logical qubit, not a computation, and the overhead estimates above show how far a useful machine is from that." },
      { q: "Why does Shor’s algorithm need so many physical qubits?", a: "Because every logical qubit it needs is built from many physical ones, as the Shor lab’s Real scale tab shows." },
    ],
    related: ["thresholds-and-the-price-of-protection", "why-quantum-error-correction-is-hard"],
  },
  {
    slug: "check-error-correction-in-python",
    title: "Check the error-correction numbers yourself in Python",
    summary: "Six short scripts that recompute the repetition-code rates, the syndrome counts, the decoder failures, a Qiskit syndrome circuit, the Google surface-code arithmetic and two limits on code rates.",
    minutes: 10,
    sections: [
      {
        h: "What these scripts are for",
        p: [
          "The lab computes its tables in the browser. These scripts compute the same quantities a second time, written separately in Python, so a mistake in one would show up as a disagreement. They use NumPy and SciPy, and check 4 uses Qiskit with the Aer simulator. I ran them with Python 3.13, Qiskit 2.6.3 and Qiskit Aer 0.18.4, and the outputs shown are what they printed.",
          "Checks 2 and 3 describe each code by its list of checks, the same lists the lab uses. Each Pauli string becomes two bit vectors, one marking X parts and one marking Z parts. Two strings anticommute when an odd number of positions have an X part in one and a Z part in the other. That single rule gives every syndrome on this page.",
        ],
      },
      {
        h: "The scripts and their output",
        code: [
          { title: "Check 1: the 3-qubit code against the formula 3p² − 2p³ (NumPy)", code: `import numpy as np
from math import comb
rng = np.random.default_rng(5)
p, trials = 0.1, 500_000
flips = rng.random((trials, 3)) < p
fail = flips.sum(axis=1) >= 2          # majority vote is wrong
print("3-qubit code, p = 0.1")
print("  simulated logical error:", round(fail.mean(), 5))
print("  formula 3p^2 - 2p^3    :", round(3*p**2 - 2*p**3, 5))
for n in (3, 5, 7, 9):
    q = sum(comb(n, k) * p**k * (1-p)**(n-k) for k in range((n+1)//2, n+1))
    print(f"  repetition n = {n}: logical error {q:.2e}")`, note: "Output:\n3-qubit code, p = 0.1\n  simulated logical error: 0.02812\n  formula 3p^2 - 2p^3    : 0.028\n  repetition n = 3: logical error 2.80e-02\n  repetition n = 5: logical error 8.56e-03\n  repetition n = 7: logical error 2.73e-03\n  repetition n = 9: logical error 8.91e-04\nThe simulated rate is within sampling error of the formula, and longer repetition codes fall further, as the Bigger is better? tab shows." },
          { title: "Check 2: syndromes per code, and the smallest perfect size", code: `import itertools
# Pauli strings as (x, z) bit vectors
def vec(s):
    x = [1 if c in "XY" else 0 for c in s]
    z = [1 if c in "ZY" else 0 for c in s]
    return x, z
def anticommute(a, b):
    (ax, az), (bx, bz) = vec(a), vec(b)
    return sum(ax[i]*bz[i] + az[i]*bx[i] for i in range(len(a))) % 2
def syndrome(err, gens):
    return tuple(anticommute(err, g) for g in gens)
def all_paulis(n):
    return ("".join(t) for t in itertools.product("IXYZ", repeat=n))
def weight(s):
    return sum(c != "I" for c in s)
CODES = {
  "five":   ["XZZXI", "IXZZX", "XIXZZ", "ZXIXZ"],
  "steane": ["IIIXXXX", "IXXIIXX", "XIXIXIX", "IIIZZZZ", "IZZIIZZ", "ZIZIZIZ"],
  "shor":   ["ZZIIIIIII", "IZZIIIIII", "IIIZZIIII", "IIIIZZIII", "IIIIIIZZI", "IIIIIIIZZ", "XXXXXXIII", "IIIXXXXXX"],
}
for name, gens in CODES.items():
    n = len(gens[0])
    singles = [p for p in all_paulis(n) if weight(p) <= 1]
    syns = {syndrome(p, gens) for p in singles}
    print(f"{name:6s} n={n}  syndromes available {2**len(gens):3d}  "
          f"errors of weight 0 or 1: {len(singles):2d}  distinct syndromes among them: {len(syns)}")
print("smallest n with 2(3n+1) <= 2^n:", next(n for n in range(1, 20) if 2*(3*n+1) <= 2**n))`, note: "Output:\nfive   n=5  syndromes available  16  errors of weight 0 or 1: 16  distinct syndromes among them: 16\nsteane n=7  syndromes available  64  errors of weight 0 or 1: 22  distinct syndromes among them: 22\nshor   n=9  syndromes available 256  errors of weight 0 or 1: 28  distinct syndromes among them: 22\nsmallest n with 2(3n+1) <= 2^n: 5\nThe five-qubit code uses all 16 syndromes. The Shor code’s 28 errors share 22 syndromes, which is its degeneracy." },
          { title: "Check 3: an independent lowest-weight decoder", code: `import itertools
# Pauli strings as (x, z) bit vectors
def vec(s):
    x = [1 if c in "XY" else 0 for c in s]
    z = [1 if c in "ZY" else 0 for c in s]
    return x, z
def anticommute(a, b):
    (ax, az), (bx, bz) = vec(a), vec(b)
    return sum(ax[i]*bz[i] + az[i]*bx[i] for i in range(len(a))) % 2
def syndrome(err, gens):
    return tuple(anticommute(err, g) for g in gens)
def all_paulis(n):
    return ("".join(t) for t in itertools.product("IXYZ", repeat=n))
def weight(s):
    return sum(c != "I" for c in s)
CODES = {
  "five":   ["XZZXI", "IXZZX", "XIXZZ", "ZXIXZ"],
  "steane": ["IIIXXXX", "IXXIIXX", "XIXIXIX", "IIIZZZZ", "IZZIIZZ", "ZIZIZIZ"],
  "shor":   ["ZZIIIIIII", "IZZIIIIII", "IIIZZIIII", "IIIIZZIII", "IIIIIIZZI", "IIIIIIIZZ", "XXXXXXIII", "IIIXXXXXX"],
}
# Lowest-weight decoder: how many weight-w errors end in a logical error
def mult(a, b):
    table = {("I", c): c for c in "IXYZ"}
    table.update({(c, "I"): c for c in "IXYZ"})
    table.update({(c, c): "I" for c in "XYZ"})
    table.update({("X","Y"):"Z",("Y","X"):"Z",("Y","Z"):"X",("Z","Y"):"X",("X","Z"):"Y",("Z","X"):"Y"})
    return "".join(table[(x, y)] for x, y in zip(a, b))
def in_stabilizer(op, gens):
    n = len(op)
    for bits in itertools.product((0, 1), repeat=len(gens)):
        prod = "I"*n
        for b, g in zip(bits, gens):
            if b: prod = mult(prod, g)
        if prod == op: return True
    return False
for name, gens in CODES.items():
    n = len(gens[0])
    table = {}
    for p in sorted(all_paulis(n), key=weight):        # lowest weight first
        table.setdefault(syndrome(p, gens), p)
    out = []
    for w in (1, 2, 3):
        errs = [p for p in all_paulis(n) if weight(p) == w]
        fails = sum(not in_stabilizer(mult(e, table[syndrome(e, gens)]), gens) for e in errs)
        out.append(f"w{w}: {fails}/{len(errs)}")
    print(f"{name:6s} " + "  ".join(out))`, note: "Output:\nfive   w1: 0/15  w2: 90/90  w3: 210/270\nsteane w1: 0/21  w2: 147/189  w3: 693/945\nshor   w1: 0/27  w2: 117/324  w3: 1437/2268\nThe weight-1 and weight-2 counts, and the five-qubit weight-3 count, match the lab’s table. The script takes a few seconds for the Shor code, because it lists all 262,144 nine-qubit Pauli errors." },
          { title: "Check 4: the 3-qubit code as a Qiskit circuit", code: `from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister
from qiskit_aer import AerSimulator
sim = AerSimulator(seed_simulator=1)
for flipped in (None, 0, 1, 2):
    d, a, s = QuantumRegister(3, "d"), QuantumRegister(2, "a"), ClassicalRegister(2, "s")
    qc = QuantumCircuit(d, a, s)
    qc.cx(d[0], d[1]); qc.cx(d[0], d[2])           # encode |0> as |000>
    if flipped is not None: qc.x(d[flipped])        # one bit-flip error
    qc.cx(d[0], a[0]); qc.cx(d[1], a[0])            # parity of qubits 1 and 2
    qc.cx(d[1], a[1]); qc.cx(d[2], a[1])            # parity of qubits 2 and 3
    qc.measure(a, s)
    counts = sim.run(qc, shots=100).result().get_counts()
    label = "no error" if flipped is None else f"X on qubit {flipped+1}"
    print(f"{label:12s} syndrome (s2 s1) = {list(counts)[0]}  in {counts[list(counts)[0]]} of 100 shots")`, note: "Output:\nno error     syndrome (s2 s1) = 00  in 100 of 100 shots\nX on qubit 1 syndrome (s2 s1) = 01  in 100 of 100 shots\nX on qubit 2 syndrome (s2 s1) = 11  in 100 of 100 shots\nX on qubit 3 syndrome (s2 s1) = 10  in 100 of 100 shots\nQiskit prints the last classical bit first, so s2 is on the left. Each flipped qubit gives its own pattern." },
          { title: "Check 5: working backwards from the Google surface-code numbers", code: `import math
lam, e7 = 2.14, 0.143e-2          # from the Google paper's abstract
print("data + measure qubits, 2d^2 - 1:", {d: 2*d*d - 1 for d in (3, 5, 7)})
print("implied error per cycle at d = 5:", f"{e7*lam:.3%}", " d = 3:", f"{e7*lam**2:.3%}")
for target in (1e-6, 1e-9):
    k = math.ceil(math.log(e7/target, lam))
    print(f"steps of +2 to reach {target:.0e}: {k}, distance {7+2*k}, qubits {2*(7+2*k)**2-1}")`, note: "Output:\ndata + measure qubits, 2d^2 - 1: {3: 17, 5: 49, 7: 97}\nimplied error per cycle at d = 5: 0.306%  d = 3: 0.655%\nsteps of +2 to reach 1e-06: 10, distance 27, qubits 1457\nsteps of +2 to reach 1e-09: 19, distance 45, qubits 4049\nThe first line counts data and measure qubits only. The extrapolation assumes Λ stays at 2.14, which the paper does not claim." },
          { title: "Check 6: two limits on how good a code can be (SciPy)", code: `import numpy as np
from scipy.optimize import brentq
H = lambda x: -x*np.log2(x) - (1-x)*np.log2(1-x)
# Asymptotic counting bound for nondegenerate codes, from 2^k * sum_j 3^j C(n,j) <= 2^n
qh = lambda x: 1 - x*np.log2(3) - H(x)
print("counting bound reaches zero at t/n =", round(brentq(qh, 0.01, 0.4), 5))
# Calderbank-Shor rate 1 - 2 H(2t/n)
cs = lambda x: 1 - 2*H(2*x)
print("Calderbank-Shor rate reaches zero at t/n =", round(brentq(cs, 0.001, 0.2), 5))
for x in (0.01, 0.02, 0.04):
    print(f"t/n = {x:.2f}  Calderbank-Shor rate {cs(x):.3f}")`, note: "Output:\ncounting bound reaches zero at t/n = 0.18929\nCalderbank-Shor rate reaches zero at t/n = 0.05501\nt/n = 0.01  Calderbank-Shor rate 0.717\nt/n = 0.02  Calderbank-Shor rate 0.515\nt/n = 0.04  Calderbank-Shor rate 0.196\nThe first number matches the 0.18929 quoted by Ekert and Macchiavello. The second is where the Calderbank-Shor rate reaches zero." },
        ],
      },
      {
        h: "What the checks do not cover",
        p: ["The scripts share the lab’s assumptions: independent errors, perfect checks, and a lookup-table decoder. They confirm the arithmetic, not the behaviour of real hardware. Check 5 only rearranges numbers from the Google paper, and its extrapolation is labelled as mine."],
      },
    ],
    tryIt: [{ label: "Qiskit framework guide", href: "/frameworks/qiskit" }, { label: "Quantum codes tab: compare a syndrome", href: "/quantum-error-correction-lab" }],
    faq: [
      { q: "Why does check 3 agree exactly with the lab?", a: "Both count every Pauli error of each weight and decode it with a lowest-weight table, so there is no sampling. Agreement means two separate programs computed the same thing." },
      { q: "Could a different tie-break change the counts?", a: "In principle, for codes where two lowest-weight errors share a syndrome. For these codes and weights, the counts from this script and the lab are the same." },
      { q: "Do I need Qiskit?", a: "Only for check 4. The other checks use NumPy and SciPy." },
    ],
    related: ["decoding-and-degeneracy", "stabilizer-codes-and-syndromes"],
  },
  {
    slug: "what-the-papers-report-on-error-correction",
    title: "What the papers report: from the first codes to a below-threshold memory",
    summary: "A source-by-source summary of the papers behind this page, with the numbers each one states.",
    minutes: 10,
    sections: [
      {
        h: "How this part is written",
        p: ["Each part below summarises one source listed under References at the end of the page, using only what I read in that source. Where the lab or a Python check shows the same effect, the part says so. Where a point is my own reading, it says so."],
      },
      {
        h: "Steane, 1996",
        p: ["The paper studies multiple particle interference with ideas from classical error-correcting codes. Its central result is a bound on how many qubits of information can be protected when a given number of qubits suffer decoherence. It concludes that decoherence can be reduced exponentially with only polynomial growth in resources, so that quantum computation “can be made free of errors in the presence of physically realistic levels of decoherence.” It also proposes using the methods against eavesdropping, which it calls quantum privacy amplification. It relates two measurement bases by a rotation and notes that when a state forms a linear code in one basis, the other basis shows the dual code. It credits Shor with the nine-qubit result."],
      },
      {
        h: "Laflamme, Miquel, Paz and Zurek, 1996",
        p: ["The paper presents a code that protects a qubit against general one-qubit errors by spreading it over five qubits, “the minimal number required for this task.” Decoding reveals which of 16 alternatives occurred: no error or one of 15 single-qubit errors. The counting bound 2(3n + 1) ≤ 2ⁿ is saturated first at n = 5. The paper estimates the fidelity after correction at roughly 1 − cp². Check 2 reproduces the 16 syndromes and the value of n."],
      },
      {
        h: "Calderbank and Shor, 1996",
        p: ["The paper defines a quantum code as a map of k qubits into n such that any t qubits can undergo arbitrary decoherence and the state can still be rebuilt. It builds codes from a nested pair of classical linear codes, one handling bit flips and the other phase flips in the rotated basis, and shows codes exist with asymptotic rate 1 − 2H₂(2t/n). The proof is a counting argument, not an explicit construction. Check 6 finds the point where this rate falls to zero."],
      },
      {
        h: "Gottesman, 1997",
        p: ["The thesis defines stabilizer codes, the [[n,k,d]] notation, distance and degeneracy, and gives the checks of the nine-qubit, seven-qubit and five-qubit codes. It states that the seven-qubit code comes from the self-dual [7,4,3] Hamming code and that the five-qubit code is perfect and cyclic. The lab’s Quantum codes tab uses exactly this formalism."],
      },
      {
        h: "Ekert and Macchiavello",
        p: ["This introduction explains that the environment’s effect on qubits can be viewed as bit and phase flips, describes Shor’s code as double encoding in two bases, and states that for nondegenerate codes t/n cannot exceed 0.18929. Check 6 reproduces that number from the counting bound."],
      },
      {
        h: "Aharonov and Ben-Or",
        p: ["The paper proves fault-tolerant computation with a constant error threshold η₀, at polylogarithmic cost in time and space, also for nearest-neighbour circuits, and estimates η₀ at about 10⁻⁶. Its noise model has faults occurring independently, with a generalisation in which an adversary acts on the damaged qubits together."],
      },
      {
        h: "Fowler, Mariantoni, Martinis and Cleland",
        p: ["The surface-code review quotes thresholds of about 1 percent per operation and 0.75 percent for a planar nearest-neighbour layout, finds 0.57 percent per step in its own simulations, and estimates 10³ to 10⁴ physical qubits per useful logical qubit. Its factoring example needs about 58 million physical qubits for the computation and about a billion in total, running for about a day."],
      },
      {
        h: "Google Quantum AI and collaborators",
        p: ["The experiment shows two surface-code memories below threshold on a 105-qubit processor. The error per cycle falls by Λ = 2.14 ± 0.02 per step of two in distance, reaching 0.143 percent at distance 7 on 101 qubits, with a logical lifetime 2.4 ± 0.3 times that of the best physical qubit. A real-time decoder keeps up for a million cycles at distance 5. Repetition codes reveal rare correlated errors about once an hour. Check 5 reworks these numbers."],
      },
    ],
    tryIt: [{ label: "Research: Steane 1996", href: "/research/steane-error-correcting-codes-1996" }, { label: "Research: Google below threshold", href: "/research/google-below-threshold-2024" }],
    faq: [
      { q: "Which source should I read first?", a: "The five-qubit paper is short and the counting argument is easy to follow. Gottesman’s thesis is the reference for the stabilizer formalism the lab uses." },
      { q: "Why is Shor’s 1995 paper not in the list?", a: "I did not read a copy of it for this page. The Shor code is described from Gottesman’s thesis, Steane’s paper and Ekert and Macchiavello, which are listed." },
      { q: "Are these the journal versions?", a: "The links go to arXiv versions, which I read. Journal versions may differ in small details." },
    ],
    related: ["check-error-correction-in-python", "logical-qubits-in-real-hardware"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
