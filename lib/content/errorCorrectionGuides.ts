export const EC_REVIEWED = "December 2026";

export type ESection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "rep3" | "reprates" | "codes" | "weights" | "compare" | "steane" | "stabilizers";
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

export const references: { label: string; note: string; href?: string }[] = [
  { label: "P. W. Shor, “Scheme for reducing decoherence in quantum computer memory” (1995)", note: "The first quantum error-correcting code, with nine qubits.", href: "/research/shor-error-correcting-code-1995" },
  { label: "A. M. Steane, “Error correcting codes in quantum theory” (1996)", note: "The seven-qubit code built from the classical Hamming code.", href: "/research/steane-error-correcting-codes-1996" },
  { label: "D. Gottesman, “Stabilizer codes and quantum error correction” (PhD thesis, 1997)", note: "The stabilizer formalism used by this lab.", href: "/research/gottesman-stabilizer-codes-thesis-1997" },
  { label: "Google Quantum AI, “Quantum error correction below the surface code threshold”", note: "The experiment summarised in the last guide.", href: "/research/google-below-threshold-2024" },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 10", note: "The standard textbook treatment of quantum error correction and the threshold theorem." },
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
    ],
    tryIt: [{ label: "Quantum codes tab: choose the Shor code", href: "/quantum-error-correction-lab" }, { label: "Research: Shor 1995", href: "/research/shor-error-correcting-code-1995" }],
    faq: [
      { q: "Why nine qubits?", a: "Three for the bit-flip layer times three for the phase-flip layer. Smaller codes with the same distance exist, such as the 5-qubit code." },
      { q: "Does the Shor code correct every error?", a: "Every single-qubit error. Two simultaneous errors can defeat it." },
      { q: "Why was Shor’s code a big deal?", a: "It showed that quantum error correction is possible at all, which had been in serious doubt." },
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
    ],
    tryIt: [{ label: "Quantum codes tab: click errors and read the syndrome", href: "/quantum-error-correction-lab" }, { label: "Dictionary: stabilizer code", href: "/dictionary/stabilizer-code" }, { label: "Dictionary: syndrome measurement", href: "/dictionary/syndrome-measurement" }],
    faq: [
      { q: "Why do checks have to commute with each other?", a: "So that all of them can be measured at once without disturbing each other." },
      { q: "What is the [[n,k]] notation?", a: "n physical qubits encode k logical qubits. All codes in the lab have k = 1." },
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
        p: ["Five qubits is the smallest size that can correct an arbitrary error on one qubit. Its four checks are cyclic shifts of XZZXI. The lab confirms the counting argument: sixteen syndromes, one for no error and fifteen for the fifteen single-qubit errors, so none are left over."],
      },
      {
        h: "Side by side",
        table: "compare",
      },
      {
        h: "Reading the table",
        p: ["All three distance-3 codes fix every single-qubit error, so their logical error starts at order p². The factor in front differs: in this noise model the 5-qubit code has the smallest leading term (10p², against 13p² for the Shor code and about 16p² for the Steane code), so it wins at small p. The Steane code is often preferred in practice because many of its logic gates act on each qubit separately. That second point comes from the literature and is not something the lab computes."],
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
        h: "Bigger is better only below threshold",
        p: ["The Bigger is better? tab shows the effect in its simplest form, with independent bit flips: a larger repetition code wins whenever p is below one half. Real codes face more kinds of error and unreliable checks, so their thresholds sit far below that."],
        table: "reprates",
      },
      {
        h: "The cost",
        p: ["The price is overhead. A logical qubit needs many physical ones, and the number grows as the target error rate falls. The site’s surface-code overhead calculator lets you set your own assumptions and see the physical qubits that result."],
      },
    ],
    tryIt: [{ label: "Bigger is better? tab", href: "/quantum-error-correction-lab" }, { label: "Surface code overhead calculator", href: "/calculators/surface-code-overhead-calculator" }, { label: "Dictionary: threshold theorem", href: "/dictionary/threshold-theorem" }],
    faq: [
      { q: "What is the surface-code threshold?", a: "Estimates in the literature are around one percent for simple noise models and decoders. Check the original papers, since the value depends on the assumptions." },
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
        p: ["For years error correction was a theory. In recent years several groups have run codes on real devices and measured their logical error rates. The Research section of this site has summaries of the main papers, including the 2023 Google experiment on the surface code and the 2024 Google Willow results."],
      },
      {
        h: "What below threshold looks like",
        p: ["The lab’s “Bigger is better?” chart shows the shape: bigger code, lower error. On hardware this means a logical qubit that gets more reliable as the code distance grows. According to this site’s summary of the Google paper, the logical error per cycle fell by a factor of about 2.14 each time the distance increased by 2, for distances 3, 5 and 7, and the distance-7 memory reached about 0.143 percent per cycle with a lifetime about 2.4 times longer than the best physical qubit on the chip."],
        callout: "Those figures come from the paper as summarised on the Research page. Check the original for the exact definitions and conditions.",
      },
      {
        h: "What is still missing",
        list: [
          "A full set of logic gates on error-corrected qubits, not just memory.",
          "Logical error rates low enough for useful algorithms. A memory with 0.143 percent error per cycle is far from enough for a long computation.",
          "Qubit counts: the algorithms of the previous labs need thousands of logical qubits.",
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
      { q: "Has a useful error-corrected computer been built?", a: "Not as far as this site’s sources show. Check the Companies page for current announcements." },
      { q: "Why does Shor’s algorithm need so many physical qubits?", a: "Because every logical qubit it needs is built from many physical ones, as the Shor lab’s Real scale tab shows." },
    ],
    related: ["thresholds-and-the-price-of-protection", "why-quantum-error-correction-is-hard"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
