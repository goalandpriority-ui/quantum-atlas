import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const howQcWorksLesson: Lesson = {
  slug: "how-a-quantum-computer-works",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "How a Quantum Computer Works",
  seoTitle: "How Does a Quantum Computer Work? Qubits, Superposition, Interference and Measurement Explained Step by Step",
  description:
    "How a quantum computer works, explained step by step with real numbers: qubits as lists of amplitudes, gates as operations, interference as the engine, measurement as the readout, a worked 4-item search, a real Qiskit run, and what the hardware has to do to keep it all intact.",
  intro: [
    "A quantum computer is not a faster laptop. It is a different kind of machine that stores information in physical systems that obey quantum mechanics and processes it by steering the way their probabilities add up. If you remember one sentence from this page, make it this one: a quantum algorithm arranges for the wrong answers to cancel and the right answer to reinforce, and then you look.",
    "This page explains the whole pipeline in plain English, in the order it happens in a real computation: prepare, create superpositions, entangle, interfere, measure, repeat. Each step comes with a small calculation that I ran in NumPy, so you can see that the claims are not hand-waving. No physics background is needed, only the idea of a list of numbers and the idea of adding them.",
    "The hardware part of the page rests on two papers I opened for it: David DiVincenzo’s list of what any quantum computer must be able to do, and a 2010 review in Nature by Ladd and colleagues that describes the main physical approaches. Hardware numbers change quickly, so the detailed figures live on the hardware lessons of this site.",
  ],
  youWillLearn: [
    "What a qubit stores, as a list of two numbers, and why measuring it gives only one bit.",
    "What gates do to those numbers, with a worked example on three qubits.",
    "What entanglement is, shown with the two-qubit Bell state and the three-qubit GHZ state.",
    "Why interference, not ‘trying all answers at once’, is the real source of any speed-up.",
    "Two complete worked algorithms: a search on four items and Deutsch’s one-question test.",
    "Why the answer is read from many repeated runs (shots), with a real Qiskit run.",
    "DiVincenzo’s five requirements, and how the main hardware approaches try to meet them.",
    "Why errors are the central engineering problem, with the arithmetic of errors piling up.",
  ],
  prerequisites: [
    { slug: "bit-vs-qubit", title: "Bit vs Qubit" },
  ],
  next: [
    { slug: "why-we-need-quantum-computers", title: "Why We Need Quantum Computers" },
    { slug: "common-quantum-myths-explained", title: "Common Quantum Myths, One by One" },
    { slug: "why-quantum-computers-must-be-so-cold", title: "Why Quantum Computers Must Be So Cold" },
    { slug: "quantum-gates", title: "Quantum Gates" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "The explanations, examples and numbers on this page (amplitude lists, the Bell and GHZ states, the search and Deutsch examples, the memory table, the shot-noise and error-compounding tables, and every practice answer) were written and computed for this site with NumPy 2.5.3; the circuit widgets are QuantumAtlas simulations, and the Qiskit listing was run with Qiskit 2.6.3 and Qiskit Aer 0.18.4. Each reference below was opened on 23 December 2026, and its note says what was checked there. Hardware figures and resource estimates are the authors’ reported values at the date of the source.",
  sections: [
    {
      id: "bit",
      heading: "Start with an ordinary bit",
      blocks: [
        p("Every classical computer, from a phone to a data centre, stores information as bits. A bit is either 0 or 1, and a computation is a long sequence of simple operations (AND, OR, NOT) that turn some bits into other bits. At any moment, the machine is in exactly one definite state: this pattern of 0s and 1s and no other."),
        p("Three bits can be in any of 2³ = 8 patterns, from 000 to 111, but at any one time they hold exactly one of them. To do something with all eight patterns, a classical machine has to visit them one after another, or use eight copies of the hardware."),
        p("A quantum computer changes this in a specific, limited way. Its basic unit, the qubit (short for quantum bit), can be prepared so that, instead of being 0 or 1, it carries a pair of numbers that say how much of each is ‘present’. Those numbers are not probabilities yet. They are called amplitudes, and they can be positive, negative or even complex (numbers with a real part and an imaginary part). What happens next depends on how they add."),
      ],
    },
    {
      id: "qubit",
      heading: "A qubit is a pair of amplitudes",
      blocks: [
        p("The state of one qubit is written as two numbers, (a, b). The number a goes with the outcome 0 and b with the outcome 1. When you finally measure the qubit, you get 0 with probability a² and 1 with probability b² (for complex amplitudes you square the size of the number, written |a|²). Because the two probabilities must add to 1, the amplitudes always satisfy a² + b² = 1. IBM’s free course by John Watrous states the same rule: a quantum state is a list of numbers whose squared sizes add to 1, and a standard measurement gives each outcome with probability equal to the squared size of its entry."),
        table(
          ["Qubit state (a, b)", "P(0) = a²", "P(1) = b²", "In words"],
          [
            ["(1, 0)", "1", "0", "Definitely 0, like an ordinary bit"],
            ["(0, 1)", "0", "1", "Definitely 1"],
            ["(0.707, 0.707)", "0.5", "0.5", "An equal superposition: a fair coin"],
            ["(0.707, −0.707)", "0.5", "0.5", "Also a fair coin, but with a minus sign"],
            ["(0.6, 0.8)", "0.36", "0.64", "Biased: 64% chance of 1"],
          ],
          "Computed by squaring the amplitudes. 0.707 is 1/√2 rounded to three places, so its exact square is 0.5. The two rows with 0.707 give identical measurement probabilities, yet they are different states."),
        p("The fourth row is the important one. (0.707, 0.707) and (0.707, −0.707) look the same if you measure them straight away, because squaring removes the sign. But they behave differently in what follows, because signs decide whether amplitudes reinforce or cancel when they are added. That hidden sign, which you cannot see by measuring directly, is the raw material of quantum computing."),
        callout("Common misunderstanding", "A qubit in an equal superposition is not secretly 0 or 1 with you not knowing which. The ‘X-basis test’ in the Level 8 cat lesson shows the difference: a superposition passes a test that a coin-flip mixture fails. The myths lesson takes this apart in more detail."),
      ],
    },
    {
      id: "measure",
      heading: "Measurement gives one bit, not the whole list",
      blocks: [
        p("A qubit carries two numbers, but reading it out gives only one bit. The measurement picks 0 or 1 at random with the squared-amplitude probabilities, and afterwards the qubit is definitely in the state you saw. The other amplitude is gone."),
        p("This is why a quantum computer is not a machine for storing huge amounts of data in qubits. You cannot read the amplitudes back. What you can do is arrange the computation so that, at the end, the amplitude is concentrated on the answer you want. Then one measurement hands it to you with high probability."),
        p("There is a second limit that goes with this one. You cannot make a perfect copy of an unknown qubit state and then measure the copies one by one to learn the amplitudes. This is the no-cloning theorem, which Watrous’s quantum-circuits lesson lists among the fundamental limitations of quantum information. So the amplitudes stay hidden, and every useful algorithm has to work with that rule rather than around it."),
      ],
    },
    {
      id: "gates",
      heading: "Gates: operations on amplitudes",
      blocks: [
        p("A quantum gate is a rule that turns one list of amplitudes into another. Every allowed gate keeps the squared sizes adding to 1; the Watrous course calls such rules unitary operations. The most important one for beginners is the Hadamard gate, H. The Qiskit documentation writes it as the 2×2 table of numbers (1/√2) × [[1, 1], [1, −1]]. On a qubit it does this: (1, 0) becomes (0.707, 0.707), and (0, 1) becomes (0.707, −0.707). In words, H turns a definite value into an equal superposition, and applying it again turns the superposition back."),
        math([
          "H applied to (a, b) gives ( (a + b)/√2 , (a − b)/√2 )",
          "H(1, 0) = (1/√2, 1/√2) ≈ (0.707, 0.707)",
          "H(0.707, 0.707) = ( (0.707 + 0.707)/√2 , 0 ) = (1, 0)",
        ], "The Hadamard rule in words: the new first amplitude is the sum divided by √2, the new second is the difference divided by √2. Checked in NumPy."),
        example(
          "Hadamard on three qubits",
          "Start with three qubits all at 0, which is the state 000 with amplitude 1.",
          "Apply H to each qubit. Each qubit becomes (0.707, 0.707), and the amplitude of any three-bit pattern is the product of three amplitudes: 0.707 × 0.707 × 0.707 = 0.354.",
          "There are 8 patterns, and each now has amplitude 0.354, so each has probability 0.354² = 0.125 = 1/8.",
          "So three gates have spread the machine across all eight patterns with equal weight, a list of 8 numbers, all equal to 0.354."
        ),
        p("With n qubits the same trick gives 2ⁿ amplitudes, each equal to 1/√(2ⁿ). That is what people mean by ‘a quantum computer works on all the possibilities at once’, and it is only half of the story. Having all the patterns present with equal weight is not useful by itself: if you measured now, you would get a random pattern, no better than flipping coins."),
      ],
    },
    {
      id: "interference",
      heading: "The engine: interference",
      blocks: [
        p("The useful part comes from the next step. Amplitudes can be negative, and when two routes lead to the same outcome, their amplitudes add. If both are positive they reinforce. If one is positive and one is negative they cancel. Quantum algorithms are carefully designed sequences of gates that make the amplitudes of wrong answers cancel and the amplitude of the right answer pile up. Cleve, Ekert, Macchiavello and Mosca put it in one line at the top of their 1997 paper: quantum computers use the interference of different computational paths to enhance correct outcomes."),
        p("The smallest example is the circuit H, then a phase flip, then H, which is the same circuit as the interferometer in the Level 8 double-slit lesson. Start with a qubit at 0. After the first H it is (0.707, 0.707). A phase gate called Z multiplies the second amplitude by −1. The second H then combines the two amplitudes again."),
        table(
          ["Phase applied", "State before the second H", "Final P(0)", "Final P(1)"],
          [
            ["None (+)", "(0.707, +0.707)", "1.00", "0.00"],
            ["A minus sign (−)", "(0.707, −0.707)", "0.00", "1.00"],
          ],
          "Computed with 2×2 matrices. The same two probabilities before the last H (0.5, 0.5) become certainties after it, depending only on a sign you could not see."),
        p("Follow the arithmetic of the second row with the rule from the gates section. The sum is 0.707 + (−0.707) = 0, so the new first amplitude is 0. The difference is 0.707 − (−0.707) = 1.414, and 1.414 / √2 = 1, so the new second amplitude is 1. The two routes to 0 cancelled and the two routes to 1 added."),
        p("A real algorithm does the same with a vast number of amplitudes: it encodes information about the problem in signs and phases, then uses gates to convert that hidden information into probabilities that can be read."),
        callout("What this is not", "It is not ‘trying every answer in parallel and picking the best’. A measurement gives you only one random pattern. The speed-up, when there is one, comes entirely from engineering the cancellations so that the answer you want is the one that survives. The myths lesson treats this misreading as its first myth."),
      ],
    },
    {
      id: "entangle",
      heading: "Entanglement: qubits that cannot be described separately",
      blocks: [
        p("With two qubits there are four patterns (00, 01, 10, 11), so the state is a list of four amplitudes. Some lists can be split into ‘qubit one does this, qubit two does that’. Others cannot. The classic example uses an H gate on the first qubit followed by a CNOT gate (controlled-NOT: it flips the second qubit if the first is 1)."),
        table(
          ["Pattern", "Amplitude after H then CNOT", "Probability"],
          [["00", "0.707", "0.5"], ["01", "0", "0"], ["10", "0", "0"], ["11", "0.707", "0.5"]],
          "Computed with 4×4 matrices. This is the Bell state (|00⟩ + |11⟩)/√2, which the Watrous course defines as |φ⁺⟩ and gives as an example of entanglement."),
        p("Look at the probabilities. Measured together, the two qubits give 00 or 11, each half the time, and never 01 or 10. Each qubit alone looks like a fair coin, but the two coins always agree. There is no way to describe this by giving each qubit its own pair of amplitudes, because the pattern lives in the relationship between them."),
        p("You can check that last claim with arithmetic. If qubit one were (a, b) and qubit two were (c, d), the four amplitudes would be ac, ad, bc and bd. For the Bell state we need ad = 0, so a or d is zero. But then ac = 0 or bd = 0, and both of those should be 0.707. No choice works, so the state cannot be split. That is what ‘entangled’ means."),
        p("This is the resource that lets n qubits carry an amount of structure that grows far faster than n, which is what the memory section is about. It is also what makes quantum states fragile: any stray interaction with the surroundings that touches one qubit also disturbs the relationship, a problem described in the cat lesson on decoherence."),
      ],
    },
    {
      id: "ghz",
      heading: "Following a three-qubit circuit step by step",
      blocks: [
        p("To get a feel for how a circuit builds up structure, follow a three-qubit example: H on the first qubit, then a CNOT from qubit 1 to qubit 2, then a CNOT from qubit 2 to qubit 3. I ran it with 8×8 matrices, and the amplitudes at each step are below. Patterns are written as three bits, first qubit on the left."),
        table(
          ["After step", "Non-zero amplitudes"],
          [
            ["Start", "000 with amplitude 1"],
            ["H on qubit 1", "000: 0.707 and 100: 0.707"],
            ["CNOT from qubit 1 to 2", "000: 0.707 and 110: 0.707"],
            ["CNOT from qubit 2 to 3", "000: 0.707 and 111: 0.707"],
          ],
          "Computed. The final state, (|000⟩ + |111⟩)/√2, is the three-qubit GHZ state, which the Watrous course defines in the same form and notes is not a product state."),
        p("Each gate does something simple and local, but together they produce a state that cannot be described qubit by qubit. Measuring the three qubits gives 000 or 111 with probability 0.5 each, and never any of the six mixed patterns (the probabilities of those are exactly 0). Measuring just one qubit, say the first, tells you what the other two will give: they always agree."),
      ],
    },
    {
      id: "numbers",
      heading: "Why a classical computer struggles to keep up",
      blocks: [
        p("To describe n qubits in general, you need 2ⁿ amplitudes. A simulator that stores them all needs 2ⁿ complex numbers, and at the common size of 16 bytes per complex number (8 bytes for each of the two parts) the memory grows as shown below."),
        diagram("state-growth", "Bars for 1 to 10 qubits, labelled with their 2ⁿ amplitudes from 2 up to 1,024, with heights on a log scale; the notes give 1,073,741,824 amplitudes at 30 qubits and about 1.1 × 10¹⁵ at 50."),
        table(
          ["Qubits n", "Amplitudes 2ⁿ", "Memory at 16 bytes each"],
          [
            ["10", "1,024", "16 kilobytes"],
            ["20", "1.05 million", "16.8 megabytes"],
            ["30", "1.07 billion", "17.2 gigabytes"],
            ["40", "1.10 × 10¹²", "17.6 terabytes"],
            ["50", "1.13 × 10¹⁵", "18 petabytes"],
            ["300", "2.0 × 10⁹⁰", "about 3 × 10⁷⁶ petabytes"],
          ],
          "Computed. This is the memory for a brute-force full description of the state; simulators that exploit the structure of a particular circuit can sometimes need far less."),
        p("Each extra qubit doubles the memory. A computer with 32 gigabytes of memory can hold the 17.2 gigabytes needed for 30 qubits, but not the 34.4 gigabytes needed for 31. That doubling is the basic reason it is interesting to build a machine in which nature itself holds the amplitudes. How far large graphics-card clusters push the brute-force method, and the shortcuts that beat it for some circuits, is the subject of the lesson on quantum computers versus GPUs."),
      ],
    },
    {
      id: "search",
      heading: "A complete example: finding one item among four",
      blocks: [
        p("Here is a whole algorithm, small enough to follow. There are four boxes, labelled 00, 01, 10, 11, and exactly one holds a prize. You have a ‘checker’ that can tell you whether a given label is the prize, but only by trying it. A classical search needs up to three checks in the worst case (if the first three fail, the fourth must be the prize). The quantum version uses one."),
        ol(
          "Prepare two qubits and apply H to both. All four patterns have amplitude 0.5, so each has probability 0.25.",
          "Apply the ‘oracle’, a gate that flips the sign of the prize pattern only. Say the prize is 10. The amplitudes are now (0.5, 0.5, −0.5, 0.5). The probabilities are still 0.25 each, so nothing visible has changed.",
          "Apply the ‘diffusion’ step: reflect every amplitude about the average. The average of the four is (0.5 + 0.5 − 0.5 + 0.5) / 4 = 0.25. Each amplitude x becomes 2 × 0.25 − x. So 0.5 becomes 0, and −0.5 becomes 1.0.",
          "The amplitudes are now (0, 0, 1.0, 0). Measuring gives 10 with probability 1."
        ),
        table(
          ["Step", "Amplitudes of 00, 01, 10, 11", "Probability of the prize (10)"],
          [
            ["After the two Hadamards", "0.5, 0.5, 0.5, 0.5", "0.25"],
            ["After the oracle flips the sign of 10", "0.5, 0.5, −0.5, 0.5", "0.25"],
            ["After reflecting about the average", "0, 0, 1.0, 0", "1.00"],
          ],
          "Computed by hand and confirmed with the formula sin²((2k+1)θ), sin²θ = 1/N, with N = 4 and k = 1, which gives exactly 1.0."),
        p("Notice that the oracle’s sign flip did not change any probability, but it set up the cancellation: when the average is subtracted, the three wrong amplitudes lose their weight and the marked one gains it. This is the amplitude-amplification idea that underlies Grover’s algorithm, treated in its own lesson. The formula in the caption comes from the 1996 analysis by Boyer, Brassard, Høyer and Tapp, whose paper I opened: after k rounds the marked amplitude is sin((2k+1)θ), and the paper itself notes that when a quarter of the items are marked, one round finds a solution with certainty."),
        p("For larger lists the one-step success is no longer certain, but the method scales. Grover’s 1996 abstract compares about N/2 look-ups for a classical search with a 50% chance against a number of quantum steps that grows like √N, and the Boyer paper puts the right number of rounds at about (π/4)√N. For one million items that is about 785 rounds, compared with 500,000 checks; for a billion items, about 24,836 versus 500 million (my arithmetic from those formulas). It is a square-root speed-up, not an exponential one, and the next page explains why that distinction matters."),
        table(
          ["Items N", "Best number of rounds", "Success after 1 round", "After 2 rounds", "After 3 rounds"],
          [
            ["4", "1", "1.000", "0.250", "0.250"],
            ["8", "2", "0.781", "0.945", "0.330"],
            ["16", "3", "0.473", "0.908", "0.961"],
          ],
          "Computed from sin²((2k+1)θ) with sin²θ = 1/N. Going past the best number of rounds makes things worse: the amplitude rotates past the answer."),
      ],
    },
    {
      id: "deutsch",
      heading: "A second complete example: one question instead of two",
      blocks: [
        p("The four-box search used a sign flip to mark an answer. Here is another small algorithm in the same spirit, which Cleve and colleagues present as Deutsch’s problem. A function takes a single bit (0 or 1) and returns a single bit. There are four such functions: always 0, always 1, ‘same as the input’, and ‘opposite of the input’. The first two are called constant, since the output never changes, and the last two are balanced. The question is: constant or balanced?"),
        p("Classically you must evaluate the function twice, at 0 and at 1, and compare. The quantum version asks once. The ‘oracle’ is set up to multiply the amplitude of input x by (−1) raised to f(x), which is a sign flip whenever f(x) = 1."),
        ol(
          "Start the qubit at 0 and apply H. The amplitudes for inputs 0 and 1 are (0.707, 0.707).",
          "Apply the oracle once. Each amplitude is multiplied by +1 or −1 depending on f.",
          "Apply H again and measure."
        ),
        table(
          ["Function", "Amplitudes after the oracle", "Probability of reading 0", "Probability of reading 1", "Verdict"],
          [
            ["Always 0", "(+0.707, +0.707)", "1", "0", "Constant"],
            ["Always 1", "(−0.707, −0.707)", "1", "0", "Constant"],
            ["Same as input", "(+0.707, −0.707)", "0", "1", "Balanced"],
            ["Opposite of input", "(−0.707, +0.707)", "0", "1", "Balanced"],
          ],
          "Computed with 2×2 matrices. A single call to the oracle decides between constant and balanced with certainty: reading 0 means constant, reading 1 means balanced."),
        p("Look at the second row: the overall minus sign on both amplitudes does not matter, because only the relative sign counts, and the final answer is still ‘constant’. This is the hidden-sign idea from the interference section: the answer is encoded in whether the two amplitudes have the same sign or opposite signs, which a direct measurement would not reveal, and the last H converts it into a certain outcome."),
        callout("How big is the saving?", "One query instead of two is a small gain, and for this tiny problem it does not matter. The importance of the example is the pattern: encode the property you care about in a sign, and use interference to read it out. Cleve and colleagues describe the n-bit version (the Deutsch–Jozsa problem), where a classical method that must be certain needs 2ⁿ⁻¹ + 1 evaluations in the worst case and the quantum method needs one. For 10 input bits that is 2⁹ + 1 = 513 evaluations against 1."),
      ],
    },
    {
      id: "shots",
      heading: "Reading the answer: shots and statistics",
      blocks: [
        p("A single run of a circuit gives one random pattern. To learn the probabilities, you run the same circuit many times, called shots, and count. How many shots do you need? For a probability near 0.5, the typical error in the measured fraction after n shots is √(0.25/n), the standard deviation of a fair coin’s average."),
        table(
          ["Shots n", "Typical error in the fraction", "Example: simulated heads count for a true 0.5"],
          [
            ["100", "0.050", "61 and 39"],
            ["1,000", "0.016", "462 and 538"],
            ["10,000", "0.005", "5,047 and 4,953"],
          ],
          "Computed from √(0.25/n), with simulated counts from NumPy’s seeded generator (seed 4 for each row). The first example is 11 away from 50, a little over two typical errors; the exact chance of a gap that large or larger is about 3.5%, roughly one run in thirty."),
        p("The practical rule: to cut the error by a factor of ten, you need a hundred times as many shots, because the error shrinks with the square root of n. That cost is part of why quantum computations take many repetitions, and why results from real devices are reported as histograms (bar charts of counts) and not as single outcomes."),
        example(
          "How many shots for a 1% answer?",
          "Suppose you want the fraction of 1s to be within about 0.01 of the truth, for a probability near 0.5.",
          "Set √(0.25/n) = 0.01. Square both sides: 0.25/n = 0.0001.",
          "So n = 0.25 / 0.0001 = 2,500 shots.",
          "For 0.001 you would need 100 times more, 250,000 shots. Precision is cheap at first and expensive later."
        ),
      ],
    },
    {
      id: "run-all",
      heading: "Run the whole story in your browser",
      blocks: [
        p("This lesson has told you what qubits, gates and measurement do. Here are five circuits that put it together, from the simplest to the most interesting. Each widget runs a noiseless simulator in your browser. Predict first, then run, and read the explanation. Results show the bit strings in Qiskit’s order, with qubit 0 on the right."),
        h3("1. Superposition and measurement"),
        C.coin,
        h3("2. Interference: two flips cancel"),
        C.hh,
        h3("3. Entanglement: a Bell pair"),
        C.bell,
        h3("4. A search: Grover on four items"),
        C.grover2q,
        h3("5. A promise problem: Deutsch–Jozsa with a balanced function"),
        C.djBalanced,
        p("These five circuits are small versions of the five ideas that carry the rest of the subject: measurement gives probabilities, interference makes some outcomes vanish, entanglement links qubits, search uses interference to find an answer, and promise problems show where a single query can beat many. Nearly every algorithm lesson on this site is a larger combination of these building blocks."),
      ],
    },
    {
      id: "program",
      heading: "What programming one looks like",
      blocks: [
        p("In practice a programmer writes a circuit, a list of gates, in a library such as Qiskit. A classical computer sends the instructions to a quantum device or a simulator, which runs the circuit many times and returns counts of the patterns it measured. The program below builds the Bell state from the entanglement section and runs it 1,000 times on Qiskit’s Aer simulator on an ordinary computer, so no account or hardware is needed."),
        math([
          "from qiskit import QuantumCircuit",
          "from qiskit_aer import AerSimulator",
          "",
          "qc = QuantumCircuit(2, 2)",
          "qc.h(0)                      # qubit 0 into an equal superposition",
          "qc.cx(0, 1)                  # flip qubit 1 when qubit 0 is 1",
          "qc.measure([0, 1], [0, 1])",
          "",
          "sim = AerSimulator(seed_simulator=7)",
          "counts = sim.run(qc, shots=1000).result().get_counts()",
          "print(dict(sorted(counts.items())))",
          "# printed: {'00': 489, '11': 511}",
        ], "Run on 23 December 2026 with Python 3.13, Qiskit 2.6.3 and Qiskit Aer 0.18.4; the last line shows the output I got. A noiseless simulator, so 01 and 10 never appear."),
        p("Check the output against the shot-noise rule. The expected count of 00 is 500, with a typical spread of about 16. The run gave 489, which is 11 below 500, less than one typical error. On a real device, a small number of 01 and 10 results would also appear because of noise, which is the subject of the next two sections."),
      ],
    },
    {
      id: "hardware",
      heading: "What the machine has to do",
      blocks: [
        p("In 2000 David DiVincenzo wrote down what any physical system must offer before it can work as a quantum computer. I opened his paper for this page; his five requirements are below, in my plain-English wording, with what each means for the steps of this lesson."),
        table(
          ["DiVincenzo’s requirement", "Plain English", "Where it shows up on this page"],
          [
            ["A scalable physical system with well-characterised qubits", "Real objects that act as qubits, whose behaviour is known, and that can be added in large numbers", "The 2ⁿ list only helps if n can grow"],
            ["Ability to start the qubits in a simple known state", "Reset everything to 0 before each run", "Every example starts at 000"],
            ["Coherence times much longer than the gate time", "The amplitudes must survive far longer than one gate takes", "Interference fails if signs drift before the last H"],
            ["A universal set of gates", "A small kit of gates that can build any computation", "H, CNOT and phase gates in the examples"],
            ["Measurement of individual qubits", "Read out each qubit as 0 or 1", "The shots and counts"],
          ],
          "Requirements from DiVincenzo (2000), arXiv:quant-ph/0002077; the wording in the middle column is mine. The paper adds two more requirements for sending qubits between places, which matter for the quantum internet rather than for a single machine."),
        p("DiVincenzo also gives a number for the third requirement. He writes that error correction can succeed if the coherence time is roughly 10⁴ to 10⁵ times the time of one gate, and calls this demanding. In plain terms, a qubit must survive ten thousand to a hundred thousand gate steps. As an illustration only: if a gate took 50 nanoseconds, 10⁴ gate times would be 50 × 10,000 = 500,000 nanoseconds, which is 0.5 milliseconds."),
        p("How do real machines meet these five requirements? A 2010 review in Nature by Ladd, Jelezko, Laflamme, Nakamura, Monroe and O’Brien, whose full text I opened, describes the main approaches. The table summarises what that review says carries the qubit and how gates are done. It is a 2010 snapshot, so the hardware lessons of this site have the newer numbers."),
        table(
          ["Approach", "What carries the qubit (Ladd et al., 2010)", "How gates are done, and the main difficulty they describe"],
          [
            ["Superconducting circuits", "Small electrical circuits containing Josephson junctions", "Microwave pulses of 1 to 10 nanoseconds; they need dilution refrigerators so that heat does not flip the qubit"],
            ["Trapped ions", "Charged atoms held in a chain", "Laser beams couple the ions through their shared motion; the review notes very long coherence and nearly complete readout"],
            ["Neutral atoms", "Cold atoms held in a pattern of crossed laser beams", "Interactions come from moving atoms together or from highly excited (Rydberg) states; packing atoms closely makes them harder to address one at a time"],
            ["Photons", "Particles of light, for example their polarisation", "One-qubit gates are easy with optical plates; the major hurdle is making two photons interact"],
            ["Spins in solids", "Electron or nuclear spins in semiconductor dots, in silicon, or in defects in diamond", "Voltages on electrodes or microwave fields; couplings between spins are very short-range"],
          ],
          "Summarised in my words from the full text of Ladd et al., ‘Quantum Computing’, arXiv:1009.2267, published in Nature 464, 45–53 (2010). A 2010 snapshot, not a description of today’s machines."),
        p("The superconducting row has its own lesson on why quantum computers must be so cold, and the hardware comparison lesson sets the approaches side by side with current figures."),
      ],
    },
    {
      id: "errors",
      heading: "Why errors are the central problem",
      blocks: [
        p("Real qubits are noisy. Gates are imperfect, and stray interactions with the surroundings destroy the delicate cancellations on which everything depends. This is the main reason quantum computing is hard."),
        p("A simple model shows why. Suppose every gate has the same small chance p of going wrong, independently. The chance that a whole circuit of g gates runs with no error at all is (1 − p) multiplied by itself g times, written (1 − p)ᵍ. The numbers fall fast."),
        table(
          ["Gates g", "Error 1% per gate", "Error 0.1% per gate", "Error 0.01% per gate"],
          [
            ["10", "0.904", "0.990", "0.999"],
            ["100", "0.366", "0.905", "0.990"],
            ["1,000", "0.00004", "0.368", "0.905"],
            ["10,000", "about 0", "about 0", "0.368"],
          ],
          "Computed from (1 − p)ᵍ. The error rates are illustrations, not measurements of a particular device. A pattern to notice: when g × p = 1, the answer is close to 1/e ≈ 0.368."),
        p("Read the table along a row. At 0.1% error per gate, a 100-gate circuit runs clean about 90% of the time, but a 1,000-gate circuit only about 37% of the time, and a 10,000-gate circuit essentially never. Useful algorithms need millions or billions of gates, so lowering the error rate alone cannot close the gap. Something else is needed."),
        p("The standard answer is error correction. Many physical qubits are combined to protect one logical qubit, and the machine repeatedly checks for errors without looking at the encoded information. The cost is large. As an example, Craig Gidney’s 2025 paper estimates in its abstract that factoring a 2048-bit RSA number (the kind of number used in some internet encryption) would need fewer than a million noisy qubits running for less than a week, down from the 2019 estimate of 20 million qubits and eight hours. The assumptions, stated in the abstract, are a square grid of qubits with nearest-neighbour connections, a uniform gate error of 0.1%, a surface-code cycle time of 1 microsecond and a control reaction time of 10 microseconds."),
        table(
          ["Estimate for factoring RSA-2048", "Noisy qubits", "Runtime"],
          [["Gidney and Ekerå, 2019 (as stated in the 2025 abstract)", "20 million", "8 hours"], ["Gidney, 2025", "less than 1 million", "less than a week"]],
          "From the abstract of arXiv:2505.15917. These are the author’s estimates under stated assumptions, not a description of a machine that exists."),
        p("A million physical qubits to run one algorithm gives a sense of the distance between today’s machines and the large error-corrected ones. What this means for passwords and encryption, and the new standards that respond to it, is the subject of the post-quantum cryptography lesson. I do not quote the sizes of current machines on this page, since they change quickly and the hardware pages track them."),
      ],
    },
    {
      id: "cannot",
      heading: "What a quantum computer cannot do",
      blocks: [
        ul(
          "It does not run your ordinary programs faster. Everything on this page was about steering amplitudes so that one measured pattern is useful; a word processor or a web browser has no such structure to exploit.",
          "It does not give unlimited speed-ups. The search example gives a square-root improvement: 785 rounds instead of 500,000 checks for a million items is a large saving, but it is not the exponential gain people often imagine.",
          "It cannot copy an unknown quantum state (the no-cloning theorem from the measurement section), so it cannot be used to read out all the amplitudes."
        ),
        p("The common myths lesson takes these and other popular claims one at a time, including the claim about entanglement and faster-than-light messages. The next page in this series explains which problems do appear to benefit, and why."),
      ],
    },
    {
      id: "from-bit-to-machine",
      heading: "Putting the whole picture in order",
      blocks: [
        p("The lesson moved from bits to qubits, gates, interference, entanglement, algorithms, hardware and errors. Here is the chain in one place, with the key number for each link, so that you can retell it without notes."),
        ol(
          "A bit is 0 or 1. A qubit has two amplitudes, and its measurement probabilities are their squared sizes.",
          "n qubits have 2ⁿ amplitudes: 1,024 for 10 qubits and over a billion for 30.",
          "Gates change amplitudes. A Hadamard on |0⟩ gives probabilities 0.5 and 0.5, and a second Hadamard returns to 0, the signature of interference.",
          "Entanglement links qubits: the Bell pair gives 00 or 11 and never 01 or 10.",
          "An algorithm arranges interference so that wrong answers cancel. Grover on four items succeeds with probability 1 after one round.",
          "Measurement returns one outcome per shot, so an answer is read from a distribution over many shots, with precision improving as the square root of the shots.",
          "Hardware must meet DiVincenzo’s five requirements, and it is noisy. A circuit of 1,000 gates at 0.1% error each runs error-free only 37% of the time, and error correction is the remedy.",
        ),
        p("If you can retell the seven steps and name the number in each, you have the skeleton of the subject. Every other lesson on this site hangs more detail on one of these steps."),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Why do we need so many physical qubits for one useful one?"),
        p("Because physical qubits make errors, and protecting a logical qubit takes many of them. The error table shows why raw qubits cannot run long algorithms, and the 2025 factoring estimate above shows the scale of the protection."),
        h3("Can I run a quantum computer at home?"),
        p("You can simulate small circuits on any laptop, as the Qiskit listing above does; the memory table shows that 30 qubits fit in 32 gigabytes with the brute-force method. Real devices are reached through cloud services; the cost lesson covers that side."),
      ],
    },
    {
      id: "extra-check",
      heading: "Extra practice: how it works",
      blocks: [
        p("Questions that use the widgets above. All values were computed in NumPy."),
        check(
          ["H1. In the Bell widget, what counts do you expect from 1,000 shots?", "Each of 00 and 11 has probability 0.5, so expect 1,000 × 0.5 = 500 of each. The typical spread is √(1,000 × 0.25) ≈ 16, so anything from about 484 to 516 is unremarkable. 01 and 10 have amplitude 0, so they never appear on an ideal simulator."],
          ["H2. Grover on four items: how many oracle calls, and what is the success probability?", "One oracle call. With N = 4, sin²θ = 1/4, so θ = 30°. After one round the marked amplitude is sin(3 × 30°) = sin 90° = 1, so the success probability is 1² = 1.0 on an ideal simulator."],
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["1. A qubit has amplitudes (0.8, 0.6). What are P(0) and P(1)?", "Square each amplitude: 0.8² = 0.64 and 0.6² = 0.36. They add to 1, as they must, so P(0) = 0.64 and P(1) = 0.36."],
          ["2. After H on four qubits starting at 0000, what is the amplitude of each of the 16 patterns?", "Each qubit becomes (1/√2, 1/√2), so each pattern’s amplitude is (1/√2)⁴ = 1/4 = 0.25. Its probability is 0.25² = 1/16 = 0.0625, and 16 × 0.0625 = 1."],
          ["3. In the four-item search, what are the amplitudes after the oracle if the prize is 01? And after the diffusion step?", "The oracle flips the sign of 01 only: (0.5, −0.5, 0.5, 0.5). The average is (0.5 − 0.5 + 0.5 + 0.5)/4 = 0.25. Each x becomes 0.5 − x, so 0.5 becomes 0 and −0.5 becomes 1: (0, 1, 0, 0). Measuring gives 01 with certainty."],
          ["4. How many bytes does a naive simulation of 32 qubits need at 16 bytes per amplitude?", "2³² = 4,294,967,296 amplitudes. Times 16 bytes gives 68,719,476,736 bytes, about 6.9 × 10¹⁰ bytes or 69 gigabytes. That is four times the 30-qubit figure of 17.2 gigabytes, because two extra qubits double the memory twice."],
          ["5. For a search over 10,000 items, about how many Grover rounds?", "(π/4)√10,000 = 0.785 × 100 = 78.5. The Boyer formula rounds down, giving 78 rounds, compared with about 10,000/2 = 5,000 classical checks for a 50% chance."],
          ["6. For a list of 8 items with one marked, how likely is success after one Grover round, and after two?", "sin²θ = 1/8 gives θ ≈ 20.7°. After one round, sin²(3θ) = sin²(62.1°) ≈ 0.781. After two rounds, sin²(5θ) = sin²(103.5°) ≈ 0.945. A third round would drop it to about 0.330, so two is the best choice."],
          ["7. A circuit has 500 gates, each with a 0.1% chance of error. What is the chance it runs with no error?", "(1 − 0.001)⁵⁰⁰ = 0.999⁵⁰⁰ ≈ 0.606, about 61%. A quick check: 500 × 0.001 = 0.5, and e⁻⁰·⁵ ≈ 0.607, close to the exact value."],
          ["8. You want the measured fraction of 1s to be within about 0.02 of a true value near 0.5. How many shots?", "Set √(0.25/n) = 0.02, so 0.25/n = 0.0004 and n = 0.25 / 0.0004 = 625 shots."],
          ["9. DiVincenzo asks for coherence times of about 10⁴ to 10⁵ gate times. If a gate takes 20 nanoseconds (an illustration), how long must the qubit last?", "10⁴ × 20 ns = 200,000 ns = 0.2 milliseconds, and 10⁵ × 20 ns = 2,000,000 ns = 2 milliseconds. So between 0.2 and 2 milliseconds."],
          ["10. In the Deutsch–Jozsa problem with 3 input bits, how many evaluations does a certain classical method need in the worst case, and how many does the quantum method need?", "Cleve and colleagues give 2ⁿ⁻¹ + 1 for the classical worst case. With n = 3 that is 2² + 1 = 5 evaluations, against 1 for the quantum method. Five works because after 4 equal answers out of 8 inputs the function cannot be balanced."],
        ),
      ],
    },
  ],
  refs: [
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "Craig Gidney (arXiv:2505.15917, 2025)", note: "Opened 23 December 2026. Abstract page only: less than a million noisy qubits and less than a week, against 20 million qubits and 8 hours in the 2019 estimate, under the stated assumptions of a square nearest-neighbour grid, 0.1% gate error, 1 µs surface-code cycle and 10 µs control reaction time." },
    { title: "Basics of quantum information: Single systems, Quantum information", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 23 December 2026. Checked that state-vector entries have squared sizes summing to 1, that a standard-basis measurement gives each outcome with probability equal to the squared size of its entry, the Hadamard matrix and its action on |0⟩ and |1⟩, and the definition of unitary operations." },
    { title: "Basics of quantum information: Multiple systems, Quantum information", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 23 December 2026. Checked tensor products of state vectors, the Bell state |φ⁺⟩ = (|00⟩ + |11⟩)/√2 as an example of entanglement, the GHZ state (|000⟩ + |111⟩)/√2 and the statement that it is not a product state, and the controlled-NOT operation." },
    { title: "Basics of quantum information: Quantum circuits, Introduction", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/introduction", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 23 December 2026. Checked that the lesson introduction lists the no-cloning theorem among the fundamental limitations of quantum information it derives." },
    { title: "HGate", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.HGate", publisher: "Qiskit API documentation, IBM", note: "Opened 23 December 2026. Checked the Hadamard matrix (1/√2)[[1, 1], [1, −1]] used in the worked examples and solutions." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "L. K. Grover, arXiv:quant-ph/9605043 (1996)", note: "Opened 23 December 2026. Abstract page only: a classical method needs to look at a minimum of N/2 names for a 50% chance, while the quantum method takes O(√N) steps." },
    { title: "Tight bounds on quantum searching", url: "https://arxiv.org/pdf/quant-ph/9605034", publisher: "M. Boyer, G. Brassard, P. Høyer, A. Tapp, arXiv:quant-ph/9605034 (1996)", note: "Opened 23 December 2026. Full text (PDF): the marked amplitude after j rounds is sin((2j + 1)θ) with sin²θ = t/N, the number of rounds is about π/(4θ) ≤ (π/4)√(N/t), and with t = N/4 a solution is found with certainty after a single round." },
    { title: "Quantum algorithms revisited", url: "https://arxiv.org/pdf/quant-ph/9708016", publisher: "R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, arXiv:quant-ph/9708016 (1997)", note: "Opened 23 December 2026. Full text (PDF): the abstract’s line on interference of computational paths enhancing correct outcomes; Section 2 on Deutsch’s problem solved with a single function evaluation; Section 3 giving 2ⁿ⁻¹ + 1 classical evaluations in the worst case for the n-bit constant-or-balanced problem against one quantum evaluation." },
    { title: "The Physical Implementation of Quantum Computation", url: "https://arxiv.org/pdf/quant-ph/0002077", publisher: "D. P. DiVincenzo, arXiv:quant-ph/0002077 (2000)", note: "Opened 23 December 2026. Full text (PDF): the five requirements for quantum computation and the two extra ones for communication, and the statement that error correction needs decoherence times of about 10⁴ to 10⁵ times the gate time." },
    { title: "Quantum Computing", url: "https://arxiv.org/pdf/1009.2267", publisher: "T. D. Ladd, F. Jelezko, R. Laflamme, Y. Nakamura, C. Monroe, J. L. O’Brien, arXiv:1009.2267; Nature 464, 45–53 (2010)", note: "Opened 23 December 2026. The arXiv abstract page gives the journal reference Nature 464, 45–53 (2010). Full text (PDF): descriptions of photonic, trapped-ion, neutral-atom, semiconductor-spin, diamond-defect and superconducting approaches, including 1 to 10 ns microwave pulses and dilution refrigerators for superconducting qubits, laser-coupled ions with long coherence, crossed-beam atom arrays, the difficulty of two-photon interactions and the short range of spin couplings." },
  ],
};
