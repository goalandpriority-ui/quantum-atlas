import type { Person } from "../people";

export const person: Person = {
  slug: "richard-jozsa",
  name: "Richard Jozsa",
  nationality: "Australian",
  field: "Quantum computation, quantum algorithms and complexity, quantum information theory",
  affiliations: [
    "University of Cambridge, Department of Applied Mathematics and Theoretical Physics (Leigh Trapnell Professor of Quantum Physics 2010–2021, Emeritus from 2021)",
    "King's College, Cambridge (Fellow 2010–2013 and from 2019)",
    "University of Bristol (Professor of Computer Science, 1999–2009)",
    "University of Plymouth (Senior Lecturer, then Professor of Mathematical Physics, 1994–1999)",
    "University of Montreal, DIRO (Research Fellow, 1992–1993)",
  ],
  era: "algorithms",
  shortBio:
    "Cambridge mathematical physicist who co-created the Deutsch–Jozsa algorithm, co-authored the 1993 teleportation paper and defined the fidelity used to compare mixed quantum states.",
  whyTheyMatter:
    "Richard Jozsa's name sits on two of the results that every quantum computing course teaches in its first weeks. With David Deutsch he published, in 1992, a problem that a quantum computer solves with certainty using exponentially less time than any deterministic classical method, the first clean example of its kind and a direct inspiration for Shor's factoring algorithm. A year later he was one of six authors of the paper that invented quantum teleportation. He then gave the field working tools: a usable fidelity for mixed states, a proof of quantum data compression, and a long line of theorems on when quantum circuits can or cannot be simulated classically. Those theorems, on entanglement, matchgates and commuting circuits, shaped how researchers argue about quantum advantage today.",
  life: [
    { year: "1981", event: "Completes a D.Phil. at Oxford with the thesis “Models in Categories and Twistor Theory”, supervised by Roger Penrose." },
    { year: "1982–1992", event: "Holds post-doctoral and teaching posts at Oxford, McGill, Sydney, New South Wales, Adelaide, Flinders and RMIT Melbourne." },
    { year: "1991", event: "Develops with David Deutsch the quantum algorithm later known as the Deutsch–Jozsa algorithm, according to Cambridge's Faculty of Mathematics." },
    { year: "1992", event: "“Rapid Solution of Problems by Quantum Computation” appears in Proceedings of the Royal Society A, volume 439, in December." },
    { year: "1992–1993", event: "Research Fellow at DIRO, University of Montreal." },
    { year: "1993", event: "Physical Review Letters publishes the teleportation paper by Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters on 29 March, after receiving it on 2 December 1992." },
    { year: "1994", event: "Publishes “Fidelity for Mixed Quantum States” and, with Schumacher, “A New Proof of the Quantum Noiseless Coding Theorem” in the December issue of the Journal of Modern Optics." },
    { year: "1994–1999", event: "Senior Lecturer, then Professor of Mathematical Physics, at the University of Plymouth." },
    { year: "1999–2009", event: "Professor of Computer Science at the University of Bristol." },
    { year: "2002", event: "Posts “On the role of entanglement in quantum computational speed-up” with Noah Linden on arXiv on 30 January; it appears in Proceedings of the Royal Society A in August 2003." },
    { year: "2004", event: "Receives the London Mathematical Society's Naylor Prize." },
    { year: "2008", event: "Posts “Matchgates and classical simulation of quantum circuits”, written with Miyake, on 25 April." },
    { year: "2010", event: "Becomes Leigh Trapnell Professor of Quantum Physics at DAMTP, Cambridge, and a Fellow of King's College (to 2013). In May, posts the IQP paper with Bremner and Shepherd." },
    { year: "2016", event: "Elected a Member of the Academia Europaea." },
    { year: "2019", event: "Elected a Fellow of the Royal Society, announced by Cambridge on 17 April; becomes a Fellow of King's College again." },
    { year: "2021", event: "Becomes Emeritus Leigh Trapnell Professor of Quantum Physics." },
  ],
  story: [
    {
      heading: "A twistor theorist with a wandering decade",
      paras: [
        "Jozsa did not start out in computing. His Oxford doctorate, completed in 1981 under Roger Penrose, carried the title “Models in Categories and Twistor Theory”. Twistor theory is Penrose's programme for rebuilding the geometry of spacetime from complex-number objects, and category theory is the branch of mathematics that studies structures through the maps between them. A thesis joining the two is pure mathematical physics, a long way from circuits and algorithms.",
        "The next ten years were spread across three continents. His Cambridge profile lists post-doctoral and teaching positions between 1982 and 1992 at Oxford, McGill in Montreal, and a string of Australian institutions: Sydney, New South Wales, Adelaide, Flinders and RMIT in Melbourne. The Royal Society's fellows page describes him as an Australian mathematician. A run of short appointments like this was a common pattern for theorists of that period, and it meant contact with several research communities rather than one.",
        "By the end of that decade his interests had moved toward the physics of information. The Cambridge Faculty of Mathematics feature written after his Royal Society election explains the starting point in his own words. He points out that any message, whether a spoken yes or a 0 written in ink, is carried by a physical system, so the question of what can be computed cannot be answered “by pure thought or by mathematics alone”. If information is physical, then the rules of quantum physics, not just classical logic, decide which computations are cheap and which are expensive.",
        "David Deutsch at Oxford had argued along the same lines in the 1980s. Their collaboration produced the paper for which Jozsa is best known, and it set the direction of his career: finding exactly where the extra power of quantum computers comes from, and where it stops.",
      ],
    },
    {
      heading: "The 1992 paper with Deutsch",
      paras: [
        "The Cambridge feature dates the work to 1991. The result was published as “Rapid Solution of Problems by Quantum Computation” in the Proceedings of the Royal Society of London, Series A, volume 439, in December 1992. Its abstract presents a class of problems that a quantum computer can solve with certainty in exponentially less time than any deterministic classical computation.",
        "The problem in its best-known form is easy to state. You are given a black box, called an oracle, that computes a function f from n-bit strings to a single bit. You are promised that f is one of two kinds. Either it is constant, giving the same output on all 2^n inputs, or it is balanced, giving 0 on exactly half the inputs and 1 on the other half. Your job is to decide which kind it is, and the cost you count is the number of times you call the box.",
        "This is a promise problem. Nothing is said about what happens if f is neither constant nor balanced, and an algorithm is allowed to answer anything in that case. The promise is what makes the problem so cleanly suited to interference: as we will see, the quantum circuit adds up the signs of all the outputs, and that sum is either as large as possible or exactly zero, with nothing in between under the promise.",
        "Deutsch's 1985 example was the case n = 1, where the question is whether a one-bit function is constant or balanced. With one input bit there is no exponential gap, only the difference between one query and two. The step taken with Jozsa was to make n a free parameter and show that the quantum cost stays fixed while the deterministic classical cost grows like 2^n. That turned a curiosity into a statement about how resources scale, which is the language complexity theorists use when they compare models of computation.",
      ],
    },
    {
      heading: "How the circuit finds the answer",
      paras: [
        "The circuit has three layers. First, put n qubits in the state |0…0⟩ and apply a Hadamard gate to each. The result is an equal superposition of all 2^n bit strings, each with amplitude 1/√(2^n). Second, call the oracle in its phase form, which multiplies the amplitude of each string x by (−1)^f(x). This is usually done with one extra qubit prepared in the state (|0⟩ − |1⟩)/√2, a trick called phase kickback, so that the output bit of f is written into a sign rather than into a separate register. Third, apply a Hadamard to every qubit again and measure.",
        "The final amplitude of the all-zero string is the average of the signs: (1/2^n) times the sum over all x of (−1)^f(x). If f is constant, every term in that sum has the same sign, so the amplitude is +1 or −1 and the measurement returns 0…0 with probability 1. If f is balanced, half the terms are +1 and half are −1, so the sum is exactly 0 and the measurement never returns 0…0. One look at the output tells you which case you are in, with no chance of error.",
      ],
      worked: {
        title: "Deutsch–Jozsa on two qubits, one constant and one balanced function",
        steps: [
          "Start in |00⟩. After a Hadamard on each qubit the state is (1/2)(|00⟩ + |01⟩ + |10⟩ + |11⟩): four amplitudes, each 0.5, with squared sizes adding to 4 × 0.25 = 1.",
          "Constant case, f(x) = 0 for every input. The phase oracle multiplies each amplitude by (−1)^0 = +1, so the four amplitudes stay +0.5, +0.5, +0.5, +0.5.",
          "Apply Hadamards again. The amplitude of |00⟩ is (1/2) × (sum of the four amplitudes) = (1/2)(0.5 + 0.5 + 0.5 + 0.5) = 1. Since the state is normalised, every other amplitude must be 0. Measurement gives 00 with probability 1: the answer is “constant”.",
          "Balanced case, f(x1x2) = x1 XOR x2, so f(00) = 0, f(01) = 1, f(10) = 1, f(11) = 0. Two outputs are 0 and two are 1, so f is balanced. After the oracle the amplitudes are +0.5, −0.5, −0.5, +0.5.",
          "Apply Hadamards again. The amplitude of |00⟩ is (1/2)(0.5 − 0.5 − 0.5 + 0.5) = 0. The amplitude of |11⟩ uses the signs (−1)^(x·11), which are +, −, −, + for x = 00, 01, 10, 11, giving (1/2)(0.5 + 0.5 + 0.5 + 0.5) = 1.",
          "Measurement returns 11 with probability 1. Any outcome other than 00 means “balanced”. A different balanced function, such as f = x1, would leave its weight on a different non-zero string (10 here), but never on 00.",
          "Total cost: one call to the oracle in both cases. A deterministic classical method on n = 2 needs 2^(2−1) + 1 = 3 calls in the worst case, because two equal outputs could still come from a balanced function.",
        ],
      },
    },
    {
      heading: "Counting classical queries honestly",
      paras: [
        "A deterministic classical algorithm has to be right on every function that satisfies the promise. Suppose it has queried k inputs and seen the same output every time. If k is at most 2^(n−1), a balanced function could have produced exactly those answers, because a balanced function has 2^(n−1) inputs with each output value. So the algorithm cannot yet rule out “balanced”, and in the worst case it needs 2^(n−1) + 1 queries. That number doubles with every extra input bit.",
        "A randomised classical algorithm changes the picture. Pick inputs at random, query them, and answer “constant” if all the outputs agree. If f is constant the answer is always right. If f is balanced, each random query gives 0 or 1 with probability one half, so the chance that k independent queries all agree is 2 × (1/2)^k = 2^(1−k). Ten queries push the error below 0.2 per cent, whatever the value of n.",
        "This is the main limitation of the 1992 result, and the abstract is careful about it: the exponential separation is against classical computation that must give the correct answer with certainty. Against a classical computer that may use randomness and accept a small chance of error, the Deutsch–Jozsa problem offers only a modest gap. The problem is also defined relative to an oracle, so the separation says nothing directly about problems where the function is given as an explicit program. Complexity theorists call this an oracle separation.",
        "Those limits are exactly why the paper was a beginning rather than an end. Later algorithms kept the oracle setting but removed the reliance on certainty. Simon's problem gives an exponential gap even against randomised classical algorithms, and Shor took the period-finding idea into a problem with no oracle at all, factoring integers. The Cambridge feature states that Shor's 1994 algorithm was inspired by the Jozsa–Deutsch work.",
      ],
      table: {
        caption: "Queries needed to decide constant versus balanced on n input bits (classical deterministic worst case, classical randomised with 10 queries, and quantum)",
        head: ["n", "Inputs 2^n", "Deterministic worst case 2^(n−1) + 1", "Randomised, 10 queries: chance of error if balanced", "Quantum (Deutsch–Jozsa)"],
        rows: [
          ["1", "2", "2", "2^(−9) ≈ 0.00195", "1 query, no error"],
          ["3", "8", "5", "2^(−9) ≈ 0.00195", "1 query, no error"],
          ["10", "1,024", "513", "2^(−9) ≈ 0.00195", "1 query, no error"],
          ["20", "1,048,576", "524,289", "2^(−9) ≈ 0.00195", "1 query, no error"],
          ["50", "about 1.13 × 10^15", "about 5.63 × 10^14", "2^(−9) ≈ 0.00195", "1 query, no error"],
        ],
      },
    },
    {
      heading: "Six authors and the invention of teleportation",
      paras: [
        "In December 1992 Physical Review Letters received a paper titled “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels”. Its authors were Charles Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa, Asher Peres and William Wootters, and it was published on 29 March 1993. Jozsa's Cambridge profile records that he was a research fellow at DIRO in Montreal in 1992 and 1993, the period in which the paper was written and submitted. The Royal Society describes him as a co-inventor of teleportation.",
        "The problem the paper solved sounds impossible at first. Alice holds a qubit in some state a|0⟩ + b|1⟩ that she does not know. She cannot measure it to learn a and b, because one measurement yields one bit and destroys the rest. She cannot copy it, because the no-cloning theorem forbids that. Yet she wants Bob, somewhere else, to end up with a qubit in exactly that state.",
        "The answer uses two resources together. Beforehand, Alice and Bob share a pair of entangled qubits, one each, in a Bell state. Alice then performs a joint measurement on her unknown qubit and her half of the pair, in the basis of the four Bell states. This gives her two classical bits, chosen at random with equal probabilities, and it leaves Bob's qubit in one of four states, each a fixed rotation of the original. Alice sends the two bits to Bob over an ordinary channel, and Bob applies the matching correction: nothing, a bit flip X, a phase flip Z, or both.",
        "Three features of the protocol are what made it important rather than just clever. The original state is destroyed on Alice's side, so nothing is cloned. Nothing travels faster than light, since Bob's qubit is useless until the two classical bits arrive. And the protocol does not depend on what the state is, so it works equally for a qubit that is itself entangled with other systems. That last point is why teleportation later became a building block for gate teleportation, entanglement swapping and quantum repeaters, all of which move quantum information around a network without sending the physical carrier.",
      ],
      table: {
        caption: "Teleporting a = 0.6, b = 0.8 (state 0.6|0⟩ + 0.8|1⟩): Bob's qubit for each of Alice's two-bit results, and his correction",
        head: ["Alice's bits (m1, m2)", "Probability", "Bob's qubit before correction", "Bob applies", "Bob's qubit after"],
        rows: [
          ["0, 0", "1/4", "0.6|0⟩ + 0.8|1⟩", "nothing", "0.6|0⟩ + 0.8|1⟩"],
          ["0, 1", "1/4", "0.8|0⟩ + 0.6|1⟩", "X", "0.6|0⟩ + 0.8|1⟩"],
          ["1, 0", "1/4", "0.6|0⟩ − 0.8|1⟩", "Z", "0.6|0⟩ + 0.8|1⟩"],
          ["1, 1", "1/4", "0.8|0⟩ − 0.6|1⟩", "X, then Z", "0.6|0⟩ + 0.8|1⟩"],
        ],
      },
    },
    {
      heading: "What teleportation does not do",
      paras: [
        "The word teleportation has been a gift to headline writers, so it is worth listing what the 1993 protocol does not claim. It does not move matter or energy. The physical qubit at Bob's end was always there; what changes is its state. It does not let Alice choose a message for Bob faster than light. The table above shows why: each of Alice's four results happens with probability one quarter regardless of a and b, so her measurement by itself tells her nothing about the state, and Bob's uncorrected qubit, averaged over the four cases, is in the maximally mixed state, which carries no information at all.",
        "The protocol also has a fixed price. Each teleported qubit consumes one shared entangled pair and two classical bits. The pair cannot be reused, because Alice's Bell measurement destroys the entanglement. The two bits cannot be compressed below two in general, because all four outcomes are equally likely. Superdense coding runs the same trade in reverse, sending two classical bits with one qubit and one shared pair.",
        "What the paper did establish was a new way to think. Before it, entanglement was mainly discussed as a puzzle about hidden variables and Bell inequalities. After it, entanglement was also a resource that could be spent, like a fuel, to carry out an information task. That way of thinking sets the theme for much of Jozsa's later research, which keeps asking which quantum resource is really doing the work in a given protocol or algorithm.",
      ],
    },
    {
      heading: "Quantum information as a quantity",
      paras: [
        "The Royal Society's citation material credits Jozsa, with Schumacher and others, with helping to develop the notion of quantum information, starting from the quantum source coding theorem. In the same December 1994 issue of the Journal of Modern Optics that carried his fidelity paper, he and Schumacher published “A New Proof of the Quantum Noiseless Coding Theorem”, which reviews the theorem and proves it with a simplified block coding scheme.",
        "The theorem is the quantum version of Shannon's source coding result. Imagine a source that sends a long stream of qubits, each prepared in one of several pure states with known probabilities. Describe the average signal by its density matrix ρ. The theorem says that, for long blocks, the stream can be squeezed into about S(ρ) qubits per signal, where S is the von Neumann entropy of ρ, and then expanded back with fidelity approaching 1. Squeezing below that rate fails.",
        "The key idea of the block coding proof is that, for a long block, almost all of the weight of the joint state sits in a “typical subspace” whose dimension is about 2 raised to the power n S(ρ). Alice projects onto that subspace and sends only the coordinates inside it. Because the fidelity loss from the projection shrinks as n grows, the compressed signal can be decoded almost perfectly.",
        "Neighbouring papers include “Lower Bound for Accessible Information in Quantum Mechanics” (1994, with Robb and Wootters), “Universal Quantum Information Compression” (1998, with the Horodeckis), and a 2004 study with Hayden, Petz and Winter of states that satisfy strong subadditivity of entropy with equality.",
      ],
      worked: {
        title: "How far can a stream of |0⟩ and |+⟩ qubits be compressed?",
        steps: [
          "Source: each signal is |0⟩ or |+⟩ = (|0⟩ + |1⟩)/√2, each with probability 1/2. The two states overlap, since |⟨0|+⟩|² = 0.5, so they cannot be perfectly told apart.",
          "Average density matrix: ρ = 0.5 |0⟩⟨0| + 0.5 |+⟩⟨+|. In matrix form ρ has entries 0.75 and 0.25 on the diagonal and 0.25 off the diagonal.",
          "Eigenvalues of ρ: cos²(π/8) ≈ 0.8536 and sin²(π/8) ≈ 0.1464. They add to 1, as they must.",
          "Von Neumann entropy: S = −0.8536 log2(0.8536) − 0.1464 log2(0.1464) ≈ 0.1949 + 0.4060 ≈ 0.601 qubits per signal.",
          "For a block of 1,000 signals, the noiseless coding theorem says about 601 qubits suffice in the limit of long blocks, with fidelity close to 1, and that noticeably fewer than 601 cannot work.",
          "Compare a classical source sending the labels “0” and “+” with equal probability: it needs 1 bit per signal. The saving comes entirely from the overlap of the two quantum states, which classical labels do not have.",
        ],
      },
    },
    {
      heading: "A fidelity for mixed states",
      paras: [
        "To say that a compressed signal, or a teleported state, or a noisy gate output is “close” to what was intended, you need a number that measures closeness. For two pure states the obvious choice is the squared overlap |⟨ψ|φ⟩|², the probability that φ passes a test for ψ. Real systems are rarely pure, though. Noise, partial knowledge and entanglement with an environment all produce mixed states, described by density matrices, and the overlap formula does not apply directly.",
        "Jozsa's 1994 paper “Fidelity for Mixed Quantum States” (Journal of Modern Optics, volume 41, pages 2315 to 2323) takes Uhlmann's transition probability as the definition and gives new, elementary proofs of its main properties. In modern notation, for density matrices ρ and σ, F(ρ, σ) = (tr √(√ρ σ √ρ))². Many papers and textbooks call this the Uhlmann–Jozsa fidelity. Some authors drop the outer square; the version here is the squared one, which reduces to the overlap probability for pure states.",
        "The formula earns its place through its properties, all of which are standard results. F lies between 0 and 1. It equals 1 exactly when ρ = σ and 0 exactly when the two states live on orthogonal subspaces. It is symmetric in its two arguments and unchanged if the same unitary acts on both states. If one of the states is pure, |ψ⟩, it simplifies to ⟨ψ|σ|ψ⟩. Most usefully, it equals the largest squared overlap between pure states that purify ρ and σ in a larger system, which is Uhlmann's theorem, and it never decreases when the same noisy channel acts on both states.",
        "Fidelity sits beside a second measure, the trace distance D, which is half the sum of the absolute eigenvalues of ρ − σ. The two are linked by the inequalities 1 − √F ≤ D ≤ √(1 − F), so a fidelity close to 1 guarantees a small trace distance and vice versa. Hardware papers today quote state and gate fidelities constantly, and the mixed-state definition is the one behind those numbers whenever noise is involved.",
      ],
      worked: {
        title: "Fidelity of two noisy qubit states, computed step by step",
        steps: [
          "Example 1, states that commute. Take ρ = diag(0.9, 0.1) and σ = diag(0.6, 0.4), both diagonal in the same basis. For commuting states the formula reduces to F = (Σ √(p_i q_i))², the square of the classical Bhattacharyya coefficient.",
          "Compute: √(0.9 × 0.6) = √0.54 ≈ 0.7348 and √(0.1 × 0.4) = √0.04 = 0.2. Sum ≈ 0.9348. Square: F ≈ 0.8739.",
          "Trace distance for comparison: D = (|0.9 − 0.6| + |0.1 − 0.4|)/2 = 0.3. Check the bounds: 1 − √0.8739 ≈ 0.065 ≤ 0.3 ≤ √(1 − 0.8739) ≈ 0.355. Both hold.",
          "Example 2, states that do not commute. Keep ρ = diag(0.9, 0.1), a mostly-|0⟩ state, and take σ = (I + 0.8X)/2, a state whose Bloch vector has length 0.8 pointing along x. Its eigenvalues are 0.9 and 0.1, the same as ρ, so the two states are equally pure but point in perpendicular directions.",
          "For single qubits the general formula simplifies to F = tr(ρσ) + 2√(det ρ × det σ). Here tr(ρσ) = 0.9 × 0.5 + 0.1 × 0.5 = 0.5, det ρ = 0.9 × 0.1 = 0.09 and det σ = 0.25 − 0.16 = 0.09. So F = 0.5 + 2 × √0.0081 = 0.5 + 2 × 0.09 = 0.68.",
          "The trace distance here is √0.32 ≈ 0.566, which equals the upper bound √(1 − 0.68) ≈ 0.566. Note that the naive overlap tr(ρσ) = 0.5 would understate how close the states are: the purity term 0.18 matters.",
        ],
      },
    },
    {
      heading: "Plymouth, Bristol and the move into computer science",
      paras: [
        "After Montreal, Jozsa returned to Britain. From 1994 to 1999 he was at the University of Plymouth, first as Senior Lecturer and then as Professor of Mathematical Physics. In 1999 he moved to the University of Bristol as Professor of Computer Science, a post he held until 2009. The change of department title mirrors how the subject itself had moved: by the late 1990s quantum computing was being studied as much in computer science departments as in physics or mathematics.",
        "Several of his papers from these years are written for readers who wanted to understand the new algorithms. With Ekert he published “Quantum Computation and Shor's Factoring Algorithm” in 1996, and in 1998 he wrote “Quantum Algorithms and the Fourier Transform”, which treats the known speed-ups through the common lens of Fourier transforms over groups. Both titles appear among the selected publications on his Cambridge page.",
        "Bristol was also where his long collaboration with Noah Linden on entanglement and speed-up took place, and where, in 2008, he wrote with Clark and Linden on generalised Clifford groups and the simulation of the circuits built from them. The common thread is a question that his Royal Society entry frames as his pioneering contribution: how entanglement and other quantum resources relate to advantages in algorithmic complexity.",
      ],
    },
    {
      heading: "Is entanglement the secret? The Jozsa–Linden theorem",
      paras: [
        "A popular explanation of quantum speed-up says that entanglement is the source of the power. Jozsa and Linden tested that idea mathematically in “On the role of entanglement in quantum computational speed-up”, posted on arXiv on 30 January 2002 and published in Proceedings of the Royal Society A, volume 459, pages 2011 to 2032, in August 2003.",
        "Their main theorem concerns algorithms that act on pure states. Suppose that at every step of a quantum computation the qubits can be split into blocks of at most p qubits each, with no entanglement between blocks, where p is a fixed number that does not grow with the input size. Then a classical computer can track the state efficiently, because it only has to store a small state vector for each block, and the number of blocks is at most the number of qubits. So, for pure-state algorithms, an exponential speed-up needs multi-partite entanglement that involves an unbounded number of qubits as the input grows. The paper shows such growing entanglement is present in Shor's algorithm, and extends the result to states that are only approximately of this block form, with the allowed approximation tied to the simulation tolerance.",
        "The paper is just as clear about what does not follow. The result does not cover algorithms on mixed states, and the authors discuss the open suggestion that mixed-state computation might give exponential speed-up with no entanglement at all. And they argue that, even though entanglement is necessary for pure-state speed-up, it is misleading to call it the key resource. The reason is that entanglement is not sufficient. The Gottesman–Knill theorem shows that circuits built from Clifford gates (Hadamard, phase and CNOT) can create highly entangled states on many qubits and still be simulated efficiently on a classical computer.",
        "A resource can be necessary without being the explanation. The search therefore shifted from a single magic ingredient to the structure of particular gate sets: which families of circuits are classically easy, which are hard, and what small change moves a family from one side to the other.",
      ],
    },
    {
      heading: "Matchgates: easy circuits that become universal",
      paras: [
        "One of the sharpest examples of that easy-to-hard boundary came in “Matchgates and classical simulation of quantum circuits”, posted by Jozsa on 25 April 2008 and written with Miyake. The paper studies two-qubit gates of a special form, written G(A, B). Split the four basis states of two qubits by parity: |00⟩ and |11⟩ have even parity, |01⟩ and |10⟩ have odd parity. G(A, B) applies a single-qubit gate A from SU(2), meaning a unitary with determinant 1, inside the even pair, and another SU(2) gate B inside the odd pair.",
        "Earlier, Valiant had used his own matchgate formalism to show that circuits of such gates acting on nearest-neighbour qubits in a line can be simulated classically, and others had linked this to the physics of free, non-interacting fermions. Jozsa and Miyake gave a new proof through a Clifford algebra formalism: the gates map a small set of algebra generators into combinations of each other, so a classical computer only needs to track a 2n by 2n matrix rather than a vector of size 2^n.",
        "The striking part is what happens with a small relaxation. If the same gates may act on qubits that are next-nearest neighbours, skipping one line, the circuits can perform universal quantum computation. The abstract describes the difference as a modest use of qubit swapping, a resource that looks innocent. In fermionic language, swapping two neighbouring qubits is not a free-fermion operation, and once it is available the classical shortcut breaks.",
        "The paper also extends the method, combining Clifford operations with the Jordan–Wigner representation, to further families it calls Gaussian quantum circuits. A 2009 paper with Kraus, Miyake and Watrous showed, as its title says, that matchgate computations and space-bounded quantum computations are equivalent.",
      ],
      table: {
        caption: "Circuit families from Jozsa's simulation papers and what each result says",
        head: ["Circuit family", "Result", "Paper (first posted or published)"],
        rows: [
          ["Pure-state circuits whose entanglement stays in blocks of bounded size", "Efficient classical simulation", "Jozsa and Linden, arXiv January 2002; Proc. R. Soc. A August 2003"],
          ["Matchgates G(A, B) on nearest-neighbour lines", "Efficient classical simulation (reproving Valiant)", "Jozsa and Miyake, arXiv April 2008"],
          ["Same matchgates allowed on next-nearest-neighbour lines", "Universal quantum computation", "Jozsa and Miyake, arXiv April 2008"],
          ["IQP (commuting) circuits measured on O(log n) lines", "Output can be sampled classically", "Bremner, Jozsa and Shepherd, arXiv May 2010"],
          ["IQP circuits with all lines measured", "No efficient classical sampler, even with 41% multiplicative error, unless the polynomial hierarchy collapses to its third level", "Bremner, Jozsa and Shepherd, arXiv May 2010"],
        ],
      },
    },
    {
      heading: "Commuting circuits and the case for sampling advantage",
      paras: [
        "Jozsa took up the Leigh Trapnell Professorship of Quantum Physics at DAMTP in Cambridge in 2010. In May of that year he, Michael Bremner and Dan Shepherd posted “Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy”. It studies IQP circuits, short for instantaneous quantum polynomial time: circuits in which every gate is diagonal in the same basis, so all the gates commute and their order does not matter.",
        "Such circuits look too simple to be interesting. Yet the paper shows that the probability distributions they produce are hard to sample classically. The argument goes through postselection, an imaginary power to throw away every run whose outcome on some chosen qubits is not the one you want. The authors define post-IQP, the class of problems IQP circuits can decide with bounded error when postselection is allowed, and prove that it equals PP, a very powerful classical counting class. Classical randomised computation with postselection, by contrast, is known to sit inside the third level of the polynomial hierarchy. So if a classical machine could sample IQP outputs efficiently, even with probabilities off by up to 41 per cent in a multiplicative sense, the polynomial hierarchy, a tower of complexity classes that most researchers believe is infinite, would collapse to its third level.",
        "That style of argument changed how quantum advantage is discussed. Instead of needing a useful problem like factoring, it shows that a near-term device performing a restricted task, producing samples from a distribution, could be beyond classical computers unless a widely believed conjecture in complexity theory fails. The same paper also marks a boundary: when only O(log n) of the output lines are measured, classical sampling is efficient.",
        "The result also has limits that the field has spent the following years working through. It covers sampling to multiplicative accuracy, which real noisy hardware cannot guarantee, and it says nothing about whether the samples are useful for anything. Later work by many groups on additive-error hardness and on the effect of noise has addressed these gaps.",
      ],
    },
    {
      heading: "Complexity as a probe of physics",
      paras: [
        "Jozsa held the Leigh Trapnell chair until 2021, when he became Emeritus Leigh Trapnell Professor, and he has been a Fellow of King's College, Cambridge, from 2010 to 2013 and again since 2019. The Royal Society elected him a Fellow in 2019, an election Cambridge announced on 17 April that year, and he served on its Computer Sciences sectional committee from 2019 to 2022.",
        "His Royal Society entry says that his current research is about quantum computational complexity and what it implies for the foundations of physics. The Cambridge feature gives a sense of what that means to him. He suspects, without a proof, that quantum computers cannot efficiently solve all NP problems, and he finds it remarkable that a physical theory should be limited in this way. In his view, this “suggests a deep fundamental significance of ideas from computational complexity in the foundations of physics”.",
        "The same interview shows a scepticism unusual in a founder of a field. He says he does not believe that quantum mechanics is the ultimate correct theory, describing it as “plagued by foundational and conceptual inconsistencies”, and he names probing quantum physics, and possibly finding where it fails, as the most exciting use of a quantum computer. On this reading, a large quantum computer is as much an experiment on nature as a tool for calculation.",
        "Later papers continue the simulation programme. With Van den Nest he studied the classical simulation complexity of extended Clifford circuits (2014). With Montanaro and Mitchison he worked on exact quantum query complexity (2013), returning to the setting of the Deutsch–Jozsa problem: how many queries a quantum algorithm needs when it must be correct with certainty. With Mitchison he also studied symmetric polynomials in information theory, entropy and subentropy (2015). The thread from 1992 to these papers is consistent: count resources exactly, and find precisely where quantum and classical part ways.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Deutsch–Jozsa algorithm",
      year: "1992",
      description:
        "With David Deutsch, posed the constant-versus-balanced oracle problem for n-bit functions and showed that a quantum computer solves it with certainty using a fixed number of queries, while any deterministic classical method needs 2^(n−1) + 1 in the worst case. It was the first clear example of an exponential quantum separation of this kind, and Cambridge's account of his work credits it with inspiring Shor's factoring algorithm.",
    },
    {
      title: "Co-invention of quantum teleportation",
      year: "1993",
      description:
        "One of six authors, with Bennett, Brassard, Crépeau, Peres and Wootters, of the Physical Review Letters paper showing that an unknown qubit can be transferred using one shared entangled pair and two classical bits. The original is destroyed, nothing travels faster than light, and the protocol became a basic tool for gate teleportation, entanglement swapping and quantum networks.",
    },
    {
      title: "Fidelity for mixed quantum states",
      year: "1994",
      description:
        "Took Uhlmann's transition probability as the measure of closeness between two density matrices and gave elementary proofs of its main properties. The resulting quantity, often called the Uhlmann–Jozsa fidelity, reduces to the overlap probability for pure states and is the standard way to quote how close a noisy state or gate is to its target.",
    },
    {
      title: "Quantum source coding",
      year: "1994",
      description:
        "With Schumacher, published a new and simpler proof of the quantum noiseless coding theorem, which says a stream of quantum signals can be compressed to about the von Neumann entropy of its average state per signal. The Royal Society credits this line of work with helping to establish quantum information as a quantity in its own right.",
    },
    {
      title: "Entanglement and speed-up",
      year: "2003",
      description:
        "With Noah Linden, proved that a pure-state quantum algorithm whose entanglement stays confined to blocks of bounded size can be simulated efficiently on a classical computer, so exponential speed-up needs entanglement spreading across unboundedly many qubits. They also argued that entanglement should not be called the key resource, since it is necessary but not sufficient.",
    },
    {
      title: "Classical simulation boundaries: matchgates and IQP",
      year: "2008–2010",
      description:
        "With Miyake, showed that nearest-neighbour matchgate circuits are classically simulable while the same gates on next-nearest neighbours are universal. With Bremner and Shepherd, showed that efficient classical sampling from commuting (IQP) circuits would collapse the polynomial hierarchy, an argument that shaped later proposals for quantum advantage through sampling.",
    },
  ],
  honors: [
    { year: "2004", name: "London Mathematical Society Naylor Prize" },
    { year: "2016", name: "Member of the Academia Europaea" },
    { year: "2019", name: "Fellow of the Royal Society" },
  ],
  publications: [
    {
      title: "Rapid Solution of Problems by Quantum Computation (with David Deutsch)",
      year: "1992",
      venue: "Proceedings of the Royal Society of London A 439, 553",
      url: "https://ui.adsabs.harvard.edu/abs/1992RSPSA.439..553D/abstract",
    },
    {
      title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels (with Bennett, Brassard, Crépeau, Peres and Wootters)",
      year: "1993",
      venue: "Physical Review Letters 70, 1895",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895",
    },
    {
      title: "Fidelity for Mixed Quantum States",
      year: "1994",
      venue: "Journal of Modern Optics 41(12), 2315–2323",
      url: "https://scilit.com/publications/8f1906c69a59071397d847ac554294df",
    },
    {
      title: "A New Proof of the Quantum Noiseless Coding Theorem (with Schumacher)",
      year: "1994",
      venue: "Journal of Modern Optics 41(12), 2343–2349",
      url: "https://scilit.com/publications/68bfd686bc3bb9f97d7b3bad3c04e1c2",
    },
    {
      title: "On the role of entanglement in quantum computational speed-up (with Noah Linden)",
      year: "2003",
      venue: "Proceedings of the Royal Society A 459(2036), 2011–2032",
      url: "https://arxiv.org/abs/quant-ph/0201143",
    },
    {
      title: "Matchgates and classical simulation of quantum circuits (with Miyake)",
      year: "2008",
      venue: "arXiv:0804.4050",
      url: "https://web3.arxiv.org/abs/0804.4050",
    },
    {
      title: "Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy (with Bremner and Shepherd)",
      year: "2010",
      venue: "arXiv:1005.1407 (DOI 10.1098/rspa.2010.0301)",
      url: "https://arxiv.org/abs/1005.1407",
    },
  ],
  legacy: [
    "For most students, Jozsa's name arrives attached to the first algorithm they meet with more than one qubit. The Deutsch–Jozsa circuit is small enough to work out by hand and run on any cloud quantum device, yet it shows the full pattern of an oracle algorithm: prepare a superposition, write the function into phases, and let interference collapse the answer onto one outcome.",
    "His co-authorship of the teleportation paper places him among the group who turned entanglement from a philosophical puzzle into a resource with a price: one Bell pair and two classical bits per qubit. That accounting is now routine in the design of quantum networks and in fault-tolerant architectures that move logical qubits by teleportation.",
    "The fidelity he formalised in 1994 is used daily in laboratories and papers. Whenever a hardware group reports a state fidelity for a noisy preparation, or theorists bound the error of a channel, the mixed-state fidelity and its relation to trace distance are in the background.",
    "His deepest influence on theory may be methodological. The Jozsa–Linden theorem, the matchgate results and the IQP paper together taught the field to ask which circuit families are classically simulable, and to treat quantum advantage as a precise boundary between gate sets rather than a vague property of quantum mechanics. Arguments for quantum advantage through sampling, and the classical simulation methods used to test them, both work within that frame.",
  ],
  misconceptions: [
    {
      myth: "The Deutsch–Jozsa algorithm proves quantum computers are exponentially faster than any classical computer.",
      fact: "The exponential gap in the 1992 paper is against deterministic classical algorithms that must always be right, and it is relative to an oracle. A randomised classical algorithm with about ten queries is wrong with probability below 0.2 per cent, whatever the input size.",
    },
    {
      myth: "Quantum teleportation sends information faster than light.",
      fact: "Bob's qubit is useless until he receives two ordinary classical bits from Alice, which travel no faster than light. Before those bits arrive, Bob's qubit is in a completely mixed state that carries no information about the original.",
    },
    {
      myth: "Entanglement is the reason quantum computers are powerful.",
      fact: "Jozsa and Linden proved that spreading entanglement is necessary for exponential speed-up in pure-state algorithms, but they argued it is misleading to call it the key resource. Clifford circuits create large entangled states and are still simulated efficiently on classical computers.",
    },
    {
      myth: "Fidelity between two mixed states is just the overlap tr(ρσ).",
      fact: "The overlap underestimates closeness for mixed states. The Uhlmann–Jozsa fidelity adds the effect of purity: for two qubits with eigenvalues 0.9 and 0.1 pointing in perpendicular directions, tr(ρσ) is 0.5 but the fidelity is 0.68.",
    },
  ],
  faq: [
    {
      q: "What is Richard Jozsa best known for?",
      a: "He is best known for the Deutsch–Jozsa algorithm, published with David Deutsch in 1992, and for being one of the six authors of the 1993 paper that introduced quantum teleportation. Researchers in quantum information also know him for the 1994 definition of fidelity for mixed states, for a proof of quantum data compression with Schumacher, and for a series of theorems on when quantum circuits can be simulated classically, including work on entanglement, matchgates and commuting circuits.",
    },
    {
      q: "What problem does the Deutsch–Jozsa algorithm solve?",
      a: "It decides whether a black-box function on n-bit inputs is constant, with the same output everywhere, or balanced, with 0 on exactly half the inputs and 1 on the rest, given a promise that it is one of the two. The quantum circuit makes every output value contribute to the amplitude of the all-zero string. That amplitude is ±1 for a constant function and exactly 0 for a balanced one, so a single measurement settles the question with certainty.",
    },
    {
      q: "What was Jozsa's role in quantum teleportation?",
      a: "He was one of six co-authors of “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels”, received by Physical Review Letters on 2 December 1992 and published on 29 March 1993. The other authors were Bennett, Brassard, Crépeau, Peres and Wootters. The Royal Society describes him as a co-inventor of teleportation. The paper is a joint theoretical proposal, and the published record does not split credit for individual steps between the authors.",
    },
    {
      q: "Why is the fidelity sometimes called the Uhlmann–Jozsa fidelity?",
      a: "Uhlmann introduced the transition probability between mixed states, the quantity F(ρ, σ) = (tr √(√ρ σ √ρ))². Jozsa's 1994 paper in the Journal of Modern Optics proposed using it as the fidelity for mixed quantum states and gave new, elementary proofs of its main properties. That paper made the definition widely used in quantum information, and both names are now often attached to it. Some authors use the square root of this quantity instead, so it is worth checking the convention in any paper.",
    },
    {
      q: "Did Jozsa prove that entanglement is required for quantum speed-up?",
      a: "With Noah Linden he proved a precise version for pure states: if the entanglement in a quantum computation stays within blocks of bounded size, the computation can be simulated efficiently by a classical computer, so exponential speed-up needs entanglement across unboundedly many qubits. The result does not extend in general to mixed-state computation, and the authors themselves warned against calling entanglement the key resource, because highly entangled Clifford circuits are still classically easy.",
    },
    {
      q: "What are matchgates?",
      a: "Matchgates are two-qubit gates that act separately on the even-parity pair of basis states, |00⟩ and |11⟩, and the odd-parity pair, |01⟩ and |10⟩, with each part a single-qubit gate of determinant 1. Jozsa and Miyake showed in 2008, reproving a result of Valiant, that circuits of these gates on nearest-neighbour qubits can be simulated efficiently on a classical computer, but that allowing them on next-nearest neighbours makes them universal for quantum computation.",
    },
    {
      q: "What is IQP and why did the 2010 paper matter?",
      a: "IQP circuits use only gates that commute with each other. Bremner, Jozsa and Shepherd showed that if a classical computer could efficiently sample their output distributions, even with probabilities off by up to 41 per cent multiplicatively, the polynomial hierarchy would collapse to its third level, which complexity theorists consider very unlikely. The paper helped establish sampling problems as a route to demonstrating quantum advantage on restricted devices.",
    },
    {
      q: "Does Jozsa think quantum mechanics is the final theory?",
      a: "No. In a Cambridge Faculty of Mathematics feature he said he does not believe quantum mechanics is the ultimate correct theory, calling it plagued by foundational and conceptual inconsistencies. He sees probing quantum physics, and perhaps finding where it fails, as the most exciting use of a quantum computer, and he argues that ideas from computational complexity may carry deep significance for the foundations of physics.",
    },
  ],
  famousQuote: {
    text: "The possibilities and limitations of computation cannot be determined by pure thought or by mathematics alone. They must rest on the laws of physics and be constrained by them.",
    source: "Richard Jozsa, quoted in “Information and the laws of physics”, University of Cambridge Faculty of Mathematics feature",
  },
  related: [
    { label: "Deutsch–Jozsa algorithm", href: "/algorithms/deutsch-jozsa" },
    { label: "Deutsch–Jozsa algorithm (dictionary)", href: "/dictionary/deutsch-jozsa-algorithm" },
    { label: "Deutsch–Jozsa and Bernstein–Vazirani in Qiskit", href: "/learn/qiskit-deutsch-jozsa-bernstein-vazirani" },
    { label: "Oracle algorithms lab", href: "/oracle-algorithms-lab" },
    { label: "Quantum teleportation protocol", href: "/algorithms/quantum-teleportation-protocol" },
    { label: "Quantum state fidelity", href: "/dictionary/quantum-state-fidelity" },
    { label: "Density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "Query complexity", href: "/dictionary/query-complexity" },
    { label: "Gottesman–Knill theorem", href: "/dictionary/gottesman-knill-theorem" },
    { label: "Sampling complexity", href: "/dictionary/sampling-complexity" },
  ],
  relatedPeople: ["david-deutsch", "charles-bennett", "gilles-brassard", "william-wootters", "asher-peres", "peter-shor"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Richard Jozsa, people page, Department of Applied Mathematics and Theoretical Physics, University of Cambridge",
      url: "https://www.maths.cam.ac.uk/person/rj310?page=1",
      note: "Positions with dates (Leigh Trapnell chair 2010–2021, emeritus from 2021, King's College fellowships, Bristol, Plymouth, Montreal, 1982–1992 posts), 1981 Oxford D.Phil. thesis title and supervisor, 2019 FRS, and selected publication titles with co-authors and years.",
    },
    {
      title: "Professor Richard Jozsa FRS, Royal Society fellows directory",
      url: "https://royalsociety.org/people/Richard-Jozsa-14101",
      note: "Election year 2019, description as an Australian mathematician, research summary (first quantum algorithms, co-invention of teleportation, quantum information from source coding, entanglement and complexity), Naylor Prize 2004, QCMC award, Academia Europaea 2016 and committee service.",
    },
    {
      title: "Information and the laws of physics, University of Cambridge Faculty of Mathematics feature",
      url: "https://www.maths.cam.ac.uk/features/node/66",
      note: "Dating of the Deutsch–Jozsa work to 1991, statement that it inspired Shor's algorithm, teleportation in 1993, and Jozsa's quoted views on physics, computation, NP problems and the foundations of quantum mechanics; source of the quotation used.",
    },
    {
      title: "Royal Society elects Cambridge Fellows, University of Cambridge news, 17 April 2019",
      url: "https://cam.ac.uk/node/204792",
      note: "Date of the 2019 announcement and his title as Leigh Trapnell Professor of Quantum Physics in DAMTP.",
    },
    {
      title: "Rapid Solution of Problems by Quantum Computation, NASA ADS abstract page",
      url: "https://ui.adsabs.harvard.edu/abs/1992RSPSA.439..553D/abstract",
      note: "Journal, volume 439, first page 553, December 1992 date, and the abstract's claim of certainty and exponential saving relative to deterministic classical computation.",
    },
    {
      title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels, Physical Review Letters abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895",
      note: "Full author list, volume and page, received date 2 December 1992, publication date 29 March 1993, and the outline of the protocol.",
    },
    {
      title: "Fidelity for Mixed Quantum States, Scilit record (Journal of Modern Optics)",
      url: "https://scilit.com/publications/8f1906c69a59071397d847ac554294df",
      note: "Author, journal, volume 41 issue 12, pages 2315–2323, 1 December 1994 date, DOI, and the abstract: fidelity based on Uhlmann's transition probability with elementary proofs of its properties.",
    },
    {
      title: "A New Proof of the Quantum Noiseless Coding Theorem, Scilit record (Journal of Modern Optics)",
      url: "https://scilit.com/publications/68bfd686bc3bb9f97d7b3bad3c04e1c2",
      note: "Journal, volume 41 issue 12, pages 2343–2349, December 1994 date, and the abstract's description of a proof via a simplified block coding scheme; co-authorship with Schumacher taken from the DAMTP publication list.",
    },
    {
      title: "On the role of entanglement in quantum computational speed-up, arXiv abstract",
      url: "https://arxiv.org/abs/quant-ph/0201143",
      note: "Authors, 30 January 2002 submission, and the abstract's claims about pure states, unbounded multi-partite entanglement, Shor's algorithm, mixed states, and entanglement not being the key resource.",
    },
    {
      title: "On the role of entanglement in quantum-computational speed-up, University of Bristol research portal",
      url: "https://research-information.bris.ac.uk/en/publications/on-the-role-of-entanglement-in-quantum-computational-speed-up-2/",
      note: "Journal details for the published version: Proceedings of the Royal Society A, volume 459, issue 2036, pages 2011–2032, August 2003.",
    },
    {
      title: "Matchgates and classical simulation of quantum circuits, arXiv abstract",
      url: "https://web3.arxiv.org/abs/0804.4050",
      note: "Submission date 25 April 2008, the G(A,B) gate definition, nearest-neighbour simulation reproducing Valiant, universality with next-nearest-neighbour gates, and Gaussian quantum circuits.",
    },
    {
      title: "Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy, arXiv abstract",
      url: "https://arxiv.org/abs/1005.1407",
      note: "Authors (Bremner, Jozsa, Shepherd), 9 May 2010 submission, DOI, post-IQP equals PP, the 41% multiplicative error statement, third-level collapse, and the O(log n) lines exception.",
    },
  ],
};
