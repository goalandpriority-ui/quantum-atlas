import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const simplyLesson: Lesson = {
  slug: "quantum-computing-explained-simply",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "Quantum Computing Explained Simply (Like You’re 12)",
  seoTitle: "Quantum Computing Explained Simply: A Kid-Friendly Guide With Games, Experiments and No Jargon",
  description:
    "Quantum computing explained like you’re 12: bits as switches, qubits as special coins, waves that cancel, a four-box game, an experiment with sunglasses you can try at home, and an honest list of what quantum computers can and cannot do.",
  intro: [
    "This page explains quantum computing using everyday pictures, games and two experiments you can try at home. It is written so that a curious 12-year-old can follow it, and so that a grown-up who has never studied physics can too. There is no maths beyond adding, multiplying and squaring small numbers.",
    "Pictures help, but every picture is a bit wrong somewhere, so I will tell you where each one breaks. That is better than a story that sounds nice and misleads you later. The numbers in the games are real: I worked out each one with a short Python program (NumPy 2.5.3), and the program is shown on this page so you can run it too.",
    "When a fact comes from outside this page, such as a date, a law about laser pointers or a result from a real quantum chip, the text says who reported it, and the reference list at the bottom says what I checked on that page. If you want the grown-up version afterwards, ‘How a Quantum Computer Works’ goes through the same ideas with more detail.",
  ],
  youWillLearn: [
    "What a bit is, and why a normal computer is a very fast switch-flipper.",
    "What a qubit is, using a ‘quantum coin’ that behaves in a surprising way.",
    "Why waves that cancel are the secret of quantum computing.",
    "How to find a prize in four boxes with one quantum question, step by step with real numbers.",
    "An experiment with polarising sunglasses that shows the same idea with light.",
    "How to measure the thickness of a hair with a laser pointer, a ruler and a wall.",
    "What quantum computers are good for, what they are not, and how to try one for free.",
  ],
  prerequisites: [],
  next: [
    { slug: "how-a-quantum-computer-works", title: "How a Quantum Computer Works" },
    { slug: "what-is-a-qubit", title: "What Is a Qubit?" },
    { slug: "common-quantum-myths-explained", title: "Common Quantum Myths Explained" },
    { slug: "why-quantum-computers-must-be-so-cold", title: "Why Quantum Computers Must Be So Cold" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "The explanations, games, examples and numbers on this page were written and computed for this site (NumPy 2.5.3 on Python 3.13; the circuit widgets are QuantumAtlas simulations, not real hardware). Each reference below was opened on 23 December 2026, and its note says what was checked on that page. Hardware figures are the authors’ or company’s reported values at the date of the source, and may have changed since.",
  sections: [
    {
      id: "switches",
      heading: "Step 1: A normal computer is a pile of switches",
      blocks: [
        p("Think of a light switch. It is either off or on. Call off ‘0’ and on ‘1’. That one switch is called a bit, which is short for ‘binary digit’. Every photo, song and game on a phone is stored as a very long list of 0s and 1s, and every program works by flipping switches in a clever order, very fast."),
        p("With one switch you can store two things. With two switches you can store four combinations: off-off, off-on, on-off, on-on. With three you get eight. Each new switch doubles the number of combinations, so n switches give 2 × 2 × … × 2 (n twos) combinations, written 2ⁿ. But here is the important part: at any moment, the switches are in only one of those combinations. To try them all, the computer has to go through them one at a time (or use lots of copies of itself)."),
        table(
          ["Number of switches", "Combinations possible (2ⁿ)", "Held at one time"],
          [["1", "2", "1"], ["2", "4", "1"], ["3", "8", "1"], ["10", "1,024", "1"], ["20", "1,048,576", "1"], ["30", "1,073,741,824", "1"]],
          "Each extra switch doubles the count. A normal computer can be set to any one of these combinations, but only one at a time."),
        example("Doubling, worked out",
          "Start with 1 switch: 2 combinations.",
          "Add a switch: 2 × 2 = 4. Add another: 4 × 2 = 8. Keep going to 10 switches: 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 1,024.",
          "Ten more switches multiply by 1,024 again: 1,024 × 1,024 = 1,048,576, just over a million.",
          "Ten more again: 1,048,576 × 1,024 = 1,073,741,824, just over a billion. Thirty switches, a billion combinations, but still one combination at a time."
        ),
      ],
    },
    {
      id: "coin",
      heading: "Step 2: A qubit is like a very strange coin",
      blocks: [
        p("A qubit is the quantum version of a switch. Imagine a coin. A normal switch is like a coin lying flat: heads or tails, nothing else. A qubit can be set up in a special way so that when you look at it, you get heads or tails at random."),
        p("So far that sounds like an ordinary coin toss. Here is where it gets strange. I will use the words ‘quantum flip’ for a special kind of flipping (scientists call it a Hadamard gate). A quantum flip does something to the qubit, and the surprise comes when you do it twice."),
        table(
          ["What you do", "Normal coin", "Quantum coin"],
          [
            ["Start with heads", "Heads", "Heads"],
            ["Flip once, then look", "Heads or tails, 50–50", "Heads or tails, 50–50"],
            ["Flip twice, then look", "Heads or tails, 50–50", "Always heads"],
          ],
          "In my computer simulation of 1,000 double flips (the code is further down), the normal coin came up heads 503 times, and the quantum coin came up heads all 1,000 times."),
        p("Flipping a normal coin a second time cannot undo anything: a fair coin is just as random after two flips as after one. But the quantum coin returns to heads every single time. The second flip takes away the randomness that the first one created."),
        callout("Where the coin picture breaks", "A quantum coin is not really a coin and it is not spinning. The picture is only there to give you the surprise. What really happens is that the qubit carries two numbers, called amplitudes, one for heads and one for tails. They can be positive or negative. The chance of seeing an outcome is its amplitude squared. The second flip adds the amplitudes in a way that makes some of them cancel. The next step explains cancelling."),
        example("The quantum coin with its two numbers",
          "Start with heads: the heads number is 1 and the tails number is 0. Chance of heads = 1 × 1 = 1.",
          "The quantum flip has a simple rule. New heads number = (old heads + old tails) × 0.7071. New tails number = (old heads − old tails) × 0.7071. (0.7071 is 1 divided by the square root of 2.)",
          "After one flip: heads = (1 + 0) × 0.7071 = 0.7071, tails = (1 − 0) × 0.7071 = 0.7071. Squaring each gives 0.5 and 0.5: a fair coin.",
          "After the second flip: heads = (0.7071 + 0.7071) × 0.7071 = 1.0, tails = (0.7071 − 0.7071) × 0.7071 = 0. Squaring gives 1 and 0: always heads.",
          "The tails number vanished because a plus and a minus met. That is the whole trick, and it is called interference."
        ),
      ],
    },
    {
      id: "waves",
      heading: "Step 3: Waves that cancel",
      blocks: [
        p("Drop two pebbles into a still pond, close together. Ripples spread out from each. Where a peak from one meets a peak from the other, the water goes up higher. Where a peak meets a trough, the water can stay flat: the ripples have cancelled. Adding waves like this, with their ups and downs, is called interference."),
        p("The surprising thing about the tiny world of atoms and light is that the ‘chances’ of things happening are worked out from numbers that behave like ripples. One of these numbers can be added to another so that the total gets bigger, or so that it vanishes. That is why the quantum coin works. Its first flip makes two ripples, and the second flip lines them up so that the tails ripple cancels completely and the heads ripple grows."),
        table(
          ["Two ripples", "Added together", "Chance (total squared)"],
          [["+1 and +1", "+2: bigger", "—"], ["+1 and −1", "0: gone", "0"], ["+0.5 and +0.5", "+1: reinforced", "1"], ["+0.5 and −0.5", "0: gone", "0"]],
          "Ripples are numbers that can be positive or negative. Adding them can make the total bigger or make it vanish. (The first row is not a chance, because chances cannot be bigger than 1; real quantum steps always keep the total of all chances equal to 1.)"),
        p("A quantum computer is a machine built to make the ripples of the wrong answers cancel and the ripples of the right answer add up. At the end, you look, and the right answer is the one most likely to be left."),
        callout("What this does not mean", "It does not mean a quantum computer ‘tries every answer at once’ and reads them all. Looking gives you one answer only. All the cleverness goes into arranging the cancelling before you look. The page ‘Common Quantum Myths Explained’ takes this myth apart in more detail."),
      ],
    },
    {
      id: "boxes",
      heading: "Step 4: The four-box game",
      blocks: [
        p("There are four boxes, numbered 1 to 4, and a prize is hidden in one of them. You may not look inside. A helper can answer one kind of question: ‘Is the prize in box so-and-so?’ With a normal computer, you ask about the boxes one by one. In the worst case you ask three times (if the first three are empty, the prize must be in the fourth)."),
        p("A quantum computer can find the prize with one question, using the cancelling trick. The method was published by Lov Grover of Bell Labs in 1996. His paper calls its key step ‘inversion about average’, and that is exactly the ‘average trick’ below."),
        ol(
          "Give every box the same ripple of size 0.5. Squaring 0.5 gives 0.25, so each box has a one-in-four chance if you look now.",
          "Ask the helper once, in a special quantum way. The question flips the sign of the ripple on the prize box only. Say the prize is in box 3. Now the ripples are 0.5, 0.5, −0.5, 0.5. Nothing visible has changed, since −0.5 squared is still 0.25.",
          "Do the average trick. The average of the four ripples is (0.5 + 0.5 − 0.5 + 0.5) ÷ 4 = 1 ÷ 4 = 0.25. Replace each ripple by ‘twice the average minus the ripple’, which is 0.5 minus the ripple. So 0.5 becomes 0.5 − 0.5 = 0, and −0.5 becomes 0.5 − (−0.5) = 1.0.",
          "The ripples are now 0, 0, 1.0, 0. Box 3 has a chance of 1.0 × 1.0 = 1, a certainty, and the other boxes have none."
        ),
        table(
          ["Step", "Ripples for boxes 1, 2, 3, 4", "Chance the prize box is chosen"],
          [
            ["Start", "0.5, 0.5, 0.5, 0.5", "1 in 4"],
            ["After the special question", "0.5, 0.5, −0.5, 0.5", "still 1 in 4"],
            ["After the average trick", "0, 0, 1.0, 0", "certain"],
          ],
          "Worked out with the rules of Grover’s search. For four boxes, one round gives exactly 1. I checked all four prize positions in NumPy and each one ends at certainty."),
        example("Eight boxes: not quite certain",
          "With eight boxes, each starting ripple is 1 ÷ √8 ≈ 0.3536, and 0.3536 squared is 0.125, one in eight.",
          "Round 1: flip the prize sign, then do the average trick. The prize ripple becomes 0.8839 and every other ripple 0.1768. Chance of the prize: 0.8839 squared ≈ 0.781.",
          "Round 2: the prize ripple becomes 0.9723 and the others −0.0884. Chance: 0.9723 squared ≈ 0.945.",
          "Round 3 overshoots: the prize ripple falls to 0.5745, a chance of only 0.330. So the best plan for eight boxes is two rounds, with a 94.5% chance of success.",
          "Lesson: the trick is like pushing a swing. Push the right number of times and it goes highest; push too often and it comes back down."
        ),
        p("How many rounds do bigger games need? Grover’s paper says the number of rounds grows like the square root of the number of boxes, and that searching one by one needs on average half the boxes. The best number of rounds works out at about 0.785 × √N (0.785 is π ÷ 4), which I computed for several sizes below."),
        table(
          ["Boxes (N)", "Average checks one by one (N ÷ 2)", "Best number of quantum rounds", "Chance of success after those rounds"],
          [
            ["4", "2", "1", "1.000"],
            ["16", "8", "3", "0.961"],
            ["64", "32", "6", "0.997"],
            ["1,024", "512", "25", "0.9995"],
            ["1,000,000", "500,000", "785", "more than 0.99999"],
          ],
          "Rounds and chances computed in NumPy with Grover’s rules; the one-by-one average N ÷ 2 is the figure Grover’s paper uses for comparison."),
        p("With a million boxes, 785 quantum rounds replace about 500,000 checks on average. That is a big saving, but notice what it is not: it is not one step, and it is not ‘a million times faster’. It is a square-root saving, and it only works because the ripples can cancel. The deeper lesson ‘Grover’s Algorithm’ goes through the maths."),
      ],
    },
    {
      id: "sunglasses",
      heading: "An experiment you can try: three sunglasses",
      blocks: [
        p("Light is a wave, and it can wiggle in different directions. A polarising filter, like the lenses of some sunglasses, only lets through light that wiggles in one direction. This experiment is safe and easy, and it shows the same ‘surprise’ as the quantum coin."),
        p("You need three polarising filters. Old polarising sunglasses, camera filters or the sheets sold in science kits will do. Never look at the Sun. Use a lamp or a white phone screen as your light."),
        ol(
          "Hold one filter in front of a lamp and turn it. The brightness hardly changes, because lamp light wiggles in all directions.",
          "Put a second filter in front of the first and turn it. At one angle light gets through, and a quarter turn (90 degrees) later the light is almost blocked. The two filters are now ‘crossed’.",
          "Keep those two crossed and slip the third filter between them, turned halfway (45 degrees). Light comes back. Adding a filter lets more light through, not less."
        ),
        p("The rule for a filter is called Malus’s law: the fraction of polarised light that passes a filter turned by an angle is the cosine of that angle, squared. At 45° that is 0.7071 squared = 0.5. At 90° it is 0. The HyperPhysics pages from Georgia State University state the 45° result directly: with the middle filter at 45° between crossed filters, 25% of the light gets through, from using Malus’s law twice. For lamp light, which wiggles every way, a perfect first filter passes the average of the cosine squared over all directions; I averaged it over a million directions in NumPy and got exactly 0.5."),
        table(
          ["Filters in the stack", "Light left (compared with the lamp)", "Calculation"],
          [
            ["One filter", "1/2", "Average of cosine squared over all directions = 0.5"],
            ["Two crossed (0° then 90°)", "0", "½ × (cos 90°)² = ½ × 0"],
            ["Three: 0°, 45°, 90°", "1/8 = 0.125", "½ × ½ × ½: each 45° step passes half"],
            ["Four: 0°, 30°, 60°, 90°", "0.211", "½ × 0.75 × 0.75 × 0.75"],
          ],
          "Ideal filters, computed in NumPy. HyperPhysics notes that real Polaroid is not an ideal filter and leaks a little light even when crossed, so your stack will not match these numbers exactly."),
        example("More filters, more light",
          "Split the 90° turn into more, smaller steps. With 3 steps of 30°, each step passes (cos 30°)² = 0.75, so the light left is ½ × 0.75 × 0.75 × 0.75 ≈ 0.211.",
          "With 5 steps of 18°, each step passes (cos 18°)² ≈ 0.9045, so the light left is ½ × 0.9045 × 0.9045 × 0.9045 × 0.9045 × 0.9045 ≈ 0.303. With 10 steps of 9°, about 0.390.",
          "With 100 steps of 0.9°, about 0.488: almost all of the half that got through the first filter.",
          "Small turns barely disturb the light, so many small filters can twist its direction a full quarter turn while losing very little. One big turn of 90° blocks everything."
        ),
        p("Why does a middle filter let light through? It does not just block light. It changes the direction the light wiggles, so the last filter now sees something it can partly accept. The filtering changes the thing filtered. This is the same lesson as the quantum coin: in the quantum world, looking, filtering and measuring are not passive."),
        callout("Same maths, different system", "The three-filter result 1/8 is the same arithmetic that appears in the Level 8 lesson ‘Spin and the Stern–Gerlach Experiment’, where particles sent through three magnetic filters behave the same way."),
      ],
    },
    {
      id: "try-it",
      heading: "Try it yourself: three tiny quantum experiments",
      blocks: [
        p("Reading about a quantum coin is one thing. Flipping one is better. The three widgets below run small circuits on a simulator in your browser, with nothing to install. A circuit is a list of steps (called gates) applied to qubits, read from left to right. For each one, guess the outcome first, then press Run, then read the explanation. Do not skip the guess: predicting and checking is what turns an explanation into understanding."),
        h3("Experiment 1: the quantum coin"),
        p("One qubit starts as a definite 0. One quantum flip (a Hadamard gate, written H) makes it a 50/50 coin. Measure it many times. I checked the exact answer in NumPy: 0.5 for 0 and 0.5 for 1."),
        C.coin,
        h3("Experiment 2: flip twice and the randomness disappears"),
        p("Apply the same gate twice. If it were an ordinary random coin, you would still get a random result. My NumPy check gives a chance of 1 for 0 and 0 for 1."),
        C.hh,
        h3("Experiment 3: two coins that always agree"),
        p("Two qubits, a flip on the first and then a link (a CNOT gate, which flips the second qubit only when the first is 1). Each coin on its own looks random, but together they always match. My NumPy check gives 0.5 for 00, 0.5 for 11, and 0 for 01 and 10. In the results, the first qubit (q0) is the rightmost digit, but here both digits always agree, so the order does not matter."),
        C.bell,
        p("The second experiment is the heart of the matter. The first gate gave a 50/50 coin and the second took it back to 0 with certainty. A fair random coin cannot do that, because random choices never un-mix. This is interference, and it is the feature that quantum algorithms use. It also answers the question ‘is a qubit just a coin that is both heads and tails?’ No: a coin that is only random would not undo itself."),
        callout("What these widgets are", "They are QuantumAtlas simulations: a perfect, noise-free calculation running in your browser, not a real quantum chip. Real chips make small mistakes (the error-correction section below gives real numbers), so on real hardware Experiment 2 would usually show a few 1s. ‘From Simulator to Real Hardware’ shows what changes when you move to a real machine."),
      ],
    },
    {
      id: "hair",
      heading: "A second experiment: measure a hair with a laser pointer",
      blocks: [
        callout("Safety first", "Do this only with an adult. The US Food and Drug Administration says laser pointers sold for pointing are limited to 5 milliwatts of visible light (its Class IIIa, also called Class 3R) and that even these ‘can be dangerous’, for example by flash-blinding someone. Use the lowest-power pointer you have, never point it at anyone’s face, and keep mirrors and glasses out of the beam. If you are not sure, skip this one. The sunglasses experiment is safer."),
        p("When light passes a thin object like a hair, it spreads out and makes a row of bright and dark spots on a wall. This is the ‘ripples that add and cancel’ idea again, with ordinary light waves. A teaching handout from the University of Waterloo’s Institute for Quantum Computing describes this exact activity, measuring the width of a hair with a laser pointer, a tape measure and a wall, and it says most human hairs are between 0.001 and 0.01 centimetres wide. That is 10 to 100 micrometres (a micrometre is a thousandth of a millimetre)."),
        p("Why does a hair act like a slit? A lab sheet from MIT’s physics course 8.02 states the reason, called Babinet’s principle: a thin solid object makes the same pattern as a hole of the same size. So the usual single-slit rule applies. For small angles it gives: spot spacing = (wavelength × distance to the wall) ÷ (thickness of the hair). Check your pointer’s label or manual for its wavelength. I use 650 nanometres (0.00000065 metres) below as an illustration for a red pointer; use your own pointer’s number."),
        table(
          ["Hair thickness", "Distance to wall", "Spot spacing (calculated)"],
          [
            ["10 micrometres (thinnest in the Waterloo range)", "3 metres", "195 millimetres"],
            ["20 micrometres", "3 metres", "97.5 millimetres"],
            ["50 micrometres", "3 metres", "39 millimetres"],
            ["80 micrometres", "3 metres", "24.4 millimetres"],
            ["100 micrometres (thickest in the Waterloo range)", "3 metres", "19.5 millimetres"],
          ],
          "Calculated in NumPy with spacing = 650 nm × 3 m ÷ thickness. The thicknesses are illustrations inside the 10–100 micrometre range from the Waterloo handout. Thin hairs give wide spacing."),
        example("Turning the spots into a measurement",
          "Stretch one hair across a card frame, shine the pointer at it, and measure the spacing between neighbouring dark spots on a wall 3 metres away. Suppose you find 25 millimetres, which is 0.025 metres.",
          "Turn the rule around: thickness = (wavelength × distance) ÷ spacing.",
          "Put in the numbers: 0.00000065 × 3 = 0.00000195. Then 0.00000195 ÷ 0.025 = 0.000078 metres.",
          "That is 78 micrometres, inside the 10–100 micrometre range. You have measured something thinner than a tenth of a millimetre with a ruler and a wall.",
          "Check the small-angle shortcut: the spots spread at an angle of about 0.47 degrees, and the exact calculation with that angle gives 24.376 millimetres instead of 24.375, so the shortcut is fine here."
        ),
        p("Measure across several spots and divide, rather than measuring one gap: if five gaps measure 122 millimetres, one gap is 24.4 millimetres, and your ruler error is spread over five gaps. The same habit, taking many readings and averaging, is how scientists read results from a quantum computer, as the shots question in the practice section shows."),
      ],
    },
    {
      id: "code",
      heading: "Try it on a computer: the quantum coin in a few lines",
      blocks: [
        p("If you can write a little Python (or have a grown-up who can), you can build the quantum coin and the four-box game. The code below uses the NumPy library. It is the same code I ran to get the numbers on this page."),
        math([
          "import numpy as np",
          "rng = np.random.default_rng(2)",
          "H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)     # the ‘quantum flip’",
          "heads = np.array([1, 0])                         # start with heads",
          "after_two_flips = H @ H @ heads",
          "p_heads = abs(after_two_flips[0]) ** 2           # chance of heads",
          "print(p_heads)",
          "trials = 1000",
          "normal = (rng.random(trials) < 0.5).sum()        # a normal fair coin",
          "quantum = (rng.random(trials) < p_heads).sum()   # the quantum coin",
          "print(normal, quantum)",
          "# output: 0.9999999999999996",
          "# output: 503 1000",
        ], "Run on 23 December 2026 with Python 3.13 and NumPy 2.5.3. The first printed number is 1 up to computer rounding. The counts 503 and 1000 are the ones quoted earlier on this page (random seed 2)."),
        p("Now the four boxes. The average trick is one line, and you can change which box has the prize."),
        math([
          "import numpy as np",
          "ripples = np.array([0.5, 0.5, 0.5, 0.5])        # start: equal ripples",
          "prize = 2                                       # box 3 (counting from 0)",
          "ripples[prize] *= -1                            # the special question",
          "ripples = 2 * ripples.mean() - ripples          # the average trick",
          "print(ripples ** 2)",
          "# output: [0. 0. 1. 0.]",
        ], "Run on 23 December 2026 with Python 3.13 and NumPy 2.5.3. Try prize = 0, 1 or 3: I did, and the single 1 moves to that box each time."),
        p("Changing the numbers is the best way to learn. Try eight boxes: start with eight ripples of 0.3536 and repeat the last two lines. After one round the prize chance is about 0.781 and after two about 0.945, the numbers in the eight-box example above."),
      ],
    },
    {
      id: "five-questions",
      heading: "Five questions a curious friend will ask",
      blocks: [
        h3("‘So is it faster than my laptop?’"),
        p("Not for everything. The four-box game shows the honest picture: a saving for a special kind of problem, not a faster version of everything. For email, video and games, a laptop is the right tool. ‘Quantum Computers Versus GPUs’ compares the two kinds of machine in detail."),
        h3("‘Why does it need to be so cold?’"),
        p("This question has a whole lesson of its own, ‘Why Quantum Computers Must Be So Cold’, with the temperatures worked out. The short version fits this page’s picture: the ripples are delicate, and heat is one of the things that jostles them."),
        h3("‘Can I use one today?’"),
        p("Yes, through the internet. IBM’s documentation describes a free ‘Open Plan’ for people who are learning, which gives up to 10 minutes of time on its real quantum processors in each rolling 28-day window. Ten minutes every 28 days is about 21 seconds a day, or about 130 minutes a year, which is plenty for small circuits. Simulators, like the widgets on this page, cost nothing and run on your own computer."),
        h3("‘Will it break the internet?’"),
        p("Peter Shor showed in 1995 that a quantum computer could factor large numbers and solve a related problem called the discrete logarithm in a reasonable number of steps. His paper notes that both problems are the basis of cryptosystems, the locks used to keep internet traffic private. His abstract calls the quantum computer ‘hypothetical’, and NIST’s 2024 announcement still describes such a machine as something some experts expect ‘within a decade’, not something that exists. Meanwhile, the US National Institute of Standards and Technology (NIST) published three new standards on 13 August 2024, called FIPS 203, 204 and 205, designed to resist quantum attacks. ‘Post-Quantum Cryptography Explained Simply’ tells that story."),
        h3("‘Do I need to know physics?’"),
        p("No. For the ideas in this lesson you need only the habit of tracking possibilities and adding numbers with signs. To work with circuits you will want some vectors and matrices, and ‘Can You Learn Quantum Computing Without Physics?’ explains where to start."),
      ],
    },
    {
      id: "hard",
      heading: "Why quantum computers are so hard to build",
      blocks: [
        p("The cancelling ripples are delicate. If something bumps into a qubit (a bit of heat, a vibration, a stray magnetic field), the ripples get messed up and the cancelling stops working. It is like trying to keep the ripples on a pond perfectly neat while people throw stones in."),
        p("Mistakes creep in even in the best machines, so the plan is error correction: use many physical qubits together to protect one ‘logical’ qubit, and keep checking for mistakes without looking at the answer itself. Google Quantum AI’s 2024 paper ‘Quantum error correction below the surface code threshold’ gives a feel for the numbers. The paper is headed ‘Google Quantum AI and Collaborators’, and the authors describe a 105-qubit chip made of superconducting qubits. They report a memory built from 101 physical qubits (a ‘distance-7’ code) that protects one logical qubit, with an error of about 0.143% per round of checking, and they report that it outperforms their best single physical qubit by a factor of about 2.4."),
        example("What 0.143% per round means",
          "If each round has a 0.143% chance of a mistake, the chance of getting through one round safely is 1 − 0.00143 = 0.99857.",
          "For 1,000 rounds in a row, multiply 0.99857 by itself 1,000 times. NumPy gives about 0.239, so roughly a one-in-four chance of no mistake at all.",
          "The authors report rounds lasting about 1.1 microseconds, so 1,000 rounds take about 1.1 milliseconds. Useful programs need far more rounds, which is why researchers want bigger codes with lower errors.",
          "And 101 physical qubits were needed for one well-protected qubit. That is why ‘number of qubits’ on its own says little about how useful a machine is."
        ),
        table(
          ["Everyday thing", "Quantum computer equivalent", "Where the comparison breaks"],
          [
            ["A radio that gets crackly if you move it", "A qubit that loses its ripples if it is disturbed", "A radio still plays; a disturbed qubit can give a wrong answer with no warning"],
            ["Spell-check", "Error correction, which finds mistakes", "Spell-check reads your words; quantum error correction must find mistakes without reading the answer"],
            ["A library with silence rules", "Shielding the qubits from heat and noise", "A library is quiet enough for people; qubits need far quieter surroundings"],
          ],
          "Each comparison is only partly right; the third column says where it stops working."),
      ],
    },
    {
      id: "good",
      heading: "What are quantum computers good for?",
      blocks: [
        table(
          ["Job", "Quantum computer helpful?", "Why"],
          [
            ["Playing a video game", "No", "No quantum trick like the four-box game applies; a normal computer is the right tool"],
            ["Browsing the web", "No", "Same reason: nothing to cancel"],
            ["Searching a huge unsorted list", "A bit", "A square-root saving, like the four-box game (785 rounds instead of about 500,000 checks for a million boxes)"],
            ["Breaking some secret codes", "Yes, if a large enough machine is built", "Shor’s algorithm; NIST in 2024 still described such a machine as yet to come"],
            ["Working out how molecules behave", "A hoped-for use, under research", "Molecules follow quantum rules; ‘Quantum Computing in Medicine and Chemistry’ separates results from hopes"],
          ],
          "A simple version of the table on the ‘Why We Need Quantum Computers’ page."),
        p("A quantum computer is a special tool. You would not use a telescope to hammer a nail. Quantum computers are being built for a small number of jobs where they might be far better than ordinary computers, and the rest of the time you keep using the computers you have."),
        callout("Wrong ideas to drop", "It does not try every answer at once, it is not faster at everything, and more qubits alone does not mean more useful (remember 101 qubits for one protected qubit). ‘Common Quantum Myths Explained’ checks these and more against sources."),
      ],
    },
    {
      id: "history",
      heading: "Where the word ‘quantum’ comes from",
      blocks: [
        p("The Nobel Prize organisation’s page on Max Planck says he solved a problem about the light given off by hot objects in 1900, by proposing that this radiation comes in packets, called quanta, each with a fixed amount of energy. He received the 1918 Nobel Prize in Physics ‘by his discovery of energy quanta’, in the words of the prize motivation. That is 126 years before this page was written, and the prize came 18 years after the idea."),
        p("The physics of those small packets grew into quantum mechanics. A quantum computer is a computer built to use that physics directly. It is called quantum because it uses the rules of the tiny world, not because it is tiny itself. The Level 8 lessons, starting with ‘What Is Quantum Mechanics?’, tell the story with numbers, and ‘A Short History of Quantum Computing’ picks it up from there."),
      ],
    },
    {
      id: "teachers",
      heading: "For parents and teachers: a 30-minute plan",
      blocks: [
        p("If you want to use this page with a child or a class, here is one way to do it. The timings are my suggestion and have not been tested in a classroom, so adjust them freely."),
        table(
          ["Minutes", "Activity", "What it shows"],
          [
            ["0–5", "Ask: what is a bit? Use light switches or a row of coins; double the count for each extra coin", "Bits, 2ⁿ, and that a normal computer is in one state at a time"],
            ["5–10", "Drop two pebbles in a basin, or draw two sets of ripples", "Waves adding and cancelling"],
            ["10–15", "The quantum coin: work through the two-numbers example on paper", "A flip that undoes a flip"],
            ["15–25", "Three sunglasses experiment, then the four-filter version", "Filtering changes what is filtered; 1/8 gets through"],
            ["25–30", "Discuss what quantum computers are for, using the ‘good for’ table", "Realistic expectations"],
          ],
          "A suggested plan. Adjust it to the age and attention span of the group."),
        h3("Questions to discuss"),
        ul(
          "Why is it surprising that a second flip makes the coin predictable?",
          "In the sunglasses test, which filter changed the light, and how?",
          "Why does the eight-box game get worse if you do a third round?",
          "If you were building a quantum computer, what would you worry about most?",
          "Which problems would you want a quantum computer to solve, and why?"
        ),
      ],
    },
    {
      id: "explain",
      heading: "Explain it yourself: three lengths",
      blocks: [
        p("A good test of understanding is to explain an idea to someone else. Here are three versions you can adapt."),
        table(
          ["Length", "Explanation"],
          [
            ["One sentence", "A quantum computer keeps signed numbers called amplitudes for its possible answers, and arranges them so wrong answers cancel and the right one is left."],
            ["One minute", "A normal computer stores information in switches that are off or on. A quantum computer uses qubits, which carry ripple-like numbers that can be positive or negative. Special steps make the ripples of wrong answers cancel and the ripple of the right answer grow. When you look, you get one answer, and if the steps were designed well, it is probably the right one. It helps only for certain problems, and it is hard to build because the ripples are easily disturbed."],
            ["Five minutes", "Use the four steps of this page: switches, the quantum coin, ripples that cancel, and the four-box game. Finish with the sunglasses experiment and the ‘wrong ideas to drop’ box."],
          ],
          "Three ways to explain the same idea."),
      ],
    },
    {
      id: "words",
      heading: "Word list",
      blocks: [
        table(
          ["Word", "Meaning in plain English"],
          [
            ["Bit", "A switch that is 0 or 1"],
            ["Qubit", "The quantum version of a bit"],
            ["Amplitude", "The ‘ripple’ number for each possibility; it can be positive or negative, and squaring it gives the chance"],
            ["Superposition", "A qubit with non-zero ripples for both 0 and 1"],
            ["Interference", "Ripples adding up or cancelling"],
            ["Gate", "One step that changes the ripples, like the quantum flip"],
            ["Entanglement", "Two qubits linked so that they cannot be described one at a time, like the two coins that always agree"],
            ["Measurement", "Looking at a qubit, which gives one answer at random according to the chances"],
            ["Shot", "One run of a circuit ending in one measurement"],
            ["Error correction", "Many qubits working together to catch and fix mistakes"],
          ],
          "The main words, with a simple meaning for each."),
      ],
    },
    {
      id: "faq",
      heading: "Questions kids (and adults) ask",
      blocks: [
        h3("Is it magic?"),
        p("No. Every step is a calculation you can check with numbers, like the four-box game. It seems magical because the rules are different from everyday objects, but the rules are exact."),
        h3("Is the answer always right?"),
        p("Not always. In the eight-box game, the best plan succeeds 94.5% of the time. So people run the same circuit many times (each run is called a shot) and look at which answer comes up most. Real machines also make small mistakes, which is another reason for repeating."),
        h3("Can I try a real quantum computer?"),
        p("Yes, through IBM’s free plan described above. The page ‘From Simulator to Real Hardware’ shows the steps."),
        h3("Why do people say it is weird?"),
        p("Because small things like atoms and light do not follow the rules we see with balls and pebbles. Their chances come from numbers that can cancel, as in the coin and the filters. Quantum computing is the engineering of those rules."),
      ],
    },
    {
      id: "practice",
      heading: "Practice: do you get it?",
      blocks: [
        p("Each answer shows the working. Try each question before opening the answer."),
        check(
          ["1. How many combinations can 5 switches be set to? How many can they hold at one time?", "Each switch doubles the count: 2 × 2 × 2 × 2 × 2 = 32 combinations. A normal computer holds only one of them at a time."],
          ["2. Two ripples of +0.7 and −0.7 meet. What is the total, and what is the chance?", "+0.7 + (−0.7) = 0. The chance is 0 × 0 = 0: they cancel completely."],
          ["3. A quantum coin starts at heads (numbers 1 and 0). Use the flip rule once. What are the two numbers and the chances?", "Heads = (1 + 0) × 0.7071 = 0.7071; tails = (1 − 0) × 0.7071 = 0.7071. Each squared is 0.5, so 50–50."],
          ["4. Now flip again. Show why tails disappears.", "New tails = (0.7071 − 0.7071) × 0.7071 = 0 × 0.7071 = 0. New heads = (0.7071 + 0.7071) × 0.7071 = 1.4142 × 0.7071 = 1.0. Chance of heads 1, tails 0. The plus and minus cancelled."],
          ["5. In the four-box game the prize is in box 1. Write the ripples after the special question, then after the average trick.", "After the question: −0.5, 0.5, 0.5, 0.5. The average is (−0.5 + 0.5 + 0.5 + 0.5) ÷ 4 = 0.25, so new = 0.5 − old: 0.5 − (−0.5) = 1.0 for box 1, and 0.5 − 0.5 = 0 for the others. Result: 1.0, 0, 0, 0, so box 1 is certain."],
          ["6. With 16 boxes, about how many rounds does the rule 0.785 × √N suggest, and how does that compare with checking one by one?", "√16 = 4, and 0.785 × 4 = 3.14, so 3 rounds. My NumPy run gives a 96.1% chance of success after 3 rounds. One by one takes 16 ÷ 2 = 8 checks on average."],
          ["7. How much lamp light gets through three ideal filters at 0°, 45° and 90°? And with the middle filter at 30° instead?", "At 45°: ½ × (cos 45°)² × (cos 45°)² = ½ × 0.5 × 0.5 = 0.125, one-eighth. At 30°: the first step turns 30° and the second 60°, so ½ × (cos 30°)² × (cos 60°)² = ½ × 0.75 × 0.25 = 0.094. The even split at 45° lets more through."],
          ["8. A hair is 60 micrometres thick. With a 650 nm laser and a wall 2 m away, what is the spot spacing?", "Spacing = wavelength × distance ÷ thickness = 0.00000065 × 2 ÷ 0.00006 = 0.0000013 ÷ 0.00006 ≈ 0.0217 m, about 22 mm."],
          ["9. Same laser, wall 2 m away, and you measure a spacing of 30 mm. How thick is the hair? Is it inside the 10–100 micrometre range?", "Thickness = 0.00000065 × 2 ÷ 0.030 = 0.0000013 ÷ 0.030 ≈ 0.0000433 m, about 43 micrometres. Yes, inside the range."],
          ["10. How many shots do you need so that a 50/50 coin’s measured fraction is usually within about ±3%?", "The typical wobble (standard error) of a fraction near one half is √(0.25 ÷ N). ‘Usually’ means about two wobbles, so one wobble should be 0.015. Then 0.25 ÷ N = 0.015 × 0.015 = 0.000225, so N = 0.25 ÷ 0.000225 ≈ 1,111. About a thousand shots."],
          ["11. A protected qubit has a 0.143% chance of a mistake in each round. Roughly what is the chance of no mistake in 1,000 rounds?", "Safe chance per round = 1 − 0.00143 = 0.99857. Multiply 1,000 of them together: NumPy gives about 0.239, roughly one in four."],
          ["12. IBM’s free plan gives up to 10 minutes per 28 days. About how many seconds is that per day?", "10 minutes = 600 seconds. 600 ÷ 28 ≈ 21.4 seconds per day."],
        ),
      ],
    },
  ],
  refs: [
    { title: "A fast quantum mechanical algorithm for database search (full text, arXiv quant-ph/9605043)", url: "https://arxiv.org/pdf/quant-ph/9605043", publisher: "Lov K. Grover, Bell Labs; arXiv (originally in Proceedings of STOC 1996)", note: "Opened 23 December 2026. Opened the full PDF. Checked that it finds an item in O(√N) steps, that it compares with one-by-one search needing on average N/2 items, and that Section 4 names the key step ‘inversion about average’. The paper does not state the 0.785 × √N round count; that figure and the table of success chances were computed in NumPy for this page." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer (arXiv quant-ph/9508027)", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "Peter W. Shor; arXiv", note: "Opened 23 December 2026. Abstract page only. Checked the submission date (31 August 1995), the claim of steps polynomial in the input size for factoring and discrete logarithms, the description of the quantum computer as hypothetical, and that both problems underlie proposed cryptosystems." },
    { title: "Crossed Polarizers", url: "https://hyperphysics.gsu.edu/hbase/phyopt/polcross.html", publisher: "HyperPhysics, Georgia State University", note: "Opened 23 December 2026. Checked that ideal crossed polarizers block all light, that a middle polarizer at 45° between crossed ones transmits 25% of the light by applying the Law of Malus twice, and that real Polaroid is not ideal and leaks some light when crossed." },
    { title: "Important Information for Laser Pointer Manufacturers", url: "https://www.fda.gov/radiation-emitting-products/laser-products-and-instruments/important-information-laser-pointer-manufacturers", publisher: "US Food and Drug Administration", note: "Opened 23 December 2026. Checked the 5 milliwatt limit for pointers in the visible range 400–710 nm, the limit to Class IIIa (IEC Class 3R), and the statement that Class IIIa / 3R lasers can be dangerous, including flash blinding. The page shows ‘Content current as of 12/04/2017’." },
    { title: "Laser Interference (teacher resource: Measuring the Width of a Hair)", url: "https://uwaterloo.ca/institute-for-quantum-computing/resources/teacher-resources/download/laser-interference", publisher: "Institute for Quantum Computing, University of Waterloo", note: "Opened 23 December 2026. Checked the activity ‘Measuring the Width of a Hair’ (laser pointer, measuring tape, a strand of hair, wall distance and spot separation) and its statement that most human hairs are between 0.01 and 0.001 centimetres. The formula on that page is an image; the formula used here comes from the MIT lab sheet below." },
    { title: "8.02 Physics II, Spring 2007: Experiment 9 (Interference and Diffraction)", url: "https://www.ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/80de81c8897a6835c7771736d6385fa3_experiment9.pdf", publisher: "MIT OpenCourseWare", note: "Opened 23 December 2026. Checked that the lab measures a hair’s thickness by diffraction using the single-slit minima condition (a sin θ = mλ), and that it states Babinet’s principle: a hair makes the same pattern as a hole of the same size. The small-angle spacing rule used here follows from that condition; the numbers were computed in NumPy." },
    { title: "Plans overview (IBM Quantum Platform documentation)", url: "https://quantum.cloud.ibm.com/docs/guides/plans-overview", publisher: "IBM Quantum", note: "Opened 23 December 2026. Checked that the Open Plan is free, gives up to 10 minutes (as resource units) per rolling 28-day window, and is recommended for people learning quantum computing; also noted the other plans listed (Flex, Pay-As-You-Go, Premium, On-Prem)." },
    { title: "NIST Releases First 3 Finalized Post-Quantum Encryption Standards", url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards", publisher: "US National Institute of Standards and Technology", note: "Opened 23 December 2026. Checked the release date (13 August 2024) and the three standards: FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), designed to resist attacks by quantum computers." },
    { title: "Quantum error correction below the surface code threshold (arXiv 2408.13687, full text)", url: "https://arxiv.org/pdf/2408.13687", publisher: "Google Quantum AI and Collaborators; arXiv", note: "Opened 23 December 2026. Opened the full PDF. Checked the header ‘Google Quantum AI and Collaborators’, the description in Section II of a 105-qubit processor with a square grid of superconducting transmon qubits, and from the abstract (also read on the arXiv abstract page, which gives the submission date 24 August 2024): the 101-qubit distance-7 code, the logical error of 0.143% ± 0.003% per cycle, the factor of about 2.4 over the best physical qubit, and the 1.1 µs cycle time. These are the authors’ reported values." },
    { title: "Max Planck: Facts (Nobel Prize in Physics 1918)", url: "https://www.nobelprize.org/prizes/physics/1918/planck/facts/", publisher: "Nobel Prize Outreach / nobelprize.org", note: "Opened 23 December 2026. Checked the prize motivation (‘by his discovery of energy quanta’), that Planck solved the radiation problem in 1900, and that he proposed radiation comes in packets (quanta) of fixed energy." },
  ],
};
