import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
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
    "This page explains quantum computing using everyday pictures, games and one experiment you can try at home. It is written so that a curious 12-year-old can follow it, and so that a grown-up who has never studied physics can too. There is no maths beyond adding and multiplying small numbers.",
    "Pictures help, but every picture is a bit wrong somewhere, so I will tell you where each one breaks. That is better than giving you a story that sounds nice and misleads you later. The numbers in the games are real: I checked each one with a computer.",
    "If you want the grown-up version afterwards, the pages ‘How a Quantum Computer Works’ and ‘Why We Need Quantum Computers’ go through the same ideas with more detail.",
  ],
  youWillLearn: [
    "What a bit is, and why a normal computer is just a very fast switch-flipper.",
    "What a qubit is, using a ‘quantum coin’ that behaves in a surprising way.",
    "Why waves that cancel are the secret of quantum computing.",
    "How to find a prize in four boxes with one quantum step.",
    "An experiment with polarising sunglasses that shows the same idea with light.",
    "What quantum computers are good for, and what they are not.",
  ],
  prerequisites: [],
  next: [
    { slug: "how-a-quantum-computer-works", title: "How a Quantum Computer Works" },
    { slug: "why-we-need-quantum-computers", title: "Why We Need Quantum Computers" },
    { slug: "what-is-a-qubit", title: "What Is a Qubit?" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "This page is a simplified retelling of ideas explained in more detail on the linked pages. The numbers in the games (the double-flip coin, the sunglasses experiment, the four-box search) are my own calculations. Statements about technology are background, and where I say a machine is ‘cold’ or ‘fragile’ I mean the general facts covered in the hardware pages of this site.",
  sections: [
    {
      id: "switches",
      heading: "Step 1: A normal computer is a pile of switches",
      blocks: [
        p("Think of a light switch. It is either off or on. Call off ‘0’ and on ‘1’. That one switch is called a bit, which is short for ‘binary digit’. Every photo, song and game on a phone is stored as a very long list of these 0s and 1s, and every program works by flipping switches in a clever order, extremely fast."),
        p("With one switch you can store two things. With two switches you can store four combinations: off-off, off-on, on-off, on-on. With three you get eight. Each new switch doubles the number of combinations. But here is the important part: at any moment, the switches are in only one of those combinations. To try them all, the computer has to go through them one at a time (or use lots of copies of itself)."),
        table(
          ["Number of switches", "Combinations possible", "Held at one time"],
          [["1", "2", "1"], ["2", "4", "1"], ["3", "8", "1"], ["10", "1,024", "1"], ["20", "1,048,576", "1"]],
          "A normal computer can be set to any one of these combinations, but only one at a time."),
      ],
    },
    {
      id: "coin",
      heading: "Step 2: A qubit is like a very strange coin",
      blocks: [
        p("A qubit is the quantum version of a switch. Imagine a coin. A normal switch is like a coin lying flat: heads or tails, nothing else. A qubit is more like a coin that can be set up in a special ‘spinning’ way, and when you stop it by looking, you get heads or tails at random."),
        p("So far that sounds the same as a fair coin toss. Here is where it gets strange. I will use the word ‘quantum flip’ for a special kind of flipping. A quantum flip does something to the qubit, and the surprising result comes when you do it twice."),
        table(
          ["What you do", "Normal coin", "Quantum coin"],
          [
            ["Start with heads", "Heads", "Heads"],
            ["Flip once, then look", "Heads or tails, 50–50", "Heads or tails, 50–50"],
            ["Flip twice, then look", "Heads or tails, 50–50", "Always heads"],
          ],
          "In a computer simulation of 1,000 double flips, the normal coin came up heads 503 times, and the quantum coin came up heads all 1,000 times."),
        p("That is the strange thing. Flipping a normal coin a second time cannot undo anything: a fair coin is just as random after two flips as after one. But the quantum coin returns to heads every single time. The second flip takes away the randomness that the first one created."),
        callout("Where the coin picture breaks", "A quantum coin is not really a coin and it is not really spinning. The picture is only to give you the surprise. What really happens is that the qubit carries two numbers (called amplitudes) that can be positive or negative, and the second flip adds them in a way that makes some of them cancel. The next step explains cancelling."),
      ],
    },
    {
      id: "waves",
      heading: "Step 3: Waves that cancel",
      blocks: [
        p("Drop two pebbles into a still pond, close together. Ripples spread out from each. Where two ripple peaks meet, the water goes up twice as high. Where a peak meets a trough, the water stays flat. The ripples have cancelled. You can see this pattern on any pond, and it is called interference."),
        p("The surprising thing about the tiny world of atoms and light is that the ‘chances’ of things happening behave like ripples. A chance can be added to another chance in a way that makes it bigger, or in a way that makes it vanish. That is why the quantum coin works. Its first flip makes two ‘ripples’, and the second flip lines them up so that the tails ripple cancels completely and the heads ripple doubles."),
        table(
          ["Two ripples", "Added together"],
          [["+1 and +1", "+2: bigger"], ["+1 and −1", "0: gone"], ["+0.5 and +0.5", "+1: reinforced"]],
          "Ripples are numbers that can be positive or negative, and adding them can make the total bigger or smaller."),
        p("A quantum computer is a machine built to make the ripples of the wrong answers cancel and the ripples of the right answer add up. At the end, you look, and the right answer is the one that is left."),
      ],
    },
    {
      id: "boxes",
      heading: "Step 4: The four-box game",
      blocks: [
        p("Here is a game. There are four boxes, numbered 1 to 4, and a prize is hidden in one of them. You are not allowed to look inside. A helper can answer one kind of question: ‘Is the prize in box number so-and-so?’ With a normal computer, you would have to ask about the boxes one by one. In the worst case, you would ask three times (if the first three are empty, the prize must be in the fourth)."),
        p("A quantum computer can find the prize with a single question, using the cancelling trick. Here is how it works with the real numbers from the computer."),
        ol(
          "Start by giving every box the same ‘ripple’ of size 0.5. (Squaring 0.5 gives 0.25, so each box has a one-in-four chance of being chosen if you look now.)",
          "The helper’s question is asked once, in a special quantum way. It flips the sign of the ripple on the prize box only. Say the prize is in box 3. Now the ripples are 0.5, 0.5, −0.5, 0.5. Nothing visible has changed, since squaring −0.5 still gives 0.25.",
          "Now do the ‘average trick’. Work out the average of the four ripples: (0.5 + 0.5 − 0.5 + 0.5) ÷ 4 = 0.25. Replace each ripple by ‘twice the average minus the ripple’, which is 0.5 minus the ripple. So 0.5 becomes 0, and −0.5 becomes 1.0.",
          "The ripples are now 0, 0, 1.0, 0. Look: box 3 has a chance of 1.0 × 1.0 = 1, which is a certainty, and the other boxes have no chance at all."
        ),
        table(
          ["Step", "Ripples for boxes 1, 2, 3, 4", "Chance the prize box is chosen"],
          [
            ["Start", "0.5, 0.5, 0.5, 0.5", "1 in 4"],
            ["After the special question", "0.5, 0.5, −0.5, 0.5", "still 1 in 4"],
            ["After the average trick", "0, 0, 1.0, 0", "certain"],
          ],
          "Calculated with the actual rules of the quantum search method (Grover’s method), which gives exactly 1 for four boxes."),
        p("The helper was only asked once, and you found the prize for certain. That is a tiny quantum speed-up. With a million boxes, the same method takes about 785 steps instead of an average of 500,000 (my arithmetic from the method’s formula), which is the sort of saving people hope for. It is not magic. It only works because the ripples can cancel."),
      ],
    },
    {
      id: "sunglasses",
      heading: "An experiment you can try: three sunglasses",
      blocks: [
        p("Light is a wave, and it can wiggle in different directions. A polarising filter, like the lenses of some sunglasses, only lets through light that wiggles in one direction. This is a safe, easy experiment and it shows the same ‘surprise’ as the quantum coin."),
        p("You need three polarising filters. Old polarising sunglasses or the filters sold for cameras or science kits will do. Check with a grown-up if you are not sure about the lenses. Do not look at the Sun. Use a lamp or a phone screen as your light."),
        ol(
          "Hold one filter in front of a light and turn it. Notice that the brightness does not change much (ordinary light wiggles in all directions).",
          "Put a second filter in front of the first and turn it. At one angle the light gets through, and when you turn it a quarter turn (90 degrees) the light is almost completely blocked. The two filters are ‘crossed’.",
          "Now keep those two crossed and slip the third filter between them, turned halfway (at 45 degrees). Light comes back, which is the surprise: adding a third filter makes more light get through, not less."
        ),
        table(
          ["Filters in the stack", "Light left (compared with the original)", "Calculation"],
          [
            ["One filter", "1/2", "Half of unpolarised light passes"],
            ["Two crossed (0° then 90°)", "0", "Nothing gets through"],
            ["Three: 0°, 45°, 90°", "1/8 = 0.125", "½ × ½ × ½: each 45° step lets half through"],
          ],
          "Calculated from the rule that a filter turned by a 45° angle passes half of the light that reaches it. With ideal filters, the three-filter stack passes one-eighth of the original light, and real filters pass somewhat less."),
        p("Why does a third filter let light through? The middle filter does not just block light. It changes the direction the light wiggles, so the last filter now sees something it can partly accept. The measuring changes the thing measured. This is the same lesson as the quantum coin: in the quantum world, looking, filtering and measuring are not passive."),
        callout("Same maths, different system", "The three-filter result 1/8 is the same arithmetic that appears in the Level 8 spin lesson, where spin-½ particles sent through three magnetic filters do exactly the same thing."),
      ],
    },
    {
      id: "try-it",
      heading: "Try it yourself: three tiny quantum experiments",
      blocks: [
        p("Reading about a quantum coin is one thing. Flipping one is better. The three widgets below run real circuits on a simulator in your browser, with no installation. For each, guess the outcome first, then press Run, then read the explanation. Do not skip the guess: predicting and checking is what turns an explanation into understanding."),
        h3("Experiment 1: the quantum coin"),
        p("One qubit starts as a definite 0. A Hadamard gate makes it a 50/50 coin. Measure it many times."),
        C.coin,
        h3("Experiment 2: flip twice and the coin disappears"),
        p("Apply the same coin-flipping gate twice. If it were an ordinary random coin, you would still get a random result. A quantum coin behaves differently."),
        C.hh,
        h3("Experiment 3: two coins that always agree"),
        p("Two qubits, a flip and a link between them. Each coin on its own looks random, but together they always match."),
        C.bell,
        p("The second experiment is the heart of the matter. The first gate gave a 50/50 coin and the second took it back to 0 with certainty. A fair random coin cannot do that, because random choices never un-mix. This is interference: the two possibilities cancel or reinforce like waves. It is the single feature that quantum algorithms use, and it is the answer to the question 'is a qubit just a coin that is both heads and tails?' No: a coin that is only random would not undo itself."),
        callout("What to remember", "A qubit is not 'both 0 and 1 at once' in a loose sense. It carries amplitudes that can add or cancel before you look, and looking turns them into probabilities. The experiments above are the shortest proof you can run yourself."),
      ],
    },
    {
      id: "five-questions",
      heading: "Five questions a curious friend will ask",
      blocks: [
        h3("'So is it faster than my laptop?'"),
        p("Not for everything. For most daily tasks, such as email, video and games, a laptop is better and far cheaper. A quantum computer might be much faster for a few special problems, such as breaking certain codes or simulating certain molecules, and it is still a young technology."),
        h3("'Why does it need to be so cold?'"),
        p("Several types of quantum computer, such as the superconducting kind, use circuits whose quantum behaviour is easily destroyed by heat. Cooling to extremely low temperatures keeps the circuits quiet. Not every design needs this: some use trapped atoms or light, with different needs."),
        h3("'Can I use one today?'"),
        p("Yes, through the cloud. Several companies let you run small circuits on real machines, and simulators let you run them on your own computer. The widgets on this page use a simulator in your browser."),
        h3("'Will it break the internet?'"),
        p("A large, error-corrected quantum computer could break some of today's public-key encryption. Such a machine does not exist yet, and new encryption methods designed to resist it are being standardised and deployed. The cryptography lesson on this site goes into the details."),
        h3("'Do I need to know physics?'"),
        p("No. To understand the ideas in this lesson, you need only the habit of tracking possibilities. To work with circuits, you will want some linear algebra, and the course on this site builds it step by step."),
        p("If your friend asks a sixth question that you cannot answer, that is a good sign. The best way to learn is to follow the question to a lesson, a widget or a book, and write down what you found."),
      ],
    },
    {
      id: "hair",
      heading: "A second experiment: measure a hair with a laser pointer",
      blocks: [
        callout("Safety first", "Laser pointers can damage eyes. Only do this with an adult, use a low-power pointer (the kind sold as class 2 or lower), never point it at anyone’s face, and keep reflective surfaces such as mirrors and glasses out of the beam. If you are not sure, skip this experiment. The sunglasses experiment above is safer."),
        p("When light passes by a thin object like a hair, it spreads out and makes a pattern of bright and dark stripes on a wall. This is the same ‘ripples that add and cancel’ idea as the quantum coin, but for ordinary light waves. The thinner the hair, the wider the stripes. This means you can measure how thick a hair is by measuring the stripes."),
        p("The rule is: stripe spacing = (wavelength × distance to the wall) ÷ (thickness of the hair). A red laser pointer has a wavelength of about 650 nanometres, which is 0.00000065 metres (a typical value, and the pointer’s label may say). I did the sums for a typical hair."),
        table(
          ["Hair thickness", "Distance to wall", "Stripe spacing (calculated)"],
          [["80 micrometres (a typical hair, a value I assume)", "3 metres", "24 millimetres"], ["40 micrometres (a fine hair)", "3 metres", "49 millimetres"], ["120 micrometres (a thick hair)", "3 metres", "16 millimetres"]],
          "Calculated with spacing = 650 nm × 3 m ÷ thickness. Thin hairs give wide stripes. I have not run this experiment myself, so your measurements may differ a little."),
        p("To use it as a measuring tool, stretch a single hair across a card frame, shine the pointer at it, and measure the stripe spacing on a wall 3 metres away. Suppose you find stripes 25 millimetres apart. Then the hair thickness is 650 × 10⁻⁹ × 3 ÷ 0.025 = 0.000078 metres, which is 78 micrometres, close to the typical value. You have measured something thinner than a tenth of a millimetre with a ruler and a wall."),
        p("It works because light is a wave, and the same idea tells you what quantum computers use: when waves meet, you add them with their signs. In the quantum world, the ‘waves’ are the chances of things happening."),
      ],
    },
    {
      id: "code",
      heading: "Try it on a computer: the quantum coin in a few lines",
      blocks: [
        p("If you can write a little Python (or have a grown-up who can), you can build the quantum coin and the four-box game. The code below uses the numpy library. It is the same code I ran to get the numbers on this page."),
        math([
          "import numpy as np",
          "rng = np.random.default_rng(2)",
          "",
          "H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)     # the ‘quantum flip’",
          "heads = np.array([1, 0])                         # start with heads",
          "",
          "after_two_flips = H @ H @ heads",
          "p_heads = abs(after_two_flips[0]) ** 2           # chance of heads",
          "print(p_heads)                                   # 0.9999999999999996, which is 1 up to rounding",
          "",
          "trials = 1000",
          "normal = (rng.random(trials) < 0.5).sum()        # a normal fair coin",
          "quantum = (rng.random(trials) < p_heads).sum()   # the quantum coin",
          "print(normal, quantum)                           # 503 and 1000",
        ], "The double-flip coin. The two printed counts, 503 and 1000, are the ones quoted earlier on this page (seed 2)."),
        p("Now the four boxes. The ‘average trick’ is one line, and you can change which box has the prize."),
        math([
          "ripples = np.array([0.5, 0.5, 0.5, 0.5])        # start: equal ripples",
          "prize = 2                                       # box 3 (counting from 0)",
          "ripples[prize] *= -1                            # the special question",
          "ripples = 2 * ripples.mean() - ripples          # the average trick",
          "print(ripples ** 2)                             # [0. 0. 1. 0.] for any prize box",
        ], "The four-box search. Try prize = 0, 1 or 3 and check that the single 1 moves to that box."),
        p("Changing the numbers is the best way to learn. What happens if you use eight boxes instead of four, with eight ripples of 0.354 each? one step gives a chance of about 0.78 and two steps about 0.945 (my calculation with the search formula), so for eight boxes you do not quite reach certainty."),
      ],
    },
    {
      id: "teachers",
      heading: "For parents and teachers: a 30-minute plan",
      blocks: [
        p("If you want to use this page with a child or a class, here is one way to do it. The timings and structure are my suggestion and I have not tested them in a classroom."),
        table(
          ["Minutes", "Activity", "What it shows"],
          [
            ["0–5", "Ask: what is a bit? Use light switches or a row of coins", "Bits, and that a normal computer is in one state at a time"],
            ["5–10", "Drop two pebbles in a basin, or draw two sets of ripples", "Waves adding and cancelling"],
            ["10–15", "The quantum coin: read the table, then show the code or simulation result", "A flip that undoes a flip"],
            ["15–25", "Three sunglasses experiment", "Measuring changes what is measured; 1/8 gets through"],
            ["25–30", "Discuss: what are quantum computers for? Use the ‘what is not true’ table", "Realistic expectations"],
          ],
          "A suggested plan. Adjust it to the age and attention span of the group."),
        h3("Questions to discuss"),
        ul(
          "Why is it surprising that a second flip makes the coin predictable?",
          "In the sunglasses test, which filter changed the light, and how?",
          "If you were building a quantum computer, what would you worry about most?",
          "Which problems would you want a quantum computer to solve, and why?"
        ),
      ],
    },
    {
      id: "history",
      heading: "Where the word ‘quantum’ comes from",
      blocks: [
        p("The word ‘quantum’ comes from a Latin word meaning ‘how much’. In 1900, a physicist named Max Planck found that to explain the glow of hot objects, energy had to be treated as coming in small lumps, which were called quanta. The Level 8 lessons on this site (starting with ‘What Is Quantum Mechanics?’) go through that story with numbers and sources. The word stuck, and all the physics of those tiny lumps became ‘quantum mechanics’."),
        p("A quantum computer is a computer built to use that physics directly. It is called quantum because it uses the rules of the tiny world, not because it is ‘tiny’ itself."),
      ],
    },
    {
      id: "everyday",
      heading: "Ripples you already know: cancelling in everyday life",
      blocks: [
        p("The idea that waves can cancel is not strange once you notice it around you. Here are some everyday examples. They are all standard facts that I give as background, and none is a quantum computer, but they use the same ‘add the ripples with signs’ rule."),
        table(
          ["Everyday thing", "What is happening", "Cancel or add?"],
          [
            ["Noise-cancelling headphones", "A microphone listens to outside noise and the headphones play a mirror-image sound wave", "The two sound waves cancel, so you hear less"],
            ["Colours in a soap bubble", "Light reflects from the front and back of the thin soap film, and the two reflections meet", "Some colours cancel and some add, so you see bands of colour"],
            ["Dead spots for a radio or Wi-Fi signal in a room", "Signals bounce off walls and arrive by different routes", "In some places they cancel, so the signal is weak"],
            ["Two speakers playing the same note", "The sound from each reaches your ears by a different path", "Walking across the room, the note gets louder and quieter in turn"],
          ],
          "Four everyday examples of interference."),
        p("The quantum computer’s ripples are the amplitudes of the qubits, and the hardware is built so that they can be steered the way a sound engineer steers sound waves."),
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
            ["One sentence", "A quantum computer uses tiny particles that behave like ripples, so it can make wrong answers cancel and leave the right one."],
            ["One minute", "A normal computer stores information in switches that are either off or on. A quantum computer uses qubits, which carry ripples that can be positive or negative. Special steps can make the ripples of wrong answers cancel and the ripple of the right answer grow. When you look, you get an answer, and if the steps were designed well, it is the right one. It is only useful for certain problems, and it is very hard to build because the ripples are easily disturbed."],
            ["Five minutes", "Use the four steps of this page: switches, the quantum coin, ripples that cancel, and the four-box game. Finish with the sunglasses experiment and the ‘what is not true’ table."],
          ],
          "Three ways to explain the same idea."),
        p("If your explanation says that a quantum computer ‘tries everything at once’, check it against the myths table. The accurate version is that it sets up ripples for many possibilities and then makes most of them cancel."),
      ],
    },
    {
      id: "quiz2",
      heading: "Ten more questions",
      blocks: [
        check(
          ["How many combinations can 5 switches be set to?", "2⁵ = 32."],
          ["In the ripple table, what is +0.7 and −0.7 added together?", "0."],
          ["A hair is 60 micrometres thick. With a 650 nm laser and a wall 2 m away, what is the stripe spacing?", "650 × 10⁻⁹ × 2 ÷ 60 × 10⁻⁶ = 0.0217 m, about 22 mm."],
          ["In the four-box game with the prize in box 1, what are the ripples after the special question?", "(−0.5, 0.5, 0.5, 0.5)."],
          ["Using the average trick on those ripples (average = 0.25, new = 0.5 − old), what do you get?", "(1.0, 0, 0, 0)."],
          ["Why does the third sunglasses filter let light through?", "The middle filter changes the direction the light wiggles, so the last filter can accept some of it."],
          ["How much light gets through three ideal filters at 0°, 45° and 90°?", "1/8."],
          ["A search through 1,000,000 items. About how many quantum steps by the formula (π/4)√N?", "About 785."],
          ["Why do quantum computers need very careful isolation?", "Disturbances spoil the cancelling pattern of the ripples."],
          ["Give one job where an ordinary computer is better than a quantum computer.", "Browsing the web or running a video game."],
        ),
      ],
    },
    {
      id: "hard",
      heading: "Why quantum computers are so hard to build",
      blocks: [
        p("The cancelling ripples are delicate. If anything bumps into a qubit (a stray bit of heat, a tiny vibration, a stray magnetic field), the ripples get messed up and the cancelling stops working. It is like trying to keep the ripples on a pond perfectly neat while people throw stones in."),
        p("So the machines are built to keep the qubits very isolated. Some types are cooled to temperatures much colder than outer space, some hold single atoms in place with lasers in a vacuum, and some use particles of light (all of this is general background, explained with numbers on the hardware pages). Even then, mistakes creep in, so the machines need many extra qubits just to find and fix errors."),
        table(
          ["Everyday thing", "Quantum computer equivalent"],
          [
            ["A radio that gets crackly if you move it", "A qubit that loses its ripples if it is disturbed"],
            ["Spell-check", "Error correction, which checks without spoiling the answer"],
            ["A library with silence rules", "A fridge and a vacuum to keep the qubits quiet"],
          ],
          "Each analogy is only partly right, but all capture that the problem is isolation."),
      ],
    },
    {
      id: "good",
      heading: "What are quantum computers good for?",
      blocks: [
        table(
          ["Job", "Quantum computer helpful?", "Why"],
          [
            ["Playing a video game", "No", "Normal computers are faster and cheaper at this"],
            ["Browsing the web", "No", "No known quantum benefit"],
            ["Searching a huge unsorted list", "A bit", "A square-root speed-up, like the four-box game"],
            ["Breaking some secret codes", "Yes, if the machine is big enough", "A method called Shor’s algorithm; the machine needed is very large"],
            ["Working out how molecules behave", "Maybe, in the future", "Molecules are quantum, so a quantum machine is a natural match"],
          ],
          "A simple version of the table on the ‘Why We Need Quantum Computers’ page."),
        p("A quantum computer is like a very special tool. You would not use a telescope to hammer a nail. Quantum computers are being built for a small number of jobs where they might be far better than ordinary computers, and the rest of the time you will keep using the computers you have."),
      ],
    },
    {
      id: "myths",
      heading: "Five things that are not true",
      blocks: [
        table(
          ["What you might hear", "What is true"],
          [
            ["“A quantum computer tries every answer at once and picks the best.”", "It does not. Looking gives one random answer. The skill is making the right one the one that survives."],
            ["“Quantum computers are millions of times faster at everything.”", "No. They help with certain problems only, and for most tasks ordinary computers are better."],
            ["“A qubit is both 0 and 1, like a coin that is heads and tails.”", "It carries two numbers that can cancel or add. The coin picture is only a start."],
            ["“You will have one at home soon.”", "Today’s machines are large and carefully isolated, and are used through the internet."],
            ["“They can send messages faster than light.”", "No. Nothing in quantum mechanics allows that."],
          ],
          "Common wrong ideas and what is closer to the truth."),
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
            ["Amplitude", "The ‘ripple’ number attached to each possibility; it can be positive or negative"],
            ["Superposition", "A qubit that has non-zero ripples for both 0 and 1"],
            ["Interference", "Ripples adding up or cancelling"],
            ["Entanglement", "Two qubits linked so tightly that they cannot be described one at a time"],
            ["Measurement", "Looking at a qubit, which gives one answer at random"],
            ["Error correction", "Extra qubits used to catch and fix mistakes"],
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
        h3("How big is a quantum computer?"),
        p("The chip itself can be tiny, but the equipment around it (cooling, lasers, electronics) fills a room or a large cabinet. I do not give exact sizes because it depends on the type."),
        h3("Can I try a quantum computer?"),
        p("Yes. You can write small programs for a simulated one on an ordinary computer, and some companies offer free access to real ones over the internet (the cost page lists one such free plan). The page ‘From Simulator to Real Hardware’ shows how."),
        h3("What should I study to work on this?"),
        p("Mathematics (especially vectors and matrices), physics, and programming. The Math Foundations level on this site starts at the beginning."),
        h3("Why do people say it is weird?"),
        p("Because small things like atoms and light do not follow the rules of balls and waves that we are used to. They have their own rules, and quantum computing is the engineering of those rules."),
      ],
    },
    {
      id: "extra-check",
      heading: "Extra practice: do you get it?",
      blocks: [
        p("Short questions on the ideas in this lesson, with the experiment results where they apply."),
        check(
          ["S1. In Experiment 2 the qubit goes through two Hadamards. What result do you expect, and why is it surprising?", "It returns to 0 every time. A fair random coin would stay random, but the two possibilities cancel through interference."],
          ["S2. In Experiment 3, what do you see if you measure only one of the two qubits?", "A fair 50/50 coin. The pair is linked, not each qubit on its own, and the link appears only when you compare both."],
          ["S3. How many shots should you run to see a 50/50 coin within about ±3% most of the time?", "The standard error is √(0.25/N). For 3% (about two standard errors), 0.015 = √(0.25/N) gives N ≈ 1,111, so around 1,000 shots."],
          ["S4. Why can a quantum computer not just try every answer at once and pick the right one?", "Measurement returns only one outcome, so the circuit must make the right answer more likely through interference before you measure."],
        ),
      ],
    },
    {
      id: "problems",
      heading: "Check yourself",
      blocks: [
        check(
          ["A normal coin is flipped twice. What are the chances of heads at the end? What about the quantum coin starting from heads?", "Normal coin: 1 in 2. Quantum coin: certain (every time in the simulation)."],
          ["Two ripples of +0.5 and −0.5 meet. What is the total?", "0. They cancel."],
          ["In the four-box game, why does the average trick help?", "Reflecting each ripple about the average removes the three wrong boxes’ ripples and increases the prize box’s ripple."],
          ["In the sunglasses test, how much light passes through three filters at 0°, 45° and 90°?", "1/8 of the original."],
          ["Why do quantum computers need to be so cold or isolated?", "Disturbances cause the ripples to lose their careful cancelling pattern."],
          ["Name one job where quantum computers are not expected to help.", "Playing video games or browsing the web."],
        ),
      ],
    },
  ],
  refs: [
    { title: "How a Quantum Computer Works", url: "https://quantumatlas.in/learn/how-a-quantum-computer-works", publisher: "QuantumAtlas", note: "The fuller explanation of the same ideas, including the four-item search with exact amplitudes." },
    { title: "Spin and the Stern–Gerlach Experiment", url: "https://quantumatlas.in/learn/spin-and-stern-gerlach", publisher: "QuantumAtlas", note: "Level 8 lesson with the same three-filter arithmetic for spin." },
  ],
};
