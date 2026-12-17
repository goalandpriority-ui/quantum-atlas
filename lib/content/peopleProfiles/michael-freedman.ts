import type { Person } from "../people";

export const person: Person = {
  slug: "michael-freedman",
  name: "Michael Freedman",
  born: "1951",
  birthplace: "Los Angeles, California, United States",
  nationality: "Not stated in the sources we checked; he was born in Los Angeles and his academic career was at Berkeley, Princeton and the University of California, San Diego",
  field: "Mathematics: four-dimensional topology, quantum topology, topological quantum computation",
  affiliations: [
    "Princeton University (PhD 1973, supervised by William Browder)",
    "University of California, Berkeley (lecturer, 1973–1975)",
    "Institute for Advanced Study, Princeton (member from 1975, visitor 1980/81)",
    "University of California, San Diego (assistant professor 1976, professor 1982, Charles Lee Powell Chair from 1985)",
    "Microsoft Research (joined 1997; founding director of Station Q, Microsoft Quantum – Santa Barbara; now Emeritus Researcher)",
    "Harvard University, Center for Mathematical Sciences and Applications (half-time research appointment, per Microsoft’s profile)",
    "Logical Intelligence (Chief Mathematician, per Microsoft’s profile)",
  ],
  era: "algorithms",
  shortBio:
    "Fields Medal topologist who proved the four-dimensional Poincaré conjecture, then moved to Microsoft and helped found topological quantum computation and Station Q.",
  whyTheyMatter:
    "Michael Freedman is one of very few people who did top-level work in two fields that seldom meet. In 1982 he settled the Poincaré conjecture in dimension four, which won him the 1986 Fields Medal. From 1988 he taught himself the physics behind Edward Witten’s link between knots and quantum field theory, and asked whether that physics could compute. With Alexei Kitaev, Michael Larsen and Zhenghan Wang he showed in 2000 and 2001 that braiding certain quasiparticles, called non-Abelian anyons, is exactly as powerful as an ordinary quantum computer, and that such a machine would correct many of its own errors physically. He then led Microsoft’s Station Q, the group behind the company’s long bet on topological qubits.",
  life: [
    { year: "1951", event: "Born on 21 April in Los Angeles, California, according to both the International Mathematical Union’s 1986 Fields Medal page and the MacTutor biography." },
    { year: "1968", event: "Enters the University of California, Berkeley. The Simons Foundation profile says he first planned to study art, at his mother’s suggestion, before switching to mathematics." },
    { year: "1973", event: "Receives his Princeton doctorate for the dissertation “Codimension-Two Surgery”, supervised by William Browder, after entering Princeton’s graduate programme following one year at Berkeley." },
    { year: "1975–1976", event: "After two years as a lecturer at Berkeley (1973–1975) he becomes a member of the Institute for Advanced Study in 1975 and an assistant professor at UC San Diego in 1976." },
    { year: "1981", event: "Announces at a conference a classification of certain compact four-dimensional manifolds; the Simons Foundation profile says experts checked the argument within about a week." },
    { year: "1982", event: "Becomes a full professor at UC San Diego. MacTutor dates his proof of the four-dimensional Poincaré conjecture, with the classification of simply connected closed 4-manifolds, to this year." },
    { year: "1984", event: "Named a MacArthur Fellow and California Scientist of the Year, and elected to the US National Academy of Sciences. In 1985 he takes the Charles Lee Powell Chair at UCSD and joins the American Academy of Arts and Sciences." },
    { year: "1986", event: "Receives the Fields Medal, with Simon Donaldson and Gerd Faltings, for new methods in the topological analysis of four-manifolds, and the American Mathematical Society’s Oswald Veblen Prize." },
    { year: "1987", event: "Receives the National Medal of Science from President Reagan at a White House ceremony on 25 June 1987, cited for proving the Poincaré conjecture in dimension four." },
    { year: "1988", event: "While on leave from UC San Diego he attends a Harvard seminar on Edward Witten’s work linking quantum field theory and the Jones polynomial, and starts thinking about a computer based on that physics." },
    { year: "1997", event: "Joins Microsoft Research. UC Santa Barbara’s KITP says the offer followed a talk he gave at Microsoft Research in Redmond, Washington." },
    { year: "1998", event: "On 6 January PNAS publishes his single-author paper “P/NP, and the quantum field computer”, which asks whether a physical topological field theory could act as a computer." },
    { year: "2000", event: "Posts two papers that together pin down the power of topological computation: a simulation result with Kitaev and Wang on 20 January, and a universality result with Larsen and Wang on 29 January." },
    { year: "2001", event: "On 4 January posts “Topological Quantum Computation” with Kitaev, Larsen and Wang, which sets out anyonic computation and its built-in physical error correction." },
    { year: "2004", event: "On 14 December posts, with Sankar Das Sarma and Chetan Nayak, a proposal for a topologically protected qubit in the ν = 5/2 fractional quantum Hall state; it appears in Physical Review Letters volume 94." },
    { year: "2005", event: "Becomes director of Station Q, Microsoft’s research outpost for topological quantum computing at UC Santa Barbara, according to the Simons Foundation profile." },
  ],
  story: [
    {
      heading: "From an art major to a Princeton topologist",
      paras: [
        "Freedman finished high school at 17. The Simons Foundation profile of him, published in November 2013, says his father, Ben Freedman, was a recreational mathematician who later earned a doctorate in the subject, and that his mother suggested he study art. He arrived at Berkeley in 1968 intending to do just that. A meeting with the head of the art department went badly, and he moved to mathematics. He skipped first-year calculus and went straight into upper-level courses in abstract algebra, topology and measure theory.",
        "He stayed at Berkeley for only a year. MacTutor records that when he applied to Princeton for graduate study in 1969 he included conjectures of his own in the application. The Simons article adds that Princeton appealed partly because its language requirements were less rigid. He wrote a thesis in topology under William Browder within three years, but another mathematician proved the same result first. Browder advised him to spend a fourth year, and he later called that “actually the best decision I ever made”, in the Simons profile’s words. The dissertation, “Codimension-Two Surgery”, earned him the Princeton doctorate in 1973.",
        "Surgery theory, the subject of that thesis, is a way of building and comparing manifolds by cutting out one piece and gluing in another along a shared boundary. A manifold is a space that looks flat when you zoom in close enough: the surface of the Earth is a two-dimensional manifold, and the space we live in is a three-dimensional one. Surgery works extremely well in dimensions five and above, where there is room to move pieces past each other. It fails in dimension four, and that failure is what Freedman would attack.",
        "His early posts followed a standard path for a strong young topologist. MacTutor lists a lectureship at Berkeley from 1973 to 1975, membership of the Institute for Advanced Study in Princeton from 1975, and an assistant professorship at the University of California, San Diego from 1976. He was promoted to associate professor in 1979, spent 1980/81 back at the Institute for Advanced Study and became a full professor at UCSD in 1982. In 1985 the university gave him the Charles Lee Powell Chair of Mathematics. By then the result that made his name had already been checked and accepted.",
      ],
    },
    {
      heading: "The four-dimensional Poincaré conjecture",
      paras: [
        "Henri Poincaré asked, in effect, how you can recognise a sphere from the inside. Imagine an ant living on a closed surface with no edges. If every loop of string the ant lays down can be pulled tight to a point without leaving the surface, the surface is a sphere; on a doughnut, a loop around the hole cannot be tightened. The Poincaré conjecture says the same test works one dimension up. Mathematicians later stated a version for every dimension: a closed manifold that looks like a sphere to the tools of algebraic topology (technically, a homotopy sphere) really is a sphere, up to continuous deformation.",
        "The high dimensions fell first. MacTutor notes that Stephen Smale proved the conjecture for every dimension of five or more in 1961. His method relies on the same room to manoeuvre that makes surgery work. In dimension four that room disappears. The key step needs a certain disc to be embedded without crossing itself, and in four dimensions two-dimensional discs can intersect at isolated points that cannot simply be pushed apart.",
        "Freedman’s answer was to build the needed disc as the limit of an infinite construction, a tower of pieces each of which repairs the defects of the one before. Showing that the limit really is a disc, in the topological sense, took delicate arguments. The payoff was more than the conjecture. He classified all simply connected closed four-dimensional manifolds up to homeomorphism, the kind of equivalence that allows stretching and bending but not tearing. The Simons Foundation profile says he announced the result at a conference in 1981 and that experts verified it within about a week. MacTutor gives 1982 for the proof.",
        "The International Mathematical Union’s 1986 Fields Medal page credits him with new methods for the topological analysis of four-manifolds, among them the four-dimensional Poincaré conjecture. The same year’s medal went to Simon Donaldson, then at Oxford, for work on the topology of four-manifolds that used gauge theory from physics, and to Gerd Faltings for proving the Mordell conjecture. The two four-manifold results fitted together in a surprising way. Microsoft’s profile of Freedman lists among his results the discovery, with Donaldson and Robion Kirby, of exotic smooth structures on four-dimensional Euclidean space: versions of ordinary 4D space that are the same as it topologically but cannot be smoothly matched to it. No such thing exists in any other dimension. The NSF citation for his 1987 National Medal of Science calls the dimension-four proof one of the greatest mathematical achievements of the century.",
      ],
      table: {
        caption: "Who settled the Poincaré conjecture in each dimension (as given in the MacTutor biography and Freedman’s prize citations)",
        head: ["Dimension", "Settled by", "Dated recognition in our sources"],
        rows: [
          ["5 and higher", "Stephen Smale", "Proof dated 1961 by MacTutor"],
          ["4", "Michael Freedman", "Announced 1981; proof dated 1982; Fields Medal 1986; National Medal of Science 1987"],
          ["3 (Poincaré’s original question)", "Grigori Perelman", "Offered the 2006 Fields Medal for it, according to MacTutor"],
        ],
      },
    },
    {
      heading: "1988: Witten, knots and a self-taught physicist",
      paras: [
        "In 1988, while on leave from UC San Diego, Freedman sat in on a Harvard seminar about the work of the physicist Edward Witten. Both the Simons Foundation and UC Santa Barbara’s Kavli Institute for Theoretical Physics (KITP) date the turn in his career to this. Witten had shown that a quantum field theory, now called Chern–Simons theory, produces knot invariants as physical quantities. In particular, certain expectation values in the theory equal values of the Jones polynomial, a knot invariant found a few years earlier by the mathematician Vaughan Jones.",
        "For a topologist this was startling. Knot invariants had been computed by combinatorial rules on paper. Witten’s picture said that a physical system obeying the right field theory would, in a sense, evaluate them by itself. Freedman wondered whether such a system could be used as a computer. The Simons profile says he spent the following decade studying the relevant physics, and quotes him: “I still speak physics with an accent.”",
        "Two other strands came together for him in the 1990s. KITP’s account says that Gregory Moore and Nicholas Read had searched, in the early 1990s, for fractional quantum Hall states whose quasiparticles obey non-Abelian statistics, building on mathematical structures that Moore and Nathan Seiberg described in 1987. It also says that a 1996 Scientific American article by Steve Kivelson introduced Freedman to the fractional quantum Hall effect, a state of electrons confined to a thin layer in a strong magnetic field at very low temperature. That gave him a candidate piece of real matter where Witten’s mathematics might live.",
        "In 1997, according to KITP, Freedman gave a talk at Microsoft Research in Redmond, Washington, and was offered a job. Microsoft’s profile and the Simons article also give 1997; MacTutor dates his departure from academia to 1998 and notes that he was the first Fields Medallist to leave academia for a company.",
      ],
    },
    {
      heading: "Why knot invariants are hard to compute",
      paras: [
        "A knot, to a mathematician, is a closed loop of string in three-dimensional space with the ends joined. Two knots are the same if one can be wiggled into the other without cutting. Drawing a knot flat on paper gives a diagram with crossings, and the same knot has endless different diagrams. A knot invariant is a quantity computed from a diagram that comes out the same for every diagram of the same knot. If two diagrams give different values, the knots are certainly different.",
        "The Jones polynomial is one such invariant. One standard way to compute it, the Kauffman bracket, looks at each crossing and splits it in one of two ways, called smoothings. Every choice of smoothings for every crossing gives a set of plain circles, and each circle and each choice contributes a factor to a sum. The trouble is the number of choices: a diagram with n crossings has 2 to the power n different smoothing patterns. Cleverer methods help for special knots, but no general shortcut is known.",
        "There is a reason to doubt that one exists. Freedman’s 1998 PNAS paper cites a result of Jaeger, Vertigan and Welsh: evaluating the Jones polynomial at a primitive r-th root of unity, for r of 5 or more, is #P-hard. #P (“sharp P”) is the class of counting problems, such as counting the solutions of a logic formula rather than just finding one. A #P-hard problem is at least as hard as every problem in that class, and nobody expects a classical computer to solve such problems efficiently in general.",
      ],
      worked: {
        title: "Counting the work in a brute-force Kauffman bracket",
        steps: [
          "Each crossing of a knot diagram has 2 smoothings, so a diagram with n crossings has 2^n smoothing patterns to add up.",
          "The trefoil, the simplest true knot, has 3 crossings: 2^3 = 8 patterns. That is easy by hand.",
          "A diagram with 20 crossings has 2^20 = 1,048,576 patterns, about a million. Still quick for a laptop.",
          "A diagram with 50 crossings has 2^50 = 1,125,899,906,842,624 patterns, about 1.1 × 10^15.",
          "At a billion patterns per second, 2^50 patterns take 1.126 × 10^6 seconds, which is about 13 days.",
          "Every 10 extra crossings multiplies the work by 2^10 = 1,024. At 100 crossings the count is 2^100, about 1.27 × 10^30, far beyond any computer. This exponential growth is the brute-force cost; the #P-hardness result says that, at the roots of unity that matter, a fundamentally better general method is unlikely.",
        ],
      },
    },
    {
      heading: "The “quantum field computer” of 1998",
      paras: [
        "Freedman’s first published proposal, “P/NP, and the quantum field computer”, appeared in the Proceedings of the National Academy of Sciences on 6 January 1998 (volume 95, pages 98–101). It starts from the P versus NP question, the central open problem of computer science, and makes a physicist’s suggestion: perhaps the computational power available to us is limited by the physical theories nature allows, so it is worth asking what different physical theories could compute.",
        "The paper focuses on topological quantum field theories with non-Abelian gauge groups. A topological field theory is one whose physical answers depend only on the shape, in the topological sense, of the arrangement: how particle paths are knotted and linked, not how long they are or how fast they move. Freedman proposed that a system whose Lagrangian contains such a topological term might act as an analogue computer. Because its amplitudes are Jones polynomial values, and some of those are #P-hard to compute, he asked whether it might solve NP-hard or #P-hard problems in polynomial time.",
        "He was explicit about the obstacle. To learn a Jones polynomial value from such a system you would need to measure an amplitude with extreme precision, and the paper calls preparing and reading out such a system a major unsolved problem. That caveat turned out to be decisive. A quantum measurement gives a random outcome, and estimating a probability to within a small error ε needs a number of repetitions that grows like 1 over ε squared. Exponentially small differences in amplitude are invisible to any reasonable number of runs.",
      ],
    },
    {
      heading: "Two papers in January 2000: equal in power to quantum circuits",
      paras: [
        "Two preprints posted nine days apart settled what topological computation can and cannot do. On 20 January 2000 Freedman, Alexei Kitaev and Zhenghan Wang posted “Simulation of topological field theories by quantum computers”. On 29 January Freedman, Michael Larsen and Wang posted “A modular functor which is universal for quantum computation”. Read together, they prove that a topological quantum computer and an ordinary quantum computer can each imitate the other with only polynomial overhead.",
        "The first paper goes from topology to circuits. An ordinary quantum computer holds many small systems, such as qubits, and evolves them with local gates. A topological field theory looks very different: it has one finite-dimensional state space with no obvious split into qubits, and its evolution happens in discrete steps when particles are braided. The authors proved that a standard quantum computer can still simulate such a theory efficiently. The consequence is a ceiling. Topological field theories cannot define a model of computation stronger than BQP, the class of problems a quantum computer solves efficiently with bounded error. So Freedman’s hope of cracking #P-hard problems this way was ruled out, since BQP is not believed to contain them.",
        "The second paper goes the other way. Freedman, Larsen and Wang took the modular functor from Witten–Chern–Simons theory at a fifth root of unity, which is the mathematical object that describes how a particular kind of anyon fuses and braids. They showed that braids acting on its state space can approximate any quantum circuit efficiently. The technical heart is a density theorem: the matrices produced by braiding (the Jones representation) come arbitrarily close to every unitary transformation on the relevant space, in the way a small set of gates generates every operation in the standard model.",
        "One useful way to state the joint result is an equivalence. Anything a braiding computer can do, a qubit computer can do (first paper), and anything a qubit computer can do, a braiding computer at a fifth root of unity can do (second paper). Topology did not buy extra power. What it offered instead, as the 2001 paper argued, was a different relationship with errors.",
      ],
      table: {
        caption: "The three core papers on topological computation, as dated on their arXiv pages",
        head: ["Posted on arXiv", "Authors", "Direction of the result", "Main conclusion"],
        rows: [
          ["20 January 2000", "Freedman, Kitaev, Wang", "Topological field theory simulated by quantum circuits", "Topological field theories give no more than BQP"],
          ["29 January 2000", "Freedman, Larsen, Wang", "Quantum circuits approximated by braids", "Chern–Simons theory at a fifth root of unity is universal, polynomially equivalent to the circuit model"],
          ["4 January 2001", "Freedman, Kitaev, Larsen, Wang", "Physical model and error behaviour", "Anyonic computation has built-in error correction, with error falling exponentially with a length scale"],
        ],
      },
    },
    {
      heading: "Anyons and braiding in plain language",
      paras: [
        "In three-dimensional space every particle is either a boson or a fermion. Swap two identical bosons and the quantum state is unchanged; swap two identical fermions and it picks up a minus sign. The reason there are only two options is that, in three dimensions, swapping twice is the same as doing nothing: the path of one particle looping around the other can be shrunk to a point, so the phase from one swap must square to 1.",
        "Confine particles to a flat plane and that argument fails. A loop of one particle around another in two dimensions cannot be shrunk away without passing through the other particle, so the history of the swaps matters. The particle paths through time form braids, like strands of hair, and quasiparticles in such systems can pick up any phase on exchange. These are anyons, a name chosen because “any” phase is allowed.",
        "Non-Abelian anyons go further. With several of them present, there can be several distinct quantum states that look identical locally: you cannot tell them apart by examining any single particle. Swapping two anyons then applies a matrix to this hidden space of states, not just a phase, and the order of swaps matters because matrices do not commute. That non-commutation is what “non-Abelian” means. The Freedman–Kitaev–Larsen–Wang paper of 2001 describes these systems mathematically as unitary topological modular functors and connects them to the Jones polynomial and Witten–Chern–Simons theory.",
        "A topological quantum computer would use these pieces as follows. Create anyons in pairs from the vacuum, so the hidden space starts in a known state. Move them around each other along chosen paths; each braid is a gate. Finally bring them together and see what they fuse into, which is the measurement. The model in the 2000 universality paper, at a fifth root of unity, is closely related to what physicists now call the Fibonacci anyon model, because the size of its hidden space grows by the Fibonacci numbers, as the worked example below shows.",
      ],
      worked: {
        title: "How big is the hidden space of Fibonacci-type anyons?",
        steps: [
          "In the Fibonacci model there is one non-trivial anyon, τ. Two τ anyons can fuse to the vacuum (1) or to another τ: τ × τ = 1 + τ. Every other fusion rule follows from this one.",
          "Count the ways n τ anyons can fuse to the vacuum. Two anyons: 1 way. Three anyons: 1 way. Four anyons: 2 ways. Each count is the sum of the two before it, the Fibonacci rule, because the last anyon either joins a group whose charge is τ or one whose charge is 1.",
          "So 4 anyons with total charge 1 give a 2-dimensional hidden space: one qubit. These two states look identical to any measurement on a single anyon.",
          "Going on: 6 anyons give 5 states, 8 give 13 states and 10 give 34 states. In general n anyons fusing to the vacuum give F(n − 1) states, where F(1) = F(2) = 1 are the first Fibonacci numbers.",
          "Fibonacci numbers grow like φ^n, where φ = (1 + √5)/2 ≈ 1.618 is the golden ratio. Each extra anyon adds log2(1.618) ≈ 0.694 bits of hidden space.",
          "For 100 anyons the count is F(99) ≈ 2.19 × 10^20 states, and log2 of that is about 67.6. So 100 Fibonacci anyons hold a hidden space a little larger than 67 qubits, and braiding them can, by the 2000 universality theorem, approximate any quantum circuit on that space.",
        ],
      },
    },
    {
      heading: "Errors fixed by physics, not by software",
      paras: [
        "The reason anyone wanted a topological quantum computer is in the abstract of the 2001 paper “Topological Quantum Computation”. Its authors argued that the main advantage of anyonic computation is built-in physical error correction, with the error rate falling exponentially as a length scale grows. They contrasted this with the standard qubit model, where errors are corrected combinatorially, by spreading one logical qubit over many physical ones and repeatedly checking them, and which, they wrote, needs an initial error rate around 10^-4 before the computation can be stabilised.",
        "The intuition is simple. Information in a non-Abelian anyon system lives in how the anyons would fuse, which is a global property of the whole group. A stray electric field, a vibrating atom or a nearby impurity acts locally, on one small region. To change the stored information, noise must either drag an anyon all the way around another, or create a pair of unwanted anyons out of the vacuum and let them wander. Both processes are suppressed: separating anyons by a distance L makes accidental tunnelling between them fall roughly like an exponential in L divided by a correlation length, and creating stray anyons costs an energy gap Δ, so at temperature T their number falls like the Boltzmann factor exp(−Δ/kT).",
        "This is a different kind of protection from the codes used in today’s superconducting and ion-trap processors. There, the qubits themselves are fragile and every error has to be caught by measurement and undone by classical decoding software running in real time. In the topological picture, most errors simply never happen, because the hardware has no local way to make them. In practice, both pictures need each other: the 2001 abstract speaks of exponential suppression, not elimination, and any real device would still need some error correction on top.",
      ],
      worked: {
        title: "How fast does exponential suppression bite?",
        steps: [
          "Suppose an error process is suppressed by a factor exp(−x), where x is either a separation divided by a correlation length (L/ξ) or a gap divided by thermal energy (Δ/kT). These are illustrative values of x, not measurements.",
          "x = 10 gives exp(−10) ≈ 4.5 × 10^-5. That is already slightly better than the 10^-4 level that the 2001 paper quotes for the standard model.",
          "x = 20 gives exp(−20) ≈ 2.1 × 10^-9. Doubling x squared the suppression factor.",
          "x = 40 gives exp(−40) ≈ 4.2 × 10^-18.",
          "To reach 10^-30 you need x = ln(10^30) ≈ 69.1, because exp(−69.1) ≈ 1.0 × 10^-30.",
          "The lesson: modest physical gains (a gap twice as big, anyons twice as far apart) give enormous gains in error rate. For comparison, a standard error-correcting code buys lower error by adding more physical qubits per logical qubit and more measurement rounds.",
        ],
      },
    },
    {
      heading: "The ν = 5/2 proposal: a qubit you flip by braiding",
      paras: [
        "Theory needs material. On 14 December 2004 Sankar Das Sarma, Freedman and Chetan Nayak posted “Topologically-Protected Qubits from a Possible Non-Abelian Fractional Quantum Hall State”, published in Physical Review Letters volume 94 as article 166802. The target was the quantized Hall plateau that experiments observe at Landau level filling ν = 5/2, meaning two and a half filled levels of electron orbits in a strong magnetic field.",
        "The authors argued that the best candidate description of this state is the Pfaffian state, the Moore–Read construction whose quasiparticles are expected to carry non-Abelian braiding statistics. Nobody had measured those statistics. So the paper proposed an experiment that would do two things at once. It would test whether braiding quasiparticles around each other changes the state in the non-Abelian way, and, if it did, the same device would serve as a qubit whose logical NOT gate is performed by moving quasiparticles around each other.",
        "Using the excitation gap that had been measured at ν = 5/2, they estimated the qubit’s error rate at about 10^-30 or lower. That number is a striking illustration of exponential suppression, but it is an estimate from a model, not a measured error rate. It depends on the state really being non-Abelian, on the measured gap holding up in a working device, and on temperature and sample quality.",
        "The proposal also shows the main limit of the ν = 5/2 route. If the state is the Pfaffian, its anyons are of the Ising type, whose braiding gives only a restricted set of gates (the Clifford group, in quantum computing language). Ising braiding alone is not universal; the universal Fibonacci-type behaviour of the 2000 paper would need a different state. The 2008 review that Freedman co-wrote says plainly that fractional quantum Hall states, especially ν = 5/2, were at that time the only candidate topological states found in nature, with proposals in cold atoms and thin-film superconductors still on paper.",
      ],
    },
    {
      heading: "Station Q: a mathematician’s group inside a physics institute",
      paras: [
        "Freedman’s Microsoft group moved from theory towards experiment by settling next to physicists. A KITP news article from May 2020 recalls that the Microsoft group led by Freedman took temporary residence at the Kavli Institute for Theoretical Physics at UC Santa Barbara while permanent offices were built in a nearby building for the California NanoSystems Institute. Group members held adjunct positions in UCSB’s mathematics and physics departments, and the group taught a two-quarter course in the mathematics department that drew 16 to 18 people a meeting, including the UCSB physicists Matthew Fisher and Andreas Ludwig.",
        "The Simons Foundation profile says Freedman had directed Station Q, which it calls a Microsoft outpost for research in topological quantum computing, since 2005. Microsoft’s own profile describes him as the founding director of Microsoft Quantum – Santa Barbara (Station Q), a long-running Microsoft programme on quantum physics and computation at UCSB, and says his work at the company sat at the meeting point of quantum computation, solid-state physics and quantum topology.",
        "One measure of the group’s influence is a long review. “Non-Abelian Anyons and Topological Quantum Computation” by Chetan Nayak, Steven Simon, Ady Stern, Michael Freedman and Sankar Das Sarma was posted on arXiv on 12 July 2007 and published in Reviews of Modern Physics volume 80, page 1083. It covers the theory of non-Abelian statistics, the physics of non-Abelian quantum Hall states, proposed experiments to detect the anyons and possible computer architectures, using the ν = 5/2 state as the main example. For many graduate students it became the standard entry point to the subject.",
        "Station Q also became the name of Microsoft’s regular scientific meetings on the programme. Microsoft’s February 2025 announcement of its Majorana 1 chip mentions that data, including data on the basic operation of a “tetron” qubit, had been shared at a Station Q meeting. We did not find a page that dates the end of Freedman’s directorship. Microsoft’s profile now lists him as an Emeritus Researcher, formerly a Distinguished Scientist with Microsoft Research New England.",
      ],
    },
    {
      heading: "From quantum Hall liquids to nanowires: Majorana 1 and its critics",
      paras: [
        "Microsoft’s hardware programme eventually moved away from quantum Hall samples towards a different host for non-Abelian behaviour: superconducting nanowires. On 19 February 2025 Chetan Nayak, Microsoft’s Corporate Vice President of Quantum Hardware and Freedman’s co-author on the 2004 and 2007 papers, announced Majorana 1. Microsoft described it as the first quantum processing unit powered by a “Topological Core”, designed to scale to a million qubits on a single chip.",
        "The company’s claims, as stated in that announcement, were these. Its devices combine indium arsenide, a semiconductor, with aluminium, a superconductor. Cooled close to absolute zero and tuned with magnetic fields, they are meant to form topological superconducting nanowires with Majorana zero modes at their ends. Microsoft called the material a “topoconductor” and said it had placed eight topological qubits on a chip. It reported a Nature paper published the same day on a hardware-protected topological qubit, with an initial single-shot readout error probability of 1%, and said DARPA had selected it for the final phase of the US2QC programme. These are company claims, and the scientific record is more cautious.",
        "A Nature news report, reproduced by Scientific American, set out the doubts. The Nature paper itself reported measurements suggesting that the nanowire device holds an extra electron, and its authors cautioned that those tests do not, by themselves, establish that the device hosts two Majorana quasiparticles. The claim of a working qubit made in the press release was not proven in the paper. Georgios Katsaros of the Institute of Science and Technology Austria said there was not enough qubit data to comment on. Vincent Mourik, whose concerns contributed to the retraction of a 2021 Majorana claim by a Microsoft-funded team in Delft, said the approach “is not going to work”. Steven Simon of the University of Oxford was more hopeful, saying the results “look pretty good” while stressing that the real test is how the devices perform when scaled up.",
      ],
    },
    {
      heading: "What the work proved, what it did not, and where it stands",
      paras: [
        "The mathematical results are settled. Topological field theories of the kind Freedman studied compute exactly BQP, no more and no less, with braiding at a fifth root of unity enough for universality. That answered his 1998 question in the negative for #P-hard problems, while giving quantum computing a second, entirely different description: computation as knotting worldlines in spacetime. That description led directly to quantum algorithms for approximating Jones polynomial values, which follow from the simulation direction of the 2000 results.",
        "What the work did not show is that suitable anyons exist and can be controlled. As of the 2008 review, the only natural candidates were fractional quantum Hall states, chiefly ν = 5/2, and their non-Abelian statistics had not been directly confirmed. As of the February 2025 Majorana 1 announcement, Microsoft’s claim of topological qubits remained disputed by outside physicists. The fault-tolerance advantage claimed in 2001 is a property of the model; it becomes an advantage in practice only when an actual device shows exponentially suppressed errors.",
        "Meanwhile the standard approach advanced. The 2001 paper treated the roughly 10^-4 error threshold of combinatorial error correction as a serious burden. Later codes, above all the surface code, which descends from Kitaev’s topological ideas, tolerate much higher physical error rates than the 10^-4 figure quoted in 2001, which changed the comparison that made topological hardware look so attractive. Topology, in that sense, won twice: once as a hoped-for hardware platform still under test, and once as the mathematical idea behind the codes now used everywhere.",
      ],
      table: {
        caption: "Dated numbers on error rates and qubits from the sources we opened",
        head: ["Date", "Source", "Number", "What kind of number it is"],
        rows: [
          ["January 2001", "Freedman, Kitaev, Larsen, Wang (arXiv)", "About 10^-4", "Initial error rate the standard qubit model needs, as stated in the abstract"],
          ["December 2004", "Das Sarma, Freedman, Nayak (arXiv; PRL 94)", "About 10^-30 or lower", "Theoretical estimate for a ν = 5/2 qubit from the measured gap"],
          ["February 2025", "Microsoft Azure Quantum blog", "8 qubits on a chip", "Company claim for Majorana 1"],
          ["February 2025", "Microsoft Azure Quantum blog", "1%", "Company-reported initial single-shot readout error probability"],
          ["February 2025", "Microsoft Azure Quantum blog", "1,000,000 qubits", "Design target for a single chip, not an achieved figure"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Proof of the four-dimensional Poincaré conjecture",
      year: "1982",
      description:
        "Announced in 1981 and dated 1982 by MacTutor, Freedman’s work classified simply connected closed four-dimensional manifolds up to homeomorphism and, as a consequence, proved the Poincaré conjecture in dimension four, the case Smale’s 1961 method could not reach. It earned the 1986 Fields Medal and the 1987 National Medal of Science, whose citation ranks it among the century’s greatest mathematical achievements.",
    },
    {
      title: "The quantum field computer question",
      year: "1998",
      description:
        "In a single-author PNAS paper Freedman asked whether a physical system governed by a non-Abelian topological field theory could compute Jones polynomial values, some of which are #P-hard to evaluate classically. He named precise measurement as the unsolved obstacle. The paper framed topological quantum computation as a question about what physical law allows us to compute.",
    },
    {
      title: "Topological field theories are no stronger than BQP",
      year: "2000",
      description:
        "With Alexei Kitaev and Zhenghan Wang, Freedman proved that a standard quantum computer can efficiently simulate topological quantum field theories. This set a ceiling: no topological model can define a class of efficiently solvable problems beyond BQP. It also implies quantum algorithms for approximating knot invariants such as the Jones polynomial.",
    },
    {
      title: "Universality of braiding at a fifth root of unity",
      year: "2000",
      description:
        "With Michael Larsen and Zhenghan Wang, Freedman showed that braids acting on the state space of Witten–Chern–Simons theory at a fifth root of unity approximate any quantum circuit efficiently. The key step is a density theorem for the Jones representation. Together with the simulation result it makes braiding computation polynomially equivalent to the quantum circuit model.",
    },
    {
      title: "Topological quantum computation as a fault-tolerant model",
      year: "2001",
      description:
        "Freedman, Kitaev, Larsen and Wang described quantum computation built on anyonic systems, modelled as unitary topological modular functors, and argued that its main advantage is physical error correction, with errors falling exponentially as a length scale grows. They contrasted this with the roughly 10^-4 initial error rate they said combinatorial error correction needed.",
    },
    {
      title: "A protected qubit in the ν = 5/2 quantum Hall state",
      year: "2004",
      description:
        "With Sankar Das Sarma and Chetan Nayak, Freedman proposed an experiment to measure the braiding statistics of quasiparticles at filling ν = 5/2 and, if they proved non-Abelian, to use the same device as a qubit flipped by braiding. Using the measured gap they estimated an error rate of about 10^-30 or lower.",
    },
  ],
  honors: [
    { year: "1984", name: "MacArthur Foundation Fellowship" },
    { year: "1984", name: "California Scientist of the Year" },
    { year: "1984", name: "Elected to the US National Academy of Sciences" },
    { year: "1985", name: "Elected to the American Academy of Arts and Sciences" },
    { year: "1986", name: "Fields Medal (International Mathematical Union)" },
    { year: "1986", name: "Oswald Veblen Prize (American Mathematical Society)" },
    { year: "1987", name: "National Medal of Science (presented 25 June 1987)" },
    { year: "1988", name: "Humboldt Award" },
    { year: "1994", name: "Guggenheim Fellowship" },
  ],
  publications: [
    { title: "P/NP, and the quantum field computer", year: "1998", venue: "Proceedings of the National Academy of Sciences 95(1), 98–101", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC18139/" },
    { title: "Simulation of topological field theories by quantum computers (with A. Kitaev and Z. Wang)", year: "2000", venue: "arXiv:quant-ph/0001071 (journal DOI 10.1007/s002200200635)", url: "https://arxiv.org/abs/quant-ph/0001071" },
    { title: "A modular functor which is universal for quantum computation (with M. Larsen and Z. Wang)", year: "2000", venue: "arXiv:quant-ph/0001108", url: "https://arxiv.org/abs/quant-ph/0001108" },
    { title: "Topological Quantum Computation (with A. Kitaev, M. Larsen and Z. Wang)", year: "2001", venue: "arXiv:quant-ph/0101025", url: "https://arxiv.org/abs/quant-ph/0101025" },
    { title: "Topologically-Protected Qubits from a Possible Non-Abelian Fractional Quantum Hall State (with S. Das Sarma and C. Nayak)", year: "2004", venue: "Physical Review Letters 94, 166802 (arXiv:cond-mat/0412343)", url: "https://arxiv.org/abs/cond-mat/0412343" },
    { title: "Non-Abelian Anyons and Topological Quantum Computation (with C. Nayak, S. H. Simon, A. Stern and S. Das Sarma)", year: "2007", venue: "Reviews of Modern Physics 80, 1083 (arXiv:0707.1889)", url: "https://arxiv.org/abs/0707.1889" },
  ],
  legacy: [
    "In mathematics, Freedman’s four-dimensional work remains the foundation of topological four-manifold theory. Together with Donaldson’s gauge-theory results it produced the strange picture of dimension four that topologists still work with: a complete topological classification of simply connected closed 4-manifolds alongside smooth structures, including exotic versions of ordinary four-dimensional space, that exist in no other dimension.",
    "In quantum computing, his papers of 2000 and 2001 with Kitaev, Larsen and Wang gave the field a second, rigorous model of computation. They proved that braiding anyons and running quantum circuits are equivalent in power, and they made the case that topology could provide error protection at the level of physics. Every later proposal for topological qubits, from quantum Hall interferometers to semiconductor–superconductor nanowires, starts from that framework.",
    "The experimental side of his programme is unfinished. Microsoft’s February 2025 claim of eight topological qubits on its Majorana 1 chip was contested by outside physicists, and whether non-Abelian anyons can be made, controlled and braided reliably is still an open question. The mathematics he helped write is not in doubt; the materials are.",
  ],
  misconceptions: [
    {
      myth: "Topological quantum computers would be more powerful than ordinary quantum computers.",
      fact: "Freedman, Kitaev and Wang proved in 2000 that a standard quantum computer can efficiently simulate topological field theories, so topological models compute no more than BQP. Freedman, Larsen and Wang showed the converse at a fifth root of unity. The two models are equal in power; the hoped-for difference is in error rates, not in what can be computed.",
    },
    {
      myth: "Freedman’s 1998 paper showed that physics can solve #P-hard problems like evaluating the Jones polynomial.",
      fact: "The 1998 PNAS paper asked whether it might, and itself named precise preparation and readout as a major unsolved problem. Two years later his own simulation result with Kitaev and Wang ruled this out, since BQP is not believed to contain #P-hard problems. What a quantum computer can do is approximate Jones polynomial values to limited precision.",
    },
    {
      myth: "Topological qubits never make errors.",
      fact: "The 2001 paper speaks of errors falling exponentially with a length scale, not of errors vanishing. Stray anyons can be created thermally and anyons can tunnel if they sit too close. The 2004 estimate of about 10^-30 is a model-based prediction, not a measurement, and practical designs would still add some error correction on top.",
    },
    {
      myth: "Microsoft’s Majorana 1 chip proved that topological qubits work.",
      fact: "Microsoft claimed eight topological qubits in February 2025, but the accompanying Nature paper said its tests do not, by themselves, establish two Majorana quasiparticles, and outside physicists quoted by Nature and Scientific American asked for more data. As of that report the claim was disputed.",
    },
  ],
  faq: [
    {
      q: "What did Michael Freedman win the Fields Medal for?",
      a: "The International Mathematical Union’s 1986 page credits him with developing new methods for the topological analysis of four-dimensional manifolds, including a proof of the four-dimensional Poincaré conjecture. He classified all simply connected closed four-manifolds up to homeomorphism, which settled the conjecture in that dimension as a consequence. Simon Donaldson, who studied four-manifolds with gauge theory, and Gerd Faltings, who proved the Mordell conjecture, received Fields Medals the same year. Freedman’s affiliation at the time was the University of California, San Diego.",
    },
    {
      q: "How did a topologist end up working on quantum computers?",
      a: "According to the Simons Foundation and UC Santa Barbara’s KITP, the turn came in 1988, when Freedman, on leave from UC San Diego, attended a Harvard seminar on Edward Witten’s work showing that a quantum field theory produces the Jones polynomial, a knot invariant. He wondered whether such physics could be used to compute. He then spent roughly a decade learning physics, joined Microsoft in 1997 and published his first proposal, the “quantum field computer”, in PNAS in January 1998.",
    },
    {
      q: "Is a topological quantum computer faster than an ordinary one?",
      a: "No. Freedman’s 2000 papers settle this. With Kitaev and Wang he proved that an ordinary quantum computer can efficiently simulate any topological quantum field theory, so topological machines solve no more problems efficiently than BQP allows. With Larsen and Wang he proved that braiding in Chern–Simons theory at a fifth root of unity can approximate any quantum circuit. The two models are polynomially equivalent. The claimed advantage of topological designs is lower error rates, not more computing power.",
    },
    {
      q: "What was the ν = 5/2 proposal?",
      a: "In December 2004 Das Sarma, Freedman and Nayak proposed an experiment on the fractional quantum Hall state observed at Landau level filling 5/2. If its quasiparticles are non-Abelian, as the leading Pfaffian description predicts, an interferometer could detect their braiding statistics, and the same device could act as a qubit whose NOT gate is a braid. Using the measured excitation gap, they estimated an error rate of about 10^-30 or lower, a model estimate rather than a measured figure.",
    },
    {
      q: "What is Station Q?",
      a: "Station Q is Microsoft’s research programme on topological quantum computing at UC Santa Barbara. Microsoft’s profile calls Freedman its founding director, and the Simons Foundation says he directed it from 2005. KITP recalls that the group first lived at the Kavli Institute while offices were built nearby, that its members held adjunct posts in UCSB’s mathematics and physics departments, and that it taught a two-quarter mathematics course. Microsoft still uses the name for scientific meetings on its programme.",
    },
    {
      q: "Did Freedman build Microsoft’s Majorana 1 chip?",
      a: "The pages we opened do not say so. Microsoft’s February 2025 announcement was written by Chetan Nayak, Freedman’s long-time collaborator, and does not mention Freedman. It does mention that data had been presented at a Station Q meeting. Freedman’s documented contributions are the mathematical foundations of topological computation, the 2004 ν = 5/2 qubit proposal and the leadership of Station Q. Microsoft now lists him as an Emeritus Researcher.",
    },
    {
      q: "What is Freedman doing now?",
      a: "Microsoft’s Research profile lists him as an Emeritus Researcher, formerly a Distinguished Scientist with Microsoft Research New England. It says that after retiring from Microsoft he became Chief Mathematician at Logical Intelligence, a startup combining Lean-style formal reasoning with large language models, and that he holds a half-time research appointment at Harvard’s Center for Mathematical Sciences and Applications. The page gives no dates for these roles, so we cannot say when each began.",
    },
  ],
  famousQuote: {
    text: "I still speak physics with an accent.",
    source: "Michael Freedman, quoted in “Science Lives: Michael Freedman”, Simons Foundation, 12 November 2013",
  },
  related: [
    { label: "Topological qubit", href: "/dictionary/topological-qubit" },
    { label: "Majorana zero mode", href: "/dictionary/majorana-zero-mode" },
    { label: "Microsoft’s quantum programme", href: "/companies/microsoft" },
    { label: "BQP", href: "/dictionary/bqp" },
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
    { label: "Universal gate sets", href: "/learn/universal-gate-sets" },
    { label: "Quantum error correction", href: "/learn/quantum-error-correction" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Toric code", href: "/dictionary/toric-code" },
    { label: "Surface code", href: "/dictionary/surface-code" },
  ],
  relatedPeople: ["alexei-kitaev", "john-preskill", "sergey-bravyi", "peter-shor", "daniel-gottesman", "barbara-terhal"],
  reviewed: "December 2026",
  sources: [
    { title: "MacTutor History of Mathematics: Michael Hartley Freedman (University of St Andrews)", url: "https://mathshistory.st-andrews.ac.uk/Biographies/Freedman.html", note: "Birth date and place, Berkeley 1968, Princeton PhD 1973 under William Browder with thesis title, positions at Berkeley, IAS and UCSD with years, the list of honours with years, and the 1998 move to Station Q." },
    { title: "International Mathematical Union: Fields Medals 1986", url: "https://www.mathunion.org/imu-awards/fields-medal/fields-medals-1986", note: "Fields Medal citation for new methods in four-manifold topology, UCSD affiliation, birth date and place, and the other 1986 medallists Donaldson and Faltings." },
    { title: "US National Science Foundation: National Medal of Science recipient Michael H. Freedman", url: "https://www.nsf.gov/honorary-awards/national-medal-science/recipients/michael-h-freedman", note: "1987 award, UCSD affiliation, citation for the dimension-four Poincaré conjecture, and the White House ceremony on 25 June 1987." },
    { title: "Microsoft Research: Michael Freedman profile", url: "https://www.microsoft.com/en-us/research/people/michaelf", note: "Current title Emeritus Researcher, joined Microsoft in 1997, founding director of Station Q, honours list, exotic R^4 with Donaldson and Kirby, and current roles at Logical Intelligence and Harvard CMSA." },
    { title: "Simons Foundation: Science Lives, Michael Freedman (12 November 2013)", url: "https://www.simonsfoundation.org/2013/11/12/michael-freedman/", note: "Early life, art-to-mathematics switch, Princeton under Browder, 1981 announcement, 1988 Harvard seminar on Witten, joining Microsoft in 1997, directing Station Q since 2005, and the two quotations used here." },
    { title: "KITP, UC Santa Barbara: Microsoft quantum research (29 May 2020)", url: "https://www.kitp.ucsb.edu/news/microsoft-quantum-research", note: "1988 start of his topology-based quantum computing ideas, the 1997 job offer after a Redmond talk, the group’s residence at KITP, adjunct posts and the two-quarter course." },
    { title: "Freedman, “P/NP, and the quantum field computer”, PNAS 95, 98–101 (1998), PubMed Central", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC18139/", note: "Publication date 6 January 1998, the quantum field computer proposal, the cited #P-hardness of the Jones polynomial at roots of unity r ≥ 5, and the stated measurement obstacle." },
    { title: "arXiv:quant-ph/0001071, Simulation of topological field theories by quantum computers", url: "https://arxiv.org/abs/quant-ph/0001071", note: "Authors Freedman, Kitaev and Wang, first posted 20 January 2000, DOI, and the abstract’s conclusion that TQFTs give no more than BQP." },
    { title: "arXiv:quant-ph/0001108, A modular functor which is universal for quantum computation", url: "https://arxiv.org/abs/quant-ph/0001108", note: "Authors Freedman, Larsen and Wang, posted 29 January 2000, universality of Chern–Simons theory at a fifth root of unity and the density of the Jones representation." },
    { title: "arXiv:quant-ph/0101025, Topological Quantum Computation", url: "https://arxiv.org/abs/quant-ph/0101025", note: "Authors Freedman, Kitaev, Larsen and Wang, posted 4 January 2001, built-in physical error correction and the 10^-4 comparison for the standard model." },
    { title: "arXiv:cond-mat/0412343, Topologically-Protected Qubits from a Possible Non-Abelian Fractional Quantum Hall State", url: "https://arxiv.org/abs/cond-mat/0412343", note: "Authors Das Sarma, Freedman and Nayak, posted 14 December 2004, PRL 94, 166802 DOI, the ν = 5/2 Pfaffian proposal and the 10^-30 error estimate." },
    { title: "arXiv:0707.1889, Non-Abelian Anyons and Topological Quantum Computation", url: "https://arxiv.org/abs/0707.1889", note: "Authors Nayak, Simon, Stern, Freedman and Das Sarma, posted 12 July 2007, Reviews of Modern Physics 80, 1083 DOI, and the statement that ν = 5/2 was the main natural candidate." },
    { title: "Microsoft Azure Quantum blog: Microsoft unveils Majorana 1 (19 February 2025)", url: "https://azure.microsoft.com/en-us/blog/quantum/2025/02/19/microsoft-unveils-majorana-1-the-worlds-first-quantum-processor-powered-by-topological-qubits/", note: "Company claims: eight topological qubits, a million-qubit design target, indium arsenide and aluminium devices, 1% readout error, DARPA US2QC, and the Station Q meeting; Freedman is not named." },
    { title: "Scientific American (reproducing Nature): Microsoft claims quantum-computing breakthrough, but some physicists are sceptical", url: "https://scientificamerican.com/article/microsoft-claims-quantum-computing-breakthrough-but-some-physicists-are", note: "What the February 2025 Nature paper did and did not show, the 2021 Delft retraction, and comments from Katsaros, Mourik, Loss, Simon and Nayak." },
  ],
};
