import type { Person } from "../people";

export const person: Person = {
  slug: "daniel-lidar",
  name: "Daniel Lidar",
  nationality: "Works in the United States (University of Southern California, Los Angeles)",
  field: "Quantum information science: open quantum systems, error suppression, adiabatic quantum computing and quantum annealing",
  affiliations: [
    "Hebrew University of Jerusalem (BSc 1989, MSc 1995, PhD 1997)",
    "University of California, Berkeley (postdoctoral fellow, 1997–2000)",
    "University of Toronto (assistant, then associate professor of chemistry, 2000–2006)",
    "University of Southern California (since July 2005; full professor since 2010; Viterbi Professorship in Engineering)",
    "USC Center for Quantum Information Science & Technology (founding director, 2007–present)",
    "USC-Lockheed Martin Quantum Computing Center (scientific director)",
    "Caltech Institute for Quantum Information (associate, 2009–present)",
  ],
  era: "modern",
  shortBio:
    "USC physicist and engineer who helped develop decoherence-free subspaces, made dynamical decoupling fault-tolerant and set the rules for testing quantum annealers for speedup.",
  whyTheyMatter:
    "Daniel Lidar has spent almost three decades on one practical question: how do you stop a quantum computer from losing its information to the world around it, and how do you prove that the result is better than a classical computer would manage? His 1998 paper with Isaac Chuang and Birgitta Whaley gave a general rule for decoherence-free subspaces. His 2004 paper with Kaveh Khodjasteh turned dynamical decoupling into a recursive, fault-tolerant method. As scientific director of a USC centre built around a D-Wave annealer, he co-wrote the 2014 study that defined what “quantum speedup” should mean for such machines and found none on its benchmark, and later papers that claim carefully limited speedups.",
  life: [
    { year: "1989", event: "Receives a BSc in mathematics and physics from the Hebrew University of Jerusalem." },
    { year: "1995", event: "Receives an MSc in physics from the Hebrew University of Jerusalem." },
    { year: "1997", event: "Completes a PhD at the Hebrew University; receives the Fritz Haber Center Prize, a Fulbright Award and a Rothschild Foundation Postdoctoral Fellowship, and begins a postdoctoral fellowship at UC Berkeley that lasts until 2000." },
    { year: "1998", event: "On 1 July, posts “Decoherence Free Subspaces for Quantum Computation” with Isaac Chuang and Birgitta Whaley; it appears in Physical Review Letters volume 81." },
    { year: "2000", event: "Becomes assistant professor of chemistry at the University of Toronto, with cross-appointments in physics and mathematics." },
    { year: "2001", event: "Receives the John C. Polanyi Prize in Chemistry and an Ontario Premier’s Research Excellence Award; becomes a founding editorial board member of the journal Quantum Information Processing." },
    { year: "2004", event: "Promoted to associate professor at Toronto; on 20 August posts “Fault-Tolerant Quantum Dynamical Decoupling” with Kaveh Khodjasteh." },
    { year: "2005", event: "In July moves to the University of Southern California as associate professor of chemistry and electrical engineering, with a cross-appointment in physics." },
    { year: "2007", event: "Elected a Fellow of the American Physical Society and a Senior Member of the IEEE; becomes founding director of the USC Center for Quantum Information Science & Technology and chairs the first International Conference on Quantum Error Correction at USC." },
    { year: "2010", event: "Promoted to full professor at USC in electrical engineering and chemistry, with a cross-appointment in physics, after a 2008–2009 sabbatical as visiting professor at Caltech." },
    { year: "2011", event: "On 29 October, USC announces the USC-Lockheed Martin Quantum Computing Center at its Information Sciences Institute in Marina del Rey, housing a 128-qubit D-Wave machine, with Lidar as scientific director." },
    { year: "2012", event: "Elected a Fellow of the American Association for the Advancement of Science." },
    { year: "2014", event: "On 13 January, posts “Defining and detecting quantum speedup” with Troels Rønnow, Matthias Troyer and others, a test of a D-Wave Two with up to 503 qubits." },
    { year: "2025", event: "On 30 April, USC News reports his Physical Review Letters paper with Humberto Munoz Bauza claiming a scaling advantage for quantum annealing in approximate optimization." },
  ],
  story: [
    {
      heading: "Jerusalem, Berkeley and Toronto",
      paras: [
        "Daniel Lidar’s formal training was entirely at the Hebrew University of Jerusalem. His USC biography lists a bachelor’s degree in mathematics and physics in 1989, a master’s in physics in 1995 and a doctorate in 1997, which the biography calls a PhD in theoretical physics. Neither of the USC pages we opened gives his date or place of birth or the subject of his thesis, so this profile leaves those out.",
        "The same record lists a cluster of awards in 1996 and 1997: the Intel-Dean Doctoral Prize, the Fritz Haber Center Prize, a Fulbright Award and a Rothschild Foundation Postdoctoral Fellowship. From 1997 to 2000 he was a postdoctoral fellow at the University of California, Berkeley.",
        "The Berkeley years produced the 1998 decoherence-free subspace paper, written with Isaac Chuang and K. Birgitta Whaley. Its subject sits between physics and chemistry, and so has his career. Lidar has held appointments in chemistry departments for his whole faculty career, and USC Dornsife still lists his speciality as physical theoretical chemistry.",
        "In 2000 he joined the University of Toronto as an assistant professor of chemistry, with cross-appointments in physics and mathematics, and was promoted to associate professor in 2004. The Toronto years brought the John C. Polanyi Prize in Chemistry (2001) and a Sloan Research Fellowship (2003), among the awards listed below. It was also then that he and Kaveh Khodjasteh posted the concatenated decoupling paper; our sources do not give Khodjasteh’s position at the time, so we call him only a co-author.",
      ],
    },
    {
      heading: "Building a quantum centre at USC",
      paras: [
        "Lidar moved to the University of Southern California in July 2005, as an associate professor of chemistry and electrical engineering with a cross-appointment in physics. He became a full professor in 2010. His current titles, as USC lists them, are the Viterbi Professorship in Engineering and professor of electrical and computer engineering, chemistry, and physics and astronomy, so his work is shared between the Viterbi School of Engineering and the Dornsife College of Letters, Arts and Sciences, as USC News describes it.",
        "In 2007 he became the founding director of the USC Center for Quantum Information Science & Technology, and in the same year chaired and co-organised the first International Conference on Quantum Error Correction, held at USC. He has also served on the editorial board of the journal Quantum Information Processing since its founding in 2001.",
        "A 2008–2009 sabbatical as visiting professor at Caltech led to a continuing role as an associate of Caltech’s Institute for Quantum Information, which his biography dates from 2009. He has been an officer of the American Physical Society’s Topical Group on Quantum Information since 2011.",
        "The step that put USC on the quantum computing map came in October 2011, when USC and Lockheed Martin announced a joint centre at the university’s Information Sciences Institute in Marina del Rey, built around a D-Wave machine that Lockheed Martin had bought. The announcement described a 128-qubit processor, heavily shielded and kept close to absolute zero, and named Lidar as scientific director. For the next decade much of his group’s output asked what that machine, and its successors, actually did.",
      ],
    },
    {
      heading: "Why decoherence is the central problem",
      paras: [
        "A qubit holding a|0⟩ + b|1⟩ stores information in the relative phase between a and b. Any uncontrolled coupling to the outside world, such as a fluctuating magnetic field, a stray charge or a vibrating lattice, slowly records information about the qubit in the environment. Once the environment “knows” whether the qubit is 0 or 1, the superposition behaves like an ordinary coin that is heads or tails, and interference disappears. This is decoherence.",
        "When the environment forgets quickly, the qubit’s evolution can be written as a Markovian master equation (the Lindblad form), in which a set of “error generators” describes how coherence leaks away. When the environment has memory, as many solid-state baths do, the evolution is non-Markovian: harder to describe, but also easier to undo with fast control.",
        "There are three broad ways to fight decoherence. Active error correction encodes one logical qubit in several physical ones, measures syndromes and applies corrections: general, but costly in qubits and fast measurements. Passive avoidance finds states the noise cannot affect because of a symmetry in how it acts: free if the symmetry holds, useless if not. Dynamical methods apply fast pulses that make slow noise average to zero: no extra qubits, but the pulses must outpace the noise. Lidar has published on all three, in different settings, as the sections below show.",
      ],
    },
    {
      heading: "Decoherence-free subspaces: the 1998 condition",
      paras: [
        "The idea that some states can be immune to noise did not start with Lidar. In May 1997 Paolo Zanardi and Mario Rasetti posted “Noiseless Quantum Codes”, which considered a register of N identical cells all coupled with equal strength to one shared environment. They showed that for large enough N the register contains a subspace that the environment cannot touch, where states evolve as if the bath were absent. Lidar, Chuang and Whaley posted their paper on 1 July 1998, and it appeared in Physical Review Letters volume 81 that year.",
        "Their contribution was to state the condition in general form and to ask whether computation, not just storage, is possible inside such a subspace. They wrote the noise in semigroup (master equation) form and treated the error generators as generators of a Lie algebra, a structure that captures how the noise operators combine; the spin-boson model is a special case. The rule is short: a state is decoherence-free if every error generator annihilates it, so the noise has nothing to act on.",
        "Two further claims in the abstract made the result useful for engineers. The subspaces are stable to perturbations, so a symmetry that holds only approximately still gives approximate protection, with errors that grow slowly rather than at full rate. And universal quantum computation is possible inside the subspace, provided you choose gates that keep encoded states encoded. That second point is what turned a curiosity into a design principle: you can pick an encoding matched to the dominant noise in a given device and run circuits without ever leaving the protected region.",
        "The price is that the symmetry has to exist. Collective noise, where every qubit sees the same fluctuating field, is the textbook case, and it is realistic when qubits sit much closer together than the wavelength or correlation length of the disturbance. When each qubit has its own independent noise, there is no shared symmetry and no decoherence-free subspace. That limit is why such subspaces are best seen as one layer of protection, used alongside active error correction and pulse sequences rather than instead of them.",
      ],
      worked: {
        title: "A two-qubit decoherence-free subspace under collective dephasing",
        steps: [
          "Suppose two qubits sit in the same slowly fluctuating magnetic field, so both pick up the same random phase. Write the noise as H = φ(t)(Z₁ + Z₂), where Z|0⟩ = +|0⟩ and Z|1⟩ = −|1⟩.",
          "Act with the error generator Z₁ + Z₂ on each basis state: |00⟩ gives (+1 +1) = +2, |11⟩ gives (−1 −1) = −2, |01⟩ gives (+1 −1) = 0, and |10⟩ gives (−1 +1) = 0.",
          "Over a time t, a state with eigenvalue λ picks up the phase e^(−iλΦ), where Φ is the accumulated random angle. So |00⟩ gets e^(−2iΦ), |11⟩ gets e^(+2iΦ), and |01⟩ and |10⟩ get no phase at all.",
          "Encode a logical qubit as |0_L⟩ = |01⟩ and |1_L⟩ = |10⟩. A logical state a|01⟩ + b|10⟩ is annihilated by the generator, so it is unchanged for any Φ, however large or erratic. This is the 1998 condition in its smallest example.",
          "Compare a single unencoded qubit a|0⟩ + b|1⟩: its relative phase becomes e^(2iΦ). If Φ is random with a spread of even 1 radian, the average coherence falls to roughly e^(−2) ≈ 0.14 for Gaussian noise, since the phase difference has twice the spread. The encoded qubit keeps all of it.",
        ],
      },
    },
    {
      heading: "How big can a protected subspace be?",
      paras: [
        "Does protection get more efficient with more qubits? For collective dephasing, yes, and the counting can be done by hand. With N qubits under the same Z-type noise, the error generator is the sum of the Z operators, whose value on a basis string is the number of 0s minus the number of 1s. Strings with equal numbers of 0s and 1s are annihilated, and there are C(N, N/2) of them, so that is the size of the protected subspace.",
        "Collective noise in all three directions (X, Y and Z fluctuations shared by every qubit) is harsher. A protected state must then be annihilated by the total spin operators in every direction, so it must have total spin zero. For N spin-1/2 particles there are C(N, N/2) − C(N, N/2 + 1) independent spin-zero states. Two qubits give one, the singlet, too few to store a qubit; four give two, exactly one logical qubit, so four is the smallest register that can hide a qubit in a subspace from fully collective noise.",
        "The figures in the table are pure counting from these formulas, checked with a short script, not measurements. The rate creeps towards one logical qubit per physical qubit as N grows, but the harsher noise model costs a lot at small N, which is where real devices live. That cost is one motivation for “noiseless subsystems”, a later generalisation that protects information in a factor of the space rather than a whole subspace.",
      ],
      table: {
        caption: "Size of the largest decoherence-free subspace for N qubits (derived by counting)",
        head: ["N physical qubits", "Collective dephasing: dimension", "Logical qubits (log₂)", "Fully collective noise: dimension", "Logical qubits (log₂)"],
        rows: [
          ["2", "2", "1.00", "1", "0 (cannot store a qubit)"],
          ["4", "6", "2.58", "2", "1.00"],
          ["6", "20", "4.32", "5", "2.32"],
          ["8", "70", "6.13", "14", "3.81"],
          ["12", "924", "9.85", "132", "7.04"],
          ["16", "12,870", "13.65", "1,430", "10.48"],
        ],
      },
    },
    {
      heading: "Dynamical decoupling: averaging noise away",
      paras: [
        "The second tool is older than quantum computing: in nuclear magnetic resonance, the spin echo showed that a timed pulse can undo dephasing from slightly different static fields. Lorenza Viola and Seth Lloyd brought the idea into quantum information in a paper posted on 20 March 1998. They hit a decohering two-level system with a train of pulses that repeatedly flip it, which they called quantum “bang-bang” control. Effectively continuous flipping washes decoherence out entirely; flips spaced at about the environment’s correlation time strongly reduce it.",
        "The physical picture is simple. A dephasing field rotates the qubit’s phase one way; flip the qubit with a π pulse and the same field rotates it back. If the field has not changed between the two halves, the rotations cancel. A train of flips cancels the slow part of the noise but not noise that changes within one interval, so the method suits baths with long memory, the slowly drifting noise that troubles many solid-state qubits.",
        "Two things limit plain periodic decoupling. First, the cancellation is only to first order: if the noise changes even slightly during a cycle, a residue remains, and it adds up over many cycles. Second, the pulses themselves are imperfect. Each one might over-rotate by a small angle or take a finite time, and with thousands of pulses these errors pile up. A 2004 question was therefore whether decoupling could be made to improve systematically as one adds more pulses, rather than saturating or getting worse.",
      ],
      worked: {
        title: "Spin echo with a drifting qubit frequency",
        steps: [
          "Take a qubit whose frequency is off by δ₀/2π = 50 kHz from the reference. After a free evolution of T = 10 μs it picks up a phase δ₀T = 2π × 50,000 × 0.00001 = π radians. If δ₀ is unknown, that phase is unknown and the stored information is scrambled.",
          "Insert one π pulse at T/2 = 5 μs. The first half adds +π/2, the second half adds −π/2, and the total is 0. A static offset is cancelled exactly, whatever its value.",
          "Now let the offset drift linearly: δ(t) = δ₀ + ηt with η = 2π × 1 kHz per μs (that is, 2π × 10⁹ s⁻²). Without any pulse, the extra phase from the drift is ηT²/2 = 2π × 10⁹ × 10⁻¹⁰ / 2 ≈ 0.314 rad.",
          "With the single echo, integrate the first half with sign + and the second half with sign −. The static part cancels, and the drift leaves −ηT²/4 ≈ −0.157 rad. One pulse removed the large offset but only halved the drift error.",
          "Instead, use the sign pattern +, −, −, + over four equal quarters (pulses at T/4 and 3T/4). The integrals of t over the quarters are proportional to 0.5, 1.5, 2.5 and 3.5, and 0.5 − 1.5 − 2.5 + 3.5 = 0. The linear drift now cancels exactly, using only two pulses. This nesting of an echo inside a reversed echo is the seed of concatenated decoupling.",
        ],
      },
    },
    {
      heading: "Concatenated decoupling, 2004, and tests on cloud hardware",
      paras: [
        "Kaveh Khodjasteh and Lidar posted “Fault-Tolerant Quantum Dynamical Decoupling” on 20 August 2004; it was published in Physical Review Letters volume 95. The key word is concatenated. Instead of repeating one short pulse sequence many times, they built sequences recursively: take a basic decoupling cycle, then replace each free-evolution period inside it with a full copy of the cycle, and repeat. Level 1 is the basic sequence, level 2 nests it once, level 3 twice, and so on.",
        "The worked example above shows why nesting helps. Each level cancels the next order of slowly varying noise: the eight-segment pattern +, −, −, +, −, +, +, − cancels quadratic drift as well as linear drift and a static offset (we checked this exactly), so the residue shrinks far faster than it would with more pulses of the same periodic kind.",
        "The abstract makes three claims. For bounded baths with memory, such as the spin baths of solid-state qubit proposals, concatenated sequences outperform periodic ones. At equal pulse cost the concatenated scheme is fault-tolerant and “super-polynomially” more efficient. And below a threshold pulse noise level, adding a level of concatenation is guaranteed to reduce decoherence, an echo of the threshold theorem of quantum error correction.",
        "There are limits. Concatenation lengthens the sequence exponentially with the level, so for a fixed minimum pulse spacing there is a best level, beyond which the sequence is too long for the noise to look static. The analysis assumes a bounded bath that is slow compared with the pulse rate; against fast, Markovian noise no pulse sequence helps. And pulses must be designed to fit around any gates being applied at the same time.",
        "Cloud access to IBM superconducting processors let Lidar’s group test decoupling on real hardware. The largest test, posted on 8 July 2022 by Nic Ezzell and co-authors and revised in 2023, ran 60 sequences from 10 families on three IBM devices and measured how well each preserved an arbitrary quantum state. The high-order families, universally robust (UR) and quadratic (QDD) sequences, generally did best. But the simple Carr-Purcell-Meiboom-Gill (CPMG) train and the four-pulse XY4 came close once the pulse spacing was tuned, and the best spacing was considerably longer than the shortest the hardware allows. That is the 2004 trade-off in experimental form: each pulse brings its own error, so packing pulses tightly can add more error than it removes.",
      ],
      table: {
        caption: "Two dated hardware tests of dynamical decoupling from Lidar’s group (figures from the arXiv abstracts)",
        head: ["Paper (arXiv posting)", "Hardware", "What was measured", "Reported finding"],
        rows: [
          ["Ezzell et al., July 2022", "3 IBM superconducting devices", "60 sequences from 10 families, preserving arbitrary states", "UR and QDD best overall; tuned CPMG and XY4 close behind; best spacing well above the minimum"],
          ["Pokharel and Lidar, July 2022", "2 IBM 27-qubit processors", "Scaling of time-to-solution for single-shot Bernstein-Vazirani", "Speedup seen on ibmq_montreal only, and only with decoupling switched on"],
        ],
      },
    },
    {
      heading: "Adiabatic quantum computing and annealing",
      paras: [
        "The second half of Lidar’s career centres on a different model of computation. In adiabatic quantum computing you prepare the easy ground state of a starting Hamiltonian, then slowly change it into one whose ground state encodes the answer. If the change is slow enough the system stays in the ground state. How slow depends on the smallest energy gap Δ to the first excited state along the way: the run time grows roughly as 1/Δ², so a gap that shrinks exponentially with problem size means an exponential run time.",
        "Quantum annealing is the practical, noisier cousin. A D-Wave processor encodes an optimisation problem in the couplings between superconducting flux qubits, starts with a strong transverse field, and slowly swaps that field for the problem. It runs at finite temperature, is not guaranteed to be adiabatic, and is read out many times to sample low-energy answers. Its Hamiltonians are “stoquastic”, a class with no sign problem that is sometimes easier to simulate classically.",
        "In November 2016 Tameem Albash and Lidar posted “Adiabatic Quantum Computing”, a review published in Reviews of Modern Physics volume 90. It covers versions of the adiabatic theorem, algorithms with speedups, proofs that the adiabatic model matches the circuit model in power, and Hamiltonian complexity, and ends with stoquastic adiabatic computing, the setting of most hardware, and its obstacles. Much of his group’s later effort went into treating annealers as open quantum systems, and into separating genuinely quantum behaviour from what a classical model with thermal noise could reproduce.",
      ],
    },
    {
      heading: "Is the D-Wave machine quantum at all?",
      paras: [
        "When the USC-Lockheed Martin centre opened in 2011, the first question was basic: does the D-Wave processor use quantum effects in its computation, or is it in effect a classical annealer? Answering it means comparing the machine’s output statistics with what classical models of the same chip would predict.",
        "USC News reported on 28 June 2013 that Lidar’s team had published a test in Nature Communications. The installed “Rainier” chip had 128 qubits of which 108 were functional, and the centre had since upgraded to a 512-qubit “Vesuvius” chip. The test used a specific eight-qubit problem. In Lidar’s words as quoted by USC News, the team had “verified that the D-Wave processor performs optimization calculations” in a way that was “consistent with quantum annealing and is inconsistent with the predictions of classical annealing”.",
        "It is worth being precise about what that showed. On one small problem, the machine’s behaviour did not match a classical annealing model. It did not show that the chip was faster than a classical computer, or that quantum effects persisted across all 108 qubits, and the report itself said only that the device “appears” to work as a quantum processor. Such a test is only as strong as the classical models it rules out, which is part of why the next question, speed, needed a careful definition.",
      ],
    },
    {
      heading: "Defining quantum speedup, 2014",
      paras: [
        "On 13 January 2014 nine authors posted “Defining and detecting quantum speedup”, later published in Science. The team was Troels Rønnow, Zhihui Wang, Joshua Job, Sergio Boixo, Sergei Isakov, David Wecker, John Martinis, Daniel Lidar and Matthias Troyer, with addresses at ETH Zurich, USC, Google, Microsoft Research and UC Santa Barbara. They tested a D-Wave Two with up to 503 qubits on random spin-glass problems with limited precision, and compared it with simulated classical annealing and simulated quantum annealing.",
        "The paper’s lasting contribution is methodological. A single timing comparison says little: the classical code might be poorly tuned, the instances easy, and a constant factor says nothing about large problems. The authors argued that speedup should be judged by how time to solution grows with problem size against the best available classical algorithm, with the optimal anneal time found separately for each problem size.",
        "They also distinguished kinds of speedup. A “provable” speedup comes with a proof that no classical algorithm can do better, as for Grover’s search. A “strong” speedup is measured against the best classical algorithm, whether or not anyone knows it. Unqualified “quantum speedup” usually means beating the best available classical algorithm. A “potential” speedup beats a specific classical algorithm or set of algorithms, and a “limited” speedup beats a classical algorithm that corresponds to the quantum one, such as simulated annealing against quantum annealing. Labelling which kind is claimed is now routine in the field, and this vocabulary is one of the most-cited parts of the paper.",
        "The result was negative for that benchmark. Over the whole data set there was no evidence of quantum speedup; comparisons instance by instance were inconclusive. The authors stressed that this did not rule out speedup on other problem classes, and called quantum speedup “elusive”. The paper set the template for the many benchmarking studies that followed, of D-Wave machines and of gate-model devices alike.",
      ],
      worked: {
        title: "Time to solution, and why scaling matters more than a single time",
        steps: [
          "An annealer returns the right answer with some probability p per run, each run taking t_a. To be 99% sure of seeing the answer at least once you need R runs with (1 − p)^R = 0.01, so R = ln(0.01) / ln(1 − p). This is the time-to-solution idea used in such benchmarks; the numbers below are illustrative, not from any device.",
          "With t_a = 20 μs: if p = 0.5, R ≈ 6.6 and TTS ≈ 0.13 ms. If p = 0.1, R ≈ 43.7 and TTS ≈ 0.87 ms. If p = 0.01, R ≈ 458 and TTS ≈ 9.2 ms. If p = 0.001, R ≈ 4,603 and TTS ≈ 92 ms.",
          "Now compare two made-up scaling laws: quantum TTS = 10 μs × 2^(0.15N) and classical TTS = 1 ms × 2^(0.10N). At N = 20 the quantum device takes 80 μs against 4 ms, 50 times faster. At N = 100 it takes 0.33 s against 1.02 s, only about 3 times faster.",
          "The curves cross where 2^(0.05N) = 100, at N ≈ 133. At N = 200 the quantum device needs about 10,700 s (3 hours) against about 1,050 s (17.5 minutes). A small-size win says nothing about scale; only the exponents decide, which is why Rønnow and colleagues asked for scaling with optimal anneal times rather than raw timings.",
        ],
      },
    },
    {
      heading: "Error correction for annealers",
      paras: [
        "Gate-model error correction relies on measuring syndromes in the middle of a computation. An annealer cannot do that: it evolves continuously and is read out only at the end. Kristen Pudenz, Tameem Albash and Lidar asked what error correction can mean in that setting, in a paper posted on 31 July 2013 and published in Nature Communications volume 5 in 2014.",
        "Their approach, known as quantum annealing correction, combines two ideas. Each logical spin is represented by several physical qubits arranged as a repetition (bit-flip) code, so that a flipped copy can be outvoted when the answer is decoded. Extra penalty couplings tie the copies together energetically, so that disagreeing with the others costs energy during the anneal and errors are suppressed before they happen, not only corrected afterwards. The paper reported experiments using up to 344 superconducting flux qubits and a substantial improvement over the same processors without the scheme.",
        "The limits are the limits of any repetition code. It protects only against bit flips in the computational basis, not against every kind of error. It reduces the number of usable logical spins by the encoding factor. And the penalty strength has to be tuned: too weak and it does nothing, too strong and it distorts the problem. The same approach, a bit-flip code with energy penalties, reappears at much larger scale in the 2024 approximate-optimisation result.",
      ],
      worked: {
        title: "How much a three-copy repetition code helps",
        steps: [
          "As an illustration (not the exact layout of the published scheme), encode each logical spin in three physical spins and decode by majority vote. Assume each physical spin ends up wrong independently with probability p.",
          "The vote fails if two or three copies are wrong: P_fail = 3p²(1 − p) + p³.",
          "For p = 0.10: 3 × 0.01 × 0.9 + 0.001 = 0.027 + 0.001 = 0.028, down from 0.10, about 3.6 times better.",
          "For p = 0.05: 3 × 0.0025 × 0.95 + 0.000125 ≈ 0.00725, nearly 7 times better. For p = 0.02: ≈ 0.00118, about 17 times better. The code helps more the lower the raw error, the usual signature of error correction.",
          "The catch is in the assumption of independence. If one stray field flips all three copies together, the vote does not help at all. Energy penalties during the anneal are aimed partly at keeping the copies aligned, so that errors stay rare and uncorrelated enough for the vote to work.",
        ],
      },
    },
    {
      heading: "Limited speedups claimed since 2022",
      paras: [
        "After years of negative and mixed results, Lidar’s group published speedup claims with narrow, stated scopes. Bibek Pokharel and Lidar posted “Demonstration of algorithmic quantum speedup” on 15 July 2022, published in Physical Review Letters. On two 27-qubit IBM processors they ran a single-shot Bernstein-Vazirani problem, in which a hidden bit string is found from oracle queries and changes after every query, and measured how time to solution scaled with size. A speedup appeared only on ibmq_montreal, and only with dynamical decoupling switched on, so decoupling made the difference.",
        "The second returned to annealing. Humberto Munoz Bauza and Lidar posted “Scaling Advantage in Approximate Optimization with Quantum Annealing” on 14 January 2024; it was published in Physical Review Letters volume 134. Using quantum annealing correction on a D-Wave Advantage processor, they built more than 1,300 error-suppressed logical qubits on a degree-5 graph, and compared the machine with parallel tempering with isoenergetic cluster moves (PT-ICM), which they call the best classical heuristic for the task, on random 2D spin glasses with high-precision couplings. The measure was time-to-epsilon: the time to reach a state within a set fraction of the optimal energy.",
        "They report a scaling advantage for quantum annealing at an optimality gap of 1.0% or more. The claim is for approximate, not exact, optimisation, where the abstract says advantage remains elusive; it covers one problem family on one graph and depends on error suppression. USC News reported the result on 30 April 2025, and said the team planned to test denser, higher-dimensional problems.",
      ],
      table: {
        caption: "Dated milestones in Lidar’s work with quantum annealers (figures from the opened USC news and arXiv pages)",
        head: ["Date", "Hardware", "Scale", "Result as reported"],
        rows: [
          ["Oct 2011", "D-Wave processor at USC-Lockheed Martin centre", "128 qubits", "Centre opens at ISI, Marina del Rey; Lidar scientific director"],
          ["Jun 2013", "Rainier chip (108 functional qubits); later 512-qubit Vesuvius", "8-qubit test problem", "Behaviour inconsistent with classical annealing on that problem"],
          ["Jul 2013", "D-Wave flux-qubit processors", "Up to 344 qubits", "Quantum annealing correction improves on unprotected runs"],
          ["Jan 2014", "D-Wave Two", "Up to 503 qubits", "No evidence of speedup over the whole benchmark"],
          ["Jan 2024", "D-Wave Advantage", "Over 1,300 logical qubits", "Scaling advantage over PT-ICM at a gap of 1.0% or more"],
        ],
      },
    },
    {
      heading: "What the work did not show, and where the field stands",
      paras: [
        "Each line of work has a clear boundary. Decoherence-free subspaces need a symmetry in the noise, and most modern devices have largely independent noise on each qubit, so pure subspace encodings are rarely the main protection. Dynamical decoupling suppresses slow noise but cannot fix fast Markovian noise or replace error correction for long computations. Concatenation beats periodic sequences only while pulses are good enough and the bath slow enough.",
        "On the annealing side, the 2013 test showed quantum signatures on eight qubits, not a computational benefit. The 2014 study found no speedup on its benchmark. The 2022 and 2024 papers claim speedups that their own abstracts restrict to particular problems, devices and error levels. None of these papers shows that annealers can solve practically important optimisation problems faster than the best classical methods, and none of them claims to.",
        "USC’s current pages list Lidar as director of the USC Center for Quantum Information Science & Technology, and give his research interests as adiabatic quantum computation and quantum annealing, the theory and control of open quantum systems, quantum error correction, quantum algorithms, and physical implementations. Dynamical decoupling, which he helped make systematic, is now tested directly on cloud quantum computers, as his group’s 2022 survey of 60 sequences shows, and the benchmarking vocabulary of 2014 frames his group’s own later claims, which name the classical competitor and the kind of speedup.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "General condition for decoherence-free subspaces",
      year: "1998",
      description:
        "With Isaac Chuang and Birgitta Whaley, Lidar wrote decoherence in master-equation form with error generators forming a Lie algebra, and showed that states annihilated by all generators are untouched by the noise. The paper added two points that made the idea usable: such subspaces are stable under small perturbations of the noise, and universal quantum computation can be carried out inside them. It built on Zanardi and Rasetti’s 1997 noiseless codes.",
    },
    {
      title: "Concatenated, fault-tolerant dynamical decoupling",
      year: "2004",
      description:
        "With Kaveh Khodjasteh, Lidar introduced decoupling sequences built recursively, each level nesting the previous one. For bounded baths with memory, the paper showed these outperform periodic sequences, are fault-tolerant and are super-polynomially more efficient at equal pulse cost, and gave a pulse-error threshold below which each added level reduces decoherence. It gave dynamical decoupling the threshold logic of quantum error correction.",
    },
    {
      title: "A working definition of quantum speedup",
      year: "2014",
      description:
        "With Troels Rønnow, Matthias Troyer and others, Lidar argued that speedup must be judged by scaling of time to solution against the best classical algorithm, with the device tuned for each problem size, and named kinds of speedup: provable, strong, potential and limited. Applied to a D-Wave Two with up to 503 qubits, the method found no evidence of speedup on random spin glasses.",
    },
    {
      title: "Quantum annealing correction",
      year: "2013",
      description:
        "With Kristen Pudenz and Tameem Albash, Lidar adapted error correction to annealers, which cannot measure syndromes mid-computation, by combining a repetition code with energy penalties that discourage errors during the anneal. Experiments with up to 344 flux qubits showed a substantial improvement over unprotected runs. The method underlies the group’s 2024 approximate-optimisation result with over 1,300 logical qubits.",
    },
  ],
  honors: [
    { year: "1996", name: "Intel-Dean Doctoral Prize, Hebrew University of Jerusalem" },
    { year: "1997", name: "Fritz Haber Center Prize, Hebrew University of Jerusalem" },
    { year: "1997", name: "Fulbright Award" },
    { year: "1997", name: "Rothschild Foundation Postdoctoral Fellowship" },
    { year: "2001", name: "John C. Polanyi Prize in Chemistry" },
    { year: "2001", name: "Ontario Premier’s Research Excellence Award" },
    { year: "2002", name: "Canadian Institute for Advanced Research: top 20 researchers under 40 (Young Explorer Award)" },
    { year: "2003", name: "Sloan Research Fellowship" },
    { year: "2007", name: "Fellow of the American Physical Society" },
    { year: "2007", name: "Senior Member of the IEEE" },
    { year: "2008–2009", name: "Outstanding Referee, American Physical Society" },
    { year: "2012", name: "Fellow of the American Association for the Advancement of Science" },
  ],
  publications: [
    { title: "Decoherence Free Subspaces for Quantum Computation (with I. L. Chuang and K. B. Whaley)", year: "1998", venue: "Physical Review Letters 81, 2594", url: "https://arxiv.org/abs/quant-ph/9807004" },
    { title: "Fault-Tolerant Quantum Dynamical Decoupling (with K. Khodjasteh)", year: "2004", venue: "arXiv quant-ph/0408128; Physical Review Letters 95, 180501", url: "https://arxiv.org/abs/quant-ph/0408128" },
    { title: "Error corrected quantum annealing with hundreds of qubits (with K. L. Pudenz and T. Albash)", year: "2014", venue: "Nature Communications 5, 3243", url: "https://www.arxiv.org/abs/1307.8190" },
    { title: "Defining and detecting quantum speedup (with T. F. Rønnow, M. Troyer and others)", year: "2014", venue: "arXiv 1401.2910; Science (DOI 10.1126/science.1252319)", url: "https://arxiv.org/abs/1401.2910" },
    { title: "Adiabatic Quantum Computing (with T. Albash)", year: "2016", venue: "arXiv 1611.04471; Reviews of Modern Physics 90, 015002", url: "https://arxiv.org/abs/1611.04471v2" },
    { title: "Demonstration of algorithmic quantum speedup (with B. Pokharel)", year: "2022", venue: "arXiv 2207.07647; Physical Review Letters 130, 210602", url: "https://arxiv.org/abs/2207.07647" },
    { title: "Scaling Advantage in Approximate Optimization with Quantum Annealing (with H. Munoz Bauza)", year: "2024", venue: "arXiv 2401.07184; Physical Review Letters 134, 160601", url: "https://arxiv.org/abs/2401.07184" },
  ],
  legacy: [
    "Lidar’s 1998 condition gave a general test for when an encoding is immune to a given noise process, together with a proof that computation can continue inside it. Pure subspace encodings are rarely the main protection in today’s devices, because most noise is not perfectly collective, but the question the paper taught, what symmetry the dominant noise has and how to encode around it, remains a useful design question for any platform.",
    "Concatenated dynamical decoupling gave pulse sequences a systematic way to improve, with a threshold condition that mirrors the threshold theorem of error correction. His group’s 2022 survey then gave hardware users measured guidance on which sequences and spacings to use on superconducting processors.",
    "In the public debate about quantum annealing, his most visible contribution is the 2014 speedup paper, whose insistence on scaling, optimal anneal times and a named classical competitor set out a clear standard for such claims. His own group’s later claims follow that standard: each states which kind of speedup it means and against which classical method.",
    "As founding director of USC’s quantum centre since 2007 and scientific director of the USC-Lockheed Martin centre since 2011, he built a group working on both open-system theory and hands-on benchmarking of commercial quantum hardware. Co-authors on the papers above include Tameem Albash, Kristen Pudenz, Zhihui Wang, Joshua Job, Bibek Pokharel and Nic Ezzell.",
  ],
  misconceptions: [
    {
      myth: "Lidar invented decoherence-free subspaces.",
      fact: "Zanardi and Rasetti posted “Noiseless Quantum Codes” in May 1997, about a year before the Lidar, Chuang and Whaley paper. The 1998 paper gave a general algebraic condition, proved stability under perturbations and showed universal computation is possible inside the subspace.",
    },
    {
      myth: "The 2014 Science paper proved that D-Wave machines can never be faster than classical computers.",
      fact: "It found no evidence of speedup on one benchmark of random spin glasses with limited precision, using a D-Wave Two with up to 503 qubits. The authors said explicitly that this did not rule out speedup on other problem classes.",
    },
    {
      myth: "The 2024 annealing paper showed a quantum computer beating classical computers at optimisation in general.",
      fact: "The claimed scaling advantage is for approximate optimisation at an optimality gap of 1.0% or more, on random 2D spin glasses with a specific graph, against one leading classical heuristic, and relies on quantum annealing correction. Exact optimisation advantage is described as still elusive.",
    },
  ],
  faq: [
    {
      q: "What is Daniel Lidar best known for?",
      a: "Three things. In 1998, with Isaac Chuang and Birgitta Whaley, he gave a general condition for decoherence-free subspaces and showed computation is possible inside them. In 2004, with Kaveh Khodjasteh, he introduced concatenated dynamical decoupling, a recursive pulse method with a fault-tolerance threshold. And from 2011 he led the science at the USC-Lockheed Martin Quantum Computing Center, co-writing the 2014 paper that set out how to test quantum annealers for speedup.",
    },
    {
      q: "Where did Daniel Lidar study and work?",
      a: "His USC biography lists a BSc in mathematics and physics (1989), an MSc in physics (1995) and a PhD (1997), all from the Hebrew University of Jerusalem. He was a postdoctoral fellow at UC Berkeley from 1997 to 2000 and taught chemistry at the University of Toronto from 2000. He moved to USC in July 2005, became a full professor in 2010, and has been an associate of Caltech’s Institute for Quantum Information since 2009.",
    },
    {
      q: "How is dynamical decoupling different from quantum error correction?",
      a: "Error correction stores information redundantly across extra qubits, measures syndromes to find errors and fixes them, so it can handle any kind of noise below a threshold but needs many qubits and fast measurement. Dynamical decoupling uses no extra qubits: it applies timed pulses that flip the qubit so slowly varying noise cancels itself out. It cannot fix fast, memoryless noise, so in practice the two are used together, with decoupling reducing the error rate that error correction then has to deal with.",
    },
    {
      q: "What does “concatenated” mean in concatenated dynamical decoupling?",
      a: "It means the sequence is built recursively. Start with a basic decoupling cycle. Then replace each idle period inside it with a full copy of the cycle, and repeat for higher levels. Each level cancels the next order of slowly changing noise: a single echo cancels a static offset, an echo nested inside a reversed echo also cancels a linear drift, and the next level cancels quadratic drift. Khodjasteh and Lidar showed that, below a pulse-error threshold, each added level reduces decoherence.",
    },
    {
      q: "Did Lidar’s work show that D-Wave machines are quantum?",
      a: "A 2013 study from his USC team, reported by USC News, used an eight-qubit test problem on the centre’s 108-functional-qubit Rainier chip and found behaviour inconsistent with classical annealing models. That is evidence of quantum effects on that problem, not of quantum speedup. The news report itself said the device “appears” to act as a quantum processor, and later work by several groups argued about which classical models give a fair comparison.",
    },
    {
      q: "What did the 2014 paper on quantum speedup actually find?",
      a: "Testing a D-Wave Two with up to 503 qubits on random spin-glass problems with limited precision, the authors found no evidence of quantum speedup over the whole data set, and inconclusive results when comparing instance by instance. They proposed judging speedup by how time to solution scales with problem size against the best classical algorithm, with anneal times optimised for each size, and named several kinds of speedup. They said other problem classes might still show speedup.",
    },
    {
      q: "What is quantum annealing correction?",
      a: "It is an error suppression method for annealers, introduced by Pudenz, Albash and Lidar in 2013. Each logical spin is spread across several physical qubits as a bit-flip repetition code, and penalty couplings make it energetically costly for the copies to disagree during the anneal. At readout, a majority vote decodes each logical spin. Their first experiments used up to 344 flux qubits, and the same idea produced over 1,300 logical qubits on a D-Wave Advantage in the 2024 study.",
    },
    {
      q: "Has Lidar’s group claimed a quantum speedup?",
      a: "Yes, with narrow, stated scopes. A 2022 paper with Bibek Pokharel reported a scaling speedup for a single-shot Bernstein-Vazirani problem on one of two 27-qubit IBM processors, and only with dynamical decoupling. A 2024 paper with Humberto Munoz Bauza reported a scaling advantage for quantum annealing over the classical heuristic PT-ICM in approximate optimisation at gaps of 1.0% or more, on 2D spin glasses. Neither claims exact optimisation or general-purpose advantage.",
    },
  ],
  famousQuote: {
    text: "This opens new avenues for quantum algorithms in optimization tasks where near-optimal solutions are sufficient.",
    source: "Daniel Lidar, quoted by USC News (Will Kwong), 30 April 2025, on the Physical Review Letters paper on approximate optimisation with quantum annealing",
  },
  related: [
    { label: "Decoherence", href: "/dictionary/decoherence" },
    { label: "Dynamical decoupling", href: "/dictionary/dynamical-decoupling" },
    { label: "Non-Markovian noise", href: "/dictionary/non-markovian-noise" },
    { label: "Lindblad master equation", href: "/dictionary/lindblad-master-equation" },
    { label: "Quantum annealing", href: "/algorithms/quantum-annealing" },
    { label: "Adiabatic quantum computing", href: "/learn/adiabatic-quantum-computing" },
    { label: "Kinds of quantum speedup", href: "/learn/kinds-of-quantum-speedup" },
    { label: "D-Wave", href: "/companies/d-wave" },
    { label: "Quantum annealing lab", href: "/quantum-annealing-lab" },
    { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
  ],
  relatedPeople: ["isaac-chuang", "seth-lloyd", "john-martinis", "edward-farhi", "wojciech-zurek", "emanuel-knill"],
  reviewed: "December 2026",
  sources: [
    { title: "Daniel A. Lidar, USC Dornsife Department of Chemistry faculty page", url: "https://dornsife.usc.edu/chemistry/faculty/daniel-a-lidar/", note: "Current title (Viterbi Professorship in Engineering), departments, degrees with years from the Hebrew University, speciality and research interests." },
    { title: "Daniel Lidar, USC Dornsife profile and biography", url: "https://dornsife.usc.edu/profile/daniel-lidar/", note: "Full appointment history (Berkeley, Toronto, USC, Caltech), degree subjects, honours with years, centre directorship from 2007 and the July 2005 move to USC." },
    { title: "Decoherence Free Subspaces for Quantum Computation (arXiv quant-ph/9807004)", url: "https://arxiv.org/abs/quant-ph/9807004", note: "Authors, posting date of 1 July 1998, abstract (semigroup model, annihilation condition, stability, universal computation) and Physical Review Letters DOI." },
    { title: "Noiseless Quantum Codes, Zanardi and Rasetti (arXiv quant-ph/9705044)", url: "https://arxiv.org/abs/quant-ph/9705044", note: "Checked the May 1997 posting date and the abstract’s collective-coupling setting, for the history of decoherence-free subspaces." },
    { title: "Dynamical suppression of decoherence in two-state quantum systems, Viola and Lloyd (arXiv quant-ph/9803057)", url: "https://arxiv.org/abs/quant-ph/9803057", note: "Checked the 20 March 1998 posting and the bang-bang control idea and its limits, for the background to dynamical decoupling." },
    { title: "Fault-Tolerant Quantum Dynamical Decoupling (arXiv quant-ph/0408128)", url: "https://arxiv.org/abs/quant-ph/0408128", note: "Authors Khodjasteh and Lidar, posting date of 20 August 2004, abstract claims (concatenation, super-polynomial efficiency, pulse-noise threshold) and PRL DOI." },
    { title: "USC Viterbi news: operational quantum computing centre, 29 October 2011", url: "https://viterbi.usc.edu/news/news/2011/operational-quantum-computing334119.htm", note: "Founding of the USC-Lockheed Martin Quantum Computing Center at ISI in Marina del Rey, the 128-qubit processor bought by Lockheed Martin, and Lidar’s role as scientific director." },
    { title: "USC News: large-scale quantum chip validated, 28 June 2013", url: "https://today.usc.edu/large-scale-quantum-chip-validated/", note: "Eight-qubit test, Rainier chip with 108 functional qubits, upgrade to 512-qubit Vesuvius, Lidar’s quoted words and the hedged wording." },
    { title: "Error corrected quantum annealing with hundreds of qubits (arXiv 1307.8190)", url: "https://www.arxiv.org/abs/1307.8190", note: "Authors, 31 July 2013 posting, up to 344 flux qubits, reported improvement, and the Nature Communications 5, 3243 reference." },
    { title: "Defining and detecting quantum speedup (arXiv 1401.2910)", url: "https://arxiv.org/abs/1401.2910", note: "Full author list, 13 January 2014 posting, D-Wave Two with up to 503 qubits, the negative result and its limits, and the Science DOI; we also read the full text via the arXiv PDF for the speedup definitions, optimal anneal times and author addresses." },
    { title: "Adiabatic Quantum Computing, Albash and Lidar (arXiv 1611.04471)", url: "https://arxiv.org/abs/1611.04471v2", note: "Authors, posting dates (November 2016, revised February 2018) and the Reviews of Modern Physics DOI; scope taken from the abstract on the arXiv listing." },
    { title: "Dynamical decoupling for superconducting qubits: a performance survey (arXiv 2207.03670)", url: "https://web3.arxiv.org/abs/2207.03670v2", note: "Posting date, 60 sequences from 10 families on three IBM devices, and findings on UR, QDD, CPMG, XY4 and pulse spacing; the page named only the submitter, Nic Ezzell." },
    { title: "Demonstration of algorithmic quantum speedup (arXiv 2207.07647)", url: "https://arxiv.org/abs/2207.07647", note: "Authors Pokharel and Lidar, 15 July 2022 posting, two 27-qubit IBM processors, speedup on ibmq_montreal only and only with dynamical decoupling, and PRL DOI." },
    { title: "Scaling Advantage in Approximate Optimization with Quantum Annealing (arXiv 2401.07184)", url: "https://arxiv.org/abs/2401.07184", note: "Authors, 14 January 2024 posting, over 1,300 logical qubits on D-Wave Advantage, PT-ICM comparison, 1.0% optimality gap and stated limits, PRL 134, 160601." },
    { title: "USC News: quantum computer outperforms supercomputers in approximate optimization tasks, 30 April 2025", url: "https://today.usc.edu/quantum-computer-outperforms-supercomputers-in-approximate-optimization/", note: "Date of the news report, Lidar’s current titles and schools, the exact wording of the quotation used here, and the caveats on scope and planned follow-up work." },
  ],
};
