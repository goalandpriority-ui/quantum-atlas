import type { Person } from "../people";

export const person: Person = {
  slug: "lucien-hardy",
  name: "Lucien Hardy",
  nationality: "Not stated in the sources we opened (career in England, Ireland, Austria, Italy and Canada)",
  field: "Theoretical physics: quantum foundations, quantum nonlocality, reconstructions of quantum theory, operational approaches to quantum gravity",
  affiliations: [
    "Perimeter Institute for Theoretical Physics, Waterloo, Canada (Research Faculty, quantum foundations)",
    "University of Oxford (Royal Society University Research Fellow, 1997–2002)",
    "La Sapienza University, Rome (postdoctoral researcher, 1996–1997)",
    "University of Durham, Mathematical Sciences Department (PhD 1992; Lecturer, 1994–1996)",
    "University of Innsbruck (Royal Society postdoctoral fellow, 1993–1994)",
    "Maynooth College, National University of Ireland (Lecturer in Mathematical Physics, 1992–1993)",
  ],
  era: "foundations",
  shortBio:
    "Perimeter Institute physicist who found a proof of quantum nonlocality without inequalities (Hardy’s paradox) and rebuilt quantum theory from five physical axioms.",
  whyTheyMatter:
    "Hardy gave two results that changed how people teach and question quantum theory. In 1992 and 1993 he showed that entangled particles can contradict local realism through a short chain of yes-or-no statements, with no inequality to evaluate, and that this works for almost every entangled state of two particles. In 2001 he asked why quantum theory has the mathematical shape it has, and derived its structure from five stated assumptions about probabilities and systems. Both lines of work are now standard reference points: Hardy’s paradox in lectures and photon experiments on nonlocality, and his axioms as the starting point for a whole field of quantum reconstructions. He now applies the same operational style to quantum gravity.",
  life: [
    { year: "1989", event: "First proposes that human beings, rather than random number generators, could choose the measurement settings in a Bell experiment; his Perimeter Institute profile lists this idea under 1989, 2015 and 2017." },
    { year: "1992", event: "Completes a PhD at Durham University, supervised by Professor Euan J. Squires." },
    { year: "1992", event: "On 18 May, Physical Review Letters publishes his paper on quantum mechanics, local realistic theories and Lorentz-invariant realistic theories, written at Durham’s Department of Mathematical Sciences. It contains the thought experiment now called Hardy’s paradox." },
    { year: "1992", event: "Becomes Lecturer in Mathematical Physics at Maynooth College, the National University of Ireland, a post he holds until 1993." },
    { year: "1993", event: "On 13 September, Physical Review Letters publishes his proof that nonlocality without inequalities holds for almost all entangled states of two particles, the singlet and other maximally entangled states being the exceptions. The paper gives his address as St Patrick’s College, Maynooth." },
    { year: "1993", event: "Moves to the University of Innsbruck as a Royal Society postdoctoral fellow (1993–1994)." },
    { year: "1994", event: "Returns to Durham as Lecturer in the Mathematical Sciences Department (1994–1996)." },
    { year: "1996", event: "Joins La Sapienza University in Rome as a postdoctoral researcher (1996–1997)." },
    { year: "1997", event: "With D. Boschi, S. Branca and F. De Martini in Rome, publishes a “ladder” version of nonlocality without inequalities together with an experiment on polarisation-entangled photons (Physical Review Letters, 13 October 1997)." },
    { year: "1997", event: "Co-authors, with Boschi, Branca, De Martini and Sandu Popescu, a report of an optical experiment that teleports an unknown pure polarisation state, posted to arXiv on 2 October 1997." },
    { year: "1997", event: "Takes up a Royal Society University Research Fellowship at the University of Oxford, which runs to 2002." },
    { year: "2001", event: "Posts “Quantum Theory From Five Reasonable Axioms” to arXiv on 3 January, from the Centre for Quantum Computation at Oxford’s Clarendon Laboratory." },
    { year: "2005", event: "On 29 September posts the causaloid framework, a probability calculus without a fixed causal structure, proposed as a route to quantum gravity." },
    { year: "2011", event: "Posts “Reformulating and Reconstructing Quantum Theory” (April 2011), restating quantum theory as two axioms in an operator tensor form and deriving it from five operational postulates." },
    { year: "2017", event: "On 12 May proposes a Bell experiment over about 100 km in which 100 people at each end, wearing EEG headsets, switch the measurement settings." },
    { year: "2019", event: "Receives the first of two John Templeton Foundation grants for the Quantum Information Structure of Spacetime (QISS) project, 2019–2022, followed by a second for 2022–2025; an NSERC Discovery Grant follows in 2020." },
  ],
  story: [
    {
      heading: "Durham and a first paper",
      paras: [
        "Lucien Hardy’s Perimeter Institute profile gives his doctorate as a PhD from Durham University in 1992, supervised by Professor Euan J. Squires. The profile lists no earlier degree, and none of the pages we opened gives his year or place of birth, so this profile leaves those out rather than guess.",
        "The paper that made his name was written while he was still at Durham. Physical Review Letters received it on 22 January 1992 and published it on 18 May 1992, with his address given as the Department of Mathematical Sciences, University of Durham. Its title, “Quantum mechanics, local realistic theories, and Lorentz-invariant realistic theories”, describes two separate aims. The first was a new form of Bell’s theorem for two particles that does not use an inequality. The second was a sharper claim: if a realistic theory also insists that the “elements of reality” attached to Lorentz-invariant quantities are themselves the same for every inertial observer, that theory contradicts quantum mechanics.",
        "The first aim is the part that most readers now know as Hardy’s paradox. Bell’s original argument and its 1969 refinement by Clauser, Horne, Shimony and Holt compare an average over many runs with a numerical bound. Hardy found a set-up where a contradiction appears in a single kind of event: a particular pair of detector clicks that local realism says can never happen, but that quantum mechanics says happens a definite fraction of the time. That made the logic of nonlocality something a student could follow line by line.",
        "The second aim, about Lorentz invariance, mattered to people working on realistic interpretations such as pilot-wave theory. It showed that any theory giving particles definite properties must pick out a preferred frame of reference somewhere in its hidden machinery, even if the predictions it makes do not reveal that frame. This is a statement about interpretations, not about experiments, and it is the part of the paper that later experimental groups rarely mention.",
        "Hardy himself has been careful about the word paradox. In a 2024 Perimeter Institute news story about his 25 years at the institute, he is reported as saying that his eponymous paradox is not really a paradox, but a sign that we are “not thinking about the situation right”. That reading runs through this profile: the paradox is a contradiction between quantum predictions and one family of intuitive pictures, and quantum theory itself stays consistent.",
      ],
    },
    {
      heading: "A decade of short posts across Europe",
      paras: [
        "Between his doctorate and his move to Canada, Hardy held six posts in five places. His Perimeter profile lists them in order, and the table below reproduces those dates. Several of the moves line up with specific papers, which is why the career and the physics are hard to separate.",
        "At Maynooth in Ireland he wrote the second of his two nonlocality papers. Physical Review Letters received it on 21 April 1993, while he was Lecturer in Mathematical Physics there, and published it on 13 September 1993. A Royal Society postdoctoral fellowship then took him to the University of Innsbruck in Austria for a year, followed by a lectureship back in Durham’s Mathematical Sciences Department from 1994 to 1996.",
        "The year at La Sapienza in Rome, 1996–1997, put him in an experimental optics group for the first time. The profile notes that he collaborated on a quantum teleportation experiment there, and two Rome papers from 1997 carry his name next to those of Francesco De Martini and his group. One was a ladder version of his nonlocality proof with an experiment; the other was the teleportation experiment, written with Sandu Popescu as well.",
        "From 1997 to 2002 he held a Royal Society University Research Fellowship at Oxford. His 2001 paper on the five axioms gives his address as the Centre for Quantum Computation at the Clarendon Laboratory. A Perimeter Institute news story by Colin Hunter recalls that he was in Oxford’s physics department with no plan to leave when the institute’s first director, Howard Burton, began leaving him voicemails, and that Michele Mosca, a Canadian mathematician then working with Hardy at Oxford, handed him a plane ticket to visit Waterloo. The story describes him as a Perimeter faculty member for 25 years, but neither it nor the profile gives the exact year he started, so we do not state one.",
      ],
      table: {
        caption: "Positions listed on Lucien Hardy’s Perimeter Institute profile (December 2026)",
        head: ["Years", "Position", "Institution"],
        rows: [
          ["1992–1993", "Lecturer in Mathematical Physics", "Maynooth College, National University of Ireland"],
          ["1993–1994", "Royal Society postdoctoral fellow", "University of Innsbruck"],
          ["1994–1996", "Lecturer, Mathematical Sciences Department", "University of Durham"],
          ["1996–1997", "Postdoctoral researcher", "La Sapienza University, Rome"],
          ["1997–2002", "Royal Society University Research Fellow", "University of Oxford"],
          ["Current", "Research Faculty, quantum foundations", "Perimeter Institute for Theoretical Physics"],
        ],
      },
    },
    {
      heading: "What Bell’s theorem asks, and what Hardy changed",
      paras: [
        "To see why Hardy’s 1992 idea was useful, start with the question Bell answered. Two particles are prepared together and sent to two distant labs, usually called Alice and Bob. Each lab picks one of two measurements and records one of two outcomes. A local realistic theory says that each particle carries a hidden list of answers to every measurement it might face, fixed at the source, and that Alice’s choice cannot change Bob’s answer.",
        "Bell showed that such hidden lists put limits on the statistics. In the CHSH form, each lab’s outcomes are written as +1 or −1 and four correlations are combined into one number S. Any local realistic model gives S between −2 and +2. Quantum mechanics, with a maximally entangled pair and well-chosen angles, gives S = 2√2, about 2.83. An experiment that measures S above 2 by enough standard deviations rules out local realism, provided its loopholes are closed.",
        "The catch for a learner is that the argument is statistical from the start. No single event is forbidden by local realism. One has to collect four sets of averages and then do arithmetic. Hardy found that a less symmetric state lets you replace the averages with a short chain of statements of the form “whenever this happens, that never happens”. Three of the statements say certain joint outcomes have probability zero. The fourth says one particular joint outcome has a probability greater than zero. Local hidden lists cannot satisfy all four at once, as the next sections show step by step.",
        "This kind of proof is called nonlocality without inequalities. Greenberger, Horne and Zeilinger had already found a version for three or more particles, now known as the GHZ argument. Hardy’s contribution was to get the same all-or-nothing flavour with only two particles, which is the case most experiments use. The price is that the contradiction is carried by an event that happens only a small fraction of the time, a few per cent to nine per cent depending on the state, instead of every time as in GHZ.",
      ],
      worked: {
        title: "The local bound and the quantum value in CHSH, for comparison",
        steps: [
          "Each lab has two settings. Write Alice’s hidden answers as a and a′, Bob’s as b and b′, each equal to +1 or −1.",
          "Form S = ab + ab′ + a′b − a′b′ = a(b + b′) + a′(b − b′).",
          "Since b and b′ are each ±1, one of (b + b′) and (b − b′) is 0 and the other is ±2. So for every hidden list, S is +2 or −2, and any average of such lists lies between −2 and +2.",
          "For a maximally entangled pair measured at angles 0° and 45° (Alice) and 22.5° and 67.5° (Bob), quantum mechanics gives each correlation as ±cos 45° = ±0.707, arranged so that S = 4 × 0.707 = 2.83, which is 2√2.",
          "The gap between 2 and 2.83 is the whole effect in CHSH. In Hardy’s version, as the next sections show, the effect is a probability that local realism forces to be exactly 0 but quantum mechanics makes up to about 0.09.",
        ],
      },
    },
    {
      heading: "The 1992 thought experiment: two interferometers that touch",
      paras: [
        "Hardy’s original set-up used an electron and a positron, each sent through its own Mach–Zehnder interferometer. A Mach–Zehnder interferometer splits a particle at a first beam splitter into two paths, recombines them at a second beam splitter, and sends it to one of two detectors. If nothing disturbs the paths, the two routes interfere so that the particle always reaches one detector, called the bright port. The other detector, the dark port, never clicks.",
        "The two interferometers are placed so that one arm of each, the inner arm, crosses the other’s inner arm at a single point. If the electron and the positron are both in their inner arms at the same time, they meet and annihilate. That gives each interferometer a way to sense the other particle. If the positron is in its inner arm, it blocks the electron’s inner path, the electron’s interference is spoiled, and the electron can now reach its dark port. So a click at the electron’s dark port tells you the positron was in its inner arm, even though the electron never touched it. Lundeen and Steinberg, who tested the idea in 2008, describe this as an interaction-free measurement.",
        "Now look for the event where both dark ports click. By the reasoning above, the electron’s dark click says the positron was in its inner arm, and the positron’s dark click says the electron was in its inner arm. If both statements described real positions fixed before the measurement, both particles were in the inner arms together, and they should have annihilated. Yet quantum mechanics predicts that both dark ports do click, a definite fraction of the time, and experiments see it.",
        "The worked example below computes that fraction with 50:50 beam splitters. The answer is one run in sixteen. It also gives the annihilation probability, one in four, which is the fraction of pairs that never reach any detector. Nothing in the calculation is exotic: it is the same amplitude bookkeeping a first course uses for a single photon in an interferometer, applied to two particles at once with one joint path removed.",
      ],
      worked: {
        title: "How often both dark ports click in Hardy’s two-interferometer set-up",
        steps: [
          "At each first beam splitter a particle goes to the inner arm I or the outer arm O with amplitude 1/√2 each. For the pair, the four joint paths II, IO, OI and OO each have amplitude 1/2.",
          "Annihilation removes the II path. The probability of that is (1/2)² = 1/4, so a quarter of pairs disappear and the remaining state is (IO + OI + OO)/2, not yet normalised.",
          "Choose the second beam splitter so that a lone particle always reaches the bright port: the outer arm sends amplitude +1/√2 to the dark port and the inner arm sends −1/√2. With no partner, the two routes give (1/√2)(+1/√2) + (1/√2)(−1/√2) = 0 at the dark port, as required.",
          "Amplitude for both dark ports: path IO gives (1/2) × (−1/√2) × (+1/√2) = −1/4; path OI also gives −1/4; path OO gives (1/2) × (+1/√2) × (+1/√2) = +1/4.",
          "Add them: −1/4 − 1/4 + 1/4 = −1/4. Square it: (1/4)² = 1/16 = 0.0625.",
          "So about 6.25% of all pairs sent in produce the double dark click that the “both were in the inner arms” reasoning says is impossible. A numerical check of these sums in Python gives 0.0625 for the double dark click and 0.25 for annihilation.",
        ],
      },
    },
    {
      heading: "The logic of the paradox, one statement at a time",
      paras: [
        "The interferometer story is vivid, but the logic is cleaner when written as four probability statements. Each lab can make one of two measurements, called here Z and X, and each measurement has outcome 0 or 1 (or + and −). Hardy’s construction arranges the state and settings so that three joint outcomes are impossible and one is possible.",
        "Statement one: if Alice gets a particular result on X, Bob always gets 1 on Z. Statement two: if Bob gets the matching result on X, Alice always gets 1 on Z. Statement three: Alice and Bob never both get 1 on Z. Statement four: sometimes both Alice and Bob get the special result on X.",
        "Suppose each particle carries a hidden list of answers for both measurements, fixed at the source, and Alice’s choice cannot alter Bob’s list. Take a run where both X results are the special ones. By statement one, Bob’s list must say 1 for Z. By statement two, Alice’s list must say 1 for Z. But statement three says the lists never both say 1 for Z. So statement four must have probability zero. Quantum mechanics says it does not. One clear event, seen often enough, rules out every local hidden-list model.",
        "In the interferometer language, the Z question is “which arm?” and the X question is “which output port?” The double dark click is the special X event; the impossible Z event is both particles in their inner arms. The worked example in the next section uses a simple two-qubit state that satisfies all four statements exactly, so the reader can check each one with nothing more than inner products.",
        "Two features are worth noticing. First, none of the four statements alone is strange; the strangeness is entirely in combining counterfactual answers, results for measurements that were not made on that run. Second, the argument needs every zero to be exactly zero. A real experiment never measures an exact zero, which is why later tests, including the 1997 Rome experiment, still end by comparing a measured number with a bound. The bound has a simple form: local realism requires the probability of statement four to be no larger than the sum of the small probabilities measured for statements one to three. This is sometimes called a Hardy-type inequality.",
      ],
    },
    {
      heading: "1993: almost every entangled state will do",
      paras: [
        "In the 1992 paper the contradiction came from one particular arrangement. The 1993 paper, written at Maynooth, made it general. Its abstract states that nonlocality can be shown without inequalities for almost all entangled states of two particles, and that the exceptions are the maximally entangled states, such as the singlet. It also notes that the measurement directions needed have a particularly simple relation to the entangled state.",
        "The exception surprises people at first, because maximally entangled states give the largest CHSH violation. The reason is symmetry. In a maximally entangled state every local measurement outcome is equally likely and the correlations look the same in every basis, so you cannot arrange three exact zeros and one non-zero probability at the same time. Hardy’s argument needs an imbalance in the state, and a state with any amount of entanglement short of the maximum supplies it.",
        "How large can the special probability be? For two qubits the best value, over all states and all choices of measurement, is (5√5 − 11)/2, about 0.0902, or roughly 9% of runs. We checked this number by a numerical search over measurement angles in which the state was fixed by the three zero conditions; the search converged to 0.090170, matching the closed form. The value also equals the fifth power of 0.618, the reciprocal of the golden ratio. The table compares it with the two concrete examples in this profile.",
      ],
      worked: {
        title: "Checking all four Hardy statements for the state (|00⟩ + |01⟩ + |10⟩)/√3",
        steps: [
          "Take the two-qubit state ψ = (|00⟩ + |01⟩ + |10⟩)/√3. Each of the three terms has amplitude 1/√3, so each has probability 1/3, and |11⟩ is missing.",
          "Statement three: P(Alice Z = 1 and Bob Z = 1) = |⟨11|ψ⟩|² = 0, because ψ has no |11⟩ term.",
          "Statement one: use the X basis |±⟩ = (|0⟩ ± |1⟩)/√2. The parts of ψ with Bob in |0⟩ are (|00⟩ + |10⟩)/√3, so Alice’s part there is (|0⟩ + |1⟩)/√3. Its overlap with |−⟩ is (1 − 1)/√6 = 0. So P(Alice X = −, Bob Z = 0) = 0: whenever Alice sees −, Bob’s Z must be 1.",
          "Statement two: by the same symmetry the parts with Alice in |0⟩ are (|00⟩ + |01⟩)/√3, and Bob’s part (|0⟩ + |1⟩) has zero overlap with |−⟩. So whenever Bob sees −, Alice’s Z must be 1.",
          "Statement four: ⟨−−| = (⟨00| − ⟨01| − ⟨10| + ⟨11|)/2. Its overlap with ψ is (1 − 1 − 1 + 0)/(2√3) = −1/(2√3). Squaring gives 1/12, about 0.0833.",
          "So in 1 run in 12 both labs see −. Local hidden lists would then force both Z answers to be 1, which statement three forbids. A short Python check of all four numbers gives 0, 0, 0 and 0.08333.",
        ],
      },
      table: {
        caption: "Probability of the special event in three Hardy-type arguments (computed for this profile; local realism requires 0 in each case)",
        head: ["Set-up", "Probability of the special event", "As a percentage"],
        rows: [
          ["Two Mach–Zehnder interferometers with 50:50 beam splitters (1992 thought experiment)", "1/16", "6.25%"],
          ["State (|00⟩ + |01⟩ + |10⟩)/√3 with Z and X measurements", "1/12", "8.33%"],
          ["Best two-qubit state and settings", "(5√5 − 11)/2 ≈ 0.0902", "9.02%"],
          ["Any maximally entangled state, such as the singlet", "No Hardy argument exists", "Not applicable"],
        ],
      },
    },
    {
      heading: "What the paradox does not show",
      paras: [
        "Hardy’s argument is often presented as stronger than it is, so it helps to list its limits plainly. It does not show that quantum mechanics is inconsistent, and it does not show that anything travels faster than light. It shows that one class of models, those in which each particle carries pre-set answers and distant choices cannot affect them, disagrees with quantum predictions. No signal can be sent using the double dark click, because each lab’s own statistics are unchanged by what the other lab does.",
        "It also does not escape the practical problems of Bell tests. The logical version needs three probabilities to be exactly zero. In the laboratory they are small but non-zero, so the claim becomes an inequality comparing the measured special probability with the sum of the measured leaks. The Rome group said this directly in the abstract of its 1997 paper: the results violate locality, but the efficiency loophole, the fact that many photons are never detected, was not addressed. Closing such loopholes took the community until 2015, and was done with CHSH-type tests rather than Hardy-type ones.",
        "A further limit is efficiency in a statistical sense. Because the special event occurs in at most about 9% of two-qubit runs, a Hardy test gathers evidence more slowly than a well-designed CHSH test using the same source. Hardy’s argument is valued mainly for clarity, not because it is the most practical test.",
        "Finally, the Lorentz-invariance half of the 1992 paper is a no-go result about a type of theory, not a measurable prediction. It constrains realistic interpretations such as pilot-wave theory by showing that they need a preferred frame, but no experiment can confirm or refute it on its own terms, because those interpretations are built to give the same predictions as standard quantum mechanics. Readers should keep the two halves of the paper separate when they meet claims that an experiment has “tested Hardy’s theorem”.",
      ],
    },
    {
      heading: "Rome, 1996–1997: a ladder of settings and a teleportation experiment",
      paras: [
        "Hardy’s year at La Sapienza produced two experimental papers with the optics group of Francesco De Martini, with D. Boschi and S. Branca as the other authors. Working with an experimental group gave his theoretical ideas a direct test, using pairs of photons entangled in polarisation rather than the electron and positron of the 1992 thought experiment.",
        "The first, received by Physical Review Letters on 27 May 1997 and published on 13 October 1997, was titled “Ladder Proof of Nonlocality without Inequalities: Theoretical and Experimental Results”. The idea was to give each lab more than two settings, arranged like rungs of a ladder, so that the chain of “whenever this, then that” statements becomes longer. Each extra rung lets the argument cover a larger share of the photon pairs, so a bigger fraction of runs is involved in the contradiction. The abstract reports an experiment with a tunable source of polarisation-entangled photons and states that the results violate locality, while noting openly that the efficiency loophole was not addressed.",
        "The second was a teleportation experiment, posted to arXiv on 2 October 1997 with Sandu Popescu as an additional author. Teleportation, proposed by Bennett and co-workers in 1993, moves an unknown quantum state from one place to another by using a shared entangled pair and sending two classical bits. The Rome paper reports teleporting both a linearly polarised and an elliptically polarised state of light, says the scheme reproduces all the nonlocal features of the original protocol up to a local operation, and argues that the results cannot be explained by a classical channel alone. The Innsbruck group of Anton Zeilinger reported a photon teleportation experiment in the same year with a different design, and the two experiments are often cited together.",
        "For Hardy the Rome period is a bridge. It shows a theorist who cared whether his arguments could be carried out with real sources and detectors, which reappears two decades later in his proposals to put human choices into Bell experiments.",
      ],
    },
    {
      heading: "Testing the paradox with photons: 2004–2009",
      paras: [
        "The original electron–positron version is not practical, because the particles would have to annihilate with certainty where the arms cross. Two later photon experiments found ways round this. William Irvine, Juan Hodelin, Christoph Simon and Dirk Bouwmeester posted “Realisation of Hardy’s Thought Experiment” on 20 October 2004; it appeared in Physical Review Letters with DOI 10.1103/PhysRevLett.95.030401. They used a pair of Mach–Zehnder interferometers that interact through photon bunching at a beam splitter, which plays the part of annihilation, and their abstract describes the contradiction as relying on non-maximally entangled position states, just as Hardy’s 1993 result requires.",
        "Jeff Lundeen and Aephraim Steinberg at the University of Toronto took a different step. Instead of only confirming the double dark click, they asked where the photons were on the runs that produced it, using weak measurements. A weak measurement disturbs the system so little that the final result is almost unchanged, at the cost of needing many runs to read a small pointer shift. Their source was a 405 nm diode laser pumping a 4 mm BBO crystal to make 810 nm photon pairs, and a two-photon switch based on quantum interference removed pairs that were both in the inner arms. The arXiv version is dated 23 October 2008 and the paper appeared in Physical Review Letters volume 102 (article 020404) in January 2009.",
        "Their numbers, in the table below, are the most direct look inside Hardy’s paradox so far. The single-arm occupations agree with the interaction-free reasoning: each photon was in its inner arm about 92–93% of the time. The joint occupation of both inner arms is only about a quarter. And the occupation of both outer arms comes out negative, about −0.76. Weak values are not ordinary probabilities and can be negative, and the authors argue that this negative value is what keeps the sum rules consistent and resolves the paradox: classical logic would require the two mixed occupations to add to at most one, but here they add to about 1.36.",
        "These experiments do not add new loophole-free tests of local realism. Their value is conceptual: they show that the separate statements in Hardy’s chain can each be checked on the same set of post-selected runs, and that the apparent contradiction is absorbed by a quantity that classical probability does not allow.",
      ],
      table: {
        caption: "Weak values measured by Lundeen and Steinberg (arXiv October 2008; Physical Review Letters, January 2009), with the ideal values for Hardy’s set-up",
        head: ["Quantity", "Measured", "Ideal"],
        rows: [
          ["Electron-photon in inner arm, N(IE)", "0.926 ± 0.015", "1"],
          ["Positron-photon in inner arm, N(IP)", "0.924 ± 0.024", "1"],
          ["Both inner, N(IE & IP)", "0.245 ± 0.068", "0"],
          ["Electron inner, positron outer, N(IE & OP)", "0.641 ± 0.083", "1"],
          ["Electron outer, positron inner, N(OE & IP)", "0.719 ± 0.074", "1"],
          ["Both outer, N(OE & OP)", "−0.759 ± 0.083", "−1"],
        ],
      },
    },
    {
      heading: "Why rebuild quantum theory? The 2001 five axioms",
      paras: [
        "Standard textbooks begin quantum theory with mathematics: states are vectors in a complex Hilbert space, observables are Hermitian operators, and probabilities come from the trace rule. These rules work, but they do not explain themselves. Why complex numbers? Why squares of amplitudes? Special relativity, by contrast, is usually taught from two physical principles, the relativity principle and the constancy of the speed of light, from which the mathematics follows.",
        "In “Quantum Theory From Five Reasonable Axioms”, posted on 3 January 2001 from Oxford, Hardy tried to do for quantum theory what those two principles do for relativity. His axioms are stated in terms of two numbers. N is the dimension: the largest number of states that can be told apart with certainty in a single measurement. K is the number of degrees of freedom: the smallest number of probabilities you must measure to pin down a state. A classical bit has N = 2; a qubit also has N = 2. The difference between them is in K.",
        "The five axioms, in the paper’s own names, are Probabilities, Simplicity, Subspaces, Composite systems and Continuity. Probabilities says relative frequencies settle down to fixed values. Simplicity says K is a function of N and takes the smallest value consistent with the other axioms. Subspaces says a system confined to an M-dimensional part of its state space behaves like a system of dimension M. Composite systems says that for two subsystems A and B, N = N_A N_B and K = K_A K_B. Continuity says there is a continuous reversible transformation between any two pure states.",
        "The paper’s abstract stresses a key point. The first four axioms are obeyed by classical probability theory as well as quantum theory. Only the fifth, continuity, separates them. Drop it, or just drop the word “continuous”, and the same derivation gives classical probability. Keep it, and you get the familiar quantum rules, complex numbers and the trace formula included. In this framing classical and quantum theory are two answers to one set of questions, and the difference between them can be stated in a single sentence about how pure states connect.",
      ],
    },
    {
      heading: "Counting degrees of freedom: why K = N²",
      paras: [
        "The heart of the 2001 argument is a counting rule. Hardy shows that the axioms force K = N^r for some positive whole number r. With r = 1, K = N: a classical system with N possible outcomes is fixed by N probabilities. With r = 2, K = N²: a quantum system of dimension N needs N² numbers, which is exactly the number of real parameters in an N × N density matrix when normalisation is counted. Simplicity pushes r as low as possible; continuity rules out r = 1; so r = 2.",
        "The composite systems axiom does a lot of quiet work here. K = K_A K_B says that the state of a pair can be found from joint statistics of local measurements, without any genuinely global measurement. This property is now often called tomographic locality, and it is what rules out quantum theory over the real numbers. Real Hilbert spaces have too many degrees of freedom for composite systems: the count for the whole exceeds the product of the counts for the parts. Quaternionic Hilbert spaces have too few. Only complex numbers make the product rule hold exactly, as the worked example shows.",
        "Continuity explains the other big difference. A classical bit has only two pure states, 0 and 1, and nothing in between that is also pure. A qubit has a whole sphere of pure states, the surface of the Bloch sphere, and you can rotate any one into any other along a smooth path. The paper notes that a classical system with finite N has only N pure states, so no continuous path of pure states joins them. That is the content of Hardy’s fifth axiom in everyday terms: reversible change happens smoothly in quantum theory and in jumps in classical theory.",
        "Hardy’s list is not the only possible one, and he did not claim it was. The 2001 paper treats finite-dimensional systems and builds in the simplicity assumption, which some later authors regarded as less physical than the others. Those criticisms drove the next wave of reconstructions.",
      ],
      worked: {
        title: "Why composite systems pick out complex numbers",
        steps: [
          "For a system of dimension N, count the real parameters in its density matrix, including normalisation. Complex quantum theory: K = N². Real quantum theory (only real amplitudes): K = N(N + 1)/2. Quaternionic quantum theory: K = N(2N − 1). Classical probability: K = N.",
          "Single system, N = 2. Complex: 2² = 4. Real: 2 × 3/2 = 3. Quaternionic: 2 × 3 = 6. Classical: 2.",
          "Pair of such systems, N = 2 × 2 = 4. Complex: 4² = 16. Real: 4 × 5/2 = 10. Quaternionic: 4 × 7 = 28. Classical: 4.",
          "Product of the single-system counts, K_A × K_B. Complex: 4 × 4 = 16. Real: 3 × 3 = 9. Quaternionic: 6 × 6 = 36. Classical: 2 × 2 = 4.",
          "Compare. Complex: 16 = 16, so the axiom K = K_A K_B holds. Real: 10 is more than 9, so one parameter of the pair cannot be found from local measurements. Quaternionic: 28 is less than 36, so local statistics over-determine the pair. Classical: 4 = 4 also holds, which is why the composite axiom alone cannot separate classical from quantum.",
          "So the composite axiom rules out real and quaternionic quantum theory, and continuity then rules out the classical case, leaving complex quantum theory with K = N².",
        ],
      },
      table: {
        caption: "Degrees of freedom K for one system (N = 2) and a pair (N = 4), with the product rule tested",
        head: ["Theory", "K for N = 2", "K for N = 4", "K_A × K_B", "Product rule holds?"],
        rows: [
          ["Classical probability (K = N)", "2", "4", "4", "Yes"],
          ["Real quantum theory (K = N(N+1)/2)", "3", "10", "9", "No (too many)"],
          ["Complex quantum theory (K = N²)", "4", "16", "16", "Yes"],
          ["Quaternionic quantum theory (K = N(2N−1))", "6", "28", "36", "No (too few)"],
        ],
      },
    },
    {
      heading: "After 2001: other reconstructions and Hardy’s own revision",
      paras: [
        "The five-axioms paper started a research programme. By the end of the decade several groups were trying to derive quantum theory from principles that did not need Hardy’s simplicity axiom. One example is “A derivation of quantum theory from physical requirements” by Lluís Masanes and Markus Müller, posted on 9 April 2010. Its abstract compares the approach directly with deriving special relativity from physical principles, and claims a group-theoretic explanation of why the Bloch ball of a qubit is three-dimensional. Another line of work at about the same time, by Giulio Chiribella, Giacomo Mauro D’Ariano and Paolo Perinotti, used a principle of purification; we did not open that paper and mention it only as a pointer.",
        "Hardy returned to the problem himself in April 2011 with “Reformulating and Reconstructing Quantum Theory”. This paper does two things. First, it restates finite-dimensional quantum theory, inside a circuit framework, as two mathematical axioms. Axiom 1 reads “Operations correspond to operators”; Axiom 2 says that every complete set of physical operators corresponds to a complete set of operations. This is the operator tensor formulation listed on his Perimeter profile under 2011.",
        "Second, it derives that formulation from five operational postulates. Sharpness says each pure state has a unique maximal effect that gives it probability one. Information locality says maximal measurements on the parts amount to a maximal measurement on the whole. Tomographic locality, the descendant of the 2001 composite axiom, says the state of a composite can be found from local statistics. Compound permutability says that some reversible transformation of a compound system can carry out any permutation of a maximal set of distinguishable states. Sturdiness says filters do not flatten states. From these the standard features follow: states and effects are positive operators, transformations are completely positive maps, and probabilities follow the trace rule.",
        "Comparing the 2001 and 2011 lists shows how the field’s taste changed. Continuity and simplicity were replaced by statements about measurements, filters and permutations, which are closer to what an experimenter can do in a lab. The Perimeter profile also lists a 2010 diagrammatic calculus, the duotensor formalism, and a 2013 paper on a more general theory of how physical systems compose, as part of the same effort.",
      ],
    },
    {
      heading: "The causaloid and quantum gravity",
      paras: [
        "Hardy’s Perimeter profile says that after his arrival his main interest moved to quantum gravity, and his 2005 causaloid paper shows how his operational style carries over. The starting point, stated in the abstract, is a mismatch. Quantum theory is probabilistic but assumes a fixed causal structure: you always know which events come before which. General relativity has a dynamic causal structure, because the geometry of spacetime, and so the order of events, depends on where matter is. But general relativity is deterministic. Hardy argued that a theory of quantum gravity is likely to need both features at once: probabilities, and causal structure that is not fixed in advance.",
        "To build such a theory he started from an operational picture of spacetime made of elementary regions, all treated on an equal footing, with no background time assumed. The central object is the causaloid. Loosely, it records how the number of measurements needed to fix the state of a combined region drops when its parts are causally connected. If two regions are linked, knowing one tells you something about the other, so fewer independent numbers are needed for the pair. The abstract claims that, given the causaloid, all relevant probabilities can be calculated, so it alone specifies a theory.",
        "The paper shows that classical probability theory and quantum theory can both be written as causaloids. It does not give a causaloid version of general relativity, though Hardy wrote that he suspected one was possible, and he presented the framework as a research programme rather than a finished theory. That caveat matters: no quantum theory of gravity has been confirmed by experiment, and the causaloid is a proposed language for one, not a solution.",
        "His later work, as listed on the Perimeter profile, continues the same line: a 2016 operational reformulation of general relativity based on “operational space”, a 2018 paper suggesting routes to quantum gravity that proposes a Quantum Equivalence Principle, and current work on operational quantum field theory and causality constraints. The 2024 Perimeter news story describes his approach in terms of indefinite causal structure, general probabilistic frameworks and a quantum frame of reference. Since 2019 this work has been supported by John Templeton Foundation grants for the Quantum Information Structure of Spacetime (QISS) project.",
      ],
    },
    {
      heading: "Putting human choices into Bell experiments",
      paras: [
        "A loophole in any Bell test concerns the measurement settings. The argument assumes the settings are chosen independently of the hidden properties of the particles. If both were fixed by some common cause in the past, the conclusion would not follow. Experiments use fast random number generators to make this unlikely, but a determined sceptic can ask whether those generators are themselves correlated with the source.",
        "Hardy’s Perimeter profile records that he proposed using humans to choose the settings in 1989, 2015 and 2017. The 2017 proposal, posted to arXiv on 12 May 2017, is the most detailed. It describes an experiment over about 100 km with 100 people at each end wearing EEG headsets, with their brain signals switching the measurement settings. The abstract is careful about expectations: it says that a violation of quantum predictions in such an experiment is very unlikely, but would be highly significant if it occurred. The hard engineering point is speed. A human-triggered switch has to happen at both ends, and a photon pair has to be detected, before a signal about the new setting could reach the other end. Hardy judged this “just about feasible with current technologies”.",
        "A related large-scale test took place shortly before the proposal was posted. On 30 November 2016, the BIG Bell Test Collaboration ran 13 experiments in 12 laboratories on five continents over 12 hours, with settings driven by about 100,000 human participants who produced 97,347,490 binary choices, mostly through an online game. The results, posted to arXiv in May 2018, reported violations of local realism in line with quantum predictions. That test used human choices as a source of randomness but not the brain-signal switching over 100 km that Hardy described, so his specific proposal remains a proposal as of December 2026.",
      ],
      worked: {
        title: "The light-travel budget for a 100 km human-choice Bell test",
        steps: [
          "Distance between the two ends: 100 km = 100,000 m. Speed of light: about 300,000,000 m/s.",
          "Time for any signal to cross: 100,000 / 300,000,000 = 0.000333 s, which is 333 microseconds.",
          "For the test to close the locality loophole, at each end the setting must switch and a photon must be detected within that window, before news of the other end’s setting could arrive.",
          "Compare with human reaction times, which are typically hundreds of milliseconds: 0.3 s is about 900 times longer than 333 microseconds. A person cannot make a fresh conscious choice for each photon pair.",
          "This is why the proposal relies on continuous EEG signals switching settings and on detecting pairs fast enough that some switch events land inside the window, and why Hardy called it only “just about feasible”.",
        ],
      },
    },
    {
      heading: "Perimeter years and where the work stands now",
      paras: [
        "The Perimeter Institute was founded in 1999 in the Region of Waterloo, Ontario, and Hardy was one of its early faculty members. Colin Hunter’s news story recalls the founding group working in the old post office on King Street, under its stone clock tower, before the institute moved to its purpose-built home a few blocks away. Hardy is quoted there as saying, “I realized that this was a really serious endeavour and there was a lot of backing behind it,” and “I kind of caught the bug and I agreed to come to Canada.” His profile lists him as Research Faculty in quantum foundations, with an NSERC Discovery Grant from 2020 and QISS grants from the John Templeton Foundation for 2019–2022 and 2022–2025.",
        "Several of the threads in this profile are now active fields. Hardy-type arguments are standard in teaching and appear in many proofs of nonlocality; the 1993 observation that maximally entangled states are excluded is now a textbook exercise. Reconstructions of quantum theory from operational principles, which his 2001 paper made respectable, are a recognised subfield with competing axiom sets, including the Masanes–Müller derivation and Hardy’s own 2011 postulates. Indefinite causal structure, which he proposed in 2005 as a feature of quantum gravity, is studied by many groups.",
        "His profile also lists work outside these main lines: in 2019, with Adam Lewis, a proposal to implement quantum computing with systems controlled by machine learning, and in 2021 a time-symmetric formulation of operational theories that includes a time-symmetric version of the Stinespring dilation theorem, a basic result about how any quantum operation can be seen as a reversible one on a larger system.",
        "What remains open is the hardest part. No reconstruction has yet been extended to a theory that includes gravity, and no experiment has detected the indefinite causal structure that the causaloid is designed to describe in a gravitational setting. Hardy’s position, as described by the institute, is that the route to quantum gravity runs through careful operational frameworks of this kind, and that is still a programme under development rather than a result.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Hardy’s paradox (nonlocality without inequalities for two particles)",
      year: "1992",
      description:
        "Using two Mach–Zehnder interferometers whose inner arms overlap, Hardy showed that quantum mechanics predicts a joint detection event that every local realistic model forbids outright. The contradiction comes from four simple probability statements rather than a statistical inequality, which made Bell-type nonlocality easy to follow. With 50:50 beam splitters the forbidden double dark click occurs in one run in sixteen. The same paper argued that realistic theories with Lorentz-invariant elements of reality conflict with quantum mechanics.",
    },
    {
      title: "Extension to almost all entangled states",
      year: "1993",
      description:
        "In a paper written at Maynooth, Hardy proved that the inequality-free argument works for nearly every entangled state of two particles, with maximally entangled states such as the singlet as the only exceptions. He identified the measurement directions needed and showed they relate simply to the state. For two qubits the largest achievable probability of the special event is (5√5 − 11)/2, about 9%.",
    },
    {
      title: "Ladder proof and its photon test",
      year: "1997",
      description:
        "With Boschi, Branca and De Martini in Rome, Hardy gave each lab more measurement settings, extending the chain of inferences so that a larger fraction of photon pairs is involved in the contradiction. The paper reported a test with a tunable source of polarisation-entangled photons that violated locality, while stating that the detection efficiency loophole remained open.",
    },
    {
      title: "Quantum theory from five reasonable axioms",
      year: "2001",
      description:
        "Hardy derived the structure of finite-dimensional quantum theory from five assumptions: probabilities, simplicity, subspaces, composite systems and continuity. Defining N as the number of perfectly distinguishable states and K as the number of probabilities needed to fix a state, he showed the axioms force K = N^r, with continuity excluding the classical case r = 1 and leaving K = N². The paper explains the need for complex numbers and the trace rule.",
    },
    {
      title: "The causaloid framework",
      year: "2005",
      description:
        "Hardy proposed a probability calculus for theories without a fixed causal structure, built from elementary spacetime regions and an object called the causaloid that encodes how causal connection reduces the measurements needed to fix a composite region’s state. Classical and quantum theory can both be written this way. He offered it as a research programme towards quantum gravity, not as a finished theory.",
    },
    {
      title: "Operator tensor formulation and operational postulates",
      year: "2011",
      description:
        "Hardy restated quantum theory as two axioms in a circuit-based operator tensor language and derived it from five operational postulates: sharpness, information locality, tomographic locality, compound permutability and sturdiness. The derivation yields positive operators for states and effects, completely positive maps for transformations and the trace rule for probabilities, without the simplicity assumption of his 2001 paper.",
    },
  ],
  honors: [
    { year: "1993", name: "Royal Society postdoctoral fellowship, held at the University of Innsbruck (1993–1994)" },
    { year: "1997", name: "Royal Society University Research Fellowship, held at the University of Oxford (1997–2002)" },
    { year: "2019", name: "John Templeton Foundation grant, Quantum Information Structure of Spacetime (QISS), 2019–2022" },
    { year: "2020", name: "NSERC Discovery Grant, Natural Sciences and Engineering Research Council of Canada" },
    { year: "2022", name: "John Templeton Foundation grant, Quantum Information Structure of Spacetime (QISS), 2022–2025" },
  ],
  publications: [
    {
      title: "Quantum mechanics, local realistic theories, and Lorentz-invariant realistic theories",
      year: "1992",
      venue: "Physical Review Letters 68, 2981",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.68.2981",
    },
    {
      title: "Nonlocality for two particles without inequalities for almost all entangled states",
      year: "1993",
      venue: "Physical Review Letters 71, 1665",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.71.1665",
    },
    {
      title: "Ladder Proof of Nonlocality without Inequalities: Theoretical and Experimental Results (with D. Boschi, S. Branca, F. De Martini)",
      year: "1997",
      venue: "Physical Review Letters 79, 2755",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.79.2755",
    },
    {
      title: "Experimental Realization of Teleporting an Unknown Pure Quantum State via Dual Classical and Einstein-Podolski-Rosen Channels (with D. Boschi, S. Branca, F. De Martini, S. Popescu)",
      year: "1997",
      venue: "arXiv:quant-ph/9710013; Physical Review Letters 80, 1121",
      url: "https://arxiv.org/abs/quant-ph/9710013",
    },
    {
      title: "Quantum Theory From Five Reasonable Axioms",
      year: "2001",
      venue: "arXiv:quant-ph/0101012",
      url: "https://arxiv.org/abs/quant-ph/0101012",
    },
    {
      title: "Probability Theories with Dynamic Causal Structure: A New Framework for Quantum Gravity",
      year: "2005",
      venue: "arXiv:gr-qc/0509120",
      url: "https://arxiv.org/abs/gr-qc/0509120",
    },
    {
      title: "Reformulating and Reconstructing Quantum Theory",
      year: "2011",
      venue: "arXiv:1104.2066",
      url: "https://arxiv.org/abs/1104.2066",
    },
    {
      title: "Proposal to use Humans to switch settings in a Bell experiment",
      year: "2017",
      venue: "arXiv:1705.04620",
      url: "https://www.arxiv.org/abs/1705.04620",
    },
  ],
  legacy: [
    "Hardy’s paradox gave quantum nonlocality a form that fits on one page. Where CHSH asks a reader to accept a bound on an average, Hardy’s chain of four statements lets a reader find the contradiction in a single kind of event. That is why it appears so often in lectures and introductory texts, and why experimental groups chose it as the target of photon experiments in 1997, 2004 and 2008.",
    "His 1993 result added a precise and slightly surprising fact to the theory of entanglement: the most entangled states are exactly the ones for which an inequality-free proof fails. That observation separated two ideas that are easy to merge, the amount of entanglement and the way nonlocality shows itself, and it is now a standard exercise.",
    "The 2001 five-axioms paper changed what counted as a reasonable question in quantum foundations. Asking why quantum theory uses complex numbers or the trace rule had been treated as philosophy; Hardy showed it could be answered with definitions, counting arguments and theorems. Later reconstructions, including the 2010 derivation by Masanes and Müller and his own 2011 postulates, follow the template he set.",
    "His move to quantum gravity carries the same operational habit into a field where the mathematics is still unsettled. The causaloid, operational general relativity and the proposed Quantum Equivalence Principle are bets on how a future theory will look, and they remain open research directions rather than settled results.",
  ],
  misconceptions: [
    {
      myth: "Hardy’s paradox shows that quantum mechanics contradicts itself.",
      fact: "Quantum mechanics gives a consistent prediction: the double dark click happens in a definite fraction of runs. The contradiction is between that prediction and local realistic models that assign pre-set answers to unperformed measurements. Hardy himself is reported as saying the paradox signals that we are not thinking about the situation right.",
    },
    {
      myth: "Hardy’s argument works best with maximally entangled states, like the singlet.",
      fact: "It is the other way round. Hardy’s 1993 paper shows that the inequality-free argument works for almost all entangled states of two particles except the maximally entangled ones. The largest probability of the special event, about 9%, comes from a partially entangled state.",
    },
    {
      myth: "Because it uses no inequality, a Hardy experiment needs no statistics.",
      fact: "The logical argument needs three probabilities to be exactly zero, which no real apparatus achieves. Experiments therefore compare the measured special probability with the sum of the small measured leaks, which is an inequality. The 1997 Rome experiment also stated that the detection efficiency loophole was not closed.",
    },
    {
      myth: "Hardy’s five axioms prove that quantum theory is the only possible theory of nature.",
      fact: "They show that, among theories obeying those five assumptions for finite-dimensional systems, quantum theory is singled out and classical probability appears if continuity is dropped. Different axiom sets lead to the same result, and the simplicity assumption has been questioned. The axioms describe quantum theory; they do not rule out a deeper theory beyond it.",
    },
    {
      myth: "Hardy’s paradox is named after the Cambridge mathematician G. H. Hardy.",
      fact: "The paradox is named after Lucien Hardy, the physicist profiled here, whose 1992 and 1993 papers in Physical Review Letters introduced it. The two Hardys are different people working in different fields.",
    },
  ],
  faq: [
    {
      q: "What is Hardy’s paradox in one paragraph?",
      a: "Two entangled particles are measured in one of two ways at each end. Quantum mechanics says three particular joint outcomes never happen, and a fourth sometimes does. If each particle carried pre-set answers that the far measurement could not change, the first three facts would make the fourth outcome impossible. Quantum mechanics predicts it anyway, in up to about 9% of runs for two qubits, and photon experiments confirm this. So no local hidden-variable model can reproduce quantum predictions, and the proof needs no averaged inequality.",
    },
    {
      q: "How is Hardy’s paradox different from Bell’s theorem?",
      a: "It is a version of Bell’s theorem, not a rival to it. Bell and CHSH show that local realism bounds a combination of averages, such as S between −2 and +2, which quantum mechanics exceeds. Hardy shows that local realism forbids a specific event outright, which quantum mechanics allows. Both rule out local hidden variables. CHSH is more efficient for experiments, because it uses all runs; Hardy’s form is easier to follow because the contradiction lives in one event.",
    },
    {
      q: "Why does Hardy’s argument fail for maximally entangled states?",
      a: "A Hardy argument needs three exact zeros and one non-zero probability at the same time. In a maximally entangled state the correlations are perfectly symmetric: every local outcome is equally likely and the state looks the same in every basis. That symmetry means arranging the three zeros forces the fourth probability to vanish too. Any entangled state short of maximal has enough asymmetry to make the construction work, which is what the 1993 paper proved.",
    },
    {
      q: "Has Hardy’s paradox been tested in experiments?",
      a: "Yes. In 1997 Hardy and the Rome group of De Martini reported a ladder version tested with polarisation-entangled photons. In 2004 Irvine, Hodelin, Simon and Bouwmeester reported a realisation with two interacting interferometers. In 2008–2009 Lundeen and Steinberg used weak measurements to probe where photons were on the paradoxical runs, finding a negative value of about −0.76 for both being in the outer arms. None of these closed every loophole, which was achieved later with CHSH-type tests.",
    },
    {
      q: "What are Hardy’s five axioms?",
      a: "In his 2001 paper they are named Probabilities, Simplicity, Subspaces, Composite systems and Continuity. In short: measured frequencies settle to probabilities; the number of parameters K depends only on the dimension N and is as small as possible; a system restricted to a subspace behaves like a smaller system; composite systems multiply both N and K; and any pure state can be turned into any other by a continuous reversible transformation. The first four fit classical theory too; continuity picks out quantum theory.",
    },
    {
      q: "Why do the axioms lead to complex numbers rather than real ones?",
      a: "The composite systems axiom says the parameter count of a pair equals the product of the counts for its parts. With complex amplitudes a qubit has 4 parameters and two qubits have 16, which is 4 × 4. With real amplitudes a single system has 3 and a pair has 10, which is more than 3 × 3 = 9. With quaternions the pair has 28, fewer than 6 × 6 = 36. Only the complex case fits the product rule, as Hardy’s paper argues.",
    },
    {
      q: "What is the causaloid?",
      a: "It is the central object of Hardy’s 2005 framework for theories without a fixed causal structure, proposed as a step towards quantum gravity. Spacetime is described as elementary regions treated equally. The causaloid records how the number of measurements needed to fix the state of a combined region falls when its parts are causally linked. Hardy argued that, given the causaloid, all probabilities of the theory follow. Classical and quantum theory fit the framework; general relativity has not yet been written in it.",
    },
    {
      q: "Why would anyone use human choices in a Bell experiment?",
      a: "Bell’s argument assumes the measurement settings are independent of the particles’ hidden properties. If both had a common cause, the conclusion would fail. Using human decisions is one way to make that assumption harder to doubt. Hardy proposed it in 1989, 2015 and 2017; the 2017 version imagines 100 people at each end of a 100 km experiment switching settings through EEG headsets. The 2016 BIG Bell Test used about 100,000 human participants as a randomness source in 13 experiments.",
    },
    {
      q: "Where does Lucien Hardy work?",
      a: "His Perimeter Institute profile lists him as Research Faculty in quantum foundations at the Perimeter Institute for Theoretical Physics in Waterloo, Ontario. Before that he held posts at Maynooth, Innsbruck, Durham, La Sapienza in Rome and Oxford, where he was a Royal Society University Research Fellow from 1997 to 2002. A 2024 institute news story describes him as a Perimeter faculty member for about 25 years.",
    },
    {
      q: "Did Lucien Hardy work on quantum teleportation?",
      a: "Yes, as a co-author of an experiment. During his 1996–1997 postdoc in Rome he worked with Boschi, Branca, De Martini and Sandu Popescu on an optical experiment that teleported unknown linearly and elliptically polarised states of light. The paper, posted in October 1997, argues the results cannot be explained by a classical channel alone. The teleportation protocol itself was proposed earlier by Bennett and co-workers.",
    },
  ],
  related: [
    { label: "Quantum nonlocality", href: "/dictionary/quantum-nonlocality" },
    { label: "Local hidden variables", href: "/dictionary/local-hidden-variables" },
    { label: "Bell inequality", href: "/dictionary/bell-inequality" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "Weak measurement", href: "/dictionary/weak-measurement" },
    { label: "Quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "Born rule", href: "/dictionary/born-rule" },
    { label: "Density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    { label: "Quantum interpretations", href: "/learn/quantum-interpretations" },
  ],
  relatedPeople: ["john-bell", "sandu-popescu", "daniel-greenberger", "anton-zeilinger", "asher-peres", "alain-aspect"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Perimeter Institute: Lucien Hardy (researcher profile)",
      url: "https://www.perimeterinstitute.ca/people/lucien-hardy",
      note: "Current position as Research Faculty in quantum foundations; PhD Durham 1992 with supervisor Euan J. Squires; dated list of earlier posts; QISS and NSERC grants; dated list of research topics from 1989 to 2021.",
    },
    {
      title: "Perimeter Institute news: Lucien Hardy, a quarter century exploring physics frontiers (Colin Hunter)",
      url: "https://perimeterinstitute.ca/news/lucien-hardy-quarter-century-exploring-physics-frontiers",
      note: "Recruitment story (Howard Burton, Michele Mosca, move from Oxford), about 25 years on the faculty, founding in 1999, move towards quantum gravity, and Hardy’s quoted words used in this profile. The article gives no exact start year.",
    },
    {
      title: "Hardy, Physical Review Letters 68, 2981 (1992): abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.68.2981",
      note: "Title, Durham affiliation, received 22 January 1992, published 18 May 1992, and the two aims stated in the abstract.",
    },
    {
      title: "Hardy, Physical Review Letters 71, 1665 (1993): abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.71.1665",
      note: "Maynooth affiliation, received 21 April 1993, published 13 September 1993, and the result that all entangled states except maximally entangled ones admit the argument.",
    },
    {
      title: "Boschi, Branca, De Martini and Hardy, Physical Review Letters 79, 2755 (1997): abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.79.2755",
      note: "Ladder proof with more settings, La Sapienza affiliation, received 27 May and published 13 October 1997, tunable polarisation-entangled source, and the stated efficiency loophole.",
    },
    {
      title: "Boschi, Branca, De Martini, Hardy and Popescu, arXiv:quant-ph/9710013",
      url: "https://arxiv.org/abs/quant-ph/9710013",
      note: "Teleportation experiment: authors, posting date 2 October 1997, DOI for Physical Review Letters 80, 1121, and the linear and elliptical polarisation states teleported.",
    },
    {
      title: "Hardy, Quantum Theory From Five Reasonable Axioms, arXiv:quant-ph/0101012",
      url: "https://arxiv.org/abs/quant-ph/0101012",
      note: "Abstract page (posted 3 January 2001) and its full-text PDF: the five axioms by name, definitions of N and K, K = N^r, the role of continuity, the treatment of real and quaternionic spaces, and the Oxford address.",
    },
    {
      title: "Hardy, Probability Theories with Dynamic Causal Structure, arXiv:gr-qc/0509120",
      url: "https://arxiv.org/abs/gr-qc/0509120",
      note: "Causaloid framework: posting date 29 September 2005, motivation from quantum theory and general relativity, and the claims about classical and quantum theory as causaloids.",
    },
    {
      title: "Hardy, Reformulating and Reconstructing Quantum Theory, arXiv:1104.2066",
      url: "https://arxiv.org/abs/1104.2066",
      note: "Posted 11 April 2011; the two mathematical axioms and the five operational postulates (sharpness, information locality, tomographic locality, compound permutability, sturdiness).",
    },
    {
      title: "Hardy, Proposal to use Humans to switch settings in a Bell experiment, arXiv:1705.04620",
      url: "https://www.arxiv.org/abs/1705.04620",
      note: "Posted 12 May 2017; about 100 km separation, 100 people at each end with EEG headsets, and the feasibility wording quoted in this profile.",
    },
    {
      title: "Irvine, Hodelin, Simon and Bouwmeester, Realisation of Hardy’s Thought Experiment, arXiv:quant-ph/0410160",
      url: "https://arxiv.org/abs/quant-ph/0410160",
      note: "Posted 20 October 2004 with DOI for Physical Review Letters 95, 030401; two Mach–Zehnder interferometers coupled by photon bunching and non-maximally entangled position states.",
    },
    {
      title: "Lundeen and Steinberg, Experimental joint weak measurement on a photon pair as a probe of Hardy’s Paradox, arXiv:0810.4229 (PDF)",
      url: "https://arxiv.org/pdf/0810.4229",
      note: "Description of Hardy’s set-up, Toronto affiliation, 405 nm pump and 810 nm pairs, the measured weak values with errors, and the switch efficiency of 85 ± 3%.",
    },
    {
      title: "NASA ADS record: Lundeen and Steinberg, Physical Review Letters 102, 020404",
      url: "https://ui.adsabs.harvard.edu/abs/2009PhRvL.102b0404L",
      note: "Journal, volume 102, article number 020404 and publication month January 2009 for the weak measurement paper.",
    },
    {
      title: "Masanes and Müller, A derivation of quantum theory from physical requirements, arXiv:1004.1483",
      url: "https://arxiv.org/abs/1004.1483",
      note: "Posted 9 April 2010; a later reconstruction from five physical requirements, compared in its abstract with deriving special relativity, used here to show how the field developed after 2001.",
    },
    {
      title: "The BIG Bell Test Collaboration, Challenging local realism with human choices, arXiv:1805.04431",
      url: "https://arxiv.org/abs/1805.04431v2",
      note: "Event on 30 November 2016, about 100,000 participants, 97,347,490 binary choices, 13 experiments in 12 laboratories on five continents; DOI for the Nature paper.",
    },
  ],
};
