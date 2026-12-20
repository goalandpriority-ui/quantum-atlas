import type { Person } from "../people";

export const person: Person = {
  slug: "william-wootters",
  name: "William Wootters",
  nationality: "Not stated in the sources we checked",
  field: "Quantum information theory and the foundations of quantum mechanics",
  affiliations: [
    "Williams College, Department of Physics (faculty from 1982; Barclay Jermain Professor of Natural Philosophy)",
    "University of Texas at Austin (PhD 1980)",
    "Stanford University (BS 1973)",
    "Visiting posts: Santa Fe Institute (1989–1990), University of Montreal (1994), IBM Watson Research Center (1995 and 1998), Perimeter Institute (2009), Kigali Institute of Science and Technology (2010)",
  ],
  era: "foundations",
  shortBio:
    "Williams College theorist who proved in 1982, with Wojciech Zurek, that an unknown quantum state cannot be copied, co-wrote the 1993 teleportation paper and found the two-qubit entanglement formula.",
  whyTheyMatter:
    "Three results that every quantum information course now teaches carry William Wootters’s name. In 1982 he and Wojciech Zurek showed in Nature that the linearity of quantum mechanics forbids a machine that copies arbitrary unknown states, which is why eavesdropping on quantum key distribution leaves traces and why qubits cannot be backed up. In 1993 he was one of six authors who showed how an unknown state can be sent using shared entanglement and two classical bits. In 1997 and 1998 he found a closed formula for the entanglement of any two-qubit state, the concurrence, which experimenters still use to report how entangled their qubits are. He did nearly all of this from a liberal arts college, often with undergraduates.",
  life: [
    { year: "1973", event: "Receives a BS from Stanford University." },
    { year: "1979", event: "Meets Asher Peres, then visiting John Wheeler at the University of Texas at Austin; among the problems they discuss is mutually unbiased measurements, which Wootters later named as the starting point of a 2004 paper." },
    { year: "1980", event: "Receives a PhD from the University of Texas at Austin for “The Acquisition of Information from Quantum Measurements”; the Mathematics Genealogy Project lists Linda Reichl and John Wheeler as advisors." },
    { year: "1981", event: "Ivanovic shows that complete sets of mutually unbiased bases exist in every prime dimension, a result Wootters would later extend." },
    { year: "1982", event: "Joins the physics faculty of Williams College in Williamstown, Massachusetts." },
    { year: "1982", event: "In August, sends “A single quantum cannot be cloned”, written with Wojciech Zurek, to Nature; it appears in volume 299 in October. Dennis Dieks’s independent proof reaches Physics Letters six days later." },
    { year: "1989", event: "With Fields, publishes the construction of complete sets of mutually unbiased bases in prime-power dimensions (Annals of Physics 191, 363), and begins a year (1989–1990) as a visiting researcher at the Santa Fe Institute." },
    { year: "1991", event: "With Asher Peres, publishes “Optimal detection of quantum information” in Physical Review Letters 66, the result that led to teleportation." },
    { year: "1993", event: "The teleportation paper by Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters appears in Physical Review Letters on 29 March." },
    { year: "1996", event: "With Bennett, DiVincenzo and Smolin, posts “Mixed state entanglement and quantum error correction” on 23 April; it is published in Physical Review A volume 54." },
    { year: "1997", event: "Hill and Wootters conjecture a two-qubit entanglement formula and prove it for a special class of states (Physical Review Letters 78); on 12 September Wootters posts the proof for all two-qubit states (Physical Review Letters 80, 1998)." },
    { year: "1999", event: "With Valerie Coffman and Joydip Kundu, posts “Distributed Entanglement” on 13 July, the tangle inequality for three qubits (Physical Review A 61, 2000)." },
    { year: "2000", event: "Elected a Fellow of the American Physical Society." },
    { year: "2004", event: "Posts “Quantum measurements and finite geometry” on 4 June; with Kathleen Gibbons and Matthew Hoffman, publishes a discrete phase space built on finite fields (Physical Review A 70)." },
    { year: "2006", event: "Receives the International Quantum Communications Award at a ceremony in Tsukuba, Japan, on 2 December." },
    { year: "2007", event: "Receives the American Physical Society’s Prize to a Faculty Member for Research in an Undergraduate Institution, presented in March in Denver." },
  ],
  story: [
    {
      heading: "Stanford, Texas and a thesis about information",
      paras: [
        "William Kent Wootters took a BS at Stanford University in 1973 and moved to the University of Texas at Austin for graduate study. His doctorate came in 1980. The Mathematics Genealogy Project records the dissertation title as “The Acquisition of Information from Quantum Measurements” and lists two advisors, Linda Elizabeth Reichl and John Archibald Wheeler. The American Physical Society’s 2007 prize announcement describes it as a thesis in the foundations of quantum mechanics.",
        "The thesis title names the theme that runs through his whole career. A quantum measurement does not read off a state the way a ruler reads off a length. It returns one outcome from a set of possibilities, with probabilities fixed by the state. So a natural question is how much a measurement can tell you, and how many measurements of which kinds you need before you know a state well. Wootters kept returning to versions of this question: how to tell two states apart, how to reconstruct a state from statistics, how to extract classical information from a single quantum object, and later how to quantify entanglement.",
        "One meeting from the Austin years mattered later. In a 2004 paper on finite geometry Wootters writes that he has known Asher Peres since 1979, when Peres was visiting Wheeler in Austin. They did not write a paper together then, but they discussed a few problems, one of them mutually unbiased measurements, which he calls the starting point of that 2004 article. Peres and Wootters did publish together in 1991, and that paper led directly to teleportation.",
        "None of this work required a laboratory. Wootters is a theorist whose tools are linear algebra, probability and information theory. That let him do research at a college with no graduate programme, and it made his results portable: a proof about what any quantum device can or cannot do holds for photons, ions and superconducting circuits alike.",
      ],
    },
    {
      heading: "A research career at a liberal arts college",
      paras: [
        "Wootters joined the physics department at Williams College in Williamstown, Massachusetts, in 1982, the same year as the cloning paper. Williams is an undergraduate college, so his research students were undergraduates rather than doctoral candidates. A Williams College news release of December 2006 describes him as the Barclay Jermain Professor of Natural Philosophy, teaching courses that range from classes for non-science majors to advanced upper-level tutorials, and an interdisciplinary course called “Protecting Information” taught with the mathematician Susan Loepp. His faculty page lists his courses for 2010–2011 as Electricity and Magnetism, Mathematical Methods for Scientists and Protecting Information.",
        "Research travel filled the gaps that a small college leaves. The faculty page lists a year as visiting researcher at the Santa Fe Institute in 1989–1990, a visit to the University of Montreal in 1994, periods as a collaborator at IBM’s Thomas J. Watson Research Center in 1995 and 1998, and visiting professorships at the Perimeter Institute in 2009 and the Kigali Institute of Science and Technology in Rwanda in 2010.",
        "The publication list on the same page shows the range. Alongside the famous papers it includes a 1990 paper with C. G. Langton asking whether deterministic cellular automata have a sharp phase transition, written in his Santa Fe period; work with Richard Jozsa and others on a lower bound for the classical information a quantum ensemble can yield; a 1994 paper with Paul Hausladen on a “pretty good” measurement for distinguishing states; papers on entangled rings and chains in the early 2000s; and a 2010 paper on entanglement sharing in a version of quantum theory built on real rather than complex numbers. When the American Physical Society gave him its undergraduate-institution prize in 2007, the citation singled out “his prolific engagement of undergraduate students” in this research.",
      ],
    },
    {
      heading: "How the cloning question arose in 1982",
      paras: [
        "The no-cloning theorem was a reply to a specific claim. In 1982 Nick Herbert published “FLASH: A superluminal communicator based upon a new kind of quantum measurement” in Foundations of Physics (volume 12, pages 1171–1179). The idea used a pair of entangled particles. Measuring one particle in one of two bases puts the distant partner into a state that belongs to that basis. A single copy of the partner does not reveal which basis was chosen, so on its own the scheme sends no message. Herbert proposed to get round this by amplifying the partner into many identical copies, which could then be measured to see which kind of state it was. If that worked, a choice of basis at one end would be readable at the other end instantly.",
        "A 2017 historical study by Juan Ortigoso, posted on arXiv, describes how the paper got into print. Its two referees, GianCarlo Ghirardi and Asher Peres, quickly realised that it was wrong. Peres recommended publication anyway, knowing it had to be incorrect. In August 1982 three replies were sent: Wootters and Zurek to Nature, and Dennis Dieks to Physics Letters, with Dieks’s paper received six days after the Nature letter. P. W. Milonni and M. L. Hardies published a short paper, “Photons cannot always be replicated”, in the same Physics Letters issue as Dieks.",
        "The Wootters–Zurek letter, “A single quantum cannot be cloned”, appeared in Nature volume 299 in October 1982 on pages 802–803. Its abstract starts from a physical case: could a quantum system such as a polarised photon be amplified into several copies in the same state? If it could, one could learn the exact polarisation of a single photon by copying it into a beam and measuring the beam. The letter concludes that “the linearity of quantum mechanics forbids such replication”, for every kind of quantum system.",
        "Ortigoso’s study also notes that the core argument had appeared earlier, in a 1970 paper by James Park in the first issue of Foundations of Physics, without attracting attention. The 1982 papers are the ones that fixed the result in the field’s memory, and the Nature letter supplied the name.",
      ],
    },
    {
      heading: "The no-cloning argument, step by step",
      paras: [
        "The proof needs only one property of quantum mechanics: evolution is linear. If a process turns state A into A′ and state B into B′, it must turn any superposition aA + bB into aA′ + bB′. Wootters and Zurek used polarised photons, but the same reasoning works for qubits written as |0⟩ and |1⟩.",
        "Suppose a machine copies the two basis states perfectly: a qubit in |0⟩ plus a blank qubit goes to |0⟩|0⟩, and |1⟩ plus a blank goes to |1⟩|1⟩. Feed it the equal superposition (|0⟩ + |1⟩)/√2. Linearity fixes the output: (|0⟩|0⟩ + |1⟩|1⟩)/√2. A true copier should instead give the product of two superpositions, which expands to (|0⟩|0⟩ + |0⟩|1⟩ + |1⟩|0⟩ + |1⟩|1⟩)/2. These are different states. The actual output is an entangled pair, not two copies.",
        "Their 2009 Physics Today Quick Study also gives a version that uses inner products. Quantum evolution preserves the overlap between states. If a cloner maps |a⟩ to |a⟩|a⟩ and |b⟩ to |b⟩|b⟩, the overlap before is ⟨a|b⟩ and after is ⟨a|b⟩ squared. A number equals its own square only if it is 0 or 1. So a single copier can handle a set of states only if every pair in the set is either identical or orthogonal. In the article’s words, “It is impossible to make a perfect copy of an unknown state.”",
        "The argument is about a machine that works without knowing the input. If you already know the state, you can simply prepare it again as often as you like. The theorem bites when the state is unknown, which is exactly the situation of an eavesdropper or of a computer trying to protect data it has not measured.",
      ],
      worked: {
        title: "Why one copier cannot handle both |0⟩ and |+⟩",
        steps: [
          "Take |0⟩ and |+⟩ = (|0⟩ + |1⟩)/√2. Their overlap is ⟨0|+⟩ = 1/√2 ≈ 0.707.",
          "A perfect cloner would send them to |0⟩|0⟩ and |+⟩|+⟩. The overlap of the outputs is ⟨0|+⟩ × ⟨0|+⟩ = 0.707 × 0.707 = 0.5.",
          "Unitary evolution keeps overlaps fixed, so the overlap before (0.707) must equal the overlap after (0.5). It does not, so no such unitary exists.",
          "Now take |0⟩ and |1⟩. Their overlap is 0, and 0 × 0 = 0, so the condition holds. A controlled-NOT gate with the blank qubit as target copies exactly these two states.",
          "Feed that same CNOT copier |+⟩. It outputs (|00⟩ + |11⟩)/√2. The overlap of this with the wanted |+⟩|+⟩ = (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 is (1 + 1)/(2√2) = 0.707, so the copy fidelity (overlap squared) is only 0.5.",
        ],
      },
    },
    {
      heading: "What no-cloning forbids, and what it allows",
      paras: [
        "The theorem is narrower than its slogan. The Physics Today Quick Study puts it in terms of bases: a copier built for vertical and horizontal polarisation copies those two states perfectly but fails on diagonal polarisations, and a copier built for the diagonals fails on vertical and horizontal. Without knowing in advance which set the input comes from, there is no way to choose the right machine. Orthogonal states, which are just classical bits in quantum clothing, can always be copied.",
        "Nor does the theorem forbid imperfect copies. The Quick Study notes that an eavesdropper can make approximate clones, that optimal approximate cloning is one of her best attacks, and that the limits on how faithful such copies can be are an active area of theoretical and experimental research. What the theorem rules out is a perfect copy of an unknown state.",
        "Three consequences follow. First, Herbert’s FLASH proposal fails, because its amplifier is a cloner. Second, quantum key distribution gains its security argument. In the 1984 Bennett–Brassard scheme described in the Quick Study, the sender prepares photons in one of four polarisation states drawn from two bases. An eavesdropper who cannot clone them disturbs them, and the two honest parties can detect this by checking a random sample. Third, quantum computers cannot protect qubits by keeping spare copies, which is why quantum error correction spreads one logical qubit across entangled physical qubits instead.",
        "The Quick Study also links copying to measurement. “A quantum measurement is a multiple-choice test,” it says: only the states that fit the chosen set of answers can be found out, and measuring in the wrong basis randomises the state. Wootters and Zurek suggest that the impossibility of copying or measuring an unknown state hints that such a state may not exist in the usual sense, while noting that the nature of a quantum state is still debated.",
      ],
    },
    {
      heading: "Teleportation: from optimal detection to a six-author letter",
      paras: [
        "No-cloning says a quantum state cannot be duplicated. A decade later Wootters was part of a group that showed it can nevertheless be moved. According to a 2010 Physics magazine retrospective by David Lindley, republished by the American Physical Society in 2025, teleportation “came about serendipitously”. It grew from a 1991 Physical Review Letters result by Peres and Wootters on two identical but unknown quantum states, such as two photons of unknown polarisation: observers can learn more by one joint measurement on the pair than by measuring each separately. Wootters described this result at a 1992 conference, and teleportation grew out of that line of work.",
        "The paper, “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels”, was published on 29 March 1993 in Physical Review Letters volume 70, issue 13, pages 1895–1899. Its authors were Charles Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa, Asher Peres and William Wootters, working at institutions that included IBM Research, the Technion and Williams College. The retrospective adds that Peres wanted to call the process “telepheresis”, and that Bennett persuaded him to use “teleportation”, a word science fiction had already made familiar.",
        "The central idea is that an unknown state can be taken apart into purely classical information and purely non-classical correlations of the kind Einstein, Podolsky and Rosen discussed in 1935. The two parties first share an entangled pair. The sender makes a joint measurement on her half of the pair and the unknown system, then sends the classical result. Using that result, the receiver turns his half of the pair into an exact replica of the unknown state, which the sender’s measurement has destroyed.",
        "That last point is where teleportation and no-cloning meet. The original is consumed in the process, so at no time do two copies exist. The receiver also cannot finish until the classical message arrives, which travels no faster than light. The APS citation for Wootters’s 2007 prize led with “his pioneering work on quantum teleportation”.",
      ],
    },
    {
      heading: "How teleportation works in numbers",
      paras: [
        "The protocol uses three qubits. Qubit 1 holds the unknown state α|0⟩ + β|1⟩, where |α|² + |β|² = 1. Qubits 2 and 3 form an entangled pair; the sender, usually called Alice, holds qubit 2 and the receiver, Bob, holds qubit 3. A short calculation rewrites the three-qubit state in the basis of the four Bell states for qubits 1 and 2. In that form, each Bell outcome appears with amplitude 1/2, and next to each one sits a version of the original state on Bob’s qubit, possibly with a bit flip, a sign flip, or both.",
        "Alice measures qubits 1 and 2 in the Bell basis. She gets one of four results, each with probability 1/4 whatever α and β are, so the result alone tells nobody anything about the state. She sends the result to Bob as two classical bits. Bob then applies one of four fixed corrections: do nothing, flip the sign of |1⟩ (a Z gate), swap |0⟩ and |1⟩ (an X gate), or both. The worked example uses a common textbook choice of entangled pair, (|00⟩ + |11⟩)/√2, rather than any particular convention from the 1993 paper.",
        "Teleportation spends resources: each teleported qubit uses up one shared entangled pair and two bits of classical communication. Later work used it as a building block, in gate teleportation for fault-tolerant computing, in entanglement swapping for quantum repeaters and in measurement-based models of computation.",
      ],
      worked: {
        title: "Teleporting the state 0.6|0⟩ + 0.8|1⟩",
        steps: [
          "Unknown state on qubit 1: α = 0.6, β = 0.8. Check normalisation: 0.6² + 0.8² = 0.36 + 0.64 = 1.",
          "Shared pair on qubits 2 and 3: (|00⟩ + |11⟩)/√2. Rewritten in the Bell basis of qubits 1 and 2, the total state is ½[ |Φ+⟩(0.6|0⟩ + 0.8|1⟩) + |Φ−⟩(0.6|0⟩ − 0.8|1⟩) + |Ψ+⟩(0.6|1⟩ + 0.8|0⟩) + |Ψ−⟩(0.6|1⟩ − 0.8|0⟩) ], where the second factor in each term is Bob’s qubit.",
          "Each outcome has probability (½)² = 0.25, and the four add to 1. Four equally likely outcomes need log₂4 = 2 classical bits.",
          "Suppose Alice gets Ψ−. Bob holds 0.6|1⟩ − 0.8|0⟩. Applying X swaps the labels: 0.6|0⟩ − 0.8|1⟩. Applying Z flips the sign of |1⟩: 0.6|0⟩ + 0.8|1⟩, the original.",
          "Before the two bits arrive, Bob’s qubit averaged over the four outcomes is the maximally mixed state, with a 50% chance of reading 0 or 1. Nothing about 0.6 and 0.8 reaches him faster than the classical message.",
        ],
      },
    },
    {
      heading: "Mixed-state entanglement and error correction, 1996",
      paras: [
        "Real entangled pairs are noisy. Photons sent down a fibre pick up errors, and the shared state becomes mixed rather than a perfect Bell state. In 1996 Bennett, DiVincenzo, Smolin and Wootters posted “Mixed state entanglement and quantum error correction” (arXiv, 23 April 1996, revised 8 August; Physical Review A 54, 3824). It connected two lines of work that had grown up separately: entanglement purification, where two parties distil a few nearly perfect pairs from many noisy ones, and quantum error-correcting codes, which protect an arbitrary state sent through a noisy channel.",
        "The paper proved that a purification protocol using only one-way classical communication gives an error-correcting code at the same rate, and vice versa. Adding one-way communication does not raise a code’s rate; two-way communication can. The paper’s example is the 50% depolarising channel, which can carry quantum information reliably with two-way classical help but not with one-way help. It also described codes built from universal hashing that reach a rate of 1 − S for simple noise models, where S is the entropy of the errors.",
        "Two results from this paper became standard. One is a simple five-qubit code that corrects any single-qubit error. The other is the quantity Wootters would spend the next two years on. The authors asked how much pure entanglement is needed, on average, to build a given mixed state by local operations, called this the entanglement of formation, and gave an exact expression for it when the state is Bell-diagonal, a mixture of the four Bell states.",
      ],
    },
    {
      heading: "Counting entanglement: the concurrence formula",
      paras: [
        "For a pure state of two systems, the amount of entanglement has a clean answer: the entropy of either part on its own. A Bell state scores 1 ebit; a product state scores 0. For mixed states there is no single answer, because the same mixed state can be built from many different mixtures of pure states. The entanglement of formation picks the cheapest: the minimum, over all ways of writing the state as a mixture of pure states, of the average pure-state entanglement. Defining it is easy. Computing it means searching over infinitely many decompositions.",
        "In 1997 Scott Hill and Wootters (Physical Review Letters 78, 5022) conjectured an exact formula for every two-qubit state and proved it for density matrices with at most two non-zero eigenvalues. On 12 September 1997 Wootters posted the general proof, published in Physical Review Letters in 1998.",
        "The recipe is short. Take the density matrix ρ and form its “spin-flipped” partner ρ̃ = (σy ⊗ σy) ρ* (σy ⊗ σy), where the star means complex conjugation in the standard basis. Compute the square roots of the eigenvalues of ρρ̃ and order them λ1 ≥ λ2 ≥ λ3 ≥ λ4. The concurrence is C = max(0, λ1 − λ2 − λ3 − λ4). The entanglement of formation is then a binary-entropy function of √(1 − C²) that rises from 0 to 1 as C goes from 0 to 1. The paper also shows that the minimum can be reached with four or fewer pure states, all with the same entanglement.",
        "The paper reports that John Smolin tested the formula numerically on several thousand randomly chosen density matrices and found complete agreement, and it gives special thanks to Chris Fuchs. The concurrence became a standard way to report two-qubit entanglement, because it can be computed directly from a reconstructed density matrix. Its limits are part of the story: the formula is for two qubits only, and the paper notes that whether entanglement of formation is additive over many copies, which decides whether it equals the true asymptotic cost of making a state, was still unresolved.",
      ],
      worked: {
        title: "Concurrence of a noisy singlet (a Werner state) with p = 0.8",
        steps: [
          "Mix the singlet |Ψ−⟩ = (|01⟩ − |10⟩)/√2 with white noise: ρ = 0.8 |Ψ−⟩⟨Ψ−| + 0.2 × I/4.",
          "Eigenvalues of ρ: the singlet direction gets 0.8 + 0.2/4 = 0.85; the other three directions get 0.2/4 = 0.05 each. Check: 0.85 + 3 × 0.05 = 1.",
          "This state is unchanged by the spin flip, so ρ̃ = ρ and the eigenvalues of ρρ̃ are the squares 0.7225, 0.0025, 0.0025, 0.0025. Their square roots are λ = 0.85, 0.05, 0.05, 0.05.",
          "Concurrence: C = 0.85 − 0.05 − 0.05 − 0.05 = 0.70.",
          "Entanglement of formation: √(1 − 0.70²) = √0.51 ≈ 0.714, so x = (1 + 0.714)/2 ≈ 0.857. The binary entropy is −0.857 log₂0.857 − 0.143 log₂0.143 ≈ 0.59 ebits.",
          "In general C = (3p − 1)/2 for this family, which hits zero at p = 1/3. Below one-third singlet, the state is not entangled at all.",
        ],
      },
      table: {
        caption: "Concurrence and entanglement of formation for Werner states, computed from Wootters’s 1998 formula (our arithmetic)",
        head: ["Singlet weight p", "Concurrence C = (3p − 1)/2", "Entanglement of formation (ebits)"],
        rows: [
          ["1.0", "1.00", "1.00"],
          ["0.9", "0.85", "0.79"],
          ["0.8", "0.70", "0.59"],
          ["0.6", "0.40", "0.25"],
          ["0.5", "0.25", "0.12"],
          ["1/3", "0", "0"],
          ["0.2", "0 (formula gives −0.2, so max sets 0)", "0"],
        ],
      },
    },
    {
      heading: "Entanglement is monogamous: the tangle",
      paras: [
        "Classical correlations can be shared freely. If Alice’s coin always matches Bob’s, it can also match Charlie’s. Entanglement is different, and Wootters gave a sharp quantitative form of this. In July 1999 Valerie Coffman, Joydip Kundu and Wootters posted “Distributed Entanglement” (Physical Review A 61, 052306, 2000). They studied three qubits A, B and C and measured pairwise entanglement with the tangle, the square of the concurrence.",
        "Their inequality says that the tangle between A and B plus the tangle between A and C cannot exceed the tangle between A and the pair BC taken together. For a pure three-qubit state, that last quantity is simply 4 times the determinant of A’s reduced density matrix. The more A is entangled with B, the less room is left for entanglement with C. The authors showed the bound is as strong as it could be, and that the gap between the two sides defines a “three-way tangle” that is unchanged when the qubits are relabelled.",
        "Two famous states mark the extremes. In the GHZ state (|000⟩ + |111⟩)/√2, which the paper uses as its example, the pairwise tangles are zero and all of the entanglement is three-way. In the W state (|001⟩ + |010⟩ + |100⟩)/√3, a member of a family the paper shows has zero three-way tangle, the pairwise tangles use up the whole budget. The table works through both, plus a case where A is maximally entangled with B alone.",
        "The research summary on Wootters’s faculty page names this trade-off as a central result: qubit A has a limited capacity for entanglement that must be split among the objects it is entangled with. Papers listed on the same page, on entangled rings and on entanglement sharing among particles with more than two states, carried the idea further.",
      ],
      table: {
        caption: "Coffman–Kundu–Wootters tangles for three three-qubit states (our calculation; τ is concurrence squared)",
        head: ["State", "τ(A,B)", "τ(A,C)", "τ(A,BC) = 4 det ρA", "Three-way tangle"],
        rows: [
          ["GHZ: (|000⟩ + |111⟩)/√2", "0", "0", "1", "1"],
          ["W: (|001⟩ + |010⟩ + |100⟩)/√3", "4/9", "4/9", "8/9", "0"],
          ["Bell pair AB, C separate: (|00⟩ + |11⟩)|0⟩/√2", "1", "0", "1", "0"],
        ],
      },
    },
    {
      heading: "Measurements and finite geometry",
      paras: [
        "The mutually unbiased measurement problem has a precise form. A general state of a system with N levels needs N² − 1 real numbers to specify. One complete measurement in an orthonormal basis gives N outcome probabilities, but they sum to 1, so it supplies only N − 1 independent numbers. You therefore need at least (N² − 1)/(N − 1) = N + 1 different measurements. For a qubit, N = 2, that is three: measure along x, y and z.",
        "The best choice is a set of bases that are mutually unbiased: every state of one basis has the same overlap with every state of another, |⟨v|w⟩|² = 1/N. Knowing the outcome in one basis then tells you nothing about the outcome in the others, so no measurement repeats information another already gave. Ivanovic showed in 1981 that a full set of N + 1 such bases exists when N is prime. Wootters and Fields, in Annals of Physics in 1989, extended this to every power of a prime, reaching the N + 1 bound.",
        "His 2004 paper “Quantum measurements and finite geometry” compares these sets with affine planes, finite geometries with N² points and N(N + 1) lines that fall into N + 1 families of parallel lines. A complete set of mutually unbiased bases has the same counting pattern. Affine planes exist for every prime-power order and are known not to exist for orders 6 and 10, which makes dimension 6 the first case where quantum and geometric questions might both have negative answers. The paper notes that three mutually unbiased bases can be built for N = 6 and that there is some evidence no more exist. It also draws a parallel with symmetric informationally complete measurements, where the roles of points and lines swap.",
        "With students, Wootters turned the finite-field idea into a phase space. Gibbons, Hoffman and Wootters replaced the real numbers that label position and momentum with a finite field of N elements, giving an N × N grid and a discrete Wigner function. The grid also yields a complete set of N + 1 mutually unbiased bases. Such fields exist only when N is a prime power, which includes every register of qubits.",
      ],
      table: {
        caption: "Measurements needed to determine an N-level quantum state, and whether a complete set of mutually unbiased bases is known",
        head: ["N", "Real parameters N² − 1", "Bases needed N + 1", "Complete set known?"],
        rows: [
          ["2 (one qubit)", "3", "3", "Yes (prime)"],
          ["3", "8", "4", "Yes (prime)"],
          ["4 (two qubits)", "15", "5", "Yes (prime power)"],
          ["5", "24", "6", "Yes (prime)"],
          ["6", "35", "7", "Unknown; only 3 constructed"],
          ["8 (three qubits)", "63", "9", "Yes (prime power)"],
          ["10", "99", "11", "Unknown"],
        ],
      },
    },
    {
      heading: "Recognition, shared credit and open questions",
      paras: [
        "Williams College’s December 2006 release records three honours: election as a Fellow of the American Physical Society in 2000; the 2006 International Quantum Communications Award, given by the International Organization for Quantum Communication, Measurement and Computing with Tamagawa University and presented in Tsukuba, Japan, on 2 December; and the APS Prize to a Faculty Member for Research in an Undergraduate Institution, to be presented in Denver in March 2007. The APS announcement summarises his research as the quantitative analysis of entanglement, its use in quantum communication and the acquisition of classical information from quantum states, and says he and his students were then working on a phase-space formulation of quantum mechanics based on finite fields.",
        "Credit for no-cloning is shared, and the record is clear about how. The Nature letter and Dieks’s Physics Letters paper were sent in the same month, and Park’s 1970 paper contains an earlier version of the argument. In 2009 Wootters and Zurek wrote the Physics Today Quick Study on the theorem, which the magazine republished in April 2025.",
        "Each result has clear edges. No-cloning forbids perfect copies of unknown states, not approximate ones. The 1993 teleportation paper was a theoretical protocol; the retrospective notes that the first demonstrations came a few years later. The concurrence formula covers two qubits only, and without additivity the entanglement of formation is an upper bound on the cost of making many copies of a state rather than the cost itself. The tangle inequality answered a question about three qubits; extending monogamy to more parties became a research programme of its own.",
        "The mutually unbiased bases question in composite dimensions is still open. A review by Daniel McNulty and Stefan Weigert, first posted on 31 October 2024 and revised in March 2026, states that it remains unknown whether complete sets exist in composite dimensions such as six or ten, and collects fourteen mathematically equivalent formulations of the problem.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "No-cloning theorem (with Wojciech Zurek)",
      year: "1982",
      description:
        "In Nature 299, Wootters and Zurek proved that the linearity of quantum mechanics rules out any device that copies an arbitrary unknown quantum state. The letter answered Nick Herbert’s FLASH proposal for faster-than-light signalling, which needed such an amplifier. Dennis Dieks reached the same conclusion independently in Physics Letters. The theorem underlies the security of quantum key distribution and explains why quantum error correction cannot rely on spare copies.",
    },
    {
      title: "Quantum teleportation (with Bennett, Brassard, Crépeau, Jozsa and Peres)",
      year: "1993",
      description:
        "The six-author Physical Review Letters paper showed that an unknown quantum state can be split into classical information and EPR correlations, sent, and rebuilt exactly at a distance. The idea grew from a 1991 Peres–Wootters result on joint measurements. The sender’s measurement destroys the original, so no copy is made, and the receiver must wait for the classical message. The APS cited this as Wootters’s “pioneering work on quantum teleportation” in 2007.",
    },
    {
      title: "Entanglement of formation and the link between purification and codes",
      year: "1996",
      description:
        "With Bennett, DiVincenzo and Smolin, Wootters showed that entanglement purification with one-way classical communication and quantum error-correcting codes are equivalent, defined the entanglement of formation of a mixed state, gave its exact value for Bell-diagonal states, and presented a five-qubit code that corrects any single-qubit error. The paper set much of the vocabulary of mixed-state entanglement theory.",
    },
    {
      title: "Concurrence formula for two qubits",
      year: "1997–1998",
      description:
        "With Scott Hill, and then alone, Wootters found a closed formula for the entanglement of formation of any two-qubit state. The concurrence is computed from the eigenvalues of the density matrix times its spin-flipped version, and the entanglement follows from a simple entropy function. Because it needs only the density matrix, it became a standard way to report two-qubit entanglement.",
    },
    {
      title: "Monogamy of entanglement: the tangle inequality",
      year: "1999–2000",
      description:
        "With Valerie Coffman and Joydip Kundu, Wootters proved that a qubit’s squared concurrence with one partner plus its squared concurrence with another cannot exceed its entanglement with the pair. The bound is as strong as it could be and defines a three-way tangle that is unchanged under relabelling. It is a sharp quantitative statement that entanglement, unlike classical correlation, cannot be freely shared.",
    },
    {
      title: "Mutually unbiased bases and discrete phase space",
      year: "1989–2004",
      description:
        "With Fields, Wootters showed that complete sets of N + 1 mutually unbiased bases exist in every prime-power dimension, the most efficient way to determine a state. Later, with Kathleen Gibbons and Matthew Hoffman, he built a discrete Wigner function on a phase space labelled by a finite field, and in a 2004 paper compared complete sets of such bases with affine planes in finite geometry.",
    },
  ],
  honors: [
    { year: "2000", name: "Fellow of the American Physical Society" },
    { year: "2006", name: "International Quantum Communications Award (presented in Tsukuba, Japan)" },
    { year: "2007", name: "American Physical Society Prize to a Faculty Member for Research in an Undergraduate Institution" },
  ],
  publications: [
    {
      title: "A single quantum cannot be cloned (W. K. Wootters and W. H. Zurek)",
      year: "1982",
      venue: "Nature 299, 802–803",
      url: "https://ui.adsabs.harvard.edu/abs/1982Natur.299..802W/abstract",
    },
    {
      title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels (C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa, A. Peres, W. K. Wootters)",
      year: "1993",
      venue: "Physical Review Letters 70, 1895–1899",
      url: "https://www.scilit.com/publications/18b3b24c00161b40b73b535a43ce7e74",
    },
    {
      title: "Mixed state entanglement and quantum error correction (C. H. Bennett, D. P. DiVincenzo, J. A. Smolin, W. K. Wootters)",
      year: "1996",
      venue: "Physical Review A 54, 3824",
      url: "https://arxiv.org/abs/quant-ph/9604024",
    },
    {
      title: "Entanglement of formation of an arbitrary state of two qubits",
      year: "1998",
      venue: "Physical Review Letters 80, 2245",
      url: "https://arxiv.org/abs/quant-ph/9709029",
    },
    {
      title: "Distributed entanglement (V. Coffman, J. Kundu, W. K. Wootters)",
      year: "2000",
      venue: "Physical Review A 61, 052306",
      url: "https://arxiv.org/abs/quant-ph/9907047",
    },
    {
      title: "Discrete phase space based on finite fields (K. S. Gibbons, M. J. Hoffman, W. K. Wootters)",
      year: "2004",
      venue: "Physical Review A 70, 062101",
      url: "https://arxiv.org/abs/quant-ph/0401155",
    },
    {
      title: "Quantum measurements and finite geometry",
      year: "2004",
      venue: "arXiv:quant-ph/0406032",
      url: "https://arxiv.org/abs/quant-ph/0406032",
    },
  ],
  legacy: [
    "No-cloning is one of the first things a student of quantum information learns, and it does a lot of work. It is the reason an eavesdropper on a quantum key distribution link cannot simply copy the photons and measure them later, and the reason quantum computers need error-correcting codes that spread information over entangled qubits rather than keeping backups.",
    "Teleportation turned entanglement from a puzzle into a resource with a price: one shared pair plus two classical bits per qubit moved. That accounting runs through the later literature on quantum networks, entanglement swapping, gate teleportation and measurement-based computing.",
    "The concurrence gave experimentalists a number they could compute from a reconstructed density matrix and compare across platforms. The 1996 paper with Bennett, DiVincenzo and Smolin, and the 1999 tangle paper with Coffman and Kundu, supplied much of the language later used for mixed-state entanglement and for monogamy.",
    "Wootters’s career is also an argument about where research can happen. Most of these papers carry a Williams College address, and his collaborators on the finite-field phase space included students. The 2007 APS prize recognised exactly that combination of widely cited theory and undergraduate involvement.",
  ],
  misconceptions: [
    {
      myth: "No-cloning means a quantum state can never be duplicated.",
      fact: "Known states can be prepared again as often as you like, and any set of mutually orthogonal states can be copied by a suitable device, such as a CNOT for |0⟩ and |1⟩. The theorem forbids one machine that perfectly copies arbitrary unknown states. Imperfect, approximate copying is allowed and has its own fidelity limits.",
    },
    {
      myth: "Teleportation moves matter or sends information faster than light.",
      fact: "Only the quantum state is transferred, onto a particle the receiver already holds. The receiver needs two classical bits from the sender before the correction can be applied, and those bits travel no faster than light. Until they arrive, the receiver’s qubit looks completely random.",
    },
    {
      myth: "Wootters and Zurek alone discovered the no-cloning theorem.",
      fact: "Dennis Dieks sent an independent proof to Physics Letters in the same month, received six days after the Nature letter, and a historical study points out that James Park had published the core argument in 1970. The Nature letter gave the theorem its name and its best-known form.",
    },
    {
      myth: "The concurrence formula measures entanglement for any quantum system.",
      fact: "Wootters’s closed formula applies to two qubits. For larger systems there is no comparable general formula for entanglement of formation, and the 1998 paper noted that whether the quantity is additive over many copies was still open at the time.",
    },
  ],
  faq: [
    {
      q: "What is William Wootters best known for?",
      a: "Three results. With Wojciech Zurek he proved the no-cloning theorem in Nature in 1982: no device can perfectly copy an arbitrary unknown quantum state. He was one of six authors of the 1993 Physical Review Letters paper that introduced quantum teleportation. And in 1997 and 1998 he found the concurrence formula, which gives the entanglement of formation of any two-qubit state from its density matrix. He also did influential work on mutually unbiased measurements, discrete phase space and the monogamy of entanglement.",
    },
    {
      q: "Where did William Wootters study and work?",
      a: "His Williams College faculty page and the college’s 2006 news release give a BS from Stanford University in 1973 and a PhD from the University of Texas at Austin in 1980. He joined the physics faculty of Williams College in Massachusetts in 1982 and held the Barclay Jermain Professorship of Natural Philosophy there. He spent visiting periods at the Santa Fe Institute, the University of Montreal, IBM’s Watson Research Center, the Perimeter Institute and the Kigali Institute of Science and Technology.",
    },
    {
      q: "Who supervised Wootters’s PhD?",
      a: "The Mathematics Genealogy Project lists two advisors for his 1980 University of Texas dissertation, “The Acquisition of Information from Quantum Measurements”: Linda Elizabeth Reichl and John Archibald Wheeler. The APS 2007 prize announcement describes the thesis as work in the foundations of quantum mechanics. It was in Austin, in 1979, that he met Asher Peres, then visiting Wheeler, and the two later wrote the 1991 paper that led to teleportation.",
    },
    {
      q: "What was the FLASH paper and why does it matter for no-cloning?",
      a: "FLASH was Nick Herbert’s 1982 proposal, in Foundations of Physics, for a faster-than-light communicator. It relied on amplifying one particle of an entangled pair into many copies so the receiver could tell which basis the sender had measured in. Wootters and Zurek, and independently Dieks, showed that such an amplifier would be a perfect cloner and that quantum linearity forbids it. A historical study reports that one referee, Asher Peres, recommended publishing FLASH while knowing it had to be wrong.",
    },
    {
      q: "How short is the proof of the no-cloning theorem?",
      a: "A few lines. If a machine copies |0⟩ to |0⟩|0⟩ and |1⟩ to |1⟩|1⟩, linearity forces it to turn (|0⟩ + |1⟩)/√2 into (|00⟩ + |11⟩)/√2, an entangled pair, not two copies of the superposition. An equivalent argument uses overlaps: unitary evolution preserves ⟨a|b⟩, but perfect copying would replace it with its square, which is only possible if the overlap is 0 or 1.",
    },
    {
      q: "What does teleportation cost?",
      a: "Each teleported qubit uses one shared entangled pair, which is consumed, and two bits of classical communication, one of four possible messages from the sender’s Bell-basis measurement. The receiver applies one of four fixed corrections based on that message. The original state is destroyed by the sender’s measurement, so no copy is ever made, consistent with no-cloning.",
    },
    {
      q: "What is concurrence?",
      a: "Concurrence is a number between 0 and 1 that measures the entanglement of a two-qubit state. Wootters’s 1998 recipe forms the spin-flipped matrix (σy ⊗ σy)ρ*(σy ⊗ σy), takes the square roots of the eigenvalues of ρ times that matrix, and subtracts the three smallest from the largest, setting negative results to zero. The entanglement of formation then follows from a binary entropy formula. A Bell state has concurrence 1 and a product state 0.",
    },
    {
      q: "What does monogamy of entanglement mean?",
      a: "It means entanglement cannot be shared freely. Coffman, Kundu and Wootters showed that for three qubits A, B and C, the tangle (squared concurrence) between A and B plus the tangle between A and C is at most the tangle between A and the pair BC. If A is maximally entangled with B, it cannot be entangled with C at all. Classical correlations have no such limit.",
    },
    {
      q: "What are mutually unbiased bases and what did Wootters show about them?",
      a: "Two bases are mutually unbiased if every state of one has overlap 1/N with every state of the other, so a result in one tells you nothing about results in the other. A full set of N + 1 such bases gives the most efficient way to reconstruct an unknown state. Ivanovic built full sets for prime N in 1981; Wootters and Fields in 1989 extended this to every prime power. Whether full sets exist in dimension 6 or 10 was still unknown in a 2026 revision of a review.",
    },
    {
      q: "What nationality is William Wootters?",
      a: "None of the institutional or primary pages we opened for this profile states his nationality or his date and place of birth, so we do not give them. What those pages do record is his education at Stanford University and the University of Texas at Austin, and his long career at Williams College in Massachusetts.",
    },
  ],
  famousQuote: {
    text: "It is impossible to make a perfect copy of an unknown state.",
    source: "W. K. Wootters and W. H. Zurek, “The no-cloning theorem”, Physics Today Quick Study (February 2009; republished April 2025)",
  },
  related: [
    { label: "No-cloning theorem lesson", href: "/learn/no-cloning-theorem" },
    { label: "No-cloning theorem (dictionary)", href: "/dictionary/no-cloning-theorem" },
    { label: "Quantum teleportation lesson", href: "/learn/quantum-teleportation-lesson" },
    { label: "Quantum teleportation protocol", href: "/algorithms/quantum-teleportation-protocol" },
    { label: "Concurrence", href: "/dictionary/concurrence" },
    { label: "Monogamy of entanglement", href: "/dictionary/monogamy-of-entanglement" },
    { label: "GHZ and W states", href: "/learn/ghz-and-w-states" },
    { label: "Entanglement distillation", href: "/dictionary/entanglement-distillation" },
    { label: "Five-qubit code", href: "/dictionary/five-qubit-code" },
    { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
  ],
  relatedPeople: ["wojciech-zurek", "dennis-dieks", "charles-bennett", "gilles-brassard", "asher-peres", "john-wheeler"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Williams College physics department: William Wootters faculty page",
      url: "https://web.williams.edu/wp-etc/physics/wwootters/",
      note: "BS Stanford 1973, PhD Texas 1980, at Williams since 1982, visiting posts 1989–2010, 2010–2011 courses, research summaries on entanglement sharing and the finite-field Wigner function, and the dated publication list (Langton 1990, Peres 1991, Hausladen 1994, real-vector-space paper 2010).",
    },
    {
      title: "EurekAlert (Williams College news release, 6 December 2006): awards to William Wootters",
      url: "https://www.eurekalert.org/news-releases/895627",
      note: "Barclay Jermain Professorship, International Quantum Communications Award presented in Tsukuba on 2 December 2006 and its awarding body, the APS prize to be presented in Denver in March, APS Fellow in 2000, and the Protecting Information course with Susan Loepp.",
    },
    {
      title: "APS News, March 2007: Spring prizes and awards announcement (PDF)",
      url: "https://www.Aps.Org/publications/apsnews/200703/upload/032007-Spring-Awards.pdf",
      note: "Wording of the 2007 Prize to a Faculty Member for Research in an Undergraduate Institution citation, thesis in the foundations of quantum mechanics, joining Williams in 1982, sabbatical hosts and research summary.",
    },
    {
      title: "Mathematics Genealogy Project: William Kent Wootters",
      url: "https://mathgenealogy.org/id.php?id=343378",
      note: "Full name, PhD University of Texas at Austin 1980, dissertation title, and advisors Linda Elizabeth Reichl and John Archibald Wheeler.",
    },
    {
      title: "NASA ADS: “A single quantum cannot be cloned”, Nature 299, 802 (1982)",
      url: "https://ui.adsabs.harvard.edu/abs/1982Natur.299..802W/abstract",
      note: "Publication month (October 1982), volume, start page, DOI 10.1038/299802a0 and the abstract with the polarised-photon framing and the linearity conclusion.",
    },
    {
      title: "Ortigoso, “Twelve years before the quantum no-cloning theorem” (arXiv:1707.06910)",
      url: "https://arxiv.org/pdf/1707.06910",
      note: "Herbert’s FLASH paper and its citation, referees Ghirardi and Peres and Peres’s recommendation, the August 1982 submissions, Dieks’s received date six days after Wootters–Zurek, Milonni–Hardies, Park 1970, and the 802–803 page range.",
    },
    {
      title: "Physics Today Quick Study: Wootters and Zurek, “The no-cloning theorem”",
      url: "https://physicstoday.aip.org/quick-study/the-no-cloning-theorem",
      note: "Authors’ affiliations, original February 2009 date and April 2025 republication, the linearity and inner-product arguments, BB84, basis-specific copiers, approximate cloning, measurement as a multiple-choice test, and the quoted sentence.",
    },
    {
      title: "Scilit bibliographic record: Bennett et al., Physical Review Letters 70, 1895 (1993)",
      url: "https://www.scilit.com/publications/18b3b24c00161b40b73b535a43ce7e74",
      note: "Six authors, volume 70, issue 13, pages 1895–1899, publication date 29 March 1993, DOI and abstract summary. The APS journal page could not be opened in this review.",
    },
    {
      title: "APS Physics, “Quantum Milestones, 1993: Teleportation Is Not Science Fiction” (David Lindley)",
      url: "https://physics.aps.org/articles/pdf/10.1103/Physics.18.52",
      note: "Origins of teleportation in the 1991 Peres–Wootters optimal-detection result, Wootters’s 1992 conference talk, the telepheresis naming story and demonstrations a few years later; original 2010, republished March 2025.",
    },
    {
      title: "arXiv:quant-ph/9604024, Bennett, DiVincenzo, Smolin and Wootters, “Mixed State Entanglement and Quantum Error Correction”",
      url: "https://arxiv.org/abs/quant-ph/9604024",
      note: "Submission 23 April 1996 and revision 8 August, DOI to Physical Review A 54, 3824, and abstract results: purification and codes equivalence, 50% depolarising channel, hashing rate 1 − S, five-bit code, Bell-diagonal formula.",
    },
    {
      title: "arXiv:quant-ph/9709029, Wootters, “Entanglement of Formation of an Arbitrary State of Two Qubits”",
      url: "https://arxiv.org/abs/quant-ph/9709029",
      note: "Abstract and full text: submitted 12 September 1997, DOI to Physical Review Letters 80, 2245, Hill–Wootters reference (PRL 78, 5022) and its two-eigenvalue case, spin-flip and concurrence definitions, Smolin’s numerical tests, thanks to Fuchs and the open additivity question.",
    },
    {
      title: "arXiv:quant-ph/9907047, Coffman, Kundu and Wootters, “Distributed Entanglement”",
      url: "https://arxiv.org/abs/quant-ph/9907047",
      note: "Abstract and full text: submitted 13 July 1999, DOI to Physical Review A 61, 052306, the tangle inequality and its tightness, the permutation-invariant three-way tangle, 4 det ρA and the GHZ example.",
    },
    {
      title: "arXiv:quant-ph/0401155, Gibbons, Hoffman and Wootters, “Discrete phase space based on finite fields”",
      url: "https://arxiv.org/abs/quant-ph/0401155",
      note: "Authors’ full names, submission 25 January 2004, DOI to Physical Review A 70, 062101, and the abstract: N × N phase space over a finite field, prime-power restriction and the construction of N + 1 mutually unbiased bases.",
    },
    {
      title: "arXiv:quant-ph/0406032, Wootters, “Quantum measurements and finite geometry”",
      url: "https://arxiv.org/abs/quant-ph/0406032",
      note: "Abstract page (submitted 4 June 2004) and full text: meeting Peres in Austin in 1979, the N + 1 count, Ivanovic 1981, the Wootters–Fields Annals of Physics 191 citation, affine planes, the N = 6 case and the SIC analogy.",
    },
    {
      title: "arXiv:2410.23997, McNulty and Weigert, “Mutually Unbiased Bases in Composite Dimensions: A Review”",
      url: "https://arxiv.org/abs/2410.23997",
      note: "Submitted 31 October 2024, revised 26 March 2026; states that existence of complete sets in composite dimensions such as six or ten remains unknown, with fourteen equivalent formulations.",
    },
  ],
};
