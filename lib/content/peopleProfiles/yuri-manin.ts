import type { Person } from "../people";

export const person: Person = {
  slug: "yuri-manin",
  name: "Yuri I. Manin",
  born: "1937",
  died: "2023",
  birthplace: "Simferopol, Crimea (then in the Soviet Union)",
  nationality: "Russian (Soviet-born; worked in Germany and the United States from the early 1990s)",
  field: "Mathematics: algebraic geometry, number theory, mathematical physics, theory of computation",
  affiliations: [
    "Steklov Mathematical Institute, Moscow (principal researcher, 1960–1993)",
    "Moscow State University (professor, chair of algebra, 1965–1992)",
    "Massachusetts Institute of Technology (professor, 1992–1993)",
    "Max Planck Institute for Mathematics, Bonn (director, later emeritus)",
    "Northwestern University (Board of Trustees Professor, 2002–2011)",
  ],
  era: "foundations",
  shortBio:
    "Soviet-born algebraic geometer whose 1980 book Computable and Uncomputable noted that quantum state spaces grow so fast that quantum automata might be worth studying.",
  whyTheyMatter:
    "Yuri Manin was one of the leading mathematicians of his generation, known for work on Diophantine equations, algebraic geometry and mathematical physics. For quantum computing his importance rests on a few paragraphs. In the introduction to his 1980 Russian book Computable and Uncomputable he argued that a theory of quantum automata was needed, because joining quantum systems makes the space of possible states grow exponentially, far faster than for classical systems. That is the same observation behind Richard Feynman’s 1981 talk on simulating physics. Manin did not propose an algorithm or a machine design, but he saw early that the size of quantum state space was a resource, not only a nuisance, and in 1999 he wrote one of the clearest mathematical expositions of Shor’s factoring algorithm.",
  life: [
    { year: "1937", event: "Born on 16 February in Simferopol, Crimea, according to the Max Planck Institute for Mathematics obituary and his Leopoldina curriculum vitae." },
    { year: "1953", event: "Accepted to Moscow University in the summer and chooses mathematics, as recalled in the Simons Foundation Science Lives feature." },
    { year: "1958", event: "Graduates from Lomonosov Moscow State University, where he studied physics and mathematics." },
    { year: "1960", event: "Receives his doctorate (the Soviet Candidate of Sciences degree) at the Steklov Mathematical Institute in Moscow and begins more than three decades there as a researcher." },
    { year: "1963", event: "Completes his habilitation (the higher Doctor of Sciences degree), wins the Moscow Mathematical Society Prize and proves the Mordell conjecture for function fields using what became the Gauss–Manin connection." },
    { year: "1965", event: "Becomes professor in the chair of algebra at Moscow University, a post the Leopoldina CV lists until 1992." },
    { year: "1967", event: "Awarded the Lenin Prize, the highest state science prize of the Soviet Union at the time." },
    { year: "1970", event: "Presents the obstruction to the Hasse principle now called the Brauer–Manin obstruction at the International Congress of Mathematicians in Nice (published 1971)." },
    { year: "1978", event: "Joins Michael Atiyah, Nigel Hitchin and Vladimir Drinfeld in the ADHM construction of Yang–Mills instantons on the four-sphere." },
    { year: "1980", event: "Publishes Computable and Uncomputable (in Russian) with the Moscow publisher Sovetskoye Radio. Its introduction calls for a mathematical theory of quantum automata." },
    { year: "1987", event: "Receives the Brouwer Gold Medal of the Royal Dutch Mathematical Society." },
    { year: "1992", event: "Leaves Moscow for a professorship at MIT (1992–1993 in the Leopoldina CV; the Simons feature dates the MIT offer to 1991)." },
    { year: "1993", event: "Moves to the Max Planck Institute for Mathematics in Bonn. The Leopoldina CV lists him as director from 1995 to 2005; the MPIM obituary gives other dates for the start of the directorship." },
    { year: "1999", event: "Gives a Bourbaki Seminar talk in June on classical computing, quantum computing and Shor’s algorithm, posted to arXiv on 2 March as quant-ph/9903008. Receives the Rolf Schock Prize." },
    { year: "2002", event: "Shares the King Faisal International Prize for Science (Mathematics) with Peter Shor, receives the Cantor Medal of the German Mathematical Society, and starts teaching at Northwestern University." },
    { year: "2023", event: "Dies on 7 January in Bonn’s mathematical community, aged 85, having stayed active as emeritus director of the Max Planck Institute for Mathematics." },
  ],
  story: [
    {
      heading: "From Simferopol to Moscow University",
      paras: [
        "Yuri Ivanovich Manin was born on 16 February 1937 in Simferopol, the main city of the Crimean peninsula, which then belonged to the Soviet Union. His childhood fell in the years of the Second World War and its aftermath, a period he described in a long conversation with the mathematician David Eisenbud that the Simons Foundation published in its Science Lives series. The Max Planck Institute for Mathematics (MPIM), where he spent the last three decades of his life, gives the same birth date and place in its obituary, and his curriculum vitae at the German National Academy of Sciences Leopoldina agrees.",
        "In the summer of 1953 Manin was accepted to Moscow University and chose to study mathematics. The MPIM obituary says he studied physics and mathematics at Lomonosov Moscow State University and graduated in 1958. That mixed training matters for this profile. Much of his later research sat at the meeting point of pure mathematics and theoretical physics, and his short remark about quantum automata in 1980 came from someone who understood both the algebra of quantum states and the theory of algorithms.",
        "In the Simons conversation Manin explained that he had first expected to work with Alexander Gelfond, a number theorist. The decisive influence turned out to be Igor Shafarevich and his seminar, which the feature calls the most formative influence in Manin’s mathematical life. Shafarevich’s seminar was one of the centres of the Moscow school of algebraic geometry, and its work was later collected in an influential volume published by the Steklov Institute.",
        "Manin moved quickly. The MPIM obituary records a doctorate in 1960 and a habilitation in 1963, both connected with the Steklov Mathematical Institute in Moscow, and the Leopoldina CV lists the same two years. In Soviet terms the first was the Candidate of Sciences degree, roughly a PhD, and the second the Doctor of Sciences, a higher degree that qualifies a scholar to lead research. Reaching both by the age of 26 was rare. In 1963 the Moscow Mathematical Society also gave him its prize.",
        "None of this early work had anything to do with computers. It concerned equations with integer or rational solutions and the geometry of the curves and surfaces those equations define. The route from there to quantum computing was indirect: it passed through mathematical physics, through Manin’s interest in logic and computability, and through a popular science book written for a Soviet publisher of technical literature.",
      ],
    },
    {
      heading: "The Steklov years and the Moscow school",
      paras: [
        "For more than thirty years Manin’s base was the Steklov Mathematical Institute, the main research institute for mathematics of the Soviet Academy of Sciences. The Leopoldina CV lists him as principal researcher there from 1960 to 1993, and from 1965 to 1992 he also held a professorship in the chair of algebra at Moscow University. Teaching and research ran side by side. Matilde Marcolli’s obituary in the EMS Magazine names three of his students who became well known, Michael Tsfasman, Serge Vlăduţ and Mariusz Wodzicki, and mentions that he taught courses in Moscow, at MIT, at the MPIM and at Northwestern.",
        "Recognition came early. In 1967 Manin received the Lenin Prize, then the highest state prize for science in the Soviet Union. His Math-Net.ru profile, the database of the Steklov Institute’s publishing arm, lists him as a corresponding member of the Russian Academy of Sciences and counts 339 publications. The MPIM obituary gives a round figure of more than 300 research papers and 11 books.",
        "The Simons feature mentions two other parts of this period. In the 1960s Manin visited Pisa, where he learned Italian, and later visited Alexander Grothendieck at the IHES near Paris, a meeting that tied him to the most abstract French school of algebraic geometry. The feature also records that a political protest he joined led to the end of his foreign travel for about two decades. For a mathematician whose subject was international, that was a heavy price, and it helps explain why some of his work became known in the West later than it might have.",
        "Moscow mathematics of those decades was famous for its home seminars, long informal meetings in which researchers from different areas talked to each other. Manin took part in that culture and wrote far beyond mathematics: the EMS obituary describes papers on the origin of language, on proposed ancestral languages such as Nostratic, and on psycholinguistics, and an essay collection published in French in 2021 as Les mathématiques comme métaphore. The Simons conversation discusses his interest in the trickster figure of mythology.",
        "This breadth is the background to the 1980 book. Computable and Uncomputable was published by Sovetskoye Radio, a Moscow house that produced technical and cybernetics titles. A writer who was at once an algebraic geometer, a reader of physics and an essayist on language was well placed to notice that the mathematics of quantum states did not fit the mathematics of classical automata.",
      ],
    },
    {
      heading: "The mathematics he was known for, briefly",
      paras: [
        "Manin’s reputation among mathematicians rests on work that has nothing to do with quantum computers, so a short map helps. The descriptions here follow the EMS Magazine obituary and the research summary in his Leopoldina CV.",
        "His first famous result, in 1963, was a proof of the Mordell conjecture for function fields. Mordell’s question asks whether a curve of genus at least two can have infinitely many rational points. Manin settled the analogue in which numbers are replaced by functions, using a tool built from differential equations that Grothendieck later named the Gauss–Manin connection. It describes how the integrals attached to a family of curves change as the curve moves in its family, and it is now standard in algebraic geometry.",
        "In 1970, at the International Congress of Mathematicians in Nice, he showed that an algebraic invariant called the Brauer group can explain why some equations have solutions modulo every prime and over the real numbers but still no rational solution. This failure of the Hasse principle, and the tool that detects it, is called the Brauer–Manin obstruction. His book Cubic Forms appeared in Russian in 1972 and in English in 1974. With Vasilii Iskovskikh he found in 1971 smooth quartic threefolds that are unirational but not rational, the first counterexamples to the Lüroth problem in that dimension.",
        "Later he proposed what are now called the Manin conjectures, developed with Victor Batyrev and with Jens Franke and Yuri Tschinkel around 1989. They predict how many rational points of height at most H a variety has once certain special subvarieties are removed. In the simplest case the count grows like c·H·(log H)^t, where t is one less than the rank of the Picard group, a number that measures how many independent divisor classes the variety has.",
        "On the physics side, he joined Michael Atiyah, Nigel Hitchin and Vladimir Drinfeld in 1978 in the ADHM construction, which classifies instantons, special solutions of the Yang–Mills equations, on the four-dimensional sphere. He showed that quantum groups can be realised as symmetries of quantum spaces, and in 1994, with Maxim Kontsevich, he set out the axioms of Gromov–Witten invariants that underlie quantum cohomology, followed by a 1999 monograph on Frobenius manifolds. The word quantum in these titles refers to deformations inspired by physics, not to quantum computing.",
      ],
    },
    {
      heading: "Leaving Moscow: MIT, Bonn and Northwestern",
      paras: [
        "The end of the Soviet Union changed Manin’s working life. The Simons feature says he accepted a tenured professorship at MIT in 1991 and spent a year in Boston; the Leopoldina CV lists the MIT professorship as 1992–1993. In 1992, the Simons account continues, he agreed to go to Germany to succeed Friedrich Hirzebruch as director of the Max Planck Institute for Mathematics in Bonn.",
        "The exact dates of the Bonn directorship are given differently by different official sources, and this profile does not try to settle them. The Leopoldina CV lists him as a research associate (scientific member) of the MPIM from 1993 to 2005 and as director from 1995 to 2005. The MPIM obituary gives a period starting in 1992 in one place and 1993 in another. All sources agree that he retired as director in 2005 and stayed on as emeritus director and professor until his death.",
        "From 2002 he also spent part of each year at Northwestern University in Evanston, Illinois, as Board of Trustees Professor, a post the Leopoldina CV lists until 2011, followed by emeritus status. The Simons feature describes this as a chance to return to teaching graduate students, which he valued. Northwestern had already given him its Frederic Esser Nemmers Prize in 1994.",
        "Honours accumulated in these years. The Leopoldina CV lists the Rolf Schock Prize of the Royal Swedish Academy of Sciences (1999), the Cantor Medal of the German Mathematical Society (2002), the King Faisal International Prize in Science (2002), the Order Pour le Mérite for Sciences and Arts (2007), the Great Cross of Merit with Star of the Federal Republic of Germany (2008) and the János Bolyai International Mathematical Prize (2010). He was elected to academies in the Netherlands, Germany, France, the United States and the Vatican, among others.",
        "Manin died on 7 January 2023 at the age of 85. The MPIM obituary describes him as an active emeritus director almost to the end. Marcolli titled her EMS obituary “Pierced by a sun ray”, after a line of Salvatore Quasimodo’s poem Ed è subito sera that hung on his office door: each person stands alone, struck by a ray of sun, and suddenly it is evening. For her the image fitted a death that came while he was still full of plans.",
      ],
    },
    {
      heading: "Computable and Uncomputable (1980)",
      paras: [
        "The book that matters for quantum computing appeared in 1980 under the Russian title Vychislimoe i nevychislimoe, published in Moscow by Sovetskoye Radio. Manin’s own 1999 paper cites it in English as Computable and Uncomputable; the reference list of the EMS obituary renders it as Computable and Noncomputable. It was a book about the theory of computation: what it means for a function to be computable, Turing machines and their relatives, and the limits that logic places on algorithms. It was not a physics book, and only a small part of it concerns quantum mechanics.",
        "That small part comes at the end of the introduction. In the appendix of his 1999 arXiv paper, titled as a prehistory of quantum computing, Manin translated into English the last three paragraphs of that introduction. He added a short note of thanks to Alexei Kitaev for the reference. The thanks is a small but telling detail: it suggests that by the late 1990s the passage had dropped out of view even for its author, and that a younger Russian physicist working on quantum computation drew attention back to it.",
        "The translated paragraphs are short and speculative. Manin begins with biology: he suggests that understanding processes such as the copying of DNA might need a mathematical theory of quantum automata, devices that behave deterministically but in highly unusual ways. He then gives his reason, the size of quantum state space, and supports it with a rough count. He quotes an estimate by the Soviet scientist R. P. Poplavskii of how much computation a direct quantum-mechanical treatment of a single methane molecule would need. Finally he lists what a good abstract model should have: unitary evolution on a finite-dimensional space, a tensor product structure for splitting a system into parts, and a way to describe interaction using density matrices and probabilities.",
        "Read with hindsight, the passage contains two of the ideas that define the field. The first is that classical simulation of quantum systems is extremely expensive because the description grows exponentially with the number of parts. The second, less explicit, is that a device whose states live in that enormous space might be able to do things classical automata cannot. Manin does not give an algorithm or a speed-up, and he does not mention factoring, cryptography or any concrete problem. What he gives is a direction for research.",
        "The EMS obituary says plainly that Manin was the first person to suggest the idea of quantum computing, about two years before Feynman, and the Leopoldina CV lists him as an originator of the idea of the quantum computer. Those are statements by colleagues and by Manin’s own academy record. A more cautious reading, used in this profile, is that Manin, Paul Benioff and Richard Feynman reached related ideas independently between 1980 and 1981, each from a different direction.",
      ],
    },
    {
      heading: "Reading the 1980 argument: why quantum state space is so large",
      paras: [
        "The core of Manin’s 1980 reasoning is a counting argument, and it is worth working through because it is the same argument a first course on qubits makes today. In his translation, he says that the quantum state space has far greater capacity than the classical one. A classical system with N possible states, once superpositions are allowed, gives a quantum system whose states form a continuous space. To compare sizes he uses a rough discrete count: if each amplitude can take only c distinguishable values, the quantum version has about c^N states.",
        "The striking step is what happens when two systems are joined. Two classical systems with N₁ and N₂ states give a combined system with N₁ × N₂ states: the counts multiply. For the quantum versions the combined system’s basis has N₁N₂ elements, and its rough state count is c raised to that product, c^(N₁N₂). Each new part multiplies the number of basis states, and the number of quantum states grows as an exponential of that product. Manin concludes from such estimates that a quantum system may be far more complex to simulate than a classical one.",
        "He adds a second, subtler point. A quantum system has no single natural decomposition into parts. The same state of a quantum automaton can be read in many different ways as a state of various virtual classical automata, depending on how one splits the underlying space into factors. In modern language, the tensor product structure is a choice, and different choices expose different patterns of entanglement. This idea sits behind quantum parallelism, although Manin did not use that phrase in 1980.",
        "Modern teaching usually counts a little differently, and the difference is worth stating. Instead of discretising amplitudes into c levels, we say that an n-qubit state is described by 2^n complex amplitudes. The number of real parameters grows exponentially in n, even though the number of physical qubits grows only linearly. Manin’s c^N count and the 2^n amplitude count express the same fact: the description of a joint quantum state is exponentially longer than the list of its parts.",
        "It is also important to say what the counting argument does not show. A huge state space does not mean that a quantum computer can read out all of that information. Measurement returns one outcome from a probability distribution, and a basic result due to Alexander Holevo limits how many classical bits can be retrieved from n qubits to n. Turning size into speed requires interference arranged so that wrong answers cancel and useful answers reinforce. That was the work of the 1990s, from Deutsch and Simon to Shor and Grover, and Manin’s 1999 talk explains exactly that machinery.",
      ],
      worked: {
        title: "Worked example: Manin’s rough state counts for joined systems",
        steps: [
          "Take Manin’s discretised picture and allow each complex amplitude only c = 10 distinguishable values. This number is an illustration; Manin leaves c unspecified.",
          "One classical bit has N = 2 states. Its quantum version has 2 amplitudes, so the rough count is c^N = 10^2 = 100 states.",
          "Join two bits. Classically the counts multiply: 2 × 2 = 4 states. Quantum mechanically the basis has 4 elements, so the rough count is 10^4 = 10,000.",
          "Join three bits. Classically 2 × 2 × 2 = 8 states. Quantum: 10^8 = 100,000,000.",
          "Join ten bits. Classically 2^10 = 1,024 states. Quantum: 10^1024, a number with 1,025 digits.",
          "Compare growth. Adding one bit doubles the classical count. On the quantum side it doubles the exponent, so the count is squared: 10^4 becomes 10^8, and 10^8 becomes 10^16.",
          "This is Manin’s N₁N₂ versus c^(N₁N₂) contrast in numbers. The precise value of c does not change the conclusion; any c greater than 1 gives the same exponential gap.",
        ],
      },
    },
    {
      heading: "The memory wall for simulating qubits",
      paras: [
        "The practical side of Manin’s observation is easy to compute. A classical program that stores the full state of n qubits, usually called a state-vector simulator, must keep one complex number for each of the 2^n basis states. The standard double-precision format uses 8 bytes for the real part and 8 bytes for the imaginary part, so each amplitude needs 16 bytes. That assumption is stated here, not taken from a source; some simulators use single precision and need half as much.",
        "Under that assumption memory grows by a factor of two for every added qubit. Thirty qubits fit in the memory of a well-equipped workstation. Forty qubits need a large computing cluster. Fifty qubits need about eighteen petabytes, beyond the main memory of almost any single machine, and sixty qubits need about eighteen exabytes. The table below gives exact figures, in decimal units (1 GB = 10^9 bytes) with the binary equivalents beside them.",
        "These numbers explain why the simulation argument carried such weight in 1980 and 1981. Manin and Feynman were thinking of molecules and fields with many interacting parts, where n is not 50 but thousands. For such systems the exponential description cannot be stored at all, let alone updated step by step. The natural question is whether nature itself could be used as the computer, since a physical system of n particles evolves its exponentially large state without anyone writing it down.",
        "Two caveats keep this honest. First, a full state vector is the brute-force method. Many quantum states that occur in practice have structure, such as limited entanglement, and tensor network methods and other classical techniques can handle some of them with far less memory. Second, simulating a quantum computer is different from simulating chemistry: a quantum circuit with modest depth may be cheaper to simulate than its qubit count suggests. The table shows the worst case, which is exactly the case Manin had in mind when he spoke of the far greater capacity of quantum state space.",
        "A useful habit when reading claims about quantum hardware is to redo this calculation. Every additional qubit doubles the cost of a full classical description, so the comparison between a device and a supercomputer moves by a factor of two with each qubit, not by a fixed step. The arithmetic is the same 2^n that underlies Manin’s rough count.",
      ],
      table: {
        caption: "Memory for a full state vector of n qubits, assuming 16 bytes per complex amplitude (double precision)",
        head: ["Qubits n", "Amplitudes 2^n", "Bytes (16 × 2^n)", "Decimal size", "Binary size"],
        rows: [
          ["30", "1,073,741,824", "17,179,869,184", "about 17.2 GB", "16 GiB"],
          ["40", "1,099,511,627,776", "17,592,186,044,416", "about 17.6 TB", "16 TiB"],
          ["50", "1,125,899,906,842,624", "18,014,398,509,481,984", "about 18.0 PB", "16 PiB"],
          ["60", "1,152,921,504,606,846,976", "18,446,744,073,709,551,616", "about 18.4 EB", "16 EiB"],
        ],
      },
    },
    {
      heading: "Poplavskii’s methane estimate",
      paras: [
        "Manin’s 1980 passage supports its point with an estimate taken from R. P. Poplavskii, a Soviet author who wrote on the thermodynamics and physics of information processing in the 1970s. In Manin’s translation the estimate says that a quantum-mechanical computation of a single methane molecule would require 10^42 grid points. Poplavskii then assumes about 10 elementary operations per grid point and computation at a very low temperature, and concludes that the energy needed would equal all the energy produced on Earth over a century.",
        "Methane is a small molecule: one carbon atom and four hydrogen atoms. The point of the example is that even this simple object defeats a direct numerical approach. The wavefunction of a molecule depends on the positions of all its electrons at once. If each electron coordinate is put on a grid, the number of grid points for the whole molecule is the number per coordinate raised to the total number of coordinates. That is the same exponential growth as in the qubit table, now in a continuous setting.",
        "The worked example below shows how a number of the size 10^42 can arise. It is a reconstruction for teaching, not Poplavskii’s own derivation, which this profile has not seen. It treats only the electrons and ignores spin and the motion of the nuclei. The point is the scaling, not the exact count.",
        "Two lessons follow. First, a modest grid of 25 points per coordinate already gives an astronomical total once 30 coordinates are combined. Second, faster classical hardware barely dents the problem: a machine a thousand times faster cuts the running time by three powers of ten, while adding one more electron multiplies the grid by another 25^3. This is the structural reason quantum chemistry was the first application named for quantum computers.",
        "Modern computational chemistry does not use naive grids, and clever approximations handle methane easily on a laptop. The estimate is about exact treatment, and its lesson about scaling still holds for strongly correlated molecules where approximations fail. Manin used it in 1980 to justify why a mathematical theory of quantum automata was needed. Feynman’s 1982 paper makes a similar case; Manin’s 1999 introduction cites both Poplavskii and Feynman for the remark that simulating quantum processes on classical computers is computationally infeasible.",
      ],
      worked: {
        title: "Worked example: how 10^42 grid points and a century of energy appear",
        steps: [
          "Methane, CH₄, has 6 electrons from carbon and 1 from each of the 4 hydrogens: 10 electrons in total.",
          "Each electron has 3 spatial coordinates, so the joint wavefunction depends on 10 × 3 = 30 coordinates.",
          "Put g grid points on each coordinate. The full grid then has g^30 points. To reach 10^42 we need g = 10^(42/30) = 10^1.4 ≈ 25.1.",
          "Check: 25^30 ≈ 8.7 × 10^41, close to 10^42. So a grid of only 25 points per coordinate gives Poplavskii’s order of magnitude. (Illustration only; it ignores spin and nuclear motion.)",
          "Poplavskii assumes about 10 operations per grid point, giving roughly 10^42 × 10 = 10^43 elementary operations for one pass.",
          "Suppose a hypothetical classical machine performs 10^18 operations per second, which is the definition of one exa-operation per second. The time is 10^43 / 10^18 = 10^25 seconds.",
          "One year is about 3.156 × 10^7 seconds, so 10^25 seconds is about 3.2 × 10^17 years, more than twenty million times the age of the universe (about 1.4 × 10^10 years).",
          "Adding one electron multiplies the grid by 25^3 = 15,625. No plausible hardware improvement keeps pace with that growth.",
        ],
      },
    },
    {
      heading: "An abstract quantum automaton: what Manin asked for",
      paras: [
        "The last part of Manin’s 1980 passage is the most mathematical. In his translation he insists that the quantum automaton has to be an abstract one. The model should rest only on general quantum principles and should not commit to any particular physical implementation. A mathematician’s instinct shows here: Turing’s machine is useful precisely because it ignores whether the tape is paper or magnetic film.",
        "He then lists what the abstract model should contain. Its evolution should be a unitary transformation on a finite-dimensional Hilbert space, the standard description of a closed quantum system. Splitting the system into virtual parts should correspond to a tensor product decomposition of that space. And because a computing device must interact with its environment and with whoever reads its output, the model must also describe interaction, which he says requires density matrices and probabilities.",
        "These three elements are, in outline, the modern circuit model. A quantum circuit acts on a register whose state space is a tensor product of two-dimensional spaces, one per qubit. Gates are unitary matrices acting on one or two factors. Measurement and noise are handled with density matrices and with the probabilities given by the Born rule. Manin did not define gates, a universal gate set or a notion of running time, but his list of ingredients anticipates the framework that David Deutsch and others built in the following decade.",
        "It is fair to stress what is missing. There is no definition of a quantum Turing machine, no circuit model, no example of a problem a quantum automaton would solve faster, and no discussion of errors. The passage is a programme, a statement of what should be studied, rather than a theorem. The main difficulty, in Manin’s words as translated, is to strike the right balance between mathematical and physical principles.",
        "That modesty explains why the passage had little visible influence on the early literature, which grew mostly from Benioff’s and Feynman’s papers in English and from Deutsch’s 1985 work on a universal quantum computer. It also explains why mathematicians who came to quantum computing later found the passage striking: in a few lines it names exponential state space, tensor factorisation and unitary evolution as the key features, which is exactly how the subject is now taught.",
      ],
    },
    {
      heading: "Manin, Benioff and Feynman: three starting points",
      paras: [
        "Histories of quantum computing usually begin around 1980–1982 with three people working independently. Their papers asked different questions, and the differences are more useful than an argument about who came first.",
        "Paul Benioff, a physicist at Argonne National Laboratory, published in the Journal of Statistical Physics in May 1980 a paper whose title describes the computer as a physical system. According to its abstract on the NASA Astrophysics Data System, it builds a quantum mechanical Hamiltonian model of a Turing machine: for any number N and any Turing machine, a Hamiltonian and initial states are given whose time evolution passes through states matching the first N steps of the computation at regular intervals. Benioff’s question was whether computation could be described within quantum mechanics at all, without dissipation. His machine computes classical functions; it does not use superposition as a resource.",
        "Richard Feynman’s paper Simulating Physics with Computers appeared in the International Journal of Theoretical Physics, volume 21, pages 467–488, in June 1982. Springer’s page records that it was received on 7 May 1981. Feynman asked whether a classical computer could simulate quantum physics efficiently, argued that it could not, and suggested building computers from quantum elements instead. Manin’s 1999 talk cites this paper for the infeasibility of classical simulation and for the expectation that quantum computers would be considerably more powerful.",
        "Manin’s 1980 passage sits between the two. Like Feynman, he focused on the exponential growth of quantum state space and the cost of simulation. Unlike Benioff, he did not propose a concrete Hamiltonian. Unlike Feynman, he wrote in Russian, in a few paragraphs of a book on computability, and he framed the question as one about a mathematical theory of quantum automata, motivated partly by biology.",
        "The table compares the three on facts from opened pages. It deliberately avoids ranking them. What the record supports is that the idea of using quantum mechanics for computation, and the specific point that quantum simulation is classically expensive, arose in at least three places within about eighteen months.",
      ],
      table: {
        caption: "Three early proposals, with dates from the pages opened for this profile",
        head: ["Author", "Publication", "Date", "Language and venue", "Main question"],
        rows: [
          ["Yuri Manin", "Computable and Uncomputable (introduction)", "1980", "Russian book, Sovetskoye Radio, Moscow", "Need for a theory of quantum automata; exponential quantum state space"],
          ["Paul Benioff", "The computer as a physical system (Hamiltonian model of Turing machines)", "May 1980", "English, Journal of Statistical Physics 22", "Can a Turing machine be modelled by quantum Hamiltonian evolution?"],
          ["Richard Feynman", "Simulating Physics with Computers", "Received 7 May 1981; published June 1982", "English, International Journal of Theoretical Physics 21, 467–488", "Can classical computers simulate quantum physics efficiently, and should computers be built from quantum parts?"],
        ],
      },
    },
    {
      heading: "The 1999 Bourbaki talk",
      paras: [
        "Nineteen years after the book, Manin returned to quantum computing in a very different setting. The Bourbaki Seminar in Paris invites mathematicians to explain recent advances to colleagues from other fields, and its talks are published in the series Astérisque. Manin’s talk, Classical computing, quantum computing, and Shor’s factoring algorithm, was given in June 1999, according to a footnote in the paper. He posted it to arXiv on 2 March 1999 as quant-ph/9903008, and it was printed as Exposé 862 in the 1998/99 volume of the seminar, Astérisque 266, pages 375–404, published in 2000.",
        "The abstract describes it as an expository talk written for the Bourbaki Seminar. It begins with classical deterministic computation and complexity, including the P versus NP problem. Section 2 introduces quantum parallelism, crediting David Deutsch with the idea of using a superposition to replace many classical registers, and discusses reversibility, citing Benioff. Section 3 treats four quantum subroutines: initialisation, quantum computation of classical functions, the fast Fourier transform, and Grover’s search, which finds an item among N objects in about c√N steps.",
        "Section 4, the centre of the paper, explains Shor’s algorithm in full mathematical detail, and Section 5 relates Kolmogorov complexity to the spectral properties of computable functions. An appendix gives the English translation of the 1980 passage discussed above. The introduction makes a careful historical claim: the first suggestions for studying quantum models of computation go back at least to 1980.",
        "The style is that of a mathematician writing for mathematicians. Where a physics review might start with photons and spins, Manin starts with the definition of a computable function and treats a quantum computer as a unitary operator on a tensor product of two-dimensional spaces, followed by a measurement that returns a basis vector with probability equal to the squared absolute value of its amplitude. That makes the paper a good bridge for readers who know algebra but not physics.",
        "Kolmogorov complexity appears because it gives a model-independent measure of how complicated an individual object is: the length of the shortest program that produces it. Manin notes that it is not computable but is defined up to an additive constant whatever universal machine is chosen, and that it places basic restrictions on other complexity measures. Linking it with quantum computation was characteristic of his interest in the foundations of computing, which grew stronger in later years.",
      ],
    },
    {
      heading: "Shor’s algorithm in Manin’s notation",
      paras: [
        "Manin’s Section 4 uses M for the number to be factored and t for a random base with 1 < t < M and no common factor with M. The function F(a) = t^a mod M is periodic, and its least period r is the smallest positive number with t^r ≡ 1 (mod M). If r is even and t^(r/2) is not congruent to −1 modulo M, then the greatest common divisor of t^(r/2) + 1 and M is a proper factor of M, and greatest common divisors are cheap to compute classically. Manin quotes the estimate that a random t satisfies these conditions with probability at least 1 − 1/2^(k−1), where k is the number of distinct odd prime factors of M; for any M with at least two such factors this is at least one half.",
        "The quantum part finds r. Manin chooses a register size N = 2^n that is a power of two with M² < N < 2M². The computer prepares an equal superposition of all a from 0 to N − 1, computes t^a mod M reversibly into a second register, applies a Fourier transform to the first register, and measures. The outcome c is likely to lie close to a multiple of N/r. A classical step then finds the best fraction d′/r′ in lowest terms, with r′ < M, that lies within 1/(2N) of c/N, using continued fractions, and uses r′ as a candidate for the period.",
        "Manin is careful about probabilities, which is where many popular accounts go wrong. A single run can fail: c may be 0, or the fraction may reduce so that r′ is a proper divisor of r, or r may turn out odd. He shows that a useful c appears with probability at least of order 1/r², and explains how to repeat runs and, if necessary, pick a new t. He also notes that randomness enters twice, once in the classical choice of t and once in the quantum measurement. Citing later analyses, he states that about 3n qubits suffice to find a factor in time of order n³ with probability close to one.",
        "The worked example runs the whole procedure for M = 15 with t = 7. It is small enough to check by hand, and because the period 4 divides N = 256 exactly, the measurement probabilities come out as clean quarters. Real cases are messier: the period rarely divides N, and the peaks are spread over neighbouring values of c, which is why the continued fraction step and Manin’s probability estimates are needed.",
        "The example also shows the structure Manin emphasised in 1980. The register of 8 qubits holds a superposition over 256 values of a at once, and the Fourier transform makes the amplitudes of wrong values of c cancel exactly. The exponential space is used, but only through interference, and only one number, c, comes out at the end.",
      ],
      worked: {
        title: "Worked example: period finding for M = 15 with t = 7",
        steps: [
          "Check the base: gcd(7, 15) = 1, so t = 7 is allowed.",
          "Powers of 7 modulo 15: 7^0 = 1, 7^1 = 7, 7^2 = 49 ≡ 4, 7^3 ≡ 4 × 7 = 28 ≡ 13, 7^4 ≡ 13 × 7 = 91 ≡ 1. The sequence 1, 7, 4, 13 repeats, so the period is r = 4.",
          "Manin’s condition: r = 4 is even, and 7^(r/2) = 7^2 ≡ 4 (mod 15), which is not −1 ≡ 14. So the base is good.",
          "Classical finish: gcd(4 + 1, 15) = gcd(5, 15) = 5 and gcd(4 − 1, 15) = gcd(3, 15) = 3. Indeed 15 = 3 × 5.",
          "Register size: Manin requires M² < N < 2M², that is 225 < N < 450. The only power of two in that range is N = 256 = 2^8, so n = 8 qubits in the first register.",
          "Quantum step: after computing 7^a mod 15 and applying the Fourier transform on 256 values, the measured c is 0, 64, 128 or 192, each with probability exactly 1/4 (because 256/4 = 64 is a whole number). Every other c has probability 0.",
          "Post-processing: c = 64 gives c/N = 1/4, so r′ = 4, the true period. c = 192 gives 3/4, also r′ = 4. These two outcomes succeed directly, a 50% chance per run.",
          "c = 128 gives 1/2, so r′ = 2, a divisor of the true period; 7^2 ≡ 4, not 1, which shows that 2 is not the period, and the run is repeated (here gcd(7 − 1, 15) = 3 happens to reveal a factor anyway). c = 0 gives no information and the run is repeated.",
        ],
      },
      table: {
        caption: "The function a ↦ 7^a mod 15 used in the example",
        head: ["a", "0", "1", "2", "3", "4", "5", "6", "7", "8"],
        rows: [["7^a mod 15", "1", "7", "4", "13", "1", "7", "4", "13", "1"]],
      },
    },
    {
      heading: "Computation, codes and the 2002 prize with Shor",
      paras: [
        "In the last decades of his life Manin returned often to the theory of computation. The EMS obituary says that computability, classical and quantum information and error-correcting codes became a major interest. Much of this work was joint with Matilde Marcolli, and his Math-Net.ru profile lists, among others, Error-correcting codes and phase transitions (2011), Renormalisation and computation II: time cut-off and the Halting problem (2012) and Kolmogorov complexity and the asymptotic bound for error-correcting codes (2014). The obituary also cites a joint paper on computability questions in the sphere packing problem.",
        "The interest in codes was older. Marcolli records that Manin introduced an asymptotic bound for error-correcting codes, a curve describing which combinations of transmission rate and relative minimum distance can be achieved by infinitely many codes. That work connected coding theory with algebraic curves that have many points over finite fields, an area developed by his students Tsfasman and Vlăduţ. Codes built from such curves later became part of the toolbox of classical coding theory. Quantum error-correcting codes borrow heavily from the same classical theory, although Manin’s own work on codes was classical.",
        "In 2002 the King Faisal Foundation in Riyadh awarded its International Prize for Science, in mathematics, jointly to Manin and to Peter Shor, according to a Physics Today news item of February 2002. The prize carried about 200,000 US dollars. The foundation’s citation, as reported, praised Manin’s contributions across number theory and the mathematical foundations of physics, and credited Shor with connecting number theory to quantum computers through fast factoring. The King Faisal Prize page for Manin quotes the citation’s reference to outstanding fundamental contributions to different fields of mathematics and mathematical physics.",
        "The pairing is a coincidence of the prize cycle rather than a prize for quantum computing as such. Manin’s citation, as quoted on the foundation page and in Physics Today, does not mention his 1980 remark. Still, it is a neat historical fact that the author of an early hint about quantum automata and the author of the algorithm that made the field famous were honoured in the same year by the same prize.",
        "The 1999 Bourbaki talk also stands as Manin’s main contribution to the literature of the field after 1980. It did not introduce new algorithms, but it gave mathematicians a rigorous, self-contained account of what a quantum computer is and why Shor’s algorithm works, at a time when most expositions were written for physicists or computer scientists.",
      ],
    },
    {
      heading: "What the 1980 remark did and did not start",
      paras: [
        "Claims about firsts in science deserve care, and Manin’s case is a good example. Two sources opened for this profile state the priority strongly: the EMS obituary says he was the first person to suggest the idea of quantum computing, and his Leopoldina CV lists him as an originator of the idea of the quantum computer. Both are tributes from his own community, and the 1980 date is solid. The book is cited in Manin’s own 1999 paper with its publisher and year.",
        "What the record does not show is influence on the early literature. The passage was in Russian, a few paragraphs long, inside a book on computability. Benioff’s paper of May 1980 and Feynman’s talk of 1981 were in English, in physics journals, and they are the papers that later work cites. Manin’s own thanks to Kitaev in 1999 suggests that the passage had to be rediscovered. A fair summary is that Manin saw the central point early and independently, and that the field grew from several roots.",
        "The content of the remark has aged well. The exponential growth of quantum state space under composition is the first thing any course on qubits teaches, it is the reason state-vector simulation stalls between 40 and 50 qubits on large classical machines, and it is the main motivation for quantum simulation of chemistry and materials. Manin’s other point, that a quantum system can be decomposed into virtual classical parts in many ways, anticipates the role of entanglement and basis choice.",
        "Equally, the remark does not contain the ideas that made quantum computing a field: a universal model of quantum computation, an algorithm with a proven advantage, the reduction of factoring to period finding, or quantum error correction. Those came from Deutsch, Bernstein and Vazirani, Simon, Shor, Grover, Kitaev and others in the late 1980s and 1990s. Manin’s 1999 exposition is in effect his commentary on how his early intuition was realised by other people.",
        "For a reader new to the subject, the most useful lesson from Manin is methodological. He treated quantum mechanics as a mathematical structure, unitary operators on tensor products, and asked what computational power that structure might hold. That is how the theory of quantum computation is now written, and his two papers, nineteen years apart, mark the beginning and the coming of age of that point of view.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Quantum automata proposal in Computable and Uncomputable",
      year: "1980",
      description:
        "In the last three paragraphs of the introduction to his Russian book on computability, Manin called for a mathematical theory of quantum automata. He argued that quantum state space has far greater capacity than classical state space, that joining systems makes it grow exponentially, and that a good model must be abstract: unitary evolution, tensor product structure for subsystems, and density matrices for interaction. He offered no algorithm, but named the features the field later built on.",
    },
    {
      title: "Exponential cost of classical simulation",
      year: "1980",
      description:
        "Using a rough count in which N classical states become about c^N quantum states, Manin showed that joined quantum systems grow as c^(N₁N₂) while classical ones grow only as N₁N₂. He supported this with Poplavskii’s estimate that a direct quantum calculation for one methane molecule needs about 10^42 grid points. The argument parallels Feynman’s simulation argument of 1981 and is the basis of today’s state-vector memory wall.",
    },
    {
      title: "Bourbaki exposition of quantum computing and Shor’s algorithm",
      year: "1999",
      description:
        "Manin’s Bourbaki Seminar talk, posted as quant-ph/9903008 and published in Astérisque 266 in 2000, gave mathematicians a rigorous account of classical complexity, quantum parallelism, four quantum subroutines and Shor’s factoring algorithm, with careful probability estimates. It also linked Kolmogorov complexity with computable functions and translated his 1980 passage into English, putting the early history on record.",
    },
    {
      title: "Diophantine geometry: Gauss–Manin connection and Brauer–Manin obstruction",
      year: "1963–1971",
      description:
        "Manin proved the Mordell conjecture for function fields in 1963 with a differential-equation tool Grothendieck named the Gauss–Manin connection. At the 1970 International Congress in Nice he showed that the Brauer group obstructs the Hasse principle, the Brauer–Manin obstruction. These results, and his book Cubic Forms, made him one of the central figures of arithmetic geometry, the main reason for his prizes.",
    },
    {
      title: "Manin conjectures on rational points of bounded height",
      year: "c. 1989",
      description:
        "With Batyrev, and with Franke and Tschinkel, Manin formulated predictions for how many rational points of height at most H lie on certain varieties once special subvarieties are removed. In the basic case the count grows like c·H·(log H)^t, with t one less than the rank of the Picard group. These conjectures remain an active research programme in number theory.",
    },
    {
      title: "Mathematical physics: instantons and quantum cohomology",
      year: "1978–1999",
      description:
        "Manin took part in the 1978 ADHM classification of Yang–Mills instantons on the four-sphere with Atiyah, Hitchin and Drinfeld, studied quantum groups as symmetries of quantum spaces, and with Kontsevich in 1994 set out the axioms for Gromov–Witten invariants behind quantum cohomology, later expanded in his 1999 book on Frobenius manifolds. This work shows the physics fluency behind his 1980 remark.",
    },
  ],
  honors: [
    { year: "1963", name: "Moscow Mathematical Society Prize" },
    { year: "1967", name: "Lenin Prize" },
    { year: "1987", name: "Brouwer Gold Medal, Royal Dutch Mathematical Society" },
    { year: "1994", name: "Frederic Esser Nemmers Prize in Mathematics, Northwestern University" },
    { year: "1999", name: "Rolf Schock Prize in Mathematics, Royal Swedish Academy of Sciences" },
    { year: "2000", name: "Member, German National Academy of Sciences Leopoldina" },
    { year: "2002", name: "King Faisal International Prize for Science (Mathematics), shared with Peter Shor" },
    { year: "2002", name: "Georg Cantor Medal, German Mathematical Society" },
    { year: "2004", name: "Fellow, American Academy of Arts and Sciences" },
    { year: "2005", name: "Foreign Member, Académie des Sciences, Paris" },
    { year: "2007", name: "Order Pour le Mérite for Sciences and Arts (Germany)" },
    { year: "2008", name: "Great Cross of Merit with Star of the Federal Republic of Germany" },
    { year: "2010", name: "János Bolyai International Mathematical Prize" },
    { year: "2011", name: "Honorary Member, London Mathematical Society" },
  ],
  publications: [
    { title: "Computable and Uncomputable (Vychislimoe i nevychislimoe), in Russian", year: "1980", venue: "Sovetskoye Radio, Moscow (book)" },
    {
      title: "Classical computing, quantum computing, and Shor’s factoring algorithm",
      year: "1999",
      venue: "arXiv quant-ph/9903008 (talk at the Bourbaki Seminar, June 1999)",
      url: "https://arxiv.org/abs/quant-ph/9903008",
    },
    {
      title: "Classical computing, quantum computing, and Shor’s factoring algorithm (Exposé 862)",
      year: "2000",
      venue: "Séminaire Bourbaki 1998/99, Astérisque 266, pp. 375–404",
      url: "https://www.numdam.org/item/SB_1998-1999__41__375_0/",
    },
    { title: "Cubic Forms: Algebra, Geometry, Arithmetic", year: "1972 (Russian); 1974 (English)", venue: "Book" },
    { title: "Frobenius Manifolds, Quantum Cohomology, and Moduli Spaces", year: "1999", venue: "Book (listed on Math-Net.ru)", url: "https://www.mathnet.ru/eng/person18683" },
    { title: "Kolmogorov complexity and the asymptotic bound for error-correcting codes (with M. Marcolli)", year: "2014", venue: "Journal article (listed on Math-Net.ru)" },
  ],
  legacy: [
    "In quantum computing Manin is remembered for an early, independent statement of the idea that drives the field: quantum state space grows exponentially when systems are combined, so classical simulation is costly and quantum automata may be powerful. His 1980 paragraphs did not create a research community, but the point they make is now the opening lesson of every course on qubits, and the 1980 date places him among the first to make it.",
    "His 1999 Bourbaki talk gave pure mathematicians a rigorous entry point to quantum computation. By treating a quantum computer as a unitary operator on a tensor product followed by measurement, and by checking Shor’s probability estimates carefully, it helped bring the subject into the mainstream of mathematics. Its appendix also put the 1980 passage into English, which is why the early history can be checked today.",
    "Outside quantum computing his legacy is far larger. The Gauss–Manin connection, the Brauer–Manin obstruction and the Manin conjectures are standard parts of arithmetic geometry, and his work on instantons, quantum groups and quantum cohomology shaped mathematical physics. He trained students who became leading figures in coding theory and algebra, and he directed the Max Planck Institute for Mathematics in Bonn for about a decade.",
    "His life also shows how ideas about computation can come from unexpected directions. Manin approached quantum computing not as an engineer or experimental physicist but as a mathematician thinking about what computability means. That angle, questions about structure and limits before questions about hardware, remains one of the main ways the theory of quantum computation advances.",
  ],
  misconceptions: [
    {
      myth: "Manin designed the first quantum computer in 1980.",
      fact: "His 1980 contribution was a few paragraphs in the introduction of a Russian book on computability. It argued that a theory of quantum automata was needed and listed what such a model should contain, but it gave no machine design, no circuit model and no algorithm. Concrete models came from Benioff, Feynman, Deutsch and others.",
    },
    {
      myth: "Feynman alone invented quantum computing, and Manin’s remark was a later rediscovery.",
      fact: "Manin’s book is dated 1980, and Feynman’s paper was received by its journal in May 1981 and published in June 1982. Benioff’s quantum Hamiltonian model of a Turing machine appeared in May 1980. The opened sources support three largely independent starting points rather than a single inventor.",
    },
    {
      myth: "Manin was mainly a quantum computing researcher.",
      fact: "Almost all of his roughly 300 papers and 11 books concern algebraic geometry, number theory and mathematical physics. His prizes, including the Lenin Prize and the Bolyai Prize, recognise that work. Quantum computing appears in a short 1980 passage, the 1999 Bourbaki exposition and some later work on computation.",
    },
    {
      myth: "An exponentially large state space means a quantum computer tries every answer at once and reads them all out.",
      fact: "Measurement returns a single outcome. In Manin’s own account of Shor’s algorithm, the advantage comes from a Fourier transform that makes wrong outcomes cancel, followed by classical post-processing and repeated runs. A large state space is necessary for speed-ups, but it is not enough by itself.",
    },
    {
      myth: "The ‘quantum’ in quantum cohomology and quantum groups refers to quantum computing.",
      fact: "Those terms, central to Manin’s later mathematics, refer to structures inspired by quantum field theory and string theory, such as deformations of classical algebraic objects. They are separate from his remarks on quantum automata.",
    },
  ],
  faq: [
    {
      q: "What exactly did Manin say about quantum computing in 1980?",
      a: "At the end of the introduction to Computable and Uncomputable, Manin suggested that some natural processes might need a mathematical theory of quantum automata. His reason was that quantum state space has far greater capacity than classical state space: joining classical systems multiplies their state counts, while the quantum count grows exponentially. He quoted an estimate that a direct quantum calculation for one methane molecule needs 10^42 grid points, and said the model should be abstract, with unitary evolution, tensor products and density matrices.",
    },
    {
      q: "Was Manin the first person to propose quantum computing?",
      a: "His 1980 book is one of the earliest statements of the idea, and the EMS obituary calls him the first person to suggest it. Paul Benioff’s quantum model of a Turing machine was published in May 1980, and Richard Feynman’s simulation paper was received in May 1981. The fair summary is that all three reached related ideas independently within about eighteen months, asking different questions.",
    },
    {
      q: "Why did Manin’s remark have little early influence?",
      a: "The passage was a few paragraphs in Russian, inside a book on the theory of computability published in Moscow. The early quantum computing literature in English grew from Benioff’s and Feynman’s papers and from Deutsch’s later work. Manin himself, translating the passage in 1999, thanked Alexei Kitaev for the reference, which suggests it had dropped out of view until then.",
    },
    {
      q: "How much memory does it take to simulate n qubits on a classical computer?",
      a: "A full state vector needs 2^n complex amplitudes. At 16 bytes per amplitude in double precision, 30 qubits need about 17.2 GB, 40 qubits about 17.6 TB, 50 qubits about 18.0 PB and 60 qubits about 18.4 EB. Each added qubit doubles the requirement. This is the modern form of the exponential growth Manin described in 1980, though structured states can sometimes be simulated more cheaply.",
    },
    {
      q: "What is the Bourbaki paper quant-ph/9903008 about?",
      a: "It is an expository talk Manin gave at the Bourbaki Seminar in June 1999 and posted to arXiv on 2 March 1999. It covers classical computation and complexity, quantum parallelism, four quantum subroutines (initialisation, computing classical functions, the Fourier transform and Grover’s search), a full treatment of Shor’s factoring algorithm, a section on Kolmogorov complexity, and an appendix translating his 1980 passage. It was published in Astérisque 266 in 2000.",
    },
    {
      q: "How does Manin explain Shor’s algorithm?",
      a: "He reduces factoring a number M to finding the period r of t^a mod M for a random base t. If r is even and t^(r/2) is not −1 modulo M, a greatest common divisor gives a factor. The quantum computer uses a register of size N = 2^n between M² and 2M², computes the function in superposition, applies a Fourier transform and measures. Continued fractions turn the result into a candidate period, with repeated runs when needed.",
    },
    {
      q: "What did Manin and Peter Shor share?",
      a: "Physics Today reported in February 2002 that Manin and Shor shared that year’s King Faisal International Prize for Science in mathematics, worth about 200,000 US dollars. Manin was honoured for contributions across number theory and the mathematical foundations of physics, and Shor for linking number theory with quantum computing through fast factoring. Manin had explained Shor’s algorithm in his 1999 Bourbaki talk.",
    },
    {
      q: "What are the Manin conjectures?",
      a: "They are predictions about how many rational points of bounded height lie on certain algebraic varieties, developed by Manin with Victor Batyrev and with Jens Franke and Yuri Tschinkel around 1989. After removing special subvarieties that contain too many points, the number of points of height at most H is predicted to grow like a constant times H times a power of log H. They are a major theme in number theory and unrelated to quantum computing.",
    },
    {
      q: "Where did Manin work during his career?",
      a: "He spent about three decades at the Steklov Mathematical Institute in Moscow, from 1960, and held a professorship at Moscow University from 1965. After a period at MIT in the early 1990s he moved to the Max Planck Institute for Mathematics in Bonn, which he directed until 2005 and where he remained as emeritus. From 2002 to 2011 he also taught at Northwestern University in Illinois.",
    },
    {
      q: "What was Poplavskii’s methane estimate?",
      a: "Manin quoted the Soviet author R. P. Poplavskii, who estimated that a direct quantum-mechanical computation of one methane molecule would need about 10^42 grid points. Assuming about 10 operations per point and low-temperature computing, Poplavskii concluded that the energy required would match all energy produced on Earth in a century. Manin used it to show how quickly exact quantum simulation becomes impossible on classical machines.",
    },
  ],
  famousQuote: {
    text: "The quantum state space has far greater capacity than the classical one.",
    source: "Yuri Manin, Computable and Uncomputable (1980), in his own English translation in the appendix of “Classical computing, quantum computing, and Shor’s factoring algorithm” (arXiv quant-ph/9903008, 1999); capital letter added at the start of the excerpt",
  },
  related: [
    { label: "A short history of quantum computing", href: "/learn/a-short-history-of-quantum-computing" },
    { label: "Shor’s algorithm", href: "/algorithms/shors-algorithm" },
    { label: "Period finding", href: "/dictionary/period-finding" },
    { label: "Quantum Fourier transform", href: "/algorithms/quantum-fourier-transform" },
    { label: "State-vector simulator", href: "/dictionary/state-vector-simulator" },
    { label: "Multi-qubit systems and tensor products", href: "/learn/multi-qubit-systems-tensor-products" },
    { label: "Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
    { label: "Reversible computation", href: "/learn/reversible-computation" },
    { label: "Hilbert space", href: "/dictionary/hilbert-space" },
    { label: "Timeline", href: "/timeline" },
  ],
  relatedPeople: ["richard-feynman", "paul-benioff", "peter-shor", "alexei-kitaev", "david-deutsch", "alexander-holevo"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Max Planck Institute for Mathematics: obituary for Yuri Ivanovich Manin",
      url: "https://www.mpim-bonn.mpg.de/node/11864",
      note: "Birth date and place, death on 7 January 2023 aged 85, MSU graduation 1958, doctorate 1960 and habilitation 1963, Steklov and MIT posts, Bonn directorship (dates given inconsistently), more than 300 papers and 11 books, list of prizes.",
    },
    {
      title: "Leopoldina: curriculum vitae of Yuri I. Manin (PDF)",
      url: "https://www.leopoldina.org/fileadmin/redaktion/Mitglieder/CV_Manin_Yuri_EN.pdf",
      note: "Dated positions (Steklov 1960–1993, Moscow University 1965–1992, MIT 1992–1993, MPIM 1993–2005 and director 1995–2005, Northwestern 2002–2011), academy memberships, prizes with years, research summary naming him an originator of the quantum computer idea.",
    },
    {
      title: "M. Marcolli, “Pierced by a sun ray: An obituary of Yuri Ivanovich Manin (1937–2023)”, EMS Magazine",
      url: "https://ems.press/content/serial-article-files/28733",
      note: "Mathematical contributions (Gauss–Manin connection 1963, Brauer–Manin obstruction at ICM Nice 1970, Cubic Forms, Lüroth counterexample, Manin conjectures, ADHM, Kontsevich–Manin), students, later work on codes and computability, statement that his 1980 book suggested quantum computing, origin of the title.",
    },
    {
      title: "Simons Foundation, Science Lives: Mathematician Yuri Manin (1937–2023)",
      url: "https://www.simonsfoundation.org/news/yuri-manin/",
      note: "Childhood in Simferopol, entry to Moscow University in 1953, influence of Shafarevich, Grothendieck visit, travel restrictions after a political protest, MIT offer in 1991, succession to Hirzebruch in Bonn in 1992, Northwestern from 2002.",
    },
    {
      title: "Math-Net.ru: Manin, Yuri Ivanovich (person page)",
      url: "https://www.mathnet.ru/eng/person18683",
      note: "Birth date, corresponding membership of the Russian Academy of Sciences, research subjects including codes and complexity, publication count of 339, and titles of later works with Marcolli and the 1999 Frobenius manifolds book.",
    },
    {
      title: "arXiv abstract: Classical computing, quantum computing, and Shor’s factoring algorithm (quant-ph/9903008)",
      url: "https://arxiv.org/abs/quant-ph/9903008",
      note: "Author, submission date 2 March 1999, description as an expository talk for the Bourbaki Seminar, and outline of sections including the appendix on the prehistory of quantum computing.",
    },
    {
      title: "arXiv full text (PDF) of quant-ph/9903008",
      url: "https://arxiv.org/pdf/quant-ph/9903008",
      note: "Appendix translating the 1980 passage (state-space counts, methane estimate, abstract automaton), thanks to Kitaev, June 1999 talk date, Section 3 subroutines, Section 4 notation and probability estimates for Shor’s algorithm, citations of Feynman and Benioff.",
    },
    {
      title: "Numdam: Séminaire Bourbaki 1998/99, Exposé 862 (Astérisque 266)",
      url: "https://www.numdam.org/item/SB_1998-1999__41__375_0/",
      note: "Published version of the Bourbaki talk: Astérisque 266, Exposé 862, pages 375–404, year 2000.",
    },
    {
      title: "King Faisal Prize: Professor Yuri I. Manin",
      url: "https://kingfaisalprize.org/professor-yuri-i-manin/",
      note: "2002 King Faisal International Prize for Science (Mathematics), citation wording on contributions to mathematics and mathematical physics, birth date and place, education at Moscow University and the Steklov Institute.",
    },
    {
      title: "Physics Today: Manin, Shor win King Faisal Prize (February 2002)",
      url: "https://physicstoday.aip.org/news/manin-shor-win-king-faisal-prize",
      note: "Confirms that Manin and Peter Shor shared the 2002 prize in mathematics, the prize value of about 200,000 dollars, and the citation themes for each laureate.",
    },
    {
      title: "Springer: R. P. Feynman, “Simulating physics with computers”, International Journal of Theoretical Physics 21",
      url: "https://link.springer.com/article/10.1007/BF02650179",
      note: "Bibliographic data used in the comparison table: volume 21, pages 467–488, received 7 May 1981, published June 1982.",
    },
    {
      title: "NASA ADS: Benioff, “The computer as a physical system” (Journal of Statistical Physics, 1980)",
      url: "https://ui.adsabs.harvard.edu/abs/1980JSP....22..563B/abstract",
      note: "Title, journal, May 1980 publication date and abstract describing a quantum mechanical Hamiltonian model of Turing machines; volume 22 and page 563 from the bibcode and Manin’s reference list.",
    },
  ],
};
