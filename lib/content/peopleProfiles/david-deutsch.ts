import type { Person } from "../people";

export const person: Person = {
  slug: "david-deutsch",
  name: "David Deutsch",
  born: "1953",
  birthplace: "Haifa, Israel",
  nationality: "Not stated in the sources we checked (born in Israel; his family moved to England in 1956)",
  field: "Theoretical physics: quantum theory of computation and information, foundations of quantum theory, constructor theory",
  affiliations: [
    "University of Oxford, Department of Physics (non-stipendiary Visiting Professor since 1999)",
    "Centre for Quantum Computation, Clarendon Laboratory, Oxford (founder member)",
    "Wolfson College, Oxford (Honorary Fellow)",
    "University of Texas at Austin (research years before returning to Oxford)",
    "University of Cambridge (undergraduate studies from 1971)",
  ],
  era: "foundations",
  shortBio:
    "Oxford physicist who defined the universal quantum computer in 1985, gave the first quantum algorithm and, with Richard Jozsa, the Deutsch–Jozsa algorithm.",
  whyTheyMatter:
    "Deutsch took the Church–Turing thesis, a statement from logic about what machines can compute, and read it as a claim about physics. If computers are physical objects, the right model of computation must obey the laws of physics, and those laws are quantum. His 1985 paper defined a universal quantum computer on that basis and gave a small task on which it beats any classical machine in a single run, though only half the time. With Jozsa in 1992 he gave a version that always succeeds and grows with the input. He also argues, as his own view, that quantum computation supports the many-worlds reading of quantum theory.",
  life: [
    { year: "1953", event: "Born in Israel; Wolfson College, Oxford, gives the city as Haifa." },
    { year: "1956", event: "His family moves to England, according to the British Computer Society." },
    { year: "1971", event: "Enters the University of Cambridge after winning a round-the-world scholarship at 17; studies physics, then mathematics, and graduates with a first." },
    { year: "1975", event: "Joins Sciama’s group at the Clarendon Laboratory, Oxford, working first on relativity and then on quantum mechanics." },
    { year: "1984", event: "On 13 July, the Royal Society receives his paper on the universal quantum computer, communicated by R. Penrose." },
    { year: "1985", event: "Publishes “Quantum theory, the Church–Turing principle and the universal quantum computer” in Proceedings of the Royal Society A, volume 400." },
    { year: "1989", event: "Publishes “Quantum computational networks” in Proceedings of the Royal Society A, volume 425, setting out quantum gates and networks." },
    { year: "1992", event: "With Richard Jozsa, publishes “Rapid solution of problems by quantum computation” on 8 December, the Deutsch–Jozsa algorithm." },
    { year: "1995", event: "With Adriano Barenco and Artur Ekert, submits “Universality in quantum computation” on 24 May, showing that almost every two-qubit gate is universal." },
    { year: "1997", event: "Publishes his first popular book, The Fabric of Reality." },
    { year: "1998", event: "Receives the Institute of Physics Paul Dirac Prize and Medal and is made a Distinguished Fellow of the British Computer Society." },
    { year: "1999", event: "Becomes a non-stipendiary Visiting Professor of Physics at the University of Oxford." },
    { year: "2008", event: "Elected a Fellow of the Royal Society." },
    { year: "2011", event: "Publishes The Beginning of Infinity." },
    { year: "2012", event: "Posts “Constructor theory” to arXiv on 28 October, proposing to express physics in terms of possible and impossible transformations." },
    { year: "2021", event: "Receives the Institute of Physics Isaac Newton Medal and Prize and is elected a Fellow of the Institute of Physics." },
    { year: "2022", event: "On 22 September, named one of four winners of the 2023 Breakthrough Prize in Fundamental Physics, with Charles Bennett, Gilles Brassard and Peter Shor." },
  ],
  story: [
    {
      heading: "From Haifa to a first in Cambridge",
      paras: [
        "The British Computer Society, which made him a Distinguished Fellow in 1998, says he was born in Israel in 1953 and that his family moved to England in 1956, when he was about three. Wolfson College, Oxford, names the city of his birth as Haifa. None of the pages we opened states his nationality or citizenship, so we do not state one either.",
        "The same British Computer Society page records two details from his school and university years. At 17 he won a “round the world” scholarship, and in 1971 he entered the University of Cambridge. There he studied physics first and then mathematics, graduating with a first-class degree. Wolfson College adds that he studied physics at both Cambridge and Oxford, which fits the next step in his career, a move to the Clarendon Laboratory in Oxford in 1975.",
        "The switch from physics to mathematics fits his later work, which sits on the border between them. The 1985 paper that made his name is half physics, asking what kind of machine the laws of nature allow, and half mathematics, defining that machine precisely enough to prove theorems about it.",
        "There are also things the sources do not say. None of the pages we opened gives the title of a doctoral thesis, the year of a doctorate or the name of a formal supervisor, so we leave those out.",
      ],
    },
    {
      heading: "Sciama’s group, Texas and a paper communicated by Penrose",
      paras: [
        "In 1975 Deutsch joined Sciama’s research group at the Clarendon Laboratory in Oxford. The British Computer Society says that he first worked on relativity and then moved to quantum mechanics. General relativity is a theory in which space and time are themselves dynamical. Deutsch’s later work also asks questions about physics as a whole, such as what any machine allowed by the laws of nature can compute, or what quantum theory says about reality beyond a single laboratory measurement.",
        "For several years after Oxford he worked at the University of Texas at Austin. Wolfson College says he then returned to Oxford, where he lives and works. The British Computer Society adds that he divided his time between Austin and England and was supported by grants and fellowships, among them a Royal Society fellowship. Since 1999 he has been a non-stipendiary Visiting Professor of Physics at Oxford, which means an honorary title without a salary from the university.",
        "The paper that defined the universal quantum computer was received by the Royal Society on 13 July 1984 and appeared in 1985 in Proceedings of the Royal Society of London A, volume 400, pages 97–117. The paper records that it was communicated by R. Penrose, F.R.S. The copy on his website is a 1999 LaTeX edition by Wim van Dam, which gives his later address at the Centre for Quantum Computation.",
        "Wolfson College describes him as a founder member of that Centre for Quantum Computation. His 1995 paper on universality, written with Adriano Barenco and Artur Ekert, gives Clarendon Laboratory addresses for all three authors, and an early laboratory run of his algorithm on a physical device, described further below, was done in Oxford by Jonathan Jones and Michele Mosca, who listed the Centre for Quantum Computing at the Clarendon Laboratory among their affiliations.",
      ],
    },
    {
      heading: "Reading the Church–Turing thesis as physics",
      paras: [
        "The Church–Turing thesis says that every function a human following rules could compute can also be computed by a Turing machine, the idealised device with a tape, a head and a table of rules. Deutsch’s 1985 paper opens by arguing that the thesis quietly makes a claim about the physical world. Computers are physical systems. Saying that a Turing machine can do whatever any of them can do is saying something about the laws of physics.",
        "He therefore restated it as a physical principle, which the paper numbers (1.2): “Every finitely realizable physical system can be perfectly simulated by a universal model computing machine operating by finite means.” Perfectly simulated is stronger than approximately, and operating by finite means rules out machines that cheat by, for example, storing infinite information in one real number.",
        "The surprise in the paper is that classical physics fails this principle in its strong form. In classical mechanics a system’s possible states form a continuum: a pendulum’s angle can take any real value. A Turing machine has only countably many finite inputs. A countable set cannot be matched one-to-one with a continuum, so no Turing machine can perfectly simulate any classical dynamical system. It can approximate one, but the principle as stated asks for more.",
        "Quantum theory changes this because a system with a finite-dimensional state space, such as a collection of qubits, has discrete measurable values even though its states are continuous combinations. Deutsch argued that quantum theory is compatible with the principle in a way classical physics is not, and that the right machine to place at the centre of the principle is a quantum one. The 2021 Isaac Newton Medal citation, as reported by Oxford Physics, credits him with “founding the discipline named quantum computation”.",
      ],
    },
    {
      heading: "What the 1985 universal quantum computer is",
      paras: [
        "Deutsch’s machine, which he called Q, is built to look as much like a Turing machine as possible so that the comparison is fair. It has a finite processor made of two-state observables and an infinite memory tape, also made of two-state observables. Each two-state observable is what we now call a qubit. A further observable records which tape cell is being scanned. The whole machine’s state is a unit vector in a Hilbert space spanned by the computational basis states, and each step of computation applies one fixed unitary operator U. A program is not a separate object: it is the initial state of the memory. One processor bit is set aside to signal that the machine has halted.",
        "With that definition the paper proves or argues several properties. Q can perfectly simulate any physical system whose state space is finite-dimensional. It can simulate other quantum computers to arbitrarily high but not perfect accuracy. It can generate true random numbers, including bits with irrational probabilities, which the paper says a classical hardware random number generator of this kind cannot really do.",
        "Just as important is what Q cannot do. For functions from integers to integers, Q computes exactly the recursive functions, the same set a Turing machine computes. The abstract says its properties “do not include the computation of non-recursive functions”. So quantum computers do not compute anything a classical computer cannot compute in principle. The difference Deutsch found was in how they compute, and in how fast for some tasks. The paper leaves open whether every finite system in the universe can be simulated by Q, and it says that a complexity theory for Q deserves further investigation, so questions of polynomial versus exponential cost were left for later work.",
      ]
    },
    {
      heading: "Quantum parallelism and the first quantum algorithm",
      paras: [
        "The section of the 1985 paper called “Parallel processing on a serial computer” contains the first example of a task on which a quantum computer does something no classical computer can do in the same time. The task is small. Take a function f that turns one bit into one bit. There are four such functions: two are constant (f(0) = f(1)) and two are balanced (f(0) ≠ f(1)). The question is whether f is constant or balanced, which is the same as asking for f(0) ⊕ f(1), where ⊕ means addition modulo 2. Classically you must evaluate f twice, once on each input.",
        "Deutsch’s quantum program prepares the input bit in an equal superposition of 0 and 1 and runs f once on both at the same time, leaving the machine in the state (1/√2)(|0, f(0)⟩ + |1, f(1)⟩). This takes the same time as one classical evaluation. He called this ability quantum parallelism. The catch is that a measurement on that state gives only one value of f, not both. To learn f(0) ⊕ f(1) Deutsch designed a measurement with four possible outcomes, labelled zero, one, fail and error. Outcome zero or one gives f(0) ⊕ f(1) exactly. Outcome fail, which occurs with probability 1/2, tells you nothing, and the probability of error can be made as small as you like.",
        "That is a genuine advantage in one sense: on the half of runs that succeed, one evaluation gave an answer that classically needs two. It is not an advantage on average, and Deutsch said so. The paper shows that for this two-input case quantum parallelism cannot reduce the mean running time, and it conjectures, without proof, that the same bound holds for more inputs. The worked example shows why the average comes out level.",
      ],
      worked: {
        title: "Why the 1985 algorithm ties with classical computing on average",
        steps: [
          "Classical cost: to find f(0) ⊕ f(1) you must evaluate f(0) and f(1). That is exactly 2 evaluations every time.",
          "Quantum cost per run: 1 evaluation of f, on a superposition of both inputs.",
          "Each quantum run succeeds with probability p = 1/2 and fails otherwise. Failed runs are simply repeated.",
          "The number of runs until the first success follows a geometric distribution with mean 1/p = 1/(1/2) = 2 runs.",
          "Expected quantum cost = 2 runs × 1 evaluation per run = 2 evaluations.",
          "So on average both methods use 2 evaluations, though the quantum method finishes in 1 half the time.",
          "This matches the paper’s statement that, for two inputs, quantum parallelism does not lower the mean running time. The interest lay in the principle, not the saving.",
        ],
      },
    },
    {
      heading: "Making the answer certain: phase kickback",
      paras: [
        "In August 1997 Richard Cleve, Artur Ekert, Chiara Macchiavello and Michele Mosca posted “Quantum algorithms revisited” to arXiv. They describe Deutsch’s 1985 procedure as having three outcomes, balanced, constant and inconclusive, with the right answer half the time, and they present what they call an improved version of the first quantum algorithm that always answers balanced or constant. It shows how interference, not parallelism alone, produces the speed-up.",
        "The trick is to put the second qubit, the one that receives f(x), into the state (|0⟩ − |1⟩)/√2. When the gate that maps |x⟩|y⟩ to |x⟩|y ⊕ f(x)⟩ acts on that state, the second qubit does not change at all. Instead the first qubit picks up a sign (−1)^f(x). Physicists call this phase kickback: the function’s value is written into a phase rather than into a bit. A final Hadamard gate on the first qubit turns a difference in sign between |0⟩ and |1⟩ into a difference in which basis state comes out.",
        "Cleve and colleagues frame quantum algorithms this way, as many paths of computation interfering so that wrong answers cancel and the right one is reinforced. That framing does not depend on any interpretation of quantum theory: it is a statement about amplitudes adding and cancelling. The worked example runs the whole calculation for one constant and one balanced function.",
      ],
      worked: {
        title: "Deutsch’s algorithm in the deterministic form of Cleve, Ekert, Macchiavello and Mosca",
        steps: [
          "Start: first qubit |0⟩, second qubit |−⟩ = (|0⟩ − |1⟩)/√2.",
          "Hadamard on the first qubit: |0⟩ becomes (|0⟩ + |1⟩)/√2. Joint state: (|0⟩ + |1⟩)/√2 ⊗ |−⟩.",
          "Apply the f-controlled gate. Because |−⟩ is unchanged by flipping, each branch gains a sign: state becomes [(−1)^f(0)|0⟩ + (−1)^f(1)|1⟩]/√2 ⊗ |−⟩.",
          "Constant case, f(0) = f(1) = 0: first qubit is (|0⟩ + |1⟩)/√2. A Hadamard maps this to |0⟩ exactly. Measuring gives 0 with probability 1.",
          "Balanced case, f(0) = 0, f(1) = 1: first qubit is (|0⟩ − |1⟩)/√2. A Hadamard maps this to |1⟩ exactly. Measuring gives 1 with probability 1.",
          "The other two functions only add an overall sign of −1, which no measurement can see. In general the first qubit ends as (−1)^f(0)|f(0) ⊕ f(1)⟩, as the 1997 paper writes it.",
          "Result: 1 evaluation of f, answer certain. Classical: 2 evaluations. The saving is one query out of two, which is small, but it never fails.",
        ],
      },
    },
    {
      heading: "Deutsch and Jozsa, 1992: a gap that grows with the input",
      paras: [
        "The one-bit problem saves one query. To show that the gap between quantum and classical computing can grow large, Deutsch and Richard Jozsa published “Rapid solution of problems by quantum computation” in Proceedings of the Royal Society A, volume 439, pages 553–558, dated 8 December 1992. The abstract describes a class of problems that quantum computation solves with certainty in exponentially less time than any classical deterministic computation.",
        "The problem takes a function f from n-bit strings to one bit, with a promise: f is either constant, giving the same output on all 2ⁿ inputs, or balanced, giving 0 on exactly half the inputs and 1 on the other half. You must decide which. A classical deterministic algorithm, in the worst case, may see the same output on the first half of all inputs and still not know, because the next input could break the pattern. Cleve and colleagues state the worst-case classical cost as 2ⁿ⁻¹ + 1 evaluations. The quantum algorithm needs one. Cleve and colleagues also note that the original 1992 algorithm used two applications of the f-controlled operation, while their streamlined version uses one.",
        "The quantum method is the one-bit trick applied to n qubits at once. Put n qubits in an equal superposition of all 2ⁿ inputs with Hadamard gates, apply f once with phase kickback so each input x carries the sign (−1)^f(x), then apply Hadamards again and measure. The amplitude of the all-zeros outcome is the average of those signs. If f is constant, every sign is the same and the average has size 1, so you see all zeros every time. If f is balanced, half the signs are + and half are −, they cancel exactly, and the all-zeros outcome never appears.",
      ],
      worked: {
        title: "Deutsch–Jozsa with n = 3 qubits and a balanced function",
        steps: [
          "Inputs: the 8 strings 000, 001, …, 111. Choose the balanced function f(x) = x₁ ⊕ x₂ ⊕ x₃ (parity). Its outputs in order are 0, 1, 1, 0, 1, 0, 0, 1: four 0s and four 1s.",
          "After the first Hadamards each input has amplitude 1/√8. After the query each carries the sign (−1)^f(x): +, −, −, +, −, +, +, −.",
          "After the final Hadamards, the amplitude of outcome 000 is (1/8) × (sum of the signs) = (1/8) × (4 − 4) = 0. So 000 is never measured.",
          "In fact all the amplitude lands on one string. For outcome 111 every term matches the parity sign, so the amplitude is (1/8) × 8 = 1. The measurement gives 111 with certainty.",
          "For a constant function such as f(x) = 0, the signs are all +, the 000 amplitude is (1/8) × 8 = 1, and 000 appears with certainty.",
          "Decision rule: see 000 means constant, anything else means balanced. Quantum queries used: 1.",
          "Classical worst case for n = 3: 2³⁻¹ + 1 = 5 queries, because four equal answers are still consistent with a balanced function.",
        ],
      },
      table: {
        caption: "Queries needed to decide the Deutsch–Jozsa problem with certainty (classical worst case 2ⁿ⁻¹ + 1, as stated by Cleve et al.)",
        head: ["Input bits n", "Number of inputs 2ⁿ", "Classical deterministic worst case", "Quantum (Deutsch–Jozsa)"],
        rows: [
          ["1", "2", "2", "1"],
          ["3", "8", "5", "1"],
          ["10", "1,024", "513", "1"],
          ["20", "1,048,576", "524,289", "1"],
          ["30", "1,073,741,824", "536,870,913", "1"],
        ],
      },
    },
    {
      heading: "What the 1992 result did not show",
      paras: [
        "The 1992 abstract is careful: the comparison is with classical deterministic computation, and the answer must be certain. Drop either condition and the gap shrinks sharply. A classical computer that may toss coins can query random inputs and guess constant if all outputs agree; it is wrong only when a balanced f happens to give matching samples, a chance that roughly halves with each extra query.",
        "This means the Deutsch–Jozsa problem does not by itself show that quantum computers beat every classical method. It still gave a clean, provable gap that grows exponentially with input size.",
        "A second limit is the model. Both the 1985 and 1992 algorithms count queries to a black box, sometimes called an oracle, that computes f. They say nothing about the cost of building that box from gates, so query speed-ups are statements about information gathering, not total running time on hardware.",
        "A third limit is usefulness. The promise that f is either constant or balanced is artificial, and no practical task was offered in either paper. Their value was as proofs of principle built from three steps: superposition, a query with phase kickback, and interference. QuantumAtlas’s pages on Simon’s algorithm, Bernstein–Vazirani and Shor’s algorithm cover other algorithms built on queries and interference.",
      ],
      worked: {
        title: "How well a coin-tossing classical computer does on the same problem",
        steps: [
          "Take n = 10, so there are 1,024 inputs. A balanced f has 512 zeros and 512 ones.",
          "Strategy: query k different random inputs. If all outputs agree, answer constant; otherwise answer balanced (that answer is then certainly right).",
          "Error happens only if f is balanced and all k samples come from the same half. Probability = 2 × C(512, k) / C(1024, k), where C is the binomial coefficient.",
          "For k = 2: 2 × (512 × 511 / 2) / (1024 × 1023 / 2) = 0.4995, about one half.",
          "For k = 5: the formula gives 0.0619, close to the simple estimate 2^(1 − 5) = 0.0625.",
          "For k = 10: the formula gives 0.00187, under 0.2 per cent. For k = 20 it gives about 1.6 in a million.",
          "So 20 random classical queries already give a very reliable answer, against 513 for a deterministic guarantee and 1 for the quantum algorithm. The exponential gap in the 1992 abstract is real, but it is a gap against certainty, not against reasonable confidence.",
        ],
      },
    },
    {
      heading: "Gates, networks and universality, 1989 to 1995",
      paras: [
        "A Turing machine with a tape is awkward to design algorithms with. Classical computing mostly uses circuits of logic gates instead. In 1989 Deutsch published “Quantum computational networks” in Proceedings of the Royal Society A, volume 425. Oxford Physics, reporting his 2021 Institute of Physics medal, describes it as setting out the theory of quantum computational gates and networks. The 1995 paper by Deutsch, Barenco and Ekert summarises the model it introduced: qubits are carried inertly between active components, the gates, much as wires carry bits between classical logic gates. Modern circuit diagrams use the same picture.",
        "A network model raises the question of which gates are enough. Classically, NAND alone is enough for any logic circuit. The University of Oxford’s 2022 prize announcement says Deutsch showed a universal quantum computer is equivalent to a network of surprisingly few quantum gates. The 1995 paper adds that he had conjectured that almost all three-qubit gates are universal, meaning that one such gate, used repeatedly on different qubits, can approximate any operation on any number of qubits.",
        "“Universality in quantum computation”, submitted to arXiv on 24 May 1995 with Adriano Barenco and Artur Ekert, confirmed and strengthened that conjecture for gates on two qubits. A gate on two qubits is a 4 × 4 unitary matrix, and the set of all of them, U(4), is a 16-dimensional space. The authors show that the gates that fail to be universal lie on a lower-dimensional subset of that space, like a line drawn on a sheet of paper. A randomly chosen two-qubit gate is universal with probability one, provided qubits can also be swapped.",
        "The paper is honest about what it leaves open. It does not fully classify the non-universal gates, only conjecturing that they are gates acting on single qubits and classical gates. It notes that universality depends on the hardware: in a quantum-dot device moving a qubit is itself a computation, so the swap cannot be assumed free. And it flags efficiency and error correction as open questions.",
      ]
    },
    {
      heading: "1998: the algorithm runs on two nuclear spins",
      paras: [
        "Deutsch’s small problem was an early target for hardware. In January 1998 Jonathan Jones and Michele Mosca, both at Oxford and both listing the Centre for Quantum Computing at the Clarendon Laboratory among their affiliations, posted a paper on running a quantum algorithm for Deutsch’s problem on a nuclear magnetic resonance (NMR) quantum computer. They presented it as the first successful implementation of a quantum algorithm on a physical system; that is their description of their own result.",
        "Their two qubits were the spins of two hydrogen nuclei in the pyrimidine base cytosine. The sample was a 50 millimolar solution of cytosine in heavy water, D₂O. Exchange with the solvent replaces most of cytosine’s hydrogen atoms with deuterium, leaving two isolated ¹H spins that act as qubits. The experiment ran at 20 °C on a spectrometer with a 500 MHz proton frequency. The two spins differed in resonance frequency by 763 Hz and were coupled with a J-coupling of 7.2 Hz.",
        "Jones and Mosca stated Deutsch’s problem as distinguishing constant from balanced one-bit functions, and they credit the deterministic one-query form to sources including Cleve and colleagues. Their results were qualitative: the control spin ended in |0⟩ for constant functions and in |1⟩ for balanced ones, as expected. They report no numerical fidelity and judged imperfections from pulses, signal loss and decoherence not a major problem for so small a system.",
      ],
      table: {
        caption: "Experimental parameters reported by Jones and Mosca (arXiv quant-ph/9801027)",
        head: ["Quantity", "Value"],
        rows: [
          ["Qubits", "2 (two ¹H nuclear spins)"],
          ["Molecule", "Cytosine, 50 mM in D₂O"],
          ["Temperature", "20 °C"],
          ["Spectrometer proton frequency", "500 MHz"],
          ["Spin–spin J-coupling", "7.2 Hz"],
          ["Resonance frequency difference", "763 Hz"],
          ["Problem", "Deutsch’s problem (constant or balanced one-bit function)"],
        ],
      },
    },
    {
      heading: "Many worlds: Deutsch’s argument and its limits",
      paras: [
        "Deutsch has argued since his 1985 paper that the right reading of quantum theory is Hugh Everett’s, often called many worlds. This section presents that as his view. In the 1985 paper he wrote that “Quantum theory is a theory of parallel interfering universes.” He argued that quantum parallelism strains every interpretation of quantum theory except Everett’s: when a quantum computer produces an answer that depends on f(0) and f(1) after one evaluation, he asks where the two evaluations happened. On his reading, each was computed in a different universe, and the interference at the end combines them.",
        "Later descriptions keep that framing. Oxford Physics, reporting his 2021 Isaac Newton Medal, says he used Everett’s multiverse interpretation and argued that interactions between coexisting worlds form a new mode of computation, and it describes the 1992 work with Jozsa as using multiple branches of the multiverse. The Royal Society’s page on him describes his two popular books as being about Everettian, or many-universes, quantum theory together with evolution, computation and knowledge.",
        "The calculations in this profile do not depend on that conclusion. The worked examples used only state vectors, unitary gates, amplitudes that add and cancel, and the rule that probabilities are squared amplitudes. None needed a decision about whether the other branches are real worlds. The predictions come out the same.",
        "Deutsch’s 1985 argument is about explanation rather than prediction: he held that only Everett’s reading explains where the computation happens. QuantumAtlas’s page on quantum interpretations sets out the main alternatives.",
      ],
    },
    {
      heading: "Constructor theory: possible and impossible tasks",
      paras: [
        "Since 2012 Deutsch has also worked on what he calls constructor theory, which the Royal Society describes as a newer field. Its founding paper, “Constructor theory”, was posted to arXiv on 28 October 2012. What follows is his proposal, not settled physics.",
        "Most physics works by giving initial conditions and laws of motion and predicting what happens next. Deutsch proposes instead to state the laws of physics as claims about which transformations are possible and which are impossible. The basic object is a task, a list of input states each paired with the output state it should become. A constructor is anything that can carry out a task and keep its ability to do so again, the way a catalyst speeds a reaction without being used up. A task is possible if the laws of nature put no limit short of perfection on how well it can be done, and impossible otherwise.",
        "The paper proposes several principles in this language. One is that every regular network of possible tasks is itself a possible task. Another is a restated Turing principle: that a computer able to simulate any physical system is physically possible, which echoes his 1985 principle. Information is defined by which tasks a medium allows, such as copying, and an interoperability principle says that two information media combined form another. The abstract lists hoped-for payoffs: a theory of information covering classical and quantum cases, computation extended to all physical transformations, and a link between conservation laws and practical bans such as perpetual motion machines.",
        "The paper is frank about limits. It treats only classical information and defers quantum information to later work. It conjectures but does not prove the existence of a universal constructor. And it says plainly that the principles it proposes may be false.",
      ],
    },
    {
      heading: "Books, honours and the view from 2026",
      paras: [
        "The Royal Society lists two popular books, The Fabric of Reality (1997) and The Beginning of Infinity (2011), on Everettian quantum theory, evolution, computation and the creation of knowledge, and notes that he has given three TED talks. From May 2006 to December 2011 he sat on the editorial board of Proceedings of the Royal Society A, which had published his 1985, 1989 and 1992 papers.",
        "In 1998 he received the Institute of Physics Paul Dirac Prize and Medal and a British Computer Society Distinguished Fellowship. Later honours include the Fourth International Award on Quantum Communication (2002), the Edge of Computation Science Prize (2005), Fellowship of the Royal Society (2008), the ICTP Dirac Medal and Prize (2017), the Micius Quantum Prize (2018) and the Institute of Physics Isaac Newton Medal and Prize (2021).",
        "The 2021 citation, reported by Oxford Physics on 29 November 2021, also credits him with establishing the idea now known as the qubit. On 22 September 2022 the University of Oxford announced that he was one of four winners of the 2023 Breakthrough Prize in Fundamental Physics, with Charles Bennett of IBM, Gilles Brassard of the Université de Montréal and Peter Shor of MIT. The prize page’s citation reads “For foundational work in the field of quantum information”, and each Breakthrough Prize is worth $3 million. Deutsch said in the announcement that the field gives “a new mode of explanation and understanding of the physical world”.",
        "Oxford Physics’s 2021 article credits his work with leading to commercial quantum computers built by large companies and governments. That is the department’s view, not a measured outcome. What can be checked is narrower: the universal quantum computer, the network model and the first quantum algorithms trace to his papers of 1985 to 1995.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "The universal quantum computer and a physical Church–Turing principle",
      year: "1985",
      description:
        "Deutsch argued that the Church–Turing thesis is secretly a claim about physics and restated it as a physical principle. He showed that classical physics fails it in its strong form, then defined a quantum Turing machine, Q, with a qubit tape and one fixed unitary step. Q computes exactly the recursive functions, generates true random numbers and can perfectly simulate any system with a finite-dimensional state space.",
    },
    {
      title: "The first quantum algorithm",
      year: "1985",
      description:
        "In the same paper he gave a task, finding f(0) ⊕ f(1) for a one-bit function, that a quantum computer can answer after a single evaluation of f by running it on a superposition. His version succeeded half the time and reported failure otherwise, so on average it matched classical computing. Cleve, Ekert, Macchiavello and Mosca later gave a form that always succeeds.",
    },
    {
      title: "Quantum computational networks",
      year: "1989",
      description:
        "His 1989 paper in Proceedings of the Royal Society A replaced the tape machine with networks of quantum gates joined by qubits that are carried between them, the model behind today’s quantum circuit diagrams. He conjectured that almost every three-qubit gate is universal, which his 1995 paper with Barenco and Ekert confirmed and strengthened for two-qubit gates.",
    },
    {
      title: "The Deutsch–Jozsa algorithm",
      year: "1992",
      description:
        "With Richard Jozsa he extended the one-bit problem to functions on n bits that are promised to be constant or balanced. A quantum computer decides which with certainty after one query, while a deterministic classical computer can need 2ⁿ⁻¹ + 1 queries in the worst case. The gap grows exponentially with input size, though only against deterministic, error-free classical computation.",
    },
    {
      title: "Almost every two-qubit gate is universal",
      year: "1995",
      description:
        "With Adriano Barenco and Artur Ekert he proved that the gates on two qubits that are not universal form a lower-dimensional subset of the 16-dimensional space U(4). A randomly chosen two-qubit gate, together with the ability to swap qubits, can therefore approximate any quantum computation. A full classification was left open.",
    },
    {
      title: "Constructor theory (his proposal)",
      year: "2012",
      description:
        "Deutsch proposed restating fundamental physics in terms of which transformations are possible and which are impossible, with tasks and constructors as the basic objects. The founding paper suggests principles such as composition, interoperability of information media and a restated Turing principle. It treats only classical information, conjectures rather than proves a universal constructor, and says that its principles may be false.",
    },
  ],
  honors: [
    { year: "1998", name: "Paul Dirac Prize and Medal, Institute of Physics" },
    { year: "1998", name: "Distinguished Fellow, British Computer Society" },
    { year: "2002", name: "Fourth International Award on Quantum Communication" },
    { year: "2005", name: "Edge of Computation Science Prize" },
    { year: "2008", name: "Fellow of the Royal Society" },
    { year: "2017", name: "Dirac Medal and Prize, International Centre for Theoretical Physics" },
    { year: "2018", name: "Micius Quantum Prize" },
    { year: "2021", name: "Isaac Newton Medal and Prize, Institute of Physics, and election as Fellow of the Institute of Physics" },
    { year: "2023", name: "Breakthrough Prize in Fundamental Physics (announced 22 September 2022), shared with Charles Bennett, Gilles Brassard and Peter Shor" },
  ],
  publications: [
    {
      title: "Quantum theory, the Church–Turing principle and the universal quantum computer",
      year: "1985",
      venue: "Proceedings of the Royal Society of London A 400, 97–117",
      url: "https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf",
    },
    {
      title: "Quantum computational networks",
      year: "1989",
      venue: "Proceedings of the Royal Society of London A 425, 73",
    },
    {
      title: "Rapid solution of problems by quantum computation (with Richard Jozsa)",
      year: "1992",
      venue: "Proceedings of the Royal Society of London A 439, 553–558",
      url: "https://scilit.com/publications/5da96c454eb366f4c68a8ce572679ddb",
    },
    {
      title: "Universality in quantum computation (with Adriano Barenco and Artur Ekert)",
      year: "1995",
      venue: "Proceedings of the Royal Society A (arXiv quant-ph/9505018, DOI 10.1098/rspa.1995.0065)",
      url: "https://arxiv.org/abs/quant-ph/9505018",
    },
    {
      title: "Constructor theory",
      year: "2012",
      venue: "arXiv:1210.7439",
      url: "https://arxiv.org/abs/1210.7439v1",
    },
  ],
  legacy: [
    "The vocabulary of quantum computing owes a great deal to Deutsch’s papers of 1985 to 1995. A quantum computer as a machine whose step is a unitary operator on a register of two-state systems, a program as an initial state, networks of gates joined by qubits, and the idea that a small gate set can be universal all appear there in precise form. The Institute of Physics, in its 2021 citation as reported by Oxford Physics, credits him with establishing the idea now known as the qubit.",
    "His first algorithms remain good teaching material. The one-bit problem and its n-bit extension with Jozsa are small enough to calculate by hand, as the worked examples here show, yet they contain the full pattern of superposition, a query that writes its answer into a phase, and interference. They also became the natural first test for hardware: the 1998 cytosine experiment by Jones and Mosca in Oxford ran exactly Deutsch’s problem on two nuclear spins.",
    "Outside the technical work, Deutsch has argued in papers and books that quantum computation is evidence for Everett’s many-worlds reading of quantum theory, and since 2012 he has proposed constructor theory as a new way to state physical laws. Both are his views and both remain debated. Neither is needed to use or build a quantum computer.",
  ],
  misconceptions: [
    {
      myth: "Deutsch’s 1985 algorithm always gave the right answer with one query.",
      fact: "His 1985 procedure gave f(0) ⊕ f(1) with probability 1/2 and reported failure otherwise, so on average it needed as many evaluations as a classical computer. The always-correct one-query form was presented in 1997 by Cleve, Ekert, Macchiavello and Mosca as an improved version of his algorithm.",
    },
    {
      myth: "The Deutsch–Jozsa algorithm proves an exponential speed-up over every classical method.",
      fact: "The 1992 abstract compares it with classical deterministic computation that must be certain. A classical computer that samples random inputs can solve the same problem with very small error using about 20 queries, whatever the input size.",
    },
    {
      myth: "Using quantum computers means accepting the many-worlds interpretation.",
      fact: "Deutsch argues that quantum computation supports many worlds, but that is his interpretive view. The algorithms are calculated with the standard formalism of amplitudes and interference, and give the same predictions under every mainstream interpretation.",
    },
    {
      myth: "Deutsch’s nationality is well documented in official sources.",
      fact: "None of the institutional or prize pages we opened states his nationality. They record that he was born in Haifa, Israel, in 1953, that his family moved to England in 1956, and that he studied at Cambridge and Oxford.",
    },
  ],
  faq: [
    {
      q: "What did David Deutsch actually invent?",
      a: "He gave the first precise definition of a universal quantum computer, in a paper received by the Royal Society in July 1984 and published in 1985, and in it described the first quantum algorithm. In 1989 he introduced quantum computational networks, the model behind circuit diagrams. In 1992, with Richard Jozsa, he gave the Deutsch–Jozsa algorithm, and in 1995, with Barenco and Ekert, he showed that almost every two-qubit gate is universal.",
    },
    {
      q: "What is Deutsch’s physical version of the Church–Turing thesis?",
      a: "It is the physical version of the Church–Turing thesis that Deutsch stated in 1985: every finitely realizable physical system can be perfectly simulated by a universal model computing machine operating by finite means. He argued that classical physics fails this in its strong form, because a Turing machine cannot perfectly simulate a system with a continuum of states, while quantum theory is compatible with it if the universal machine is a quantum computer. His paper calls it the Church–Turing principle and numbers it (1.2).",
    },
    {
      q: "How does Deutsch’s algorithm work in simple terms?",
      a: "You want to know whether a one-bit function is constant or balanced. Prepare the input qubit in an equal superposition and the output qubit in the state (|0⟩ − |1⟩)/√2. One call to the function then writes its values as signs on the two branches of the input qubit, an effect called phase kickback. A Hadamard gate turns equal signs into |0⟩ and opposite signs into |1⟩. Measuring gives the answer with certainty after one call, where a classical computer needs two.",
    },
    {
      q: "Was Deutsch’s original algorithm faster than a classical computer?",
      a: "Only on some runs. His 1985 procedure succeeded with probability 1/2, using one evaluation of the function, and reported failure otherwise. Repeating failed runs takes two runs on average, so the expected cost was two evaluations, the same as classical. Deutsch noted in the paper that for two inputs quantum parallelism cannot lower the mean running time. The point was that a quantum computer could do in one step something no classical computer can, not that it saved time.",
    },
    {
      q: "What is the difference between Deutsch’s algorithm and the Deutsch–Jozsa algorithm?",
      a: "Deutsch’s algorithm handles a function of one bit and saves one query out of two. The Deutsch–Jozsa algorithm, published with Richard Jozsa in 1992, handles a function of n bits that is promised to be constant or balanced. It still uses one quantum query, while a deterministic classical algorithm can need 2ⁿ⁻¹ + 1 in the worst case: 513 queries for n = 10. That growing gap is why the 1992 paper speaks of exponentially less time.",
    },
    {
      q: "Did Deutsch invent the quantum circuit model?",
      a: "His 1989 paper “Quantum computational networks” set out the theory of quantum gates and networks, in which qubits are carried between active gates like bits along wires. Oxford Physics describes it as the basis of quantum information science. In 1995 he, Barenco and Ekert showed that almost every two-qubit gate is universal, which settled which gates such networks need.",
    },
    {
      q: "Why does Deutsch link quantum computing to many worlds?",
      a: "In 1985 he wrote that quantum theory is a theory of parallel interfering universes. His argument is that when a quantum computer produces an answer depending on many values of a function after one step, something must explain where those values were computed, and he holds that only Everett’s interpretation does so, with each value computed in a different universe. This is his view. Other physicists describe the same algorithms as interference within a single quantum state, with identical predictions.",
    },
    {
      q: "What is constructor theory?",
      a: "It is Deutsch’s proposal, first posted in October 2012, to express fundamental physics through which transformations are possible and which are impossible, rather than through initial conditions and equations of motion. Its basic objects are tasks and constructors, things that perform a task while keeping the ability to do it again. The founding paper treats only classical information and states that its principles may be false.",
    },
    {
      q: "Where does David Deutsch work?",
      a: "Wolfson College, Oxford, says he has been a non-stipendiary Visiting Professor of Physics at the University of Oxford since 1999, an honorary title without a university salary. He is an Honorary Fellow of Wolfson College and a founder member of the Centre for Quantum Computation at the Clarendon Laboratory. Earlier he spent several years at the University of Texas at Austin.",
    },
  ],
  famousQuote: {
    text: "Quantum theory is a theory of parallel interfering universes.",
    source: "David Deutsch, “Quantum theory, the Church–Turing principle and the universal quantum computer”, Proceedings of the Royal Society A (1985), section 3",
  },
  related: [
    { label: "Deutsch–Jozsa algorithm", href: "/algorithms/deutsch-jozsa" },
    { label: "Deutsch–Jozsa algorithm (dictionary)", href: "/dictionary/deutsch-jozsa-algorithm" },
    { label: "Phase kickback", href: "/learn/phase-kickback" },
    { label: "The Hadamard gate", href: "/learn/the-hadamard-gate" },
    { label: "Quantum oracle", href: "/dictionary/quantum-oracle" },
    { label: "Query complexity", href: "/dictionary/query-complexity" },
    { label: "Universal gate sets", href: "/learn/universal-gate-sets" },
    { label: "Quantum interpretations", href: "/learn/quantum-interpretations" },
    { label: "Deutsch–Jozsa and Bernstein–Vazirani in Qiskit", href: "/learn/qiskit-deutsch-jozsa-bernstein-vazirani" },
    { label: "A short history of quantum computing", href: "/learn/a-short-history-of-quantum-computing" },
  ],
  relatedPeople: ["richard-jozsa", "artur-ekert", "charles-bennett", "gilles-brassard", "peter-shor", "richard-feynman"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Breakthrough Prize: laureate page for David Deutsch, 2023 Fundamental Physics",
      url: "https://breakthroughprize.org/Laureates/1/L3935",
      note: "Official prize page: 2023 Breakthrough Prize in Fundamental Physics, affiliation Oxford University, and the citation “For foundational work in the field of quantum information”.",
    },
    {
      title: "University of Oxford news: Professor David Deutsch awarded Breakthrough Prize in Fundamental Physics (22 September 2022)",
      url: "https://www.ox.ac.uk/news/2022-09-22-professor-david-deutsch-awarded-breakthrough-prize-fundamental-physics-0",
      note: "Announcement date, Visiting Professor title, co-laureates Bennett, Brassard and Shor with their institutions, $3 million value, the university’s summary of his results, and the short Deutsch quotation used here.",
    },
    {
      title: "Wolfson College, Oxford: David Deutsch",
      url: "https://www.wolfson.ox.ac.uk/person/david-deutsch",
      note: "Birthplace Haifa, physics at Cambridge and Oxford, years at the University of Texas at Austin, non-stipendiary Visiting Professor since 1999, founder member of the Centre for Quantum Computation, Honorary Fellow, and awards of 1998, 2002, 2017 and 2018.",
    },
    {
      title: "The Royal Society: David Deutsch FRS",
      url: "https://royalsociety.org/people/11329",
      note: "Elected 2008; books The Fabric of Reality (1997) and The Beginning of Infinity (2011); three TED talks; Proceedings A editorial board May 2006 to December 2011; constructor theory; Dirac Prize 1998 and Edge prize 2005.",
    },
    {
      title: "British Computer Society: Roll of Distinguished Fellows, David Deutsch",
      url: "https://www.bcs.org/events/awards-and-competitions/distinguished-fellowship-distfbcs/roll-of-distinguished-fellows/david-deutsch/",
      note: "Distinguished Fellowship 1998; born in Israel in 1953, family moved to England in 1956; scholarship at 17; Cambridge from 1971, physics then mathematics, first-class degree; the Clarendon group from 1975; Austin years and Royal Society fellowship.",
    },
    {
      title: "University of Oxford, Department of Physics: Professor Deutsch recognised by the IOP (29 November 2021)",
      url: "https://www.physics.ox.ac.uk/news/professor-deutsch-recognised-iop",
      note: "Isaac Newton Medal and Prize 2021 and IOP Fellowship, two-part citation including the qubit wording, descriptions of the 1985, 1989 and 1992 papers, the Everett framing and the department’s view of commercial impact.",
    },
    {
      title: "D. Deutsch, Quantum theory, the Church–Turing principle and the universal quantum computer (Proc. R. Soc. A 400, 1985), author’s hosted copy",
      url: "https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf",
      note: "Read for the received date (13 July 1984), communication by R. Penrose, the principle (1.2), the definition and properties of Q, the probability-1/2 algorithm, the mean running-time result and the “parallel interfering universes” sentence.",
    },
    {
      title: "Scilit record: Rapid solution of problems by quantum computation (Proc. R. Soc. A 439, 1992)",
      url: "https://scilit.com/publications/5da96c454eb366f4c68a8ce572679ddb",
      note: "Bibliographic record with title, volume 439, issue 1907, pages 553–558, date 8 December 1992, DOI 10.1098/rspa.1992.0167 and the abstract’s claim of exponentially less time than classical deterministic computation.",
    },
    {
      title: "arXiv quant-ph/9505018: Universality in quantum computation (Deutsch, Barenco, Ekert)",
      url: "https://arxiv.org/abs/quant-ph/9505018",
      note: "Abstract page for the 24 May 1995 submission and DOI; the ar5iv full text was also read for the U(4) dimension argument, the 1989 network model and three-qubit conjecture, and the open questions.",
    },
    {
      title: "arXiv quant-ph/9708016: Quantum algorithms revisited (Cleve, Ekert, Macchiavello, Mosca)",
      url: "https://arxiv.org/abs/quant-ph/9708016",
      note: "Abstract page (submitted 8 August 1997); the PDF was read for the deterministic version of Deutsch’s algorithm, the 2ⁿ⁻¹ + 1 classical bound, the remark on two versus one f-controlled operations, and references to the 1985 and 1992 papers.",
    },
    {
      title: "arXiv quant-ph/9801027: Implementation of a quantum algorithm to solve Deutsch’s problem on an NMR quantum computer (Jones, Mosca)",
      url: "https://arxiv.org/abs/quant-ph/9801027",
      note: "Abstract page with dates (January and April 1998) and DOI; the PDF was read for cytosine in D₂O, 50 mM, 20 °C, 500 MHz, J = 7.2 Hz, 763 Hz offset, results and the authors’ first-implementation claim.",
    },
    {
      title: "arXiv 1210.7439: Constructor theory (David Deutsch)",
      url: "https://arxiv.org/abs/1210.7439v1",
      note: "Abstract page dated 28 October 2012; the PDF was read for the definitions of task and constructor, the composition and interoperability principles, the restated Turing principle and the paper’s stated limits.",
    },
  ],
};
