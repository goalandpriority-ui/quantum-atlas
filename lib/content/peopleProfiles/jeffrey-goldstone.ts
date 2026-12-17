import type { Person } from "../people";

export const person: Person = {
  slug: "jeffrey-goldstone",
  name: "Jeffrey Goldstone",
  born: "1933",
  died: "2026",
  birthplace: "Manchester, England",
  nationality: "Born in Manchester, England; worked at Cambridge until 1976 and at MIT in the United States from 1977",
  field: "Theoretical physics: quantum field theory, many-body theory, quantum algorithms",
  affiliations: [
    "Trinity College, University of Cambridge (BA 1954, PhD 1958, research fellow 1956–1960, Honorary Fellow from 2000)",
    "CERN, Geneva (address on his 1961 symmetry-breaking paper; visiting posts also at Copenhagen and Harvard)",
    "University of Cambridge faculty (1962–1976)",
    "Massachusetts Institute of Technology (Professor of Physics from 1977, Cecil and Ida Green Professor from 1983, Director of the Center for Theoretical Physics 1983–1989)",
  ],
  era: "algorithms",
  shortBio:
    "Theoretical physicist whose 1961 work on broken symmetry gave physics the Goldstone boson, and who later co-invented adiabatic quantum computation and QAOA at MIT.",
  whyTheyMatter:
    "Jeffrey Goldstone had two careers that rarely meet in one person. In the early 1960s he showed that when a continuous symmetry of a field theory is broken by the vacuum, massless spinless particles must appear; these Goldstone bosons are now part of every particle physics course. Thirty-five years later, already a senior MIT professor, he started working with Edward Farhi, Sam Gutmann and Michael Sipser on quantum algorithms. That group proved one of the first limits on quantum speedups, proposed adiabatic quantum computation in 2000, gave a scattering algorithm for game trees in 2007 and introduced the Quantum Approximate Optimization Algorithm in 2014. QAOA is among the most studied algorithms for near-term quantum hardware.",
  life: [
    { year: "1933", event: "Born in Manchester, England, according to MIT’s obituary." },
    { year: "1954", event: "Takes a BA at Cambridge University, as listed on his MIT faculty page." },
    { year: "1958", event: "Completes a PhD at Trinity College, Cambridge, on the theory of nuclear matter, working with Hans Bethe; he holds a Trinity research fellowship from 1956 to 1960." },
    { year: "1961", event: "Nuovo Cimento volume 19 prints “Field theories with superconductor solutions”, sent from CERN and received by the journal on 8 September 1960." },
    { year: "1962", event: "On 1 August, Physical Review publishes “Broken Symmetries” by Goldstone, Abdus Salam and Steven Weinberg; the same year he joins the Cambridge faculty." },
    { year: "1977", event: "Moves to MIT as Professor of Physics; the same year he is elected a Fellow of the Royal Society and of the American Academy of Arts and Sciences." },
    { year: "1981", event: "Receives the Dannie Heineman Prize for Mathematical Physics from the American Physical Society." },
    { year: "1983", event: "Becomes Cecil and Ida Green Professor of Physics and Director of MIT’s Center for Theoretical Physics (to 1989); receives the Institute of Physics Guthrie Medal." },
    { year: "1991", event: "Shares the ICTP Dirac Medal with Stanley Mandelstam for clarifying spontaneous symmetry violation in relativistic field theory." },
    { year: "1998", event: "On 16 February, posts “A Limit on the Speed of Quantum Computation in Determining Parity” with Farhi, Gutmann and Sipser." },
    { year: "2000", event: "On 28 January, posts “Quantum Computation by Adiabatic Evolution” with Farhi, Gutmann and Sipser; Trinity College makes him an Honorary Fellow." },
    { year: "2001", event: "On 26 April, posts the adiabatic algorithm’s tests on random hard instances, a paper that appeared in Science." },
    { year: "2007", event: "On 14 February, posts “A Quantum Algorithm for the Hamiltonian NAND Tree” with Farhi and Gutmann." },
    { year: "2014", event: "On 14 November, posts “A Quantum Approximate Optimization Algorithm” with Farhi and Gutmann, introducing QAOA." },
    { year: "2019", event: "On 17 October, posts the QAOA analysis of the Sherrington–Kirkpatrick model with Farhi, Gutmann and Leo Zhou; it appears in Quantum in July 2022." },
    { year: "2026", event: "Dies on 12 October at the age of 93, after 49 years in the MIT physics community." },
  ],
  story: [
    {
      heading: "Cambridge, nuclear matter and Feynman diagrams",
      paras: [
        "Jeffrey Goldstone was born in Manchester in 1933 and studied at Cambridge, taking a BA in 1954 and a PhD in 1958 at Trinity College. His MIT faculty page says his doctoral work was on the theory of nuclear matter with Hans Bethe, and that in it he developed the use of Feynman diagrams for non-relativistic systems of many fermions. Trinity gave him a research fellowship from 1956 to 1960, and he held visiting research posts at Copenhagen, CERN and Harvard.",
        "The problem he worked on is easy to state. A nucleus, or a large chunk of idealised nuclear matter, is a crowd of protons and neutrons that push and pull on each other strongly. Writing the energy of such a crowd as a series of corrections is natural, but a naive series contains terms that grow with the square, cube and higher powers of the number of particles. Energy should grow in proportion to the number of particles, so those terms must cancel, and keeping track of the cancellation by hand is miserable.",
        "Feynman had invented his diagrams for electrons and photons moving at relativistic speeds. Goldstone’s contribution was to carry the same bookkeeping into a non-relativistic system with a filled sea of fermions, where each line in a diagram is either a particle above the sea or a hole left in it. In that language the troublesome terms belong to diagrams that fall apart into disconnected pieces, and the physically meaningful energy is a sum over connected diagrams only. Many-body physicists and quantum chemists still draw diagrams of this kind and often call them Goldstone diagrams.",
      ],
    },
    {
      heading: "CERN, 1960: a superconductor inside field theory",
      paras: [
        "In the late 1950s superconductivity had just been explained by the theory of Bardeen, Cooper and Schrieffer. In a superconductor the lowest energy state of the electrons is less symmetric than the laws they obey. Yoichiro Nambu and others were asking whether the vacuum of particle physics could behave in a similar way. MIT’s obituary is careful to say that Nambu’s related work came first, which is why the particles are often called Nambu–Goldstone bosons.",
        "Goldstone’s paper “Field theories with superconductor solutions” was sent from CERN and received by Il Nuovo Cimento on 8 September 1960; it appeared in volume 19 in 1961, on pages 154 to 164. The publisher’s abstract describes two routes into the problem. The first applies a canonical transformation to a fermion coupled to a pseudoscalar boson. The second is a covariant, renormalisable method built on Feynman integrals.",
        "The result is a recipe. If the ordinary perturbative treatment gives the boson a negative mass squared, and the coupling constants satisfy certain inequalities, the theory has a second kind of solution. That solution has less symmetry than the Lagrangian that defines the theory, and it contains massless bosons. A negative mass squared sounds unphysical, and in the ordinary solution it is: it means the state you started from is not a minimum of energy at all, so the field rolls away to a new, lower state.",
      ],
    },
    {
      heading: "Broken Symmetries (1962): turning the conjecture into a theorem",
      paras: [
        "The paper “Broken Symmetries” by Goldstone, Abdus Salam and Steven Weinberg was received by Physical Review on 16 March 1962 and published on 1 August 1962 in volume 127. The bylines list Trinity College, Cambridge, and Imperial College London, with Weinberg also giving a permanent address at Berkeley. The abstract says the paper gives several proofs of Goldstone’s conjecture: if a continuous symmetry leaves the Lagrangian unchanged, then either the vacuum is also symmetric or there must be spinless particles of zero mass.",
        "The phrase “either, or” is the heart of it. A symmetry of the equations need not be a symmetry of the lowest energy state. When it is not, the vacuum is one of a continuous family of equally good vacua. Moving from one vacuum to its neighbour costs no energy, and a slow ripple that moves the field gradually from one vacuum to the next costs very little. In a quantum field theory a disturbance whose energy can be made as small as you like for long enough wavelengths is a particle with no mass.",
        "The proofs in the paper do not depend on the details of a particular model, which is why the result applies far beyond the examples Goldstone first studied. Counting is part of the theorem: in the relativistic setting the paper treats, each independent direction of broken symmetry gives one massless boson.",
      ],
      worked: {
        title: "Masses in a Mexican hat potential",
        steps: [
          "Take a complex field φ = (ρ/√2)·e^{iθ} with potential V = −μ²|φ|² + λ|φ|⁴. In terms of ρ this is V(ρ) = −μ²ρ²/2 + λρ⁴/4. Nothing depends on θ: that is the continuous symmetry.",
          "Choose numbers: μ² = 1 and λ = 0.5 (arbitrary units).",
          "Find the minimum: dV/dρ = −μ²ρ + λρ³ = 0 gives ρ₀² = μ²/λ = 2, so ρ₀ = √2 ≈ 1.414. The energy there is V = −1/2 + 0.5·4/4 = −0.5, lower than V = 0 at ρ = 0. The symmetric point is a hilltop, not a valley.",
          "Radial direction: the curvature is V″(ρ₀) = −μ² + 3λρ₀² = −1 + 3 = 2. Curvature of the potential is mass squared, so the radial particle has mass² = 2μ² = 2.",
          "Angular direction: every θ gives the same V, so the curvature along the valley floor is exactly 0. That particle is massless. It is the Goldstone boson.",
          "Check the count: one continuous symmetry (rotation in θ) is broken by choosing a vacuum at one particular θ, and exactly one massless particle appears.",
        ],
      },
    },
    {
      heading: "Where Goldstone bosons show up",
      paras: [
        "The ICTP citation for Goldstone’s 1991 Dirac Medal, shared with Stanley Mandelstam of Berkeley, credits him for his fundamental clarification of spontaneous symmetry violation in relativistic quantum field theory, and notes that the phenomenon underlies the standard model of particle physics.",
        "Pions are the cleanest example in particle physics. The strong interaction has an approximate symmetry that the vacuum breaks. Because the symmetry is only approximate, the resulting particles are not exactly massless but are much lighter than protons and neutrons, which is why pions behave as nearly massless Goldstone bosons in nuclear physics. In solids the same logic applies: a ferromagnet picks one direction for its magnetisation and breaks rotation symmetry, and its long-wavelength spin waves cost almost no energy. A crystal breaks the symmetry of moving through space, and sound waves are the low-energy result.",
        "The most famous twist is the Higgs mechanism. When the broken symmetry is a gauge symmetry, as in the electroweak theory, the would-be Goldstone bosons do not appear as separate massless particles. They are absorbed and become the extra polarisation states that massive W and Z bosons need. A massless particle that nobody had seen would have been a problem for a theory of the weak force, so the way gauge theories escape the theorem mattered as much as the theorem itself. It shaped the standard model both where it applies and where it is evaded.",
      ],
    },
    {
      heading: "Strings, solitons and the move to MIT",
      paras: [
        "Goldstone joined the Cambridge faculty in 1962 and stayed until 1976. In the early 1970s, with Peter Goddard, Claudio Rebbi and Charles Thorn, he worked out how to quantise a relativistic string in light-cone coordinates. The calculation showed that the theory is consistent only in a particular number of spacetime dimensions, a result that later became central to string theory. He also published on solitons in quantum field theory with Roman Jackiw and Frank Wilczek, according to both MIT pages.",
        "In November 1976 he wrote to Sidney Coleman at Harvard to decline an invitation, and MIT’s obituary quotes the letter. Forty-three years in Cambridge, he wrote, had left him poorly prepared for the trivial details of ordinary life, and he described the coming move as a birth with painful labour. In 1977 he became Professor of Physics at MIT and a researcher in its Laboratory for Nuclear Science; the same year he was elected a Fellow of both the Royal Society and the American Academy of Arts and Sciences.",
        "At MIT he became Cecil and Ida Green Professor of Physics in 1983 and directed the Center for Theoretical Physics from 1983 to 1989. Honours from these years include the Dannie Heineman Prize for Mathematical Physics (1981), the Institute of Physics Guthrie Medal (1983), Fellowship of the American Physical Society (1987) and the Dirac Medal (1991). Alan Guth told MIT News that Goldstone helped bring him back to MIT after his postdoctoral years.",
      ],
    },
    {
      heading: "A late second career: quantum algorithms from 1997",
      paras: [
        "His MIT faculty page dates his work on quantum computation algorithms to 1997, with Farhi, Gutmann, the computer scientist Michael Sipser and, later, Andrew Childs. He kept at it after retiring: MIT’s obituary says he stayed active in research for about two decades after retirement, and the faculty page described him as still working on quantum computation.",
        "The timing makes sense. Peter Shor’s factoring algorithm (1994) and Lov Grover’s search algorithm (1996) had just shown that quantum computers could beat classical ones on specific tasks. Goldstone’s group asked what quantum computers cannot do and looked for new ways to design algorithms, bringing a physicist’s toolkit to them: Hamiltonians, ground states, energy gaps and scattering.",
        "The early papers were about queries. A query algorithm gets access to an unknown function only through a black box, and the measure of cost is how many times the box is used. In 1999 the group asked how many functions can be told apart with k quantum queries, a paper published in Physical Review A volume 60, and studied quantum algorithms for inserting an item into an ordered list. The 1998 parity paper, the subject of the next section, was the first of these query results.",
      ],
      table: {
        caption: "Goldstone’s quantum-computing papers discussed here (dates of first arXiv version)",
        head: ["Date", "Paper", "Co-authors"],
        rows: [
          ["16 Feb 1998", "A Limit on the Speed of Quantum Computation in Determining Parity", "Farhi, Gutmann, Sipser"],
          ["28 Jan 2000", "Quantum Computation by Adiabatic Evolution", "Farhi, Gutmann, Sipser"],
          ["26 Apr 2001", "Adiabatic algorithm on random instances of an NP-complete problem (Science)", "Farhi, Gutmann, Lapan, Lundgren, Preda"],
          ["14 Feb 2007", "A Quantum Algorithm for the Hamiltonian NAND Tree", "Farhi, Gutmann"],
          ["14 Nov 2014", "A Quantum Approximate Optimization Algorithm", "Farhi, Gutmann"],
          ["18 Dec 2014", "QAOA applied to a bounded occurrence constraint problem", "Farhi, Gutmann"],
          ["17 Oct 2019", "QAOA and the Sherrington–Kirkpatrick model at infinite size (Quantum, 2022)", "Farhi, Gutmann, Zhou"],
        ],
      },
    },
    {
      heading: "The parity limit: a problem quantum computers cannot speed up",
      paras: [
        "Take a function f on the numbers 1 to N whose values are +1 or −1. Its parity is the product of all N values. A classical computer that knows nothing else about f must look at every value, because changing any single one flips the answer. Farhi, Goldstone, Gutmann and Sipser posted their analysis of the quantum case on 16 February 1998; the paper appeared in Physical Review Letters (volume 81).",
        "Their result is a lower bound: any quantum algorithm that determines the parity must apply the operator that evaluates f at least N/2 times. Quantum computers can save a factor of two and no more. MIT’s obituary quotes Farhi describing this as the first demonstration of a problem that cannot be sped up by a quantum computer in the oracle setting, and adds that another group proved the same result the same week with a different method.",
        "Why does this matter for a field that was mostly celebrating speedups? Because it set the limits. Grover’s algorithm gives a square-root speedup for search, and Shor’s an exponential one for factoring, but both use structure in the question. Parity has none to exploit: every bit matters equally. The result was an early, rigorous reason to doubt claims that quantum computers speed up everything, and it is part of the toolbox of query lower bounds that complexity theorists still use.",
      ],
      worked: {
        title: "Computing the parity of 8 values with 4 quantum queries",
        steps: [
          "Classical cost: with N = 8 values, a classical algorithm must read all 8.",
          "Group the inputs into pairs: (1,2), (3,4), (5,6), (7,8). Four pairs.",
          "For one pair (x, y), prepare the superposition (|x⟩ + |y⟩)/√2 and apply the phase oracle once. The state becomes (f(x)|x⟩ + f(y)|y⟩)/√2.",
          "If f(x) = f(y), this is ± the original state. If f(x) ≠ f(y), it is ± (|x⟩ − |y⟩)/√2, which is orthogonal to it. A measurement in that basis tells you the product f(x)·f(y) with certainty, using one query. This is Deutsch’s trick.",
          "Repeat for the four pairs: 4 queries give the four pairwise products, and multiplying them gives the parity of all 8 values.",
          "Compare with the bound: N/2 = 8/2 = 4, so this algorithm is optimal. For N = 1,000,000 the quantum cost is 500,000 queries against 1,000,000 classically: a constant factor of two, not a change in how cost grows.",
        ],
      },
    },
    {
      heading: "Adiabatic quantum computation: let the ground state do the work",
      paras: [
        "On 28 January 2000 Farhi, Goldstone, Gutmann and Sipser posted “Quantum Computation by Adiabatic Evolution”. It proposed a way to compute that looks nothing like a circuit of gates. You write the answer to a problem, for example a satisfiability problem, as the lowest energy state of a final Hamiltonian H_P. You start in the lowest energy state of a simple Hamiltonian H_B that is easy to prepare. Then you change the Hamiltonian slowly from H_B to H_P, for example H(s) = (1 − s)·H_B + s·H_P with s going from 0 to 1 over a total time T.",
        "The adiabatic theorem of quantum mechanics says that if the change is slow enough, the system stays in the instantaneous ground state. At the end it sits in the ground state of H_P, and measuring it gives the answer. The question is how slow is slow enough, and the abstract is direct about it: the required time depends on the minimum energy gap g between the lowest and next-lowest levels during the evolution, and the authors could not estimate this gap in general. For some symmetric cases of satisfiability they could, and there the algorithm runs in polynomial time.",
        "A common rule of thumb says T should be large compared with 1/g², in units where the Hamiltonian’s energy scale is about 1. A gap that shrinks exponentially with problem size means an exponentially long run. The whole difficulty of the method is hidden in one number per problem, the minimum gap.",
        "Unstructured search is a good test because the answer is known. The table shows the minimum gap of the standard search Hamiltonian, which we computed by direct diagonalisation. The gap is exactly 1/√N, so a schedule that changes at a constant rate needs time of order N, no better than checking items one by one. A schedule that slows down only near the gap brings the time to order √N, matching Grover’s algorithm. That is a lesson the 2000 paper already points towards: the method is only as good as what you know about the gap.",
      ],
      table: {
        caption: "Minimum gap for adiabatic search with H(s) = (1 − s)(I − |ψ⟩⟨ψ|) + s(I − |w⟩⟨w|), computed numerically",
        head: ["Items N", "Minimum gap g", "1/√N", "1/g² (scale of a constant-rate run time)"],
        rows: [
          ["4", "0.5", "0.5", "4"],
          ["16", "0.25", "0.25", "16"],
          ["64", "0.125", "0.125", "64"],
          ["256", "0.0625", "0.0625", "256"],
          ["1,024", "0.03125", "0.03125", "1,024"],
        ],
      },
    },
    {
      heading: "Testing it on hard instances, and what the tests could not show",
      paras: [
        "On 26 April 2001 Farhi, Goldstone and Gutmann, with Joshua Lapan, Andrew Lundgren and Daniel Preda, posted a paper that applied the adiabatic algorithm to randomly generated hard instances of an NP-complete problem; it appeared in Science. They could only simulate small cases on a classical computer, and for those the algorithm did well. The abstract draws the conclusion cautiously: if large quantum computers can be built, they might outperform ordinary computers on hard NP-complete instances.",
        "The key word is might. Small simulations cannot show how the minimum gap behaves for large instances, and the run time is set by that gap. NP-complete problems are believed to be hard for quantum computers too, in the sense that no general polynomial-time quantum algorithm for them is expected. Later work by many groups looked for instances where the gap closes exponentially, and found families where a simple adiabatic schedule fails. So the honest summary is that the 2001 paper showed promising small-size behaviour and opened a line of research, not that it found an exponential speedup.",
        "What the adiabatic papers did establish is a second way to think about quantum algorithms. A circuit is a sequence of discrete steps. An adiabatic computation is a single smooth physical process, and its cost is a spectral property, a gap. That change of viewpoint made the method attractive to physicists, and it later fed directly into QAOA, which can be seen as a chopped-up, tunable version of the same slow evolution.",
      ],
    },
    {
      heading: "Universality, annealing hardware and the limits of the claim",
      paras: [
        "Was the adiabatic model only good for optimisation? In May 2004 Dorit Aharonov, Wim van Dam, Julia Kempe, Zeph Landau, Seth Lloyd and Oded Regev posted a proof that it is as powerful as the circuit model. They described an efficient adiabatic simulation of any quantum algorithm, so the two models are polynomially equivalent, and they extended the construction to particles on a two-dimensional grid with only nearest-neighbour interactions. MIT’s obituary describes this as adiabatic computation later being shown to be universal.",
        "Universality needs a careful reading. It says any circuit can be turned into an adiabatic process with at most polynomial overhead, given suitable final Hamiltonians, which are generally not the simple optimisation Hamiltonians used in the 2000 paper. It does not say that adiabatic optimisation solves NP-complete problems quickly, and it does not say that noisy hardware runs adiabatic algorithms faithfully.",
        "Hardware enters the story through quantum annealing. In MIT’s obituary Farhi says that the company D-Wave was founded to run the adiabatic algorithm; that is his account, and this page does not assess it. Annealing machines run a related process at finite temperature with noise, so they do not stay exactly in the ground state and are not covered by the adiabatic theorem’s clean guarantee. Whether they give a speedup on practical problems remains a debated and problem-specific question.",
      ],
    },
    {
      heading: "Scattering on a game tree: the NAND formula",
      paras: [
        "On 14 February 2007 Farhi, Goldstone and Gutmann posted “A Quantum Algorithm for the Hamiltonian NAND Tree”. A NAND tree is a binary tree whose N leaves hold bits and whose internal nodes each compute NAND of their two children. Evaluating it is the same as deciding who wins a two-player game with alternating moves where the leaves record the results, which is how MIT’s obituary describes it: using scattering theory, a quantum computer can determine who wins a game provably faster than the best classical algorithm for that task.",
        "The method is a continuous-time quantum walk. The tree is attached to a long line of nodes, a wave packet is sent along the line towards the root, and the leaf values change how the tree reflects or transmits it. Whether the packet passes through or bounces back reveals the value at the root. The paper works in the Hamiltonian oracle model, where the input is built into a Hamiltonian rather than queried bit by bit. Version 2 of the paper, posted on 22 February 2007, sharpened an estimate so that the run time is of order √N, and the paper also proves a matching √N lower bound in that model.",
        "Moving the result into the ordinary model of discrete queries took further work by other researchers, and we do not cover that here. The idea itself was influential because it showed that tools from scattering theory, a subject Goldstone had known since the 1950s, could be turned into algorithms with provable advantages.",
      ],
      worked: {
        title: "Leaves read for a NAND tree of depth 20",
        steps: [
          "A complete binary tree of depth 20 has N = 2^20 = 1,048,576 leaves.",
          "Deterministic classical algorithms must read all N leaves in the worst case: 1,048,576 reads.",
          "Randomised classical algorithms do better. The best known, from work on game-tree evaluation in the 1980s and 1990s, uses on the order of N^0.753 reads: (1,048,576)^0.753 ≈ 34,000.",
          "The Farhi–Goldstone–Gutmann quantum walk runs in time of order √N = √1,048,576 = 1,024 in the Hamiltonian oracle model.",
          "Ratio to the randomised classical cost: about 34,000 / 1,024 ≈ 33. The ratio grows as N grows, because the exponents differ (0.5 against about 0.753); this is a polynomial speedup, not an exponential one.",
        ],
      },
    },
    {
      heading: "QAOA (2014): an optimiser built from two simple pieces",
      paras: [
        "On 14 November 2014 Farhi, Goldstone and Gutmann posted “A Quantum Approximate Optimization Algorithm”, report number MIT-CTP/4610. The algorithm targets combinatorial optimisation: problems where you choose a string of bits to satisfy as many constraints as possible, such as cutting the vertices of a graph into two groups so that as many edges as possible cross the cut (MaxCut).",
        "QAOA alternates two operations on n qubits that start in an equal superposition of all strings. The first applies a phase to each string according to how good it is: e^{−iγC}, where C counts satisfied constraints. The second mixes strings by rotating every qubit: e^{−iβB}, where B is the sum of Pauli X operators. One round of both is level p = 1; p rounds use 2p angles. You measure, read off a string and its value, and a classical optimiser adjusts the angles. The abstract stresses that the gates are no more non-local than the constraints, that depth grows linearly with p and at worst with the number of constraints, and that quality can only improve as p increases. For large p the alternating steps can imitate a slow adiabatic evolution, which is the link to the 2000 work.",
        "The headline result is a guarantee, not a benchmark. On 3-regular graphs, where every vertex has three edges, QAOA at p = 1 always finds a cut at least 0.6924 times the size of the optimal cut. The paper also analyses 2-regular graphs, which are rings. MIT’s obituary quotes Farhi calling QAOA the first general-purpose quantum optimiser with worst-case guarantees, and says the paper has over 6,000 citations.",
        "It is also worth saying what the guarantee is not. The classical Goemans–Williamson algorithm, known since the 1990s, guarantees about 0.878 for MaxCut on any graph, which is better than 0.6924. Farhi’s own summary in the obituary is that, so far and with one exception, QAOA’s guarantees do not beat the best classical ones.",
      ],
      worked: {
        title: "QAOA at p = 1 on a ring of 8 vertices",
        steps: [
          "Graph: 8 vertices in a ring, 8 edges. The ring has an even number of vertices, so alternating the two groups cuts all 8 edges: the optimum is 8.",
          "Random guessing cuts each edge with probability 1/2, so the expected cut is 8 × 0.5 = 4 edges, a ratio of 0.5.",
          "QAOA p = 1 has two angles, γ and β. We simulated the 8-qubit state directly (2^8 = 256 amplitudes) and searched over both angles. The best expected cut is 6.0 edges, for example at γ = 3π/4 and β = 3π/8 with the mixer written as e^{−iβX} on each qubit.",
          "Ratio: 6 / 8 = 0.75. Every edge of the ring looks the same, so each edge is cut with probability 3/4 at these angles.",
          "Compare with the 3-regular guarantee: on a 3-regular graph whose best cut has 100 edges, p = 1 QAOA is guaranteed an expected cut of at least 0.6924 × 100 ≈ 69 edges; Goemans–Williamson guarantees about 88.",
        ],
      },
    },
    {
      heading: "A brief lead on bounded occurrence problems",
      paras: [
        "A month later, on 18 December 2014, the same three authors posted a second QAOA paper on Max E3LIN2. Each constraint is an equation on three bits saying that their sum mod 2 is 0 or 1, and each bit appears in at most D equations. A random string satisfies half the equations, so the interesting quantity is the excess above one half.",
        "The abstract of the revised version (25 June 2015) gives two quantum results and one classical one. QAOA at p = 1 efficiently finds a string satisfying at least 1/2 + 1/(101·√D·ln D) of the equations. In the typical case it does better, about 1/2 + 1/(2·√(3e)·√D). And a recent classical algorithm achieves 1/2 + constant/√D. In other words, the quantum guarantee drew attention because it beat what was known classically when first posted, and classical researchers then produced an algorithm with the same √D scaling. The exchange is a good example of QAOA work pushing classical algorithm design forward.",
      ],
      table: {
        caption: "Excess fraction of satisfied equations above 1/2 for Max E3LIN2 at QAOA level p = 1 (formulas from the 2015 abstract, evaluated by us)",
        head: ["D (max occurrences)", "Worst-case bound 1/(101·√D·ln D)", "Typical case 1/(2·√(3e)·√D)"],
        rows: [
          ["10", "0.00136", "0.0554"],
          ["100", "0.000215", "0.0175"],
          ["1,000", "0.0000453", "0.00554"],
          ["10,000", "0.0000107", "0.00175"],
        ],
      },
    },
    {
      heading: "QAOA on the Sherrington–Kirkpatrick model, and where things stand",
      paras: [
        "Goldstone’s last major paper in this line, with Farhi, Gutmann and Leo Zhou, was posted on 17 October 2019 and published in Quantum on 7 July 2022 as article 759. Its target is the Sherrington–Kirkpatrick model: n spins, every pair coupled with a random sign, and the task of finding a low-energy arrangement. A classical algorithm by Andrea Montanari, assuming a widely believed conjecture, efficiently gets within a factor (1 − ε) of the ground-state energy for typical instances. The paper asks whether QAOA can match that.",
        "The main technical result would be familiar to the young Goldstone of the 1950s: an exact formula for the typical energy QAOA reaches in the limit of infinitely many spins, as a function of its 2p angles. Evaluating the formula costs of order 16^p operations, so the authors could compute it up to p = 12. At p = 11 the paper reports that QAOA beats the standard semidefinite programming algorithm. They also show that as n grows, the energy of measured strings concentrates at the computed value, so the angles can be fixed in advance rather than searched instance by instance.",
        "The 16^p cost is easy to feel: 16^11 is about 1.8 × 10^13 and 16^12 about 2.8 × 10^14, which is why the computation stops near p = 12. In MIT’s obituary Farhi says that their work and that of others indicated that QAOA approaches the Parisi value, the exact ground-state energy density of the model, as depth grows with optimal parameters, and the obituary reports that this conjecture has recently been proved, crediting the proof to an AI system. This page records that only as the obituary’s report and does not assess the proof.",
        "As of late 2026, then, the picture is mixed and honest. QAOA has rigorous guarantees and exact large-size analyses that few other quantum heuristics have, and on the SK model it can reach energies competitive with strong classical methods at modest depth. On the published worst-case guarantees, it does not yet beat the best classical algorithms, as Farhi himself says, and running it at the depths these analyses need on real noisy hardware is still beyond current devices.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Goldstone bosons from broken symmetry",
      year: "1961",
      description:
        "In a paper sent from CERN in 1960, Goldstone showed that field theories can have “superconductor” solutions with less symmetry than their Lagrangian whenever the naive boson mass squared is negative, and that these solutions contain massless bosons. He conjectured that this is general. The massless particles are now called Goldstone or Nambu–Goldstone bosons, and they explain the lightness of pions, spin waves in magnets and, through the Higgs mechanism, part of the structure of the standard model.",
    },
    {
      title: "Goldstone’s theorem, proved with Salam and Weinberg",
      year: "1962",
      description:
        "“Broken Symmetries” in Physical Review gave several general proofs of the conjecture: if a continuous symmetry leaves the Lagrangian unchanged, either the vacuum shares that symmetry or massless spinless particles must exist. Because the proofs do not depend on a particular model, the theorem became a basic constraint on any field theory, and the Higgs mechanism shows how gauge theories evade it.",
    },
    {
      title: "Diagrams for many-fermion systems",
      year: "1950s",
      description:
        "In his doctoral work on nuclear matter with Hans Bethe, Goldstone developed the use of Feynman diagrams for non-relativistic systems of many fermions. Organising the energy as a sum over connected diagrams removes terms that grow faster than the number of particles. The diagrams are still used in nuclear many-body theory and quantum chemistry.",
    },
    {
      title: "A tight quantum limit for parity",
      year: "1998",
      description:
        "With Farhi, Gutmann and Sipser he proved that any quantum algorithm for the parity of N values must query the function at least N/2 times. Since a simple pairing trick achieves N/2, quantum computers save exactly a factor of two and no more. Farhi describes it as the first demonstration of a problem that quantum computers cannot speed up in the oracle setting.",
    },
    {
      title: "Quantum computation by adiabatic evolution",
      year: "2000",
      description:
        "The group proposed computing by slowly changing a Hamiltonian from an easy starting form to one whose ground state encodes the answer. The run time is set by the minimum energy gap, which they could estimate only for symmetric cases. Later work showed the model is equivalent to the circuit model, and it became the conceptual basis of quantum annealing.",
    },
    {
      title: "Quantum walk algorithm for NAND trees",
      year: "2007",
      description:
        "With Farhi and Gutmann he used scattering of a wave packet off a binary tree to evaluate a NAND formula, the same as deciding who wins a simple two-player game. In the Hamiltonian oracle model the algorithm runs in time of order √N for N leaves, and the paper proves a matching lower bound in that model.",
    },
    {
      title: "The Quantum Approximate Optimization Algorithm",
      year: "2014",
      description:
        "QAOA alternates a phase step set by the objective function with a mixing step on every qubit, with angles tuned classically. At level p = 1 it guarantees a cut at least 0.6924 of the optimum on 3-regular graphs. Later papers analysed it on bounded occurrence equations and, exactly at infinite size, on the Sherrington–Kirkpatrick spin glass.",
    },
  ],
  honors: [
    { year: "1977", name: "Fellow of the Royal Society" },
    { year: "1977", name: "Fellow of the American Academy of Arts and Sciences" },
    { year: "1981", name: "Dannie Heineman Prize for Mathematical Physics, American Physical Society" },
    { year: "1983", name: "Guthrie Medal, Institute of Physics (London)" },
    { year: "1987", name: "Fellow of the American Physical Society" },
    { year: "1991", name: "Dirac Medal of the ICTP, Trieste (shared with Stanley Mandelstam)" },
    { year: "2000", name: "Honorary Fellow, Trinity College, Cambridge" },
  ],
  publications: [
    { title: "Field theories with “superconductor” solutions", year: "1961", venue: "Il Nuovo Cimento 19, 154–164", url: "https://link.springer.com/article/10.1007/BF02812722" },
    { title: "Broken Symmetries (with A. Salam and S. Weinberg)", year: "1962", venue: "Physical Review 127, 965", url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.127.965" },
    { title: "A Limit on the Speed of Quantum Computation in Determining Parity (with E. Farhi, S. Gutmann, M. Sipser)", year: "1998", venue: "Physical Review Letters 81, 5442 (arXiv quant-ph/9802045)", url: "https://arxiv.org/abs/quant-ph/9802045" },
    { title: "Quantum Computation by Adiabatic Evolution (with E. Farhi, S. Gutmann, M. Sipser)", year: "2000", venue: "arXiv quant-ph/0001106", url: "https://arxiv.org/abs/quant-ph/0001106" },
    { title: "A Quantum Adiabatic Evolution Algorithm Applied to Random Instances of an NP-Complete Problem (with E. Farhi, S. Gutmann, J. Lapan, A. Lundgren, D. Preda)", year: "2001", venue: "Science (arXiv quant-ph/0104129)", url: "https://arxiv.org/abs/quant-ph/0104129" },
    { title: "A Quantum Algorithm for the Hamiltonian NAND Tree (with E. Farhi, S. Gutmann)", year: "2007", venue: "arXiv quant-ph/0702144", url: "https://arxiv.org/abs/quant-ph/0702144" },
    { title: "A Quantum Approximate Optimization Algorithm (with E. Farhi, S. Gutmann)", year: "2014", venue: "arXiv 1411.4028", url: "https://arxiv.org/abs/1411.4028" },
    { title: "The Quantum Approximate Optimization Algorithm and the Sherrington–Kirkpatrick Model at Infinite Size (with E. Farhi, S. Gutmann, L. Zhou)", year: "2022", venue: "Quantum 6, 759 (arXiv 1910.08187)", url: "https://arxiv.org/abs/1910.08187v3" },
  ],
  legacy: [
    "In particle physics Goldstone’s name is attached to a theorem and a particle, which few physicists achieve. The 1961 paper and the 1962 proofs with Salam and Weinberg set a rule that every later field theory had to respect or evade. The electroweak theory evades it through the Higgs mechanism, the theory of pions uses it directly, and condensed matter physics uses it to count low-energy excitations of magnets and crystals.",
    "In quantum computing his legacy is a way of thinking. The Farhi, Goldstone and Gutmann papers treat algorithms as physical processes: a ground state followed slowly, a wave packet scattered off a tree, a state pushed back and forth between two Hamiltonians. That viewpoint produced adiabatic quantum computation and QAOA, two of the main families of algorithms considered for near-term and analogue hardware.",
    "The group was also unusually careful about limits. Its first quantum-computing result was a lower bound showing that parity cannot be sped up beyond a factor of two. Its QAOA papers state worst-case guarantees and compare them with classical algorithms, and Farhi’s own summary in 2026 is that those guarantees mostly do not yet beat classical methods. That candour is a useful model for a field where speedup claims are often loose.",
    "Colleagues quoted by MIT News in November 2026 describe him in strong terms. Frank Wilczek called him a brilliant theoretical physicist and a remarkably humble person; David Kaiser called him a theoretical physicist of rare talent and impact; Tracy Slatyer, director of the MIT Center for Theoretical Physics, called him a giant of theoretical physics.",
  ],
  misconceptions: [
    {
      myth: "The Goldstone boson is another name for the Higgs boson.",
      fact: "They are different. A Goldstone boson is the massless particle that appears when a global continuous symmetry is spontaneously broken. In a gauge theory such as the electroweak theory, those would-be massless particles are absorbed into massive W and Z bosons; the Higgs boson is the separate, massive excitation left over.",
    },
    {
      myth: "Goldstone proved his theorem alone in 1961.",
      fact: "The 1961 Nuovo Cimento paper found massless bosons in specific models and stated a general conjecture. The general proofs came in the 1962 Physical Review paper with Abdus Salam and Steven Weinberg. MIT’s obituary also credits Yoichiro Nambu’s earlier related work, which is why the particles are often called Nambu–Goldstone bosons.",
    },
    {
      myth: "Adiabatic quantum computation was shown to solve NP-complete problems efficiently.",
      fact: "The 2000 paper said plainly that the authors could not estimate the minimum gap in general and obtained polynomial time only for symmetric cases. The 2001 Science paper tested only small simulated instances and said large quantum computers might outperform classical ones. Neither is a proof of an efficient algorithm for NP-complete problems.",
    },
    {
      myth: "QAOA has been proved to beat classical optimisation algorithms.",
      fact: "QAOA has proved worst-case guarantees, for example 0.6924 for MaxCut on 3-regular graphs at p = 1, but the classical Goemans–Williamson algorithm guarantees about 0.878. Farhi’s own summary in 2026 is that, with one exception, QAOA’s guarantees do not beat the best classical ones. For Max E3LIN2 a classical algorithm soon matched the quantum scaling.",
    },
  ],
  faq: [
    {
      q: "What is Jeffrey Goldstone best known for?",
      a: "In physics generally, for the Goldstone boson and Goldstone’s theorem: when a continuous symmetry of a field theory is broken by the vacuum, massless spinless particles appear. He found this in a 1961 paper and proved it in general with Abdus Salam and Steven Weinberg in 1962, and it earned him a share of the 1991 Dirac Medal. In quantum computing he is known as the G in the Farhi–Goldstone–Gutmann collaboration, which introduced adiabatic quantum computation (with Michael Sipser, 2000) and the Quantum Approximate Optimization Algorithm (2014).",
    },
    {
      q: "How did a particle theorist end up working on quantum computing?",
      a: "His MIT faculty page dates his work on quantum algorithms to 1997, when he was already a senior professor. He had worked for years with Edward Farhi and Samuel Gutmann on the foundations of quantum mechanics, including a paper on the quantum strong law of large numbers. After Shor’s and Grover’s algorithms, the group began asking what quantum computers can and cannot do, joined by the computer scientist Michael Sipser and later Andrew Childs. Physics tools such as ground states, energy gaps and scattering turned out to be natural for designing algorithms.",
    },
    {
      q: "What does adiabatic quantum computation actually do?",
      a: "It encodes the answer to a problem as the lowest energy state of a final Hamiltonian, starts the system in the lowest energy state of a simple Hamiltonian, and changes one into the other slowly. The adiabatic theorem keeps the system in its ground state if the change is slow enough, so a measurement at the end reads out the answer. The catch is the run time: it depends on the smallest gap between the two lowest energy levels along the way, which can shrink very fast for hard problems and is hard to estimate in general.",
    },
    {
      q: "Does QAOA beat classical algorithms?",
      a: "Not on the published worst-case guarantees, with one exception according to Edward Farhi in MIT’s 2026 obituary. For MaxCut, the classical Goemans–Williamson algorithm guarantees about 0.878 against QAOA’s 0.6924 at p = 1 on 3-regular graphs. For Max E3LIN2 the 2014 quantum result prompted a classical algorithm with the same scaling. On the Sherrington–Kirkpatrick model, QAOA at p = 11 beats the standard semidefinite programming algorithm, but a classical algorithm by Montanari is expected to do better still on typical instances.",
    },
    {
      q: "What is the Sherrington–Kirkpatrick result about?",
      a: "The Sherrington–Kirkpatrick model is a spin glass in which every pair of spins is coupled with a random sign. In a paper posted in 2019 and published in Quantum in 2022, Farhi, Goldstone, Gutmann and Leo Zhou derived an exact formula for the typical energy QAOA reaches when the number of spins goes to infinity. Evaluating it costs of order 16^p, so they went up to p = 12, and found QAOA at p = 11 outperforms the standard semidefinite programming algorithm.",
    },
    {
      q: "When was he born, and when did he die?",
      a: "MIT’s obituary says he was born in Manchester, England, in 1933 and died on 12 October 2026, aged 93. Neither page we checked gives an exact birth date, so this profile gives only the year. He studied and taught at Cambridge until 1976 and then spent 49 years in the MIT physics community.",
    },
    {
      q: "What did the 1998 parity paper prove?",
      a: "That black-box parity cannot be meaningfully sped up. Any quantum algorithm must query the function at least N/2 times, against N times classically, and pairing inputs with Deutsch’s trick reaches N/2. Edward Farhi calls it the first demonstration of a problem that cannot be sped up in the oracle setting; another group proved the same result the same week by a different method.",
    },
    {
      q: "Is adiabatic quantum computation the same as quantum annealing?",
      a: "No. Adiabatic computation is an idealised model of an isolated system following its ground state, and a 2004 paper showed it is as powerful as the circuit model. Quantum annealing is a similar sweep run on real hardware at finite temperature with noise, usually for optimisation, so the adiabatic theorem’s guarantee does not strictly apply to it.",
    },
  ],
  famousQuote: {
    text: "It’s probably a good thing I’m coming out, but the birth pangs are hell.",
    source: "Letter to Sidney Coleman, November 1976, about leaving Cambridge for MIT; quoted in MIT News, 2026",
  },
  related: [
    { label: "Adiabatic quantum computation", href: "/algorithms/adiabatic-quantum-computation" },
    { label: "Learn: adiabatic quantum computing", href: "/learn/adiabatic-quantum-computing" },
    { label: "QAOA algorithm", href: "/algorithms/qaoa" },
    { label: "Learn: QAOA, the quantum approximate optimisation algorithm", href: "/learn/qaoa-quantum-approximate-optimization" },
    { label: "Adiabatic theorem (dictionary)", href: "/dictionary/adiabatic-theorem" },
    { label: "Quantum annealing", href: "/algorithms/quantum-annealing" },
    { label: "Max-Cut lab", href: "/max-cut-lab" },
    { label: "Quantum walk (dictionary)", href: "/dictionary/quantum-walk" },
    { label: "Query complexity (dictionary)", href: "/dictionary/query-complexity" },
    { label: "Spin glass (dictionary)", href: "/dictionary/spin-glass" },
  ],
  relatedPeople: ["edward-farhi", "sam-gutmann", "andrew-childs", "dorit-aharonov", "seth-lloyd", "lov-grover"],
  reviewed: "December 2026",
  sources: [
    { title: "MIT News: obituary of Jeffrey Goldstone (2026)", url: "https://news.mit.edu/2026/physicist-jeffrey-goldstone-dies-1110", note: "Birth year and place, date and age at death, PhD year, Cambridge faculty from 1962, MIT from 1977, Green professorship, CTP directorship, honours, the 1976 letter to Sidney Coleman, Farhi’s account of the parity, adiabatic, game-tree and QAOA work, and colleagues’ tributes." },
    { title: "MIT Physics faculty page: Jeffrey Goldstone", url: "https://physics.mit.edu/faculty/jeffrey-goldstone/", note: "BA 1954 and PhD 1958 at Cambridge, nuclear matter work with Bethe, Trinity fellowship 1956–1960, positions, collaborators on strings and solitons, quantum algorithms since 1997, dated list of honours, selected 1999 papers." },
    { title: "ICTP: Dirac Medallists 1991", url: "https://2022.ictp.it/home/dirac-medallists-1991", note: "Dirac Medal citation, co-recipient Stanley Mandelstam, Goldstone’s MIT affiliation." },
    { title: "Springer: Field theories with “superconductor” solutions (Il Nuovo Cimento, 1961)", url: "https://link.springer.com/article/10.1007/BF02812722", note: "CERN address, volume 19 pages 154–164, received 8 September 1960, abstract content on massless bosons and reduced symmetry." },
    { title: "Physical Review: Broken Symmetries (1962)", url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.127.965", note: "Authors and affiliations, received 16 March 1962, published 1 August 1962, abstract statement of the conjecture and its proofs." },
    { title: "arXiv quant-ph/9802045: A Limit on the Speed of Quantum Computation in Determining Parity", url: "https://arxiv.org/abs/quant-ph/9802045", note: "Authors, submission dates (16 February and 8 October 1998), the N/2 query lower bound, PRL DOI." },
    { title: "arXiv quant-ph/0001106: Quantum Computation by Adiabatic Evolution", url: "https://arxiv.org/abs/quant-ph/0001106", note: "Authors, posting date 28 January 2000, abstract on the role of the minimum gap and polynomial time for symmetric cases." },
    { title: "arXiv quant-ph/0104129: Adiabatic algorithm applied to random instances of an NP-complete problem", url: "https://arxiv.org/abs/quant-ph/0104129", note: "Six authors, posting date 26 April 2001, Science DOI, cautious conclusion about small simulated instances." },
    { title: "arXiv quant-ph/0405098: Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation", url: "https://arxiv.org/abs/quant-ph/0405098", note: "Authors, May 2004 posting, polynomial equivalence of the two models and the 2D nearest-neighbour extension." },
    { title: "arXiv quant-ph/0702144: A Quantum Algorithm for the Hamiltonian NAND Tree", url: "https://arxiv.org/abs/quant-ph/0702144", note: "Authors, versions of 14 and 22 February 2007, √N upper and lower bounds in the Hamiltonian oracle model." },
    { title: "arXiv 1411.4028: A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", note: "Authors, posting date 14 November 2014, MIT-CTP/4610, locality and depth of the circuit, 0.6924 guarantee for 3-regular MaxCut at p = 1." },
    { title: "arXiv 1412.6062: QAOA applied to a bounded occurrence constraint problem", url: "https://arxiv.org/abs/1412.6062", note: "Posting dates (18 December 2014, revised 25 June 2015), worst-case and typical-case ratios for Max E3LIN2, mention of the classical 1/2 + constant/√D algorithm." },
    { title: "arXiv 1910.08187: QAOA and the Sherrington–Kirkpatrick model at infinite size", url: "https://arxiv.org/abs/1910.08187v3", note: "Authors, posting date 17 October 2019, O(16^p) formula evaluated to p = 12, p = 11 result against SDP, Montanari comparison, Quantum article 759 of 7 July 2022." },
  ],
};
