import type { Person } from "../people";

export const person: Person = {
  slug: "edward-fredkin",
  name: "Edward Fredkin",
  born: "1934",
  died: "2023",
  birthplace: "Los Angeles, California, United States",
  nationality: "American",
  field: "Computer science and physics: reversible computing, conservative logic, cellular automata and digital physics",
  affiliations: [
    "US Air Force (assigned to MIT Lincoln Laboratory)",
    "Bolt Beranek and Newman (BBN)",
    "Information International, Inc. (founder)",
    "Massachusetts Institute of Technology (Project MAC, Laboratory for Computer Science)",
    "California Institute of Technology (visiting distinguished scholar)",
    "Carnegie Mellon University",
    "Boston University",
  ],
  era: "foundations",
  shortBio:
    "Computer pioneer and MIT professor without a degree who, with Tommaso Toffoli, devised conservative logic, the Fredkin (controlled-SWAP) gate and the billiard-ball model of computing.",
  whyTheyMatter:
    "Fredkin asked whether a computer must throw information away, and therefore waste energy, every time it computes. With Tommaso Toffoli he built a complete logic in which nothing is ever lost: every gate can be run backwards and the number of 1s going in equals the number coming out. The three-bit gate at its heart, the Fredkin gate, is now the controlled-SWAP of quantum circuits, used in the swap test that compares two unknown quantum states. He also co-organised the 1981 MIT meeting at which Richard Feynman made his case for quantum simulators, and he spent decades arguing that the universe itself might be a reversible digital process.",
  life: [
    { year: "1934", event: "Born on 2 October in Los Angeles to parents who had emigrated from Russia." },
    { year: "Early 1950s", event: "Enrols at the California Institute of Technology but leaves without a degree; accounts differ on whether he left after his first or his second year." },
    { year: "1953", event: "Joins the US Air Force, where he trains as a fighter pilot and later instructs pilots in tight jet formation flying." },
    { year: "1956", event: "The Air Force sends him to MIT Lincoln Laboratory in Lexington, Massachusetts, where he works on the SAGE air-defence computer." },
    { year: "Late 1950s", event: "After leaving the Air Force, joins Bolt Beranek and Newman in Cambridge, Massachusetts, hired by J. C. R. Licklider; writes an early assembler." },
    { year: "1959", event: "In December sees the prototype DEC PDP-1 at the Eastern Joint Computer Conference in Boston and recommends that BBN buy one." },
    { year: "1960", event: "The paper “Trie memory”, which introduced the trie data structure, appears in Communications of the ACM, volume 3, issue 9." },
    { year: "1961", event: "Founds Information International, Inc., which wrote software for the PDP-1 and later built high-precision film scanners and imaging systems." },
    { year: "1968", event: "Joins the MIT faculty as a full professor of electrical engineering, despite having no bachelor’s degree." },
    { year: "1971–1974", event: "Directs Project MAC, MIT’s programme in time-sharing, operating systems and artificial intelligence, which became the Laboratory for Computer Science." },
    { year: "1980", event: "With Raj Reddy sets up the Fredkin Prize at Carnegie Mellon, including $100,000 for the first computer to beat a reigning world chess champion." },
    { year: "1981", event: "With Tommaso Toffoli organises the Physics of Computation symposium at MIT, where Richard Feynman argues for quantum simulators. On 6 May the journal receives the Fredkin–Toffoli manuscript “Conservative logic”." },
    { year: "1982", event: "“Conservative logic” is published in the International Journal of Theoretical Physics, volume 21, pages 219–253, with an MIT Laboratory for Computer Science byline." },
    { year: "1984", event: "Joins Carnegie Mellon University as a distinguished career professor and receives its Dickson Prize for Science." },
    { year: "1997", event: "IBM’s Deep Blue beats Garry Kasparov and claims the Fredkin Prize; leftover prize money is used to endow two Fredkin professorships at Carnegie Mellon." },
    { year: "2023", event: "Dies on 13 June in Brookline, Massachusetts, aged 88." },
  ],
  story: [
    {
      heading: "Los Angeles, Caltech and the Air Force",
      paras: [
        "Edward Fredkin was born in Los Angeles on 2 October 1934, the son of Russian immigrants, according to the obituary published by Carnegie Mellon’s School of Computer Science in August 2023. The same notice says his early interests were chemistry and physics, and that he enrolled at the California Institute of Technology. He did not stay. Carnegie Mellon says he dropped out in his sophomore year; a feature in Nature by the science writer David Chandler, published on 31 August 2023, says he left after his freshman year. Both agree on the outcome: he never earned an undergraduate degree, a fact that would make his later career at MIT unusual.",
        "Nature dates his entry into the US Air Force to 1953. He trained as a fighter pilot and, by Chandler’s account, became an instructor for pilots flying jets in tight formation. Flying stayed with him for life. Carnegie Mellon recalls that during the DARPA Grand Challenge for self-driving vehicles he flew his own plane low over the desert course so that he could tell Red Whittaker’s team how their robot was doing.",
        "The Air Force soon found a different use for him. In 1956 it sent him to MIT Lincoln Laboratory in Lexington, Massachusetts. The Computer History Museum says he worked there on SAGE, the large air-defence computing network that Lincoln Laboratory helped develop. MIT’s Computer Science and Artificial Intelligence Laboratory (CSAIL), in its 2023 notice, describes his job at Lincoln as that of a computer programmer. Carnegie Mellon’s version is that the military assigned him to the laboratory because of his technical skill rather than keeping him in a cockpit.",
        "This is the first sign of a pattern that runs through his life. Fredkin learned by building and by talking to people, not through formal courses, and he moved between engineering, business and physics without asking for permission. The sources we opened give no details of his schooling before Caltech, his military rank or the exact date he left the Air Force, so this profile does not guess at them. Nature’s chronology places his departure from the service at about 1958, when he moved into the young computer industry around Boston.",
      ],
    },
    {
      heading: "BBN, the PDP-1 and Information International",
      paras: [
        "After the Air Force, Fredkin joined Bolt Beranek and Newman (BBN), an acoustics and computing firm in Cambridge, Massachusetts. The Computer History Museum says he was hired by J. C. R. Licklider, the psychologist who later shaped American funding for interactive computing. Nature reports that at BBN he wrote an early assembler language and worked on artificial intelligence research.",
        "A machine changed his direction. In December 1959, according to the museum, Fredkin saw the prototype of Digital Equipment Corporation’s PDP-1 at the Eastern Joint Computer Conference in Boston and recommended that BBN buy one to support Licklider’s work in psychoacoustics. He went on to work directly with DEC on changes to the machine and wrote an assembler for it called FRAP, short for Fredkin’s Assembly Program. The PDP-1 was small and interactive by the standards of the time, and it became a favourite of early hackers and artificial intelligence researchers.",
        "Around the same time he published the idea for which many computer science students first learn his name. The paper “Trie memory” appeared in Communications of the ACM in September 1960 (volume 3, issue 9, pages 490–499). A trie stores a set of words as a tree in which each level corresponds to one letter, so that words sharing a prefix share a path from the root. Looking up a word takes as many steps as the word has letters, however many words are stored. CSAIL and the Computer History Museum both credit the structure to Fredkin. Tries are still used in spell checkers, autocomplete and the routing tables of internet routers.",
        "In 1961 Fredkin founded his own company, Information International, Inc., usually shortened to III. The museum says it began by writing applications for the PDP-1, and that Ben Gurley, the PDP-1’s designer, left DEC to join III in 1963. Carnegie Mellon describes III as a major early computing business that built high-precision digital-to-film scanners; Nature says it specialised in imaging hardware and software. CSAIL adds that Fredkin was a founder of DECUS, the user society for Digital Equipment computers, and later consulted for IBM, Digital and Motorola. The commercial side of his career paid for much of what followed, including the chess prize described below.",
      ],
    },
    {
      heading: "Professor without a degree: Project MAC",
      paras: [
        "In 1968 Fredkin returned to MIT, this time as a full professor of electrical engineering. Carnegie Mellon’s obituary notes how rare it was to join a faculty at that rank without a bachelor’s degree. Nature makes the same point and adds that his contract limited outside activities to one day a week, which says something about how much else he had going on.",
        "From 1971 to 1974 he directed Project MAC, MIT’s large research programme in time-sharing, operating systems and what was then called machine-aided cognition, a forerunner of artificial intelligence. Both CSAIL and the Computer History Museum give those dates. CSAIL notes that he worked with Jack Dennis on time-sharing, a line of research that Fernando Corbató had started in 1961. Nature records that Project MAC evolved into MIT’s Laboratory for Computer Science, which is the address printed on the 1982 “Conservative logic” paper.",
        "Running Project MAC was not his only job. Nature mentions that Fredkin led a design effort on a reverse-osmosis desalination system and managed New England Television, then the ABC affiliate in Boston. In the late 1960s, it says, he argued for international cooperation on artificial intelligence and tried to convene a meeting of leading thinkers on the subject, which never quite came together. Gerald Sussman, quoted by CSAIL, put his style memorably: Fredkin “had more new ideas each day than most people have in a month,” and Sussman added that most of them were not good ones, but there were always new ones the next day.",
        "In the 1970s Fredkin spent a year as a distinguished scholar at Caltech, where Nature says he became friends with Richard Feynman and Stephen Hawking. The friendship with Feynman mattered for what came next. Both men were interested in the question of what physics allows a computer to do, and both thought that the standard picture of a computer, as a box of switches that throw away information at every step, might be hiding something. The sources we opened do not give the exact year of the Caltech visit, so we leave it undated.",
      ],
    },
    {
      heading: "Carnegie Mellon, Boston University and the Fredkin Prize",
      paras: [
        "Carnegie Mellon says that in 1984 Fredkin left MIT to join its faculty as a distinguished career professor, and that he received the university’s Dickson Prize for Science the same year. Nature adds that he later took a second position at Boston University, where Carnegie Mellon says he taught physics. His 1992 essay “A New Cosmogony” carries a Boston University physics department byline. The Computer History Museum, in its own profile, still lists him as a distinguished career professor of computer science at Carnegie Mellon’s west coast campus.",
        "The Fredkin Prize predates his move. Raj Reddy, quoted by Carnegie Mellon, says that he and Fredkin set it up in 1980, funded by a donation from Fredkin to the university, to reward progress on difficult problems in artificial intelligence. The best known part was $100,000 for the designers of the first computer to beat a reigning world chess champion. It took seventeen years. In 1997 IBM’s Deep Blue defeated Garry Kasparov and claimed the prize. Carnegie Mellon says that the money left over was used to endow two chairs in its School of Computer Science; Tom Mitchell and Red Whittaker were the first Fredkin professors.",
        "The chess prize says something about how Fredkin worked. He was willing to put money behind a clear, testable goal and wait, rather than argue in the abstract about whether machines could think. He applied the same attitude to physics. Instead of debating whether computation must cost energy, he tried to design a computer that, at least on paper, would not.",
        "Carnegie Mellon’s obituary records that Fredkin died on 13 June 2023 in Brookline, Massachusetts, at the age of 88, survived by his wife Joycelin, four children, six grandchildren and a great-grandchild. Nature remarks that his death went largely unnoticed outside a belated obituary in the New York Times, which ran on 4 July 2023 according to MIT News, under a headline describing him as a man who saw the universe as one big computer.",
      ],
    },
    {
      heading: "The 1981 Physics of Computation symposium",
      paras: [
        "In 1981 Fredkin and Tommaso Toffoli, a young Italian electrical engineer who had joined him at MIT, organised a symposium on the physics of computation at MIT. Nature’s 2023 feature names both men as organisers. The meeting brought together computer scientists and physicists who were asking the same uncomfortable question from opposite sides: what does a computation cost in physical terms, and what kinds of computation does physics permit?",
        "Feynman’s talk at that meeting became famous. He argued that a classical computer cannot efficiently simulate quantum systems, and that the natural way around the problem would be to build simulators out of quantum parts. The written version, “Simulating physics with computers”, was received by the International Journal of Theoretical Physics on 7 May 1981 and published in June 1982 in volume 21, pages 467–488. The Fredkin–Toffoli paper “Conservative logic” was received by the same journal one day earlier, on 6 May 1981, and appeared in the same volume, at pages 219–253, in April 1982. The two papers were written for different purposes, but they share a starting point: both treat computing as a physical process governed by the same laws as everything else.",
        "It is worth being precise about what the record shows. The opened sources confirm that Fredkin co-organised the meeting and that Feynman spoke there. They do not show that Fredkin suggested quantum computing to Feynman, and this profile makes no such claim. What can be said is that the symposium placed reversible classical logic, the subject of the Fredkin–Toffoli paper, and quantum simulation side by side. That pairing turned out to be natural. Every quantum gate is reversible, because quantum evolution is reversible, so any classical circuit that is to run on quantum hardware has to be rewritten in a reversible form first. Conservative logic gave a clean classical model of how to do that.",
        "Toffoli is the subject of a separate QuantumAtlas profile, which covers his own gate and the cellular automata machines he built with Norman Margolus. This profile focuses on the parts of the joint work most associated with Fredkin: the controlled-swap gate, the billiard-ball model and his later ideas about digital physics.",
      ],
    },
    {
      heading: "Why ordinary logic wastes energy",
      paras: [
        "To see what problem conservative logic was solving, look at an ordinary AND gate. It takes two bits in and gives one bit out. If the output is 0, you cannot tell whether the inputs were 00, 01 or 10. Information has been destroyed. Physics does not allow information about a closed system to vanish, because the microscopic laws of motion are reversible: from a precise final state you can always run the clock backwards to recover the initial state. So the information that disappears from the logical level must reappear somewhere else, as disorder in the surrounding material, and disorder costs heat.",
        "Fredkin and Toffoli state the rule plainly in their paper: removing one bit of information from the mechanical degrees of freedom of a computer must be accompanied by turning an amount of energy of order kT into heat, where k is Boltzmann’s constant and T the temperature. They also give the conversion between information and thermodynamic entropy, one bit equals k ln 2. The paper notes that computers of its day dissipated roughly 8 to 12 orders of magnitude more energy per operation than this minimum, so the limit was not a practical worry in 1982. Their point was a matter of principle: if logic could be made reversible, there would be no lower bound on dissipation from the logic itself.",
        "The paper puts a number on the loss for a familiar gate. If the two inputs of a NAND gate are random and independent, they carry 2 bits of entropy. The output is 1 three times out of four, so it carries less than one bit. The difference, about 1.189 bits, is what the gate erases each time it fires. The worked example below reproduces that figure and turns it into joules.",
        "The idea that erasure, not computation as such, carries the unavoidable cost goes back to Rolf Landauer at IBM, and Charles Bennett showed in the 1970s that any computation can in principle be made logically reversible. Conservative logic added two things: a specific, physically motivated set of primitives, and a second conservation law on top of reversibility.",
      ],
      worked: {
        title: "Worked example: how much information a NAND gate erases, and what it costs",
        steps: [
          "Inputs: two independent random bits, so each of 00, 01, 10, 11 has probability 1/4. Input entropy = log2(4) = 2 bits.",
          "Output of NAND: 0 only for input 11, so P(out = 0) = 1/4 and P(out = 1) = 3/4.",
          "Output entropy H = −(1/4)log2(1/4) − (3/4)log2(3/4) = 0.5 + 0.311 = 0.811 bits.",
          "Information lost = 2 − 0.811 = 1.189 bits per operation, the figure quoted by Fredkin and Toffoli. An AND gate loses the same amount, since its output is just NAND’s inverted.",
          "Minimum heat per erased bit at room temperature (T = 300 K): kT ln 2 = 1.381 × 10⁻²³ J/K × 300 K × 0.693 ≈ 2.87 × 10⁻²¹ J, about 0.018 electronvolts.",
          "Minimum heat per NAND evaluation = 1.189 × 2.87 × 10⁻²¹ J ≈ 3.4 × 10⁻²¹ J.",
          "Scale check: 10¹⁸ erasures at this limit would dissipate only about 2.9 × 10⁻³ J. Real chips dissipate far more per operation, which is why the paper calls the bound a matter of principle rather than an engineering constraint at the time.",
        ],
      },
    },
    {
      heading: "Conservative logic: reversibility plus conservation",
      paras: [
        "The abstract of “Conservative logic” lists two physical principles that the model must respect. The first is reversibility: the dynamical laws must be invertible, so every state has exactly one predecessor. The second is conservation: certain additive quantities, energy above all, must stay constant as the computation proceeds. The authors argue that a model which builds in both principles is a better guide to designing fast computers than switching theory, which ignores them.",
        "In the binary version of the model, conservation becomes something you can count. Each signal is a 0 or a 1, and every gate and every wire must deliver exactly as many 1s as it receives. The number of 1s in the whole circuit is therefore a constant of the motion, like the total energy of a sealed box of gas. The paper notes that the number of 0s is conserved too, but that this is not an independent fact once the number of 1s and the number of lines are fixed. It also points out that reversibility and conservation are separate properties. A NOT gate is reversible but turns a 0 into a 1, so it does not conserve. A gate that took 10 and 01 to the same output would conserve the count but would not be reversible.",
        "Even a wire is treated carefully. The paper defines a unit wire as an element that carries a bit from one time step to the next: whatever value enters at time t leaves at time t + 1. It is reversible, because running time backwards just carries the bit the other way, and it is conservative, because a 1 stays a 1. Treating delay as a component is a small detail with a big consequence: timing becomes part of the logic, which matters when signals are physical objects that take time to travel.",
        "The authors then ask what can be built from such parts, and answer that the conservative model is computationally universal: any function an ordinary computer can compute can be computed by a conservative circuit, provided you allow two extra kinds of line. Source lines feed in fixed constants, and sink lines carry away outputs you do not need, which the paper calls garbage. Nothing is destroyed. The unwanted information is moved aside rather than erased. The abstract’s headline claim follows: sequential circuits with zero internal power dissipation are possible in principle.",
      ],
    },
    {
      heading: "The Fredkin gate",
      paras: [
        "The primitive that makes conservative logic universal is a three-line gate now named after Fredkin. In the 1982 paper it has a control input u and two data inputs x1 and x2, with outputs v, y1 and y2. The control passes through unchanged, so v = u. The data lines either go straight through or cross over, depending on the control. In the paper’s convention, u = 1 lets x1 and x2 pass straight through, and u = 0 makes them swap places. CSAIL’s description of the gate uses the opposite convention, swapping the two data bits when the first bit is 1, which is also the convention used in quantum circuits. The two versions differ only by a NOT on the control line, and the table below uses the paper’s convention.",
        "Two properties follow immediately. First, the gate is reversible, and in fact it is its own inverse: apply it twice and you get back where you started, because swapping twice is the same as not swapping. Second, it conserves the number of 1s, because it never creates or destroys a value, it only moves the data bits between two wires. The table makes the second point checkable row by row: the count in the last column is always the same as the count of 1s in the inputs.",
        "The gate is often described as a controlled swap or a routing switch. One way to picture it is a railway junction. The control bit sets the points, and the two data bits are trains that either run on their own tracks or cross to each other’s. No train is created, none disappears, and if you know the setting of the points and where the trains ended up you can always say where they started.",
        "Reversible gates had been studied before, and Toffoli’s own three-bit gate, the controlled-controlled-NOT, is also universal for reversible logic. The difference is that the Toffoli gate does not conserve the number of 1s: flipping a target bit turns a 0 into a 1. The Fredkin gate is both reversible and conservative, which is what the billiard-ball model in a later section needs, because there a 1 is a physical ball that cannot be created from nothing.",
      ],
      table: {
        caption: "The Fredkin gate in the 1982 paper’s convention (u = 1: straight through, u = 0: data lines cross). The number of 1s is the same before and after on every row.",
        head: ["u x1 x2 (in)", "v y1 y2 (out)", "1s in", "1s out"],
        rows: [
          ["0 0 0", "0 0 0", "0", "0"],
          ["0 0 1", "0 1 0", "1", "1"],
          ["0 1 0", "0 0 1", "1", "1"],
          ["0 1 1", "0 1 1", "2", "2"],
          ["1 0 0", "1 0 0", "1", "1"],
          ["1 0 1", "1 0 1", "2", "2"],
          ["1 1 0", "1 1 0", "2", "2"],
          ["1 1 1", "1 1 1", "3", "3"],
        ],
      },
    },
    {
      heading: "Building AND, NOT and fan-out from one gate",
      paras: [
        "A gate that only moves bits around looks too weak to compute anything. The trick is to fix some inputs to constants. From the truth table you can read off two formulas, in the paper’s convention: y1 = u·x1 + (not u)·x2, and y2 = u·x2 + (not u)·x1. In words, y1 copies x1 when u is 1 and copies x2 when u is 0. That is a multiplexer, a selector, and selectors are enough to build any logic.",
        "The paper gives the AND construction explicitly. The other two below follow directly from the same formulas, and the reader can check each line against the table. In every case the extra outputs that are not wanted are the garbage that conservative logic carries away rather than erases. Counting them is instructive. To compute one AND you feed in one constant and get two garbage bits out. This overhead is the price of never destroying information.",
        "Fan-out deserves a comment. In ordinary electronics you copy a signal simply by connecting one wire to two gate inputs, and the extra energy comes from the power supply. In a conservative circuit that is not allowed, because it would turn one 1 into two. The Fredkin gate gets round this by drawing the extra 1 from a constant source line. Copying is permitted, but the material for the copy has to come from somewhere. This is the classical relative of a quantum fact: a controlled operation can copy basis states, but there is no gate that clones an arbitrary unknown quantum state.",
        "Garbage can itself be dealt with. Because every gate is reversible, you can compute a result, copy it with a fan-out, and then run the whole circuit backwards to turn the garbage back into the original constants. The paper uses this idea to argue that a garbage-free circuit acting on m argument bits need cost at most about m·kT, rather than an amount that grows like 2^m. The same compute, copy, uncompute pattern is now standard in quantum algorithms, where leftover garbage would otherwise be entangled with the answer and spoil interference.",
      ],
      worked: {
        title: "Worked example: AND, NOT and fan-out from a Fredkin gate with constant inputs",
        steps: [
          "Rules (paper’s convention): v = u, y1 = u·x1 + (not u)·x2, y2 = u·x2 + (not u)·x1.",
          "AND: set u = a, x1 = b, x2 = 0. Then y1 = a·b + (not a)·0 = a·b. Garbage outputs: v = a and y2 = (not a)·b.",
          "Check AND with a = 1, b = 1: input (1,1,0) gives output (1,1,0), so y1 = 1. With a = 0, b = 1: input (0,1,0) gives output (0,0,1), so y1 = 0 and the garbage y2 = 1 records that b was 1.",
          "NOT: set u = a, x1 = 1, x2 = 0. Then y1 = a and y2 = (not a). For a = 0 the input (0,1,0) becomes (0,0,1), so y2 = 1 = not 0.",
          "Fan-out (copy): set u = a, x1 = 0, x2 = 1. Then v = a, y2 = a and y1 = not a. For a = 1: input (1,0,1) becomes (1,0,1), giving two copies of 1 on v and y2.",
          "Count the 1s in the fan-out example: input (1,0,1) has two 1s, output (1,0,1) has two. The second copy of a came from the constant 1 on x2, not from nowhere.",
          "Overhead for a one-bit AND: 1 constant in, 2 garbage bits out, 1 useful result. A circuit of n such gates needs about n constants unless the garbage is uncomputed by running the circuit backwards.",
        ],
      },
    },
    {
      heading: "The billiard-ball model",
      paras: [
        "The second half of “Conservative logic” turns the binary model into mechanics. Imagine identical hard balls moving on a frictionless table without spin, all at the same speed, on paths laid out on a grid. In the paper the balls have radius 1/√2 and move one grid unit per time step, so that two balls arriving together at the right point collide at right angles. A ball present at a given place and time represents a 1; an empty slot represents a 0. Because the balls are never created or destroyed, the number of 1s is automatically conserved, and because elastic collisions obey reversible Newtonian mechanics, the computation can be run backwards.",
        "The basic logic element is the interaction gate. Two balls, p and q, are aimed so that their paths cross. If only one is present, it sails straight on. If both are present, they collide and bounce off along two new paths. The paper labels the four exit points: one carries p and q together (the deflected p), one carries q only when p is absent, one carries p only when q is absent, and the fourth again carries p and q together (the deflected q). In logic terms the outputs are pq, (not p)q, p(not q) and pq. Only four of the sixteen possible patterns on the four exit lines can ever occur, which is exactly the constraint that conservation and reversibility impose.",
        "Fixed mirrors, flat walls that reflect a ball, do the rest. They bend paths, delay balls so that they arrive at the next gate at the right time, and allow two signal paths to cross without interacting. A wire in this model is simply a route that a ball might take, set out by mirrors. The paper reports two ways to build a full Fredkin gate from collisions: one by Feynman and Ressler built on an intermediate switch gate, and one by Norman Margolus built directly on interaction gates.",
        "The most striking sentence in the abstract is its conclusion that the behaviour of a general-purpose digital computer could be reproduced by a perfect gas in a suitably shaped container, given the right starting conditions. The billiard-ball model is formally the same as the atomic model used in the kinetic theory of ideal gases, with balls as molecules and mirrors as container walls. In this model the energy is proportional to the number of balls, so a computation need not use more energy than the information in its argument and result.",
      ],
      table: {
        caption: "The billiard-ball interaction gate. 1 means a ball is present on that path at that time. Ball count in equals ball count out.",
        head: ["p", "q", "Out: pq (deflected p)", "Out: (not p)q", "Out: p(not q)", "Out: pq (deflected q)", "Balls in / out"],
        rows: [
          ["0", "0", "0", "0", "0", "0", "0 / 0"],
          ["0", "1", "0", "1", "0", "0", "1 / 1"],
          ["1", "0", "0", "0", "1", "0", "1 / 1"],
          ["1", "1", "1", "0", "0", "1", "2 / 2"],
        ],
      },
    },
    {
      heading: "What the billiard table could not do",
      paras: [
        "The billiard-ball computer was never meant to be built, and its authors were candid about its weaknesses. The model is exquisitely sensitive to errors. A tiny deviation in a ball’s position or speed grows with every collision, because collisions of round objects amplify small angular errors. After a modest number of collisions, an imperfection far smaller than a ball’s radius would send it down the wrong path. Real systems also have friction, thermal jostling and imperfect mirrors. The model is a proof of principle that reversible, conservative computing is consistent with Newtonian mechanics, not a design.",
        "Three further limits are worth stating plainly. First, zero internal dissipation does not mean zero total energy use. Somebody has to prepare the input balls, supply the constants and, eventually, read out and reset the machine, and resetting a memory to a standard state is an erasure that costs at least kT ln 2 per bit. Conservative logic moves the cost of erasure out of the logic and into the input and output, where it can be minimised, but it does not abolish it.",
        "Second, the garbage problem is real. A naïve conservative circuit produces garbage bits in proportion to the number of gates, and keeping them all costs memory. Running the circuit backwards to clean up roughly doubles the running time. Later work on reversible computing explored trade-offs between time, space and energy, but no free lunch appeared.",
        "Third, the model is classical. A billiard-ball computer cannot hold superpositions, and conservative logic on its own gives no speed-up over ordinary computing. What it supplies to quantum computing is not power but form: a way of writing classical subroutines, such as the arithmetic inside Shor’s algorithm, as reversible circuits that a quantum computer can execute without destroying the interference the algorithm relies on. That is why the Fredkin and Toffoli gates appear in every introductory course on quantum circuits.",
        "It is also fair to note that modern chips did not follow the conservative-logic route. They have become vastly more efficient, but by shrinking transistors and lowering voltages rather than by avoiding erasure. Reversible logic remains a research topic for very low-power electronics and for quantum computing, rather than a mainstream design method.",
      ],
    },
    {
      heading: "From billiards to cellular automata and digital physics",
      paras: [
        "The billiard-ball model led naturally to cellular automata, grids of simple cells that all update at once according to a fixed local rule. In 1984 Norman Margolus, then at the MIT Laboratory for Computer Science, published “Physics-like models of computation” in Physica D (volume 10, pages 81–95). He described a two-dimensional automaton with two states per cell, updated by dividing the grid into two-by-two blocks that alternate between two groupings on successive steps. Isolated 1s travel diagonally, pairs that meet scatter like colliding balls, and a stable square of 1s acts as a mirror. The rule conserves 1s and is reversible. Because the billiard-ball model is universal, Margolus argued, so is the automaton. He credits Fredkin’s billiard-ball model as the mechanical system his automaton was derived from, and cites Fredkin as the first to study reversibility in finite-difference systems of this type.",
        "Fredkin pushed the idea much further. If simple reversible automata can compute anything, perhaps physics itself is such an automaton. Nature reports that he first called this view digital physics and later digital philosophy. In his 1992 essay “A New Cosmogony”, written from the Boston University physics department, he set out what he called Finite Nature: the hypothesis that at some very small scale every physical quantity, including space and time, is discrete and finite. On this view particles are stable patterns in an underlying cellular automaton, and the laws of physics are the visible behaviour of its rule. He openly admitted that the hypothesis was unproven.",
        "The essay goes on to speculate about where such a computer might run. Fredkin calls that place “Other”, outside our universe, and argues that because of results such as the halting problem the process cannot be shortcut: the universe has to run its full course to produce its result. He also estimates a huge mismatch, of around 10^63, between the computing capacity he attributes to space and the amount actually needed to simulate the large-scale universe. These are philosophical proposals, not tested physics, and they should be read that way.",
        "Fredkin was not alone, and not first. Nature notes that Konrad Zuse proposed a similar idea in 1969. Carnegie Mellon summarises Fredkin’s stance as treating everything as bits of information and the universe as one all-encompassing computer, with information more basic than matter and energy. Most physicists remain unconvinced. Discrete models have trouble reproducing the smooth symmetries of relativity and the violations of Bell inequalities seen in experiments without extra assumptions. Nature quotes him late in life on how isolated the view had left him, until Stephen Wolfram took up related ideas.",
      ],
    },
    {
      heading: "Controlled-SWAP in quantum circuits: the swap test",
      paras: [
        "In a quantum computer the Fredkin gate becomes the controlled-SWAP, or CSWAP: if the control qubit is 1, swap the states of two target registers; if it is 0, leave them alone. On basis states it behaves exactly like Fredkin’s classical gate. The new feature is that the control can be in a superposition, so the circuit swaps and does not swap at the same time, and the two branches can interfere.",
        "The best known use is the swap test. In their 2001 paper “Quantum fingerprinting” (arXiv quant-ph/0102001, published in Physical Review Letters), Harry Buhrman, Richard Cleve, John Watrous and Ronald de Wolf used it to compare two quantum fingerprints. The circuit is short: put a control qubit in |0⟩, apply a Hadamard gate, apply a controlled-SWAP to the two registers holding |ψ⟩ and |φ⟩, apply a second Hadamard and measure the control. The paper describes the operation as the controlled-SWAP controlled by the first qubit; it does not use Fredkin’s name, but the gate is the same. The probability of measuring 1 is ½ − ½|⟨ψ|φ⟩|², so outcome 0 has probability ½ + ½|⟨ψ|φ⟩|².",
        "This gives a way to estimate how similar two unknown states are without learning either of them. If the states are identical, outcome 1 never occurs. If they are orthogonal, the two outcomes are equally likely. One run reveals little, but repeating the test on fresh copies gives a statistical estimate of the overlap. Quantum fingerprinting relies on this: two parties can send short quantum states to a referee, who runs the swap test to decide whether their much longer classical strings are equal. The paper shows that this gives an exponential advantage over classical methods in a particular communication setting, the simultaneous message passing model, without shared randomness or entanglement.",
        "The swap test now appears in quantum machine learning proposals, in tests of state purity and in many textbook exercises. It is also a reminder that the classical gate Fredkin designed to avoid wasting energy turned out to be useful for a reason he did not have in mind: it lets superposed control produce interference between two orderings of the same data.",
      ],
      worked: {
        title: "Worked example: the swap test on |ψ⟩ = |0⟩ and |φ⟩ = (|0⟩ + |1⟩)/√2",
        steps: [
          "Start: |0⟩ ⊗ |ψ⟩ ⊗ |φ⟩. After the first Hadamard on the control: (|0⟩ + |1⟩)/√2 ⊗ |ψ⟩|φ⟩.",
          "Controlled-SWAP: (|0⟩|ψ⟩|φ⟩ + |1⟩|φ⟩|ψ⟩)/√2. The control is now entangled with the order of the two states.",
          "Second Hadamard: ½|0⟩(|ψφ⟩ + |φψ⟩) + ½|1⟩(|ψφ⟩ − |φψ⟩).",
          "Probability of 0 = ¼ × (2 + 2|⟨ψ|φ⟩|²) = ½(1 + |⟨ψ|φ⟩|²). This matches the paper’s formula for outcome 1, ½ − ½|⟨ψ|φ⟩|², since the two must add to 1.",
          "Overlap here: ⟨0|φ⟩ = 1/√2, so |⟨ψ|φ⟩|² = 0.5. Then P(0) = ½(1 + 0.5) = 0.75 and P(1) = 0.25.",
          "Run it 1,000 times. Expect about 750 zeros. Estimate of the overlap = 2 × (zeros/1000) − 1 = 2 × 0.75 − 1 = 0.50.",
          "Statistical error: the standard error of P(0) is √(0.75 × 0.25 / 1000) ≈ 0.0137, so the overlap estimate is 0.50 ± 0.027. With 10,000 runs the error falls to about ± 0.0087, ten times the runs for roughly a threefold improvement.",
          "Second case: |φ⟩ = cos 30°|0⟩ + sin 30°|1⟩ gives |⟨ψ|φ⟩|² = cos² 30° = 0.75 and P(0) = 0.875. Identical states give P(0) = 1; orthogonal states give P(0) = 0.5.",
        ],
      },
    },
    {
      heading: "Building a quantum Fredkin gate",
      paras: [
        "In a classical computer a Fredkin gate is easy to wire. In quantum hardware it is expensive. Most quantum processors offer one- and two-qubit gates natively, so a three-qubit gate must be decomposed into those. Raj Patel, Joseph Ho, Franck Ferreyrol, Timothy Ralph and Geoff Pryde, writing in Science Advances in March 2016, state that a quantum Fredkin gate needs at least five two-qubit gates in the standard circuit model, citing earlier work by John Smolin and David DiVincenzo. Since two-qubit gates are typically the noisiest operations on a device, this makes a controlled-SWAP a significant cost in any algorithm that uses it.",
        "The 2016 paper, titled “A quantum Fredkin gate”, reported what the authors describe as the first demonstration of such a gate, using single photons and linear optics. The qubits were stored in photon polarisation. Instead of decomposing the gate into two-qubit pieces, the team added control to a SWAP operation by using path entanglement produced in spontaneous parametric down-conversion. The gate worked probabilistically, succeeding one time in sixteen on average, or one in four if both outputs of a beam splitter were collected, and it needed no extra ancilla photons.",
        "The reported performance gives a sense of where such experiments stood. The overlap between the measured and ideal truth tables was 96 ± 4 per cent. When the inputs were superpositions, the gate produced three-photon GHZ states with fidelities between 0.88 and 0.93, which the authors say were the highest reported for photonic GHZ states at the time, and one of these states violated a Mermin inequality by 24 standard deviations. They also used the gate to estimate the overlap of two target states directly from interference visibility, the same task as the swap test, and to measure the purity of a state by comparing it with an identical copy.",
        "The table below collects dated milestones, from Fredkin’s own work to the quantum controlled-SWAP. Each line comes from a source we opened.",
      ],
      table: {
        caption: "Dated milestones connected to Fredkin’s work (all from sources listed below).",
        head: ["Year", "Milestone", "Key number"],
        rows: [
          ["1960", "“Trie memory” in Communications of the ACM", "Vol. 3, issue 9, pp. 490–499"],
          ["1971–1974", "Fredkin directs Project MAC at MIT", "4 years"],
          ["1980", "Fredkin Prize set up with Raj Reddy", "$100,000 chess award"],
          ["1981", "Conservative logic manuscript received", "6 May 1981"],
          ["1982", "“Conservative logic” published, IJTP vol. 21", "pp. 219–253"],
          ["1984", "Margolus billiard-ball cellular automaton, Physica D vol. 10", "2 states per cell, 2×2 blocks"],
          ["1997", "Deep Blue beats Kasparov and claims the prize", "17 years after the prize was set up"],
          ["2001", "Swap test used in “Quantum fingerprinting”", "P(1) = ½ − ½|⟨ψ|φ⟩|²"],
          ["2016", "Photonic quantum Fredkin gate, Science Advances", "Truth-table overlap 96 ± 4%"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Conservative logic (with Tommaso Toffoli)",
      year: "1982",
      description:
        "A model of computation built on two physical rules: every operation must be reversible, and the number of 1s must be conserved. Published in the International Journal of Theoretical Physics, it showed that such a logic can still compute anything an ordinary computer can, if fixed constants are supplied and unwanted outputs are set aside rather than erased. The authors concluded that circuits with zero internal power dissipation are possible in principle.",
    },
    {
      title: "The Fredkin gate",
      year: "1982",
      description:
        "A three-bit gate whose control bit decides whether two data bits pass straight through or swap places. It is its own inverse, conserves the number of 1s and, with constant inputs, can produce AND, NOT and fan-out, so it is universal for reversible conservative logic. In quantum computing the same operation is the controlled-SWAP, used in the swap test that estimates how close two quantum states are.",
    },
    {
      title: "The billiard-ball model of computing",
      year: "1982",
      description:
        "A thought experiment in which hard balls colliding elastically on a frictionless table, guided by fixed mirrors, carry out logic. A ball present means 1. The interaction gate, two balls whose paths cross, yields the outputs pq, (not p)q, p(not q) and pq. The model showed that reversible universal computing is consistent with Newtonian mechanics, though it is far too sensitive to small errors to build.",
    },
    {
      title: "The trie data structure",
      year: "1960",
      description:
        "A tree for storing words or keys in which each level corresponds to one character, so keys with a common prefix share a path. The paper “Trie memory” appeared in Communications of the ACM in 1960, and MIT CSAIL and the Computer History Museum credit the structure to Fredkin. Tries are still used for autocomplete, spell checking and the longest-prefix matching in internet routing tables.",
    },
    {
      title: "Leadership of Project MAC and the Physics of Computation symposium",
      year: "1971–1981",
      description:
        "Fredkin directed Project MAC, MIT’s programme in time-sharing, operating systems and artificial intelligence, from 1971 to 1974. In 1981 he and Toffoli organised the Physics of Computation symposium at MIT, where Richard Feynman made his argument that quantum systems should be simulated with quantum machines. The meeting set reversible classical logic and quantum simulation side by side at an early date.",
    },
    {
      title: "Digital physics and Finite Nature",
      year: "1990s",
      description:
        "Fredkin argued that space, time and every physical quantity are discrete at some tiny scale, and that the universe may be a reversible cellular automaton whose patterns we see as particles. He first called this digital physics and later digital philosophy. It remains a speculative proposal that most physicists have not adopted, but it inspired work on reversible cellular automata and on information as a basic physical quantity.",
    },
  ],
  honors: [
    { year: "1984", name: "Dickson Prize for Science, Carnegie Mellon University" },
  ],
  publications: [
    {
      title: "Trie memory",
      year: "1960",
      venue: "Communications of the ACM, vol. 3, no. 9, pp. 490–499",
      url: "https://scilit.com/publications/6fe167f92a55d45b5eb26246ba5b9fc4",
    },
    {
      title: "Conservative logic (with Tommaso Toffoli)",
      year: "1982",
      venue: "International Journal of Theoretical Physics, vol. 21, pp. 219–253",
      url: "https://link.springer.com/article/10.1007/BF01857727",
    },
    {
      title: "Digital mechanics",
      year: "1990",
      venue: "Physica D (cited in Fredkin’s “A New Cosmogony”)",
    },
    {
      title: "A New Cosmogony",
      year: "1992",
      venue: "Essay, Department of Physics, Boston University",
      url: "https://people.duke.edu/~ng46/meteorites/nc-meteorites/Ed%20Fredkin%20-%20A%20New%20Cosmogony.pdf",
    },
  ],
  legacy: [
    "Every quantum computation is reversible, so every classical subroutine inside a quantum algorithm has to be written in reversible form. Conservative logic gave one of the earliest complete and physically motivated recipes for doing that, including the compute, copy and uncompute pattern for clearing away garbage. The Fredkin and Toffoli gates are now standard material in introductory quantum computing courses, and the Fredkin gate survives directly as the controlled-SWAP.",
    "The controlled-SWAP is the engine of the swap test, used since at least the 2001 quantum fingerprinting paper to estimate the overlap of two unknown states. Experimentalists have treated the gate as a benchmark in its own right: a 2016 photonic experiment built a quantum Fredkin gate directly, rather than from the five or more two-qubit gates a standard decomposition needs, and used it to measure state overlap and purity.",
    "The billiard-ball model became a standard teaching example for the thermodynamics of computation and led, through Norman Margolus’s 1984 billiard-ball cellular automaton, to a line of work on reversible cellular automata and to special-purpose machines built to run them. That work is covered in more detail in the QuantumAtlas profile of Tommaso Toffoli.",
    "Fredkin’s wider vision, that physics may at bottom be a digital and reversible computation, has not become mainstream physics. It did help keep alive the question of whether information is as fundamental as energy, a theme that runs through quantum information science, black hole physics and the study of the energy cost of computing.",
    "Outside physics, his legacy includes the trie, an early commercial computer company, a decade of influence at MIT’s Project MAC and the chess prize that marked Deep Blue’s 1997 win. Two Carnegie Mellon professorships carry his name.",
  ],
  misconceptions: [
    {
      myth: "The Fredkin gate is a quantum gate that Fredkin invented for quantum computers.",
      fact: "It was introduced as a classical reversible gate in the 1982 paper “Conservative logic” with Tommaso Toffoli, aimed at energy-efficient classical computing. Its quantum version, the controlled-SWAP, came into use later, for example in the 2001 swap test, whose paper does not use Fredkin’s name.",
    },
    {
      myth: "A conservative-logic computer would use no energy at all.",
      fact: "The paper claims zero internal dissipation in principle, inside the logic. Preparing inputs, supplying constants, reading results and resetting memory still cost energy, and erasing a bit costs at least about kT ln 2. The idealised billiard-ball model is also far too sensitive to small errors to build.",
    },
    {
      myth: "Fredkin and Feynman jointly proposed quantum computing at the 1981 MIT conference.",
      fact: "Fredkin co-organised the Physics of Computation symposium with Toffoli, and Feynman gave the talk arguing for quantum simulators. The sources we opened do not show Fredkin proposing quantum computing; his own paper from that period is about reversible classical logic.",
    },
    {
      myth: "The Fredkin gate and the Toffoli gate are interchangeable in every respect.",
      fact: "Both are three-bit reversible gates that are universal for reversible logic, but only the Fredkin gate conserves the number of 1s. The Toffoli gate flips a target bit, which can turn a 0 into a 1. That difference is why the billiard-ball model, where a 1 is a physical ball, uses Fredkin gates.",
    },
  ],
  faq: [
    {
      q: "What is the Fredkin gate in one sentence?",
      a: "It is a three-bit gate in which one control bit decides whether the other two bits stay where they are or swap places, with the control bit itself passed through unchanged. In the 1982 paper the data bits cross when the control is 0; in quantum computing and in MIT CSAIL’s description they swap when the control is 1. The two conventions differ only by a NOT on the control. The gate is reversible, is its own inverse and never changes the number of 1s.",
    },
    {
      q: "Why does it matter that the gate conserves the number of 1s?",
      a: "Conservation was the second physical principle Fredkin and Toffoli built into their model, alongside reversibility. In the billiard-ball version of the model a 1 is a ball, and balls cannot appear or vanish, so any gate used there must conserve 1s. More generally, conservation mirrors the way physical laws conserve energy and other additive quantities. A gate like Toffoli’s controlled-controlled-NOT is reversible but does not conserve 1s, so it cannot be built directly from colliding balls.",
    },
    {
      q: "How can a gate that only swaps bits compute AND?",
      a: "By fixing one input to a constant. In the paper’s convention, feed a into the control, b into the first data line and 0 into the second. The first data output then equals a AND b. The other two outputs, a and (not a) AND b, are garbage: not needed for the answer, but kept rather than destroyed. NOT and copying work the same way with different constants. Because the gate can make AND, NOT and copies, it can build any logic circuit.",
    },
    {
      q: "What is the billiard-ball computer?",
      a: "It is an idealised machine in the 1982 paper in which identical hard balls move at equal speed on a frictionless table and bounce off each other and off fixed mirrors. The presence of a ball at a point and time stands for 1. A collision of two balls acts as a logic gate, and mirrors route and delay the balls. The authors note that this is mathematically the same as the textbook model of an ideal gas, so in principle a gas in a suitably shaped box could compute.",
    },
    {
      q: "Did anyone ever build a billiard-ball computer?",
      a: "Not as a practical device, and none of the sources we opened describes a working mechanical one. The model is unstable: small errors in a ball’s position or speed grow with every collision. Its value is as a proof that reversible, conservative computation is allowed by Newtonian mechanics. Norman Margolus turned it into a cellular automaton in 1984, which can be simulated exactly on ordinary computers because the cells take only the values 0 and 1.",
    },
    {
      q: "What is the swap test and how does it use the Fredkin gate?",
      a: "The swap test estimates how similar two quantum states are. A control qubit is put into superposition with a Hadamard gate, used to control a SWAP of the two states, and then given a second Hadamard and measured. The chance of reading 0 is one half plus one half times the squared overlap of the two states. The controlled-SWAP in the middle is the quantum form of the Fredkin gate. The test was used in the 2001 quantum fingerprinting paper by Buhrman, Cleve, Watrous and de Wolf.",
    },
    {
      q: "Why is a quantum Fredkin gate hard to build?",
      a: "Most quantum hardware offers only one- and two-qubit gates directly, so a three-qubit controlled-SWAP has to be assembled from them. A 2016 Science Advances paper states that this needs at least five two-qubit gates in the standard circuit model, and two-qubit gates are usually the noisiest operations on a device. The same paper reported a photonic gate that avoided the decomposition by using path entanglement, with a truth-table overlap of 96 ± 4 per cent, succeeding one time in sixteen on average.",
    },
    {
      q: "What was Fredkin’s role at the 1981 Physics of Computation meeting?",
      a: "According to Nature’s 2023 feature on his life, Fredkin and Tommaso Toffoli organised the Physics of Computation symposium at MIT in 1981. Richard Feynman’s talk there, published in 1982 as “Simulating physics with computers”, became a founding document of quantum computing. Fredkin and Toffoli’s “Conservative logic” and Feynman’s paper were received by the International Journal of Theoretical Physics a day apart in May 1981 and appeared in the same volume.",
    },
    {
      q: "Did Fredkin really become an MIT professor without a degree?",
      a: "Yes. Carnegie Mellon’s obituary and Nature both state that he joined the MIT faculty as a full professor in 1968 without a bachelor’s degree, having left Caltech early to join the Air Force. His qualifications came from practice: programming at MIT Lincoln Laboratory, work at Bolt Beranek and Newman on the PDP-1, and founding Information International. From 1971 to 1974 he directed Project MAC.",
    },
    {
      q: "What is digital physics, and is it accepted?",
      a: "Digital physics is Fredkin’s name, later replaced by digital philosophy, for the idea that the universe works like a reversible cellular automaton, with space, time and all physical quantities discrete at some tiny scale. His 1992 essay “A New Cosmogony” calls this assumption Finite Nature and admits it is unproven. Konrad Zuse proposed a similar idea in 1969. It is not part of mainstream physics, and no experiment has confirmed it.",
    },
    {
      q: "What was the Fredkin Prize?",
      a: "Raj Reddy says he and Fredkin set it up at Carnegie Mellon in 1980, funded by Fredkin, to reward milestones in artificial intelligence. Its best known award was $100,000 for the designers of the first computer to beat a reigning world chess champion. IBM’s Deep Blue claimed it after defeating Garry Kasparov in 1997, and the leftover money endowed two Fredkin professorships at Carnegie Mellon.",
    },
  ],
  related: [
    { label: "Fredkin gate (dictionary)", href: "/dictionary/fredkin-gate" },
    { label: "Toffoli and Fredkin gates (lesson)", href: "/learn/toffoli-and-fredkin-gates" },
    { label: "Reversible computing", href: "/dictionary/reversible-computing" },
    { label: "Reversible computation (lesson)", href: "/learn/reversible-computation" },
    { label: "The swap test", href: "/algorithms/swap-test" },
    { label: "Toffoli gate", href: "/dictionary/toffoli-gate" },
    { label: "SWAP gate", href: "/dictionary/swap-gate" },
    { label: "Uncomputation", href: "/dictionary/uncomputation" },
    { label: "GHZ state", href: "/dictionary/ghz-state" },
    { label: "A short history of quantum computing", href: "/learn/a-short-history-of-quantum-computing" },
  ],
  relatedPeople: ["tommaso-toffoli", "richard-feynman", "rolf-landauer", "charles-bennett", "paul-benioff"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Carnegie Mellon School of Computer Science: obituary of Edward Fredkin (2023)",
      url: "https://www.cs.cmu.edu/news/2023/fredkin-obituary",
      note: "Birth date and place, death date and place, Caltech and Air Force, Information International’s scanners, 1968 MIT professorship, 1984 CMU appointment and Dickson Prize, Fredkin Prize, Deep Blue in 1997, family.",
    },
    {
      title: "Carnegie Mellon Computer Science Department: SCS mourns loss of Edward Fredkin",
      url: "https://csd.cmu.edu/news/obituary-scs-mourns-loss-of-computer-visionary-entrepreneur-edward-fredkin",
      note: "Cross-checked birth and death details, the Fredkin Prize amount and funding, Raj Reddy’s account, and the endowed Fredkin professorships.",
    },
    {
      title: "MIT CSAIL: Edward Fredkin, MIT professor and Project MAC luminary, dies at 88",
      url: "https://www.csail.mit.edu/node/10773",
      note: "Project MAC directorship 1971–1974, work with Jack Dennis on time-sharing, trie and Fredkin gate descriptions, DECUS and III, consulting roles, Gerald Sussman’s quote.",
    },
    {
      title: "Nature (31 August 2023): Is the Universe a giant (quantum) computer?, by David L. Chandler",
      url: "https://www.nature.com/articles/d41586-023-02646-x.pdf",
      note: "Air Force from 1953, Lincoln Laboratory in 1956, BBN, New England Television, year at Caltech, CMU and Boston University, Fredkin and Toffoli organising the 1981 Physics of Computation symposium at MIT where Feynman spoke, digital physics and Zuse.",
    },
    {
      title: "MIT News clip: New York Times obituary of Edward Fredkin (4 July 2023)",
      url: "https://news.mit.edu/news-clip/new-york-times-735",
      note: "Date and headline of the New York Times obituary and its description of him as a pioneer in artificial intelligence; the Times page itself could not be opened.",
    },
    {
      title: "Computer History Museum: Ed Fredkin (PDP-1 restoration project)",
      url: "https://www.computerhistory.org/pdp-1/ed-fredkin/",
      note: "SAGE work at Lincoln Laboratory, hiring by Licklider at BBN, the December 1959 PDP-1 prototype, the FRAP assembler, founding of III in 1961, Ben Gurley joining in 1963, MIT 1968 and Project MAC 1971–1974. Its birth year differs from the obituaries and was not used.",
    },
    {
      title: "Springer: Fredkin and Toffoli, “Conservative logic”, International Journal of Theoretical Physics 21 (1982)",
      url: "https://link.springer.com/article/10.1007/BF01857727",
      note: "Bibliographic record: authors, MIT Laboratory for Computer Science affiliation, pages 219–253, received 6 May 1981, published April 1982, abstract on reversibility, conservation, zero internal dissipation and the ideal-gas model.",
    },
    {
      title: "Fredkin and Toffoli, “Conservative logic” (full text, Princeton course archive)",
      url: "https://www.cs.princeton.edu/courses/archive/fall04/cos576/papers/fredkin_toffoli82.pdf",
      note: "Fredkin gate truth table and convention, unit wire, conservation of 1s, AND with constants and garbage, billiard-ball interaction gate outputs, mirrors, Feynman–Ressler and Margolus realisations, kT per erased bit and the 1.189-bit NAND figure.",
    },
    {
      title: "Springer: Feynman, “Simulating physics with computers”, International Journal of Theoretical Physics 21 (1982)",
      url: "https://link.springer.com/article/10.1007/BF02650179",
      note: "Received 7 May 1981, published June 1982, pages 467–488, same journal volume as “Conservative logic”.",
    },
    {
      title: "arXiv: Buhrman, Cleve, Watrous and de Wolf, “Quantum fingerprinting” (quant-ph/0102001)",
      url: "https://arxiv.org/abs/quant-ph/0102001",
      note: "Authors, February 2001 submission, link to Physical Review Letters, exponential gap for equality in the simultaneous message passing model.",
    },
    {
      title: "ar5iv full text of “Quantum fingerprinting”",
      url: "https://ar5iv.arxiv.org/html/quant-ph/0102001",
      note: "Swap test circuit (Hadamard, controlled-SWAP, Hadamard, measure) and the probability ½ − ½|⟨φ|ψ⟩|² of outcome 1; confirmed the paper does not use the name Fredkin gate.",
    },
    {
      title: "PubMed Central: Patel et al., “A quantum Fredkin gate”, Science Advances 2, e1501531 (2016)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4820377",
      note: "Photonic controlled-SWAP using path entanglement, success probability 1/16 (1/4 with both outputs), truth-table overlap 96 ± 4%, GHZ fidelities 0.88–0.93, Mermin violation, the five two-qubit gate lower bound, overlap and purity estimation.",
    },
    {
      title: "Margolus, “Physics-like models of computation”, Physica D 10 (1984) (MIT course copy)",
      url: "https://fab.cba.mit.edu/classes/862.16/notes/computation/Margolus-1984.pdf",
      note: "Billiard-ball model cellular automaton: two states, 2×2 blocks, mirrors, conservation and reversibility, universality via the billiard-ball model, and credit to Fredkin.",
    },
    {
      title: "Edward Fredkin, “A New Cosmogony” (1992, Boston University)",
      url: "https://people.duke.edu/~ng46/meteorites/nc-meteorites/Ed%20Fredkin%20-%20A%20New%20Cosmogony.pdf",
      note: "Fredkin’s own statement of Finite Nature, the universe as a cellular automaton, the place he calls Other, the 10^63 missing workload estimate and the citation of his 1990 Physica D paper “Digital mechanics”.",
    },
    {
      title: "Scilit record: “Trie memory”, Communications of the ACM 3(9), 1960",
      url: "https://scilit.com/publications/6fe167f92a55d45b5eb26246ba5b9fc4",
      note: "Journal, volume, issue, pages 490–499, date 1 September 1960 and DOI of the trie paper; authorship credited to Fredkin by CSAIL and the Computer History Museum.",
    },
  ],
};
