import type { Person } from "../people";

export const person: Person = {
  slug: "benjamin-schumacher",
  name: "Benjamin Schumacher",
  nationality: "Not stated in the sources we opened (educated and working in the United States)",
  field: "Theoretical physics: quantum information theory, quantum communication and the physics of information",
  affiliations: [
    "Hendrix College (BA, 1982)",
    "University of Texas at Austin (PhD in theoretical physics, 1990)",
    "Kenyon College, Gambier, Ohio (faculty since 1988, now Professor of Physics)",
  ],
  era: "algorithms",
  shortBio:
    "Kenyon College physicist who introduced the word “qubit” in 1992 and proved that quantum data can be compressed down to its von Neumann entropy.",
  whyTheyMatter:
    "Every time someone counts a quantum computer’s size in qubits, they use a unit that Benjamin Schumacher named and then gave a precise meaning. In a 1995 paper he proved that a stream of quantum signals can be squeezed into a number of two-level systems equal to the von Neumann entropy of the signal source, and no fewer. That result, now called Schumacher compression, did for quantum information what Claude Shannon’s source coding theorem did for ordinary data: it turned a vague notion into a measurable quantity. In the following few years he co-authored the no-broadcasting theorem, the first protocol for concentrating entanglement, the coherent information of a noisy channel, and the classical capacity theorem for noisy quantum channels. All of this came from a teacher at a small liberal arts college in Ohio.",
  life: [
    { year: "1982", event: "Graduates from Hendrix College with a BA, with High Honors, and receives the college’s President’s Medal." },
    { year: "1980s", event: "Begins graduate study in theoretical physics at the University of Texas at Austin as a National Science Foundation Graduate Fellow and University Fellow, working under John Archibald Wheeler, whose last graduate student he became." },
    { year: "1988", event: "Joins the physics faculty of Kenyon College in Gambier, Ohio." },
    { year: "1990", event: "Receives his PhD in theoretical physics from the University of Texas at Austin." },
    { year: "1992", event: "A few months before a Dallas conference on the physics of computation, jokes with William Wootters about measuring quantum information in “qubits”. At the Dallas meeting he uses and defines the term in a talk, its first scientific outing." },
    { year: "1992", event: "Over the summer works out the theorem that gives the qubit a precise meaning as a measure of quantum information sent through a channel." },
    { year: "1993", event: "On 9 April Physical Review A receives his paper “Quantum coding”." },
    { year: "1994", event: "With Richard Jozsa, publishes “A New Proof of the Quantum Noiseless Coding Theorem” in the December issue of the Journal of Modern Optics." },
    { year: "1995", event: "“Quantum coding” appears in Physical Review A volume 51 in April. In November he posts two co-authored papers: the no-broadcasting theorem (8 November) and entanglement concentration (21 November)." },
    { year: "1996", event: "Posts a general fidelity limit for quantum channels with Barnum, Fuchs and Jozsa (8 March), and on 22 April two papers: one on sending entanglement through noisy channels and one, with Michael Nielsen, introducing coherent information." },
    { year: "1997", event: "With Michael Westmoreland of Denison University, publishes “Sending classical information via noisy quantum channels” in Physical Review A on 1 July." },
    { year: "2002", event: "Receives the Quantum Communication Award." },
    { year: "2005", event: "Publishes the textbook “Physics in Spacetime: An Introduction to Special Relativity” with Rinton Press." },
    { year: "2009–2010", event: "Presents two video lecture courses for The Teaching Company: “Quantum Mechanics: The Physics of the Microscopic World” (2009) and “Impossible: Physics Beyond the Edge” (2010)." },
    { year: "2010", event: "On 25 March Cambridge University Press publishes “Quantum Processes, Systems, and Information”, written with Michael Westmoreland." },
    { year: "2017", event: "Science News marks the 25th anniversary of the qubit with an article by Tom Siegfried, who had covered the 1992 Dallas meeting as a newspaper science editor." },
  ],
  story: [
    {
      heading: "Hendrix, Austin and the last Wheeler student",
      paras: [
        "Benjamin Schumacher’s path into physics runs through two institutions that are not usually mentioned together. He took his undergraduate degree at Hendrix College, a small liberal arts college, graduating in 1982 with High Honors. Hendrix records that he also received its President’s Medal at graduation. From there he went to the University of Texas at Austin for graduate work in theoretical physics, supported as a National Science Foundation Graduate Fellow and as a University Fellow.",
        "At Austin his supervisor was John Archibald Wheeler, whom Science News credits with coining the term “black hole” in the 1960s, and who spent the last decades of his career asking what role information plays in the foundations of physics. Hendrix College describes Schumacher as Wheeler’s last graduate student. Science News, in its 2017 history of the qubit, notes that by the late 1980s Wheeler was framing his questions about physics in terms of information, the programme he summarised as “It from Bit”. Another former Wheeler student, William Wootters, would later be the person with whom Schumacher first joked about the word qubit.",
        "Kenyon College lists his doctorate as a PhD from the University of Texas at Austin in 1990. Hendrix places his arrival at Kenyon, in Gambier, Ohio, in 1988, which means he started teaching before the doctorate was formally awarded. He has stayed at Kenyon ever since and is now Professor of Physics in its Physics and Computing programmes. The college’s directory describes his research as sitting in the field of quantum information theory, and lists among his interests the relationships between quantum mechanics, information theory, computation, thermodynamics and black hole physics.",
        "None of the pages we opened gives his date or place of birth or his nationality, so this profile leaves those out. We also found no opened source naming the title of his doctoral thesis, so we do not give one.",
      ],
    },
    {
      heading: "A research career run from a teaching college",
      paras: [
        "Most of the people who defined quantum information theory in the 1990s worked at research universities or at industrial laboratories such as IBM. Schumacher did his best-known work while carrying a full undergraduate teaching load. Kenyon’s directory lists the courses he has taught recently: introductory and modern physics laboratories, a first-year seminar, electricity and magnetism, a second course in quantum mechanics, astronomy of stars and galaxies, a general course called Rocket Science, student research, and an interdisciplinary humanities course called Galileo to Einstein. Hendrix adds that he has taught physics at every undergraduate level as well as astronomy, mathematics, scientific computing and humanities.",
        "His research travel filled the gaps. According to his biography at The Great Courses, he spent sabbaticals at Los Alamos National Laboratory and at the Institute for Quantum Information at the California Institute of Technology, where he was a Moore Distinguished Scholar. The same biography lists research visits to the Isaac Newton Institute at Cambridge University, the Santa Fe Institute, the Perimeter Institute, the University of New Mexico, the University of Montreal, the University of Innsbruck and the University of Queensland. Hendrix notes that he was a Rosenbaum Fellow at the Isaac Newton Institute and twice received Kenyon’s Robert Tomsich Award for faculty research.",
        "Many of his important papers were collaborations. The list of co-authors on the papers discussed below reads like a roll call of the field’s founders: Richard Jozsa, Charles Bennett, Herbert Bernstein, Sandu Popescu, Howard Barnum, Carlton Caves, Christopher Fuchs, Michael Nielsen, and Michael Westmoreland of nearby Denison University, who became his long-term collaborator and textbook co-author. Hendrix counts more than two dozen scientific papers to his name, a modest number by modern standards, but several of them are among the most cited foundations of the subject.",
        "The teaching connection shows up in an unexpected place. In a 2026 interview in APS News, Robin Blume-Kohout, newly appointed lead editor of the journal PRX Quantum, recalled that Schumacher was his faculty advisor at Kenyon. Because the college had no computer science major at the time, Schumacher suggested a sophomore physics course as an alternative, and Blume-Kohout ended up majoring in physics. Blume-Kohout described Schumacher there as the person who invented the word qubit and did seminal work in quantum information science.",
      ],
    },
    {
      heading: "Dallas, 1992: naming the qubit",
      paras: [
        "In 1992 a conference on the physics of computation was held in Dallas. Tom Siegfried, then science editor of the Dallas Morning News, covered it, and in 2017 he wrote its history for Science News. His account is the most detailed one we could open about how the word qubit started.",
        "A few months before the meeting, Schumacher had been talking with William Wootters. Siegfried quotes Schumacher: “We joked that maybe what was needed was a quantum measure of information, and we would measure things in qubits.” The joke stayed with him. “But the more I thought about it, the more I thought it was a good idea,” Schumacher told Siegfried, adding, “It turned out to be a very good idea.” At Dallas he gave the talk that, by Siegfried’s account, was the first scientific presentation to use and define the term. He told the audience that in quantum mechanics “the essential unit of information is the qubit, the amount of information you can store in a spin.”",
        "The setting matters for understanding why the word caught on slowly. Siegfried reports that at the same Dallas meeting Rolf Landauer of IBM argued strongly that quantum computing would not be technologically feasible, pointing out that all the discussion so far lived in equations. Peter Shor’s factoring algorithm was still two years away. Quantum information was a topic for a small group of physicists and computer scientists, and most people in the room had no reason to need a new unit.",
        "Over the summer of 1992 Schumacher turned the idea into a theorem. Physical Review A received his paper “Quantum coding” on 9 April 1993, and it was published in April 1995 in volume 51, starting on page 2738. The abstract explains the name in passing: it speaks of the number of spin-1/2 systems, called “quantum bits” or “qubits”, needed to represent a quantum signal faithfully. In other words, the word arrived together with a precise way of counting.",
        "Two things are worth separating here. Two-level quantum systems, and the idea of storing information in them, were not new: Paul Benioff, Richard Feynman, David Deutsch and others had written about quantum computers with two-state components in the 1980s. What Schumacher added was a name for the unit and a theorem that says how many units a given quantum source really needs. Before 1992 people spoke of spins, two-state systems or quantum bits. After 1995 the field had a word with an operational definition behind it.",
      ],
    },
    {
      heading: "The classical background: Shannon’s source coding theorem",
      paras: [
        "To see what “Quantum coding” proved, it helps to recall the classical result it imitates. In 1948 Claude Shannon showed that a source emitting symbols at random, one after another, can be compressed to an average of H bits per symbol, where H is the Shannon entropy of the source’s probability distribution, and that no reliable code can do better. For a source that emits A with probability p and B with probability 1 − p, the entropy is H(p) = −p log₂ p − (1 − p) log₂ (1 − p). A fair coin has H = 1 bit per toss. A coin that lands heads 90 per cent of the time has H(0.9) ≈ 0.469 bits per toss, so a long record of a thousand tosses can be stored in about 469 bits.",
        "The proof rests on the idea of typical sequences. In a long sequence of n tosses of the biased coin, almost all the probability sits on sequences with close to 0.9n heads. There are only about 2^(nH) such sequences, far fewer than the 2^n possible ones. Give each typical sequence a binary label of about nH bits, and ignore the rare atypical sequences. The chance of hitting an unlabelled sequence shrinks towards zero as n grows, so the error can be made as small as you like.",
        "Shannon’s theory assumes something that is so obvious classically that it is easy to miss: the symbols A and B can be told apart perfectly. You can look at the symbol, copy it, and write down its label. In quantum mechanics this fails. If a source sends photons in polarisation states that are not orthogonal, no measurement can always tell which one was sent. And measuring, in any case, disturbs the state. So the question Schumacher faced was not just how to shorten a list of labels. It was how many two-level quantum systems are needed to carry the quantum states themselves, so that the receiver ends up with something almost identical to what was sent, even though nobody along the way ever learns which state it was.",
        "The answer he found has the same shape as Shannon’s, with one change. The Shannon entropy of the labels is replaced by the von Neumann entropy of the source’s average quantum state, its density matrix. When the signal states are orthogonal the two entropies agree and quantum coding reduces to classical coding. When the signal states overlap, the von Neumann entropy is smaller, and the quantum signal can be squeezed into fewer qubits than the classical labels would need. The abstract of the 1995 paper states plainly that the theorem holds whether or not the signal states are orthogonal.",
      ],
    },
    {
      heading: "Schumacher compression: how it works",
      paras: [
        "Suppose a source sends one of several pure quantum states, state |ψ_i⟩ with probability p_i, independently each time. A receiver who does not know which state was sent describes each signal by the density matrix ρ = Σ p_i |ψ_i⟩⟨ψ_i|. The von Neumann entropy is S(ρ) = −Σ λ_k log₂ λ_k, computed from the eigenvalues λ_k of ρ. Schumacher’s theorem says two things. First, for any amount of extra qubits per signal, however small, long blocks of n signals can be encoded into about n(S + small) qubits and decoded with average fidelity approaching 1. Second, any scheme that uses fewer than about nS qubits must have fidelity that drops towards zero for long blocks.",
        "The construction copies Shannon’s typical sequences, but works in Hilbert space. Write ρ in its own eigenbasis, so that each signal looks like a mixture of eigenvectors |a⟩ and |b⟩ with weights λ_a and λ_b. For a block of n signals, form all strings of eigenvectors such as |a a b a …⟩. The strings whose pattern of a’s and b’s is typical, in exactly Shannon’s sense, span a subspace called the typical subspace. Its dimension is about 2^(nS), and the projector onto it captures almost all of the weight of ρ⊗n when n is large.",
        "The encoder measures whether the block lies in the typical subspace. This is a yes or no measurement that does not reveal which signal states were sent, so it disturbs the signals only slightly. If the answer is yes, which happens with probability close to 1, the block is now a state inside a space of about 2^(nS) dimensions, and a unitary rotation moves it into nS qubits. Those qubits are sent. The receiver pads them with fresh qubits in a fixed state and runs the inverse rotation. If the answer was no, the encoder sends some fixed state and accepts an error. A standard estimate shows the average fidelity is at least 2P − 1, where P is the weight of the typical subspace, so it approaches 1 as P does.",
        "Jozsa and Schumacher published a cleaner version of this argument in the December 1994 issue of the Journal of Modern Optics, reviewing the theorem and proving it with a simplified block coding scheme. The converse, that fewer than S qubits per signal cannot work, was first proved under an assumption that the decoder is unitary. In a paper posted on 8 March 1996, Howard Barnum, Christopher Fuchs, Richard Jozsa and Schumacher removed that assumption, deriving a fidelity limit that holds for any encoding and decoding, including measurements and other non-unitary steps.",
      ],
      worked: {
        title: "Worked example: how many qubits does a stream of |0⟩ and |+⟩ really need?",
        steps: [
          "A source sends |0⟩ or |+⟩ = (|0⟩ + |1⟩)/√2, each with probability 1/2. The classical label (“which one?”) carries 1 bit per signal, so naive storage uses one qubit per signal.",
          "Overlap: ⟨0|+⟩ = 1/√2 ≈ 0.7071. For two equally likely pure states with overlap s, the eigenvalues of ρ are (1 + s)/2 and (1 − s)/2, so λ_a = (1 + 0.7071)/2 ≈ 0.8536 and λ_b ≈ 0.1464. (These equal cos²(π/8) and sin²(π/8).)",
          "Von Neumann entropy: S = −0.8536 log₂ 0.8536 − 0.1464 log₂ 0.1464 ≈ 0.1949 + 0.4060 ≈ 0.601 qubits per signal.",
          "So a block of 1,000 signals can, for large blocks, be carried by about 601 qubits with fidelity close to 1, a saving of about 40 per cent, even though nobody ever learns which state each signal was.",
          "Small-block illustration with n = 3. Strings of eigenvectors and their weights: aaa has 0.8536³ ≈ 0.622; each of aab, aba, baa has 0.8536² × 0.1464 ≈ 0.107; each string with two b’s has ≈ 0.018; bbb has ≈ 0.003.",
          "Keep the four most likely strings (aaa plus the three with one b). They span a 4-dimensional subspace, which fits in 2 qubits. Weight captured: P ≈ 0.622 + 3 × 0.107 ≈ 0.942.",
          "Fidelity estimate: average fidelity is at least 2P − 1 ≈ 2 × 0.942 − 1 ≈ 0.884. Three qubits have been squeezed into two at a modest fidelity cost. Longer blocks push the rate down towards 0.601 and the fidelity up towards 1.",
        ],
      },
    },
    {
      heading: "Why overlapping states compress better",
      paras: [
        "The result can feel paradoxical at first. If the sender chooses between two states with a fair coin, that choice is one bit of classical information. How can the quantum signal fit into 0.601 qubits per use? The answer is that the receiver of the compressed qubits does not get the bit. Because |0⟩ and |+⟩ overlap, the bit was never fully readable from the quantum signal in the first place. Schumacher’s theorem counts the resources needed to transport the quantum states, not to transport knowledge of which state was prepared.",
        "The more two signal states overlap, the less room they need. When the overlap is zero the states are perfectly distinguishable, the entropy is 1, and no compression is possible: the quantum problem is just Shannon’s fair coin. When the overlap is 1 the two “different” states are the same state, the entropy is 0, and nothing needs to be sent at all, because the receiver can prepare the state alone. Between those extremes the entropy falls smoothly, as the table below shows.",
        "The same table also shows a second number: how much classical information a receiver could actually learn by measuring each signal one at a time with the measurement that best tells the two states apart, often called the Helstrom measurement. Its error rate is (1 − √(1 − s²))/2 for overlap s, and the resulting information per signal is 1 − H(error). This number is always below the von Neumann entropy for overlapping states. The gap is not a flaw in the compression theorem. It reflects the fact that S measures quantum resources, while the information extractable by measurement is limited separately, by the Holevo bound and by the choice of measurement.",
        "A practical warning follows from the construction. Schumacher compression works on long blocks and needs the source’s density matrix to be known in advance, because the typical subspace is built from ρ’s eigenbasis. It also assumes signals arrive independently with the same statistics. Later work relaxed some of these assumptions, for example with universal compression schemes and variable-length codes, but the basic rate S remains the benchmark every scheme is measured against.",
      ],
      table: {
        caption: "Two equally likely pure signal states with overlap s: Schumacher rate versus classical information gained by measuring each signal singly (values computed from the formulas in the text)",
        head: ["Overlap |⟨ψ₁|ψ₂⟩|", "Eigenvalues of ρ", "Schumacher rate S (qubits per signal)", "Helstrom error per signal", "Bits learned per signal by that measurement"],
        rows: [
          ["0 (orthogonal)", "0.5, 0.5", "1.000", "0", "1.000"],
          ["0.5", "0.75, 0.25", "0.811", "0.067", "0.645"],
          ["0.707 (|0⟩ and |+⟩)", "0.854, 0.146", "0.601", "0.146", "0.399"],
          ["0.9", "0.95, 0.05", "0.286", "0.282", "0.142"],
          ["0.99", "0.995, 0.005", "0.045", "0.430", "0.014"],
          ["1 (identical)", "1, 0", "0", "0.5", "0"],
        ],
      },
    },
    {
      heading: "No broadcasting: no-cloning for mixed states",
      paras: [
        "The no-cloning theorem says that no physical process can take an arbitrary unknown pure state and output two copies of it. On 8 November 1995 Howard Barnum, Carlton Caves, Christopher Fuchs, Richard Jozsa and Benjamin Schumacher posted a paper that extended this idea in two directions at once. It appeared in Physical Review Letters in 1996 under the title “Noncommuting mixed states cannot be broadcast”.",
        "The first extension is from pure to mixed states. In practice a quantum state is often not known exactly, or is entangled with something else, and is described by a density matrix rather than a single vector. The second extension is a weaker notion of copying. Cloning asks for the joint state of two systems to be exactly two independent copies. Broadcasting asks only that each system, looked at on its own, should end up in the original state. The two outputs are allowed to be correlated with each other in any way. The abstract states the requirement as reproducing the state only marginally on each system.",
        "The theorem says that a set of states can be broadcast only if all their density matrices commute with each other. Commuting density matrices can be diagonalised in a common basis, and in that basis they behave like ordinary probability distributions over classical labels. Such states can be broadcast by measuring in the common basis and preparing two systems according to the result. Anything genuinely quantum, meaning states whose density matrices do not commute, cannot be spread to two places even in this weaker sense.",
        "The result connects directly to Schumacher compression. Both theorems are about what a quantum signal can and cannot do when you do not know which state it carries. Compression says you can move it into fewer systems without learning it. No-broadcasting says you cannot fan it out into more systems without destroying it. Together they mark the boundary between classical information, which can be copied freely, and quantum information, which can be moved but not duplicated. The theorem is also used in security arguments for quantum key distribution, where an eavesdropper who could broadcast the signals would gain information without leaving a trace.",
      ],
    },
    {
      heading: "Concentrating partial entanglement",
      paras: [
        "On 21 November 1995, two weeks after the broadcasting paper, Charles Bennett, Herbert Bernstein, Sandu Popescu and Schumacher posted “Concentrating Partial Entanglement by Local Operations”, published in Physical Review A volume 53 in 1996. It answered a question that matters for any use of entanglement as a resource: if two people share many pairs of particles that are only partly entangled, can they turn them into fewer pairs that are fully entangled, using only local operations and ordinary communication?",
        "The setting is a pure state of two qubits of the form cos θ |00⟩ + sin θ |11⟩. When cos²θ = 1/2 this is a maximally entangled Bell pair, sometimes called an EPR pair or a singlet up to local rotations. For other values it is less useful: teleportation with it is imperfect, and so are entanglement-based key distribution and superdense coding. The paper’s answer is yes, and it gives the exact exchange rate. From n partly entangled pairs, the parties can extract asymptotically nE maximally entangled pairs, where E is the von Neumann entropy of either party’s reduced density matrix, now called the entropy of entanglement. For the state above, E = H(cos²θ).",
        "The abstract also states the converse. Two parties who share only singlets and can communicate classically can build any pure or mixed entangled state, and for pure states the conversion back and forth runs at the same rate. In other words, entanglement of pure bipartite states behaves like a conserved currency, measured in units of one Bell pair, later called an ebit. The entropy of entanglement is the exchange rate. This is the same entropy that sets the rate of Schumacher compression, applied now to one half of an entangled pair.",
        "The method the paper introduced, often called the Schmidt projection, is easy to describe. Each party measures how many of their n particles are in state |1⟩, without measuring which ones. Because the state is symmetric, both parties get the same number k. The result collapses the n pairs into an equal superposition of all the arrangements with k ones, which is a maximally entangled state of dimension equal to the binomial coefficient C(n, k). That state can then be converted into about log₂ C(n, k) Bell pairs. Averaged over k, the yield per pair approaches E as n grows.",
      ],
      worked: {
        title: "Worked example: the Schmidt projection on four partly entangled pairs",
        steps: [
          "Take pairs in the state √0.8 |00⟩ + √0.2 |11⟩. Entropy of entanglement per pair: E = H(0.8) = −0.8 log₂ 0.8 − 0.2 log₂ 0.2 ≈ 0.258 + 0.464 ≈ 0.722 ebits.",
          "With n = 4 pairs, both parties measure k, the number of their particles in |1⟩. The probability of k is C(4, k) × 0.8^(4−k) × 0.2^k.",
          "k = 0: probability 0.8⁴ = 0.4096; the state left is |0000⟩|0000⟩, a product state worth 0 ebits.",
          "k = 1: probability 4 × 0.8³ × 0.2 = 0.4096; the state is an equal superposition of 4 arrangements, worth log₂ 4 = 2 ebits.",
          "k = 2: probability 6 × 0.8² × 0.2² = 0.1536; worth log₂ 6 ≈ 2.585 ebits. k = 3: probability 0.0256; worth 2 ebits. k = 4: probability 0.0016; worth 0 ebits.",
          "Expected yield: 0.4096 × 2 + 0.1536 × 2.585 + 0.0256 × 2 ≈ 0.819 + 0.397 + 0.051 ≈ 1.267 ebits from 4 pairs, or about 0.317 per pair.",
          "That is well below E ≈ 0.722 because 4 pairs is a tiny block. Repeating the calculation gives about 0.488 ebits per pair for n = 10, 0.681 for n = 100 and 0.716 for n = 1,000, approaching 0.722 as the paper’s theorem says.",
        ],
      },
    },
    {
      heading: "Entanglement fidelity: judging a channel by what it does to entanglement",
      paras: [
        "Compression and concentration are about ideal, noiseless processing. Real channels add noise. On 22 April 1996 Schumacher posted a single-author paper, “Sending quantum entanglement through noisy channels”, that set up much of the language still used to describe how well a noisy process preserves quantum information.",
        "The idea is to test a channel not on single states but on half of an entangled pair. Prepare a system Q together with a reference system R in an entangled pure state, so that Q on its own looks like the density matrix ρ you care about. Send Q through the channel, described mathematically by a superoperator, while R sits untouched. Then ask how close the final joint state of R and Q is to the original entangled state. That overlap is the entanglement fidelity F_e. It is a stringent test: a channel that preserves every individual input state of Q very well but scrambles the phase relationships between them will destroy the entanglement with R and score badly.",
        "The paper also defines a second quantity, S_e, which the abstract calls entropy production: the entropy the channel’s environment gains, which can be computed from the final state of R and Q together. The abstract stresses a property that makes both quantities practical: they depend only on ρ and the channel, not on which particular entangled purification was chosen. The paper relates F_e and S_e to other fidelities and entropies and proves an inequality that the abstract describes as reminiscent of the classical Fano inequality, which in information theory links error probability to remaining uncertainty.",
        "Entanglement fidelity became a standard figure of merit for quantum error correction and quantum memories, because preserving entanglement with an unseen reference is exactly what a quantum memory must do if it is to work as part of a larger computation. The same framework, a channel acting on half of an entangled state with a reference kept aside, underlies the coherent information introduced in a companion paper with Michael Nielsen on the same day.",
      ],
    },
    {
      heading: "Coherent information and the quantum data processing inequality",
      paras: [
        "The second paper of 22 April 1996, “Quantum data processing and error correction” by Schumacher and Michael Nielsen, published in Physical Review A, introduced a quantity it called coherent information. The abstract describes it as a measure of how much quantum information a noisy channel conveys.",
        "Using the same set-up as before, with Q entangled with a reference R and Q sent through the channel, the coherent information is I_c = S(Q′) − S(R′Q′): the entropy of the channel output minus the entropy of the joint output with the reference. Classically, the entropy of a pair of systems is never less than the entropy of one part, so the analogous quantity would never be positive. Quantum mechanically, the joint state of an entangled pair can have lower entropy than either part, so I_c can be positive. It is positive when entanglement with the reference survives the channel, and it can be negative when the channel destroys too much.",
        "The paper proves two things. First, a quantum version of the data processing inequality: if the output of one channel is fed into a second channel, the coherent information cannot increase. Post-processing can only lose quantum information, just as classical post-processing can only lose classical information. Second, a simple condition for perfect quantum error correction: a channel’s action on a given input can be undone exactly if and only if the coherent information equals the input entropy S(ρ), its largest possible value. This gave an information-theoretic test for error correction to sit alongside the algebraic conditions found by Knill and Laflamme.",
        "Coherent information turned out to be more than a convenient definition. Later work by others, which this profile does not detail because we did not open those papers, showed that the quantum capacity of a channel, the rate at which qubits can be sent through it reliably, is given by the coherent information optimised over inputs and over many uses of the channel. The quantity introduced here is therefore the quantum counterpart of Shannon’s mutual information in the capacity formula.",
      ],
      worked: {
        title: "Worked example: coherent information of a dephasing channel",
        steps: [
          "Channel: with probability p = 0.1 it applies a phase flip Z to the qubit; otherwise it leaves it alone. Input: Q is half of a maximally entangled pair with R, so S(Q) = 1.",
          "Output of Q alone: a phase flip does not change a maximally mixed state, so S(Q′) = 1.",
          "Joint output: R′Q′ is the Bell state with probability 0.9 and the Z-flipped Bell state with probability 0.1. These are orthogonal pure states, so S(R′Q′) = H(0.1) = −0.1 log₂ 0.1 − 0.9 log₂ 0.9 ≈ 0.332 + 0.137 ≈ 0.469.",
          "Coherent information: I_c = S(Q′) − S(R′Q′) ≈ 1 − 0.469 = 0.531 qubits per use.",
          "Perfect correction test: I_c = 0.531 is less than S(ρ) = 1, so by the Schumacher–Nielsen condition this channel cannot be undone exactly on a single use. Error-correcting codes spread over many uses are needed instead.",
          "Comparison: with p = 0 the joint state stays pure, S(R′Q′) = 0, and I_c = 1 = S(ρ), which is the perfect-correction case. With p = 0.5 the joint entropy is H(0.5) = 1 and I_c = 0: no quantum information gets through.",
        ],
      },
    },
    {
      heading: "Classical messages through noisy quantum channels",
      paras: [
        "Schumacher compression is about sending quantum states. A different question is how many ordinary bits can be sent through a quantum channel, when the sender encodes a message in quantum states and the receiver measures. Alexander Holevo had shown in 1973 that a quantity now written χ bounds the classical information obtainable from an ensemble of quantum states. For an ensemble of states ρ_i with probabilities p_i, χ = S(Σ p_i ρ_i) − Σ p_i S(ρ_i). For pure states the second term vanishes and χ is just the von Neumann entropy of the average state, the same S that appears in compression.",
        "Whether that bound can actually be reached, and how, was open for over two decades. Reaching it requires long codewords and a receiver who measures many signals together rather than one at a time. In a paper published in Physical Review A on 1 July 1997, volume 56, pages 131 to 138, Schumacher and Michael Westmoreland treated the case of noisy channels, where the signal states arriving at the receiver are mixed rather than pure, and showed that rates up to χ of the output ensemble are achievable. Holevo reached the same conclusion independently around the same time, and the result is now usually called the Holevo–Schumacher–Westmoreland theorem, or HSW theorem.",
        "The theorem shows how a quantum channel’s classical capacity, when product-state codewords are used, can be computed by maximising χ over input ensembles. It also explains the gap seen in the table above. For the |0⟩ and |+⟩ source, χ = 0.601 bits per signal is achievable with long codes and collective measurements, while measuring each signal on its own with the best single-signal measurement yields about 0.399 bits. The extra 0.2 bits per signal is available only to a receiver who processes many signals at once in a quantum way.",
        "Later research by others examined whether the HSW formula still gives the full classical capacity when entangled codewords across many channel uses are allowed. That later story is outside what the sources opened for this profile cover in detail, so we note only that the HSW rate is the product-state capacity, not in every case the unrestricted one.",
      ],
      table: {
        caption: "Schumacher’s main papers of 1993–1997, with dates and venues as given on the abstract or index pages we opened",
        head: ["Date", "Paper", "Co-authors", "Venue", "Main result"],
        rows: [
          ["Received 9 Apr 1993, published Apr 1995", "Quantum coding", "None", "Phys. Rev. A 51, 2738", "Pure-state quantum data can be compressed to S(ρ) qubits per signal"],
          ["1 Dec 1994", "A New Proof of the Quantum Noiseless Coding Theorem", "R. Jozsa", "J. Mod. Opt. 41(12), 2343–2349", "Simplified block-coding proof"],
          ["Posted 8 Nov 1995", "Noncommuting mixed states cannot be broadcast", "H. Barnum, C. M. Caves, C. A. Fuchs, R. Jozsa", "Phys. Rev. Lett. 76, 2818 (1996)", "Only commuting states can be broadcast"],
          ["Posted 21 Nov 1995", "Concentrating Partial Entanglement by Local Operations", "C. H. Bennett, H. J. Bernstein, S. Popescu", "Phys. Rev. A 53, 2046 (1996)", "Singlet yield per pair tends to entropy of entanglement"],
          ["Posted 8 Mar 1996", "A General Fidelity Limit for Quantum Channels", "H. Barnum, C. A. Fuchs, R. Jozsa", "Phys. Rev. A (DOI 10.1103/PhysRevA.54.4707)", "Converse of compression for any decoding"],
          ["Posted 22 Apr 1996", "Sending quantum entanglement through noisy channels", "None", "arXiv quant-ph/9604023", "Entanglement fidelity and entropy production"],
          ["Posted 22 Apr 1996", "Quantum data processing and error correction", "M. A. Nielsen", "Phys. Rev. A (DOI 10.1103/PhysRevA.54.2629)", "Coherent information and data processing inequality"],
          ["1 Jul 1997", "Sending classical information via noisy quantum channels", "M. D. Westmoreland", "Phys. Rev. A 56, 131–138", "Classical rate χ achievable on noisy channels"],
        ],
      },
    },
    {
      heading: "Textbooks, video courses and teaching quantum theory from qubits up",
      paras: [
        "Alongside research papers Schumacher has written two textbooks. The first, “Physics in Spacetime: An Introduction to Special Relativity”, was published by Rinton Press in 2005, according to Hendrix College. The second, written with Michael Westmoreland, is “Quantum Processes, Systems, and Information”, published by Cambridge University Press on 25 March 2010 in print, with an online edition from 5 June 2012. It runs to 482 pages.",
        "The Cambridge book is unusual among undergraduate quantum mechanics texts in its starting point. Instead of beginning with waves, the Schrödinger equation and the hydrogen atom, it opens with three elementary qubit systems and builds the formalism of quantum theory from them. The publisher’s description says it treats measurement and distinguishability, emphasises how quantum systems evolve in time and gives attention to conceptual and foundational questions. Beyond the standard material it covers communication and measurement, entanglement, entropy and thermodynamics, and quantum information processing, and it includes more than 800 exercises and problems.",
        "That order of topics reflects the way quantum information changed how physics can be taught. Two-level systems are the simplest place where superposition, measurement, incompatible observables and entanglement all show up, and the mathematics needed is two-by-two matrices rather than differential equations. A student who learns the qubit first meets the strange parts of quantum theory early and in their cleanest form. The book then adds continuous systems later, when the conceptual structure is already in place.",
        "Schumacher has also taught general audiences. Hendrix lists two video courses he made for The Teaching Company, which sells lecture series under the name The Great Courses: “Quantum Mechanics: The Physics of the Microscopic World” in 2009 and “Impossible: Physics Beyond the Edge” in 2010, with a course on gravitation planned at the time the Hendrix page was written.",
      ],
    },
    {
      heading: "What the work did not show, and where it stands now",
      paras: [
        "It is worth being precise about the limits of Schumacher’s results, because the word qubit now appears in so many contexts. The 1995 theorem is about sources of pure states emitted independently with known statistics, and it is an asymptotic statement about long blocks. It says nothing about how to build a quantum computer, how long qubits stay coherent, or how many physical qubits a fault-tolerant machine needs. When a company announces a processor with a given number of qubits, it is counting physical two-level systems, not the information-theoretic qubits of Schumacher’s theorem, and the two numbers measure different things.",
        "Several extensions were left for later work. Compression of mixed-state ensembles, where each signal is itself a density matrix, turned out to be harder and does not in general reduce to the von Neumann entropy of the average state. Universal schemes that work without knowing ρ in advance, and variable-length quantum codes, were developed by others in the late 1990s and 2000s. Similarly, the HSW theorem gives the classical capacity for product-state codewords, and the coherent information gives the quantum capacity only after optimising over many channel uses, a fact that makes channel capacities hard to compute in practice.",
        "Experiments have caught up with some of these ideas. In October 2014 Lee Rozema, Dylan Mahler, Alex Hayat, Peter Turner and Aephraim Steinberg posted a paper, published in Physical Review Letters, describing a protocol by which an ensemble of identically prepared qubits can be compressed into exponentially fewer qubits, and an experiment with photons that compressed three qubits into two. That protocol targets a different situation from Schumacher’s, because it exploits the fact that all the qubits are copies of the same unknown state, but it shows quantum data compression moving from blackboard to optical table.",
        "Meanwhile the concepts from Schumacher’s papers of 1995 to 1997 have become standard vocabulary. Von Neumann entropy as a resource count, entanglement fidelity as a figure of merit, coherent information as the route to quantum capacity, no-broadcasting as a limit on spreading quantum states, and the entropy of entanglement as the exchange rate for Bell pairs all appear in graduate textbooks on quantum information. The 2017 Science News article summed up the qubit’s place by noting that it was introduced two years before Shor’s algorithm and supplied the conceptual tool the field needed.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Coining and defining the qubit",
      year: "1992–1995",
      description:
        "After joking with William Wootters about measuring quantum information in “qubits”, Schumacher used and defined the term in a talk at a 1992 Dallas conference on the physics of computation. His paper “Quantum coding”, received by Physical Review A in April 1993 and published in 1995, gave it an operational meaning: the number of two-level systems needed to carry a quantum signal faithfully. The word is now the standard unit for quantum computers and quantum communication.",
    },
    {
      title: "Quantum noiseless coding theorem (Schumacher compression)",
      year: "1995",
      description:
        "Proved that independent pure-state quantum signals can be compressed into S(ρ) qubits per signal, where S is the von Neumann entropy of the average state, and that fewer qubits cannot work for long blocks. This is the quantum analogue of Shannon’s source coding theorem. A simpler proof followed with Richard Jozsa in 1994, and a general converse with Barnum, Fuchs and Jozsa in 1996.",
    },
    {
      title: "No-broadcasting theorem",
      year: "1995–1996",
      description:
        "With Barnum, Caves, Fuchs and Jozsa, showed that a set of mixed quantum states can be broadcast, meaning reproduced on each of two systems even with correlations allowed between the copies, only if the density matrices commute. This extends the no-cloning theorem from pure to mixed states and from exact copying to a weaker marginal requirement, and it marks a sharp line between classical and quantum information.",
    },
    {
      title: "Entanglement concentration",
      year: "1995–1996",
      description:
        "With Bennett, Bernstein and Popescu, showed that two separated parties holding many partly entangled pure pairs can, by local operations, extract maximally entangled pairs at a rate equal to the entropy of entanglement, and that the reverse conversion runs at the same rate. This made the entropy of entanglement the standard measure for pure bipartite entanglement and introduced the Schmidt projection method.",
    },
    {
      title: "Entanglement fidelity and coherent information",
      year: "1996",
      description:
        "Introduced entanglement fidelity and entropy production to judge how well a noisy channel preserves quantum information, by testing it on half of an entangled pair. With Michael Nielsen, introduced coherent information, proved that quantum processing cannot increase it, and gave a necessary and sufficient condition for perfect quantum error correction in terms of it. Coherent information later became the basis of the quantum channel capacity formula.",
    },
    {
      title: "Classical capacity of noisy quantum channels",
      year: "1997",
      description:
        "With Michael Westmoreland, showed that classical messages can be sent through a noisy quantum channel at rates up to the Holevo quantity χ of the output ensemble, using long codewords and collective measurement. With Holevo’s independent work this forms the HSW theorem, which gives the product-state classical capacity of any quantum channel and shows when collective measurements beat signal-by-signal decoding.",
    },
  ],
  honors: [
    { year: "1982", name: "President’s Medal, Hendrix College (at graduation, with High Honors)" },
    { year: "2002", name: "Quantum Communication Award" },
    { year: "Undated in our sources", name: "Fellow of the American Physical Society" },
    { year: "Undated in our sources", name: "Rosenbaum Fellow, Isaac Newton Institute, Cambridge University" },
    { year: "Undated in our sources", name: "Moore Distinguished Scholar, Institute for Quantum Information, California Institute of Technology" },
    { year: "Undated in our sources", name: "Robert Tomsich Award for faculty research, Kenyon College (received twice)" },
  ],
  publications: [
    { title: "Quantum coding", year: "1995", venue: "Physical Review A 51, 2738", url: "https://link.aps.org/doi/10.1103/PhysRevA.51.2738" },
    { title: "A New Proof of the Quantum Noiseless Coding Theorem (with R. Jozsa)", year: "1994", venue: "Journal of Modern Optics 41(12), 2343–2349", url: "https://www.scilit.com/publications/68bfd686bc3bb9f97d7b3bad3c04e1c2" },
    { title: "Noncommuting mixed states cannot be broadcast (with H. Barnum, C. M. Caves, C. A. Fuchs, R. Jozsa)", year: "1996", venue: "Physical Review Letters 76, 2818", url: "https://arxiv.org/abs/quant-ph/9511010" },
    { title: "Concentrating partial entanglement by local operations (with C. H. Bennett, H. J. Bernstein, S. Popescu)", year: "1996", venue: "Physical Review A 53, 2046", url: "https://arxiv.org/abs/quant-ph/9511030" },
    { title: "A general fidelity limit for quantum channels (with H. Barnum, C. A. Fuchs, R. Jozsa)", year: "1996", venue: "Physical Review A (DOI 10.1103/PhysRevA.54.4707)", url: "https://arxiv.org/abs/quant-ph/9603014" },
    { title: "Sending quantum entanglement through noisy channels", year: "1996", venue: "arXiv quant-ph/9604023", url: "https://arxiv.org/abs/quant-ph/9604023" },
    { title: "Quantum data processing and error correction (with M. A. Nielsen)", year: "1996", venue: "Physical Review A (DOI 10.1103/PhysRevA.54.2629)", url: "https://arxiv.org/abs/quant-ph/9604022" },
    { title: "Sending classical information via noisy quantum channels (with M. D. Westmoreland)", year: "1997", venue: "Physical Review A 56, 131–138", url: "https://scilit.com/publications/3f166cb5beb594b6124e67c8b53e4b2a" },
  ],
  legacy: [
    "The most visible legacy is a word. “Qubit” is now the unit in which quantum processors, quantum memories and quantum communication links are described, and Hendrix College notes that it has made its way into several dictionaries, including the Scrabble dictionary. What gives the word its weight is that it arrived with a theorem: the qubit is not just a nickname for a two-level system but the unit in which the information content of a quantum source can be counted.",
    "The deeper legacy is a way of thinking. Schumacher’s papers of 1995 to 1997 treated quantum states as a kind of information with its own rules, which can be compressed, transmitted, protected and converted, but not copied or broadcast. The quantities he introduced or co-introduced, von Neumann entropy as a resource count, entropy of entanglement, entanglement fidelity, entropy production and coherent information, are now the basic measuring tools of quantum Shannon theory.",
    "His collaborations helped turn a scattered set of ideas into a field. Working with Jozsa, Bennett, Popescu, Bernstein, Barnum, Caves, Fuchs, Nielsen and Westmoreland, he contributed to results that sit at the centre of every graduate course in quantum information. The no-broadcasting theorem is part of the standard toolkit for security proofs, entanglement concentration is the first step in the theory of entanglement as a resource, and coherent information is the starting point for quantum channel capacities.",
    "Finally, he showed that foundational research can be done from a liberal arts college. Kenyon is primarily an undergraduate institution, and Schumacher has taught everything from introductory laboratories to a humanities course on Galileo and Einstein. His textbook with Westmoreland carries the qubit-first approach into the undergraduate classroom, and at least one of his Kenyon advisees, Robin Blume-Kohout, went on to a career in quantum information science and to lead a major journal in the field.",
  ],
  misconceptions: [
    {
      myth: "Schumacher invented the idea of a two-level quantum bit.",
      fact: "Quantum computers built from two-state systems had been discussed in the 1980s by Benioff, Feynman, Deutsch and others. Schumacher’s contributions were the name “qubit”, first used in a 1992 talk, and the theorem that turns it into a precise unit for measuring quantum information.",
    },
    {
      myth: "Schumacher compression lets you store one classical bit in less than one qubit.",
      fact: "It compresses quantum states, not knowledge about them. When signal states overlap, the classical label of which state was sent is not fully readable from the signal anyway. The compressed qubits carry the states faithfully, but the Holevo bound still limits the classical information any receiver can extract.",
    },
    {
      myth: "The word qubit was invented by John Wheeler.",
      fact: "Science News states plainly that Wheeler, Schumacher’s doctoral supervisor, did not invent the term. Schumacher came up with it after a conversation with William Wootters, another of Wheeler’s former students, and introduced it at a 1992 Dallas meeting.",
    },
    {
      myth: "A processor with 100 qubits holds 100 qubits of information in Schumacher’s sense.",
      fact: "Hardware qubit counts are numbers of physical two-level systems. Schumacher’s qubit is an information-theoretic unit defined by long-block compression with fidelity approaching 1. Noise, errors and the overhead of error correction mean the two counts can differ greatly.",
    },
    {
      myth: "No-broadcasting is just another name for no-cloning.",
      fact: "No-cloning concerns making two independent exact copies of an unknown pure state. No-broadcasting, proved by Barnum, Caves, Fuchs, Jozsa and Schumacher, is stronger: it forbids even the weaker task of reproducing a mixed state on each of two systems separately, unless the possible states commute.",
    },
  ],
  faq: [
    {
      q: "Who coined the word qubit?",
      a: "Benjamin Schumacher of Kenyon College. According to Science News, he and William Wootters joked a few months before a 1992 Dallas conference on the physics of computation that quantum information might be measured in qubits. Schumacher decided it was a good idea, used and defined the term in his Dallas talk, and gave it a precise meaning in his paper “Quantum coding”, received by Physical Review A in April 1993 and published in April 1995.",
    },
    {
      q: "What is Schumacher compression?",
      a: "It is the quantum version of data compression. A source that emits pure quantum states at random can be encoded, in long blocks, into a number of qubits equal to the von Neumann entropy of its average density matrix per signal, with fidelity approaching 1. The encoder projects the block onto a typical subspace and rotates it into fewer qubits; the decoder reverses the rotation. Using fewer qubits than the entropy makes the fidelity collapse.",
    },
    {
      q: "How is Schumacher’s theorem related to Shannon’s?",
      a: "It has the same structure. Shannon showed that classical data can be compressed to its Shannon entropy per symbol using typical sequences. Schumacher replaced sequences with subspaces of Hilbert space and the Shannon entropy with the von Neumann entropy. If the signal states are orthogonal the two theorems give the same answer. If they overlap, the quantum signals can be compressed further than their classical labels would allow.",
    },
    {
      q: "What is the no-broadcasting theorem?",
      a: "Proved in 1995 by Barnum, Caves, Fuchs, Jozsa and Schumacher, it says that a set of quantum states can be broadcast, meaning reproduced on each of two systems when looked at separately, only if their density matrices all commute. Commuting states behave like classical probability distributions. So genuinely quantum states cannot be spread to two places, even if the copies are allowed to be correlated, which strengthens the no-cloning theorem.",
    },
    {
      q: "What did the entanglement concentration paper show?",
      a: "Bennett, Bernstein, Popescu and Schumacher showed in 1995 that two parties sharing n copies of a partly entangled pure state can extract about nE maximally entangled pairs using only local operations, where E is the entropy of entanglement. Their method measures how many particles are in state |1⟩ on each side. The reverse conversion, building partly entangled states from singlets plus classical communication, works at the same rate.",
    },
    {
      q: "What is coherent information?",
      a: "Introduced by Schumacher and Michael Nielsen in 1996, it measures how much quantum information survives a noisy channel. Send half of an entangled pair through the channel and subtract the entropy of the joint output from the entropy of the channel output. It can be positive only because entangled states can have less joint entropy than their parts. It cannot increase under further processing, and equals its maximum exactly when perfect error correction is possible.",
    },
    {
      q: "What is the HSW theorem?",
      a: "The Holevo–Schumacher–Westmoreland theorem states that the classical capacity of a quantum channel, when codewords are product states, equals the maximum of the Holevo quantity χ over input ensembles. Schumacher and Westmoreland’s 1997 Physical Review A paper treated noisy channels with mixed output states, and Holevo reached the result independently. It requires long codewords and receivers that measure many signals jointly.",
    },
    {
      q: "Where did Benjamin Schumacher study?",
      a: "He took a BA at Hendrix College in 1982, graduating with High Honors and receiving the President’s Medal. He then did graduate work in theoretical physics at the University of Texas at Austin as an NSF Graduate Fellow and University Fellow, under John Archibald Wheeler, whose last graduate student he was. Kenyon College lists his PhD from Texas as 1990.",
    },
    {
      q: "Where does Benjamin Schumacher work?",
      a: "He has been at Kenyon College in Gambier, Ohio, since 1988 and is Professor of Physics there. He has also spent sabbaticals at Los Alamos National Laboratory and at Caltech’s Institute for Quantum Information as a Moore Distinguished Scholar, and made research visits to the Isaac Newton Institute, the Santa Fe Institute, the Perimeter Institute and universities in New Mexico, Montreal, Innsbruck and Queensland.",
    },
    {
      q: "What books has Schumacher written?",
      a: "Two textbooks: “Physics in Spacetime: An Introduction to Special Relativity” (Rinton Press, 2005) and, with Michael Westmoreland, “Quantum Processes, Systems, and Information” (Cambridge University Press, 2010). The second, 482 pages with more than 800 exercises, builds quantum theory starting from three elementary qubit systems. He has also presented video lecture courses on quantum mechanics and on the limits of physics for The Teaching Company.",
    },
    {
      q: "What awards has Schumacher received?",
      a: "The sources we opened list the 2002 Quantum Communication Award, fellowship of the American Physical Society, a Rosenbaum Fellowship at the Isaac Newton Institute in Cambridge, a Moore Distinguished Scholarship at Caltech, two Robert Tomsich Awards for faculty research at Kenyon, and the Hendrix College President’s Medal. Only the President’s Medal and the Quantum Communication Award are dated in those sources.",
    },
  ],
  famousQuote: {
    text: "In quantum mechanics, the essential unit of information is the qubit, the amount of information you can store in a spin.",
    source: "Benjamin Schumacher at the 1992 Dallas conference on the physics of computation, as quoted by Tom Siegfried in Science News, 5 July 2017",
  },
  related: [
    { label: "What is a qubit?", href: "/learn/what-is-a-qubit" },
    { label: "Qubit (dictionary)", href: "/dictionary/qubit" },
    { label: "Von Neumann entropy", href: "/dictionary/von-neumann-entropy" },
    { label: "Density matrix", href: "/dictionary/density-matrix" },
    { label: "No-cloning theorem", href: "/learn/no-cloning-theorem" },
    { label: "Entanglement distillation", href: "/dictionary/entanglement-distillation" },
    { label: "Quantum channel", href: "/dictionary/quantum-channel" },
    { label: "Quantum state fidelity", href: "/dictionary/quantum-state-fidelity" },
    { label: "Quantum channels lab", href: "/quantum-channels-lab" },
    { label: "A short history of quantum computing", href: "/learn/a-short-history-of-quantum-computing" },
  ],
  relatedPeople: ["william-wootters", "john-wheeler", "richard-jozsa", "alexander-holevo", "charles-bennett", "michael-nielsen"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Kenyon College directory: Benjamin Schumacher",
      url: "https://www.kenyon.edu/directory/benjamin-schumacher/",
      note: "Title Professor of Physics, Physics and Computing programmes, BA Hendrix 1982, PhD University of Texas at Austin 1990, research interests and list of recently taught courses.",
    },
    {
      title: "Hendrix College Odyssey Medal page: Benjamin Schumacher",
      url: "https://www.hendrix.edu/odysseymedal/default.aspx?id=57160",
      note: "Class of 1982 with High Honors and President’s Medal; NSF Graduate Fellow and University Fellow at Texas; Wheeler’s last graduate student; joined Kenyon 1988; honours list; two textbooks and two video courses with years; qubit in dictionaries.",
    },
    {
      title: "Tom Siegfried, “A quarter century ago, the qubit was born”, Science News, 5 July 2017",
      url: "https://www.sciencenews.org/article/quarter-century-ago-qubit-was-born",
      note: "The 1992 Dallas conference, the conversation with Wootters, Schumacher’s direct quotes including the definition used as the famous quote, summer 1992 theorem, Landauer’s scepticism, and that Wheeler did not coin the word.",
    },
    {
      title: "B. Schumacher, “Quantum coding”, Physical Review A 51, 2738 (APS abstract page)",
      url: "https://link.aps.org/doi/10.1103/PhysRevA.51.2738",
      note: "Received date 9 April 1993, 1995 publication, and the abstract: von Neumann entropy equals the number of qubits needed, valid whether or not signal states are orthogonal.",
    },
    {
      title: "R. Jozsa and B. Schumacher, “A New Proof of the Quantum Noiseless Coding Theorem” (Scilit record)",
      url: "https://www.scilit.com/publications/68bfd686bc3bb9f97d7b3bad3c04e1c2",
      note: "Authors, Journal of Modern Optics 41(12), pages 2343–2349, date 1 December 1994, and the abstract’s description of a simplified block coding proof.",
    },
    {
      title: "Barnum, Caves, Fuchs, Jozsa and Schumacher, “Noncommuting mixed states cannot be broadcast” (arXiv:quant-ph/9511010)",
      url: "https://arxiv.org/abs/quant-ph/9511010",
      note: "Authors, submission date 8 November 1995, DOI for Physical Review Letters 76, 2818, and the abstract’s definition of broadcasting as marginal reproduction.",
    },
    {
      title: "Bennett, Bernstein, Popescu and Schumacher, “Concentrating Partial Entanglement by Local Operations” (arXiv:quant-ph/9511030)",
      url: "https://arxiv.org/abs/quant-ph/9511030",
      note: "Authors, submission date 21 November 1995, DOI for Physical Review A 53, 2046, asymptotic singlet yield equal to entropy of entanglement, and the converse construction from singlets.",
    },
    {
      title: "Barnum, Fuchs, Jozsa and Schumacher, “A General Fidelity Limit for Quantum Channels” (arXiv:quant-ph/9603014)",
      url: "https://arxiv.org/abs/quant-ph/9603014",
      note: "Authors, submission date 8 March 1996, DOI 10.1103/PhysRevA.54.4707, and the abstract: a fidelity bound for any encoding and decoding, proving the converse of the noiseless coding theorem.",
    },
    {
      title: "B. Schumacher, “Sending quantum entanglement through noisy channels” (arXiv:quant-ph/9604023)",
      url: "https://arxiv.org/abs/quant-ph/9604023",
      note: "Submission date 22 April 1996; definitions of entanglement fidelity and entropy production with a reference system, independence from the purification, and the Fano-like inequality.",
    },
    {
      title: "B. Schumacher and M. A. Nielsen, “Quantum data processing and error correction” (arXiv:quant-ph/9604022)",
      url: "https://arxiv.org/abs/quant-ph/9604022",
      note: "Submission date 22 April 1996, DOI 10.1103/PhysRevA.54.2629, coherent information, the quantum data processing inequality and the condition for perfect error correction.",
    },
    {
      title: "B. Schumacher and M. D. Westmoreland, “Sending classical information via noisy quantum channels” (Scilit record)",
      url: "https://scilit.com/publications/3f166cb5beb594b6124e67c8b53e4b2a",
      note: "Authors, Physical Review A 56, issue 1, pages 131–138, date 1 July 1997, and the abstract’s extension from noiseless channels to noisy channels with mixed output states.",
    },
    {
      title: "Cambridge University Press: “Quantum Processes, Systems, and Information” by Schumacher and Westmoreland",
      url: "https://www.cambridge.org/core/books/quantum-processes-systems-and-information/4E459E64E1EE7121CA2321435FAECC8A",
      note: "Author affiliations (Kenyon College, Denison University), print date 25 March 2010, online 5 June 2012, 482 pages, qubit-first approach, topics and 800+ exercises.",
    },
    {
      title: "The Great Courses: About Benjamin Schumacher",
      url: "https://thegreatcoursesplus.com/benjamin-schumacher",
      note: "Publisher biography: PhD Texas 1990, sabbaticals at Los Alamos and at Caltech as Moore Distinguished Scholar, list of research visits, 2002 Quantum Communication Award, APS Fellow, and the special relativity book.",
    },
    {
      title: "APS News (July 2026): interview with Robin Blume-Kohout, new lead editor of PRX Quantum",
      url: "https://www.aps.org/apsnews/2026/07/prx-quantum-new-lead-editor",
      note: "Blume-Kohout names Schumacher as his Kenyon faculty advisor, recalls the sophomore physics course suggestion, and credits him with inventing the word qubit.",
    },
    {
      title: "Rozema, Mahler, Hayat, Turner and Steinberg, “Quantum Data Compression of a Qubit Ensemble” (arXiv:1410.3941)",
      url: "https://arxiv.org/abs/1410.3941",
      note: "Submission date 15 October 2014, DOI for Physical Review Letters 113, 160504, and the photonic experiment compressing three identically prepared qubits into two.",
    },
  ],
};
