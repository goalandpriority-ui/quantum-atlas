import type { Person } from "../people";

export const person: Person = {
  slug: "andrew-steane",
  name: "Andrew Steane",
  born: "1965",
  birthplace: "Bath, England",
  nationality: "British",
  field: "Quantum information theory, atomic and laser physics",
  affiliations: [
    "University of Oxford, Department of Physics (Clarendon Laboratory, Atomic and Laser Physics)",
    "Exeter College, Oxford (Tutorial Fellow in Physics from 1999)",
    "St Edmund Hall, Oxford (1996–1999)",
    "Merton College, Oxford (Junior Research Fellow, 1990–1992)",
    "École Normale Supérieure, Paris (European post-doctoral fellow, 1993–1994)",
  ],
  era: "algorithms",
  shortBio:
    "Oxford physicist who found the seven-qubit Steane code, helped found the CSS family of quantum codes and started Oxford's ion-trap quantum computing experiments.",
  whyTheyMatter:
    "In 1995 many researchers doubted that a quantum computer could ever be protected from noise, because you cannot copy a quantum state and you cannot look at it without disturbing it. Andrew Steane, working at Oxford's Clarendon Laboratory, showed independently of Peter Shor that classical error-correcting codes could be turned into quantum ones. His seven-qubit code, built from the classical Hamming code, became the standard teaching example of quantum error correction and the model for the Calderbank-Shor-Steane (CSS) family of codes. His follow-up work on how to extract error information without spreading errors, and his estimates of noise thresholds, fed directly into the theory of fault-tolerant quantum computing. Trapped-ion teams have since run his code on real hardware.",
  life: [
    { year: "1965", event: "Born in Bath, England." },
    { year: "1987", event: "Takes a BA in Physics at Oxford after schooling at Christ's Hospital." },
    { year: "1990–1992", event: "Holds a Junior Research Fellowship at Merton College, Oxford." },
    { year: "1991", event: "Completes his D.Phil. at Oxford with a thesis on laser cooling of atoms." },
    { year: "1993–1994", event: "Works at the École Normale Supérieure in Paris as a European post-doctoral fellow." },
    { year: "1995", event: "Begins a Royal Society University Research Fellowship at Oxford, held until 1999." },
    { year: "1995", event: "On 4 October, Physical Review Letters receives “Error Correcting Codes in Quantum Theory”, his seven-qubit code built from classical linear codes." },
    { year: "1996", event: "Posts “Multiple Particle Interference and Quantum Error Correction” on 30 January, with rate bounds for general quantum codes (Proceedings of the Royal Society A)." },
    { year: "1996", event: "The PRL paper is published on 29 July. He is a guest researcher at the Institute for Theoretical Physics, Santa Barbara, for part of the year and becomes a Fellow by Special Election of St Edmund Hall." },
    { year: "1996", event: "Posts a review of the linear ion trap as a quantum information processor (August) and his method for fault-tolerant recovery networks (November), later published in Physical Review Letters 78." },
    { year: "1997", event: "Posts his long review “Quantum Computing” on 12 August; it is published in Reports on Progress in Physics." },
    { year: "1999", event: "Becomes University Lecturer and Tutorial Fellow in Physics at Exeter College, Oxford, and is a Visiting Professor at the University of Innsbruck." },
    { year: "2000", event: "Receives the Maxwell Medal and Prize of the Institute of Physics for his work on quantum error correction." },
    { year: "2002", event: "Is awarded the title of Professor at Oxford, and posts a numerical study of fault-tolerance thresholds (Physical Review A, 2003)." },
    { year: "2006", event: "With D. M. Lucas, J. P. Home and colleagues, reports a deterministic entangling gate between two trapped calcium-40 ions; he is also a Visiting Professor at the University of Ulm that year." },
    { year: "2012–2021", event: "Publishes Oxford University Press textbooks: Relativity Made Relatively Easy (2012), Thermodynamics (2016) and a volume on general relativity and cosmology (2021)." },
  ],
  story: [
    {
      heading: "From Bath to the Clarendon Laboratory",
      paras: [
        "Andrew Steane was born in Bath in 1965 and went to school at Christ's Hospital before studying physics at Oxford, where he took his BA in 1987. He stayed on for doctoral research in atomic physics. His D.Phil., finished in 1991, was on laser cooling of atoms, the use of tuned laser light to slow atoms to within a tiny fraction of a degree of absolute zero, a family of methods that later made trapped-ion qubits possible.",
        "While finishing his doctorate he was elected to a Junior Research Fellowship at Merton College, Oxford, which he held from 1990 to 1992. He then spent 1993 and 1994 at the École Normale Supérieure in Paris as a European post-doctoral fellow. That move kept him inside the community that was learning to cool and steer atoms with light, the experimental craft that would later underpin trapped-ion and neutral-atom qubits.",
        "In 1995 he returned to Oxford with a Royal Society University Research Fellowship, a scheme that gives early-career scientists several years of independent research time. He held it until 1999. His own summary of his research describes the thread running through this period: high-precision experiments with atoms held under coherent control on one side, and on the other a theoretical interest in combining classical information theory with quantum mechanics.",
      ],
    },
    {
      heading: "The problem in 1995: can quantum information be protected at all?",
      paras: [
        "Peter Shor's factoring algorithm made a quantum computer worth building, and made a worry urgent. Every real qubit leaks information into its surroundings, and a long calculation needs billions of steps, so small errors pile up. Classical computers handle this with error-correcting codes that add a few check bits to each block of data.",
        "There were three good reasons to think none of this could work for qubits. First, the no-cloning theorem says that an unknown quantum state cannot be copied, so the naive idea of storing three copies of a qubit is ruled out. Second, measuring a qubit to check whether it is still correct generally collapses its superposition, which destroys the very information you wanted to protect. Third, quantum errors are continuous: a qubit can rotate by a tiny angle in any direction, not just flip from 0 to 1. A code would seemingly need to correct an infinite number of different errors.",
        "The way out was found in 1995. Shor posted a nine-qubit scheme, received by Physical Review A on 17 May 1995 and published that October, that used a quantum analogue of error-correcting codes to protect a stored qubit against independent errors on each of its physical carriers. Steane's own paper was received by Physical Review Letters on 4 October 1995. The Oxford physics department describes Steane as a co-discoverer of quantum error correction: Shor's paper appeared first, while Steane reached a different construction by his own route, through classical coding theory and an uncertainty relation for information.",
        "Both answers dodge the three objections. They spread the state over several qubits through entanglement instead of copying it. They never measure the encoded data directly; they measure only collective parity checks whose results reveal where an error happened without revealing what the stored state is. And measuring those checks forces any small continuous error to become either no error or one of a few discrete errors (a bit flip, a phase flip, or both), which the code can then undo. Measurement digitises the noise.",
      ],
    },
    {
      heading: "Two bases and an uncertainty relation for codes",
      paras: [
        "Steane's 1996 Physical Review Letters paper opens not with a circuit but with a new kind of uncertainty relation. A qubit register can be read in the usual basis, where the states are strings of 0s and 1s, or in a rotated basis obtained by applying a Hadamard gate to every qubit. Errors that flip bits are visible in the first basis. Errors that flip phases (the sign between terms in a superposition) are invisible there but show up as bit flips in the rotated basis. To protect a quantum state you therefore need protection in both bases at once.",
        "Steane showed there is a price. If A(n, d) is the largest number of n-bit codewords that are all at least distance d apart, then the paper proves a limit of the form A(n, d1) multiplied by A(n, d2) is at least 2 to the power n. In words: if a set of states is very well protected in one basis, with a large minimum distance, it must be poorly spread out in the other. This is the coding-theory version of the familiar fact that a state sharply defined in position is spread out in momentum.",
        "The constructive half of the paper uses a beautiful fact about linear codes. A linear code is a set of bit strings closed under addition modulo 2, defined by a parity-check matrix. If you take an equal superposition of all codewords of a linear code C and apply Hadamard gates to every qubit, you get an equal superposition of all codewords of the dual code, the set of strings that have even overlap with every codeword of C. So a parity check in one basis becomes a codeword condition in the other.",
        "For the main example, the PRL paper encodes states using the [7, 3, 4] simplex code, whose dual is the [7, 4, 3] Hamming code. Two orthogonal states, one built on the simplex code and one on its complement, form the 0 and 1 of a protected qubit, and their sum and difference are protected against sign errors in the rotated basis. The minimum distance of 3 in each basis lets the code correct any single error of either type. The paper also shows how a “Schrödinger cat” superposition spread over thousands of qubits, with an example of n = 5000, can be stabilised the same way.",
      ],
    },
    {
      heading: "The seven-qubit code in modern language",
      paras: [
        "Today the Steane code is usually described in the stabiliser formalism of the late 1990s, where a code is defined by a set of commuting Pauli operators, the stabilisers, that leave every encoded state unchanged. Measuring a stabiliser on a correctly encoded state always gives +1. If an error has occurred, some stabilisers give -1, and the pattern of plus and minus signs, the syndrome, points to the error. The code is written [[7,1,3]]: seven physical qubits, one logical qubit, distance three.",
        "The recipe for the Steane code is short. Write down the parity-check matrix of the classical Hamming code, a 3 by 7 grid of 0s and 1s whose columns are the binary numbers 1 to 7. Each row becomes two stabilisers: one made of X operators on the qubits where the row has a 1, which catches phase flips, and one made of Z operators on the same qubits, which catches bit flips. Three rows give six stabilisers. Every independent stabiliser halves the space of allowed states, so seven qubits (128 dimensions) cut by six stabilisers leave 2 dimensions, exactly one protected qubit.",
        "The X-type and Z-type stabilisers must commute for this to work, which requires every pair of rows to overlap on an even number of positions. The Hamming matrix passes this test, as the worked example below shows. This is the general CSS condition: a classical code that contains its own dual gives two halves that fit together. The encoded zero state is an equal superposition of the eight even-weight codewords of the Hamming code, which are exactly the eight words of the simplex code. The encoded one state uses the other eight Hamming codewords, those of odd weight.",
        "Two features make the code especially convenient. Because its X and Z stabilisers have the same pattern, applying a Hadamard gate to all seven qubits maps the code to itself and performs a logical Hadamard. A logical CNOT between two code blocks is just seven physical CNOTs applied qubit by qubit, and a logical phase gate is built in the same transversal way. Such transversal gates cannot spread one error into two inside a block. The missing piece is the T gate, which must be supplied through specially prepared magic states.",
      ],
      worked: {
        title: "Worked example: building the Steane code stabilisers from the Hamming matrix",
        steps: [
          "Take the Hamming parity-check matrix, whose columns are 1 to 7 in binary: row 1 = 0001111, row 2 = 0110011, row 3 = 1010101. Number the qubits 1 to 7 from left to right.",
          "Turn each row into an X-type stabiliser by putting X where the row has a 1 and the identity I where it has a 0: g1 = I I I X X X X, g2 = I X X I I X X, g3 = X I X I X I X.",
          "Turn the same rows into Z-type stabilisers: g4 = I I I Z Z Z Z, g5 = I Z Z I I Z Z, g6 = Z I Z I Z I Z. These six operators are the generators of the code.",
          "Check that they commute. An X-type and a Z-type operator commute when they overlap on an even number of qubits. Row 1 and row 2 share qubits 6 and 7 (two qubits). Row 1 and row 3 share qubits 5 and 7. Row 2 and row 3 share qubits 3 and 7. Each row overlaps itself on four qubits. All overlaps are even, so all six generators commute.",
          "Count the encoded qubits: 7 physical qubits minus 6 independent generators leaves 7 - 6 = 1 logical qubit.",
          "List the logical zero state. Adding the rows of the matrix in every combination gives eight strings: 0000000, 0001111, 0110011, 0111100, 1010101, 1011010, 1100110, 1101001. Each non-zero string has weight 4. The encoded zero is the equal superposition of these eight basis states, each with amplitude 1 divided by the square root of 8.",
          "Find the distance. The smallest-weight operator that maps the code to itself without being a stabiliser has weight 3. For example, the Hamming codeword 1110000 is not in the simplex code, so X X X I I I I acts as a logical X. Weight 3 means the code has distance 3 and corrects any single-qubit error.",
        ],
      },
    },
    {
      heading: "Reading the syndrome: how one error is found",
      paras: [
        "The decoding rule for the Steane code is a direct copy of the classical Hamming decoder, which is one reason it is so popular in teaching. Because the columns of the Hamming matrix are the binary numbers 1 to 7, a single bit error on position k produces a three-bit syndrome that simply spells out k in binary. The quantum version does this twice: the Z-type stabilisers spell out the position of a bit flip, and the X-type stabilisers spell out the position of a phase flip.",
        "A Y error, which is a bit flip and a phase flip on the same qubit, lights up both sets with the same position. An arbitrary small rotation of one qubit is a mixture of these possibilities plus no error at all. Measuring the stabilisers projects that mixture onto one definite outcome, and whichever outcome appears is then corrected. If no error occurred, both syndromes read 000 and nothing is done.",
        "The decoder also shows what the code cannot do. If two qubits suffer bit flips, the syndrome is the binary sum of their two positions, which looks exactly like a single error somewhere else. The decoder dutifully flips that third qubit, and the three flips together form a logical operator. The stored qubit is now wrong, and the code has no way of knowing. Distance three means one error is always fixed and two errors always cause trouble. That is the origin of the p-squared scaling used in the next section.",
      ],
      worked: {
        title: "Worked example: decoding a single bit-flip on qubit 5",
        steps: [
          "Suppose the encoded state suffers an X (bit-flip) error on qubit 5. X errors anticommute with Z-type stabilisers that act on qubit 5, and commute with all X-type stabilisers.",
          "Measure g4 = I I I Z Z Z Z. It acts on qubits 4, 5, 6, 7, which include qubit 5, so it returns -1. Record bit 1.",
          "Measure g5 = I Z Z I I Z Z. It acts on qubits 2, 3, 6, 7, which do not include qubit 5, so it returns +1. Record bit 0.",
          "Measure g6 = Z I Z I Z I Z. It acts on qubits 1, 3, 5, 7, which include qubit 5, so it returns -1. Record bit 1.",
          "The Z-type syndrome reads 101. In binary, 101 = 4 + 0 + 1 = 5. The X-type stabilisers all return +1, so the X-type syndrome is 000 and there is no phase error.",
          "Apply X to qubit 5. Since X times X is the identity, the error is removed and the encoded state is restored exactly, without anyone learning whether it held a logical 0, a logical 1 or any superposition.",
          "Now try two errors, X on qubits 2 and 5. The syndrome is 010 added to 101, which is 111 = 7. The decoder flips qubit 7, leaving X on qubits 2, 5 and 7. The string 0100101 is a Hamming codeword of odd weight, so this combination is a logical X: the code has failed silently.",
        ],
      },
    },
    {
      heading: "General codes: the rate bounds of 1996",
      paras: [
        "The seven-qubit code protects one qubit against one error. A working computer needs codes that cope with many errors in larger blocks, and in the first months of 1996 two papers tackled this at the same time. Robert Calderbank and Peter Shor posted “Good Quantum Error-Correcting Codes Exist” on 3 January 1996, later published in Physical Review A. Steane posted “Multiple Particle Interference and Quantum Error Correction” on 30 January 1996, published in the Proceedings of the Royal Society A. Both build quantum codes out of pairs of classical linear codes, and the resulting family is now called CSS codes after all three authors.",
        "Steane's paper considers K qubits of information encoded into n qubits so that arbitrary decoherence of up to x of them can be undone. He shows that codes exist whose rate K/n is at least 1 - 2H(2x/n), and that no code of this type can do better than 1 - 2H(x/n), where H is the binary entropy function familiar from Shannon's information theory. Calderbank and Shor's abstract states the same achievable rate, 1 - 2H(2t/n), in their own notation. The factor of two reflects the two kinds of error, bit and phase flips, each handled by its own classical code.",
        "The consequence Steane emphasised in his abstract is about scaling. If the fraction of qubits that go wrong is below a fixed level, then decoherence can be suppressed exponentially for only a polynomial increase in computing resources. So, in principle, quantum computation could be made reliable at realistic levels of decoherence. The same paper also notes an application to communication, where the methods can isolate a quantum channel from noise and eavesdropping, an idea he called quantum privacy amplification.",
      ],
      table: {
        caption: "Rate bounds from Steane's 1996 Royal Society paper, evaluated for three error fractions x/n (H is the binary entropy in bits; values computed by QuantumAtlas)",
        head: ["Fraction of qubits that may fail, x/n", "Achievable rate, 1 - 2H(2x/n)", "Upper limit, 1 - 2H(x/n)"],
        rows: [
          ["0.01", "0.717", "0.838"],
          ["0.02", "0.515", "0.717"],
          ["0.05", "0.062", "0.427"],
        ],
      },
    },
    {
      heading: "Fault tolerance and Steane-style syndrome extraction",
      paras: [
        "A code on its own is not enough. The circuits that measure the stabilisers are built from the same noisy gates as the rest of the computer, and a single faulty gate in a syndrome measurement can push errors into several data qubits at once, turning one correctable error into two uncorrectable ones. The earlier approach, now called Shor-style extraction, measures each stabiliser separately with its own specially prepared and checked cat state. That method works but is expensive.",
        "Steane's November 1996 paper “Active stabilisation, quantum computation and quantum state synthesis”, published in Physical Review Letters 78, proposed a different way to build what he called recovery networks, and argued that it performs substantially better than the earlier designs. The idea, now called Steane-style syndrome extraction, is to prepare an entire encoded ancilla block in a known logical state, verify it, and then couple it to the data block with transversal CNOT gates. The ancilla is then measured qubit by qubit.",
        "To find bit flips, the ancilla is prepared in the encoded plus state, which is a superposition of all sixteen Hamming codewords. Transversal CNOTs from data to ancilla copy any X errors onto the ancilla, while the logical information stays hidden because the ancilla already contains every codeword equally. Measuring the seven ancilla qubits gives a seven-bit string: a random Hamming codeword plus the error pattern. Multiplying that string by the parity-check matrix gives the syndrome. Phase flips are found the same way with an ancilla in the encoded zero state, with the CNOT direction reversed and the measurement made in the rotated basis.",
        "The advantages are practical. All three syndrome bits of each type come out of one interaction, rather than three separate cat-state measurements. Each data qubit interacts with exactly one ancilla qubit in each step, so a single gate fault cannot spread within a block.  The cost is that the ancilla block must be prepared and checked very carefully, because a bad ancilla would copy its own errors back onto the data. His title also made the point that error correction is a form of state synthesis: the network keeps rebuilding a clean encoded state.",
      ],
      table: {
        caption: "Ancilla qubits for one round of syndrome extraction on the Steane code, before verification qubits and repetition (counting by QuantumAtlas)",
        head: ["Method", "What is measured", "Ancilla qubits per round", "Interactions per data qubit"],
        rows: [
          ["Shor-style (one cat state per stabiliser)", "6 stabilisers of weight 4", "6 × 4 = 24", "2 to 6 (qubit 1 is in one row of the matrix, qubit 7 in all three)"],
          ["Steane-style (one encoded block per error type)", "2 encoded ancilla blocks", "2 × 7 = 14", "2, one CNOT per block"],
        ],
      },
    },
    {
      heading: "Thresholds, overhead and the cost of reliability",
      paras: [
        "The threshold theorem says that if each physical operation fails less often than some threshold value, codes can push the logical error rate as low as needed at modest cost. The value of that threshold depends on assumptions about noise, measurement speed and connectivity, and Steane worked for years to pin it down for realistic designs.",
        "His 2002 paper “Overhead and noise threshold of fault-tolerant quantum error correction”, published in Physical Review A in 2003, studied complete fault-tolerant recovery networks numerically for several CSS codes, including concatenated versions of the seven-qubit code and of the 23-qubit Golay code. It separates the failure rate of gates (written gamma) from the failure rate of idle memory (epsilon), and it allows for the time t_m needed for measurement and classical processing. Under most conditions it found that codes built on the Golay code tolerate more noise than those built on the seven-qubit code.",
        "The threshold values in the abstract show how strongly the answer depends on the details. When memory is as noisy as gates and measurement takes one time step, the threshold gate error is about 1 in 1,000. If memory is a hundred times quieter, it rises to about 3 in 1,000. If measurement and classical processing take 100 steps, during which the data must wait, the threshold falls to 1 in 10,000 unless memory is also quiet. The paper describes the improvement in tolerated memory noise over earlier calculations as about an order of magnitude. All of these values assume that moving information around the computer is free, which no real device achieves.",
      ],
      table: {
        caption: "Threshold gate error γ0 for fault-tolerant recovery, as reported in the abstract of Steane's 2003 Physical Review A paper (information transport assumed free)",
        head: ["Memory noise relative to gate noise, ε/γ", "Measurement time t_m (in gate steps)", "Threshold gate error γ0"],
        rows: [
          ["1", "1", "0.001"],
          ["0.01", "1", "0.003"],
          ["1", "100", "0.0001"],
          ["0.01", "100", "0.002"],
        ],
      },
    },
    {
      heading: "From p to p squared: estimating the logical error rate",
      paras: [
        "A useful rule of thumb for any distance-3 code is that the logical error rate per round scales as p_L ≈ c × p², where p is the physical error rate and c is a constant that counts the ways two faults can combine into a logical failure. One fault is always corrected; it takes two to break the code. The constant c depends on the code and, more importantly, on the noise model and the circuit used to measure the syndrome.",
        "For the simplest model, in which each of the seven data qubits independently suffers a bit flip with probability p and the syndrome is read perfectly, any two flips cause a failure, as the decoding example showed. There are 7 × 6 / 2 = 21 ways to choose two qubits, so c = 21 is a fair estimate. Exact binomial arithmetic agrees closely: at p = 0.001 it gives 2.09 × 10^-5, against 21 × 10^-6 = 2.1 × 10^-5 from the rule.",
        "Real circuits are much less forgiving. Every syndrome round adds dozens of extra gates, each of which can fail, so the count of dangerous fault pairs rises into the hundreds or more. The worked table below uses c = 1,000 as an illustrative assumption for circuit-level noise, not as a measured number. With that assumption, the break-even point, where encoding stops helping, sits at p = 1/c = 0.001, in the same range as the threshold values in Steane's 2003 paper.",
      ],
      worked: {
        title: "Worked example: logical error rate p_L ≈ c × p² for the Steane code",
        steps: [
          "Assumption A (data errors only, perfect syndrome reading): c = 21, the number of pairs of qubits among 7. Assumption B (illustrative circuit-level noise): c = 1,000. Neither value is a measurement; they bracket simple and pessimistic cases.",
          "At p = 10^-2: model A gives 21 × 10^-4 = 2.1 × 10^-3, about five times better than an unprotected qubit. Model B gives 1,000 × 10^-4 = 0.1, ten times worse than an unprotected qubit. Encoding hurts here.",
          "At p = 10^-3: model A gives 21 × 10^-6 = 2.1 × 10^-5. Model B gives 1,000 × 10^-6 = 10^-3, exactly equal to p. This is the break-even or pseudo-threshold for model B.",
          "At p = 10^-4: model A gives 2.1 × 10^-7. Model B gives 1,000 × 10^-8 = 10^-5, ten times better than the bare qubit.",
          "The pseudo-threshold in each model is p* = 1/c: about 0.048 for model A and 0.001 for model B. Below p*, every factor of 10 improvement in hardware gives a factor of 100 improvement in the logical qubit.",
        ],
      },
      table: {
        caption: "Logical error rate per round for a distance-3 code under the two stated assumptions (c = 21 and c = 1,000), compared with the unprotected physical error rate",
        head: ["Physical error rate p", "p_L with c = 21", "p_L with c = 1,000", "Does encoding help under c = 1,000?"],
        rows: [
          ["10^-2", "2.1 × 10^-3", "1.0 × 10^-1", "No, ten times worse"],
          ["10^-3", "2.1 × 10^-5", "1.0 × 10^-3", "Break-even"],
          ["10^-4", "2.1 × 10^-7", "1.0 × 10^-5", "Yes, ten times better"],
        ],
      },
    },
    {
      heading: "Concatenation: codes inside codes",
      paras: [
        "One distance-3 code turns p into roughly c × p². To go further, the early fault-tolerance papers used concatenation: encode each of the seven physical qubits of a Steane block in its own Steane block, and repeat. At level 1 a logical qubit uses 7 physical qubits, at level 2 it uses 49, at level 3 it uses 343. If each level squares the error rate (relative to the threshold), the logical error falls doubly exponentially with the number of levels while the qubit count grows only exponentially, which is the essence of the threshold theorem.",
        "A convenient way to write this is p_L(L) = p_th × (p / p_th)^(2^L), where p_th = 1/c and L is the number of levels. With p_th = 10^-3 and hardware at p = 10^-4, the ratio p / p_th is 0.1, and each level squares it. Three levels already reach 10^-11 per operation, enough for a calculation with billions of steps. The cost is 343 physical data qubits per logical qubit, before counting ancillas for syndrome extraction, which in Steane-style schemes add at least two more blocks of the same size at each level.",
      ],
      worked: {
        title: "Worked example: qubit counts and error rates for concatenated Steane codes",
        steps: [
          "Assume a threshold p_th = 10^-3 (equivalent to c = 1,000 in the previous example) and physical error rate p = 10^-4. Then p / p_th = 0.1.",
          "Level 1: 7 physical data qubits. Error rate p_th × 0.1^2 = 10^-3 × 10^-2 = 10^-5.",
          "Level 2: 7 × 7 = 49 data qubits. Error rate 10^-3 × 0.1^4 = 10^-7.",
          "Level 3: 49 × 7 = 343 data qubits. Error rate 10^-3 × 0.1^8 = 10^-11.",
          "Level 4: 343 × 7 = 2,401 data qubits. Error rate 10^-3 × 0.1^16 = 10^-19.",
          "Ancillas: Steane-style extraction uses at least two encoded ancilla blocks per data block at each level, so a rough total for level 3 is three times 343, or about 1,000 physical qubits per logical qubit, plus verification qubits.",
        ],
      },
      table: {
        caption: "Concatenated Steane code, assuming p = 10^-4 and p_th = 10^-3 (data qubits only; ancillas add roughly a factor of three)",
        head: ["Level L", "Data qubits 7^L", "Logical error rate per operation", "Golay code data qubits 23^L"],
        rows: [
          ["1", "7", "10^-5", "23"],
          ["2", "49", "10^-7", "529"],
          ["3", "343", "10^-11", "12,167"],
          ["4", "2,401", "10^-19", "279,841"],
        ],
      },
    },
    {
      heading: "Ion traps at Oxford",
      paras: [
        "Steane never treated error correction as pure mathematics. In August 1996 he posted an introductory review titled “The Ion Trap Quantum Information Processor”, aimed at linking information theory with the practical business of trapping ions. Using calcium ions for his example numbers, he estimated that with passive stabilisation alone a linear trap could manage about 200 computing operations on 10 ions, and argued that error correction could stretch this considerably.",
        "His Oxford physics page credits him with starting Oxford's ion-trap quantum computing experiments, which are now led by David Lucas, Chris Ballance and others, with what Steane calls “some continuing contribution from me”.",
        "A representative result from the earlier experimental period is a 2006 paper in the New Journal of Physics with J. P. Home, M. J. McDonnell, D. M. Lucas, D. N. Stacey and others. The team stored qubits in the spin states of two calcium-40 ions and used a universal two-qubit gate to drive them from a product state into a maximally entangled state deterministically, reaching a fidelity of 83 percent. They also introduced a tomography method designed to stay reliable in the presence of experimental noise and drift, and measured an entanglement of formation of 0.54.",
      ],
    },
    {
      heading: "The 1998 review and teaching the field",
      paras: [
        "In August 1997 Steane posted a long review simply titled “Quantum Computing”, published in Reports on Progress in Physics. It was written for physicists who had not followed the information-theory literature, and it starts from the classical foundations: Shannon's theorem, error-correcting codes, Turing machines and computational complexity. It then sets out the principles of quantum mechanics and the EPR experiment, and argues that entanglement, through the correlations Bell studied, is what separates quantum from classical information theory.",
        "The second half of the review surveys the uses of entanglement as a resource: key distribution, teleportation, data compression, error correction, the universal quantum computer and quantum algorithms. It ends with the experiments then running on small processors built from ion traps, high-quality optical cavities and NMR.",
        "Teaching remained a large part of his work. After becoming a Tutorial Fellow in Physics at Exeter College in 1999, he wrote several undergraduate textbooks for Oxford University Press that, as his Oxford page puts it, aim at self-study and understanding in depth. They include The Wonderful World of Relativity (2011) for general readers, Relativity Made Relatively Easy (2012), Thermodynamics: A Complete Undergraduate Course (2016) and a second relativity volume on general relativity and cosmology (2021). His personal pages also host substantial lecture notes on electromagnetism, quantum physics, thermal and atomic physics, and a tutorial on quantum error correction.",
      ],
    },
    {
      heading: "The Steane code on real hardware",
      paras: [
        "For two decades the seven-qubit code was mostly a paper exercise, because no device could run it with real-time correction. In July 2021 a trapped-ion team, with C. Ryan-Anderson as first author, posted a paper on real-time fault-tolerant error correction using the [[7,1,3]] colour code, which is the Steane code described in geometric form, on a ten-qubit QCCD trapped-ion computer.",
        "That team ran repeated rounds of syndrome measurement with a decoder that acted in real time, applying corrections either in software (as a Pauli frame update) or as physical gates. The logical qubit's average error in state preparation and measurement was 1.7(6) × 10^-3, compared with 2.4(8) × 10^-3 for the individual physical qubits. The logical figure is lower, though the uncertainties overlap. The team also prepared an encoded magic state with error below the level needed for magic-state distillation, and used simulations to identify hardware upgrades needed to reach the pseudo-threshold.",
        "In November 2021 a team with Lukas Postler as first author posted a demonstration of a fault-tolerant universal set of gates on two logical qubits, each encoded in the seven-qubit colour code on a trapped-ion computer, published in Nature in 2022. They carried out a logical CNOT between the two blocks, prepared a logical magic state fault-tolerantly and used it to teleport a logical T gate. Their key claim is that the fault-tolerant version beat a non-fault-tolerant version of the same operations. Neither paper shows a logical qubit that is clearly better than the best physical qubit across every operation: the reported numbers sit near break-even and depend on the operation measured, and a seven-qubit code alone cannot reach the error rates a long algorithm needs.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "The seven-qubit Steane code",
      year: "1995–1996",
      description:
        "In a Physical Review Letters paper received in October 1995 and published in July 1996, Steane built a quantum code from the classical simplex and Hamming codes that protects one qubit stored in seven against any single-qubit error. The construction corrects bit flips and phase flips with the same classical code, gives a decoder that reads the error position as a binary number, and allows Hadamard, phase and CNOT gates to be applied qubit by qubit.",
    },
    {
      title: "Co-founding the CSS family of quantum codes",
      year: "1996",
      description:
        "In a Royal Society paper posted in January 1996, independently of Calderbank and Shor, Steane showed how pairs of classical linear codes give quantum codes for many errors, with achievable rate at least 1 - 2H(2x/n) and an upper limit of 1 - 2H(x/n). The resulting Calderbank-Shor-Steane codes remain one of the main families used in fault-tolerance research.",
    },
    {
      title: "Steane-style fault-tolerant syndrome extraction",
      year: "1996–1997",
      description:
        "His paper on active stabilisation, posted in November 1996 and published in Physical Review Letters 78, proposed recovery networks that couple a verified encoded ancilla block to the data with transversal CNOTs and read out a full classical word. The method extracts all syndrome bits of one type in a single interaction and limits the spread of faults, and it is still a standard option in fault-tolerant designs.",
    },
    {
      title: "Threshold and overhead estimates for realistic networks",
      year: "2002–2003",
      description:
        "His 2003 Physical Review A study simulated complete fault-tolerant recovery for several CSS codes, separating gate noise, memory noise and measurement time. It reported threshold gate errors from about 10^-4 to 3 × 10^-3 depending on those parameters, and found that Golay-based concatenation usually beats Hamming-based concatenation.",
    },
    {
      title: "Starting Oxford's ion-trap quantum computing programme",
      year: "1996–2006",
      description:
        "Steane's 1996 review linked error-correction theory with linear ion traps, estimating about 200 operations on 10 calcium ions without active correction. He started Oxford's ion-trap experiments, which produced results such as deterministic entanglement of two calcium-40 ions with 83 percent fidelity in 2006, and which are now led by David Lucas, Chris Ballance and others.",
    },
  ],
  honors: [
    { year: "1995", name: "Royal Society University Research Fellowship (held 1995–1999)" },
    { year: "2000", name: "Maxwell Medal and Prize, Institute of Physics, for work on quantum error correction" },
  ],
  publications: [
    {
      title: "Error Correcting Codes in Quantum Theory",
      year: "1996",
      venue: "Physical Review Letters 77, 793",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.793",
    },
    {
      title: "Multiple Particle Interference and Quantum Error Correction",
      year: "1996",
      venue: "Proceedings of the Royal Society A (arXiv quant-ph/9601029)",
      url: "https://arxiv.org/abs/quant-ph/9601029",
    },
    {
      title: "The Ion Trap Quantum Information Processor",
      year: "1996",
      venue: "Applied Physics B (arXiv quant-ph/9608011)",
      url: "https://arxiv.org/abs/quant-ph/9608011",
    },
    {
      title: "Active stabilisation, quantum computation and quantum state synthesis",
      year: "1996",
      venue: "Physical Review Letters 78, 2252 (arXiv quant-ph/9611027)",
      url: "https://arxiv.org/abs/quant-ph/9611027",
    },
    {
      title: "Quantum Computing",
      year: "1998",
      venue: "Reports on Progress in Physics 61 (arXiv quant-ph/9708022)",
      url: "https://arxiv.org/abs/quant-ph/9708022",
    },
    {
      title: "Overhead and noise threshold of fault-tolerant quantum error correction",
      year: "2003",
      venue: "Physical Review A 68, 042322 (arXiv quant-ph/0207119)",
      url: "https://arxiv.org/abs/quant-ph/0207119",
    },
    {
      title: "Deterministic entanglement and tomography of ion spin qubits (with J. P. Home, D. M. Lucas and others)",
      year: "2006",
      venue: "New Journal of Physics (arXiv quant-ph/0603273)",
      url: "https://arxiv.org/abs/quant-ph/0603273",
    },
  ],
  legacy: [
    "The Steane code is a common first example for anyone learning how a stabiliser code works. It is small enough to write out by hand, its stabilisers come straight from a familiar classical code, and its decoder reads an error position as a binary number.",
    "The CSS construction that Steane developed alongside Calderbank and Shor is far more general than the seven-qubit code. The surface code, the colour codes and many of the newer quantum low-density parity-check codes are CSS codes, built from pairs of classical parity checks that fit together in the way Steane's 1996 papers described.",
    "Steane-style syndrome extraction, with verified encoded ancillas coupled transversally to the data, remains one of the standard ways to measure stabilisers fault-tolerantly, alongside Shor-style cat states and later methods such as flag qubits. His threshold studies stressed that memory noise and measurement time matter as much as gate fidelity.",
    "At Oxford, the ion-trap programme he started continues under David Lucas, Chris Ballance and colleagues. Since 2021 trapped-ion teams elsewhere have run his code as a colour code with real-time decoding and fault-tolerant universal gates, so a construction first written down in 1995 is still a live benchmark for hardware.",
  ],
  misconceptions: [
    {
      myth: "Andrew Steane invented quantum error correction on his own.",
      fact: "Peter Shor's nine-qubit scheme was received by Physical Review A in May 1995 and published that October, before Steane's paper appeared. Steane's work, received in October 1995, was independent and took a different route through classical linear codes. His own department describes him as a co-discoverer of quantum error correction.",
    },
    {
      myth: "The Steane code is the smallest code that can correct any single-qubit error.",
      fact: "The five-qubit code is smaller and exactly meets the counting limit of 32 states for five qubits. The Steane code uses two more qubits in exchange for the CSS structure, which gives a simple decoder and transversal CNOT, Hadamard and phase gates.",
    },
    {
      myth: "A distance-3 code like the Steane code always improves a qubit.",
      fact: "It only helps below a break-even error rate. If syndrome circuits are noisy, two-fault events become common and the encoded qubit can be worse than a bare one. With an assumed c = 1,000, encoding hurts at p = 10^-2 and only helps once p falls below about 10^-3.",
    },
  ],
  faq: [
    {
      q: "Why does it use the Hamming code?",
      a: "The Hamming code has two properties that make it ideal. Its parity-check columns are the binary numbers 1 to 7, so a single error announces its own position. And it contains its own dual code, the [7,3,4] simplex code, which is exactly the condition needed for the X-type and Z-type checks to commute. Steane's 1995 paper used this pair of codes, the simplex code and its dual, to build the encoded states.",
    },
    {
      q: "What does CSS stand for?",
      a: "Calderbank-Shor-Steane. Robert Calderbank and Peter Shor posted “Good Quantum Error-Correcting Codes Exist” on 3 January 1996, and Steane posted “Multiple Particle Interference and Quantum Error Correction” on 30 January 1996. Both showed how two classical linear codes can be combined into a quantum code, one handling bit flips and the other phase flips, and both gave the achievable rate 1 - 2H(2t/n) for long codes. The family is named after all three authors.",
    },
    {
      q: "How is Steane-style error correction different from Shor-style?",
      a: "Shor-style extraction measures each stabiliser separately with its own verified cat state. Steane-style extraction prepares a whole encoded ancilla block, couples it to the data with one CNOT per qubit, and measures all seven ancilla qubits, from which the full syndrome of one type is computed classically. It needs fewer interactions per data qubit, but relies on carefully verified ancilla blocks, since a faulty ancilla would pass its errors to the data.",
    },
    {
      q: "Which gates can be done easily on the Steane code?",
      a: "The CNOT, Hadamard and phase gates can all be done transversally, meaning qubit by qubit across the block, which stops a single fault from spreading inside the block. The T gate cannot be done this way. It is supplied by preparing an encoded magic state and teleporting it into the computation, which is exactly what a 2021 trapped-ion experiment led by Lukas Postler demonstrated on two seven-qubit colour-code blocks.",
    },
    {
      q: "What is the difference between the Steane code and the seven-qubit colour code?",
      a: "They are the same code described in two ways. The colour-code picture places the seven qubits on the corners of a triangle split into three coloured faces, with one X check and one Z check on each face. The four qubits around each face match the four 1s in a row of the Hamming parity-check matrix. Experimental papers, such as the 2021 paper by Ryan-Anderson and colleagues, often use the colour-code name [[7,1,3]].",
    },
    {
      q: "Did Steane work on experiments as well as theory?",
      a: "Yes. His doctorate was in laser cooling of atoms, and his Oxford page credits him with starting Oxford's ion-trap quantum computing experiments, now led by David Lucas, Chris Ballance and others. He is a co-author of experimental papers such as the 2006 demonstration of deterministic entanglement between two calcium-40 ions with 83 percent fidelity, published in the New Journal of Physics.",
    },
    {
      q: "What honours has Andrew Steane received?",
      a: "The short biography on his Oxford pages lists the Maxwell Medal and Prize of the Institute of Physics in 2000, awarded for his work on quantum error correction. He held a Royal Society University Research Fellowship from 1995 to 1999, the years in which that work was done, and was awarded the title of Professor at Oxford in 2002.",
    },
    {
      q: "Where does he work and what does he research now?",
      a: "He is Professor of Physics in Atomic and Laser Physics at the University of Oxford, based in the Clarendon Laboratory, and a Fellow of Exeter College. His department page lists quantum information, the ion-trap quantum computer, electromagnetic self-force (radiation reaction), limits to quantum coherence and quantum measurement as research interests, and he has written undergraduate textbooks on relativity and thermodynamics.",
    },
  ],
  related: [
    { label: "Steane code", href: "/dictionary/steane-code" },
    { label: "CSS code", href: "/dictionary/css-code" },
    { label: "Stabiliser code", href: "/dictionary/stabilizer-code" },
    { label: "Syndrome measurement", href: "/dictionary/syndrome-measurement" },
    { label: "Concatenated code", href: "/dictionary/concatenated-code" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Colour code", href: "/dictionary/color-code" },
    { label: "Trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
    { label: "Quantum error correction lesson", href: "/learn/quantum-error-correction" },
    { label: "Quantum error correction lab", href: "/quantum-error-correction-lab" },
  ],
  relatedPeople: ["peter-shor", "robert-calderbank", "daniel-gottesman", "emanuel-knill", "raymond-laflamme", "john-preskill"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Prof Andrew Steane, University of Oxford Department of Physics",
      url: "https://www.physics.ox.ac.uk/our-people/steane",
      note: "Department profile: title of Professor of Physics, Atomic and Laser Physics sub-department, research interests, description as co-discoverer of quantum error correction and initiator of Oxford's ion-trap experiments now run by Lucas, Ballance and others.",
    },
    {
      title: "Andrew M. Steane, short biography (PDF on his Oxford pages)",
      url: "https://users.physics.ox.ac.uk/~Steane/short_biog.pdf",
      note: "Birth year and place (1965, Bath), schooling, BA 1987, D.Phil. 1991 on laser cooling, fellowships and posts with dates, visiting appointments, title of Professor 2002, and the 2000 Maxwell Medal and Prize.",
    },
    {
      title: "Andrew M. Steane, personal home page, University of Oxford",
      url: "https://users.physics.ox.ac.uk/~Steane/",
      note: "Fellowship of Exeter College, research summary, list of Oxford University Press books with years, lecture notes and quantum error correction tutorial pages.",
    },
    {
      title: "Error Correcting Codes in Quantum Theory, Physical Review Letters 77, 793 (APS abstract page)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.793",
      note: "Received 4 October 1995, published 29 July 1996, Clarendon Laboratory affiliation, abstract on the uncertainty relation and the link to linear codes.",
    },
    {
      title: "Error Correcting Codes in Quantum Theory (author's PDF of the PRL paper)",
      url: "https://users.physics.ox.ac.uk/~Steane/qec/Steane_PRL95.pdf",
      note: "Checked the use of the [7,3,4] simplex code and its dual [7,4,3] Hamming code, the inequality A(n,d1)A(n,d2) ≥ 2^n, correction in two bases and the n = 5000 cat-state example.",
    },
    {
      title: "Multiple Particle Interference and Quantum Error Correction (arXiv quant-ph/9601029)",
      url: "https://arxiv.org/abs/quant-ph/9601029",
      note: "Posting date 30 January 1996, Royal Society DOI, and the rate bounds 1 - 2H(2x/n) and 1 - 2H(x/n), plus the quantum privacy amplification remark.",
    },
    {
      title: "Good Quantum Error-Correcting Codes Exist, Calderbank and Shor (arXiv quant-ph/9512032)",
      url: "https://arxiv.org/abs/quant-ph/9512032",
      note: "Posting date 3 January 1996, Physical Review A DOI and the asymptotic rate 1 - 2H(2t/n), used to describe the parallel CSS work.",
    },
    {
      title: "Scheme for reducing decoherence in quantum computer memory, Shor (APS abstract page)",
      url: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.52.R2493",
      note: "Received 17 May 1995, published 1 October 1995 in Physical Review A 52; used to date Shor's scheme relative to Steane's paper.",
    },
    {
      title: "The Ion Trap Quantum Information Processor (arXiv quant-ph/9608011)",
      url: "https://arxiv.org/abs/quant-ph/9608011",
      note: "Posting date August 1996 and the estimate of about 200 operations on 10 calcium ions with passive stabilisation alone.",
    },
    {
      title: "Active stabilisation, quantum computation and quantum state synthesis (arXiv quant-ph/9611027)",
      url: "https://arxiv.org/abs/quant-ph/9611027",
      note: "Posting date 16 November 1996, PRL 78 DOI, and the abstract's claims on recovery networks and error correction as state synthesis.",
    },
    {
      title: "Quantum Computing, review (arXiv quant-ph/9708022)",
      url: "https://arxiv.org/abs/quant-ph/9708022",
      note: "Posting date 12 August 1997, Reports on Progress in Physics DOI, and the topics covered from Shannon's theorem to ion-trap, cavity and NMR experiments.",
    },
    {
      title: "Overhead and noise threshold of fault-tolerant quantum error correction (arXiv quant-ph/0207119)",
      url: "https://arxiv.org/abs/quant-ph/0207119",
      note: "Posting date July 2002, Physical Review A 68, 042322, the four threshold values in the abstract and the Golay versus Hamming comparison.",
    },
    {
      title: "Deterministic entanglement and tomography of ion spin qubits (arXiv quant-ph/0603273)",
      url: "https://arxiv.org/abs/quant-ph/0603273",
      note: "Author list including Steane and Lucas, calcium-40 spin qubits, 83 percent entangled-state fidelity and entanglement of formation 0.54.",
    },
    {
      title: "Realization of real-time fault-tolerant quantum error correction (arXiv 2107.07505)",
      url: "https://arxiv.org/abs/2107.07505",
      note: "July 2021 trapped-ion run of the [[7,1,3]] colour code on a ten-qubit QCCD machine; logical SPAM error 1.7(6) × 10^-3 versus physical 2.4(8) × 10^-3.",
    },
    {
      title: "Demonstration of fault-tolerant universal quantum gate operations (arXiv 2111.12654)",
      url: "https://arxiv.org/abs/2111.12654",
      note: "November 2021 demonstration, published in Nature, of a logical CNOT and a teleported T gate on two seven-qubit colour-code blocks using flag fault tolerance.",
    },
  ],
};
